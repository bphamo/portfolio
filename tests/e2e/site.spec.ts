import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";

const PAGES = ["/", "/work/medis-platform", "/work/code-fests", "/simple", "/missing"];
const PAGE_COLOUR = { light: "rgb(246, 243, 234)", dark: "rgb(23, 22, 43)" } as const;

const pageColour = (page: Page) =>
  page.locator("html").evaluate((html) => getComputedStyle(html).backgroundColor);

const scrollToEnd = (page: Page) =>
  page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));

for (const path of PAGES) {
  for (const scheme of ["light", "dark"] as const) {
    test(`${path} in ${scheme} has no accessibility violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme: scheme });
      await page.goto(path);
      expect(await pageColour(page)).toBe(PAGE_COLOUR[scheme]);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        // The strictest contrast level, 7 to 1, which is off unless asked for.
        .options({ rules: { "color-contrast-enhanced": { enabled: true } } })
        .analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`)).toEqual([]);
    });
  }

  test(`${path} never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    for (const width of [320, 375, 768, 1024, 1216, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("the colours follow the device while the page is open", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  expect(await pageColour(page)).toBe(PAGE_COLOUR.light);
  await page.emulateMedia({ colorScheme: "dark" });
  expect(await pageColour(page)).toBe(PAGE_COLOUR.dark);
});

test("the first screen has the title, the employer, the stack and a way to get in touch", async ({ page }) => {
  await page.goto("/");
  const intro = page.locator("#top");
  for (const part of [
    page.getByRole("heading", { level: 1, name: "Brian Pham" }),
    intro.getByText("Solutions architect for cloud and AI engineering"),
    intro.getByText("Client: ICBC"),
    intro.getByText("Works with"),
    intro.getByRole("link", { name: "Email me" }),
    intro.getByRole("link", { name: "Résumé" }),
    intro.getByRole("link", { name: "Ask me how I got hired" }),
  ]) {
    await expect(part).toBeInViewport({ ratio: 1 });
  }
});

test("the badge never covers the text", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/work/agentic-development-platform"]) {
    await page.goto(path);
    for (const width of [320, 390, 700, 768, 900, 1215, 1216, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const covered = await page.evaluate(() => {
        const badge = document.querySelector(".badge")!.getBoundingClientRect();
        if (!badge.width) return [];
        const lines: string[] = [];
        for (const element of document.querySelectorAll("main :is(h1, h2, h3, p, a, dt, dd, li)")) {
          if (element.closest(".badge")) continue;
          const range = document.createRange();
          range.selectNodeContents(element);
          for (const line of range.getClientRects()) {
            const apart =
              line.right <= badge.left || line.left >= badge.right || line.bottom <= badge.top || line.top >= badge.bottom;
            if (!apart && line.width) lines.push(element.textContent!.slice(0, 40));
          }
        }
        return lines;
      });
      expect(covered, `${path} at ${width}px`).toEqual([]);
    }
  }
});

test("every page has its own title and a share image", async ({ page }) => {
  const titles = new Set<string>();
  for (const path of ["/", "/work/medis-platform", "/simple"]) {
    await page.goto(path);
    titles.add(await page.title());
    const image = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    const response = await page.request.get(new URL(image!).pathname);
    expect(response.headers()["content-type"], path).toBe("image/png");
  }
  expect(titles.size).toBe(3);
});

test("pages load without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  for (const path of ["/", "/work/medis-platform", "/simple"]) {
    await page.goto(path, { waitUntil: "networkidle" });
  }
  expect(errors).toEqual([]);
});

test("content is readable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: "dark" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "MEDIS Platform" })).toBeVisible();
  expect(await pageColour(page)).toBe(PAGE_COLOUR.dark);
  // Nothing that needs scripts to work is offered.
  await expect(page.getByRole("button")).toHaveCount(0);
  await context.close();
});

test("a project opens from the home page, leads to the next one, and back", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "MEDIS Platform" }).click();
  await expect(page).toHaveURL("/work/medis-platform");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("MEDIS Platform");
  await page.getByRole("link", { name: "All work", exact: true }).click();
  await expect(page).toHaveURL("/#work");
  await page.goBack();
  const more = page.getByRole("navigation", { name: "More projects" });
  await more.getByRole("link", { name: "AMS Operational Support" }).click();
  await expect(page).toHaveURL("/work/ams-operational-support");
  await more.getByRole("link", { name: "Back to all work" }).click();
  await expect(page).toHaveURL("/#work");
  await expect(page.getByRole("heading", { name: "Work", exact: true })).toBeInViewport();
});

test("the home page leads to every project and the full list of skills", async ({ page }) => {
  await page.goto("/");
  const projects = page.getByRole("link", { name: /^All \d+ projects$/ });
  const count = Number((await projects.innerText()).match(/\d+/));
  await projects.click();
  await expect(page).toHaveURL("/simple#projects");
  await expect(page.getByRole("heading", { level: 4 })).toHaveCount(count);

  await page.goto("/");
  await page.getByRole("link", { name: "Full list" }).click();
  await expect(page).toHaveURL("/simple#skills");
  await expect(page.getByRole("heading", { name: "Skills" })).toBeInViewport();
});

test("every visitor has a direct way to get in touch", async ({ page }) => {
  await page.goto("/");
  const contact = page.getByRole("region", { name: "Contact" });
  await expect(contact.getByRole("link", { name: /@/ })).toHaveAttribute("href", /^mailto:.+subject=Some%20work/);
  await expect(contact.getByRole("link", { name: "résumé (PDF)" })).toHaveAttribute("href", /format=pdf$/);
  await expect(contact.getByRole("link", { name: "co-op project" })).toHaveAttribute("href", "/work/workbc-extranet");
  await expect(contact.getByRole("link", { name: "Send that question" })).toHaveAttribute("href", /^mailto:.+subject=Question/);
  await expect(contact.getByRole("link", { name: "Find me on LinkedIn" })).toHaveAttribute("href", /linkedin\.com/);

  await page.goto("/work/medis-platform");
  await expect(page.getByRole("link", { name: "Email me about this" })).toHaveAttribute(
    "href",
    /subject=About%20MEDIS%20Platform/,
  );
});

test("a project shows its result and the work before any scrolling", async ({ page, isMobile }) => {
  test.skip(isMobile, "the laptop view is the one that hid them");
  for (const [slug, result] of [
    ["icbc-modernization", "20"],
    ["medis-platform", "2 h"],
  ]) {
    await page.goto(`/work/${slug}`);
    await expect(page.getByText(result, { exact: true })).toBeInViewport({ ratio: 1 });
    await expect(page.locator("article li").first()).toBeInViewport({ ratio: 1 });
  }
  await expect(page.getByRole("banner").getByRole("link", { name: "Résumé" })).toBeVisible();
});

test("the badge swings when dragged and settles again", async ({ page, isMobile }) => {
  test.skip(isMobile, "the drag needs a mouse here");
  await page.goto("/");
  const portrait = page.getByRole("img", { name: "Brian Pham" });
  await expect(portrait).toBeVisible();
  const angle = () =>
    page.locator(".badge").evaluate((badge) => Number.parseFloat(getComputedStyle(badge).rotate));
  const resting = await angle();

  // Let the entrance finish, so the pointer lands on the badge.
  await page.locator(".badge").evaluate((badge) => Promise.all(badge.getAnimations().map((a) => a.finished)));
  const box = (await portrait.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x - 120, box.y + box.height / 2, { steps: 8 });
  await expect.poll(angle).toBeGreaterThan(resting + 10);

  await page.mouse.move(box.x + box.width + 200, box.y + box.height / 2, { steps: 8 });
  await expect.poll(angle).toBeLessThan(resting - 10);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, "while it hangs over the edge").toBeLessThanOrEqual(0);

  await page.mouse.up();
  await expect.poll(angle, { timeout: 10_000 }).toBeCloseTo(resting, 0);
});

test("the page prints in black, without the parts only a screen needs", async ({ page }) => {
  await page.goto("/");
  await page.emulateMedia({ media: "print", colorScheme: "dark" });
  const ink = (locator: Locator) => locator.evaluate((element) => getComputedStyle(element).color);
  expect(await ink(page.getByText("~60%"))).toBe("rgb(0, 0, 0)");
  expect(await ink(page.locator("#top .btn"))).toBe("rgb(0, 0, 0)");
  await expect(page.locator(".badge")).toBeHidden();
  await expect(page.getByRole("contentinfo")).toBeHidden();
  await page.goto("/simple");
  await expect(page.getByRole("banner")).toBeHidden();
});

test("analytics loads only after consent, and the choice can be reopened", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/_vercel/insights")) requests.push(request.url());
  });
  await page.route("**/_vercel/insights/**", (route) => route.fulfill({ body: "" }));

  await page.goto("/", { waitUntil: "networkidle" });
  const banner = page.getByRole("region", { name: "Analytics choice" });
  await expect(banner).toBeHidden();
  await scrollToEnd(page);
  await banner.getByRole("button", { name: "No thanks" }).click();
  await expect(banner).toBeHidden();
  expect(requests).toEqual([]);

  await page.getByRole("button", { name: "Analytics choice" }).click();
  await banner.getByRole("button", { name: "Allow" }).click();
  await expect(banner).toBeHidden();
  await expect.poll(() => requests.length).toBeGreaterThan(0);
});

test("the analytics question waits until the intro has gone", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/work/medis-platform", "/simple"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(page.getByRole("region", { name: "Analytics choice" }), path).toBeHidden();
  }
  // On a screen tall enough to show it all, there is no scrolling to wait for.
  await page.setViewportSize({ width: 1440, height: 4000 });
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Analytics choice" })).toBeVisible();
});

test("the analytics question never covers a way to get in touch", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  const banner = page.getByRole("region", { name: "Analytics choice" });
  await expect(banner).toBeHidden();

  await scrollToEnd(page);
  await expect(banner).toBeVisible();
  await scrollToEnd(page);
  const question = await banner.boundingBox();
  for (const link of await page.getByRole("contentinfo").getByRole("link").all()) {
    const box = await link.boundingBox();
    expect(box!.y + box!.height, await link.innerText()).toBeLessThanOrEqual(question!.y);
  }
});

test("on a short phone the analytics question stays out of the way", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of ["/simple", "/work/medis-platform"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await page.evaluate(() => window.scrollBy({ top: 1000, behavior: "instant" }));
    await expect(page.getByRole("region", { name: "Analytics choice" })).not.toBeInViewport();
  }
});

test("coming back to the home page hides the analytics question again", async ({ page }) => {
  await page.goto("/simple", { waitUntil: "networkidle" });
  await scrollToEnd(page);
  const banner = page.getByRole("region", { name: "Analytics choice" });
  await expect(banner).toBeVisible();
  await page.getByRole("banner").getByRole("link", { name: "Brian Pham" }).click();
  await expect(page).toHaveURL("/");
  await expect(banner).toBeHidden();
});

test("answering the analytics question closes it even when storage is full", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("full", "QuotaExceededError");
    };
  });
  await page.goto("/simple", { waitUntil: "networkidle" });
  await scrollToEnd(page);
  const banner = page.getByRole("region", { name: "Analytics choice" });
  await banner.getByRole("button", { name: "No thanks" }).click();
  await expect(banner).toBeHidden();
});
