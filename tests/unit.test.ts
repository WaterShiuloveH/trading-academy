import { it, expect } from "vitest";
import { schema, phone } from "../lib/schema";
it.each([
  ["Kenya", "0712345678", "+254712345678"],
  ["Nigeria", "08012345678", "+2348012345678"],
  ["South Africa", "0821234567", "+27821234567"],
])("formats %s", (c, n, e) => expect(phone(n, c)).toBe(e));
it("validates fields", () => {
  const valid = {
    name: "Test",
    email: "test@example.org",
    country: "Kenya",
    whatsapp: "0712345678",
  };
  expect(schema.safeParse(valid).success).toBe(true);
  for (const change of [
    { name: " " },
    { email: "test@" },
    { country: "France" },
    { whatsapp: "+2348012345678" },
  ])
    expect(schema.safeParse({ ...valid, ...change }).success).toBe(false);
});
