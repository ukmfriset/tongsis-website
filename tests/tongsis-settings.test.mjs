import test from "node:test";
import assert from "node:assert/strict";
import { normalizeSettings, registrationUrl, defaults } from "../lib/site-settings.mjs";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
test("missing CMS settings have safe defaults", () => assert.equal(normalizeSettings(null).tahunPelaksanaan, defaults.tahunPelaksanaan));
test("valid theme and year survive normalization", () => {
  const s = normalizeSettings({theme:{accentFrom:"#123ABC",fontBody:"Open Sans"},settings:{tahunPelaksanaan:"2027",linkOprec:"https://example.org/form"}});
  assert.equal(s.accentFrom,"#123ABC"); assert.equal(s.fontBody,"Open Sans"); assert.equal(s.tahunPelaksanaan,"2027"); assert.equal(s.linkOprec,"https://example.org/form");
});
test("unsafe theme and year fall back", () => {
  const s = normalizeSettings({theme:{accentFrom:"red; color:blue",fontBody:"x');evil"},settings:{tahunPelaksanaan:"<script>"}});
  assert.equal(s.accentFrom,defaults.accentFrom); assert.equal(s.fontBody,defaults.fontBody); assert.equal(s.tahunPelaksanaan,defaults.tahunPelaksanaan);
});
test("registration accepts only absolute HTTP(S) without credentials", () => {
  for (const value of [null,42,"javascript:alert(1)","data:text/html,x","//example.org","/daftar","https://user:pass@example.org"]) assert.equal(registrationUrl(value),undefined);
  assert.equal(registrationUrl(" https://example.org/form "),"https://example.org/form");
});
test("root layout does not mount public navigation or main", () => assert.doesNotMatch(read("app/layout.tsx"), /use client|Navbar|Footer|<main/));
test("public shell owns navigation and leaves main to pages", () => {const s=read("app/(public)/layout.tsx"); assert.match(s,/<Navbar/); assert.match(s,/<Footer/); assert.doesNotMatch(s,/<main/);});
test("legacy clients re-export central client", () => {for(const f of ["lib/sanity/client.ts","sanity/lib/client.ts"]) assert.match(read(f),/@\/src\/sanity\/client/);});
