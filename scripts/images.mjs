// Client images -> responsive WebP in public/img (run: node scripts/images.mjs).
// Sources: ../content/client-img (materials of KYB Architects). Full colour, no filters.
import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";

const SRC = new URL("../../content/client-img/", import.meta.url);
const OUT = new URL("../public/img/", import.meta.url);
await mkdir(OUT, { recursive: true });

const src = (f) => new URL(f, SRC).pathname;

async function variants(file, name, widths, { crop, quality = 76, trim = false } = {}) {
  for (const w of widths) {
    let img = sharp(src(file));
    if (trim) img = sharp(await img.trim({ threshold: 12 }).extend({ top: 140, bottom: 60, left: 60, right: 60, background: "#ffffff" }).toBuffer());
    if (crop) img = img.extract(crop);
    await img.resize({ width: w, withoutEnlargement: true }).webp({ quality }).toFile(new URL(`${name}-${w}.webp`, OUT).pathname);
  }
  console.log("ok", name);
}

// Hero: aerial view of TRIO (wide band) and vertical frame for phones.
await variants("C-1-V-30-scaled.jpg", "hero-trio", [960, 1440, 2160], { crop: { left: 0, top: 90, width: 2560, height: 1020 } });
await variants("kling_20261208_IMAGE_upscale_im_312_01-4.png", "hero-trio-tall", [480, 780, 1170], { crop: { left: 0, top: 0, width: 1400, height: 1750 } });

// Project covers 1400x2000 (5:7): preview column and row thumbnails.
const covers = {
  "dibrova-park": "A28BA8B1-9221-41F4-9EE5-0D8D277379D2.jpeg",
  "great": "7DD680FF-F407-423E-B298-D9EF91CE573A.jpeg",
  "sloboda": "43F0655F-FF1C-4BF7-9BD4-F9044B5D8A17-scaled.jpeg",
  "tashkent-city": "A0FBE8A0-0534-4A15-AB33-6960E0B7BAF1.jpeg",
  "a8": "25CD1B00-A115-4056-9FF1-94045426C272.jpeg",
  "trio": "kling_20261208_IMAGE_upscale_im_312_01-4.png",
  "fort": "E6EAA523-88F1-477A-916E-7FA51442FC7B.jpeg",
  "skyriver": "11_1.jpg",
  "venice": "43C4DDC6-E241-4BAC-AC0D-86538F0F9FA3.jpeg",
  "slice": "1-2-scaled.jpg",
  "net": "63C7122E-21AE-4522-AFBB-72D203984B90.jpeg",
  "lake-hub": "A47CC2C9-CAB3-4716-B3A2-2F09726C8119.jpeg",
  "box-house": "1-4-scaled.jpg",
  "brussel": "6405A627-F71B-40EB-8CBF-61EAF79FDB05.jpeg",
  "fusion": "3E32DA9C-C7C2-4B06-9D97-D0E734BA3F42.jpeg",
  "inventor-landscape": "F4EF5C96-7A5E-44CF-A93A-84A1BA711E4E.jpeg",
  "inventor": "A047D7A0-2227-4F47-A244-62AE7E29F5D0.jpeg",
  "oselya": "55EB4DA7-7667-40A0-BA56-38A519580831.jpeg",
};
for (const [slug, file] of Object.entries(covers)) {
  await variants(file, `cover-${slug}`, [112, 168, 440, 880], { quality: 72 });
}

// TRIO: section drawing (trimmed to the drawing) and two street-level renders.
await variants("Site12-1.png", "trio-section", [1000, 1600, 2400], { trim: true, quality: 82 });
await variants("C-6-V-29-5-scaled.jpg", "trio-street", [640, 960, 1440]);
await variants("C-14-V-17-scaled.jpg", "trio-retail", [640, 960, 1440]);

// Founders.
await variants("company_header-1-1536x1024.jpg", "founders", [768, 1152, 1536]);

// Favicon.
await sharp(src("cropped-favicon-32x32.jpg")).png().toFile(new URL("favicon-32.png", OUT).pathname);
await copyFile(src("logo.svg"), new URL("logo.svg", OUT).pathname);
console.log("done");
