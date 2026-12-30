# Selenium Automated Testing & Admin E2E Test Cases

Automated Selenium WebDriver test suite (`tests/selenium/admin_e2e_test.py`) validating:
- Frame-0 `SplashScreen` launch ordering & in-session skip behavior
- Single incubated venture (`F5coders Technologies Private Limited`) directory & detail enforcement
- Desktop (`1280×800`) and mobile (`375×812`) responsive layout integrity across all pages
- Admin Portal -> Public Main Pages live synchronization & `/api/admin/content` `no-store` persistence

---

## Test Case Matrix

| Case ID | Module / Scope | Preconditions | Execution Summary | Expected Outcome |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | **SplashScreen First-Paint** (`/`) | Clean browser `sessionStorage` | Navigate to `/`; measure `[aria-label="MASTeR Incubation Foundation Loading Screen"]` bounding box on load, wait for exit, then reload `/` | Splash overlay covers full viewport (`>=1200×700`) before Hero reveals; `sessionStorage.mif_splash_viewed == "1"`; reload skips splash |
| **TC-02** | **Single Startup Enforcement** (`/startups`, `/startups/f5coders-technologies-private-limited`) | Baseline `site-content.json` active | Visit `/startups` & detail slug page; inspect venture cards and founders | Only `F5coders Technologies Private Limited` renders with founders `JASIM FAWAZ U (+91 94431 92318)`, `MOHAMED YUNUS A (+91 9597214527)`, and `innovate@f5coders.com`; zero old demo startups (`AeroDrone`, `AgroSens`, `ThermaGrid`) |
| **TC-03** | **All-Routes Responsive Audit** | App server running at `BASE_URL` | Visit 14 core routes at `1280×800` and `375×812`; compute `scrollWidth - clientWidth` | All pages render `readyState === "complete"` with `<= 2px` horizontal overflow on desktop and mobile |
| **TC-04** | **Admin Hero Studio -> Home Hero Sync** | Open `/admin` | Click **Hero Studio**, modify Hero Narrative text, click **Save Hero Settings**, open `/?skip_splash=true` | Confirmation toast appears; edited narrative renders inside the Hero `<section>` on `/` |
| **TC-05** | **Admin Startups Directory -> Startup Pages Sync** | Open `/admin` | Click **Startups Directory**, click **Edit** on F5coders, update Founders + One-Liner, submit form, open `/startups` and `/startups/f5coders-technologies-private-limited` | Updated `oneLiner` and parsed founder names/phone numbers replicate on both `/startups` and the detail page |
| **TC-06** | **Admin News & Events -> `/events` Sync** | Open `/admin` | Click **News & Events**, click **Schedule New Event**, fill title & description, submit form, open `/events` | Newly created event appears live on `/events` |
| **TC-07** | **Admin Contact & Leadership -> `/contact` & Footer Sync** | Open `/admin` | Click **Edit Contacts**, modify Manager Phone, click **Save Contact Details**, open `/contact` | Updated Manager Phone replicates inside `/contact` body and global `<footer>` |
| **TC-08** | **Dynamic API Cache Headers & Baseline Restore** | After `TC-04`..`TC-07` | Query `GET /api/admin/content`, inspect `Cache-Control`, then `POST` captured baseline back | `Cache-Control` includes `no-store`; baseline catalog is restored cleanly with zero persistent test pollution |

---

## How to Run

### Prerequisites
- Python 3.10+ with `selenium` (`pip install selenium`)
- Google Chrome or Microsoft Edge installed (Selenium Manager automatically resolves the WebDriver binary)

### Run Against Local Production Build
```bash
npm run build
npm run start -- -p 3099
BASE_URL=http://localhost:3099 npm run test:selenium
```

### Run Directly via Python
```bash
# PowerShell
$env:BASE_URL="http://localhost:3099"; python tests/selenium/admin_e2e_test.py
```
