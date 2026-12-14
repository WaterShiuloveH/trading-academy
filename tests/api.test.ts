import { expect, it } from "vitest";
import { POST } from "../app/api/signup/route";
const valid = {
  name: "Example",
  email: "test@example.org",
  country: "Kenya",
  whatsapp: "+254712345678",
  ref_code: "A",
  utm_source: "mail",
};
function post(body: string) {
  return POST(
    new Request("http://localhost/api/signup", { method: "POST", body }),
  );
}
it.each([
  "{",
  "null",
  "{}",
  ...[
    { name: " " },
    { country: "Canada" },
    { email: "invalid" },
    { whatsapp: "1" },
    { ref_code: "x".repeat(201) },
  ].map((fields) => JSON.stringify({ ...valid, ...fields })),
])("rejects invalid request %#", async (body) => {
  const response = await post(body);
  expect(response.status).toBe(400);
  expect(await response.json()).toMatchObject({ success: false });
});
it("accepts a registration without echoing personal data", async () => {
  const response = await post(JSON.stringify(valid));
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ success: true });
});
