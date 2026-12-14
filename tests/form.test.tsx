// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";
import Page from "../app/page";
import axe from "axe-core";
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete window.dataLayer;
});
it("has no automatically detected structural accessibility violations", async () => {
  document.title = "Trading Academy";
  document.documentElement.lang = "en";
  render(<Page />);
  const { violations } = await axe.run(document, {
    rules: { "color-contrast": { enabled: false } },
  });
  expect(violations.map((v) => v.id)).toEqual([]);
});
it("recovers from timeout and sends only one request on repeated submit", async () => {
  const fetcher = vi
    .fn()
    .mockRejectedValueOnce(new DOMException("Timeout", "TimeoutError"));
  let finish!: (result: Response) => void;
  fetcher.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  vi.stubGlobal("fetch", fetcher);
  render(<Page />);
  for (const [label, value] of [
    ["Full name", "Example"],
    ["Email address", "test@example.org"],
    ["Country", "Nigeria"],
    ["WhatsApp number", "08012345678"],
  ])
    fireEvent.change(screen.getByLabelText(new RegExp(label)), {
      target: { value },
    });
  const button = screen.getByRole("button") as HTMLButtonElement;
  fireEvent.click(button);
  await screen.findByText(/Registration failed/);
  expect(window.dataLayer).toBeUndefined();
  fireEvent.submit(button.form!);
  fireEvent.submit(button.form!);
  await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(2));
  finish(Response.json({ success: true }));
  await screen.findByText(/Thank you/);
  expect(window.dataLayer).toEqual([{ event: "academy_signup" }]);
});
it("waits for first blur then revalidates each edit before submission", async () => {
  render(<Page />);
  const email = screen.getByLabelText("Email address");
  const change = (value: string) =>
    fireEvent.change(email, { target: { value } });
  fireEvent.focus(email);
  change("test@");
  expect(screen.queryByRole("alert")).toBeNull();
  fireEvent.blur(email);
  await screen.findByText("Enter a valid email address.");
  expect(screen.getAllByRole("alert")).toHaveLength(1);
  fireEvent.focus(email);
  change("test@example");
  expect(screen.getByRole("alert")).toBeTruthy();
  change("test@example.org");
  await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
  change("test@");
  await screen.findByText("Enter a valid email address.");
});
it("rechecks a touched WhatsApp number when the country changes", async () => {
  render(<Page />);
  const country = screen.getByLabelText("Country");
  const number = screen.getByLabelText(/WhatsApp number/);
  fireEvent.change(country, { target: { value: "Kenya" } });
  fireEvent.blur(country);
  expect(screen.queryByRole("alert")).toBeNull();
  fireEvent.change(number, { target: { value: "+2348012345678" } });
  fireEvent.blur(number);
  await screen.findByText("Check the number and country.");
  fireEvent.change(country, { target: { value: "Nigeria" } });
  await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
});
