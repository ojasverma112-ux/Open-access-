"""Run against the static site with Playwright and Python 3."""
import json
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright, expect
server = ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 for engine, width in [(pw.chromium, 1440),(pw.chromium,360),(pw.webkit,390)]:
    import os
    browser = engine.launch(executable_path=os.getenv('TEST_CHROMIUM') if engine==pw.chromium else engine.executable_path)
    page = browser.new_page(viewport={'width':width,'height':900})
    page.set_default_timeout(8000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url)
    page.wait_for_selector('.tool')
    assert page.locator('.tool').count()==len(json.load(open('catalog.json')))
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.select_option('#cpu','ARM64')
    assert page.input_value('#platform')=='Linux'
    page.select_option('#ram','4')
    assert page.locator('.tool').count()>0
    page.click('#reset')
    page.select_option('#level','starter')
    assert page.locator('[data-tool=pinta]').count()==1
    page.click('#reset')
    page.fill('#tool-name','Sample editor')
    page.fill('#tool-url','https://example.org')
    page.fill('#tool-source','https://example.org/license')
    page.select_option('#tool-category','Design')
    page.check('input[value=Linux]')
    page.fill('#tool-description','Create and edit simple drawings')
    page.fill('#tool-caveat','Limited formats')
    page.click('button[value=issue]')
    assert 'Sample+editor' in page.get_attribute('#issue','href')
    page.fill('#search','photoshp')
    page.click('[data-tool=gimp] .save')
    page.reload()
    assert page.inner_text('#saved-count')=='1'
    page.check('[data-compare=gimp]')
    page.check('[data-compare=krita]')
    page.click('#compare')
    assert 'Krita' in page.inner_text('table')
    page.click('#close')
    page.click('#kit')
    page.select_option('#goal','Creator')
    page.click('#keep')
    assert 'Saved' in page.inner_text('#feedback')
    page.goto(url+'desk.html')
    page.fill('#note','# Heading')
    expect(page.locator('#preview h3')).to_have_text('Heading')
    page.fill('#text','one two')
    assert '2 words' in page.inner_text('#total')
    page.fill('#raw','bad')
    page.click('#format')
    assert 'Invalid' in page.inner_text('#result')
    page.fill('#number','2')
    assert '200 cm' in page.inner_text('#answer')
    page.fill('#hex','#ffffff')
    assert '255' in page.inner_text('#codes')
    page.click('#start')
    page.click('#reset')
    assert page.inner_text('#clock')=='25:00'
    page.click('#resize')
    assert 'Select' in page.inner_text('#message')
    page.goto(url+'guides.html')
    assert page.locator('article').count()==5
    if width==1440:
        page.wait_for_function('navigator.serviceWorker.controller !== null')
        page.context.set_offline(True)
        page.goto(url+'?q=pinta&level=starter')
        page.wait_for_selector('[data-tool=pinta]')
        page.goto(url+'desk.html')
        page.fill('#text','offline test')
        assert '2 words' in page.inner_text('#total')
        page.context.set_offline(False)
    assert not errors, errors
    browser.close()
server.shutdown()
