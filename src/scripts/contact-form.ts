/**
 * Contact form behaviour (ContactBlock, mode 'form').
 *
 * - The submit button ships disabled (so a no-JS visitor can't post into the
 *   void) and is enabled here.
 * - Browser validation runs first (required first name + email, email format).
 * - Not connected (contactForm.action empty in src/data/site.ts): nothing is
 *   sent; the typed details stay in the fields and a visible message gives the
 *   email address and phone number.
 * - Connected: POSTs the fields to the action URL (Accept: application/json)
 *   and shows "Thank you" or an error with the email/phone fallback.
 */

type Key = 'notConnected' | 'sent' | 'error';

function init(form: HTMLFormElement) {
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const status = form.querySelector<HTMLElement>('[data-status]');
  const title = form.querySelector<HTMLElement>('[data-status-title]');
  const body = form.querySelector<HTMLElement>('[data-status-body]');
  const links = form.querySelector<HTMLElement>('[data-status-links]');
  const tpl = form.querySelector<HTMLTemplateElement>('template[data-messages]');
  if (!submit || !status || !title || !body || !links || !tpl) return;
  submit.disabled = false;

  const show = (key: Key) => {
    const msg = tpl.content.querySelector<HTMLElement>(`[data-key="${key}"]`);
    title.textContent = msg?.dataset.title ?? '';
    body.textContent = msg?.dataset.body ?? '';
    links.hidden = key === 'sent';
    status.hidden = false;
    status.focus();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    if (form.dataset.connected !== 'true' || !form.getAttribute('action')) {
      show('notConnected');
      return;
    }

    submit.disabled = true;
    submit.textContent = submit.dataset.sending ?? submit.textContent;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      show('sent');
    } catch {
      show('error');
    } finally {
      submit.disabled = false;
      submit.textContent = submit.dataset.label ?? submit.textContent;
    }
  });
}

document.querySelectorAll<HTMLFormElement>('form[data-contact-form]').forEach(init);
