// Vitesse au téléphone, une page après l'autre : 4G lente, processeur ralenti quatre fois. Vérifie aussi le menu avec un numéro de téléphone d’essai et le mode sans animation.
// node scripts/vitesse.mjs http://localhost:3111 /page-1/ /page-2/
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
const [base, ...pages] = process.argv.slice(2), port = 9700 + Math.floor(Math.random() * 99), dort = (m) => new Promise((r) => setTimeout(r, m));
const c = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(tmpdir() + "/mosa-")}`, "--no-first-run", "about:blank"], { stdio: "ignore" });
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === "page"); } catch { await dort(250); } }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r)); let n = 0; const a = new Map(); ws.onmessage = ({ data }) => { const m = JSON.parse(data); a.get(m.id)?.(m.result); };
const cmd = (method, params = {}) => new Promise((r) => { a.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); }), js = async (e) => (await cmd("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true })).result?.value;
await cmd("Page.enable"); await cmd("Network.enable");
for (const w of [1100, 1200, 1320, 1440]) {
  await cmd("Emulation.setDeviceMetricsOverride", { width: w, height: 800, deviceScaleFactor: 1, mobile: false }); await cmd("Page.navigate", { url: base + "/contact/" }); await dort(1200);
  await js("(()=>{const e=document.querySelector('.entete-actions');if(!e.querySelector('.tel')){const a=document.createElement('a');a.className='tel';a.textContent='01 00 00 00 00';e.prepend(a)}})()");
  console.log("menu", w, await js("(()=>{const g=s=>document.querySelector(s).getBoundingClientRect(),l=g('.entete .logo'),v=g('.nav'),b=g('.entete-actions');return `logo→menu ${Math.round(v.left-l.right)} px, menu→bouton ${Math.round(b.left-v.right)} px, lignes ${new Set([...document.querySelectorAll('.nav>ul>li>a')].map(x=>Math.round(x.getBoundingClientRect().top))).size}, dépasse ${document.documentElement.scrollWidth-innerWidth}`})()"));
}
await cmd("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cmd("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await cmd("Page.navigate", { url: base + pages[0] }); await dort(2200);
console.log("sans animation", await js("(()=>{const v=document.querySelector('.voile');return document.documentElement.dataset.anim+', voile '+(v?getComputedStyle(v).opacity:'absent')})()"));
await cmd("Emulation.setEmulatedMedia", { features: [] });
await cmd("Page.addScriptToEvaluateOnNewDocument", { source: "window.__l=0;window.__c=0;new PerformanceObserver(l=>{for(const e of l.getEntries())__l=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)__c+=e.value}).observe({type:'layout-shift',buffered:true})" });
await cmd("Network.setCacheDisabled", { cacheDisabled: true }); await cmd("Emulation.setCPUThrottlingRate", { rate: 4 }); await cmd("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 204800, uploadThroughput: 93750 });
for (const p of pages) { await cmd("Page.navigate", { url: base + p }); await dort(5000); console.log(p, await js("`LCP ${(__l/1000).toFixed(1)} s, CLS ${__c.toFixed(3)}, ${Math.round(performance.getEntriesByType('resource').reduce((s,r)=>s+r.transferSize,0)/1024)} Ko`")); }
c.kill();
