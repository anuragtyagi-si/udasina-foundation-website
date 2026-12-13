import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';

const source = readFileSync(new URL('../src/pages/contact.astro', import.meta.url), 'utf8');
const script = source.match(/<script>([\s\S]*?)<\/script>/)[1];
const code = ts.transpileModule(script, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

function setup(key, fetchResult, captcha = null, backend = 'web3forms') {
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
  const form = {
    action: 'https://api.web3forms.com/submit', dataset: { backend },
    addEventListener(type, fn) { if (type === 'submit') submit = fn; },
    querySelector: selector => selector === '.h-captcha' ? (captcha ? {} : null) : button,
    reset() { reset = true; },
  };
  const fields = { removeAttribute(name) { assert.ok(submit, 'guard must exist before enabling'); enabled = name === 'disabled'; } };
  const nodes = { '#enquiry-form': form, '#form-feedback': feedback, '#enquiry-fields': fields, '#submission-status': progress };
  runInNewContext(code, {
    document: { querySelector: selector => nodes[selector] ?? null },
    window: { location: { search: '' }, hcaptcha: { reset() { captchaResets++; } } }, URLSearchParams,
    FormData: class { get(name) { return name === 'access_key' ? key : name === 'h-captcha-response' ? (captcha?.token ?? null) : null; } },
    fetch: async (url, options) => {
      calls++;
      assert.equal(url, form.action);
      assert.equal(options.method, 'POST');
      return fetchResult();
    },
  });
  return {
    submit: () => submit({ preventDefault() { prevented = true; } }),
    feedback, button, label, progress,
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
