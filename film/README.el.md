[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Ελληνικά** · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Ταινίες που ταιριάζουν με τη διάθεσή σας.

[![Ζωντανή επίδειξη](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Ταινίες](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Καμία κατασκευή](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Θέματα](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Χαρακτηριστικά

- **Ταινιοθήκη.** Εξερευνήστε ταινίες, σειρές TV και anime. Αναζητήστε, φιλτράρετε ανά είδος, χρονική περίοδο, χώρα ή βαθμολογία και ταξινομήστε τα αποτελέσματα.
- **Ανακαλύψτε με διάθεση.** Περιγράψτε την ατμόσφαιρα που αναζητάτε και λάβετε προτάσεις με εξήγηση γιατί ταιριάζουν.
- **Λεπτομέρειες και πάροχοι ροής.** Δείτε τη σύνοψη, τη διάθεση, παρόμοιους τίτλους και πού μπορείτε να παρακολουθήσετε.
- **Προσωπική λίστα παρακολούθησης.** Αποθηκεύστε τα αγαπημένα και τους τίτλους για να τα παρακολουθήσετε αργότερα χρησιμοποιώντας `localStorage`.
- **Γλώσσες και θέματα.** Επιλέξτε αγγλικά ή ρωσικά και ένα ανοιχτό ή σκούρο θέμα.

## Tech Stack

- HTML , CSS και JavaScript βανίλιας. Εκτελείται χωρίς βήμα κατασκευής ή διακομιστή.
- Διασύνδεση υγρού γυαλιού με χρήση `backdrop-filter`, χωρίς εξαρτήσεις.
- OMDb API για αφίσες και αξιολογήσεις IMDb, με στιγμιότυπο `assets/posters.json`.
- Προαιρετικό TMDB API για διαθεσιμότητα ροής και ενημερωμένες πληροφορίες.
- Τοπική αντιστοίχιση με βάση τη διάθεση που υποστηρίζεται από ένα συνώνυμο λεξικό και μεταδεδομένα τίτλου.
- GitHub Pages.

## Ζωντανή επίδειξη

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Αλλαγή `projectName` σε `assets/config.js` να μετονομάσετε το έργο.

Τρέξιμο `OMDB_KEY=… node scripts/fetch-posters.mjs` για λήψη αφισών και αξιολογήσεων. Οι πάροχοι ροής απαιτούν κλειδί TMDB API.

Για χρήση χωρίς εξωτερικές υπηρεσίες, οι αφίσες αποθηκεύονται σε `assets/posters/` και βαθμολογίες σε `assets/posters.json`. Για να προσθέσετε νέους τίτλους, εκτελέστε `OMDB_KEY=… node scripts/fetch-posters.mjs`, τότε `node scripts/localize-posters.mjs` για να κατεβάσετε αφίσες στο αποθετήριο και `node scripts/update-ratings.mjs` για ανανέωση αξιολογήσεων από δημόσια δεδομένα IMDb χωρίς κλειδί API.
