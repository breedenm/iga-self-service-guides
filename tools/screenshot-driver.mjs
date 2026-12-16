// Minimal CDP driver: open a URL, run steps (click via JS / wait / screenshot).
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const [, , url, outPrefix, ...steps] = process.argv;
const dir = mkdtempSync(join(tmpdir(), 'edge-cdp-'));
const edge = spawn('/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ['--headless=new', '--disable-gpu', '--remote-debugging-port=9333', `--user-data-dir=${dir}`, '--window-size=1500,1000', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map(); const errors = [];
for (let i = 0; i < 50; i++) {
  try { const list = await (await fetch('http://127.0.0.1:9333/json')).json(); const page = list.find((t) => t.type === 'page'); if (page) { ws = new WebSocket(page.webSocketDebuggerUrl); break; } } catch {}
  await sleep(200);
}
await new Promise((r) => ws.addEventListener('open', r));
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' ')); });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: Number(process.env.W ?? 1500), height: Number(process.env.H ?? 1000), deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url }); await sleep(2500);
let n = 0;
for (const step of steps) {
  const [kind, arg] = [step.slice(0, step.indexOf(':')), step.slice(step.indexOf(':') + 1)];
  if (kind === 'js') { const r = await send('Runtime.evaluate', { expression: arg, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) errors.push('step: ' + arg); }
  if (kind === 'wait') await sleep(Number(arg));
  if (kind === 'shot') { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${outPrefix}-${arg || ++n}.png`, Buffer.from(r.result.data, 'base64')); }
}
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors');
ws.close(); edge.kill();
