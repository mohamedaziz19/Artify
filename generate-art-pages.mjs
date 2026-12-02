// Generates one small preview page per painting, so that when a WhatsApp message
// contains  https://YOUR-SITE/p/<painting>/  WhatsApp shows the painting's picture
// + title as a link card (like a normal product link).
//
// Usage (run from the project root, where the "src" folder is):
//   1) set SITE_URL below to your real website address
//   2) node generate-art-pages.mjs
//   3) deploy as usual (the generated "public/p" and "public/og" folders go live with the site)
// Tip: add  "prebuild": "node generate-art-pages.mjs"  to package.json "scripts"
//      so it runs automatically on every build.
// Re-run it whenever you add or rename a painting.

import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://artify-wild-soul.vercel.app"; // <-- change me (no trailing slash)
const SITE_NAME = "Wild Soul";

const ART = [
  {
    "id": 1,
    "title": "The Strong Whale",
    "desc": "Original hand-painted art, High-quality acrylic colors, Perfect as a unique gift for nature.",
    "file": "artwork1.jpg"
  },
  {
    "id": 2,
    "title": "Harmony of the Trees",
    "desc": "Harmony of the Trees: A Textured Acrylic Masterpiece This abstract artwork captures the striking harmony between nature and bold contrasts. The piece is crafted using high-quality acrylic paints, featuring leaves in vivid red and deep black. What makes this painting truly unique is its textured, raised relief, which gives the leaves a tactile, three-dimensional feel against the coarse, cream-colored background. A modern art piece that adds energy and elegance to any interior space",
    "file": "artwork2.jpg"
  },
  {
    "id": 9,
    "title": "Sea Serenity ",
    "desc": "An acrylic painting inspired by the calmness of the sea and the beauty of the coast, featuring soft blue tones and peaceful details that create a sense of relaxation and tranquility.",
    "file": "artwork12.jpeg"
  },
  {
    "id": 10,
    "title": "Peace, simplicity & tranquility",
    "desc": "A serene acrylic artwork featuring a small house surrounded by calm water, a vibrant red tree, and a small boat. The soft beige and deep blue tones create a peaceful, minimalist atmosphere.",
    "file": "artwork13_13.jpeg"
  },
  {
    "id": 3,
    "title": "Textural Abstract",
    "desc": "It is an abstract painting that relies primarily on the contrast in both color and texture.",
    "file": "artwork3.jpg"
  },
  {
    "id": 4,
    "title": "IntoHarmony of the Trees",
    "desc": "Harmony of the Trees: A Textured Acrylic Masterpiece This abstract artwork captures the striking harmony between nature and bold contrasts. The piece is crafted using high-quality acrylic paints, featuring leaves in vivid red and deep black. What makes this painting truly unique is its textured, raised relief, which gives the leaves a tactile, three-dimensional feel against the coarse, cream-colored background. A modern art piece that adds energy and elegance to any interior space",
    "file": "artwork4.jpg"
  },
  {
    "id": 11,
    "title": " Flow of Colors",
    "desc": "An abstract artwork featuring a soft combination of warm beige, black, terracotta, copper, and light blue, with flowing lines and textured details that add depth and character. It complements calm, modern interiors and brings a warm, artistic touch to any space. Perfect for your home or as a unique gift",
    "file": "artwork11.jpeg"
  },
  {
    "id": 14,
    "title": "Pearl Shell",
    "desc": "Hand-painted with acrylic paint ,A little piece of the sea",
    "file": "artwork10.jpeg"
  },
  {
    "id": 5,
    "title": "Your name or the name of someone you love",
    "desc": "More than just a painting, it’s the embodiment of your name’s beauty! A piece of art designed within a frame, where creativity meets a personal touch to create a masterpiece worthy of you or your loved ones. Every detail in this frame is carefully crafted to be a timeless memory",
    "file": "artwork5.jpg"
  },
  {
    "id": 15,
    "title": "Your name or the name of someone you love",
    "desc": "More than just a painting, it’s the embodiment of your name’s beauty! A piece of art designed within a frame, where creativity meets a personal touch to create a masterpiece worthy of you or your loved ones. Every detail in this frame is carefully crafted to be a timeless memory",
    "file": "artwork9.jpg"
  },
  {
    "id": 7,
    "title": "Your name or the name of someone you love",
    "desc": "More than just a painting, it’s the embodiment of your name’s beauty! A piece of art designed within a frame, where creativity meets a personal touch to create a masterpiece worthy of you or your loved ones. Every detail in this frame is carefully crafted to be a timeless memory",
    "file": "artwork7.jpg"
  },
  {
    "id": 6,
    "title": "The magic of the deep",
    "desc": "Not just a bookmark, but a small piece of art accompanying your journey through pages. A handmade bookmark, designed to carry my artistic touch in every book you read. Because reading is an art, enjoy it with a special creative touch",
    "file": "artwork6.jpg"
  },
  {
    "id": 8,
    "title": "Your name or the name of someone you love",
    "desc": "Make your book a reflection of you! An artistic bookmark customized with your name or the name of someone you love. A unique piece blending my artistic touch with the personal essence of a name, making every page turn a special experience. A memorable gift for every book lover",
    "file": "artwork8.jpg"
  }
];

// Must match artSlug() in the website code.
const slugify = (t) =>
  String(t)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
const esc = (t) =>
  String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const short = (t) => (t.length > 150 ? t.slice(0, 147).trim() + "..." : t);

fs.mkdirSync("public/og", { recursive: true });

for (const art of ART) {
  const slug = `${slugify(art.title)}-${art.id}`;
  const title = art.title.trim();
  const src = path.join("src/assets", art.file);
  if (!fs.existsSync(src)) {
    console.warn("Missing image, skipped:", src);
    continue;
  }
  fs.copyFileSync(src, path.join("public/og", art.file));

  const url = `${SITE_URL}/p/${slug}/`;
  const image = `${SITE_URL}/og/${art.file}`;
  const target = `/#/p/${slug}`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)} — ${SITE_NAME}</title>
<meta name="description" content="${esc(short(art.desc))}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(short(art.desc))}">
<meta property="og:image" content="${image}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0;url=${target}">
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body><a href="${target}">${esc(title)}</a></body>
</html>
`;
  const dir = path.join("public/p", slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log("OK", `/p/${slug}/`);
}
