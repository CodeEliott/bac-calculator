// All exam configurations. Each exam has:
//   scale         : default per-subject slider {min, max, step}
//   displayScale  : optional override for the displayed total {max, decimals}
//   mode          : 'weighted-avg' (default) | 'sum'
//   groups        : sections shown in the calculator
//   subjects      : list of subjects with {id, name, emoji, coef, group, scale?}
//   bonusOptions  : optional (only shown if scale is /20 weighted-avg)
//   mentions      : threshold table for the final result
//
// Mention labels can be a string or { key: 'm.tb' } to use the i18n dictionary.

// ─── Mentions reusables ──────────────────────────────────────────
const MENTIONS_BAC = [
  { min: 18, key: 'm.tb-fel', cls: 'tb' },
  { min: 16, key: 'm.tb',     cls: 'tb' },
  { min: 14, key: 'm.b',      cls: 'b'  },
  { min: 12, key: 'm.ab',     cls: 'ab' },
  { min: 10, key: 'm.admis',  cls: 'passable' },
  { min: 0,  key: 'm.refuse', cls: 'refuse'   },
];
const MENTIONS_BREVET = [
  { min: 16, key: 'm.tb',     cls: 'tb' },
  { min: 14, key: 'm.b',      cls: 'b'  },
  { min: 12, key: 'm.ab',     cls: 'ab' },
  { min: 10, key: 'm.admis',  cls: 'passable' },
  { min: 0,  key: 'm.refuse', cls: 'refuse'   },
];

// ─── Bac général shared subjects ────────────────────────────────
const BAC_GENERAL_SUBJECTS = [
  { id: 'philo',    name: 'Philosophie',                 emoji: '🤔', coef: 8,  group: 'terminales' },
  { id: 'grandoral',name: 'Grand Oral',                  emoji: '🎤', coef: 10, group: 'terminales' },
  { id: 'spe1',     name: 'Spécialité 1',                emoji: '📘', coef: 16, group: 'terminales' },
  { id: 'spe2',     name: 'Spécialité 2',                emoji: '📗', coef: 16, group: 'terminales' },
  { id: 'fr-ecrit', name: 'Français — écrit (anticipé)', emoji: '📝', coef: 5,  group: 'terminales' },
  { id: 'fr-oral',  name: 'Français — oral (anticipé)',  emoji: '🗣️', coef: 5,  group: 'terminales' },
  { id: 'hg',       name: 'Histoire-Géographie',         emoji: '🗺️', coef: 6,  group: 'continu' },
  { id: 'lv1',      name: 'LV1',                         emoji: '🇬🇧', coef: 6,  group: 'continu' },
  { id: 'lv2',      name: 'LV2',                         emoji: '💬', coef: 6,  group: 'continu' },
  { id: 'eps',      name: 'EPS',                         emoji: '🏃', coef: 6,  group: 'continu' },
  { id: 'ens-sci',  name: 'Enseignement scientifique',   emoji: '🔬', coef: 6,  group: 'continu' },
  { id: 'emc',      name: 'EMC',                         emoji: '⚖️', coef: 2,  group: 'continu' },
  { id: 'spe-abd',  name: 'Spécialité abandonnée (1ère)',emoji: '📕', coef: 8,  group: 'continu' },
];

const BAC_BONUS_OPTIONS = [
  { id: 'latin',     name: 'Latin',                  emoji: '📜', coef: 2 },
  { id: 'grec',      name: 'Grec ancien',            emoji: '🏛️', coef: 2 },
  { id: 'lv3',       name: 'LV3',                    emoji: '💬', coef: 2 },
  { id: 'maths-exp', name: 'Maths expertes',         emoji: '🧮', coef: 2 },
  { id: 'maths-co',  name: 'Maths complémentaires',  emoji: '➗', coef: 2 },
  { id: 'dgemc',     name: 'DGEMC',                  emoji: '⚖️', coef: 2 },
  { id: 'eps-opt',   name: 'EPS option',             emoji: '🏃', coef: 2 },
  { id: 'arts-opt',  name: 'Arts (option)',          emoji: '🎨', coef: 2 },
  { id: 'hippo',     name: 'Hippologie / Équitation',emoji: '🐴', coef: 2 },
];
const TECHNO_BONUS_OPTIONS = [
  { id: 'lv3',      name: 'LV3',                emoji: '💬', coef: 2 },
  { id: 'eps-opt',  name: 'EPS option',         emoji: '🏃', coef: 2 },
  { id: 'arts-opt', name: 'Atelier artistique', emoji: '🎨', coef: 2 },
  { id: 'hippo',    name: 'Hippologie',         emoji: '🐴', coef: 2 },
];

