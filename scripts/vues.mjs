// Capture une page entière après avoir fait défiler, sans fenêtre.  node scripts/vues.mjs URL fichier.jpg largeur [sélecteur]
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const [url, f, l, sel] = process.argv.slice(2), port = 9900 + Math.floor(Math.random() * 90), dort = (m) => new Promise((r) => setTimeout(r, m));
const c = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${f}.profil`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
let t; for (let i = 0; i < 40 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === "page"); } catch { await dort(250); } }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r)); let n = 0; const a = new Map(); ws.onmessage = ({ data }) => { const m = JSON.parse(data); a.get(m.id)?.(m.result); };
const cmd = (method, params = {}) => new Promise((r) => { a.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); }), js = async (e) => (await cmd("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true })).result?.value;
await cmd("Page.enable"); await cmd("Emulation.setDeviceMetricsOverride", { width: +l, height: +l < 600 ? 844 : 900, deviceScaleFactor: 1, mobile: +l < 600 });
await cmd("Page.navigate", { url }); await dort(3200);
await js("(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}scrollTo(0,0)})()"); await dort(500);
const r = await js(`(()=>{const e=${sel ? `document.querySelector(${JSON.stringify(sel)})` : "document.body"},q=e.getBoundingClientRect();return {x:0,y:q.top+scrollY,width:innerWidth,height:Math.min(q.height,9000)}})()`);
writeFileSync(f, Buffer.from((await cmd("Page.captureScreenshot", { format: "jpeg", quality: 78, captureBeyondViewport: true, clip: { ...r, scale: 1 } })).data, "base64")); c.kill();
