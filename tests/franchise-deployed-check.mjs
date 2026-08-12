import { chromium } from "playwright-core";

const baseURL = process.argv[2];
if (!baseURL) throw new Error("Pass the public preview URL.");

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});

const failures = [];
let desktopMetrics;
const ctaMetrics = {};

try {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));
    const response = await page.goto(`${baseURL}/franchise`, { waitUntil: "networkidle" });
    if (response?.status() !== 200) failures.push(`${viewport.width}px: HTTP ${response?.status() ?? "none"}`);
    if (page.url() !== `${baseURL}/franchise`) failures.push(`${viewport.width}px: unexpected redirect to ${page.url()}`);
    if (await page.getByText("Operators, not spectators", { exact: true }).count()) failures.push(`${viewport.width}px: old heading rendered`);
    if (await page.getByText("Built for committed operators", { exact: true }).count() !== 1) failures.push(`${viewport.width}px: new heading missing`);
    if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) {
      failures.push(`${viewport.width}px: horizontal overflow`);
    }
    if (consoleErrors.length) failures.push(`${viewport.width}px: console errors: ${consoleErrors.join(" | ")}`);
    if (pageErrors.length) failures.push(`${viewport.width}px: page errors: ${pageErrors.join(" | ")}`);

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
        const title = getComputedStyle(card.querySelector("h3")).color;
        const body = getComputedStyle(card.querySelector("p")).color;
        return { titleContrast: contrast(title, background), bodyContrast: contrast(body, background) };
      });
      const ctaContainer = document.querySelector(".franchise-page > .cta > .container");
      const paragraph = ctaContainer?.querySelector(":scope > p.lede");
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
      const paragraphRect = paragraph?.getBoundingClientRect();
      const actionsRect = actions?.getBoundingClientRect();
      const overlaps = (first, second) => Boolean(first && second && first.bottom > second.top + 0.5);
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
          ? [...ctaContainer.querySelectorAll("p")].filter((item) => item.textContent.trim() === supportingCopy).length
          : 0,
        textOverlap: overlaps(headingRect, paragraphRect) || overlaps(paragraphRect, actionsRect),
        ctaDirectChildren: ctaContainer ? [...ctaContainer.children].map((element) => element.tagName) : [],
        ctaHorizontalElements: ctaContainer?.querySelectorAll("hr, [role='separator']").length ?? 0,
        ctaPseudoContent: paragraph
          ? [getComputedStyle(paragraph, "::before").content, getComputedStyle(paragraph, "::after").content]
          : [],
        privacyPlaceholderCount: (document.body.innerText.match(/Privacy information pending/g) ?? []).length,
      };
    });
    if (targetedQA.cards.length !== 2 || targetedQA.cards.some((card) => card.titleContrast < 4.5 || card.bodyContrast < 4.5)) {
      failures.push(`${viewport.width}px: format-card text contrast failed`);
    }
    if (
      targetedQA.ctaHeadingCount !== 1 ||
      targetedQA.ctaParagraphCount !== 1 ||
      targetedQA.ctaActionsCount !== 1 ||
      targetedQA.ctaButtonCount !== 2 ||
      targetedQA.headingDomCount !== 1 ||
      targetedQA.visibleHeadingCount !== 1 ||
      targetedQA.headingTextNodeCount !== 1 ||
      targetedQA.headingDescendantCount !== 0 ||
      !["none", "normal"].includes(targetedQA.headingBefore) ||
      !["none", "normal"].includes(targetedQA.headingAfter) ||
      targetedQA.headingHasDataText ||
      targetedQA.duplicateSiblingTextCount !== 0 ||
      targetedQA.supportingParagraphCount !== 1 ||
      targetedQA.textOverlap ||
      targetedQA.ctaDirectChildren.join(",") !== "H2,P,DIV" ||
      targetedQA.ctaHorizontalElements !== 0 ||
      targetedQA.ctaPseudoContent.some((content) => !["none", "normal", "\"\""].includes(content))
    ) failures.push(`${viewport.width}px: final CTA structure/decorative element failed`);
    ctaMetrics[viewport.width] = {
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
    if (targetedQA.privacyPlaceholderCount !== 0) failures.push(`${viewport.width}px: privacy placeholder rendered`);

    if (viewport.width === 1440) {
      desktopMetrics = await page.evaluate(() => {
        const bodyCopy = document.querySelector(".franchise-opportunity p");
        const input = document.querySelector(".franchise-enquiry input:not([type='checkbox'])");
        const logo = document.querySelector(".brand img");
        const textColumn = document.querySelector(".enquiry-grid > div");
        const formColumn = document.querySelector(".enquiry-grid > form");
        const textWidth = textColumn.getBoundingClientRect().width;
        const formWidth = formColumn.getBoundingClientRect().width;
        const total = textWidth + formWidth;
        return {
          bodyFontSize: Number.parseFloat(getComputedStyle(bodyCopy).fontSize),
          inputFontSize: Number.parseFloat(getComputedStyle(input).fontSize),
          logoWidth: Math.round(logo.getBoundingClientRect().width * 100) / 100,
          textPercent: Math.round((textWidth / total) * 1000) / 10,
          formPercent: Math.round((formWidth / total) * 1000) / 10,
        };
      });
      if (desktopMetrics.bodyFontSize < 16) failures.push("deployed body copy below 16px");
      if (desktopMetrics.inputFontSize < 16) failures.push("deployed input text below 16px");
      if (desktopMetrics.logoWidth < 210) failures.push("deployed logo is not approximately 40% larger");
      if (desktopMetrics.formPercent <= desktopMetrics.textPercent) failures.push("deployed form column is not wider");
      desktopMetrics.formatCards = targetedQA.cards;
    }
    await context.close();
  }

  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(JSON.stringify({
      status: 200,
      oldHeadingCount: 0,
      newHeadingCount: 1,
      noHorizontalOverflow: true,
      formatCardContrast: "pass",
      ctaHeadingCount: 1,
      ctaParagraphCount: 1,
      ctaActionsCount: 1,
      ctaButtonCount: 2,
      supportingParagraphCount: 1,
      privacyPlaceholderCount: 0,
      consoleErrors: 0,
      ctaMetrics,
      ...desktopMetrics,
    }));
  }
} finally {
  await browser.close();
}
