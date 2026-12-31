import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";

const PAGES = ["/", "/work/medis-platform", "/simple", "/missing"];
const THEMES = ["canary", "pink", "carbon"];

const setStorage = (page: Page, values: Record<string, string>) =>
  page.addInitScript((entries) => {
    for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, value);
  }, values);

/** The shortcut only works once the page's scripts have run, so retry it. */
const openMenuByKeyboard = (page: Page) =>
  expect(async () => {
    await page.keyboard.press("ControlOrMeta+k");
    await expect(page.getByRole("combobox")).toBeVisible({ timeout: 500 });
  }).toPass();

const scrollToEnd = (page: Page) =>
  page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));

for (const path of PAGES) {
  for (const theme of THEMES) {
    test(`${path} in ${theme} has no accessibility violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await setStorage(page, { theme });
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`)).toEqual([]);
    });
  }

  test(`${path} never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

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

test("copying the address confirms it, or says when it can't", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy address" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  const address = await page.locator("#contact").getByRole("link", { name: /@/ }).innerText();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);

  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await page.reload();
  await page.getByRole("button", { name: "Copy address" }).click();
  await expect(page.getByRole("button", { name: /Couldn't copy/ })).toBeVisible();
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
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("log")).toContainText("solutions architect");
  await expect(page.getByRole("link", { name: /MEDIS Platform/ }).first()).toBeVisible();
  // Nothing that needs scripts to work is offered.
  await expect(page.getByRole("button")).toHaveCount(0);
  await expect(page.getByRole("textbox")).toHaveCount(0);
  await context.close();
});

test("a project opens from the home page and leads to the next one", async ({ page }) => {
  await page.goto("/");
  await page.locator("#work").getByRole("link", { name: /MEDIS Platform/ }).click();
  await expect(page).toHaveURL("/work/medis-platform");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("MEDIS Platform");
  await page.getByRole("navigation", { name: "Next project" }).getByRole("link").click();
  await expect(page).toHaveURL("/work/ams-operational-support");
});

test("every visitor has a direct way to get in touch", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "Email me about the work" })).toHaveAttribute(
    "href",
    /^mailto:.+subject=Some%20work/,
  );
  await expect(contact.getByRole("link", { name: "Email me a question" })).toHaveAttribute(
    "href",
    /^mailto:.+subject=Question/,
  );
  await expect(contact.getByRole("link", { name: "Connect on LinkedIn" })).toHaveAttribute(
    "href",
    /linkedin\.com/,
  );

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

test("the email address stays on one line", async ({ page }) => {
  await page.goto("/");
  const lines = await page.locator(".headline-email").evaluate((link) => {
    const range = document.createRange();
    range.selectNodeContents(link);
    return range.getClientRects().length;
  });
  expect(lines).toBe(1);
});

test("a former coworker can jump to their card", async ({ page, isMobile }) => {
  test.skip(!isMobile, "every card is in view on a laptop");
  await page.goto("/");
  await page.getByRole("link", { name: "We’ve worked together", exact: true }).click();
  await expect(page.getByRole("link", { name: "Connect on LinkedIn" })).toBeInViewport();
});

test("students can jump to their card from the intro and the co-op job", async ({ page }) => {
  for (const name of ["Ask me how", /^Applying for a co-op/]) {
    await page.goto("/");
    await page.getByRole("link", { name }).click();
    await expect(page.getByRole("link", { name: "Email me a question" })).toBeInViewport();
  }
});

test("the contact link works again after scrolling away", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const link = page.getByRole("banner").getByRole("link", { name: "contact" });
  const heading = page.getByRole("heading", { name: "Let’s talk" });
  await link.click();
  await expect(heading).toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(heading).not.toBeInViewport();
  await link.click();
  await expect(heading).toBeInViewport();
  await expect(page.locator("#contact")).toBeFocused();
  await page.goBack();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("Back returns to the home page after following the student link", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Ask me how" }).click();
  await expect(page).toHaveURL("/#students");
  await page.getByRole("link", { name: "Plain version" }).click();
  await expect(page).toHaveURL("/simple");
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Let’s talk" })).toBeVisible();
});

test("the email address fits a small phone without the web font", async ({ page }) => {
  await page.route("**/*.woff2", (route) => route.abort());
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("the menu filters, runs with the keyboard and returns focus", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: /^Menu/ });
  await trigger.click();
  const search = page.getByRole("combobox");
  await expect(search).toBeFocused();

  // From the end of the list, both filtering and reopening go back to the top.
  const selected = page.getByRole("option", { selected: true });
  await search.press("ArrowUp");
  await search.fill("e");
  await expect(selected).toBeInViewport();
  await search.fill("");
  await search.press("ArrowUp");

  await page.keyboard.press("Escape");
  await expect(search).toBeHidden();
  await expect(trigger).toBeFocused();

  await openMenuByKeyboard(page);
  await expect(selected).toBeInViewport();
  await search.fill("wage");
  await expect(page.getByRole("option")).toHaveCount(1);
  await search.press("Enter");
  await expect(page).toHaveURL("/work/workbc-wage-subsidy");
});

test("the open menu has no accessibility violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: /^Menu/ }).click();
  const { violations } = await new AxeBuilder({ page }).include("#command-palette").analyze();
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`)).toEqual([]);
});

