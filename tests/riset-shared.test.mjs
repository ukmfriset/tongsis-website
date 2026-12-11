import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalizeSharedData, RISET_API } from "../lib/riset-shared.mjs";
const payload = {version:1, achievements:[{title:"Prestasi uji", name:"Anggota uji", badge:"🏆 Nasional"}], works:[{title:"Karya uji", kind:"essay",slug:"judul dengan spasi",author:"Penulis uji"}], organization:{email:"halo@example.org",whatsapp:"628123456789",profiles:["https://www.instagram.com/ukmfriset"]}};
test("shared endpoint uses canonical RISET origin",()=>assert.equal(RISET_API,"https://ukmfriset.or.id/api/public/organization"));
test("actual content projection and canonical work link",()=>{const x=normalizeSharedData(payload);assert.equal(x.achievements[0].badge,"Nasional");assert.equal(x.works[0].href,"https://ukmfriset.or.id/karya/essay/judul%20dengan%20spasi");assert.equal(x.organization.whatsapp,"628123456789");});
test("bad payload is rejected instead of using duplicate fallback",()=>assert.throws(()=>normalizeSharedData({version:2})));
test("unsafe data and external profile links are ignored",()=>{const x=normalizeSharedData({...payload,achievements:[{title:"x"}],works:[{title:"x",kind:"unknown",slug:"x"},{title:"x",kind:"essay",slug:".."}],organization:{email:"bad",whatsapp:"bad",profiles:["javascript:alert(1)","https://www.instagram.com.evil.test/a"]}});assert.deepEqual(x.achievements,[]);assert.deepEqual(x.works,[]);assert.deepEqual(x.organization.profiles,{});assert.equal(x.organization.email,"");});

test("recruitment uses shared server data instead of duplicate CMS",()=>{const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");const page=read("app/(public)/open-recruitment/page.tsx");assert.match(page,/getRisetContent/);assert.match(page,/achievements=\{shared\?\.achievements/);assert.match(page,/works=\{shared\?\.works/);assert.doesNotMatch(read("components/open-recruitment/AchievementsOprec.tsx"),/defaultAchievements|client\.fetch|useEffect/);});
