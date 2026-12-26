/* Protected preview gate for bohunek5.github.io/mhzima (PBKDF2-SHA-256, no plaintext credentials) */
(() => {
  'use strict';
  const root = new URL('./', document.currentScript.src);
  const expected = 'ff6a24af888fee4560b1953963cb81f544c679209ddf670c5ed534543328de95';
  const salt = 'mh-zima-pages-access-20261226';
  const iterations = 210000;
  const key = 'mh-zima-preview-access-v2';
  const login = new URL('access.html', root);
  const norm = (p) => p.replace(/\/index\.html$/i, '').replace(/\/+$/, '');
  const isLogin = norm(location.pathname) === norm(login.pathname);
  const unlocked = () => { try { return sessionStorage.getItem(key) === expected; } catch { return false; } };

  function destination() {
    const next = new URLSearchParams(location.search).get('next') || './';
    const url = new URL(next, root);
    return url.origin === root.origin && url.pathname.startsWith(root.pathname) && norm(url.pathname) !== norm(login.pathname)
      ? url.href
      : root.href;
  }

  if (!isLogin) {
    if (unlocked()) return;
    document.documentElement.style.visibility = 'hidden';
    login.searchParams.set('next', location.pathname + location.search + location.hash);
    location.replace(login.href);
    return;
  }

  if (unlocked()) {
    location.replace(destination());
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#access-form');
    const userField = document.querySelector('#site-login');
    const passField = document.querySelector('#site-password');
    const status = document.querySelector('#access-status');
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      button.disabled = true;
      status.textContent = '';
      try {
        const combined = userField.value.trim().toLowerCase() + ':' + passField.value;
        const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(combined), 'PBKDF2', false, ['deriveBits']);
        const bits = await crypto.subtle.deriveBits(
          { name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations, hash: 'SHA-256' },
          material,
          256
        );
        const actual = Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
        if (actual !== expected) {
          status.textContent = 'Nieprawidłowy login lub hasło. Spróbuj ponownie.';
          passField.setAttribute('aria-invalid', 'true');
          passField.focus();
          passField.select();
          return;
        }
        passField.removeAttribute('aria-invalid');
        try {
          sessionStorage.setItem(key, actual);
          if (!unlocked()) throw new Error('storage');
        } catch {
          status.textContent = 'Włącz pamięć sesji przeglądarki, aby otworzyć podgląd.';
          return;
        }
        passField.value = '';
        location.replace(destination());
      } catch {
        status.textContent = 'Nie udało się zweryfikować dostępu. Otwórz stronę przez HTTPS.';
      } finally {
        button.disabled = false;
      }
    });
  }, { once: true });
})();
