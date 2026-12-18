"use client";

// app/signin/page.jsx
// Next.js (App Router) + Tailwind CSS. No other dependencies.
// Wire signIn() and sendLink() to your auth provider (NextAuth, Clerk, your own API).

import { useRef, useState } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---- Replace these with real calls -------------------------------------
async function signIn({ email, password, remember }) {
  await new Promise((r) => setTimeout(r, 900));
  // Demo only: any password of 8+ characters succeeds, "wrong-password" fails.
  if (password === "wrong-password") {
    throw new Error("The email or password is incorrect. Check both and try again.");
  }
  return { ok: true };
}

async function sendLink(email) {
  await new Promise((r) => setTimeout(r, 700));
  return { ok: true };
}
// -------------------------------------------------------------------------

function validate({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_RE.test(email.trim())) errors.email = "Enter an email in the format name@example.com.";
  if (!password) errors.password = "Enter your password.";
  else if (password.length < 8) errors.password = "Passwords have at least 8 characters.";
  return errors;
}

function Field({ id, label, error, children, hint }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {hint}
      </div>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-[#B3261E]">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (invalid) =>
  `w-full border bg-white px-3 py-2.5 text-base placeholder:text-[#1A2A22]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF] ${
    invalid ? "border-[#B3261E]" : "border-[#1A2A22]/30"
  }`;

export default function SignInPage() {
  const [values, setValues] = useState({ email: "", password: "", remember: true });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | link-sending | link-sent | success
  const [formError, setFormError] = useState("");
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const set = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    if (formError) setFormError("");
  };

  const focusFirstError = (errs) => {
    if (errs.email) emailRef.current?.focus();
    else if (errs.password) passwordRef.current?.focus();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(errs);

    setStatus("loading");
    setFormError("");
    try {
      await signIn(values);
      setStatus("success");
      // e.g. router.push("/account")
    } catch (err) {
      setStatus("idle");
      setFormError(err.message);
      passwordRef.current?.focus();
    }
  };

  const onEmailLink = async () => {
    if (!values.email.trim() || !EMAIL_RE.test(values.email.trim())) {
      setErrors((er) => ({ ...er, email: "Enter your email address first, then ask for a sign-in link." }));
      emailRef.current?.focus();
      return;
    }
    setStatus("link-sending");
    await sendLink(values.email.trim());
    setStatus("link-sent");
  };

  const busy = status === "loading" || status === "link-sending";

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
            Welcome back
          </p>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-[#F3F4F1]/80">
            Track orders, keep your saved pieces, and check out faster.
          </p>
        </div>
        <p className="hidden text-sm text-[#F3F4F1]/60 lg:block">Free returns within 30 days.</p>
      </section>

      {/* Form */}
      <section className="flex items-center px-5 py-12 md:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          {status === "success" ? (
            <div role="status">
              <h1 className={`${display.className} text-3xl font-semibold`}>You are signed in</h1>
              <p className="mt-3 text-base">Taking you to your account.</p>
              <a
                href="/account"
                className="mt-6 inline-block bg-[#1A2A22] px-5 py-2.5 text-base font-medium text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
              >
                Go to my account
              </a>
            </div>
          ) : status === "link-sent" ? (
            <div role="status">
              <h1 className={`${display.className} text-3xl font-semibold`}>Check your email</h1>
              <p className="mt-3 text-base leading-relaxed">
                We sent a sign-in link to <strong className="font-semibold">{values.email.trim()}</strong>. It works
                for 15 minutes.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm font-medium underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
              >
                Use a password instead
              </button>
            </div>
          ) : (
            <>
              <h1 className={`${display.className} text-4xl font-semibold`}>Sign in</h1>
              <p className="mt-2 text-base text-[#1A2A22]/75">
                New here?{" "}
                <a
                  href="/registerPage"
                  className="font-medium text-[#1A2A22] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
                >
                  Create an account
                </a>
              </p>

              {formError && (
                <div role="alert" className="mt-6 border-l-4 border-[#B3261E] bg-[#B3261E]/10 px-4 py-3 text-sm">
                  {formError}
                </div>
              )}

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <Field id="email" label="Email address" error={errors.email}>
                  <input
                    ref={emailRef}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={set("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="you@example.com"
                    className={inputClass(errors.email)}
                  />
                </Field>

                <Field
                  id="password"
                  label="Password"
                  error={errors.password}
                  hint={
                    <a
                      href="/forgot-password"
                      className="text-sm underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
                    >
                      Forgot your password?
                    </a>
                  }
                >
                  <div className="relative">
                    <input
                      ref={passwordRef}
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={values.password}
                      onChange={set("password")}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={errors.password ? "password-error" : undefined}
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
                </Field>

                <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={values.remember}
                    onChange={set("remember")}
                    className="h-4 w-4 accent-[#1A2A22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
                  />
                  Keep me signed in on this device
                </label>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full bg-[#1A2A22] py-3 text-base font-medium text-white transition-colors hover:bg-black disabled:cursor-wait disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
                >
                  {status === "loading" ? "Signing in..." : "Sign in"}
                </button>
              </form>

              <div className="my-6 flex items-center gap-3 text-sm text-[#1A2A22]/60" aria-hidden="true">
                <span className="h-px flex-1 bg-[#1A2A22]/20" />
                or
                <span className="h-px flex-1 bg-[#1A2A22]/20" />
              </div>

              <button
                type="button"
                onClick={onEmailLink}
                disabled={busy}
                className="w-full border border-[#1A2A22] py-3 text-base font-medium transition-colors hover:bg-[#1A2A22]/5 disabled:cursor-wait disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
              >
                {status === "link-sending" ? "Sending link..." : "Email me a sign-in link"}
              </button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}