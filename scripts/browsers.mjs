import { chromium, firefox, webkit } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import ts from "typescript";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
const baseURL = "http://127.0.0.1:3225";
// Isolate the approval flow from actual private files and the running site.
function compile(path, mocks) {
  const require = createRequire(import.meta.url),
    exports = {};
  const { outputText } = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
    },
  });
  new Function("require", "exports", "process", outputText)(
    (key) => mocks[key] ?? require(key),
    exports,
    { env: mocks.env, cwd: () => "" },
  );
  return exports;
}
const bytes = readFileSync("public/publications/time.pdf"),
  digest = createHash("sha256").update(bytes).digest("hex");
const docs = compile("src/content/documents.ts", {
  "server-only": {},
  env: { SWE_RESUME_SHA256: digest, PM_RESUME_SHA256: "0".repeat(64) },
  "node:fs": { readFileSync: () => bytes },
});
assert.equal(docs.resumes.length, 1);
const { GET } = compile("src/app/resumes/[role]/route.ts", {
  "@/content/documents": docs,
});
for (const role of ["swe", "pm", "unknown"])
  for (const suffix of ["", "?download"]) {
    const res = await GET(new Request(baseURL + "/resumes/" + role + suffix), {
      params: { role },
    });
    if (role === "swe") {
      assert.match(
        res.headers.get("content-disposition"),
        suffix ? /^attachment/ : /^inline/,
      );
      assert(bytes.equals(Buffer.from(await res.arrayBuffer())));
    } else assert.equal(res.status, 404);
  }
const { Preferences, Downloads } = compile("src/components/Emphasis.tsx", {
  "@/content/profile": {},
});
const markup = renderToStaticMarkup(
  h(Preferences, { files: docs.resumes }, h(Downloads, { compact: true })),
);
for (const engine of [webkit, chromium, firefox]) {
  const options = { baseURL, reducedMotion: "reduce" };
  const home = process.cwd() + "/.qa/browser-home";
  if (engine === firefox)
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
    const p = await browser.newPage(options);
    p.setDefaultTimeout(7000);
    for (const width of [1440, 375]) {
      await p.setViewportSize({ width, height: 850 });
      await p.goto("/");
      await p.evaluate(() => document.fonts.ready);
      assert(
        await p.evaluate(
          () =>
            document.fonts.size > 0 &&
            document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      assert.equal(
        await p
          .locator(".star")
          .evaluate((el) => getComputedStyle(el).animationName),
        "none",
      );
      assert(
        await p
          .locator(".knot")
          .evaluate(
            (el) =>
              el.offsetWidth > 0 &&
              getComputedStyle(el).backgroundImage.includes("knot.svg"),
          ),
      );
      await p.screenshot({ path: ".qa/" + engine.name() + width + ".png" });
      if (width === 375) {
        await p.locator(".menu").press("Enter");
        await p.locator(".menu").press("Enter");
      }
      const pm = p.getByRole("button", {
        name: "Product Management",
        exact: true,
      });
      await pm.press("Enter");
      await p.locator(".readingPath a").first().waitFor();
      await p.locator(".demo").first().press("Enter");
      await p.locator(".demo[aria-pressed=true]").first().waitFor();
      await p.locator('a[href="/projects/augment"]').first().click();
      await p.waitForURL("**/projects/augment");
      await p.locator(".priority h2").waitFor();
      assert.equal(await p.locator(".priority h2").innerText(), "Product");
      await p.goto("/writing/data-ai-governance");
      assert((await p.locator("#text").innerText()).length > 800);
      const url = await p.locator("a[download]").getAttribute("href");
      assert(
        (await (await p.request.get(url)).body()).equals(
          readFileSync("public" + url),
        ),
      );
      await p.goto("/contact");
      assert.equal(await p.locator('a[href^="/resumes/"]').count(), 4);
      for (const [role, name] of [
        ["pm", "Product Management"],
        ["swe", "Software Engineering"],
      ]) {
        await p.getByRole("button", { name, exact: true }).press("Enter");
        assert.equal(
          await p.locator(".resumeChoices a").first().getAttribute("href"),
          "/resumes/" + role,
        );
        const [download] = await Promise.all([
          p.waitForEvent("download"),
          p.locator('a[href="/resumes/' + role + '?download"]').click(),
        ]);
        assert.equal(
          download.suggestedFilename(),
          "jay-saini-" + role + "-resume.pdf",
        );
        assert.deepEqual(
          readFileSync(await download.path()),
          readFileSync("approved-resumes/" + download.suggestedFilename()),
        );
      }
      await p.setContent(markup);
      await p.locator("summary").press("Enter");
      assert(
        await p.getByRole("link", { name: /Download Software/ }).isVisible(),
      );
      assert.equal(
        await p.locator("a[download]").getAttribute("href"),
        "/resumes/swe?download",
      );
    }
    console.log(engine.name(), "passed");
    if (engine === chromium) {
      const page = await browser.newPage({
        baseURL,
        viewport: { width: 390, height: 844 },
      });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Network.enable");
      await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 100,
        downloadThroughput: 500000,
        uploadThroughput: 125000,
      });
      await page.addInitScript(() => {
        window.cls = 0;
        new PerformanceObserver((l) => {
          for (const e of l.getEntries())
            if (!e.hadRecentInput) window.cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver(
          (l) => (window.lcp = l.getEntries().at(-1).startTime),
        ).observe({ type: "largest-contentful-paint", buffered: true });
      });
      await page.goto("/");
      await page.waitForTimeout(1600);
      console.log(
        await page.evaluate(async () => {
          const js = performance
            .getEntriesByType("resource")
            .filter((e) => e.name.includes(".js"))
            .reduce((s, e) => s + e.transferSize, 0);
          const t = performance.now();
          document.querySelector(".perspectives button:last-child").click();
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
          return {
            js,
            cls: window.cls,
            lcp: window.lcp,
            interaction: performance.now() - t,
          };
        }),
      );
    }
  } finally {
    await browser.close();
  }
}