// ─── EXAMS ───────────────────────────────────────────────────────
const EXAMS = {

  // ── Lycée & Collège ────────────────────────────────────────────
  'bac-general': {
    title: 'Bac général',
    subtitle: 'Bac général (terminale). Glisser pour ajuster les notes.',
    scale: { min: 0, max: 20, step: 0.5 },
    mode: 'weighted-avg',
    groups: [
      { id: 'terminales', label: 'Épreuves terminales' },
      { id: 'continu',    label: 'Contrôle continu' },
    ],
    subjects: BAC_GENERAL_SUBJECTS,
    bonusOptions: BAC_BONUS_OPTIONS,
    mentions: MENTIONS_BAC,
  },
  'bfi': {
    title: 'BFI — Bac Français International',
    subtitle: 'Bac général + 3 épreuves spécifiques (anglais), coef 20 chacune.',
    scale: { min: 0, max: 20, step: 0.5 },
    mode: 'weighted-avg',
    groups: [
      { id: 'terminales', label: 'Épreuves terminales' },
      { id: 'continu',    label: 'Contrôle continu' },
      { id: 'bfi',        label: 'Épreuves spécifiques BFI — Anglais' },
    ],
    subjects: [
      ...BAC_GENERAL_SUBJECTS,
      { id: 'bfi-en',  name: 'Anglais approfondi',         emoji: '🇬🇧', coef: 20, group: 'bfi' },
      { id: 'bfi-hk',  name: 'HK English (DNL Hist-Géo)',  emoji: '🌐', coef: 20, group: 'bfi' },
      { id: 'bfi-cdm', name: 'Connaissance du Monde',      emoji: '🌎', coef: 20, group: 'bfi' },
    ],
    bonusOptions: BAC_BONUS_OPTIONS,
    mentions: MENTIONS_BAC,
  },
  'bac-techno': {
    title: 'Bac technologique / professionnel',
    subtitle: 'Structure type du bac techno. À ajuster selon ta filière (STMG, STI2D, pro…).',
    scale: { min: 0, max: 20, step: 0.5 },
    mode: 'weighted-avg',
    groups: [
      { id: 'terminales', label: 'Épreuves terminales' },
      { id: 'continu',    label: 'Contrôle continu' },
    ],
    subjects: [
      { id: 'philo-t',    name: 'Philosophie',                 emoji: '🤔', coef: 4,  group: 'terminales' },
      { id: 'go-t',       name: 'Grand Oral',                  emoji: '🎤', coef: 14, group: 'terminales' },
      { id: 'spe1-t',     name: 'Spécialité 1',                emoji: '📘', coef: 16, group: 'terminales' },
      { id: 'spe2-t',     name: 'Spécialité 2',                emoji: '📗', coef: 16, group: 'terminales' },
      { id: 'fr-ecrit-t', name: 'Français — écrit (anticipé)', emoji: '📝', coef: 5,  group: 'terminales' },
      { id: 'fr-oral-t',  name: 'Français — oral (anticipé)',  emoji: '🗣️', coef: 5,  group: 'terminales' },
      { id: 'hg-t',     name: 'Histoire-Géographie',           emoji: '🗺️', coef: 6, group: 'continu' },
      { id: 'lv1-t',    name: 'LV1',                           emoji: '🇬🇧', coef: 6, group: 'continu' },
      { id: 'lv2-t',    name: 'LV2 + ETLV',                    emoji: '💬', coef: 6, group: 'continu' },
      { id: 'maths-t',  name: 'Mathématiques',                 emoji: '➗', coef: 6, group: 'continu' },
      { id: 'eps-t',    name: 'EPS',                           emoji: '🏃', coef: 6, group: 'continu' },
      { id: 'emc-t',    name: 'EMC',                           emoji: '⚖️', coef: 2, group: 'continu' },
      { id: 'spe-abd-t',name: 'Spécialité abandonnée (1ère)',  emoji: '📕', coef: 8, group: 'continu' },
    ],
    bonusOptions: TECHNO_BONUS_OPTIONS,
    mentions: MENTIONS_BAC,
  },
  'brevet': {
    title: 'Brevet (DNB)',
    subtitle: 'Diplôme national du brevet (3ème).',
    scale: { min: 0, max: 20, step: 0.5 },
    mode: 'weighted-avg',
    groups: [
      { id: 'epreuves', label: 'Épreuves finales' },
      { id: 'continu',  label: 'Contrôle continu (moyennes annuelles)' },
    ],
    subjects: [
      { id: 'fr-ep',   name: 'Français (écrit)',            emoji: '📝', coef: 4, group: 'epreuves' },
      { id: 'ma-ep',   name: 'Mathématiques',               emoji: '➗', coef: 4, group: 'epreuves' },
      { id: 'hg-ep',   name: 'Histoire-Géo + EMC',          emoji: '🗺️', coef: 2, group: 'epreuves' },
      { id: 'sc-ep',   name: 'Sciences (Physique + SVT/Techno)', emoji: '🔬', coef: 2, group: 'epreuves' },
      { id: 'oral',    name: 'Oral de soutenance',          emoji: '🎤', coef: 4, group: 'epreuves' },
      { id: 'fr-cc',   name: 'Français',                    emoji: '📚', coef: 2, group: 'continu' },
      { id: 'ma-cc',   name: 'Mathématiques',               emoji: '🧮', coef: 2, group: 'continu' },
      { id: 'hg-cc',   name: 'Histoire-Géographie',         emoji: '🌍', coef: 1, group: 'continu' },
      { id: 'emc-cc',  name: 'EMC',                         emoji: '⚖️', coef: 1, group: 'continu' },
      { id: 'lv1-cc',  name: 'LV1 (Anglais)',               emoji: '🇬🇧', coef: 2, group: 'continu' },
      { id: 'lv2-cc',  name: 'LV2',                         emoji: '💬', coef: 1, group: 'continu' },
      { id: 'pc-cc',   name: 'Physique-Chimie',             emoji: '⚗️', coef: 1, group: 'continu' },
      { id: 'svt-cc',  name: 'SVT',                         emoji: '🧬', coef: 1, group: 'continu' },
      { id: 'tech-cc', name: 'Technologie',                 emoji: '⚙️', coef: 1, group: 'continu' },
      { id: 'eps-cc',  name: 'EPS',                         emoji: '🏃', coef: 1, group: 'continu' },
      { id: 'arts-cc', name: 'Arts plastiques',             emoji: '🎨', coef: 1, group: 'continu' },
      { id: 'mus-cc',  name: 'Éducation musicale',          emoji: '🎵', coef: 1, group: 'continu' },
    ],
    mentions: MENTIONS_BREVET,
  },

  // ── Post-bac (France) ──────────────────────────────────────────
  'bts': {
    title: 'BTS',
    subtitle: 'Structure type d\'un BTS tertiaire / industriel. À adapter à ta spécialité.',
    scale: { min: 0, max: 20, step: 0.5 },
    mode: 'weighted-avg',
    groups: [
      { id: 'general', label: 'Épreuves générales' },
      { id: 'pro',     label: 'Épreuves professionnelles' },
    ],
    subjects: [
      { id: 'cge',   name: 'Culture générale et expression', emoji: '📚', coef: 3, group: 'general' },
      { id: 'lv1',   name: 'LV1',                            emoji: '🇬🇧', coef: 3, group: 'general' },
      { id: 'maths', name: 'Mathématiques',                  emoji: '🧮', coef: 2, group: 'general' },
      { id: 'eco',   name: 'Économie / Droit (si tertiaire)',emoji: '⚖️', coef: 3, group: 'general' },
      { id: 'mgmt',  name: 'Management',                     emoji: '📊', coef: 2, group: 'general' },
      { id: 'e4',    name: 'E4 — Étude de cas / Projet',     emoji: '🛠️', coef: 4, group: 'pro' },
      { id: 'e5',    name: 'E5 — Épreuve pro principale',    emoji: '💼', coef: 5, group: 'pro' },
      { id: 'e6',    name: 'E6 — Stage / projet',            emoji: '📁', coef: 4, group: 'pro' },
    ],
    mentions: MENTIONS_BAC,
  },
  'univ': {
    title: 'Partiels université (L1 / L2 / L3)',
    subtitle: 'Structure générique — adapte les noms et coefs à ta licence.',
    scale: { min: 0, max: 20, step: 0.5 },
    mode: 'weighted-avg',
    groups: [
      { id: 's1', label: 'Semestre — UE principales' },
      { id: 's2', label: 'UE transversales / langues' },
    ],
    subjects: [
      { id: 'ue1', name: 'UE 1 — Fondamentale',         emoji: '📘', coef: 6, group: 's1' },
      { id: 'ue2', name: 'UE 2 — Fondamentale',         emoji: '📗', coef: 6, group: 's1' },
      { id: 'ue3', name: 'UE 3 — Fondamentale',         emoji: '📙', coef: 6, group: 's1' },
      { id: 'ue4', name: 'UE 4 — Complémentaire',       emoji: '📕', coef: 4, group: 's1' },
      { id: 'ue-lv',  name: 'UE Langue',                emoji: '💬', coef: 3, group: 's2' },
      { id: 'ue-tr',  name: 'UE Transversale / Méthodo',emoji: '🧭', coef: 3, group: 's2' },
    ],
    mentions: MENTIONS_BAC,
  },
  'prepa': {
    title: 'Prépa (CPGE)',
    subtitle: 'Prépa scientifique type (MPSI/PCSI). Mixe DS, khôlles et concours blancs.',
    scale: { min: 0, max: 20, step: 0.5 },
    mode: 'weighted-avg',
    groups: [
      { id: 'ecrit', label: 'Écrit (DS / concours blancs)' },
      { id: 'oral',  label: 'Oral (khôlles / TIPE)' },
    ],
    subjects: [
      { id: 'maths-e',  name: 'Mathématiques',          emoji: '🧮', coef: 7, group: 'ecrit' },
      { id: 'physi-e',  name: 'Physique-Chimie',        emoji: '⚗️', coef: 5, group: 'ecrit' },
      { id: 'si-e',     name: 'SI / Informatique',      emoji: '⚙️', coef: 4, group: 'ecrit' },
      { id: 'fr-e',     name: 'Français-Philo',         emoji: '📝', coef: 3, group: 'ecrit' },
      { id: 'lv1-e',    name: 'LV1',                    emoji: '🇬🇧', coef: 3, group: 'ecrit' },
      { id: 'maths-k',  name: 'Khôlles maths',          emoji: '🗣️', coef: 3, group: 'oral' },
      { id: 'physi-k',  name: 'Khôlles physique',       emoji: '🗣️', coef: 3, group: 'oral' },
      { id: 'fr-k',     name: 'Khôlles français',       emoji: '🗣️', coef: 2, group: 'oral' },
      { id: 'lv1-k',    name: 'Khôlles LV1',            emoji: '🗣️', coef: 2, group: 'oral' },
      { id: 'tipe',     name: 'TIPE',                   emoji: '🔬', coef: 2, group: 'oral' },
    ],
    mentions: MENTIONS_BAC,
  },
  'concours': {
    title: 'Concours grandes écoles',
    subtitle: 'Coefs génériques (filière scientifique). Ajuste selon l\'école visée (X, Centrale, Mines…).',
    scale: { min: 0, max: 20, step: 0.5 },
    mode: 'weighted-avg',
    groups: [
      { id: 'ecrit', label: 'Écrit' },
      { id: 'oral',  label: 'Oral' },
    ],
    subjects: [
      { id: 'maths',  name: 'Mathématiques',     emoji: '🧮', coef: 7, group: 'ecrit' },
      { id: 'physi',  name: 'Physique-Chimie',   emoji: '⚗️', coef: 5, group: 'ecrit' },
      { id: 'info',   name: 'Informatique',      emoji: '💻', coef: 3, group: 'ecrit' },
      { id: 'fr',     name: 'Français',          emoji: '📝', coef: 3, group: 'ecrit' },
      { id: 'lv1',    name: 'LV1',               emoji: '🇬🇧', coef: 3, group: 'ecrit' },
      { id: 'maths-o',name: 'Mathématiques (oral)', emoji: '🗣️', coef: 4, group: 'oral' },
      { id: 'physi-o',name: 'Physique (oral)',      emoji: '🗣️', coef: 4, group: 'oral' },
      { id: 'tp',     name: 'TP / TIPE',            emoji: '🔬', coef: 3, group: 'oral' },
      { id: 'lv1-o',  name: 'LV1 (oral)',           emoji: '🗣️', coef: 2, group: 'oral' },
    ],
    mentions: MENTIONS_BAC,
  },

  // ── International ─────────────────────────────────────────────
  'ib': {
    title: 'International Baccalaureate (IB)',
    subtitle: '6 subjects /7 + Core (TOK/EE) bonus /3 = total /45.',
    scale: { min: 1, max: 7, step: 1 },
    displayScale: { max: 45, decimals: 0 },
    mode: 'sum',
    groups: [
      { id: 'subjects', label: 'Subjects (each /7)' },
      { id: 'core',     label: 'Core (bonus /3)' },
    ],
    subjects: [
      { id: 'g1', name: 'Group 1 — Studies in Language & Literature', emoji: '📚', coef: 1, group: 'subjects' },
      { id: 'g2', name: 'Group 2 — Language Acquisition',             emoji: '🗣️', coef: 1, group: 'subjects' },
      { id: 'g3', name: 'Group 3 — Individuals & Societies',          emoji: '🌍', coef: 1, group: 'subjects' },
      { id: 'g4', name: 'Group 4 — Sciences',                         emoji: '🔬', coef: 1, group: 'subjects' },
      { id: 'g5', name: 'Group 5 — Mathematics',                      emoji: '🧮', coef: 1, group: 'subjects' },
      { id: 'g6', name: 'Group 6 — The Arts (or +group)',             emoji: '🎨', coef: 1, group: 'subjects' },
      { id: 'core', name: 'TOK + Extended Essay (bonus)', emoji: '⭐', coef: 1, group: 'core',
        scale: { min: 0, max: 3, step: 1 } },
    ],
    mentions: [
      { min: 40, label: 'Excellent (bilingual possible)', cls: 'tb' },
      { min: 36, label: 'Strong',                         cls: 'b'  },
      { min: 30, label: 'Solid',                          cls: 'ab' },
      { min: 24, label: 'Pass',                           cls: 'passable' },
      { min: 0,  label: 'Fail',                           cls: 'refuse'   },
    ],
  },
  'a-levels': {
    title: 'A-Levels (UK)',
    subtitle: 'Letter grade per subject: A*=6, A=5, B=4, C=3, D=2, E=1, U=0. Computed average shown out of 6.',
    scale: { min: 0, max: 6, step: 1 },
    displayScale: { max: 6, decimals: 2 },
    mode: 'weighted-avg',
    groups: [
      { id: 'main', label: 'Subjects' },
    ],
    subjects: [
      { id: 's1', name: 'Subject 1', emoji: '📘', coef: 1, group: 'main' },
      { id: 's2', name: 'Subject 2', emoji: '📗', coef: 1, group: 'main' },
      { id: 's3', name: 'Subject 3', emoji: '📙', coef: 1, group: 'main' },
      { id: 's4', name: 'Subject 4 (optional, EPQ etc.)', emoji: '📕', coef: 0.5, group: 'main' },
    ],
    mentions: [
      { min: 5.5, label: 'AAA* — Oxbridge range',     cls: 'tb' },
      { min: 5.0, label: 'AAA — Russell Group',       cls: 'tb' },
      { min: 4.5, label: 'AAB',                       cls: 'b'  },
      { min: 4.0, label: 'ABB',                       cls: 'ab' },
      { min: 3.0, label: 'CCC — Pass',                cls: 'passable' },
      { min: 0,   label: 'Below CCC',                 cls: 'refuse' },
    ],
  },
  'sat': {
    title: 'SAT',
    subtitle: 'Two sections /800 each — Math and Reading & Writing — total /1600.',
    scale: { min: 200, max: 800, step: 10 },
    displayScale: { max: 1600, decimals: 0 },
    mode: 'sum',
    groups: [
      { id: 'main', label: 'Sections' },
    ],
    subjects: [
      { id: 'rw',   name: 'Reading & Writing', emoji: '📖', coef: 1, group: 'main' },
      { id: 'math', name: 'Math',              emoji: '🧮', coef: 1, group: 'main' },
    ],
    mentions: [
      { min: 1500, label: 'Top 1% (Ivy-competitive)', cls: 'tb' },
      { min: 1400, label: 'Top 5%',                   cls: 'tb' },
      { min: 1300, label: 'Top 10%',                  cls: 'b'  },
      { min: 1200, label: 'Top 25%',                  cls: 'ab' },
      { min: 1000, label: 'Average',                  cls: 'passable' },
      { min: 0,    label: 'Below average',            cls: 'refuse' },
    ],
  },
  'act': {
    title: 'ACT',
    subtitle: 'Four sections /36 (English, Math, Reading, Science). Composite = average /36.',
    scale: { min: 1, max: 36, step: 1 },
    displayScale: { max: 36, decimals: 1 },
    mode: 'weighted-avg',
    groups: [
      { id: 'main', label: 'Sections (each /36)' },
    ],
    subjects: [
      { id: 'eng',  name: 'English', emoji: '📝', coef: 1, group: 'main' },
      { id: 'math', name: 'Math',    emoji: '🧮', coef: 1, group: 'main' },
      { id: 'read', name: 'Reading', emoji: '📖', coef: 1, group: 'main' },
      { id: 'sci',  name: 'Science', emoji: '🔬', coef: 1, group: 'main' },
    ],
    mentions: [
      { min: 33, label: 'Top 1%',          cls: 'tb' },
      { min: 30, label: 'Top 5%',          cls: 'tb' },
      { min: 27, label: 'Top 10%',         cls: 'b'  },
      { min: 24, label: 'Above average',   cls: 'ab' },
      { min: 20, label: 'Average',         cls: 'passable' },
      { min: 0,  label: 'Below average',   cls: 'refuse' },
    ],
  },

  // ── Language tests ────────────────────────────────────────────
  'toefl': {
    title: 'TOEFL iBT',
    subtitle: 'Four sections /30 — Reading, Listening, Speaking, Writing — total /120.',
    scale: { min: 0, max: 30, step: 1 },
    displayScale: { max: 120, decimals: 0 },
    mode: 'sum',
    groups: [
      { id: 'main', label: 'Sections (each /30)' },
    ],
    subjects: [
      { id: 'reading',   name: 'Reading',   emoji: '📖', coef: 1, group: 'main' },
      { id: 'listening', name: 'Listening', emoji: '👂', coef: 1, group: 'main' },
      { id: 'speaking',  name: 'Speaking',  emoji: '🗣️', coef: 1, group: 'main' },
      { id: 'writing',   name: 'Writing',   emoji: '✍️', coef: 1, group: 'main' },
    ],
    mentions: [
      { min: 110, label: 'Advanced (top universities)', cls: 'tb' },
      { min: 100, label: 'C1+',                         cls: 'tb' },
      { min: 90,  label: 'C1',                          cls: 'b'  },
      { min: 80,  label: 'B2 confirmé',                 cls: 'ab' },
      { min: 65,  label: 'B2',                          cls: 'passable' },
      { min: 0,   label: 'En dessous B2',               cls: 'refuse' },
    ],
  },
  'ielts': {
    title: 'IELTS',
    subtitle: 'Four sections /9 (Listening, Reading, Writing, Speaking). Overall = average /9.',
    scale: { min: 0, max: 9, step: 0.5 },
    displayScale: { max: 9, decimals: 1 },
    mode: 'weighted-avg',
    groups: [
      { id: 'main', label: 'Sections (each /9)' },
    ],
    subjects: [
      { id: 'listening', name: 'Listening', emoji: '👂', coef: 1, group: 'main' },
      { id: 'reading',   name: 'Reading',   emoji: '📖', coef: 1, group: 'main' },
      { id: 'writing',   name: 'Writing',   emoji: '✍️', coef: 1, group: 'main' },
      { id: 'speaking',  name: 'Speaking',  emoji: '🗣️', coef: 1, group: 'main' },
    ],
    mentions: [
      { min: 8.5, label: 'Expert (C2)',     cls: 'tb' },
      { min: 7,   label: 'C1',              cls: 'b'  },
      { min: 6,   label: 'B2',              cls: 'ab' },
      { min: 5,   label: 'B1',              cls: 'passable' },
      { min: 4,   label: 'A2',              cls: 'refuse' },
      { min: 0,   label: 'Below A2',        cls: 'refuse' },
    ],
  },
  'toeic': {
    title: 'TOEIC Listening & Reading',
    subtitle: 'Listening /495 + Reading /495 = total /990.',
    scale: { min: 5, max: 495, step: 5 },
    displayScale: { max: 990, decimals: 0 },
    mode: 'sum',
    groups: [
      { id: 'main', label: 'Sections (each /495)' },
    ],
    subjects: [
      { id: 'listening', name: 'Listening', emoji: '👂', coef: 1, group: 'main' },
      { id: 'reading',   name: 'Reading',   emoji: '📖', coef: 1, group: 'main' },
    ],
    mentions: [
      { min: 945, label: 'C1 — Maîtrise totale', cls: 'tb' },
      { min: 785, label: 'B2',                   cls: 'b'  },
      { min: 550, label: 'B1',                   cls: 'ab' },
      { min: 405, label: 'A2',                   cls: 'passable' },
      { min: 0,   label: 'Below A2',             cls: 'refuse' },
    ],
  },
};

window.EXAMS = EXAMS;
