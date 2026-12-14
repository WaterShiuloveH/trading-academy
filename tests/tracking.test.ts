// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { attribution, track } from "../lib/tracking";
afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
  delete window.dataLayer;
  history.replaceState(null, "", "/");
});
it("restores a campaign and replaces it without mixing old tags", () => {
  expect(attribution()).toEqual({ utm_source: null, ref_code: null });
  history.replaceState(null, "", "/?utm_source=mail&ref_code=A");
  const first = attribution();
  history.replaceState(null, "", "/");
  expect(attribution()).toEqual(first);
  history.replaceState(null, "", "/?ref_code=B");
  expect(attribution()).toEqual({ utm_source: null, ref_code: "B" });
});
it("keeps URL tags when storage is blocked", () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw Error();
  });
  history.replaceState(null, "", "/?utm_source=paid%20social");
  expect(attribution().utm_source).toBe("paid social");
});
it("appends only the event and tolerates unavailable tracking", () => {
  window.dataLayer = [{ event: "view" }];
  track();
  expect(window.dataLayer).toEqual([
    { event: "view" },
    { event: "academy_signup" },
  ]);
  Object.freeze(window.dataLayer);
  expect(track).not.toThrow();
});
