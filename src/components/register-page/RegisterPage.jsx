"use client";

// app/register/page.jsx
// Next.js (App Router) + Tailwind CSS. No other dependencies.
// Wire register() to your auth provider or API.

import { useRef, useState } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---- Replace with a real call ------------------------------------------
async function register(data) {
  await new Promise((r) => setTimeout(r, 1000));
  // Demo only: this address simulates an existing account.
  if (data.email.toLowerCase() === "taken@example.com") {
    const err = new Error("An account with this email already exists.");
    err.field = "email";
    throw err;
  }
  return { ok: true };
}
// -------------------------------------------------------------------------

const RULES = [
  { id: "len", label: "At least 8 characters", test: (p) => p.length >= 8 },
  { id: "letter", label: "One letter", test: (p) => /[A-Za-z]/.test(p) },
  { id: "number", label: "One number", test: (p) => /\d/.test(p) },
];

function validate(v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = "Enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Enter your last name.";
  if (!v.email.trim()) e.email = "Enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter an email in the format name@example.com.";
  if (!v.password) e.password = "Create a password.";
  else if (!RULES.every((r) => r.test(v.password))) e.password = "Your password does not meet all the requirements below.";
  if (!v.confirm) e.confirm = "Re-enter your password.";
  else if (v.confirm !== v.password) e.confirm = "The passwords do not match.";
  if (!v.terms) e.terms = "Accept the terms to create an account.";
  return e;
}

const FIELD_ORDER = ["firstName", "lastName", "email", "password", "confirm", "terms"];

const inputClass = (invalid) =>
  `w-full border bg-white px-3 py-2.5 text-base placeholder:text-[#1A2A22]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF] ${
    invalid ? "border-[#B3261E]" : "border-[#1A2A22]/30"
  }`;

const linkClass =
  "font-medium underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]";

function Field({ id, label, error, children, className = "" }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-[#B3261E]">
          {error}
        </p>
      )}
    </div>
  );
}

function Check({ ok }) {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
      {ok ? (
        <path d="M4 10.5l4 4 8-9" fill="none" stroke="#1F7A4D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <circle cx="10" cy="10" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" opacity="0.5" />
      )}
    </svg>
  );
}

