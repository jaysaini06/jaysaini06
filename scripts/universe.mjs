import assert from "node:assert/strict";
import { mkdirSync, readFileSync, readdirSync, renameSync } from "node:fs";
import { chromium, webkit, firefox } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
const baseURL = "http://127.0.0.1:3225",
  dir = ".qa/sections/";
mkdirSync(dir, { recursive: true });
const forbidden =
  /cv-constellation|cv-bridge|Multiverse Index|The Governance Thinker|curiosity-multiverse|lab\/curiosity/;
for (const file of readdirSync(".next/static", { recursive: true }).filter(
  (f) => /\.(css|js)$/.test(f),
))
  assert(!forbidden.test(readFileSync(".next/static/" + file, "utf8")), file);
for (const engine of [chromium, webkit, firefox]) {
  const home = process.cwd() + "/.qa/browser-home";
  for (const folder of ["Application Support", "Caches"])
    mkdirSync(home + "/Library/" + folder + "/Firefox/Profiles", {
      recursive: true,
    });
  const browser = await engine.launch(
    engine === firefox
      ? { env: { ...process.env, HOME: home, CFFIXED_USER_HOME: home } }
      : {},
  );
  try {
    const context = await browser.newContext({ baseURL });
    const p = await context.newPage();
    p.setDefaultTimeout(6000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const shot = (name) => p.screenshot({ path: dir + name + ".png" });
    const goto = async (sel, offset = 0) => {
      await p.evaluate(
        ([sel, offset]) => {
          const r = document.querySelector(sel).getBoundingClientRect();
          scrollBy({
            top:
              r.top -
              (sel === ".cu-space"
                ? (innerHeight - r.height) / 2
                : offset * innerHeight),
            behavior: "instant",
          });
        },
        [sel, offset],
      );
      await p.waitForTimeout(180);
    };
    const arrival = () =>
      p
        .locator("#universe")
        .evaluate((el) => Number(el.style.getPropertyValue("--arrival")));
    const map = p.locator(".cu-map"),
      pause = p.locator(".cu-text button");
    const states = () =>
      map.evaluate((el) =>
        el.getAnimations({ subtree: true }).map((a) => a.playState),
      );
    for (const url of [
      "/lab/curiosity",
      "/src/experiments/curiosity-multiverse/README.md",
      "/src/experiments/curiosity-multiverse/v7.1/src/components/curiosity/Multiverse.tsx.source",
      "/experiments/curiosity-multiverse/v7/scripts/curiosity.mjs.source",
      "/.qa/v71/v7-original.tgz",
    ])
      assert.equal((await p.request.get(url)).status(), 404, url);
    assert(!forbidden.test(await (await p.request.get("/sitemap.xml")).text()));
    await p.addInitScript(() => {
      window.shift = 0;
      if (PerformanceObserver.supportedEntryTypes.includes("layout-shift"))
        new PerformanceObserver((l) => {
          for (const e of l.getEntries())
            if (!e.hadRecentInput) window.shift += e.value;
        }).observe({ type: "layout-shift", buffered: true });
    });
    for (const [width, height] of engine === chromium
      ? [
          [1440, 960],
          [1280, 800],
          [1024, 768],
          [820, 1040],
          [768, 1024],
          [390, 844],
          [375, 812],
          [320, 700],
        ]
      : [
          [1440, 960],
          [390, 844],
        ]) {
      const save = engine === chromium && [390, 1440].includes(width);
      await p.setViewportSize({ width, height });
      await p.goto("/");
      await p.evaluate(() => document.fonts.ready);
      await goto("header");
      const chrome = () =>
        p.evaluate(() =>
          ["body", "header", "footer"].map(
            (s) => getComputedStyle(document.querySelector(s)).backgroundColor,
          ),
        );
      const before = await chrome();
      const boundaries = () =>
        p.evaluate(() =>
          [".beyondPreview", "#universe", "footer"].map((selector) => {
            const el = document.querySelector(selector),
              css = getComputedStyle(el);
            return [css.backgroundColor, css.color, css.backgroundImage];
          }),
        );
      const initial = await boundaries();
      assert.equal(initial[1][0], "rgb(16, 16, 23)");
      assert(initial.every((row) => row[2] === "none"));
      assert.equal(
        await p.locator("main > .beyondPreview + #universe").count(),
        1,
      );
      assert.equal(await p.locator(".cu-art").count(), 0);
      assert(!forbidden.test(await p.content()));
      assert.equal(await map.locator("li").count(), 4);
      assert.equal(
        await p
          .locator("#universe a, #universe input, nav a[href*='curiosity']")
          .count(),
        0,
      );
      assert.equal(await pause.count(), 1);
      await goto("#universe", 1);
      if (save) await shot("before-" + width);
      await goto("#universe", 0.49);
      await p.locator(".cu-surface").first().waitFor();
      const mid = await arrival();
      assert.deepEqual(await boundaries(), initial);
      assert(mid > 0.45 && mid < 0.66, mid);
      if (save) await shot("enter-" + width);
      await goto(".cu-space");
      assert.equal(await arrival(), 1);
      assert.equal(await p.locator(".cu-surface").count(), 5);
      assert([4, 10].includes(await p.locator(".cu-moon").count()));
      const moving = await states();
      assert(moving.length > 0 && moving.every((s) => s === "running"), moving);
      assert(
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            window.shift < 0.1,
        ),
      );
      assert(
        await map.locator(".cu-label").evaluateAll((nodes) =>
          nodes.every((el) => {
            const b = el.getBoundingClientRect();
            return b.left >= 0 && b.right <= innerWidth;
          }),
        ),
      );
      if (engine === chromium) await shot("universe-" + width);
      if (save) {
        const { violations } = await new AxeBuilder({ page: p })
          .include("#universe")
          .analyze();
        assert.deepEqual(
          violations.map((v) => [
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
          [],
        );
      }
      const augment = map.locator("[data-name=augment]");
      await augment.hover();
      await p.waitForTimeout(350);
      assert.equal(await map.locator("[data-tone=lit] .cu-link").count(), 3);
      if (save) await shot("connections-" + width);
      await p.mouse.move(0, 0);
      const portfolio = map.locator("[data-name=portfolio]");
      await pause.focus();
      await p.keyboard.press("Tab");
      await portfolio.focus();
      await p.waitForTimeout(350);
      assert.equal(await map.locator("[data-tone=lit] .cu-link").count(), 2);
      assert.equal(
        await portfolio
          .locator(".cu-name")
          .evaluate((e) => getComputedStyle(e).opacity),
        "1",
      );
      await p.keyboard.press("Escape");
      await map.locator("[data-tone=lit]").waitFor({ state: "detached" });
      await p.waitForTimeout(350);
      await pause.press("Enter");
      await p.waitForFunction(
        () => document.querySelector("#universe").dataset.paused === "true",
      );
      await p.waitForFunction(
        () =>
          document
            .querySelector(".cu-map")
            .getAnimations({ subtree: true })
            .every((a) => a.playState === "paused"),
        null,
        { timeout: 1400 },
      );
      assert((await states()).every((s) => s === "paused"));
      await pause.press("Space");
      await p.waitForFunction(
        () => document.querySelector("#universe").dataset.paused === "false",
      );
      await goto("footer", 0.6);
      assert.equal((await chrome())[2], "rgb(255, 104, 59)");
      assert.deepEqual(await boundaries(), initial);
      if (save) await shot("exit-" + width);
      await goto("#universe", 0.49);
      assert(Math.abs((await arrival()) - mid) < 0.008);
      await p.evaluate(async () => {
        const top =
          document.querySelector("#universe").getBoundingClientRect().top +
          scrollY;
        for (let i = 0; i < 14; i++) {
          scrollTo({ top: i % 2 ? 0 : top, behavior: "instant" });
          await new Promise((r) => requestAnimationFrame(r));
        }
      });
      await goto("header");
      assert.equal(await arrival(), 0);
      await p.waitForFunction(
        () =>
          document
            .querySelector(".cu-map")
            .getAnimations({ subtree: true })
            .every((a) => a.playState === "paused"),
        null,
        { timeout: 1400 },
      );
      assert((await states()).every((s) => s === "paused"));
      assert.deepEqual(await chrome(), before);
      if (save) {
        const settled = async () =>
          p.waitForFunction(
            () =>
              Math.abs(
                document.querySelector("#universe").getBoundingClientRect().top,
              ) < 2,
          );
        await p.goto("/#universe");
        await settled();
        await p.reload();
        await settled();
        await p.locator(".cu-art").waitFor();
        await p.waitForTimeout(500);
        assert((await arrival()) > 0.95);
        await p.goto("/about");
        await p.goBack();
        await settled();
        await p.locator(".cu-art").waitFor();
        await p.waitForTimeout(400);
        assert((await arrival()) > 0.95);
      }
      await p.emulateMedia({ reducedMotion: "reduce" });
      await goto(".cu-space");
      assert.deepEqual(await states(), []);
      assert(!(await pause.isVisible()));
      await p.emulateMedia({ reducedMotion: "no-preference" });
      console.log(engine.name(), width, "passed");
    }
    assert.deepEqual(errors, []);
    if (engine === chromium) {
      const touch = await browser.newPage({
        baseURL,
        hasTouch: true,
        viewport: { width: 390, height: 844 },
      });
      await touch.goto("/#universe");
      await touch.locator(".cu-art").waitFor();
      await touch.waitForTimeout(1450);
      const target = touch.locator("[data-name=portfolio]");
      await target.tap();
      await touch.waitForTimeout(360);
      assert.equal(await target.getAttribute("aria-pressed"), "true");
      await touch.screenshot({ path: dir + "touch.png" });
      await target.tap();
      assert.equal(await target.getAttribute("aria-pressed"), "false");
      await touch.close();
      const video = await browser.newPage({
        baseURL,
        viewport: { width: 1280, height: 900 },
        recordVideo: { dir, size: { width: 1280, height: 900 } },
      });
      await video.goto("/");
      await video.evaluate(() => document.fonts.ready);
      await video.evaluate(() =>
        document
          .querySelector(".beyondPreview")
          .scrollIntoView({ behavior: "instant", block: "center" }),
      );
      await video.locator(".cu-art").waitFor();
      await video.waitForTimeout(750);
      for (const [selector, ms] of [
        [".cu-space", 3400],
        ["footer", 2400],
        [".cu-space", 2400],
        [".beyondPreview", 3400],
      ]) {
        await video.evaluate(
          async ([s, d]) => {
            const y = scrollY,
              r = document.querySelector(s).getBoundingClientRect(),
              distance = r.top + (r.height - innerHeight) / 2,
              t = performance.now();
            await new Promise((done) => {
              function frame(now) {
                const f = Math.min(1, (now - t) / d);
                scrollTo({
                  top: y + (distance * (1 - Math.cos(Math.PI * f))) / 2,
                  behavior: "instant",
                });
                if (f === 1) done();
                else requestAnimationFrame(frame);
              }
              requestAnimationFrame(frame);
            });
          },
          [selector, ms],
        );
        if (selector === ".cu-space") {
          await video.waitForTimeout(500);
          await video.locator('[data-name="augment"]').hover();
          await video.waitForTimeout(1400);
          await video.locator('[data-name="data-ai-governance"]').hover();
          await video.waitForTimeout(1200);
          await video.mouse.move(0, 0);
        }
        await video.waitForTimeout(600);
      }
      await video.close();
      renameSync(await video.video().path(), dir + "scroll.webm");
    }
  } finally {
    await browser.close();
  }
}
