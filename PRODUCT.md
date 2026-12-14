# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Primary care and clinic physicians (bác sĩ tuyến cơ sở / phòng khám) using the tool on mobile phones or computers during self-study and clinical workflow to look up guidelines, verify dosing, and work through patient assessments.
- **Secondary users (repo-documented):** Reviewing physicians (bác sĩ thẩm định) auditing cards and submitting review decisions via the built-in Duyệt thẻ workflow, plus the project owner maintaining disease packs and approvals.

## Product Purpose

Provide a structured, source-traceable Vietnamese clinical reference and learning web tool organized by disease and clinical decision unit (CDU).

- **Current phase:** Study, guideline lookup, self-testing, spaced-repetition review, and simulated case practice — explicitly unvalidated and never a substitute for clinical judgment or original guidelines.
- **Long-term trajectory:** Architect the data model, rule engine, dosing engine, and physician-review gates so that once cards are formally reviewed and approved by physicians, the platform can support point-of-care clinical work at primary care clinics (including unlocking `Chế độ Điều trị`).
- **Success:** Fast, reliable lookup on mobile and low-connectivity/offline environments where every clinical rule, threshold, and dose traces directly to an exact guideline document and page number without silent fabrication or data leakage.

## Positioning

Unlike generic medical wikis, AI chat summaries, or cloud-only clinical apps, this system ships as a single self-contained static HTML file (`index.html`) whose clinical cards, rule evaluations, dosing calculations, and cross-disease comparisons are deterministically compiled and test-gated from structured source data — with exact document/page citations on every card, explicit `[Suy ra]` tagging for any non-verbatim inference, card-text fingerprinting for physician sign-off, and zero external backend or patient-data transmission.

## Operating Context

- **Devices & connectivity:** Frequently used on mobile phones as well as desktop computers in primary care clinics, often under weak-network or offline conditions once the static page is loaded.
- **Clinical & study rituals:**
  - Entering non-identifying patient parameters (age, weight, height, sex) once per browser-tab session (`sessionStorage`) to filter applicable cards, evaluate staging/classification rules, and calculate weight/age-based doses across views.
  - Switching between three working modes: `Học tập` (learning/study), `Chẩn đoán` (assessment/staging with unvalidated disclaimer), and `Điều trị` (strictly gated on physician-approved module 09–12 cards; currently empty).
  - Entering either by disease (`?benh=<id>`), by symptom index (`engine/loi_vao.js`), or via cross-disease comparison tools (`?cong_cu=thuoc`, `?cong_cu=nguong`).
  - Practicing via `Kiểm tra`, `Ôn tập` (spaced-repetition progress in `localStorage`), and `Mô phỏng ca bệnh`.
  - Peer-reviewing cards in `#duyet` and submitting via GitHub (`duyet-gui/` + GitHub Actions) or CSV export (`build/ap_duyet.py`).
- **Build & deployment workflow:** Single-command deterministic build (`sh build/dung.sh`) compiling `build/template.html`, `engine/*.js`, `benh/*`, and `thu-vien/*` into static `index.html` deployed on GitHub Pages.

## Capabilities and Constraints

### Confirmed capabilities
- Seven disease packs compiled into one static web app: Sốt xuất huyết Dengue (`QĐ 3848/QĐ-BYT`, 72 cards), Hen phế quản (`GINA 2025`, 100 cards), IMCI (`Phác đồ 2020` + `QĐ 2341/QĐ-BYT 2024`, 306 cards), Tay chân miệng (`QĐ 292/QĐ-BYT 2024`, 87 cards), Nhiễm *H. pylori* trẻ em (`ESPGHAN/NASPGHAN 2024`, 45 cards), Tăng huyết áp người lớn (`AHA/ACC 2025`, 147 cards), and Tăng huyết áp (`ISH 2026`, 89 cards).
- Shared clinical engines separated from UI: three-state rule engine (`engine/rule.js`, `engine/danh_gia.js`, `engine/dengue.js`), dosing engine (`engine/lieu.js`), cross-disease drug/threshold comparator (`engine/so_sanh.js`), session patient state (`engine/ca.js`), and symptom entry (`engine/loi_vao.js`).
- Shared concept vocabulary (`thu-vien/*.json`, `thu-vien/chi_muc.json`) and 12-module CDU schema (`schema/cdu.schema.json`, `schema/module.json`).
- Built-in physician card-review workflow (`#duyet`, `duyet-gui/`, `build/ap_duyet.py`, `.github/workflows/ap-duyet.yml`).

