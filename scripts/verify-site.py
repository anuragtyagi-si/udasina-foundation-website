"""Audit a production build, optionally also requesting every local URL over HTTP."""
import argparse
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from urllib.request import urlopen
from xml.etree import ElementTree


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.ids, self.refs, self.images, self.links, self.meta = set(), [], [], {}, {}
        self.title, self.in_title = '', False
        self.feed(html)

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        if tag == 'title':
            self.in_title = True
        if tag == 'meta':
            self.meta[attrs.get('name', attrs.get('property'))] = attrs.get('content')
        if tag == 'link':
            self.links[attrs.get('rel')] = attrs.get('href')
        if tag == 'img':
            assert 'alt' in attrs and attrs.get('width') and attrs.get('height'), attrs
            self.images.append(attrs)
        for name in ('href', 'src', 'poster'):
            if attrs.get(name):
                self.refs.append((attrs[name], tag != 'a'))
        for candidate in attrs.get('srcset', '').split(','):
            if candidate.strip():
                self.refs.append((candidate.strip().split()[0], True))

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--serve-origin', help='File-only HTTP origin, e.g. http://127.0.0.1:4173')
args = parser.parse_args()
root = Path('dist').resolve()
not_found = root / '404.html'
assert not_found.is_file() and 'content="noindex"' in not_found.read_text(), '404 page must exist and be noindex'
html_files = sorted(p for p in root.rglob('*.html') if p != not_found)
assert len(html_files) == 24, f'Expected 24 pages (19 + privacy, publications, products & services, webinars, missions); found {len(html_files)}'
home = Page((root / 'index.html').read_text())
home_url = home.links['canonical']
site = urlsplit(home_url)
base = site.path
assert base.endswith('/'), f'Canonical home must end with slash: {home_url}'


def resolve(url):
    path = unquote(urlsplit(url).path)
    assert path.startswith(base), f'URL escapes deployment base {base}: {url}'
    target = root / path[len(base):]
    if path.endswith('/'):
        target /= 'index.html'
    assert target.is_file() and target.resolve().is_relative_to(root), f'Missing: {url}'
    return target


pages = {home_url + p.relative_to(root).as_posix().removesuffix('index.html'): Page(p.read_text())
         for p in html_files}
expected_seo = json.loads(Path('src/data/content.json').read_text())['seo']
expected = {(v['title'], v['description']) for v in expected_seo.values()}
seen, requested = set(), set()
refs = 0


def check_ref(ref, source, resource=False):
    global refs
    absolute = urljoin(source, ref)
    parsed = urlsplit(absolute)
    if parsed.scheme not in ('http', 'https'):
        return
    if parsed.netloc != site.netloc:
        assert not resource, f'Hotlinked resource: {absolute}'
        return
    resolve(absolute)
    refs += 1
    if parsed.fragment:
        target_page = pages.get(absolute.split('#')[0].split('?')[0])
        if target_page:
            assert unquote(parsed.fragment) in target_page.ids, f'Missing anchor: {absolute}'
    requested.add(parsed.path)


for canonical, page in pages.items():
    assert page.links.get('canonical') == canonical, f'Incorrect canonical: {canonical}'
    assert page.meta.get('og:url') == canonical, f'Incorrect OG URL: {canonical}'
    assert page.meta.get('og:title') == page.title
    assert page.meta.get('og:description') == page.meta.get('description')
    assert page.meta.get('twitter:title') == page.title
    assert page.meta.get('twitter:description') == page.meta.get('description')
    assert page.meta.get('twitter:card') == 'summary_large_image'
    assert page.meta.get('og:image') == home_url + 'og-image.png'
    assert page.meta.get('twitter:image') == page.meta['og:image']
    assert page.meta.get('og:image:width') == '1200' and page.meta.get('og:image:height') == '630'
    assert page.meta.get('og:image:alt') and page.meta.get('twitter:image:alt')
    assert page.links.get('apple-touch-icon') == base + 'apple-touch-icon.png'
    assert page.links.get('icon') == base + 'favicon-32.png'
    metadata = (page.title, page.meta.get('description'))
    assert metadata in expected and metadata not in seen, f'Unexpected or duplicate SEO: {canonical}'
    seen.add(metadata)
    requested.add(urlsplit(canonical).path)
    for ref, resource in page.refs:
        check_ref(ref, canonical, resource)
    check_ref(page.meta['og:image'], canonical, True)

