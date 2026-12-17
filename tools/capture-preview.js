'use strict';

// Capture the official 800x500 light-theme screenshot from a local preview.
// Start Edge with --headless --remote-debugging-port=9222 first.
const fs = require('node:fs');
const path = require('node:path');

async function main() {
  const pages = await (await fetch('http://127.0.0.1:9222/json')).json();
  const page = pages.find((item) => item.type === 'page' && item.url.includes('localhost:4000'));
  if (!page) throw new Error('Open the local theme preview in Edge first.');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (!message.id) return;
    const job = pending.get(message.id);
    if (!job) return;
    pending.delete(message.id);
    message.error ? job.reject(new Error(message.error.message)) : job.resolve(message.result);
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const requestId = ++id;
    pending.set(requestId, { resolve, reject });
    ws.send(JSON.stringify({ id: requestId, method, params }));
  });
  await send('Emulation.setDeviceMetricsOverride', { width: 800, height: 500, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await send('Runtime.evaluate', { expression: "localStorage.setItem('theme', 'light'); document.documentElement.classList.remove('dark');" });
  await send('Page.navigate', { url: page.url });
  await new Promise((resolve) => setTimeout(resolve, 1200));
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  const output = path.resolve(__dirname, '../docs/screenshots/hexo-theme-lovemiaow.png');
  fs.writeFileSync(output, Buffer.from(result.data, 'base64'));
  ws.close();
  console.log(`Saved ${output}`);
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
