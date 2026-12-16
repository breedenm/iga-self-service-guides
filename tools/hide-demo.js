// Hides demo-only parts of the app so main-guide screenshots look like production.
(() => {
  const hide = (el) => { if (el) el.style.display = 'none'; };
  const text = (el) => (el.textContent || '').trim();
  document.querySelectorAll('header .mantine-Badge-root').forEach((b) => { if (/^DEMO$|\d{1,2}\/\d{1,2}\/\d{4}/.test(text(b))) hide(b); });
  hide(document.querySelector('[aria-label="Switch demo persona"]')?.closest('.mantine-Select-root, .mantine-InputWrapper-root'));
  document.querySelectorAll('header p, header span').forEach((t) => { if (text(t) === 'Persona') hide(t); });
  document.querySelectorAll('header button').forEach((b) => { if (text(b) === 'Demo') hide(b); });
  document.querySelectorAll('h4').forEach((h) => { if (text(h) === 'Demo script') hide(h.closest('.mantine-Card-root')); });
  document.querySelectorAll('.mantine-Badge-root').forEach((b) => { if (text(b) === 'DEMO') hide(b); });
  document.querySelectorAll('main button').forEach((b) => { if (/^Simulate /.test(text(b))) hide(b); });
})();
