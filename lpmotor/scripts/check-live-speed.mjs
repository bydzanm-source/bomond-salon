import { chromium, devices } from "@playwright/test";

const url = process.argv[2] ?? "https://bomond.site/";
const profiles = {
  desktop: devices["Desktop Chrome"],
  mobile: devices["Pixel 7"],
};
const platformBundle = /\/web\/build\/pages\/public\.bundle\.(css|js)$/;
const round = (value) => Math.round(value);
const duration = (start, end) => (start >= 0 ? round(end - start) : null);

const browser = await chromium.launch();
try {
  for (const [profile, settings] of Object.entries(profiles)) {
    const context = await browser.newContext(settings);
    try {
      const page = await context.newPage();
      const bundles = [];
      const responses = new Map();
      page.on("request", (request) => {
        const match = new URL(request.url()).pathname.match(platformBundle);
        if (match) bundles.push({ type: match[1], request });
      });
      page.on("response", (response) => {
        if (platformBundle.test(new URL(response.url()).pathname))
          responses.set(response.request(), response.status());
      });
      await page.addInitScript(() => {
        window.bomondLcp = null;
        new PerformanceObserver((list) => {
          window.bomondLcp = list.getEntries().at(-1)?.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
      });
      await page.goto(url, { waitUntil: "commit", timeout: 30_000 });
      await page
        .waitForLoadState("load", { timeout: 30_000 })
        .catch((error) => {
          if (error.name !== "TimeoutError") throw error;
        });
      const appStarted = await page
        .locator('[data-bomond-island="header"][data-react-mounted]')
        .waitFor({ state: "attached", timeout: 12_000 })
        .then(() => true)
        .catch((error) => {
          if (error.name !== "TimeoutError") throw error;
          return false;
        });
      await page
        .waitForFunction(() => window.bomondLcp !== null, null, {
          timeout: 2_000,
        })
        .catch((error) => {
          if (error.name !== "TimeoutError") throw error;
        });

      const pageMs = await page.evaluate(() => {
        const nav = performance.getEntriesByType("navigation")[0];
        const fcp = performance.getEntriesByName("first-contentful-paint")[0];
        return {
          ttfb: Math.round(nav.responseStart),
          fcp: fcp ? Math.round(fcp.startTime) : null,
          lcp: window.bomondLcp === null ? null : Math.round(window.bomondLcp),
          load: nav.loadEventEnd ? Math.round(nav.loadEventEnd) : null,
        };
      });
      const platform = bundles.map(({ type, request }) => {
        const timing = request.timing();
        return {
          type,
          url: request.url(),
          status: responses.get(request) ?? null,
          connectMs: duration(timing.connectStart, timing.connectEnd),
          tlsMs: duration(timing.secureConnectionStart, timing.connectEnd),
          ttfbMs:
            timing.responseStart >= 0 ? round(timing.responseStart) : null,
          totalMs: timing.responseEnd >= 0 ? round(timing.responseEnd) : null,
          failure: request.failure()?.errorText ?? null,
        };
      });
      console.log(JSON.stringify({ profile, pageMs, platform, appStarted }));
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
