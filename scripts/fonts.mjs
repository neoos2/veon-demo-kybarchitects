// Self-hosted webfonts: downloads woff2 files (cyrillic + latin subsets only) from Google Fonts into public/fonts.
// Run once: node scripts/fonts.mjs. Licence: SIL OFL 1.1 (Fira Sans Extra Condensed, Golos Text).
import { writeFile, mkdir } from "node:fs/promises";

const G = "https://fonts.gstatic.com/s/";
const files = {
  "fira-300-cyr.woff2": "firasansextracondensed/v11/NaPPcYDaAO5dirw6IaFn7lPJFqXmS-M9Atn3wgda3VSMr3y-oXZ-.woff2",
  "fira-300-lat.woff2": "firasansextracondensed/v11/NaPPcYDaAO5dirw6IaFn7lPJFqXmS-M9Atn3wgda3VSMr3i-oQ.woff2",
  "fira-600-cyr.woff2": "firasansextracondensed/v11/NaPPcYDaAO5dirw6IaFn7lPJFqXmS-M9Atn3wgda3SCKr3y-oXZ-.woff2",
  "fira-600-lat.woff2": "firasansextracondensed/v11/NaPPcYDaAO5dirw6IaFn7lPJFqXmS-M9Atn3wgda3SCKr3i-oQ.woff2",
  "golos-400-cyr.woff2": "golostext/v7/q5uXsoe9Lv5t7Meb31EcOR9UdVTNs822plVRRT5fGL4DXQ.woff2",
  "golos-400-lat.woff2": "golostext/v7/q5uXsoe9Lv5t7Meb31EcOR9UdVTNs822plVRRT5bGL4.woff2",
};

const out = new URL("../public/fonts/", import.meta.url);
await mkdir(out, { recursive: true });
for (const [name, path] of Object.entries(files)) {
  const res = await fetch(G + path);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  await writeFile(new URL(name, out), Buffer.from(await res.arrayBuffer()));
  console.log("ok", name);
}
