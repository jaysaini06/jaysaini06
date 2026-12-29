import { chromium } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
const font = readFileSync(
  "node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
).toString("base64");
const knot = readFileSync("public/knot.svg").toString("base64");
const covers = [
  [
    "home",
    "Jay Saini",
    "Software engineering & product management",
    "Purdue University",
    "#f7f4ef",
    "#14141c",
    "#d84417",
  ],
  [
    "projects",
    "Selected<br>projects.",
    "Engineering & product decisions",
    "Jay Saini",
    "#14141c",
    "#f7f4ef",
    "#d7ff52",
  ],
  [
    "augment",
    "Augment",
    "A community assistance platform in development",
    "Jay Saini  /  Founder & developer",
    "#bfe6d3",
    "#113b32",
    "#113b32",
  ],
  [
    "writing",
    "Writing &<br>Research",
    "Essays, analysis & creative writing",
    "Jay Saini",
    "#e5d6ff",
    "#14141c",
    "#6438a5",
  ],
  [
    "governance",
    "Apple’s AI<br>Governance<br>Strategy",
    "Academic draft · POL 52801",
    "Jay Saini",
    "#14141c",
    "#f7f4ef",
    "#b28aff",
  ],
  [
    "beyond",
    "Beyond the<br><i>Résumé.</i>",
    "Books, storytelling & science communication",
    "Jay Saini",
    "#201110",
    "#fff7ed",
    "#ffc48a",
  ],
];
mkdirSync("public/social", { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    offline: true,
  });
  for (const [key, title, subtitle, by, bg, ink, accent] of covers) {
    const motif =
      key === "home"
        ? `<img src="data:image/svg+xml;base64,${knot}">`
        : `<svg viewBox="-200 -200 400 400">${Array.from({ length: 45 }, (_, i) => (key === "governance" || key === "projects" ? `<rect x="-130" y="-130" width="260" height="260" rx="28" transform="rotate(${i * (key === "projects" ? 1.2 : 2.8)}) scale(${1.12 - i * 0.019})"/>` : `<ellipse rx="186" ry="${key === "writing" ? 66 : 98}" transform="rotate(${4 * i}) scale(${key === "beyond" ? 1 - i * 0.012 : 1})"/>`)).join("")}</svg>`;
    await page.setContent(
      `<style>@font-face{font-family:Space;src:url(data:font/woff2;base64,${font})}body{margin:56px 68px;background:${bg};color:${ink};font:600 28px Space}header{display:flex;gap:28px;align-items:center;font-size:25px}b{font-size:56px;letter-spacing:-5px}span,i{color:${accent}}main{height:435px;display:flex;flex-direction:column;justify-content:center;width:615px}h1{font-size:${key === "governance" ? 94 : 111}px;line-height:.98;letter-spacing:-.073em;margin:0 0 30px}p{margin:0;max-width:590px;font-size:32px;line-height:1.22;letter-spacing:-.03em}i{font-family:Georgia;font-weight:400}svg,img{width:490px;position:absolute;right:50px;top:70px;fill:none;stroke:${accent};stroke-width:1.1}</style><header><b>JS<span>.</span></b>${by}</header><main><h1>${title}</h1><p>${subtitle}</p></main>${motif}`,
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "public/social/" + key + ".png" });
  }
} finally {
  await browser.close();
}
