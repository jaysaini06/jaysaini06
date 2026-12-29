import { chromium } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
const { works, slides } = JSON.parse(
  readFileSync("src/content/editions.json", "utf8"),
);
const esc = (t) =>
  t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const browser = await chromium.launch();
mkdirSync("public/publications", { recursive: true });
try {
  const page = await browser.newPage({ offline: true });
  async function render(key, html, landscape = false) {
    await page.setContent(
      '<!doctype html><html lang="en"><meta charset="utf-8"><title>Jay Saini · Academic writing</title><style>@page{size:letter ' +
        (landscape ? "landscape" : "portrait") +
        ";margin:0.85in}body{margin:0;color:#14141c;font:12pt/1.62 Georgia,serif;overflow-wrap:anywhere}h1,h2,small{font-family:Arial,sans-serif;break-after:avoid}h1{font-size:24pt;line-height:1.1;letter-spacing:-.04em}small{letter-spacing:.1em}p{orphans:3;widows:3;white-space:pre-line}section{break-before:page;border-top:6px solid #ff683b;padding-top:15px;font:16pt/1.3 Arial,sans-serif}section:first-child{break-before:auto}section p{margin:12px 0}section p:first-of-type{font-weight:bold;font-size:21pt}section:last-child{font-size:14pt}</style><body>" +
        html +
        "</body></html>",
    );
    await page.pdf({
      path: "public/publications/" + key + ".pdf",
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate:
        '<div style="font-size:10px;width:100%;text-align:center">Jay Saini &nbsp; · &nbsp; <span class="pageNumber"></span></div>',
    });
  }
  for (const [key, w] of Object.entries(works)) {
    await render(
      key,
      "<small>JAY SAINI</small><h1>" +
        esc(w.original) +
        "</h1>" +
        w.body
          .map((p) => {
            const t = p
              .map(([s, i]) => (i ? "<i>" + esc(s) + "</i>" : esc(s)))
              .join("");
            return /^Works Cited/.test(t)
              ? "<h2>" + t + "</h2>"
              : "<p>" + t + "</p>";
          })
          .join(""),
    );
  }
  await render(
    "dreaming-slides",
    slides
      .map(
        (s, i) =>
          "<section><small>ENGL 214 · TEXT EDITION / " +
          (i + 1) +
          "</small>" +
          s.map((t) => "<p>" + esc(t) + "</p>").join("") +
          "</section>",
      )
      .join(""),
    true,
  );
} finally {
  await browser.close();
}
