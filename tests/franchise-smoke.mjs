import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { join } from "node:path";

const baseURL = "http://127.0.0.1:4010";
const route = "/franchise";
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
];
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const server = spawn(
  process.execPath,
  [join(process.cwd(), "node_modules", "next", "dist", "bin", "next"), "start", "--hostname", "127.0.0.1", "--port", "4010"],
  { cwd: process.cwd(), stdio: ["ignore", "pipe", "pipe"] },
);

let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`${baseURL}${route}`);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Server did not become ready.\n${serverOutput}`);
}

let browser;
const failures = [];
let desktopMetrics = null;
const ctaMetrics = {};

try {
  await waitForServer();
  browser = await chromium.launch({ executablePath: chrome, headless: true });

  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto(`${baseURL}${route}`, { waitUntil: "networkidle" });
    if (!response?.ok()) failures.push(`${viewport.name}: HTTP ${response?.status() ?? "no response"}`);
    if (await page.locator("h1").count() !== 1) failures.push(`${viewport.name}: expected one H1`);
    if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) {
      failures.push(`${viewport.name}: horizontal overflow`);
    }
    if (consoleErrors.length) failures.push(`${viewport.name}: console errors: ${consoleErrors.join(" | ")}`);
    if (pageErrors.length) failures.push(`${viewport.name}: page errors: ${pageErrors.join(" | ")}`);

    const readability = await page.evaluate(() => {
      const bodySize = Number.parseFloat(getComputedStyle(document.querySelector(".franchise-page")).fontSize);
      const labels = [...document.querySelectorAll(".franchise-enquiry label")];
      const controls = [...document.querySelectorAll(".franchise-enquiry input:not([type='checkbox']), .franchise-enquiry select, .franchise-enquiry textarea")];
      const namedControls = [...document.querySelectorAll(".franchise-enquiry input, .franchise-enquiry select, .franchise-enquiry textarea")];
      return {
        bodySize,
        labelsVisible: labels.every((label) => {
          const style = getComputedStyle(label);
          return style.display !== "none" && style.visibility !== "hidden" && Number.parseFloat(style.fontSize) >= 14;
        }),
        controlsTall: controls.every((control) => control.getBoundingClientRect().height >= 48),
        requiredNames: namedControls.every((control) => control.hasAttribute("name")),
      };
    });
    if (readability.bodySize < 16) failures.push(`${viewport.name}: body copy below 16px`);
    if (!readability.labelsVisible) failures.push(`${viewport.name}: form labels are not clearly visible`);
    if (!readability.controlsTall) failures.push(`${viewport.name}: form controls below 48px`);
    if (!readability.requiredNames) failures.push(`${viewport.name}: unnamed form control`);

    const oldHeadingCount = await page.getByText("Operators, not spectators", { exact: true }).count();
    const newHeadingCount = await page.getByText("Built for committed operators", { exact: true }).count();
    if (oldHeadingCount !== 0) failures.push(`${viewport.name}: old operator heading is still rendered`);
    if (newHeadingCount !== 1) failures.push(`${viewport.name}: expected new operator heading exactly once`);

    const targetedQA = await page.evaluate(() => {
      const parseRgb = (value) => (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
      const luminance = (value) => {
        const channels = parseRgb(value).map((channel) => {
          const normalized = channel / 255;
          return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
      };
      const contrast = (foreground, background) => {
        const light = Math.max(luminance(foreground), luminance(background));
        const dark = Math.min(luminance(foreground), luminance(background));
        return (light + 0.05) / (dark + 0.05);
      };
      const cards = [...document.querySelectorAll(".franchise-formats .format-card")].map((card) => {
        const background = getComputedStyle(card).backgroundColor;
        const eyebrow = getComputedStyle(card.querySelector(".tag")).color;
        const title = getComputedStyle(card.querySelector("h3")).color;
        const body = getComputedStyle(card.querySelector("p")).color;
        return {
          background,
          eyebrow,
          title,
          body,
          titleContrast: contrast(title, background),
          bodyContrast: contrast(body, background),
        };
      });
      const cta = document.querySelector(".franchise-page > .cta");
      const ctaContainer = cta?.querySelector(":scope > .container");
      const ctaParagraph = ctaContainer?.querySelector(":scope > p.lede");
      const headingText = ["Let’s see whether", "the fit is right"].join(" ");
      const supportingCopy = "A strong franchise begins with honest questions, shared standards and a clear understanding of the work ahead.";
      const headings = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")]
        .filter((heading) => heading.textContent.trim() === headingText);
      const heading = headings[0];
      const visibleHeadings = headings.filter((heading) => {
        const style = getComputedStyle(heading);
        const rect = heading.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && Number.parseFloat(style.opacity) > 0 && rect.width > 0 && rect.height > 0;
      });
      const actions = ctaContainer?.querySelector(":scope > .actions");
      const headingRect = heading?.getBoundingClientRect();
      const paragraphRect = ctaParagraph?.getBoundingClientRect();
      const actionsRect = actions?.getBoundingClientRect();
      const overlaps = (first, second) => Boolean(first && second && first.bottom > second.top + 0.5);
      const before = ctaParagraph ? getComputedStyle(ctaParagraph, "::before").content : "";
      const after = ctaParagraph ? getComputedStyle(ctaParagraph, "::after").content : "";
      const headingBefore = heading ? getComputedStyle(heading, "::before").content : "";
      const headingAfter = heading ? getComputedStyle(heading, "::after").content : "";
      return {
        cards,
        ctaHeadingCount: ctaContainer?.querySelectorAll(":scope > h2").length ?? 0,
        ctaParagraphCount: ctaContainer?.querySelectorAll(":scope > p.lede").length ?? 0,
        ctaActionsCount: ctaContainer?.querySelectorAll(":scope > .actions").length ?? 0,
        ctaButtonCount: ctaContainer?.querySelectorAll(":scope > .actions > a.button").length ?? 0,
        headingDomCount: headings.length,
        visibleHeadingCount: visibleHeadings.length,
        headingTextNodeCount: heading
          ? [...heading.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim() === headingText).length
          : 0,
        headingDescendantCount: heading?.querySelectorAll("*").length ?? 0,
        headingBefore,
        headingAfter,
        headingHasDataText: heading?.hasAttribute("data-text") ?? false,
        duplicateSiblingTextCount: heading
          ? [...heading.parentElement.children].filter((element) => element !== heading && element.textContent.includes(headingText)).length
          : 0,
        supportingParagraphCount: ctaContainer
          ? [...ctaContainer.querySelectorAll("p")].filter((paragraph) => paragraph.textContent.trim() === supportingCopy).length
          : 0,
        textOverlap: overlaps(headingRect, paragraphRect) || overlaps(paragraphRect, actionsRect),
        ctaDirectChildren: ctaContainer ? [...ctaContainer.children].map((element) => element.tagName) : [],
        ctaHorizontalElements: ctaContainer?.querySelectorAll("hr, [role='separator']").length ?? 0,
        ctaParagraphPseudoContent: [before, after],
        privacyPlaceholderCount: (document.body.innerText.match(/Privacy information pending/g) ?? []).length,
      };
    });
    if (targetedQA.cards.length !== 2) failures.push(`${viewport.name}: expected two format cards`);
    if (targetedQA.cards.some((card) => card.titleContrast < 4.5 || card.bodyContrast < 4.5)) {
      failures.push(`${viewport.name}: format-card text contrast below 4.5:1`);
    }
    if (targetedQA.ctaHeadingCount !== 1 || targetedQA.ctaParagraphCount !== 1 || targetedQA.ctaActionsCount !== 1) {
      failures.push(`${viewport.name}: final CTA structure is duplicated or incomplete`);
    }
    if (targetedQA.supportingParagraphCount !== 1) failures.push(`${viewport.name}: supporting paragraph count is not one`);
    if (targetedQA.ctaButtonCount !== 2) failures.push(`${viewport.name}: final CTA button count is not two`);
    if (targetedQA.headingDomCount !== 1) failures.push(`${viewport.name}: final CTA heading DOM count is not one`);
    if (targetedQA.visibleHeadingCount !== 1) failures.push(`${viewport.name}: visible final CTA heading count is not one`);
    if (targetedQA.headingTextNodeCount !== 1) failures.push(`${viewport.name}: exact heading text-node count is not one`);
    if (targetedQA.headingDescendantCount !== 0) failures.push(`${viewport.name}: final CTA H2 has descendant elements`);
    if (!["none", "normal"].includes(targetedQA.headingBefore)) failures.push(`${viewport.name}: final CTA H2 ::before renders content`);
    if (!["none", "normal"].includes(targetedQA.headingAfter)) failures.push(`${viewport.name}: final CTA H2 ::after renders content`);
    if (targetedQA.headingHasDataText) failures.push(`${viewport.name}: final CTA H2 has data-text`);
    if (targetedQA.duplicateSiblingTextCount !== 0) failures.push(`${viewport.name}: sibling repeats final CTA heading`);
    if (targetedQA.textOverlap) failures.push(`${viewport.name}: final CTA text overlaps`);
    if (targetedQA.ctaDirectChildren.join(",") !== "H2,P,DIV") failures.push(`${viewport.name}: unexpected final CTA element`);
    if (targetedQA.ctaHorizontalElements !== 0) failures.push(`${viewport.name}: unintended final CTA separator`);
    if (targetedQA.ctaParagraphPseudoContent.some((content) => !["none", "normal", "\"\""].includes(content))) {
      failures.push(`${viewport.name}: unintended final CTA decorative content`);
    }
    if (targetedQA.privacyPlaceholderCount !== 0) failures.push(`${viewport.name}: privacy placeholder rendered`);
    ctaMetrics[viewport.name] = {
      headingDomCount: targetedQA.headingDomCount,
      visibleHeadingCount: targetedQA.visibleHeadingCount,
      headingTextNodeCount: targetedQA.headingTextNodeCount,
      headingDescendantCount: targetedQA.headingDescendantCount,
      headingBefore: targetedQA.headingBefore,
      headingAfter: targetedQA.headingAfter,
      headingHasDataText: targetedQA.headingHasDataText,
      duplicateSiblingTextCount: targetedQA.duplicateSiblingTextCount,
      paragraphDomCount: targetedQA.supportingParagraphCount,
      ctaButtonCount: targetedQA.ctaButtonCount,
      textOverlap: targetedQA.textOverlap,
    };

    if (viewport.name === "desktop") {
      desktopMetrics = await page.evaluate(() => {
        const bodyCopy = document.querySelector(".franchise-opportunity p");
        const input = document.querySelector(".franchise-enquiry input:not([type='checkbox'])");
        const logo = document.querySelector(".brand img");
        const textColumn = document.querySelector(".enquiry-grid > div");
        const formColumn = document.querySelector(".enquiry-grid > form");
        const cardCopy = document.querySelector(".support-grid article p");
        const processCopy = document.querySelector(".step p");
        const formLabel = document.querySelector(".franchise-enquiry .field label");
        const footerText = document.querySelector(".footer-bottom");
        const section = document.querySelector(".franchise-support");
        const textWidth = textColumn.getBoundingClientRect().width;
        const formWidth = formColumn.getBoundingClientRect().width;
        const combinedWidth = textWidth + formWidth;
        return {
          bodyFontSize: Number.parseFloat(getComputedStyle(bodyCopy).fontSize),
          inputFontSize: Number.parseFloat(getComputedStyle(input).fontSize),
          logoWidth: Math.round(logo.getBoundingClientRect().width * 100) / 100,
          textPercent: Math.round((textWidth / combinedWidth) * 1000) / 10,
          formPercent: Math.round((formWidth / combinedWidth) * 1000) / 10,
          cardDescriptionSize: Number.parseFloat(getComputedStyle(cardCopy).fontSize),
          processDescriptionSize: Number.parseFloat(getComputedStyle(processCopy).fontSize),
          formLabelSize: Number.parseFloat(getComputedStyle(formLabel).fontSize),
          footerSize: Number.parseFloat(getComputedStyle(footerText).fontSize),
          sectionPaddingTop: Number.parseFloat(getComputedStyle(section).paddingTop),
        };
      });
      desktopMetrics.formatCards = targetedQA.cards;
      if (desktopMetrics.bodyFontSize < 16) failures.push("desktop: body copy below 16px");
      if (desktopMetrics.inputFontSize < 16) failures.push("desktop: input text below 16px");
      if (desktopMetrics.logoWidth < 210) failures.push("desktop: logo width did not increase by approximately 40%");
      if (desktopMetrics.formPercent <= desktopMetrics.textPercent) failures.push("desktop: form column is not wider than text column");
      if (desktopMetrics.cardDescriptionSize < 14) failures.push("desktop: card description below 14px");
      if (desktopMetrics.processDescriptionSize < 14) failures.push("desktop: process description below 14px");
      if (desktopMetrics.formLabelSize < 14) failures.push("desktop: form label below 14px");
      if (desktopMetrics.footerSize < 13) failures.push("desktop: footer text below 13px");
    }

    const links = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("href")).filter(Boolean),
    );
    for (const href of new Set(links)) {
      const url = new URL(href, `${baseURL}${route}`);
      if (url.hash && url.pathname === route) {
        if (!(await page.locator(url.hash).count())) failures.push(`${viewport.name}: missing anchor ${href}`);
      } else {
        const linkResponse = await fetch(`${baseURL}${url.pathname}`);
        if (!linkResponse.ok) failures.push(`${viewport.name}: internal link ${href} returned ${linkResponse.status}`);
      }
    }

    await context.close();
  }

  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`PASS: /franchise at 390px and 1440px; ${JSON.stringify({ ctaMetrics, desktopMetrics })}`);
  }
} finally {
  if (browser) await browser.close();
  server.kill();
}
