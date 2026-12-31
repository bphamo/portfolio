import { describe, expect, it } from "vitest";
import { config } from "@/config";
import { emailLink } from "@/lib/contact";

describe("emailLink", () => {
  it("encodes spaces and line breaks the way mail apps read them", () => {
    for (const body of ["Hi,\nRole:", "Hi,\r\nRole:"]) {
      expect(emailLink({ subject: "A role", body })).toBe(
        `mailto:${config.contactEmail}?subject=A%20role&body=Hi%2C%0D%0ARole%3A`,
      );
    }
  });

  it("adds nothing when there is nothing to prefill", () => {
    expect(emailLink()).toBe(`mailto:${config.contactEmail}`);
  });
});

describe("contact routes", () => {
  it("quotes the same question to students as their email opens with", () => {
    for (const { pitch, action } of config.contactRoutes) {
      const question = pitch?.match(/“(.+)”/)?.[1];
      if (question && "email" in action) expect(action.email.body).toContain(question);
    }
  });

  it("shows the address itself once, for visitors whose browser can't open an email", () => {
    const labels = config.contactRoutes.map(({ action }) => action.label);
    expect(labels.filter((label) => label === config.contactEmail)).toHaveLength(1);
  });
});
