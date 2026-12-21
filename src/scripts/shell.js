export function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2600);
}

export function initShell() {
  document.querySelectorAll('[data-theme-toggle]').forEach((b) =>
    b.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('zw-theme', next);
    })
  );
  if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
}

/*
  Formulir: tandai isian opsional, validasi di tempat, dan pesan yang menjelaskan langkah berikutnya.
  Isian dengan atribut required dianggap wajib. Pesan khusus bisa diberikan lewat data-error.
*/
const labelOf = (el) => {
  const f = el.closest('.field');
  const l = f && f.querySelector('.label');
  return (l ? l.childNodes[0].textContent : el.name || 'Isian ini').trim();
};

function messageFor(el) {
  if (el.type === 'checkbox') return el.checked ? '' : el.dataset.error || 'Centang pernyataan ini untuk melanjutkan.';
  const v = el.value.trim();
  if (!v) return el.dataset.error || `${labelOf(el)} wajib diisi.`;
  if (el.inputMode === 'tel' && v.replace(/\D/g, '').length < 9) return 'Nomor WhatsApp minimal 9 digit, contoh 0812 3456 7890.';
  if (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return 'Alamat email belum lengkap, contoh nama@domain.com.';
  return '';
}

export function setError(el, msg) {
  const host = el.closest('.field') || el.parentElement;
  let err = host.querySelector(':scope > .field-error');
  if (!msg) {
    el.removeAttribute('aria-invalid');
    if (err) err.remove();
    return;
  }
  el.setAttribute('aria-invalid', 'true');
  if (!err) {
    err = document.createElement('span');
    err.className = 'field-error';
    err.id = `${el.name || 'f'}-err-${Math.random().toString(36).slice(2, 7)}`;
    host.appendChild(err);
    el.setAttribute('aria-describedby', err.id);
  }
  err.textContent = msg;
}

export function initForm(form) {
  form.setAttribute('novalidate', '');
  form.querySelectorAll('.field').forEach((f) => {
    const el = f.querySelector('input:not([type=radio]):not([type=checkbox]):not([type=hidden]), select, textarea');
    const l = f.querySelector(':scope > .label, :scope > legend.label');
    if (el && l && !el.required && !l.querySelector('.opt')) l.insertAdjacentHTML('beforeend', '<span class="opt">Opsional</span>');
  });
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) setError(e.target, messageFor(e.target)); });
  form.addEventListener('change', (e) => { if (e.target.getAttribute('aria-invalid')) setError(e.target, messageFor(e.target)); });
}

/** Mengembalikan true bila semua isian wajib valid. */
export function validateForm(form) {
  const fields = [...form.querySelectorAll('[required]')];
  const bad = [];
  fields.forEach((el) => {
    const msg = messageFor(el);
    setError(el, msg);
    if (msg) bad.push(el);
  });
  let alert = form.querySelector(':scope > .form-alert');
  if (!bad.length) { if (alert) alert.remove(); return true; }
  if (!alert) {
    alert = document.createElement('div');
    alert.className = 'form-alert';
    alert.setAttribute('role', 'alert');
    form.prepend(alert);
  }
  alert.textContent = bad.length === 1
    ? 'Ada 1 isian yang perlu dilengkapi. Periksa bagian yang ditandai, lalu kirim lagi.'
    : `Ada ${bad.length} isian yang perlu dilengkapi. Periksa bagian yang ditandai, lalu kirim lagi.`;
  bad[0].focus();
  return false;
}
