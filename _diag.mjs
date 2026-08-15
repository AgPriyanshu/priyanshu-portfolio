import { chromium } from "playwright";
const SP = process.argv[2];
const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
const failedReqs = [];
p.on("pageerror", (e) => errs.push(String(e.stack || e.message || e).slice(0, 500)));
p.on("console", (m) => { if (m.type() === "error") errs.push("CONSOLE: " + m.text().slice(0, 300)); });
p.on("requestfailed", (r) => failedReqs.push(`${r.failure()?.errorText} ${r.url()}`));
p.on("response", (r) => { if (r.status() >= 400) failedReqs.push(`${r.status()} ${r.url()}`); });

await p.goto("https://priyanshu-portfolio.site/#infrastructure", { waitUntil: "networkidle", timeout: 30000 });
await p.waitForTimeout(10000);
await p.screenshot({ path: `${SP}/prod-globe.png` });

console.log("=== PAGE ERRORS ===");
console.log(errs.length ? errs.join("\n---\n") : "none");
console.log("=== FAILED/4xx+5xx REQUESTS ===");
console.log(failedReqs.length ? [...new Set(failedReqs)].join("\n") : "none");
await b.close();
