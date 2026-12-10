import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
for (const route of ["app/(public)/page.tsx", "app/(public)/open-recruitment/page.tsx", "app/(public)/diklat/page.tsx", "app/admin/[[...tool]]/page.tsx"]) {
  test(`route exists: ${route}`, () => assert.ok(existsSync(new URL(`../${route}`, import.meta.url))));
}
test("central registration fields exist", () => {
  const schema = read("sanity/schemaTypes/siteSettings.ts");
  for (const field of ["linkOprec", "linkDiklat", "tahunPelaksanaan"]) assert.ok(schema.includes(field));
});
test("security configuration and legacy redirect", () => {
  const config = read("next.config.ts");
  for (const value of ["poweredByHeader: false", "nosniff", "strict-origin-when-cross-origin", "Permissions-Policy", "/studio/:path*", "/admin/:path*", "permanent: true"]) assert.ok(config.includes(value));
});
test("auto-merge workflow removed", () => assert.ok(!existsSync(new URL("../.github/workflows/dependabot-auto-merge.yml", import.meta.url))));
