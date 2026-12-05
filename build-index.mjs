#!/usr/bin/env node
/**
 * Fills index.html's script slots: the kernel from the skill's kernel.js, and
 * each <script type="module" data-figure="<name>"> from <name>.js. Everything
 * else in index.html is kept as written. Run it after changing a figure.
 * `node build-index.mjs --check` changes nothing and exits 1 if index.html is
 * out of date.
 */
import { readFileSync, writeFileSync } from "node:fs";

const here = (p) => new URL(p, import.meta.url);
const read = (p) => readFileSync(here(p), "utf8").replace(/\r\n/g, "\n").trim();

const page = readFileSync(here("./index.html"), "utf8");
const kernel = read("./.agents/skills/hairline-create/kernel.js");

const built = page
  .replace(/(<script id="hl-kernel">)[\s\S]*?(<\/script>)/, (_, a, b) => `${a}\n${kernel}\n${b}`)
  .replace(
    /(<script type="module" data-figure="([a-z][a-z0-9-]*)">)[\s\S]*?(<\/script>)/g,
    (_, a, name, b) => `${a}\n${read(`./${name}.js`)}\n${b}`,
  );

if (process.argv.includes("--check")) {
  if (built !== page) {
    console.error("index.html is out of date: run node build-index.mjs");
    process.exit(1);
  }
  console.log("index.html is up to date");
} else {
  writeFileSync(here("./index.html"), built);
  console.log("wrote index.html");
}
