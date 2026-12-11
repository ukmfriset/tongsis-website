import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SITE_URL, ORGANIZATION_ID, pages, pageMetadata, pageGraph, serializeJsonLd } from "../lib/seo.mjs";
const read = p => readFileSync(new URL('../'+p, import.meta.url), 'utf8');
test('three public routes have unique canonical metadata and dynamic year', () => {
 const all=Object.keys(pages).map(p=>pageMetadata(p,'2027'));
 assert.equal(new Set(all.map(m=>m.title)).size,3);
 assert.deepEqual(all.map(m=>m.alternates.canonical),['/','/open-recruitment','/diklat'].map(p=>SITE_URL+p));
 for(const m of all) {assert.match(m.title,/2027/);assert.equal(m.openGraph.url,m.alternates.canonical);}
});
test('identity graph uses the shared RISET organization and real page URLs',()=>{
 for(const path of Object.keys(pages)) {const g=pageGraph(path,'2027')['@graph'];assert.equal(g[0]['@id'],ORGANIZATION_ID);assert.equal(g[1].publisher['@id'],ORGANIZATION_ID);assert.equal(g[2].url,SITE_URL+path);assert.equal(g.length,path==='/'?3:4);}
});
test('JSON-LD prevents script termination',()=>{const s=serializeJsonLd({text:'</script>'});assert.ok(!s.includes('<'));assert.equal(JSON.parse(s).text,'</script>');});
test('metadata and structured identity wired on every public page',()=>{for(const path of Object.keys(pages)){const s=read('app/(public)'+path+'/page.tsx');assert.ok(s.includes(`pageMetadata("${path}"`));assert.ok(s.includes(`<PageIdentity path="${path}"`));}});
test('sitemap uses public route registry and Studio is marked noindex',()=>{assert.match(read('app/sitemap.ts'),/Object.keys\(pages\)/);assert.match(read('app/robots.ts'),/userAgent: "\*", allow: "\/"/);assert.match(read('app/admin/[[...tool]]/page.tsx'),/index: false/);assert.match(read('next.config.ts'),/X-Robots-Tag/);});
