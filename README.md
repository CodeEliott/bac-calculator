# Calculateur de moyenne

Calculateur de moyenne minimaliste pour différents examens : Brevet, Bac (général, techno/pro, BFI), BTS, partiels univ., prépa CPGE, concours, IB, A-Levels, SAT, ACT, TOEFL, IELTS, TOEIC.

100% statique — aucun backend, aucune base de données. Les notes restent dans le navigateur via `localStorage`.

## Fonctionnalités

- Sliders 0–20 (ou échelle propre à chaque examen) pour entrer les notes
- Calcul live de la moyenne pondérée + mention
- Sensibilité par matière : `+0,XX/pt` pour voir où concentrer la révision
- Options facultatives bac (Latin, Grec, Maths expertes, DGEMC, etc.) — opt-in
- 8 thèmes visuels (Clair, Sombre, Forêt, Couchant, Océan, Néon, Cyber, Bonbon)
- Multilingue (FR / EN / ES / IT)

## Lancer en local

```bash
python3 -m http.server 4173
# ouvrir http://localhost:4173
```

## Stack

HTML / CSS / JavaScript vanilla. Aucune dépendance.
