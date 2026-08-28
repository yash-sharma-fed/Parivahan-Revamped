import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const b = await chromium.launch(); let fails=0;
for (const r of process.argv.slice(2)) {
  const ctx = await b.newContext(); const p = await ctx.newPage();
  await p.goto("http://localhost:3000"+r, { waitUntil: "networkidle" });
  await p.evaluate(() => localStorage.setItem('parivahan-demo-state', JSON.stringify({signedIn:true,personaId:'citizen-clean',digilockerDocuments:[],learnerApplication:'LL-KA05-2026-0000',learnerIssued:false,testAttempts:0,paidChallans:[],contestedChallans:[],transferReceipt:null})));
  await p.reload({ waitUntil: "networkidle" });
  const res = await new AxeBuilder({page:p}).withTags(["wcag2a","wcag2aa","wcag22aa"]).analyze();
  const bad = res.violations.filter(v=>["critical","serious"].includes(v.impact??"")); fails+=bad.length;
  console.log(`### ${r}  ${bad.length?"":"CLEAN"}`);
  for (const v of bad) { console.log(`  [${v.impact}] ${v.id} (${v.nodes.length})`);
    for (const n of v.nodes.slice(0,3)) { const d=n.any?.[0]?.data; console.log(`     ${n.target.join(" ").slice(0,64)} :: ${d?.contrastRatio?`${d.fgColor} on ${d.bgColor} = ${d.contrastRatio}`:""}`);} }
  await ctx.close();
}
await b.close(); console.log(fails?`TOTAL ${fails}`:"ALL CLEAN");