### Durable technical & clinical safety constraints
- **Static, offline-capable, zero-backend architecture:** Entire app must remain a single static HTML output (`index.html`) generated from `build/template.html` via `sh build/dung.sh` (never hand-edit `index.html`). No backend server or external database.
- **Strict privacy / no PII:** Patient state stays in browser `sessionStorage` with no identifying fields and clears on tab close or "Ca mới"; study progress stays local in `localStorage`; no patient or study data is sent anywhere (only explicit physician review submissions go to GitHub when configured).
- **Source fidelity & clinical governance:** Never invent clinical thresholds, doses, or medical content outside each disease's source guideline. Every card must cite its source document and page. Inferred guidance must carry the `[Suy ra]` label. Never mark a card `"Đã thẩm định"` without physician approval; modifying approved card text invalidates its fingerprint and requires re-review.
- **Unvalidated status transparency:** While cards lack formal approval (currently 0 Approved), all clinical assessment/dosing/treatment-adjacent features must clearly state they are unvalidated and for study/reference only; `Chế độ Điều trị` must only display physician-approved module 09–12 cards.
- **Cross-disease comparison discipline:** Compare drugs/thresholds side by side without merging conflicting numbers or picking a guideline on the user's behalf; label divergences explicitly.
- **Automated quality gate:** Every change must pass `sh build/dung.sh` (schema validation, library coverage, number-to-source verification, jsdom test suites, deterministic rebuild) with no regression in passing test counts.
- **Language:** Vietnamese (`lang="vi"`) using standard Vietnamese Ministry of Health / clinical terminology alongside established international guideline/drug names where standard.

### Explicitly undecided facts
- Official public brand name beyond the working repo titles (`Thẻ lâm sàng theo bệnh`, `Clinical Operating System`, `Study-lam-sang`).
- Timeline and formal governance process for completing first physician approval of cards to unlock `Chế độ Điều trị`.
- Whether additional diseases beyond the current seven will adopt all Dengue-only interactive tabs (`Khám theo ca`, `Mô phỏng ca bệnh`).

## Brand Commitments

- **Working name:** `Thẻ lâm sàng theo bệnh` (also referenced in repo documentation as `Clinical Operating System`; repo `Study-lam-sang`). Official public naming is not yet finalized.
- **Voice & tone:** Clinical, precise, direct, and transparent about uncertainty and source provenance — never overclaiming clinical authority or hiding unvalidated/inferred status.

## Evidence on Hand

- **Structured disease datasets:** `benh/dengue/nguon/`, `benh/hen-gina-2025/the.json`, `benh/imci-byt-2024/the.json`, `benh/tay-chan-mieng-byt-2024/the.json`, `benh/hp-espghan-2024/the.json`, `benh/tha-aha-2025/the.json`, `benh/tha-ish-2026/the.json`.
- **Shared vocabulary & reference mappings:** `thu-vien/*.json` (symptoms, signs, labs, imaging, drugs, drug classes, formulas, contexts, and optional commercial trade names in `thu-vien/biet_duoc.json` explicitly marked as outside source guidelines).
- **Schema & documentation:** `schema/cdu.schema.json`, `schema/module.json`, `docs/KIEN-TRUC.md`, `README.md`.
- **Automated verification suites:** `data/results.json`, `data/results_ws.json`, `data/results_benh.json`, `build/run_tests.js`, `build/run_tests_ws.js`, `build/run_tests_benh.js`.
- **Absences not to fabricate:** No physician-approved cards exist yet; no clinical outcome studies, institutional endorsements, user testimonials, or verified drug registration/market-availability claims exist in the repository.

## Product Principles

1. **Traceability over convenience:** Every clinical rule, threshold, and dose must point back to its exact guideline source and page; uncertainty or inference is surfaced visibly, never smoothed over.
2. **Safety gates stay real:** Unvalidated content is always labeled for study/reference, and treatment mode remains locked until formal physician sign-off protects card text via fingerprint checks.
3. **Zero-friction mobile & offline utility:** A primary care physician on a phone with weak or no connectivity must be able to load, filter by patient parameters, and calculate doses without login, servers, or lag.
4. **Separate clinical logic from presentation:** Clinical rules, dosing calculations, and cross-disease comparisons live in tested engines and structured JSON data, never hard-coded as unverified UI copy.
5. **Preserve privacy by architecture:** Patient context is ephemeral and non-identifying; learning progress remains on the user's device.

## Accessibility & Inclusion

- Must work smoothly on small mobile screens as well as desktop viewports, with touch-friendly controls and keyboard/focus accessibility already present in `build/template.html`.
- No formal WCAG conformance tier is mandated yet (open decision).
