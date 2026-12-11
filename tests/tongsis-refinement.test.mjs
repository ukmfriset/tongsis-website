import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = p => readFileSync(new URL('../'+p, import.meta.url),'utf8');
test('hero is full bleed and desktop stage columns are equal',()=>{
 const css=read('app/globals.css');
 assert.match(css,/\.public-shell \.journey-hero\s*\{ background:var\(--journey-ink\)/);
 assert.doesNotMatch(css,/grid-template-columns:1\.3fr 1fr/);
 assert.match(css,/\.public-shell \.journey-card-grid\s*\{ grid-auto-rows:1fr/);
});
test('footer uses the local wide white RISET logo',()=>{
 const s=read('components/Footer.tsx');assert.match(s,/\/riset-logo-white\.png/);
 const png=readFileSync(new URL('../public/riset-logo-white.png',import.meta.url));
 assert.equal(png.readUInt32BE(16),1012);assert.equal(png.readUInt32BE(20),266);
});
test('both programs share editorial styling without changing public routes',()=>{
 for(const route of ['open-recruitment','diklat']) assert.match(read(`app/(public)/${route}/page.tsx`),/className="editorial-program"/);
 for(const f of ['open-recruitment/RequirementsOprec','diklat/BenefitDiklat','diklat/TimelineDiklat']) assert.match(read(`components/${f}.tsx`),/editorial-info-card/);
});
test('public headings and body are fixed to Noto Sans',()=>{
 const s=read('app/(public)/layout.tsx');assert.match(s,/family=Noto\+Sans/);assert.match(s,/--public-font-body.*Noto Sans/);assert.match(s,/--public-font-heading.*Noto Sans/);
});
test('program icon cards use React Icons instead of emoji rendering',()=>{
 for(const f of ['diklat/BenefitDiklat','diklat/InfoDiklat','open-recruitment/WhyJoinOprec','open-recruitment/WorksOprec']) {const s=read(`components/${f}.tsx`);assert.match(s,/react-icons\/fi/);assert.doesNotMatch(s,/^\s*\{item\.icon\}\s*$/m);}
});
test('editorial card system uses hero palette and reduced-motion hover',()=>{
 const s=read('app/globals.css');assert.match(s,/Editorial design system/);assert.match(s,/\.public-shell \.editorial-info-card:hover[^}]+#3D6045/);assert.match(s,/prefers-reduced-motion: reduce[^\n]+transform: none/);
});
