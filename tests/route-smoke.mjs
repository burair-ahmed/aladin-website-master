import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { join } from "node:path";

const baseURL = "http://127.0.0.1:4010";
const routes = ["/", "/our-story", "/aladin-foods", "/menu", "/franchise", "/contact", "/media"];
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "laptop", width: 1024, height: 768 },
  { name: "desktop", width: 1440, height: 900 },
];
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const featuredId = "younus-khan-special-guest-visit";

const server = spawn(process.execPath, [join(process.cwd(), "node_modules", "next", "dist", "bin", "next"), "start", "--hostname", "127.0.0.1", "--port", "4010"], {
  cwd: process.cwd(),
  stdio: ["ignore", "pipe", "pipe"],
});

let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseURL);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Server did not become ready.\n${serverOutput}`);
}

function collectErrors(page) {
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

let browser;
const failures = [];

try {
  await waitForServer();
  browser = await chromium.launch({ executablePath: chrome, headless: true });

  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport });
    for (const route of routes) {
      const page = await context.newPage();
      const { consoleErrors, pageErrors } = collectErrors(page);
      const response = await page.goto(`${baseURL}${route}`, { waitUntil: "networkidle" });

      if (!response?.ok()) failures.push(`${viewport.name} ${route}: HTTP ${response?.status() ?? "no response"}`);
      if (await page.locator("h1").count() !== 1) failures.push(`${viewport.name} ${route}: expected one H1`);
      if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) failures.push(`${viewport.name} ${route}: horizontal overflow`);
      if (consoleErrors.length) failures.push(`${viewport.name} ${route}: console errors: ${consoleErrors.join(" | ")}`);
      if (pageErrors.length) failures.push(`${viewport.name} ${route}: page errors: ${pageErrors.join(" | ")}`);
      if (await page.locator('header a[href="/media"]').count() === 0) failures.push(`${viewport.name} ${route}: Media navigation link missing`);
      if (await page.locator('footer a[href="/media"]').count() === 0) failures.push(`${viewport.name} ${route}: Media footer link missing`);

      if (route === "/") {
        const section = page.locator("[data-home-media-section]");
        if (await section.count() !== 1) failures.push(`${viewport.name} /: Homepage Media section missing`);
        if (await section.getByText("ALADIN’S LIVE", { exact: true }).count() !== 1) failures.push(`${viewport.name} /: Media eyebrow mismatch`);
        if (await section.locator("h2").filter({ hasText: "Seen, shared and remembered." }).count() !== 1) failures.push(`${viewport.name} /: Media heading mismatch`);
        if (await section.getByText("Celebrity visits, guest reactions, franchise moments and the latest from ALADIN’S social channels.", { exact: true }).count() !== 1) failures.push(`${viewport.name} /: Media supporting copy mismatch`);

        const carousel = page.locator("[data-media-carousel]");
        await carousel.scrollIntoViewIfNeeded();
        await carousel.waitFor({ state: "visible" });
        const track = carousel.locator('[aria-label="ALADIN’S media highlights"]');
        const cards = carousel.locator("[data-media-carousel-card]");
        const count = await cards.count();
        if (count !== 9) failures.push(`${viewport.name} /: expected 9 carousel cards, found ${count}`);

        const geometry = await track.evaluate((element) => {
          const cards = element.querySelectorAll("[data-media-carousel-card]");
          const featured = cards[0];
          const standard = cards[1];
          return {
            visibleCards: standard ? element.clientWidth / standard.getBoundingClientRect().width : 0,
            featuredScale: featured && standard ? featured.getBoundingClientRect().width / standard.getBoundingClientRect().width : 0,
            scrollable: element.scrollWidth > element.clientWidth,
          };
        });
        if (!geometry.scrollable) failures.push(`${viewport.name} /: carousel is not horizontally scrollable`);
        if (viewport.width === 390 && (geometry.visibleCards < 1.15 || geometry.visibleCards > 1.25)) failures.push(`${viewport.name} /: expected 1.15–1.25 visible cards, found ${geometry.visibleCards.toFixed(2)}`);
        if (viewport.width === 768 && (geometry.visibleCards < 1.8 || geometry.visibleCards > 2.2)) failures.push(`${viewport.name} /: expected 1.8–2.2 visible cards, found ${geometry.visibleCards.toFixed(2)}`);
        if (viewport.width === 1024 && (geometry.visibleCards < 2.5 || geometry.visibleCards > 3)) failures.push(`${viewport.name} /: expected 2.5–3 visible cards, found ${geometry.visibleCards.toFixed(2)}`);
        if (viewport.width === 1440 && (geometry.visibleCards < 3.5 || geometry.visibleCards > 4)) failures.push(`${viewport.name} /: expected 3.5–4 visible cards, found ${geometry.visibleCards.toFixed(2)}`);
        if (viewport.width > 640 && (geometry.featuredScale < 1.08 || geometry.featuredScale > 1.12)) failures.push(`${viewport.name} /: featured card scale ${geometry.featuredScale.toFixed(3)}`);
        if (await cards.locator("p").count() !== 0) failures.push(`${viewport.name} /: long caption rendered inside Homepage card`);
        if (await carousel.getAttribute("data-loop-duration") !== "42000") failures.push(`${viewport.name} /: carousel duration is not 42 seconds`);
        const edgeMasks = await carousel.evaluate((element) => ({
          left: getComputedStyle(element, "::before").backgroundImage,
          right: getComputedStyle(element, "::after").backgroundImage,
          leftWidth: Number.parseFloat(getComputedStyle(element, "::before").width),
          rightWidth: Number.parseFloat(getComputedStyle(element, "::after").width),
        }));
        if (!edgeMasks.left.includes("gradient") || !edgeMasks.right.includes("gradient")) failures.push(`${viewport.name} /: carousel edge masks missing`);
        if (edgeMasks.leftWidth > 40 || edgeMasks.rightWidth > 40) failures.push(`${viewport.name} /: carousel edge masks obscure too much content`);
        const posterFormats = await cards.locator("[data-poster-format]").evaluateAll((frames) => frames.map((frame) => frame.getAttribute("data-poster-format")));
        if (posterFormats.filter((format) => format === "portrait").length !== 3 || posterFormats.filter((format) => format === "landscape").length !== 6) failures.push(`${viewport.name} /: source-aware poster framing mapping mismatch`);

        if (viewport.width >= 1024) {
          const before = await track.evaluate((element) => element.scrollLeft);
          await page.waitForTimeout(900);
          const after = await track.evaluate((element) => element.scrollLeft);
          if (after <= before + 1) failures.push(`${viewport.name} /: desktop auto-movement did not advance`);
          await carousel.hover();
          const hoverBefore = await track.evaluate((element) => element.scrollLeft);
          await page.waitForTimeout(350);
          const hoverAfter = await track.evaluate((element) => element.scrollLeft);
          if (Math.abs(hoverAfter - hoverBefore) > 1) failures.push(`${viewport.name} /: carousel did not pause on hover`);
          const preview = carousel.locator("[data-featured-preview]");
          await preview.waitFor({ state: "attached" });
          if (!await preview.evaluate((video) => video.muted)) failures.push(`${viewport.name} /: featured preview is not muted`);
        }

        if (viewport.width === 390) {
          const swipe = await track.evaluate((element) => {
            const before = element.scrollLeft;
            element.scrollTo({ left: 180, behavior: "auto" });
            return { before, after: element.scrollLeft };
          });
          if (swipe.after <= swipe.before) failures.push("mobile /: native horizontal swipe surface did not scroll");
        }

        const posters = carousel.locator("img");
        await posters.first().scrollIntoViewIfNeeded();
        await posters.first().waitFor({ state: "visible" });
        const posterSources = await posters.evaluateAll((images) => images.map((image) => image.getAttribute("src") ?? ""));
        if (posterSources.length < 9 || posterSources.some((src) => !src.includes("%2Fassets%2Fmedia%2Fposters%2F"))) failures.push(`${viewport.name} /: carousel poster sources are not local optimized assets`);
        const focalPositions = await cards.locator("img").evaluateAll((images) => images.map((image) => getComputedStyle(image).objectPosition));
        if (focalPositions.length !== 9 || focalPositions.some((position) => !position.includes("%"))) failures.push(`${viewport.name} /: focal-position mapping missing`);
      }

      if (route === "/media") {
        if (await page.locator("[data-media-page]").count() !== 1) failures.push(`${viewport.name} /media: archive DOM missing`);
        const featuredLayout = page.locator('[class*="featuredLayout"]');
        const featuredGeometry = await featuredLayout.evaluate((element) => {
          const children = [...element.children].map((child) => child.getBoundingClientRect().width);
          return { layout: element.getBoundingClientRect().width, intro: children[0] ?? 0, stage: children[1] ?? 0 };
        });
        if (viewport.width >= 1024) {
          const introShare = featuredGeometry.intro / (featuredGeometry.intro + featuredGeometry.stage);
          if (introShare < .37 || introShare > .43) failures.push(`${viewport.name} /media: featured intro share ${introShare.toFixed(3)}`);
        } else if (featuredGeometry.stage < featuredGeometry.layout - 2) {
          failures.push(`${viewport.name} /media: featured stage is not full width when stacked`);
        }
        if (await page.locator("[data-media-card]").count() !== 7) failures.push(`${viewport.name} /media: expected featured plus six initial archive cards`);
        const loadMore = page.getByRole("button", { name: "Load more moments" });
        const loadMoreGeometry = await loadMore.evaluate((button) => {
          const buttonBox = button.getBoundingClientRect();
          const galleryBox = button.closest("[data-media-gallery]")?.getBoundingClientRect();
          return { width: buttonBox.width, offset: galleryBox ? Math.abs((buttonBox.left + buttonBox.width / 2) - (galleryBox.left + galleryBox.width / 2)) : 999 };
        });
        if (loadMoreGeometry.width > 260 || loadMoreGeometry.offset > 2) failures.push(`${viewport.name} /media: Load More is not a centred compact CTA`);
        await loadMore.click();
        if (await page.locator("[data-media-card]").count() !== 9) failures.push(`${viewport.name} /media: load more did not reveal all 9 items`);
        const archivePosterFormats = await page.locator("[data-media-gallery] [data-poster-format]").evaluateAll((frames) => frames.map((frame) => frame.getAttribute("data-poster-format")));
        if (archivePosterFormats.filter((format) => format === "portrait").length !== 2 || archivePosterFormats.filter((format) => format === "landscape").length !== 6) failures.push(`${viewport.name} /media: archive poster framing mapping mismatch`);
        const archiveHierarchy = await page.locator("[data-media-gallery] [data-media-card]").first().evaluate((card) => {
          const title = card.querySelector("h3");
          const action = [...card.querySelectorAll("a")].find((link) => link.textContent?.trim() === "View moment");
          const description = [...card.querySelectorAll("p")].find((paragraph) => !paragraph.className.includes("figureName"));
          return Boolean(title && action && description && (title.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING) && (action.compareDocumentPosition(description) & Node.DOCUMENT_POSITION_FOLLOWING));
        });
        if (!archiveHierarchy) failures.push(`${viewport.name} /media: poster/title/action hierarchy order mismatch`);
        if (await page.getByText(/approved moments will appear here/i).count()) failures.push(`${viewport.name} /media: empty-state copy rendered`);
        if (await page.getByRole("button", { name: /Shoutouts & Endorsements/ }).count()) failures.push(`${viewport.name} /media: zero-count Shoutouts filter rendered`);
        if (await page.getByRole("button", { name: /Franchise Moments/ }).count()) failures.push(`${viewport.name} /media: zero-count Franchise filter rendered`);
        if (await page.getByRole("button", { name: /Celebrity Visits \(2\)/ }).count() !== 1) failures.push(`${viewport.name} /media: Celebrity Visits count missing`);
        await page.getByRole("button", { name: /Celebrity Visits \(2\)/ }).click();
        await page.getByLabel("Year").selectOption("2026");
        if (await page.getByText("No moments match these filters.", { exact: true }).count() !== 1) failures.push(`${viewport.name} /media: consumer zero-result copy missing`);
        const clear = page.getByRole("button", { name: "Clear Filters" });
        if (await clear.count() < 1) failures.push(`${viewport.name} /media: Clear Filters control missing`);
        await clear.first().click();
        if (await page.getByText("No moments match these filters.", { exact: true }).count()) failures.push(`${viewport.name} /media: Clear Filters did not restore results`);

        const gridColumns = await page.locator('[class*="grid"]').first().evaluate((grid) => {
          const cards = [...grid.querySelectorAll("[data-media-card]")];
          if (!cards.length) return 0;
          const firstTop = cards[0].getBoundingClientRect().top;
          return cards.filter((card) => Math.abs(card.getBoundingClientRect().top - firstTop) < 2).length;
        });
        const expectedColumns = viewport.width >= 1024 ? 3 : viewport.width >= 768 ? 2 : 1;
        if (gridColumns !== expectedColumns) failures.push(`${viewport.name} /media: expected ${expectedColumns} grid columns, found ${gridColumns}`);
      }

      await page.close();
    }

    const detailPage = await context.newPage();
    const detailResponse = await detailPage.goto(`${baseURL}/media/${featuredId}`, { waitUntil: "networkidle" });
    if (!detailResponse?.ok()) failures.push(`${viewport.name} approved media detail: HTTP ${detailResponse?.status()}`);
    if (await detailPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) failures.push(`${viewport.name} approved media detail: horizontal overflow`);
    await detailPage.close();
    await context.close();
  }

  const interactionContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const interactionPage = await interactionContext.newPage();
  const interactionErrors = collectErrors(interactionPage);
  await interactionPage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  const carousel = interactionPage.locator("[data-media-carousel]");
  await carousel.scrollIntoViewIfNeeded();
  await carousel.hover();
  await interactionPage.waitForTimeout(250);

  const localTrigger = carousel.locator('[data-media-source="Local Media"]').first().getByRole("button", { name: /^Watch/ });
  await localTrigger.click();
  const localDialog = interactionPage.locator('[role="dialog"]');
  await localDialog.waitFor({ state: "visible" });
  if (await interactionPage.locator('[role="dialog"] video').count() !== 1) failures.push("playback: approved local video did not open in the modal");
  if (await interactionPage.locator('[role="dialog"] button').count() !== 1) failures.push("playback: modal close control missing");
  if (await interactionPage.evaluate(() => document.body.style.overflow) !== "hidden") failures.push("playback: background scrolling was not locked");
  if (!await localDialog.locator("button").evaluate((button) => button === document.activeElement)) failures.push("playback: close button did not receive initial focus");
  await interactionPage.keyboard.press("Shift+Tab");
  if (!await localDialog.locator('a[target="_blank"]').evaluate((link) => link === document.activeElement)) failures.push("playback: focus trap did not wrap backward");
  if (await carousel.getAttribute("data-autoplay-paused") !== "true") failures.push("playback: carousel did not pause while local video was open");
  if (await interactionPage.locator('[role="dialog"] video, [role="dialog"] iframe').count() !== 1) failures.push("playback: more than one active player rendered");
  await interactionPage.keyboard.press("Escape");
  await localDialog.waitFor({ state: "detached" });
  if (await interactionPage.locator('[role="dialog"] video, [role="dialog"] iframe').count() !== 0) failures.push("playback: local player was not unloaded on close");
  await interactionPage.waitForTimeout(50);
  if (!await localTrigger.evaluate((button) => button === document.activeElement)) failures.push("playback: focus was not restored to the Watch control");

  await carousel.locator('[data-media-source="YouTube"]').first().getByRole("button", { name: /^Watch/ }).click();
  const youtubeDialog = interactionPage.locator('[role="dialog"]');
  await youtubeDialog.waitFor({ state: "visible" });
  const youtubeFrame = interactionPage.locator('[role="dialog"] iframe');
  if (await youtubeFrame.count() !== 1 || !((await youtubeFrame.getAttribute("src")) ?? "").startsWith("https://www.youtube-nocookie.com/embed/")) failures.push("playback: privacy-enhanced YouTube player did not open");
  if (await interactionPage.locator('[role="dialog"] video, [role="dialog"] iframe').count() !== 1) failures.push("playback: single-active-player rule failed for YouTube");
  await youtubeDialog.locator("button").click({ force: true });
  await youtubeDialog.waitFor({ state: "detached" });
  if (interactionErrors.consoleErrors.length) failures.push(`interaction console errors: ${interactionErrors.consoleErrors.join(" | ")}`);
  if (interactionErrors.pageErrors.length) failures.push(`interaction page errors: ${interactionErrors.pageErrors.join(" | ")}`);
  await interactionContext.close();

  const reducedContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const reducedPage = await reducedContext.newPage();
  await reducedPage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  const reducedCarousel = reducedPage.locator("[data-media-carousel]");
  const reducedTrack = reducedCarousel.locator('[aria-label="ALADIN’S media highlights"]');
  const reducedBefore = await reducedTrack.evaluate((element) => element.scrollLeft);
  await reducedPage.waitForTimeout(900);
  const reducedAfter = await reducedTrack.evaluate((element) => element.scrollLeft);
  if (Math.abs(reducedAfter - reducedBefore) > 1 || await reducedCarousel.getAttribute("data-autoplay-paused") !== "true") failures.push("reduced motion: Homepage carousel auto-scroll remained active");
  if (await reducedCarousel.locator("[data-featured-preview]").count()) failures.push("reduced motion: featured muted preview rendered");
  await reducedContext.close();

  const saveDataContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await saveDataContext.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, "connection", {
      configurable: true,
      get: () => ({ saveData: true, effectiveType: "4g", addEventListener() {}, removeEventListener() {} }),
    });
  });
  const saveDataPage = await saveDataContext.newPage();
  await saveDataPage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  const saveDataCarousel = saveDataPage.locator("[data-media-carousel]");
  await saveDataCarousel.scrollIntoViewIfNeeded();
  await saveDataPage.waitForTimeout(500);
  if (await saveDataCarousel.locator("[data-featured-preview]").count()) failures.push("data saving: featured muted preview rendered");
  await saveDataContext.close();

  const hiddenCanteen = await fetch(`${baseURL}/canteen`);
  if (hiddenCanteen.status !== 404) failures.push(`/canteen: expected preserved hidden HTTP 404, found ${hiddenCanteen.status}`);
  const unapproved = await fetch(`${baseURL}/media/unapproved-item`);
  if (unapproved.status !== 404) failures.push(`/media/unapproved-item: expected HTTP 404, found ${unapproved.status}`);
  for (const id of [
    "younus-khan-special-guest-visit",
    "naya-dastarkhwan-moment-two",
    "naya-dastarkhwan-moment-one",
    "kubra-khan-special-guest-visit",
    "tanveer-ahmed-hum-tv-awards",
    "darren-sammy-special-guest-visit",
    "imran-khan-guest-feedback",
    "fakhar-zaman-guest-feedback",
    "yasir-hameed-guest-feedback",
  ]) {
    const approvedDetail = await fetch(`${baseURL}/media/${id}`);
    if (approvedDetail.status !== 200) failures.push(`/media/${id}: expected HTTP 200, found ${approvedDetail.status}`);
  }
  const homepageSource = await (await fetch(`${baseURL}/`)).text();
  const mediaSource = await (await fetch(`${baseURL}/media`)).text();
  if (/Approved moments will appear here\./i.test(`${homepageSource}${mediaSource}`)) failures.push("public DOM: obsolete approval-workflow empty copy rendered");
  const missing = await fetch(`${baseURL}/definitely-not-an-aladin-route`);
  if (missing.status !== 404) failures.push(`custom 404: expected HTTP 404, found ${missing.status}`);

  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${routes.length} public routes at ${viewports.map(({ width }) => `${width}px`).join(", ")}; 9-item Media carousel/archive, auto-scroll, hover pause, mobile swipe, lazy local/YouTube playback, single-player cleanup, reduced motion, navigation, 404s, console and overflow verified.`);
  }
} finally {
  if (browser) await browser.close();
  server.kill();
}
