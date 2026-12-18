"""Production smoke test. Serve out/ on localhost:8095 and install Playwright."""
import os
import sys

from playwright.sync_api import sync_playwright, expect


def check(browser, examples):
    page = browser.new_page(viewport={"width": 1440, "height": 940})
    page.set_default_timeout(45000)
    page.goto("http://localhost:8095/")
    choose = page.locator('.entry a[href="#ide"]')
    expect(choose).to_be_visible()
    assert not page.evaluate("""performance.getEntriesByType('resource')
        .some(r => new URL(r.name).pathname.startsWith('/ide/'))""")
    choose.click()
    terminal = page.get_by_label("Terminal input")
    output = terminal.locator("../..")

    def command(line):
        terminal.fill(line)
        terminal.press("Enter")
        expect(terminal).to_have_value("")

    def run(filename):
        command("clear")
        command("run " + filename)
        expect(output).to_contain_text(filename + " finished in", timeout=150000)
        print("PASS", filename)

    command("cd src")
    command("cd components")
    command("mkdir test")
    command("cd test")
    command("touch demo.ts")
    for kind, placeholder, name in [
        ("folder", "folder-name", "nest"),
        ("file", "solution.py", "inner.py"),
    ]:
        page.get_by_title("New " + kind, exact=True).first.click()
        field = page.get_by_placeholder(placeholder)
        field.fill(name)
        field.press("Enter")
    command("tree")
    expect(output).to_contain_text("nest/inner.py")
    command("cd ..")
    command("pwd")
    expect(output).to_contain_text("guest@portfolio:/src/components")
    command("cd /playground")
    page.wait_for_function("!!navigator.serviceWorker.controller")
    for filename in examples:
        run(filename)
    page.context.set_offline(True)
    page.reload()
    print("Reloaded offline")
    for filename in examples:
        run(filename)


if __name__ == "__main__":
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        check(chromium, sys.argv[1:] or ["hello.js", "query.sql", "hello.rs"])
        chromium.close()
