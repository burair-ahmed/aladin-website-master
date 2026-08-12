import { chromium } from "playwright-core";

const url = process.argv[2];
if (!url) throw new Error("Pass the public preview URL.");

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});

try {
  const context = await browser.newContext();
  const page = await context.newPage();
  const response = await page.goto(url, { waitUntil: "networkidle" });
  const controls = await page.locator(
    'vercel-live-feedback, #vercel-toolbar, [data-testid*="vercel-toolbar"], iframe[src*="_vercel"], iframe[title*="Vercel"], button[aria-label*="feedback" i], button[aria-label*="comment" i]',
  ).count();
  const scriptSources = await page.locator('script[src*="_vercel"], script[src*="vercel.live"]').evaluateAll(
    (scripts) => scripts.map((script) => script.getAttribute("src")),
  );
  console.log(JSON.stringify({
    status: response?.status() ?? null,
    finalUrl: page.url(),
    controls,
    scriptSources,
    cleanContext: true,
  }));
  if (response?.status() !== 200 || controls > 0) process.exitCode = 1;
} finally {
  await browser.close();
}
