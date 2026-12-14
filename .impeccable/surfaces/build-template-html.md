---
version: 1
slug: "build-template-html"
primary_target: "build/template.html"
related_targets: ["index.html"]
---

# Surface Brief: Clinical Cards Web Workbench (`build/template.html` -> `index.html`)

- **Scope:** Full visual redesign of the single-file static clinical reference and learning workbench across home disease/tool/symptom launcher (`#v-chon`), disease views (`#v-tong`, `#v-the`, `#v-danhgia`, `#v-kham`, `#v-dieutri`, `#v-lieu`, `#v-mophong`, `#v-kiemtra`, `#v-ontap`, `#v-duyet`, `#v-bang`), and cross-disease tools (`?cong_cu=thuoc`, `?cong_cu=nguong`).
- **Mode:** `operate` (code-led).
- **Audience & Job:** Vietnamese primary care / clinic physicians on mobile phones and clinic computers looking up guidelines, filtering cards by patient age/weight/height/sex, evaluating clinical rules, calculating doses, and reviewing/studying 7 disease packs offline.
- **Constraints:** Preserve every DOM ID/selector tested by `sh build/dung.sh`, keep single static HTML file output with zero backend and zero PII transmission, never soften unvalidated/`[Suy ra]`/red-flag warnings or source page citations, support smooth light and dark (night-shift) modes.

## Direction contract

- **THESIS:** Calm, medical blue-red-white clinical checklist workbench where patient context collapses to a single tappable ribbon and every IF/THEN clinical rule scans cleanly in under a second—refusing both the old harsh brutalist black-and-white 2px-box timetable and flashy marketing/bloated hospital ERP chrome.
- **OWN-WORLD:** Soft cool-white clinic paper (`#F5F8FC`) and pure white cards (`#FFFFFF`) paired with calm medical navy-blue shell/actions (`#124E82` / `#1D63A1`), soft ice-blue tint (`#EDF4FB`) for patient ribbon and `THÌ` action bands, unmistakable clinical red (`#C81E1E` / `#FEF2F2`) strictly for severe warnings and alerts, warm amber (`#B45309` / `#FFFBEB`) strictly for `[Suy ra]` and unvalidated badges, clean Vietnamese sans (`Be Vietnam Pro`) with `IBM Plex Mono` tabular numerals for codes, doses, and page citations, and a low-glare dark night-shift mode (`#0E1520`).
- **STORY:** Physicians immediately choose a disease or jump straight into symptom/drug/age-threshold lookup from the first viewport, adjust compact patient parameters without losing card space, scan separated `NẾU` / `THÌ` bands with right-aligned source-page citations, and trust visible unvalidated/`[Suy ra]` safety gates.
- **FIRST VIEWPORT:** Compact calm medical-blue top bar (disease switcher, unvalidated badge, light/dark toggle), followed on home by instant symptom/drug/disease entry tiles and inside a disease by a single-line collapsible patient summary ribbon (`Tuổi · Cân nặng · Đối tượng · Sửa ▾ · Ca mới`), unified mode/tab bar, and scannable `NẾU` → `THÌ` card grid or dosing calculator above the fold.
- **FORM:** WHO Clinical Checklist topology (position 4 of fresh grounded list, `seed:0620fac2cc1f6665`, Re-roll 1), material and palette translated to user-pinned `"Dịu nhẹ, màu xanh đỏ trắng cho y tế"`, raised by declined challengers' zero-ornament typographic contrast, whole-cell roster tiles, aligned tabular grid, and explicit tri-state filled/hollow indicators.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
