// Tiny i18n + language picker. Cycles FR → EN → ES → IT.
(function () {
  const LANGS = ['fr', 'en', 'es', 'it'];
  const KEY = 'moyenne-lang';

  const T = {
    fr: {
      'app.title': 'Calculateur de moyenne',
      'app.choose': 'Choisis ton examen',
      'cat.school': 'Lycée & Collège',
      'cat.postbac': 'Post-bac',
      'cat.international': 'Examens internationaux',
      'cat.language': 'Tests de langues',
      'btn.back': '← Changer d\'examen',
      'lbl.moyenne': 'Moyenne',
      'btn.reset': 'Réinitialiser',
      'opt.section': 'Options facultatives',
      'opt.help': 'Coche pour activer. Seuls les points <strong>au-dessus de 10</strong> comptent (bonus ×coef).',
      'opt.coef': 'bonus',
      'm.tb-fel': 'Très bien avec félicitations',
      'm.tb': 'Très bien',
      'm.b': 'Bien',
      'm.ab': 'Assez bien',
      'm.admis': 'Admis',
      'm.refuse': 'Non admis',
      'footer': 'prototype eliott',
    },
    en: {
      'app.title': 'Grade calculator',
      'app.choose': 'Choose your exam',
      'cat.school': 'High school & Middle school',
      'cat.postbac': 'Higher education (France)',
      'cat.international': 'International exams',
      'cat.language': 'Language tests',
      'btn.back': '← Change exam',
      'lbl.moyenne': 'Average',
      'btn.reset': 'Reset',
      'opt.section': 'Optional subjects',
      'opt.help': 'Check to activate. Only points <strong>above 10</strong> count (bonus ×coef).',
      'opt.coef': 'bonus',
      'm.tb-fel': 'Highest honors',
      'm.tb': 'High honors',
      'm.b': 'Honors',
      'm.ab': 'Pass with distinction',
      'm.admis': 'Pass',
      'm.refuse': 'Fail',
      'footer': "eliott's prototype",
    },
    es: {
      'app.title': 'Calculadora de promedio',
      'app.choose': 'Elige tu examen',
      'cat.school': 'Liceo & Secundaria',
      'cat.postbac': 'Estudios superiores (Francia)',
      'cat.international': 'Exámenes internacionales',
      'cat.language': 'Tests de idiomas',
      'btn.back': '← Cambiar examen',
      'lbl.moyenne': 'Promedio',
      'btn.reset': 'Reiniciar',
      'opt.section': 'Asignaturas opcionales',
      'opt.help': 'Marca para activar. Solo los puntos <strong>por encima de 10</strong> cuentan (bonus ×coef).',
      'opt.coef': 'bonus',
      'm.tb-fel': 'Sobresaliente con honores',
      'm.tb': 'Sobresaliente',
      'm.b': 'Notable',
      'm.ab': 'Bien',
      'm.admis': 'Aprobado',
      'm.refuse': 'Suspendido',
      'footer': 'prototipo de eliott',
    },
    it: {
      'app.title': 'Calcolatore di media',
      'app.choose': 'Scegli il tuo esame',
      'cat.school': 'Liceo & Scuola media',
      'cat.postbac': 'Istruzione superiore (Francia)',
      'cat.international': 'Esami internazionali',
      'cat.language': 'Test di lingua',
      'btn.back': '← Cambia esame',
      'lbl.moyenne': 'Media',
      'btn.reset': 'Reimposta',
      'opt.section': 'Materie facoltative',
      'opt.help': 'Spunta per attivare. Solo i punti <strong>sopra 10</strong> contano (bonus ×coef).',
      'opt.coef': 'bonus',
      'm.tb-fel': 'Ottimo con lode',
      'm.tb': 'Ottimo',
      'm.b': 'Buono',
      'm.ab': 'Discreto',
      'm.admis': 'Sufficiente',
      'm.refuse': 'Insufficiente',
      'footer': 'prototipo di eliott',
    },
  };

  function getLang() {
    try { return localStorage.getItem(KEY) || 'fr'; } catch (e) { return 'fr'; }
  }
  function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    applyAll();
    updateButton();
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  }
  function t(key, lang) {
    lang = lang || getLang();
    return (T[lang] && T[lang][key]) || (T.fr[key]) || key;
  }
  function applyAll() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.innerHTML = t(el.dataset.i18n, lang);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.title = t(el.dataset.i18nTitle, lang);
    });
  }

  function updateButton() {
    const btn = document.querySelector('.lang-btn');
    if (btn) btn.textContent = getLang().toUpperCase();
  }

  function buildLangButton() {
    const picker = document.querySelector('.theme-picker');
    if (!picker) { setTimeout(buildLangButton, 50); return; }
    if (picker.querySelector('.lang-btn')) return;

    const btn = document.createElement('button');
    btn.className = 'lang-btn';
    btn.textContent = getLang().toUpperCase();
    btn.title = 'Langue / Language / Idioma / Lingua';
    btn.addEventListener('click', () => {
      const idx = LANGS.indexOf(getLang());
      setLang(LANGS[(idx + 1) % LANGS.length]);
    });

    const divider = document.createElement('span');
    divider.className = 'pill-divider';

    picker.insertBefore(divider, picker.firstChild);
    picker.insertBefore(btn, divider);
    applyAll();
  }

  // Expose for inline scripts
  window.i18n = { t, getLang, setLang };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { buildLangButton(); applyAll(); });
  } else {
    buildLangButton();
    applyAll();
  }
})();
