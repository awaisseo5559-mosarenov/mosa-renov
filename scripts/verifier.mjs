// Vérifie des pages dans Chrome sans fenêtre : erreurs, outil, formulaire, débordement, vitesse au téléphone, captures.
// node scripts/verifier.mjs http://localhost:3111 dossier-des-captures /page-1/ /page-2/
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const [base, sortie, ...pages] = process.argv.slice(2);
mkdirSync(sortie, { recursive: true });
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${sortie}/profil`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const dort = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < 40; i++) { try { await fetch(`http://127.0.0.1:${port}/json/version`); break; } catch { await dort(250); } }
async function onglet() {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let n = 0; const attente = new Map(), erreurs = [];
  ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { attente.get(m.id)(m.result ?? m.error); attente.delete(m.id); } else if (m.method === "Runtime.exceptionThrown") erreurs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); else if (m.method === "Log.entryAdded" && m.params.entry.level === "error") erreurs.push(m.params.entry.text); };
  const cmd = (method, params = {}) => new Promise((r) => { attente.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const js = async (e) => (await cmd("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true })).result?.value;
  const photo = async (nom, opt = {}) => writeFileSync(`${sortie}/${nom}.jpg`, Buffer.from((await cmd("Page.captureScreenshot", { format: "jpeg", quality: 78, ...opt })).data, "base64"));
  for (const d of ["Page", "Runtime", "Log"]) await cmd(`${d}.enable`);
  await cmd("Page.addScriptToEvaluateOnNewDocument", { source: "window.__l=0;window.__c=0;new PerformanceObserver(l=>{for(const e of l.getEntries())__l=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)__c+=e.value}).observe({type:'layout-shift',buffered:true})" });
  return { cmd, js, photo, erreurs, fermer: async () => { ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${t.id}`); } };
}
async function une(p) {
  const nom = p.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "accueil", o = await onglet(), r = {};
  for (const [genre, w, h] of [["bureau", 1440, 900], ["mobile", 390, 844]]) {
    await o.cmd("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
    await o.cmd("Page.navigate", { url: base + p }); await dort(4200);
    r[genre] = await o.js("({lcp:Math.round(__l),cls:+__c.toFixed(3),large:document.documentElement.scrollWidth-innerWidth})");
    await o.photo(`${nom}-${genre}`);
    const outil = await o.js("(()=>{const b=document.querySelector('.banc');if(!b)return 0;b.scrollIntoView({block:'start'});scrollBy(0,-90);return 1})()");
    if (outil) {
      await dort(900);
      const joue = await o.js(`(async()=>{const b=document.querySelector('.banc'),d=()=>b.querySelector('svg').getAttribute('aria-label')+b.querySelector('.pb-verdict').textContent;const vus=new Set([d()]);let k=0;const pause=()=>new Promise(r=>setTimeout(r,60));
        for(const i of b.querySelectorAll('input')){if(i.type==='range'){for(const v of [i.min,(+i.min+ +i.max)/2,i.max]){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,v);i.dispatchEvent(new Event('input',{bubbles:true}));k++;await pause();vus.add(d())}}else{i.click();k++;await pause();vus.add(d())}}
        const s=b.querySelector('svg').getBoundingClientRect();const hors=[...b.querySelectorAll('svg text')].filter(t=>{const q=t.getBoundingClientRect();return getComputedStyle(t.closest('[style*=opacity]')??t).opacity>0&&(q.left<s.left-1||q.right>s.right+1)}).map(t=>t.textContent);return {k,etats:vus.size,hors}})()`);
      r[genre].outil = joue; await dort(600); await o.photo(`${nom}-${genre}-outil`);
      if (genre === "bureau") r.formulaire = await o.js("(async()=>{const l=[...document.querySelectorAll('.banc a.bouton')].at(-1);l.click();await new Promise(r=>setTimeout(r,900));return [...document.querySelectorAll('#devis textarea,#devis input')].map(x=>x.value).filter(x=>x.length>20)[0]??'VIDE'})()");
    }
  }
  r.erreurs = o.erreurs; await o.fermer(); console.log(p, JSON.stringify(r));
}
const file = [...pages]; await Promise.all(Array.from({ length: 4 }, async () => { while (file.length) await une(file.shift()); }));
chrome.kill();
