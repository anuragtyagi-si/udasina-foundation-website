"""Import the client's Premium v2 Markdown without silently rewriting copy.

Run after an approved content-pack update; review the generated JSON diff.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
s = (ROOT / 'docs/content-pack.md').read_text()

def paras(text):
    return [re.sub(r'^#{1,6}\s+', '', x.strip()) for x in text.strip().split('\n\n') if x.strip()]

pillars = []
cards = {}
for n, title, desc in re.findall(r'^\| (\d\d) \| (.*?) \| (.*?) \|$', s, re.M):
    cards[n] = desc
for block in re.split(r'### GLOBAL RESEARCH PILLAR ', s)[1:]:
    block = block.split('## 4. ANANTA')[0].strip()
    first, essence, *_ = paras(block)
    n, title = first.split('\n', 1)
    title = title.removeprefix('# ')
    def field(label, next_label):
        return block.split('#### ' + label + '\n\n')[1].split('#### ' + next_label)[0].strip()
    vision = field('Research Vision', 'Research Focus')
    focus = [x[2:] for x in field('Research Focus', 'Proposed Flagship Project').splitlines() if x.startswith('- ')]
    flagship = paras(field('Proposed Flagship Project', 'Expected Societal Contribution'))
    contribution = field('Expected Societal Contribution', 'ANANTA')
    playlist = block.split('#### ANANTA\n\n')[1].strip()
    pillars.append(dict(number=int(n), title=title, essence=essence, vision=vision, focus=focus, flagshipTitle=flagship[0], flagship=flagship[1], contribution=contribution, playlist=playlist, description=cards[n]))

home=[]
for block in re.split(r'### Section ',s)[1:8]:
    block=block.split('## 2. ABOUT US')[0]
    ps=paras(block)
    title=re.search(r'^#### (.+)$',block,re.M)[1]
    eyebrow=re.search(r'^Eyebrow: (.+)$',block,re.M)[1]
    text=block.split('#### '+title+'\n\n')[1].split('#### Research Pillar Cards')[0].split('Research Pillar Cards')[0].split('Channel status:')[0].split('CTA:')[0]
    home.append(dict(title=title,eyebrow=eyebrow,paragraphs=paras(text)))

about=s.split('## 2. ABOUT US')[1].split('## 3. RESEARCH PILLARS')[0]
about_intro=about.split('### An Institution for Inquiry, Innovation and Human Welfare')[1].split('### Our Vision')[0]
ananta=s.split('## 4. ANANTA')[1].split('## 5. GET INVOLVED')[0]
for p in pillars:
    match=re.search(r'^#### Playlist '+str(p['number']).zfill(2)+r' — ([^\n]+)\n\n([^\n]+)',ananta,re.M)
    assert match and not match[2].startswith('Implementation note:'), p['number']
    p['playlistDescription']=match[2].strip()

get=s.split('## 5. GET INVOLVED / COLLABORATE')[1].split('### CONTACT PAGE')[0]
contact=s.split('### CONTACT PAGE')[1].split('## 6. SEO TABLE')[0]
contact_categories=[line[2:] for line in contact.split('Category dropdown options\n\n')[1].split('\n\n')[0].splitlines() if line.startswith('- ')]
categories=[]
for b in re.split(r'^### ', get, flags=re.M)[2:]:
    ps=paras(b)
    enquiry_category=contact_categories[len(categories)]
    assert ps[0].casefold()==enquiry_category.casefold()
    categories.append(dict(title=ps[0],enquiryCategory=enquiry_category,subtitle=ps[1],description=ps[2],cta=ps[3].replace('CTA: ','')))

seo={}
for row in s.split('## 6. SEO TABLE')[1].splitlines():
    if row.startswith('|') and not row.startswith('|---') and not row.startswith('| Page'):
        # Escaped pipes belong inside SEO titles.
        parts=re.split(r'(?<!\\)\|',row)[1:-1]
        if len(parts)==3:
            key,title,description=[x.strip().replace('\\|','|') for x in parts]
            seo[key]=dict(title=title,description=description)

result=dict(home=home, about=dict(title='An Institution for Inquiry, Innovation and Human Welfare',paragraphs=paras(about_intro)),pillars=pillars,categories=categories,seo=seo)
assert len(pillars)==13 and len(home)==7 and len(categories)==len(contact_categories)==8 and len(seo)==19
(ROOT/'src/data/content.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print('Imported 13 pillars, 7 homepage sections, 8 categories and 19 SEO entries.')
