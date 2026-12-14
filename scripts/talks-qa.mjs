import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";

const base = process.env.TALKS_URL ?? "http://127.0.0.1:3456";
const out = "/tmp/talks-qa";
await mkdir(out, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const problems = [];

async function shoot(page, name) {
  await page.screenshot({ path: `${out}/${name}.png` });
}

function watch(page, label) {
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(`${label} console: ${message.text()}`);
  });
  page.on("pageerror", (error) => problems.push(`${label} pageerror: ${error.message}`));
}

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
watch(desktop, "essay");
await desktop.goto(`${base}/talks/on-the-shoulders-of-giants`, { waitUntil: "domcontentloaded" });
await shoot(desktop, "01-hero");
const overflow = await desktop.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
if (overflow > 2) problems.push(`essay horizontal overflow ${overflow}px`);

await desktop.locator("#calculus h2").scrollIntoViewIfNeeded();
await desktop.getByRole("heading", { name: "A moving planet" }).waitFor({ timeout: 15000 });
await desktop.waitForTimeout(500);
await shoot(desktop, "02-orbit");
await desktop.locator("#least-squares h2").scrollIntoViewIfNeeded();
await desktop.getByRole("heading", { name: "Finding a line" }).waitFor({ timeout: 15000 });
await desktop.locator("text=Finding a line").scrollIntoViewIfNeeded();
await desktop.waitForTimeout(400);
await shoot(desktop, "02b-least-squares");
const before = await desktop.locator(".talk-readout").filter({ hasText: "Mean squared error" }).first().innerText();
await desktop.locator("label").filter({ hasText: "Slope" }).locator("input").fill("1.2");
await desktop.waitForTimeout(200);
const after = await desktop.locator(".talk-readout").filter({ hasText: "Mean squared error" }).first().innerText();
if (before === after) problems.push("least squares slider did not change the readout");

const talk = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
watch(talk, "present");
await talk.goto(`${base}/talks/on-the-shoulders-of-giants/present`, { waitUntil: "domcontentloaded" });
await talk.getByRole("heading", { name: "On the shoulders of giants" }).waitFor();
await talk.getByRole("heading", { name: "On the shoulders of giants" }).click();
await shoot(talk, "03-slide-1");
await talk.keyboard.press("ArrowRight");
await talk.keyboard.press("ArrowRight");
await talk.waitForTimeout(500);
const title = await talk.locator("#slide-title").innerText();
if (!/universe that changes/i.test(title)) problems.push(`arrow did not advance, title is ${title}`);
await shoot(talk, "04-slide-2");
await talk.locator("input[type=range]").first().waitFor({ timeout: 10000 });
await talk.locator("input[type=range]").first().focus();
const stuck = await talk.locator("#slide-title").innerText();
await talk.keyboard.press("ArrowRight");
await talk.waitForTimeout(200);
const still = await talk.locator("#slide-title").innerText();
if (stuck !== still) problems.push("arrow advanced while a slider was focused");

const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
watch(phone, "phone");
await phone.goto(`${base}/talks/on-the-shoulders-of-giants`, { waitUntil: "domcontentloaded" });
const phoneOverflow = await phone.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
if (phoneOverflow > 2) problems.push(`phone essay overflow ${phoneOverflow}px`);
await shoot(phone, "05-phone-hero");
await phone.goto(`${base}/talks`, { waitUntil: "domcontentloaded" });
await shoot(phone, "06-phone-index");
await phone.goto(`${base}/talks/on-the-shoulders-of-giants/present`, { waitUntil: "domcontentloaded" });
await shoot(phone, "07-phone-present");

await browser.close();
console.log(problems.length ? problems.join("\n") : "no problems");
