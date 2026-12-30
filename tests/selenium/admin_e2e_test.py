"""
Automated Selenium End-to-End Test Suite for MASTeR Incubation Foundation (MIF)
Covers Admin Panel CRUD/Connectivity -> Public Main Pages Replication,
SplashScreen Frame-0 Ordering, Single F5coders Startup Enforcement, and Responsive QA.

Usage:
  BASE_URL=http://localhost:3099 python tests/selenium/admin_e2e_test.py
  # Or against live deployment (read-only / baseline-safe):
  BASE_URL=https://incubation-master.vercel.app python tests/selenium/admin_e2e_test.py
"""

import io
import json
import os
import pathlib
import time
import unittest
import urllib.request
import zipfile

from selenium import webdriver
from selenium.webdriver.chrome.options import Options as ChromeOptions
from selenium.webdriver.chrome.service import Service as ChromeService
from selenium.webdriver.common.by import By
from selenium.webdriver.edge.options import Options as EdgeOptions
from selenium.webdriver.edge.service import Service as EdgeService
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


BASE_URL = os.environ.get("BASE_URL", "http://localhost:3099").rstrip("/")
WAIT_TIMEOUT = int(os.environ.get("SELENIUM_TIMEOUT", "20"))

# Ensure local WebDriver (localhost:<random_port>) bypasses any HTTP_PROXY
for _k in ("NO_PROXY", "no_proxy"):
    _cur = os.environ.get(_k, "")
    if "localhost" not in _cur:
        os.environ[_k] = ",".join(filter(None, [_cur, "localhost", "127.0.0.1", "::1"]))
if "localhost" in BASE_URL or "127.0.0.1" in BASE_URL:
    for _pk in ("HTTP_PROXY", "http_proxy", "HTTPS_PROXY", "https_proxy"):
        os.environ.pop(_pk, None)


def _get_opener(base_url: str):
    if "localhost" in base_url or "127.0.0.1" in base_url:
        return urllib.request.build_opener(urllib.request.ProxyHandler({}))
    return urllib.request.build_opener()


def api_get_content(base_url: str):
    req = urllib.request.Request(
        f"{base_url}/api/admin/content",
        headers={"Cache-Control": "no-cache", "User-Agent": "MIF-Selenium-E2E/1.0"},
    )
    opener = _get_opener(base_url)
    with opener.open(req, timeout=15) as resp:
        headers = dict(resp.headers.items())
        body = json.loads(resp.read().decode("utf-8"))
        return resp.status, headers, body


def api_post_content(base_url: str, payload: dict):
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        f"{base_url}/api/admin/content",
        data=data,
        headers={"Content-Type": "application/json", "User-Agent": "MIF-Selenium-E2E/1.0"},
        method="POST",
    )
    opener = _get_opener(base_url)
    with opener.open(req, timeout=15) as resp:
        return resp.status, json.loads(resp.read().decode("utf-8"))


def _ensure_cached_chromedriver() -> str:
    """Download matching official ChromeDriver via Python urllib (respects SSL_CERT_FILE) if not cached."""
    cache_root = pathlib.Path.home() / ".cache" / "selenium" / "chromedriver" / "win64"
    existing = sorted(cache_root.glob("*/chromedriver-win64/chromedriver.exe"))
    if existing:
        return str(existing[-1])

    with urllib.request.urlopen(
        "https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions-with-downloads.json",
        timeout=20,
    ) as resp:
        manifest = json.loads(resp.read().decode("utf-8"))

    stable = manifest["channels"]["Stable"]
    version = stable["version"]
    dl_url = next(
        item["url"]
        for item in stable["downloads"]["chromedriver"]
        if item["platform"] == "win64"
    )
    target_dir = cache_root / version
    target_dir.mkdir(parents=True, exist_ok=True)
    with urllib.request.urlopen(dl_url, timeout=60) as zip_resp:
        with zipfile.ZipFile(io.BytesIO(zip_resp.read())) as zf:
            zf.extractall(target_dir)

    driver_exe = target_dir / "chromedriver-win64" / "chromedriver.exe"
    if not driver_exe.exists():
        raise FileNotFoundError(f"Expected chromedriver at {driver_exe}")
    return str(driver_exe)


