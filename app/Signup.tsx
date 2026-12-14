"use client";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { dialCode, schema, countries, phone, type Fields } from "../lib/schema";
import { track, attribution } from "../lib/tracking";
export default function Signup() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, touchedFields, isSubmitted },
  } = useForm<Fields>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    reValidateMode: "onChange",
  });
  const source = useRef({});
  useEffect(() => {
    source.current = attribution();
  }, []);
  const country =
    countries[useWatch({ control, name: "country" }) as keyof typeof countries];
  const [status, setStatus] = useState("idle");
  const busy = useRef(false);
  async function submit(values: Fields) {
    if (busy.current) return;
    busy.current = true;
    setStatus("idle");
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...source.current,
          ...values,
          whatsapp: phone(values.whatsapp, values.country),
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok || !(await response.json()).success) throw Error();
      setStatus("done");
      track();
    } catch {
      busy.current = false;
      setStatus("error");
    }
  }
  if (status === "done")
    return (
      <article role="status" className="confirmation">
        <span aria-hidden="true">✓</span>
        <h3>Thank you for signing up!</h3>You’ve successfully registered for
        Trading Academy.
      </article>
    );
  return (
    <form noValidate onSubmit={(event) => handleSubmit(submit)(event)}>
      {(["name", "email", "country", "whatsapp"] as const).map((key) => {
        const attrs = {
          ...register(
            key,
            key === "country" && (touchedFields.whatsapp || isSubmitted)
              ? { deps: "whatsapp" }
              : {},
          ),
          required: true,
          "aria-invalid": !!errors[key],
          "aria-describedby": errors[key] ? key + "-error" : undefined,
        };
        return (
          <label key={key}>
            {
              {
                name: "Full name",
                email: "Email address",
                country: "Country",
                whatsapp: "WhatsApp number",
              }[key]
            }
            {key === "country" ? (
              <select {...attrs} defaultValue="">
                <option value="">Select a country</option>
                {Object.keys(countries).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            ) : (
              <span className="flex items-center gap-2">
                {key === "whatsapp" && country && (
                  <span>+{dialCode(country)}</span>
                )}
                <input
                  {...attrs}
                  type={
                    key === "name" ? "text" : key === "email" ? "email" : "tel"
                  }
                  autoComplete={key === "whatsapp" ? "tel" : key}
                />
              </span>
            )}
            {errors[key] && (
              <span id={key + "-error"} role="alert">
                {errors[key].message}
              </span>
            )}
          </label>
        );
      })}
      {status === "error" && (
        <p role="alert">Registration failed. Please try again.</p>
      )}
      <button disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? "Signing up…" : "Sign up now"}
      </button>
    </form>
  );
}
