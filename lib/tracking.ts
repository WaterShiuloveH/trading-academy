export function attribution() {
  const params = new URLSearchParams(location.search);
  const read = (key: string) => params.get(key)?.trim().slice(0, 200) || null;
  const data = { utm_source: read("utm_source"), ref_code: read("ref_code") };
  try {
    if (params.has("utm_source") || params.has("ref_code"))
      sessionStorage.setItem("academy", JSON.stringify(data));
    else return JSON.parse(sessionStorage.getItem("academy") || "null") ?? data;
  } catch {}
  return data;
}
declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}
export function track() {
  try {
    (window.dataLayer ??= []).push({ event: "academy_signup" });
  } catch {
    /* Analytics must not block confirmation. */
  }
}