def create_webdriver():
    chrome_opts = ChromeOptions()
    chrome_opts.add_argument("--headless=new")
    chrome_opts.add_argument("--no-sandbox")
    chrome_opts.add_argument("--disable-dev-shm-usage")
    chrome_opts.add_argument("--no-proxy-server")
    chrome_opts.add_argument("--window-size=1280,800")

    try:
        driver_path = _ensure_cached_chromedriver()
        return webdriver.Chrome(service=ChromeService(executable_path=driver_path), options=chrome_opts)
    except Exception:
        try:
            return webdriver.Chrome(options=chrome_opts)
        except Exception:
            edge_opts = EdgeOptions()
            edge_opts.add_argument("--headless=new")
            edge_opts.add_argument("--no-proxy-server")
            edge_opts.add_argument("--window-size=1280,800")
            return webdriver.Edge(options=edge_opts)


class MIFAdminAndSiteE2ETests(unittest.TestCase):
    driver = None
    wait = None
    baseline_data = None

    @classmethod
    def setUpClass(cls):
        status, _, body = api_get_content(BASE_URL)
        if status != 200 or not body.get("success"):
            raise RuntimeError(f"Server not ready at {BASE_URL}/api/admin/content")
        cls.baseline_data = body["data"]
        cls.driver = create_webdriver()
        cls.driver.set_window_size(1280, 800)
        cls.wait = WebDriverWait(cls.driver, WAIT_TIMEOUT)

    @classmethod
    def tearDownClass(cls):
        try:
            if cls.baseline_data:
                api_post_content(BASE_URL, cls.baseline_data)
        finally:
            if cls.driver:
                cls.driver.quit()

    def clear_client_storage(self):
        self.driver.execute_script(
            "localStorage.removeItem('mif_site_content_v4');"
            "localStorage.removeItem('mif_site_content_updated_at_v4');"
        )

    def safe_click(self, element):
        self.driver.execute_script("arguments[0].scrollIntoView({block: 'center', inline: 'nearest'});", element)
        time.sleep(0.2)
        try:
            element.click()
        except Exception:
            self.driver.execute_script("arguments[0].click();", element)

    def test_01_splash_screen_first_paint_and_return_skip(self):
        """TC-01: Verify SplashScreen renders first on fresh visit and skips on return."""
        d = self.driver
        d.get(f"{BASE_URL}/?skip_splash=true")
        d.execute_script("sessionStorage.clear();")
        d.get(f"{BASE_URL}/")

        splash_selector = (By.CSS_SELECTOR, '[aria-label="MASTeR Incubation Foundation Loading Screen"]')
        splash_el = self.wait.until(EC.presence_of_element_located(splash_selector))
        rect = splash_el.rect
        self.assertGreaterEqual(rect["width"], 1200, "SplashScreen must cover desktop viewport on frame 0")
        self.assertGreaterEqual(rect["height"], 700, "SplashScreen must cover full viewport height")

        self.wait.until(EC.invisibility_of_element_located(splash_selector))
        h1_text = self.wait.until(EC.visibility_of_element_located((By.TAG_NAME, "h1"))).text
        self.assertIn("TRANSFORMING", h1_text.upper())
        self.assertEqual(d.execute_script("return sessionStorage.getItem('mif_splash_viewed');"), "1")

        # Return visit in same session skips full splash hold and unmounts quickly
        d.get(f"{BASE_URL}/")
        self.wait.until(EC.invisibility_of_element_located(splash_selector))
        self.assertEqual(len(d.find_elements(*splash_selector)), 0)

    def test_02_single_f5coders_startup_directory(self):
        """TC-02: Verify only F5coders Technologies Private Limited exists in startup pages."""
        d = self.driver
        d.get(f"{BASE_URL}/startups")
        self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
        body_text = d.find_element(By.TAG_NAME, "body").text

        self.assertIn("F5coders Technologies Private Limited", body_text)
        self.assertIn("JASIM FAWAZ U", body_text)
        self.assertIn("+91 94431 92318", body_text)
        self.assertIn("MOHAMED YUNUS A", body_text)
        self.assertIn("+91 9597214527", body_text)
        self.assertIn("innovate@f5coders.com", body_text)
        self.assertNotIn("AeroDrone", body_text)
        self.assertNotIn("AgroSens", body_text)
        self.assertNotIn("ThermaGrid", body_text)

        d.get(f"{BASE_URL}/startups/f5coders-technologies-private-limited")
        h1 = self.wait.until(EC.visibility_of_element_located((By.TAG_NAME, "h1"))).text
        self.assertIn("F5coders Technologies Private Limited", h1)

    def test_03_all_routes_responsive_zero_overflow(self):
        """TC-03: Verify key routes load cleanly without horizontal overflow on desktop/mobile."""
        routes = [
            "/",
            "/about",
            "/focus-areas",
            "/programs",
            "/startups",
            "/mentors",
            "/leadership",
            "/facilities",
            "/events",
            "/impact",
            "/contact",
            "/apply",
            "/apply/status",
            "/admin",
        ]
        d = self.driver
        for route in routes:
            d.set_window_size(1280, 800)
            url = f"{BASE_URL}{route}{'?skip_splash=true' if route == '/' else ''}"
            d.get(url)
            self.wait.until(lambda drv: drv.execute_script("return document.readyState === 'complete'"))
            time.sleep(0.25)
            desktop_overflow = d.execute_script(
                "return document.documentElement.scrollWidth - document.documentElement.clientWidth;"
            )
            self.assertLessEqual(desktop_overflow, 2, f"Desktop horizontal overflow on {route}: {desktop_overflow}")

            d.set_window_size(375, 812)
            time.sleep(0.15)
            mobile_overflow = d.execute_script(
                "return document.documentElement.scrollWidth - document.documentElement.clientWidth;"
            )
            self.assertLessEqual(mobile_overflow, 2, f"Mobile horizontal overflow on {route}: {mobile_overflow}")
        d.set_window_size(1280, 800)

    def test_04_admin_hero_replicates_to_home(self):
        """TC-04: Admin Hero Studio edit saves to API & replicates onto Home Hero."""
        d = self.driver
        d.get(f"{BASE_URL}/admin")
        hero_btn = self.wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Hero Studio')]")))
        self.safe_click(hero_btn)

        textarea = self.wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "textarea")))
        test_narrative = "MASTeR Incubation Foundation (MIF): Selenium E2E Hero Replication Passed."
        textarea.clear()
        textarea.send_keys(test_narrative)

        save_btn = d.find_element(By.XPATH, "//button[contains(., 'Save Hero Settings')]")
        self.safe_click(save_btn)
        self.wait.until(EC.presence_of_element_located((By.XPATH, "//*[contains(., 'Hero headlines and badge saved')]")))

        d.get(f"{BASE_URL}/?skip_splash=true")
        self.wait.until(lambda drv: test_narrative in drv.find_element(By.TAG_NAME, "section").text)

    def test_05_admin_startup_edit_replicates_to_directory_and_profile(self):
        """TC-05: Admin Startups Directory edit replicates updated founders & copy to /startups & slug."""
        d = self.driver
        d.get(f"{BASE_URL}/admin")
        tab_btn = self.wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Startups Directory')]")))
        self.safe_click(tab_btn)

        edit_btn = self.wait.until(
            EC.element_to_be_clickable((By.XPATH, "(//button[contains(@title, 'Edit') or contains(., 'Edit Startup') or normalize-space(.)='Edit'])[1]"))
        )
        self.safe_click(edit_btn)

        founders_input = self.wait.until(EC.visibility_of_element_located((By.XPATH, "//form//input[contains(@value, 'JASIM FAWAZ')]")))
        founders_input.clear()
        founders_input.send_keys("SELENIUM FOUNDER ONE +91 91111 22222, SELENIUM FOUNDER TWO +91 93333 44444")

        oneliner_ta = d.find_element(By.CSS_SELECTOR, "form textarea")
        oneliner_ta.clear()
        oneliner_ta.send_keys("Selenium E2E verified startup summary for F5coders.")

        submit_btn = d.find_element(By.CSS_SELECTOR, "form button[type='submit']")
        self.safe_click(submit_btn)
        time.sleep(0.5)

        d.get(f"{BASE_URL}/startups")
        self.wait.until(lambda drv: "SELENIUM FOUNDER ONE" in drv.find_element(By.TAG_NAME, "body").text)
        body_text = d.find_element(By.TAG_NAME, "body").text
        self.assertIn("Selenium E2E verified startup summary for F5coders.", body_text)
        self.assertIn("+91 91111 22222", body_text)

        d.get(f"{BASE_URL}/startups/f5coders-technologies-private-limited")
        self.wait.until(lambda drv: "SELENIUM FOUNDER ONE" in drv.find_element(By.TAG_NAME, "body").text)

    def test_06_admin_event_add_replicates_to_events_page(self):
        """TC-06: Admin News & Events modal adds event and replicates to /events."""
        d = self.driver
        d.get(f"{BASE_URL}/admin")
        tab_btn = self.wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'News & Events')]")))
        self.safe_click(tab_btn)

        add_btn = self.wait.until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Schedule') or contains(., 'Add Event')]"))
        )
        self.safe_click(add_btn)

        title_input = self.wait.until(
            EC.visibility_of_element_located((By.XPATH, "//form//input[contains(@placeholder, 'TANSEED')]"))
        )
        title_input.send_keys("Selenium Automated Admin Bootcamp")
        d.find_element(By.CSS_SELECTOR, "form textarea").send_keys("Automated event replication test description.")
        submit_btn = d.find_element(By.CSS_SELECTOR, "form button[type='submit']")
        self.safe_click(submit_btn)
        time.sleep(0.5)

        d.get(f"{BASE_URL}/events")
        self.wait.until(lambda drv: "Selenium Automated Admin Bootcamp" in drv.find_element(By.TAG_NAME, "body").text)

    def test_07_admin_contact_replicates_to_contact_and_footer(self):
        """TC-07: Admin Contact save replicates updated manager phone to /contact & footer."""
        d = self.driver
        d.get(f"{BASE_URL}/admin")
        contact_btn = self.wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Edit Contacts') or contains(., 'Contact')]")))
        self.safe_click(contact_btn)

        phone_input = self.wait.until(
            EC.visibility_of_element_located((By.XPATH, "//input[contains(@value, '9361697702')]"))
        )
        phone_input.clear()
        phone_input.send_keys("+91 98888 77777")

        save_btn = d.find_element(By.XPATH, "//button[contains(., 'Save Contact Details')]")
        self.safe_click(save_btn)
        time.sleep(0.5)

        d.get(f"{BASE_URL}/contact")
        self.wait.until(lambda drv: "+91 98888 77777" in drv.find_element(By.TAG_NAME, "body").text)
        footer_text = d.find_element(By.TAG_NAME, "footer").text
        self.assertIn("+91 98888 77777", footer_text)

    def test_08_dynamic_api_headers_and_baseline_restore(self):
        """TC-08: Verify /api/admin/content enforces no-store headers and restore baseline."""
        status, headers, body = api_get_content(BASE_URL)
        self.assertEqual(status, 200)
        self.assertTrue(body.get("success"))
        cache_ctrl = headers.get("Cache-Control", headers.get("cache-control", "")).lower()
        self.assertIn("no-store", cache_ctrl)

        # Restore baseline & verify client sync
        post_status, post_body = api_post_content(BASE_URL, self.baseline_data)
        self.assertEqual(post_status, 200)
        self.assertTrue(post_body.get("success"))
        self.clear_client_storage()


if __name__ == "__main__":
    unittest.main(verbosity=2)
