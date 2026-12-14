import { writeFileSync } from "node:fs";
import data from "libphonenumber-js/metadata.min.json";
// Include only calling plans supported by the registration form.
const codes = ["NG", "ZA", "KE"];
const countries = Object.fromEntries(
  codes.map((code) => [code, data.countries[code]]),
);
const callingCodes = Object.fromEntries(
  codes.map((code) => [countries[code][0], [code]]),
);
writeFileSync(
  new URL("../lib/phone-data.json", import.meta.url),
  JSON.stringify({
    version: data.version,
    countries,
    country_calling_codes: callingCodes,
    nonGeographic: {},
  }) + "\n",
);
