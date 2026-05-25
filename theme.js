// Theme picker — applies + persists user choice across pages.
(function () {
  const THEMES = ['clair', 'sombre', 'foret', 'couchant', 'ocean', 'neon', 'cyber', 'bonbon'];
  const LABELS = {
    clair: 'Clair', sombre: 'Sombre', foret: 'Forêt', couchant: 'Couchant', ocean: 'Océan',
    neon: 'Néon', cyber: 'Cyber', bonbon: 'Bonbon',
  };
  const KEY = 'moyenne-theme';

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    document.querySelectorAll('.swatch').forEach(s => {
      s.classList.toggle('active', s.dataset.theme === t);
    });
    try { localStorage.setItem(KEY, t); } catch (e) {}
  }

  // Apply theme as early as possible (before DOM build) to avoid flash.
  const saved = (() => { try { return localStorage.getItem(KEY); } catch (e) { return null; } })();
  const initial = saved && THEMES.includes(saved)
    ? saved
    : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair');
  document.documentElement.setAttribute('data-theme', initial);

  function buildPicker() {
    if (document.querySelector('.theme-picker')) return; // already in HTML
    const picker = document.createElement('div');
    picker.className = 'theme-picker';
    picker.setAttribute('role', 'toolbar');
    picker.setAttribute('aria-label', 'Thème');
    THEMES.forEach(t => {
      const btn = document.createElement('button');
      btn.className = 'swatch s-' + t;
      btn.dataset.theme = t;
      btn.title = LABELS[t];
      btn.addEventListener('click', () => applyTheme(t));
      picker.appendChild(btn);
    });
    document.body.appendChild(picker);
    applyTheme(initial); // refresh active class
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildPicker);
  } else {
    buildPicker();
  }
})();
