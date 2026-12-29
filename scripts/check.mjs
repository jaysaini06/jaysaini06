import { existsSync, readdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
const forbidden =
  /\b67\s*%|\b(?:45|15)[ -]minutes?\b|less setup time|Professional impact|before["']?:\s*45,["']?after["']?:\s*15/i;
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:3225",
    reducedMotion: "reduce",
  });
  await context.addInitScript(() => {
    window.unexpectedShift = 0;
    new PerformanceObserver((list) => {
      for (const event of list.getEntries())
        if (!event.hadRecentInput) window.unexpectedShift += event.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  const titles = new Set();
  for (const role of ["swe", "pm"]) {
    const file = "jay-saini-" + role + "-resume.pdf";
    for (const suffix of ["", "?download"]) {
      const response = await context.request.get("/resumes/" + role + suffix);
      assert.equal(response.status(), 200);
      assert.equal(response.headers()["content-type"], "application/pdf");
      assert.equal(
        response.headers()["content-disposition"],
        (suffix ? "attachment" : "inline") + '; filename="' + file + '"',
      );
      assert.match(response.headers()["x-robots-tag"], /\bnoindex\b/);
      assert.deepEqual(
        await response.body(),
        readFileSync("source-materials/resume-review/" + file),
      );
    }
  }
  for (const path of [
    "/.env",
    "/.git/config",
    "/.qa/prepare.py",
    ...["swe", "pm"].flatMap((role) => [
      "/.env.local",
      "/resumes/unknown",
      "/approved-resumes/jay-saini-" + role + "-resume.pdf",
    ]),
  ])
    assert.equal((await context.request.get(path)).status(), 404, path);
  assert.match(
    await (await context.request.get("/robots.txt")).text(),
    /Disallow: \//,
  );
  assert.doesNotMatch(
    await (await context.request.get("/sitemap.xml")).text(),
    /<loc>/,
  );
  const page = await context.newPage();
  page.setDefaultTimeout(4500);
  page.on("pageerror", (e) => {
    console.error(e);
    process.exitCode = 1;
  });
  for (const width of [1440, 375, 390, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/projects",
      "/projects/augment",
      "/projects/portfolio",
      "/projects/reservations",
      "/projects/marketplace",
      "/education",
      "/writing",
      ...[
        "data-ai-governance",
        "the-cost-of-dreaming",
        "natures-will",
        "america",
        "society-and-individuality",
        "climate-justice",
        "price-of-living",
        "princess-goddess-heir",
      ].map((s) => "/writing/" + s),
      "/experience",
      "/about",
      "/beyond",
      "/contact",
      "/missing",
    ]) {
      const res = await page.goto(route);
      if (width === 1440 && route !== "/missing") {
        assert(!titles.has(await page.title()), route);
        titles.add(await page.title());
        assert.match(res.headers()["x-robots-tag"], /noindex/);
        assert.equal(res.headers()["x-content-type-options"], "nosniff");
        assert.equal(
          await page.locator('link[rel=canonical],a[href^="tel:"]').count(),
          0,
        );
        for (const name of [
          "description",
          "og:title",
          "og:image",
          "twitter:image",
          "twitter:description",
        ])
          assert(
            await page
              .locator(
                'meta[name="' + name + '"],meta[property="' + name + '"]',
              )
              .getAttribute("content"),
            route,
          );
        for (const item of await page
          .locator('script[type="application/ld+json"]')
          .allTextContents())
          assert(JSON.parse(item)["@graph"].length);
      }
      assert.equal(res.status(), route === "/missing" ? 404 : 200);
      await page.evaluate(() => document.fonts.ready);
      if (route !== "/missing")
        assert.equal(
          await page.locator("nav [aria-current=page]").getAttribute("href"),
          "/" + route.split("/")[1],
        );
      assert.doesNotMatch(await page.locator("body").innerText(), forbidden);
      assert.doesNotMatch(await page.locator("head").innerHTML(), forbidden);
      if (["/", "/experience"].includes(route)) {
        assert.equal(await page.locator(".compare").count(), 0);
        assert.deepEqual(
          await page.locator(".practiceSteps li").allTextContents(),
          ["Identify friction", "Build automation", "Standardize workflows"],
        );
        assert.deepEqual(
          await page.locator(".impactBody .flow strong").allTextContents(),
          ["System configuration", "PowerShell + VBA", "Software deployment"],
        );
        await page.locator(".impactBody").screenshot({
          path: ".qa/practice" + width + route.replaceAll("/", "-") + ".png",
        });
      }
      if (route === "/education")
        assert.deepEqual(
          await page
            .locator(".program")
            .evaluateAll((nodes) =>
              nodes.map((n) => n.querySelectorAll(".course").length),
            ),
          [3, 3, 3, 3],
        );
      if (route === "/contact")
        assert.deepEqual(
          await page
            .locator("main .actions a")
            .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href"))),
          [
            "https://github.com/jaysaini06",
            "https://www.linkedin.com/in/jaysaini06/",
            "mailto:imjaysaini@gmail.com",
          ],
        );

      assert.ok(
        await page
          .locator(".system strong")
          .evaluateAll((nodes) =>
            nodes.every((n) => n.scrollWidth <= n.clientWidth + 1),
          ),
        route + " diagram label",
      );

      if (route === "/beyond") {
        const imgs = page.locator("main img");
        assert.equal(await imgs.count(), 9);
        for (const img of await imgs.all()) {
          await img.scrollIntoViewIfNeeded();
          assert.ok(
            await img.evaluate(async (el) => {
              await el.decode();
              return (
                el.alt.length > 0 &&
                el.naturalWidth > 0 &&
                Math.abs(
                  el.clientWidth / el.clientHeight -
                    el.naturalWidth / el.naturalHeight,
                ) < 0.02
              );
            }),
          );
        }
        assert.deepEqual(
          await page.locator(".seasonGrid figcaption").allTextContents(),
          [
            "Season 1",
            "Season 2, Part A",
            "Season 2, Part B",
            "Season 3",
            "Season 4",
          ],
        );
        const artwork = await page
          .locator(".broadcast img")
          .evaluateAll((imgs) =>
            imgs.map((img) => ({
              src: new URL(img.currentSrc).searchParams.get("url"),
              responsive: !!img.srcset,
              width: img.clientWidth,
              height: img.clientHeight,
              top: img.offsetTop,
            })),
          );
        assert.deepEqual(
          artwork.map((a) => a.src),
          ["s1", "s1", "s2a", "s2b", "s3", "s4"].map(
            (id) => "/creative/over-totality/" + id + ".webp",
          ),
        );
        assert.ok(
          artwork.every(
            (a) => a.responsive && a.width === a.height && a.width > 0,
          ),
        );
        assert.ok(
          artwork
            .slice(1)
            .every((a) => Math.abs(a.width - artwork[1].width) <= 1),
        );
        if (width >= 768)
          assert.equal(new Set(artwork.slice(1).map((a) => a.top)).size, 1);
        const ratio =
          artwork[0].width /
          (await page.locator(".broadcast .rings").boundingBox()).width;
        assert.ok(ratio >= 0.55 && ratio <= 0.65);
        const clipped = await page
          .locator(".broadcast :is(h2,h3,figcaption)")
          .evaluateAll((nodes) =>
            nodes
              .filter((n) => {
                const box = n.closest(".broadcast").getBoundingClientRect();
                const range = document.createRange();
                range.selectNodeContents(n);
                return (
                  Array.from(range.getClientRects()).some(
                    (r) =>
                      r.left < box.left ||
                      r.right > box.right ||
                      r.top < box.top ||
                      r.bottom > box.bottom,
                  ) || n.scrollWidth > n.clientWidth + 1
                );
              })
              .map((n) => n.textContent),
          );
        assert.deepEqual(clipped, []);
        assert.equal(
          await page
            .locator(".seasonGrid img")
            .first()
            .evaluate((img) => getComputedStyle(img).transitionDuration),
          "0s",
        );
        await page.evaluate(() => window.scrollTo(0, 0));
        assert.equal(
          await page
            .locator(
              ".broadcast :is(a,button,audio,video,iframe,embed,object,[role=button])",
            )
            .count(),
          0,
        );
        assert.match(
          await page.locator(".amber figcaption").textContent(),
          /Concept artwork · Not the final cover/,
        );
        assert.deepEqual(
          await page
            .locator("main a")
            .evaluateAll((as) => as.map((a) => a.href)),
          [
            "https://www.amazon.com/dp/B0DDC8R2TP",
            "https://www.barnesandnoble.com/w/darklight-part-1-jay-saini/1144107895?ean=9798855626261",
            "https://www.amazon.com/dp/B0DDCKZCFD",
            "https://www.barnesandnoble.com/w/darklight-jay-saini/1144521667?ean=9798855688443",
          ],
        );
        assert.equal(
          await page.locator("nav [aria-current=page]").textContent(),
          "Beyond",
        );
      }
      if (
        [375, 1440].includes(width) ||
        [
          "/",
          "/experience",
          "/education",
          "/projects",
          "/writing",
          "/about",
          "/beyond",
        ].includes(route)
      )
        await page.screenshot({
          path: ".qa/v6-" + width + route.replaceAll("/", "-") + ".png",
          fullPage: true,
        });
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
        route,
      );
      const shift = await page.evaluate(() => window.unexpectedShift);
      if (shift > 0.001) console.log("layout shift", route, width, shift);
      assert.ok(shift < 0.1, route + " layout shift");
      if (route === "/") {
        await page.screenshot({ path: ".qa/home" + width + ".png" });
        assert.equal(
          await page
            .locator(".star")
            .evaluate((el) => getComputedStyle(el).animationName),
          "none",
        );
        await page
          .getByRole("button", { name: "Product Management", exact: true })
          .click();
        assert.equal(
          await page.locator(".fields h3").first().innerText(),
          "Product Management",
        );
      }
      if (width === 1440 || width === 375) {
        const { violations } = await new AxeBuilder({ page }).analyze();
        for (const v of violations) {
          console.log(
            route,
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          );
          process.exitCode = 1;
        }
      }
      if (route === "/") {
        assert.doesNotMatch(await page.locator("main").innerText(), forbidden);
        for (const b of await page.locator(".demo").all()) {
          await b.press("Enter");
          assert.equal(await b.getAttribute("aria-pressed"), "true");
        }
        await page
          .getByRole("button", { name: "Software Engineering", exact: true })
          .click();
        assert.equal(
          await page.locator(".field[data-focus=true] h3").innerText(),
          "Software Engineering",
        );
      }
      if (route === "/projects") {
        await page.getByRole("button", { name: "Other" }).click();
        assert.equal(await page.locator(".card").count(), 1);
        await page.locator(".poster").click();
        await page.waitForURL("**/projects/portfolio");
        await page.goto("/projects");
        await page.getByText("Software Engineering", { exact: true }).click();
        await page.getByText("Case study", { exact: true }).first().click();
        await page.waitForURL("**/projects/augment");
      }

      assert.doesNotMatch(
        await page.content(),
        /CITATION-REVIEW|Reflection:|Professor Berry|Hagemier|Nevins|source-materials|jay-saini-swe-resume/,
      );
      if (route.startsWith("/writing/")) {
        const overview = route.endsWith("justice");
        assert.equal(
          await page.locator("a[download]").count(),
          overview ? 0 : route.endsWith("dreaming") ? 2 : 1,
        );
        if (!overview)
          assert.ok((await page.locator("#text").innerText()).length > 800);
        if (width === 1440)
          for (const link of await page.locator("a[download]").all()) {
            const doc = await context.request.get(
              await link.getAttribute("href"),
            );
            assert.equal(doc.status(), 200);
            assert.equal((await doc.body()).subarray(0, 5).toString(), "%PDF-");
          }
        if (route.endsWith("dreaming")) {
          await page.locator(".pager button").last().press("ArrowRight");
          assert.match(
            await page.locator(".pager span").innerText(),
            /Slide 2/,
          );
          await page.locator(".pager button").last().press("ArrowLeft");
          for (let n = 1; n < 9; n++)
            await page.locator(".pager button").last().press("Enter");
          assert.match(
            await page.locator(".slide:visible").innerText(),
            /WORKS CITED/,
          );
        }
      }
      if (width === 1440) {
        for (const href of new Set(
          await page
            .locator('a[href^="/"]')
            .evaluateAll((as) => as.map((a) => a.getAttribute("href"))),
        )) {
          assert.equal((await context.request.get(href)).status(), 200, href);
        }
      }

      if (route === "/writing") {
        await page.locator(".tools input").fill("Harlem");
        assert.equal(await page.locator(".issue").count(), 1);
        await page.locator(".tools input").fill("");
        await page.locator(".tools select").selectOption("Presentations");
        assert.equal(
          await page.locator(".issue a").getAttribute("href"),
          "/writing/the-cost-of-dreaming#slides",
        );
      }
      if (["/", "/about", "/education"].includes(route)) {
        for (const degree of [
          "B.S. Computer Science",
          "B.S. Business Analytics & Information Management",
          "B.A. Creative Writing",
          "B.A. Political Science",
          "May 2028",
        ]) {
          assert.ok(
            (await page.locator("main").textContent()).includes(degree),
            degree,
          );
          assert.ok(
            (
              await page
                .locator('meta[name="description"]')
                .getAttribute("content")
            ).includes(degree),
            degree,
          );
        }
      }
      if (route === "/writing/data-ai-governance") {
        assert.equal(await page.locator("#text section").count(), 10);
        assert.equal(await page.locator("#references p").count(), 9);
        assert.equal(await page.locator(".contents a").count(), 10);
        assert.match(
          await page.locator(".prose aside").first().innerText(),
          /Citation details remain under review/,
        );
        await page.locator(".report-summary summary").press("Enter");
        assert.equal(
          await page.locator(".report-summary h2:visible").count(),
          5,
        );
        await page.locator(".contents a").last().click();
        assert.ok(page.url().endsWith("#references"));
        const text = JSON.parse(
          readFileSync("src/content/apple-report.json", "utf8"),
        ).flatMap((c) => c.paragraphs);
        assert.deepEqual(await page.locator("#text p").allTextContents(), text);
        const pdf = await page.locator("a[download]").getAttribute("href");
        assert.deepEqual(
          await (await context.request.get(pdf)).body(),
          readFileSync("public" + pdf),
        );
      }
      if (route === "/education") {
        assert.doesNotMatch(
          await page.content(),
          /CS 25[01]00|STAT 35000|QM 17400|SCOM 36100|ENGL 2(02|14|22|23)|Submission only|data-status=/,
        );
        assert.doesNotMatch(
          await page.locator(".academics").textContent(),
          /Completed|Registered|Submission only|In progress/,
        );
        assert.equal(await page.locator(".course span").count(), 0);
        assert.equal(
          await page
            .locator(".program small")
            .filter({ hasText: "May 2028" })
            .count(),
          4,
        );
        assert.match(
          await page.locator("#courses summary").innerText(),
          /42 courses/i,
        );
        await page.locator(".program summary").first().press("Enter");
        await page.locator("#courses summary").press("Enter");
        assert.equal(await page.locator("#courses article").count(), 42);
        await page.locator("#courses input").fill("cs25100");
        assert.equal(await page.locator("#courses article").count(), 0);
        await page.locator("#courses input").fill("linear algebra");
        assert.equal(await page.locator("#courses article").count(), 1);
        await page.locator("#courses input").fill("cs18000");
        assert.equal(await page.locator("#courses article").count(), 1);
        await page.locator("#courses input").fill("");
        await page
          .locator("#courses select")
          .selectOption("Political Science & Governance");
        assert.equal(await page.locator("#courses article").count(), 7);
      }
      if (route.startsWith("/projects/")) {
        await page
          .getByRole("button", { name: "Product Management", exact: true })
          .press("Enter");
        assert.equal(
          await page.locator(".chapters h2").first().innerText(),
          "Product",
        );
        assert.equal(await page.locator(".chapters h2").count(), 2);
      }
      if (route === "/experience") {
        await page.locator("summary").first().press("Enter");
        assert.equal(
          await page.locator("details").first().getAttribute("open"),
          null,
        );
      }
    }
    if (width === 375) {
      await page.locator(".menu").click();
      await page.keyboard.press("Escape");
      await page.locator(".menu").click();
      await page.getByRole("link", { name: "About", exact: true }).click();
      await page.waitForURL("**/about");
    }

    if (await page.locator(".menu").isVisible())
      await page.locator(".menu").click();
    await page
      .getByRole("link", { name: "Beyond", exact: true })
      .press("Enter");
    await page.waitForURL("**/beyond");
    await page.goto("/");
    await page.locator(".beyondPreview a").click();
    await page.waitForURL("**/beyond");
    for (const img of await page.locator(".beyond img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el) => el.decode());
    }
    assert.equal(await page.locator(".beyond img").count(), 9);
    await page.goBack();
    await page.waitForURL("http://127.0.0.1:3225/");
    console.log(width, "checked");
  }

  if (existsSync("source-materials"))
    for (const name of readdirSync("source-materials", {
      recursive: true,
      withFileTypes: true,
    })) {
      if (!name.isFile()) continue;
      const path = name.parentPath + "/" + name.name;
      assert.equal(
        (
          await context.request.get(
            "/" + path.split("/").map(encodeURIComponent).join("/"),
          )
        ).status(),
        404,
      );
    }
  for (const path of [
    "source-materials/CITATION-REVIEW.txt",
    "source-materials/research/Apple%20AI%20Governance%20Strategy%20-%20Proofread.pdf",
    "publications/apple.pdf",
    "publications/climate.pdf",
    "publications/columbia.pdf",
    "publications/CITATION-REVIEW.txt",
  ]) {
    assert.equal((await context.request.get("/" + path)).status(), 404);
  }
  for (const slug of ["columbia", "apple-presentation", "unknown"]) {
    assert.equal((await page.goto("/writing/" + slug)).status(), 404);
  }
  await page.goto("/");
  await page
    .getByRole("button", { name: "Product Management", exact: true })
    .click();
  await page.getByText("Explore Augment", { exact: false }).first().click();
  await page.waitForURL("**/projects/augment");
  assert.equal(
    await page.locator(".chapters h2").first().innerText(),
    "Product",
  );
  await page.goto("/writing/the-cost-of-dreaming");
  await page.emulateMedia({ media: "print" });
  assert.equal(await page.locator(".slide:visible").count(), 9);
  await page.emulateMedia({ media: "screen", reducedMotion: "no-preference" });
  await page.goto("/");
  await page.mouse.move(1410, 400);
  await page.locator(".story").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  for (const route of [
    "/robots.txt",
    "/sitemap.xml",
    "/icon.svg",
    "/knot.svg",
  ]) {
    assert.equal((await context.request.get(route)).status(), 200);
  }
  assert.equal((await page.goto("/projects/unknown")).status(), 404);
} finally {
  await browser.close();
}