test("the menu reaches a section from a project page", async ({ page }) => {
  await page.goto("/work/medis-platform");
  await page.getByRole("button", { name: /^Menu/ }).click();
  await page.getByRole("option", { name: /^contact/ }).click();
  await expect(page).toHaveURL("/#contact");
  await expect(page.getByRole("heading", { name: "Let’s talk" })).toBeInViewport();
  await expect(page.locator("#contact")).toBeFocused();
});

test("the menu moves keyboard focus to the section it opens", async ({ page }) => {
  await page.goto("/");
  await openMenuByKeyboard(page);
  await page.getByRole("combobox").fill("contact contact");
  await page.getByRole("combobox").press("Enter");
  await expect(page.locator("#contact")).toBeFocused();
});

test("the section nav marks where you are", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones use the menu instead");
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Sections" });
  await nav.getByRole("link", { name: "stack" }).click();
  await expect(nav.getByRole("link", { name: "stack" })).toHaveAttribute("aria-current", "true");
  await expect(nav.locator("[aria-current]")).toHaveCount(1);
});

test("the terminal runs commands and recalls them", async ({ page }) => {
  await page.goto("/");
  const input = page.getByRole("textbox", { name: "Terminal command" });
  await input.fill("theme pink");
  await input.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "pink");
  await expect(page.getByRole("log")).toContainText("theme set to pink");
  await input.fill("open work");
  await input.press("ArrowUp");
  await expect(input).toHaveValue("theme pink");
  await input.press("ArrowDown");
  await expect(input).toHaveValue("open work");
});

test("a chosen theme survives a reload", async ({ page }) => {
  await page.goto("/");
  await openMenuByKeyboard(page);
  await page.getByRole("combobox").fill("theme carbon");
  await page.getByRole("combobox").press("Enter");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "carbon");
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

test("a theme swatch changes the theme and marks itself", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones pick a theme from the menu");
  await page.goto("/");
  const swatch = page.getByRole("button", { name: "carbon theme" });
  await swatch.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "carbon");
  await expect(swatch).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).not.toHaveClass(/peeling/);
});

test("a theme peels off, unless motion is reduced", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones pick a theme from the menu");
  await page.addInitScript(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (update) => {
      document.documentElement.dataset.peels = String(Number(document.documentElement.dataset.peels ?? 0) + 1);
      return start(update);
    };
  });
  await page.goto("/");
  const html = page.locator("html");

  // Two choices in a row: the first must not end the second early.
  await page.evaluate(() => {
    document.querySelector<HTMLButtonElement>('[aria-label="pink theme"]')!.click();
    document.querySelector<HTMLButtonElement>('[aria-label="carbon theme"]')!.click();
  });
  await expect(html).toHaveAttribute("data-theme", "carbon");
  await expect(html).not.toHaveClass(/peeling/);
  await expect(html).toHaveAttribute("data-peels", "2");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "canary theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "canary");
  await expect(html).toHaveAttribute("data-peels", "2");
});

test("the page prints in black, without the parts only a screen needs", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "carbon"));
  await page.goto("/");
  await page.emulateMedia({ media: "print" });
  const ink = (locator: Locator) => locator.evaluate((element) => getComputedStyle(element).color);
  expect(await ink(page.locator("#work .text-stamp").first())).toBe("rgb(0, 0, 0)");
  expect(await ink(page.locator("#top .btn-accent"))).toBe("rgb(0, 0, 0)");
  await expect(page.getByRole("banner")).toBeHidden();
  await expect(page.getByText("Skip to content")).toBeHidden();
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
  for (const path of ["/simple", "/#contact"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(page.getByRole("region", { name: "Analytics choice" })).not.toBeInViewport();
  }
});

test("coming back to the home page hides the analytics question again", async ({ page }) => {
  await page.goto("/simple", { waitUntil: "networkidle" });
  const banner = page.getByRole("region", { name: "Analytics choice" });
  await expect(banner).toBeVisible();
  await page.getByRole("link", { name: "Back to the full site" }).click();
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
  const banner = page.getByRole("region", { name: "Analytics choice" });
  await banner.getByRole("button", { name: "No thanks" }).click();
  await expect(banner).toBeHidden();
});