export default function RegisterPage() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
    terms: false,
    marketing: false,
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [formError, setFormError] = useState("");
  const refs = useRef({});

  const set = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    if (formError) setFormError("");
  };

  const focusFirst = (errs) => {
    const first = FIELD_ORDER.find((k) => errs[k]);
    if (first) refs.current[first]?.focus();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirst(errs);

    setStatus("loading");
    setFormError("");
    try {
      await register(values);
      setStatus("success");
      // e.g. router.push("/account")
    } catch (err) {
      setStatus("idle");
      if (err.field) {
        const next = { [err.field]: err.message };
        setErrors(next);
        focusFirst(next);
      } else {
        setFormError("We could not create your account. Check your connection and try again.");
      }
    }
  };

  const passed = RULES.filter((r) => r.test(values.password)).length;
  const reg = (key) => (el) => (refs.current[key] = el);
  const aria = (key) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  return (
    <main className={`${body.className} grid min-h-screen bg-[#F3F4F1] text-[#1A2A22] lg:grid-cols-2`}>
      {/* Brand panel */}
      <section
        aria-hidden="true"
        className="flex flex-col justify-between bg-[#1A2A22] px-6 py-8 text-[#F3F4F1] lg:px-12 lg:py-12"
      >
        <a href="/" className={`${display.className} text-xl font-semibold`}>
          Northfield
        </a>
        <div className="py-10 lg:py-0">
          <p className={`${display.className} text-[16vw] font-extrabold leading-[0.85] tracking-tight lg:text-[7vw]`}>
            Join Northfield
          </p>
          <ul className="mt-6 max-w-sm space-y-2 text-base leading-relaxed text-[#F3F4F1]/80">
            <li>Save pieces and come back to them later.</li>
            <li>Track every order from checkout to door.</li>
            <li>Get first access to new drops.</li>
          </ul>
        </div>
        <p className="hidden text-sm text-[#F3F4F1]/60 lg:block">Free returns within 30 days.</p>
      </section>

      {/* Form */}
      <section className="flex items-center px-5 py-12 md:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          {status === "success" ? (
            <div role="status">
              <h1 className={`${display.className} text-3xl font-semibold`}>
                Welcome, {values.firstName.trim()}
              </h1>
              <p className="mt-3 text-base leading-relaxed">
                Your account is ready. We sent a confirmation to{" "}
                <strong className="font-semibold">{values.email.trim()}</strong>.
              </p>
              <a
                href="/new-in"
                className="mt-6 inline-block bg-[#1A2A22] px-5 py-2.5 text-base font-medium text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
              >
                Browse new arrivals
              </a>
            </div>
          ) : (
            <>
              <h1 className={`${display.className} text-4xl font-semibold`}>Create account</h1>
              <p className="mt-2 text-base text-[#1A2A22]/75">
                Already have one?{" "}
                <a href="/signin" className={linkClass}>
                  Sign in
                </a>
              </p>

              {formError && (
                <div role="alert" className="mt-6 border-l-4 border-[#B3261E] bg-[#B3261E]/10 px-4 py-3 text-sm">
                  {formError}
                </div>
              )}

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="firstName" label="First name" error={errors.firstName}>
                    <input
                      ref={reg("firstName")}
                      id="firstName"
                      name="firstName"
                      autoComplete="given-name"
                      value={values.firstName}
                      onChange={set("firstName")}
                      {...aria("firstName")}
                      className={inputClass(errors.firstName)}
                    />
                  </Field>
                  <Field id="lastName" label="Last name" error={errors.lastName}>
                    <input
                      ref={reg("lastName")}
                      id="lastName"
                      name="lastName"
                      autoComplete="family-name"
                      value={values.lastName}
                      onChange={set("lastName")}
                      {...aria("lastName")}
                      className={inputClass(errors.lastName)}
                    />
                  </Field>
                </div>

                <Field id="email" label="Email address" error={errors.email}>
                  <input
                    ref={reg("email")}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={set("email")}
                    placeholder="you@example.com"
                    {...aria("email")}
                    className={inputClass(errors.email)}
                  />
                </Field>

                <Field id="password" label="Password" error={errors.password}>
                  <div className="relative">
                    <input
                      ref={reg("password")}
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={values.password}
                      onChange={set("password")}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={`${errors.password ? "password-error " : ""}password-rules`}
                      className={`${inputClass(errors.password)} pr-16`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-pressed={showPassword}
                      className="absolute inset-y-0 right-0 px-3 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2F4BFF]"
                    >
                      {showPassword ? "Hide" : "Show"}
                      <span className="sr-only"> password</span>
                    </button>
                  </div>

                  <div id="password-rules" className="mt-3">
                    <div className="flex gap-1" aria-hidden="true">
                      {RULES.map((r, i) => (
                        <span
                          key={r.id}
                          className={`h-1 flex-1 transition-colors motion-reduce:transition-none ${
                            i < passed ? "bg-[#1F7A4D]" : "bg-[#1A2A22]/15"
                          }`}
                        />
                      ))}
                    </div>
                    <ul className="mt-2.5 space-y-1 text-sm">
                      {RULES.map((r) => {
                        const ok = r.test(values.password);
                        return (
                          <li key={r.id} className={`flex items-center gap-2 ${ok ? "text-[#1F7A4D]" : "text-[#1A2A22]/70"}`}>
                            <Check ok={ok} />
                            {r.label}
                            <span className="sr-only">{ok ? ", met" : ", not met yet"}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Field>

                <Field id="confirm" label="Confirm password" error={errors.confirm}>
                  <input
                    ref={reg("confirm")}
                    id="confirm"
                    name="confirm"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={values.confirm}
                    onChange={set("confirm")}
                    {...aria("confirm")}
                    className={inputClass(errors.confirm)}
                  />
                </Field>

                <div className="space-y-3">
                  <div>
                    <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-snug">
                      <input
                        ref={reg("terms")}
                        type="checkbox"
                        checked={values.terms}
                        onChange={set("terms")}
                        {...aria("terms")}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#1A2A22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
                      />
                      <span>
                        I agree to the{" "}
                        <a href="/terms" className={linkClass}>
                          terms of service
                        </a>{" "}
                        and{" "}
                        <a href="/privacy" className={linkClass}>
                          privacy policy
                        </a>
                        .
                      </span>
                    </label>
                    {errors.terms && (
                      <p id="terms-error" className="mt-1.5 text-sm text-[#B3261E]">
                        {errors.terms}
                      </p>
                    )}
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-snug">
                    <input
                      type="checkbox"
                      checked={values.marketing}
                      onChange={set("marketing")}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#1A2A22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
                    />
                    Email me about new drops and journal stories. You can unsubscribe at any time.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-[#1A2A22] py-3 text-base font-medium text-white transition-colors hover:bg-black disabled:cursor-wait disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
                >
                  {status === "loading" ? "Creating account..." : "Create account"}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}