"""Smoke tests reais via Chromium, em servidor local. Instalar playwright e Chromium antes."""
from pathlib import Path
from threading import Thread
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright
import os

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
try:
    with sync_playwright() as p:
        executable = os.environ.get("CHROMIUM_PATH")
        browser = p.chromium.launch(**({"executable_path": executable} if executable else {}))
        for width, height in [(1440, 900), (768, 1024), (390, 844), (320, 800)]:
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(url)
            page.locator("#view h1").wait_for()
            assert "trilha" in page.locator("#view h1").inner_text().lower()
            def fit():
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), (width, page.locator("#crumb").inner_text())
            fit()
            # Direct subject URL on a fresh document, including reload.
            page.goto(url + "?area=seguranca-da-informacao")
            assert page.locator(".exam-card").count() == 6
            fit()
            page.reload()
            assert page.locator(".exam-card").count() == 6
            page.goto(url + "?area=desconhecida")
            assert "trilha" in page.locator("#view h1").inner_text().lower()
            page.goto(url)
            # Provas 2: direct URL, study, timed exam, resume and correction.
            page.goto(url + "?area=inovacao-tecnologica")
            assert page.locator("#view h1").inner_text().endswith("Inovação Tecnológica")
            assert page.locator(".exam-card").count() == 4
            fit()
            page.locator('[data-it-summary="3"]').click()
            assert page.locator(".exam-summary-topic").count() == 5
            fit()
            page.locator('[data-it-action="home"]').click()
            page.locator('[data-it-start="mixed20:0:0"]').click()
            assert "1/20" in page.locator(".exam-hud").inner_text()
            page.locator(".exam-options button").first.click()
            assert page.locator(".exam-feedback").count() == 0
            page.reload()
            page.locator('[data-it-action="resume"]').click()
            assert "1 respondidas" in page.locator(".exam-hud + .bar + .labnote").inner_text()
            page.once("dialog", lambda dialog: dialog.accept())
            page.locator('[data-it-action="finish"]').click()
            assert page.locator(".exam-result").count() == 1
            assert page.locator(".exam-review").count() == 20
            fit()
            page.goto(url)
            # Beta: landing, opt-in feedback and all three tracks.
            assert page.locator(".beta-feedback .beta-link").count() == 1
            assert "issues/new?template=feedback-beta.md" in page.locator(".beta-link").get_attribute("href")
            for route in ["fundamentals", "company", "games"]:
                page.locator(f'#view [data-go="{route}"]').first.click()
                assert page.locator("#view h1").count() == 1
                fit()
                page.locator('#nav [data-go="home"]').click() if width > 760 else page.evaluate("navigate('home')")
            # Alfa 2.0: empty progress, draft, navigation and campaign gates.
            page.locator('#view [data-go="ascension"]').click()
            assert page.locator("#view h1").inner_text().endswith("Mapa da ascensão")
            assert page.locator(".asc-node").count() == 12
            assert "0/24 etapas" in page.locator(".asc-banner").inner_text()
            fit()
            page.locator('[data-asc-tab="campaign"]').click()
            assert page.locator("#view").get_by_text("Conquista primeiro:", exact=False).count() == 1
            page.locator('[data-asc-tab="portfolio"]').click()
            page.locator('[data-asc-field="name"]').fill("Protótipo de teste")
            page.locator('[data-asc-act="save"]').click()
            assert page.locator("#asc-note").get_by_text("Rascunho salvo localmente.").count() == 1
            page.locator('[data-asc-act="submit"]').click()
            assert "Conclui a árvore" in page.locator("#asc-note").inner_text()
            page.locator('[data-asc-tab="titles"]').click()
            assert page.locator("[data-asc-cert]:disabled").count() == 3
            fit()
            page.locator('#view [data-go="home"]').click()
            page.locator('#view [data-go="exams"]').first.click()
            assert page.locator("#view h1").inner_text().endswith("Arena de provas")
            assert page.locator(".exam-card").count() == 6
            fit()
            page.locator('[data-exam-action="sheet"]').click()
            assert page.locator(".exam-sheet .exam-summary-topic").count() == 6
            fit()
            page.locator('[data-exam-start="quick:0"]').click()
            assert "1/12" in page.locator(".exam-hud").inner_text()
            page.locator(".exam-options button").first.click()
            assert page.locator(".exam-feedback").count() == 1
            fit()
            # Reload and resume without losing the answered question.
            page.reload()
            page.locator('#view [data-go="exams"]').first.click()
            page.locator('[data-exam-action="resume"]').click()
            assert "1 respondidas" in page.locator(".exam-hud + .bar + .labnote").inner_text()
            assert page.locator(".exam-feedback").count() == 1
            page.once("dialog", lambda dialog: dialog.accept())
            page.locator('[data-exam-action="finish"]').click()
            assert page.locator(".exam-result").count() == 1
            page.locator('[data-exam-filter="wrong"]').click()
            assert page.locator(".exam-review").count() >= 11
            page.locator('#view [data-go="home"]').click()
            page.locator("#academy-search").click()
            page.locator("#grim-query").fill("hitbox")
            assert page.locator("#grim-results").get_by_text("Hitbox / hurtbox", exact=True).count() == 1
            fit()
            page.locator("#view [data-go=home]").click()
            page.locator("#view [data-go=agents]").click()
            assert page.locator(".agent-portrait").count() == 4
            page.locator(".agent-portrait").last.scroll_into_view_if_needed()
            page.wait_for_function("Array.from(document.querySelectorAll('.agent-portrait')).every(i=>i.complete&&i.naturalWidth>0)")
            fit()
            page.locator("#view [data-go=studio]").click()
            assert page.locator("[data-studio-tab]").count() == 6
            fit()
            if width <= 760:
                page.locator("#mobiletoggle").click()
                assert page.locator("#sidebar").evaluate("e=>e.classList.contains('open')")
                page.keyboard.press("Escape")
                assert page.locator("#mobiletoggle").get_attribute("aria-expanded") == "false"
            assert not errors, errors
            page.close()
            print(f"OK Chromium {width}x{height}")
        browser.close()
finally:
    server.shutdown()
