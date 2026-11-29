import { writeFileSync } from "node:fs";

const ver = await (await fetch("http://127.0.0.1:9222/json/version")).json();
const ws = new WebSocket(ver.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));

let id = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  }
};
const send = (method, params = {}, sessionId) =>
  new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params, sessionId }));
  });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const { targetId } = await send("Target.createTarget", { url: "http://localhost:3000/" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
await send("Page.enable", {}, sessionId);
await send("Runtime.enable", {}, sessionId);
await sleep(2000);

const probe = `(() => {
  const logo = document.querySelector(".logo");
  const t = document.querySelector(".logo__t");
  const hdr = document.querySelector(".hdr__in");
  return JSON.stringify({
    scrollW: document.documentElement.scrollWidth,
    innerW: innerWidth,
    logoText: t.textContent,
    logoRight: Math.round(logo.getBoundingClientRect().right),
    hdrScrollW: hdr.scrollWidth,
    hdrClientW: hdr.clientWidth,
    footerNote: document.querySelector(".ftr__note").textContent.slice(0, 30)
  });
})()`;

for (const [width, mobile] of [[390, true], [320, true], [1440, false]]) {
  await send(
    "Emulation.setDeviceMetricsOverride",
    { width, height: 844, deviceScaleFactor: 2, mobile },
    sessionId,
  );
  await sleep(400);
  const { result } = await send(
    "Runtime.evaluate",
    { expression: probe, returnByValue: true },
    sessionId,
  );
  console.log(width, result.value);
  if (width === 390 || width === 1440) {
    const shot = await send(
      "Page.captureScreenshot",
      { format: "png", clip: { x: 0, y: 0, width, height: 76, scale: 2 } },
      sessionId,
    );
    writeFileSync(
      `docs/design-references/happ-promo/states/08-logo-${width}.png`,
      Buffer.from(shot.data, "base64"),
    );
  }
}

await send("Target.closeTarget", { targetId });
ws.close();
process.exit(0);
