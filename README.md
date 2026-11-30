# PresenTech (React + Vite)

Port dari aplikasi Flutter PresenTech (Workforce Time & Attendance System).

## Menjalankan

```bash
npm install
npm run dev      # development
npm run build    # build produksi ke /dist
npm run preview  # preview hasil build
```

## Struktur (mengikuti folder `lib/` di Flutter)

```
src/
├── main.jsx, App.jsx           ← main.dart, app.dart
├── index.css                   ← app_theme.dart, input_styles.dart + gaya semua komponen
├── core/
│   ├── colors.js               ← app_colors.dart
│   ├── Toast.jsx               ← snackbar.dart (showAppMessage → useToast())
│   └── clock.jsx               ← live_clock.dart (jam WIB, formatJam, formatTanggal)
├── shared/                     ← shared/widgets (AppCard, StatusPill, TopBar, FieldLabel, Dialog, TextInput)
└── features/
    ├── auth/        LoginPage
    ├── shell/       MainShell  (bottom navigation + state check-in/out & filter riwayat)
    ├── home/        HomePage, StatCard, MiniHistoryCard, TimeInfo
    ├── attendance/  AttendancePage, GeofenceMap (SVG), DataChip, ConfirmDialog
    ├── history/     HistoryPage, HistoryCard, SummaryBox
    └── profile/     ProfilePage, ProfileRow
```

Ikon memakai [lucide-react](https://lucide.dev) sebagai pengganti Material Icons.
