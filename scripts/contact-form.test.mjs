import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';

const source = readFileSync(new URL('../src/pages/contact.astro', import.meta.url), 'utf8');
const contentJson = JSON.parse(readFileSync(new URL('../src/data/content.json', import.meta.url), 'utf8'));
const pillarAllowlist = contentJson.pillars.map(p => ({
  slug: p.title.toLowerCase().normalize('NFKD').replace(/[–—]/g, '-').replace(/&/g, 'and').replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-'),
  number: String(p.number).padStart(2, '0'),
  title: p.title,
}));
const script = source.match(/<script>([\s\S]*?)<\/script>/)[1];
const code = ts.transpileModule(script, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

class FakeInput {
  constructor(value, enquiryType) {
    this.value = value;
    this.checked = false;
    this.dataset = { enquiryType };
    this._listeners = {};
  }
  addEventListener(type, fn) { (this._listeners[type] ??= []).push(fn); }
  trigger(type) { for (const fn of this._listeners[type] ?? []) fn(); }
}

function makeHiddenNode() {
  const node = {
    hidden: true,
    textContent: '',
    removeAttribute(name) { if (name === 'hidden') this.hidden = false; },
    setAttribute(name) { if (name === 'hidden') this.hidden = true; },
  };
  return node;
}

function setup(key, fetchResult, captcha = null, backend = 'web3forms', { search = '', radios = [] } = {}) {
  let submit, calls = 0, captchaResets = 0, enabled = false, reset = false, prevented = false;
  const feedback = { hidden: true, textContent: '', focus() {} };
  const label = { textContent: 'Submit Enquiry' };
  const attributes = new Map();
  const button = {
    disabled: false, querySelector: () => label,
    setAttribute(name, value) { attributes.set(name, value); },
    removeAttribute(name) { attributes.delete(name); },
    getAttribute(name) { return attributes.get(name) ?? null; },
  };
  const progress = { textContent: '' };
  const subject = { value: 'Udasina Foundation — Website enquiry' };
  const pillarInput = { value: '' };
  const message = { value: '' };
  const pillarContext = makeHiddenNode();
  const pillarContextTitle = { textContent: '' };
  const pillarHeroContext = makeHiddenNode();
  const pillarHeroTitle = { textContent: '' };
  const form = {
    action: 'https://api.web3forms.com/submit',
    dataset: { backend, pillars: JSON.stringify(pillarAllowlist) },
    addEventListener(type, fn) { if (type === 'submit') submit = fn; },
    querySelector: selector => selector === '.h-captcha' ? (captcha ? {} : null) : button,
    reset() { reset = true; },
  };
  const fields = { removeAttribute(name) { assert.ok(submit, 'guard must exist before enabling'); enabled = name === 'disabled'; } };
  const nodes = {
    '#enquiry-form': form, '#form-feedback': feedback, '#enquiry-fields': fields, '#submission-status': progress,
    '#enquiry-subject': subject, '#enquiry-pillar': pillarInput, '#message': message,
    '#pillar-context': pillarContext, '#pillar-context-title': pillarContextTitle,
    '#pillar-hero-context': pillarHeroContext, '#pillar-hero-title': pillarHeroTitle,
  };
  runInNewContext(code, {
    HTMLInputElement: FakeInput,
    requestAnimationFrame: fn => fn(),
    document: {
      querySelector: selector => nodes[selector] ?? null,
      querySelectorAll: selector => selector === '[data-enquiry-type]' ? radios : [],
    },
    window: { location: { search }, hcaptcha: { reset() { captchaResets++; } } }, URLSearchParams,
    FormData: class { get(name) { return name === 'access_key' ? key : name === 'h-captcha-response' ? (captcha?.token ?? null) : name === 'message' ? message.value : null; } },
    fetch: async (url, options) => {
      calls++;
      assert.equal(url, form.action);
      assert.equal(options.method, 'POST');
      return fetchResult();
    },
  });
  return {
    submit: () => submit({ preventDefault() { prevented = true; } }),
    feedback, button, label, progress, subject, pillarInput, message,
    pillarContext, pillarContextTitle, pillarHeroContext, pillarHeroTitle,
    state: () => ({ calls, enabled, reset, prevented }),
    captchaResets: () => captchaResets,
  };
}

test('placeholder never sends enquiry data and reports nothing was sent', async () => {
  const ui = setup('REPLACE_WITH_WEB3FORMS_KEY', () => { throw Error('must not fetch'); });
  await ui.submit();
  assert.deepEqual(ui.state(), { calls: 0, enabled: true, reset: false, prevented: true });
  assert.match(ui.feedback.textContent, /Nothing has been sent/);
  assert.equal(ui.feedback.hidden, false);
});

test('configured key submits successfully and resets only on provider confirmation', async () => {
  const ui = setup('verified-public-test-key', () => ({ ok: true, json: async () => ({ success: true }) }));
  await ui.submit();
  assert.equal(ui.state().calls, 1);
  assert.equal(ui.state().reset, true);
  assert.match(ui.feedback.textContent, /submitted successfully/);
  assert.equal(ui.button.disabled, false);
});

test('provider rejection is text-only, keeps the enquiry, and enables retry', async () => {
  const ui = setup('verified-public-test-key', () => ({ ok: false, json: async () => ({ success: false, message: '<script>unsafe</script>' }) }));
  await ui.submit();
  assert.equal(ui.state().reset, false);
  assert.match(ui.feedback.textContent, /could not be submitted/);
  assert.doesNotMatch(ui.feedback.textContent, /script/);
  assert.equal(ui.button.disabled, false);
});

test('connection failure does not claim success or clear the enquiry', async () => {
  const ui = setup('verified-public-test-key', () => { throw Error('offline'); });
  await ui.submit();
  assert.equal(ui.state().reset, false);
  assert.match(ui.feedback.textContent, /connection error/);
  assert.equal(ui.button.disabled, false);
  assert.equal(ui.label.textContent, 'Submit Enquiry');
});

test('pending submission stays focusable, announces progress and rejects duplicates', async () => {
  let resolveRequest;
  const response = new Promise(resolve => { resolveRequest = resolve; });
  const ui = setup('verified-public-test-key', () => response);
  const pending = ui.submit();
  assert.equal(ui.button.disabled, false, 'native disabling must not drop keyboard focus');
  assert.equal(ui.button.getAttribute('aria-disabled'), 'true');
  assert.match(ui.progress.textContent, /Submitting/);
  await ui.submit();
  assert.equal(ui.state().calls, 1, 'repeated activation must not send a duplicate');
  resolveRequest({ ok: true, json: async () => ({ success: true }) });
  await pending;
  assert.equal(ui.button.getAttribute('aria-disabled'), null);
  assert.equal(ui.progress.textContent, '');
  assert.match(ui.feedback.textContent, /submitted successfully/);
});

test('captcha without a token blocks submission and asks for verification', async () => {
  const ui = setup('verified-public-test-key', () => { throw Error('must not fetch'); }, { token: null });
  await ui.submit();
  assert.equal(ui.state().calls, 0);
  assert.equal(ui.feedback.textContent, 'Please complete the verification check before submitting.');
});

test('captcha resets after success and after provider rejection', async () => {
  const ok = setup('verified-public-test-key', () => ({ ok: true, json: async () => ({ success: true }) }), { token: 'token' });
  await ok.submit();
  assert.equal(ok.state().calls, 1);
  assert.equal(ok.captchaResets(), 1);
  const rejected = setup('verified-public-test-key', () => ({ ok: false, json: async () => ({ success: false }) }), { token: 'token' });
  await rejected.submit();
  assert.equal(rejected.captchaResets(), 1);
  assert.match(rejected.feedback.textContent, /could not be submitted/);
});

test('preview form with no backend never fetches, even if a key-like value is present', async () => {
  for (const key of [null, 'anything']) {
    const ui = setup(key, () => { throw Error('must not fetch'); }, null, 'none');
    await ui.submit();
    assert.deepEqual(ui.state(), { calls: 0, enabled: true, reset: false, prevented: true });
    assert.match(ui.feedback.textContent, /not yet connected\. Nothing has been sent/);
    assert.doesNotMatch(ui.feedback.textContent, /success|thank/i);
  }
});

test('valid ?pillar=<slug> displays pillar context and prefills pillar, subject and message in preview and open modes', async () => {
  for (const backend of ['none', 'web3forms']) {
    const ui = setup(null, () => { throw Error('must not fetch'); }, null, backend, { search: '?pillar=bio-circularity' });
    assert.equal(ui.pillarContext.hidden, false);
    assert.equal(ui.pillarHeroContext.hidden, false);
    assert.equal(ui.pillarContextTitle.textContent, 'Pillar 08 — Bio-Circularity');
    assert.equal(ui.pillarHeroTitle.textContent, 'Pillar 08 — Bio-Circularity');
    assert.equal(ui.pillarInput.value, 'Pillar 08 — Bio-Circularity (bio-circularity)');
    assert.equal(ui.subject.value, 'Udasina Foundation — Perspective on Pillar 08: Bio-Circularity');
    assert.match(ui.message.value, /^Perspective on Research Pillar 08 — Bio-Circularity:/);
  }
});

test('?pillar=<slug> and ?type= work together without clobbering each other', () => {
  const radios = [new FakeInput('Products', 'Products'), new FakeInput('General', 'General')];
  const ui = setup(null, () => { throw Error('must not fetch'); }, null, 'none', { search: '?pillar=conscious-and-ethical-ai&type=General', radios });
  assert.equal(radios[0].checked, false);
  assert.equal(radios[1].checked, true);
  assert.equal(ui.pillarContext.hidden, false);
  assert.equal(ui.pillarContextTitle.textContent, 'Pillar 13 — Conscious & Ethical AI');
  assert.equal(ui.subject.value, '[General] Udasina Foundation — Perspective on Pillar 13: Conscious & Ethical AI');
  // Switching type radio preserves pillar in subject
  radios[1].checked = false;
  radios[0].checked = true;
  radios[0].trigger('change');
  assert.equal(ui.subject.value, '[Products] Udasina Foundation — Perspective on Pillar 13: Conscious & Ethical AI');
});

test('invalid, unknown, or XSS ?pillar= values are safely ignored with zero reflection', () => {
  for (const bad of ['?pillar=unknown-pillar', '?pillar=%3Cscript%3Ealert(1)%3C%2Fscript%3E', '?pillar=99', '?pillar=0', '?pillar=']) {
    const ui = setup(null, () => { throw Error('must not fetch'); }, null, 'none', { search: bad });
    assert.equal(ui.pillarContext.hidden, true, `context must stay hidden for ${bad}`);
    assert.equal(ui.pillarHeroContext.hidden, true, `hero context must stay hidden for ${bad}`);
    assert.equal(ui.pillarContextTitle.textContent, '');
    assert.equal(ui.pillarHeroTitle.textContent, '');
    assert.equal(ui.pillarInput.value, '');
    assert.equal(ui.message.value, '');
    assert.equal(ui.subject.value, 'Udasina Foundation — Website enquiry');
  }
});

test('open pillar enquiry blocks submission when message only contains the prefilled heading', async () => {
  const ui = setup('verified-public-test-key', () => ({ ok: true, json: async () => ({ success: true }) }), null, 'web3forms', { search: '?pillar=bio-circularity' });
  await ui.submit();
  assert.equal(ui.state().calls, 0);
  assert.equal(ui.feedback.hidden, false);
  assert.match(ui.feedback.textContent, /Please share your perspective/);
  ui.message.value += 'Looking forward to sharing empirical notes on circular bioprocessing.';
  await ui.submit();
  assert.equal(ui.state().calls, 1);
  assert.equal(ui.state().reset, true);
});
