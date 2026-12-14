import { z } from "zod";
import parse, {
  getCountryCallingCode,
  type MetadataJson,
} from "libphonenumber-js/core";
import data from "./phone-data.json";
const metadata = data as unknown as MetadataJson;
export function dialCode(country: (typeof countries)[keyof typeof countries]) {
  return getCountryCallingCode(country, metadata);
}
export const countries = {
  Nigeria: "NG",
  "South Africa": "ZA",
  Kenya: "KE",
} as const;
export function phone(number: string, country: string) {
  if (!Object.hasOwn(countries, country)) return;
  const code = countries[country as keyof typeof countries];
  if (!code || !/^[+()\d .-]+$/.test(number)) return;
  const value = parse(number, code, metadata);
  if (value?.country === code && value.isPossible()) return value.number;
}
export const schema = z
  .object({
    name: z.string().trim().min(1, "Enter your name.").max(120),
    email: z.string().trim().max(254).email("Enter a valid email address."),
    country: z
      .string()
      .refine((s) => Object.hasOwn(countries, s), "Select your country."),
    whatsapp: z.string().trim().min(1, "Enter your WhatsApp number.").max(40),
    utm_source: z.string().max(200).nullish(),
    ref_code: z.string().max(200).nullish(),
  })
  .refine(
    (v) =>
      !Object.hasOwn(countries, v.country) || !!phone(v.whatsapp, v.country),
    { path: ["whatsapp"], message: "Check the number and country." },
  );
export type Fields = z.infer<typeof schema>;
