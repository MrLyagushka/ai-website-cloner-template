// Проверка интерактива клона happ.promo через CDP (Edge headless, порт 9222).
// Запуск: node scripts/verify-happ-states.mjs (предварительно запустить Edge
// с --remote-debugging-port=9222 и сервером на localhost:3000).
import fs from "node:fs";
import path from "node:path";

const OUT = "docs/design-references/happ-promo/states";
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const version = await (await fetch("http://127.0.0.1:9222/json/version")).json();
const ws = new WebSocket(version.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));

let nextId = 1;
const pending = new Map();
const errors = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
  if (msg.method === "Runtime.exceptionThrown") {
    errors.push(JSON.stringify(msg.params.exceptionDetails));
  }
  if (
    msg.method === "Runtime.consoleAPICalled" &&
    msg.params.type === "error"
  ) {
    errors.push(msg.params.args.map((a) => a.value ?? a.description).join(" "));
  }
};
const send = (method, params = {}, sessionId) =>
  new Promise((resolve) => {
    const id = nextId++;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

const { result: target } = await send("Target.createTarget", { url: "about:blank" });
const { result: att } = await send("Target.attachToTarget", {
  targetId: target.targetId,
  flatten: true,
});
const sid = att.sessionId;
await send("Page.enable", {}, sid);
await send("Runtime.enable", {}, sid);

const evaluate = async (expression) => {
  const r = await send(
    "Runtime.evaluate",
    { expression, returnByValue: true, awaitPromise: true },
    sid,
  );
  if (r.result.exceptionDetails) errors.push(expression + " -> " + JSON.stringify(r.result.exceptionDetails));
  return r.result.result.value;
};
const shot = async (name) => {
  const r = await send("Page.captureScreenshot", { format: "png" }, sid);
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64"));
  console.log("shot:", name);
};
const metrics = (width, height, mobile) =>
  send(
    "Emulation.setDeviceMetricsOverride",
    { width, height, deviceScaleFactor: 1, mobile },
    sid,
  );

await send("Page.navigate", { url: "http://localhost:3000/" }, sid);
await sleep(2500);

// Мобильный вьюпорт 390x844 + меню
await metrics(390, 844, true);
await sleep(800);
console.log("mobile scrollWidth/innerWidth:", await evaluate("[document.documentElement.scrollWidth, innerWidth]"));
await shot("01-mobile-top");
await evaluate("document.querySelector('.burger').click()");
await sleep(500);
console.log("sheet hidden after burger click:", await evaluate("document.getElementById('sheet').hidden"));
await shot("02-mobile-menu");
await evaluate("window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))");
await sleep(300);
console.log("sheet hidden after Escape:", await evaluate("document.getElementById('sheet').hidden"));

// Desktop: FAQ open
await metrics(1440, 900, false);
await sleep(500);
console.log("desktop scrollWidth/innerWidth:", await evaluate("[document.documentElement.scrollWidth, innerWidth]"));
await evaluate("document.querySelector('.faq').scrollIntoView()");
await sleep(400);
await evaluate("document.querySelector('.faq details summary').click()");
await sleep(400);
console.log("first FAQ open:", await evaluate("document.querySelector('.faq details').open"));
await shot("03-faq-open");

// Демо: переход к шагу 5 + пауза
await evaluate("document.getElementById('rdemo').scrollIntoView({ block: 'center' })");
await sleep(400);
await evaluate("document.querySelector('.rd__steps li:nth-child(5) button').click()");
await sleep(1600);
console.log("demo active step index:", await evaluate("[...document.querySelectorAll('.rd__steps button')].findIndex(b => b.classList.contains('is-on'))"));
console.log("demo play label:", await evaluate("document.querySelector('[data-play], .rd__ctl button:nth-child(2)').getAttribute('aria-label')"));
console.log("typed text:", await evaluate("document.querySelector('.sc.is-on .typed').textContent"));
await shot("04-demo-step5");

// FAB при скролле в середину
await evaluate("window.scrollTo(0, document.body.scrollHeight * 0.5)");
await sleep(800);
console.log("fab is-off mid-page:", await evaluate("document.querySelector('.fab').classList.contains('is-off')"));
await shot("05-fab");

// FAB скрыт у подвала
await evaluate("window.scrollTo(0, document.body.scrollHeight)");
await sleep(800);
console.log("fab is-off at footer:", await evaluate("document.querySelector('.fab').classList.contains('is-off')"));

// Пасхалка: тройной клик по логотипу
await evaluate("window.scrollTo(0, 0)");
await sleep(600);
await evaluate("(async () => { const l = document.querySelector('.hdr .logo'); for (let i = 0; i < 3; i++) { l.click(); await new Promise(r => setTimeout(r, 120)); } })()");
await sleep(900);
console.log("kb is-on/is-secret:", await evaluate("[document.querySelector('.kb').classList.contains('is-on'), document.querySelector('.kb').classList.contains('is-secret')]"));
console.log("kb say:", await evaluate("document.querySelector('.kb__say').textContent"));
await shot("06-keybuddy-secret");

// Hover по ключу маскота: поворот -90° не должен обрезаться
const kbCenter = await evaluate(
  "(() => { const b = document.querySelector('.kb__k').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()",
);
await send(
  "Input.dispatchMouseEvent",
  { type: "mouseMoved", x: kbCenter[0], y: kbCenter[1] },
  sid,
);
await sleep(900);
await shot("07-key-hover");

console.log("runtime errors:", errors.length ? errors : "none");
ws.close();
process.exit(0);