assert seen == expected, 'Not all approved SEO rows are represented'
for css in root.rglob('*.css'):
    css_url = home_url + css.relative_to(root).as_posix()
    for ref in re.findall(r'url\([\'\"]?([^\)\'\"]+)', css.read_text()):
        check_ref(ref, css_url, True)

ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
index = ElementTree.parse(root / 'sitemap.xml')
locations = [node.text for node in index.findall('.//s:loc', ns)]
assert locations == [home_url + 'sitemap-0.xml'], locations
check_ref(locations[0], home_url, True)
sitemap = ElementTree.parse(resolve(locations[0]))
assert {node.text for node in sitemap.findall('.//s:loc', ns)} == set(pages)
assert home_url + 'privacy/' in pages and not any('404' in u for u in pages)
robots = (root / 'robots.txt').read_text()
assert f'Sitemap: {home_url}sitemap.xml' in robots
assert 'User-agent: *' in robots and 'Allow: /' in robots
requested.update([base + 'robots.txt', base + 'sitemap.xml', base + 'favicon.ico'])

contact_html = (root / 'contact/index.html').read_text()
all_html = ''.join(p.read_text() for p in html_files)
assert 'To be confirmed' not in all_html and 'REPLACE_WITH_WEB3FORMS_KEY' not in all_html
if 'name="access_key"' in contact_html:
    # Enquiries open: a verified key was supplied at build time.
    assert 'action="https://api.web3forms.com/submit"' in contact_html
    assert re.search(r'<fieldset[^>]*\bid="enquiry-fields"[^>]*\bdisabled', contact_html)
    assert 'name="access_key"' in contact_html
else:
    # Enquiries closed: stated once, positively; no form anywhere, no CTA into a dead route.
    assert "enquiry desk opens with its public launch" in contact_html
    # Webinar registrations legitimately say 'not open yet'; enquiry copy must not.
    assert 'enquiries are not open yet' not in all_html.lower()
    # ?type= and ?pillar= only preselect/prefill context on Contact; they open nothing.
    assert not re.search(r'contact/\?(?!(?:type|pillar)=)', all_html)
    # The form is a preview with no backend: no action, no key, no provider host, placeholder mailbox labelled.
    assert all_html.count('<form') == 1 and 'data-backend="none"' in contact_html
    assert 'web3forms.com' not in contact_html and 'access_key' not in contact_html
    # Footer mailto to the live info@ mailbox is fine in both modes.
    assert re.search(r'<fieldset[^>]*\bid="enquiry-fields"[^>]*\bdisabled', contact_html)
    assert 'Placeholder — mailbox to be confirmed at launch' in contact_html and 'Nothing you enter here is sent or stored' in contact_html

# All 13 pillar pages must carry the per-pillar "Join the Scholarly Dialogue" section linking to contact/?pillar=<slug>.
import unicodedata
content_pillars = json.loads(Path('src/data/content.json').read_text())['pillars']
assert len(content_pillars) == 13, f'Expected 13 pillars; found {len(content_pillars)}'
for p in content_pillars:
    slug = re.sub(r'\s+', '-', re.sub(r'[^a-z0-9 -]', '', re.sub(r'&', 'and', re.sub(r'[–—]', '-', unicodedata.normalize('NFKD', p['title'].lower())))))
    nn = f"{p['number']:02d}"
    pillar_html = (root / 'research' / slug / 'index.html').read_text()
    assert 'Join the Scholarly Dialogue' in pillar_html, f'Missing dialogue heading on Pillar {nn}'
    assert 'Scholars, practitioners and curious minds from every background are welcome to share their perspective on this pillar.' in pillar_html, f'Missing verbatim supporting line on Pillar {nn}'
    assert 'Share Your Thoughts' in pillar_html, f'Missing CTA text on Pillar {nn}'
    assert f'Pillar {nn} — {p["title"]}' in pillar_html or f'Pillar {nn} — {p["title"].replace("&", "&amp;")}' in pillar_html, f'Missing pillar context on Pillar {nn}'
    expected_href = f'href="{base}contact/?pillar={slug}"'
    assert expected_href in pillar_html, f'Missing {expected_href} on Pillar {nn}'
assert 'id="flagship"' not in (root / 'research/consciousness-resonance-and-bioinformation/index.html').read_text(), 'Pillar 01 must not have a flagship section'

if args.serve_origin:
    for path in sorted(requested):
        with urlopen(args.serve_origin.rstrip('/') + path, timeout=10) as response:
            assert response.status == 200, path
            response.read()
    print(f'HTTP 200: {len(requested)} unique page/asset/SEO URLs (no SPA fallback).')
print(f'PASS: {len(pages)} pages, {refs} local references, anchors, 24 SEO rows, noindex 404, local imagery, sitemap, robots, icons and form contract.')
