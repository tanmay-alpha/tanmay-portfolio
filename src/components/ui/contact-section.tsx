"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Code2, Copy, Github, Linkedin, Mail } from "lucide-react";
import {
  CONTACT_LIMITS,
  fieldErrorsFromIssues,
  validateContactFields,
  type ContactField,
  type ContactFieldErrors,
} from "@/lib/contact-form";
import { TurnstileWidget } from "./turnstile-widget";

// Cloudflare Turnstile site key. The widget is ONLY rendered when this
// is set — in that case the server-side handler also requires the
// matching TURNSTILE_SECRET and rejects any submit without a valid
// token. When the env var is absent, the form runs without captcha
// (and the honeypot + rate limit + origin check still hold).
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Status = "idle" | "sending" | "sent" | "invalid" | "error";

const CONTACT_EMAIL = "mangaltanmay7@gmail.com";
const DISCORD_USER = "trader_tanmay_29382";

// Minimal X (Twitter) glyph — lucide doesn't ship a "Twitter X" yet.
function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.658l-5.214-6.817-5.97 6.817H1.677l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.16 17.52h1.833L7.084 4.126H5.117L17.084 19.77Z" />
    </svg>
  );
}

type Link = {
  label: string;
  href?: string;
  user: string;
  icon: React.ComponentType<{ className?: string }>;
  copyOnClick?: string;
};

const PROFILE_LINKS: ReadonlyArray<Link> = [
  { label: "Email", href: `mailto:${CONTACT_EMAIL}`, user: CONTACT_EMAIL, icon: Mail },
  { label: "GitHub", href: "https://github.com/tanmay-alpha", user: "@tanmay-alpha", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/tanmaymangal", user: "@tanmaymangal", icon: Linkedin },
  { label: "X", href: "https://x.com/TanmayEquity", user: "@TanmayEquity", icon: XIcon },
  { label: "Discord", user: DISCORD_USER, icon: Copy, copyOnClick: DISCORD_USER },
  { label: "LeetCode", href: "https://leetcode.com/u/tanmay-alpha", user: "@tanmay-alpha", icon: Code2 },
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [captchaError, setCaptchaError] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sentTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const formRef = useRef<HTMLFormElement>(null);
  const isSubmittingRef = useRef(false);

  const showCopyToast = () => {
    setToastVisible(true);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 1500);
  };

  useEffect(() => {
    return () => {
      clearTimeout(toastTimerRef.current);
      clearTimeout(sentTimerRef.current);
    };
  }, []);

  const resetTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY) return;
    setTurnstileToken("");
    setTurnstileResetKey((key) => key + 1);
  }, []);

  const handleTurnstileToken = useCallback((token: string) => {
    setCaptchaError(false);
    setTurnstileToken(token);
  }, []);

  const handleTurnstileError = useCallback(() => {
    setCaptchaError(true);
    setTurnstileToken("");
  }, []);

  // Editing a field clears its error so stale messages don't linger.
  const updateField = (field: ContactField, setter: (v: string) => void) => (value: string) => {
    setter(value);
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const showFieldErrors = (errors: ContactFieldErrors) => {
    setFieldErrors(errors);
    setStatus("invalid");
    setErrorMsg("Please fix the highlighted fields.");
    const first = (["name", "email", "message"] as const).find((f) => errors[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const clientErrors = validateContactFields({ name, email, message });
    if (Object.keys(clientErrors).length > 0) {
      showFieldErrors(clientErrors);
      return;
    }
    setFieldErrors({});

    // If Turnstile is configured, let the submit attempt surface a useful
    // fallback instead of disabling the form forever when the widget cannot
    // load or the token expired.
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus("error");
      setErrorMsg(
        captchaError
          ? "The captcha couldn’t load. Email me instead."
          : "Please complete the captcha first, or email me instead.",
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website: honeypot,
          turnstileToken: TURNSTILE_SITE_KEY ? turnstileToken : undefined,
        }),
      });
      const data: {
        ok: boolean;
        fallbackMailto?: string;
        issues?: unknown;
      } = await res.json();

      if (data.ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
        resetTurnstile();
        clearTimeout(sentTimerRef.current);
        sentTimerRef.current = setTimeout(() => setStatus("idle"), 3000);
        return;
      }

      resetTurnstile();

      if (res.status === 400) {
        const serverErrors = fieldErrorsFromIssues(data.issues);
        if (Object.keys(serverErrors).length > 0) {
          showFieldErrors(serverErrors);
          return;
        }
      }

      if (res.status === 503 && data.fallbackMailto) {
        const fallbackRecipient = data.fallbackMailto.startsWith("mailto:")
          ? data.fallbackMailto.slice(7).split("?")[0] || CONTACT_EMAIL
          : CONTACT_EMAIL;
        window.location.href = buildMailto(name, email, message, fallbackRecipient);
        setStatus("error");
        setErrorMsg(
          `The form can’t send right now. If your email app didn’t open, write to ${CONTACT_EMAIL}.`,
        );
        return;
      }
      setStatus("error");
      setErrorMsg(
        res.status === 429
          ? "Too many messages. Try again in a few minutes, or email me instead."
          : "Your message couldn’t be sent. Email me instead.",
      );
    } catch {
      resetTurnstile();
      setStatus("error");
      setErrorMsg("Couldn’t reach the server. Email me instead.");
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="min-w-0">
            <h2 className="section-heading">Got something to build?</h2>
            <p className="body-text mt-5">
              Tell me what it is. I usually reply in a couple of days.
            </p>
            <ul className="mt-8">
              {PROFILE_LINKS.map((link) => (
                <ProfileLink key={link.label} link={link} onCopy={showCopyToast} />
              ))}
            </ul>
            <CopyToast visible={toastVisible} message="Copied" />
          </div>

          {/* Form */}
          <div>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/*
                Honeypot — hidden from humans, visible to dumb bots.
                Belt and suspenders: positioned off-screen, removed from
                the tab order, hidden from assistive tech, and visually
                inert. If a bot fills it, the server treats the submit
                as spam and silently rejects.
              */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  top: "-9999px",
                  width: 1,
                  height: 1,
                  overflow: "hidden",
                  pointerEvents: "none",
                  opacity: 0,
                }}
              >
                <label htmlFor="website-hp">Website (leave blank)</label>
                <input
                  id="website-hp"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <Field
                label="Name"
                htmlFor="name"
                value={name}
                onChange={updateField("name", setName)}
                error={fieldErrors.name}
                maxLength={CONTACT_LIMITS.nameMax}
                autoComplete="name"
                required
              />
              <Field
                label="Email"
                htmlFor="email"
                type="email"
                value={email}
                onChange={updateField("email", setEmail)}
                error={fieldErrors.email}
                maxLength={CONTACT_LIMITS.emailMax}
                autoComplete="email"
                required
              />
              <Field
                label="Message"
                htmlFor="message"
                value={message}
                onChange={updateField("message", setMessage)}
                error={fieldErrors.message}
                maxLength={CONTACT_LIMITS.messageMax}
                textarea
                required
              />

              {TURNSTILE_SITE_KEY && (
                <div>
                  <TurnstileWidget
                    key={turnstileResetKey}
                    siteKey={TURNSTILE_SITE_KEY}
                    onToken={handleTurnstileToken}
                    onError={handleTurnstileError}
                  />
                </div>
              )}
              {captchaError && (
                <p className="text-[14px] text-text-3">
                  The captcha couldn’t load, so please email me instead.
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary"
                >
                  {status === "sending"
                    ? "Sending…"
                    : status === "sent"
                      ? "Sent"
                      : "Send message"}
                </button>
                <p role="status" aria-live="polite" className="text-[14px] text-text-2">
                  {status === "sent" && "Thanks, your message is on its way."}
                  {status === "invalid" && errorMsg}
                  {status === "error" && (
                    <a
                      href={buildMailto(name, email, message)}
                      className="underline decoration-border-strong underline-offset-4 transition-colors duration-200 hover:text-text-1 hover:decoration-accent"
                    >
                      {errorMsg}
                    </a>
                  )}
                </p>
              </div>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  type = "text",
  value,
  onChange,
  error,
  maxLength,
  autoComplete,
  textarea = false,
  required = false,
}: {
  label: string;
  htmlFor: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  maxLength?: number;
  autoComplete?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const errorId = `${htmlFor}-error`;
  const shared = {
    id: htmlFor,
    name: htmlFor,
    value,
    required,
    maxLength,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-[15px] font-medium text-text-1">
        {label}
        {required && <span className="ml-1 text-accent" aria-hidden>*</span>}
      </label>
      {textarea ? (
        <textarea
          {...shared}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          className="form-textarea mt-2"
        />
      ) : (
        <input
          {...shared}
          type={type}
          onChange={(e) => onChange(e.target.value)}
          className="form-input mt-2"
        />
      )}
      {error && (
        <p id={errorId} className="form-error mt-2">
          {error}
        </p>
      )}
    </div>
  );
}

function buildMailto(name: string, email: string, message: string, recipient = CONTACT_EMAIL): string {
  const subject = encodeURIComponent(
    name ? `[portfolio] ${name}` : "[portfolio] hello",
  );
  const body = encodeURIComponent(
    message
      ? `${message}\n\n— ${name}${email ? ` <${email}>` : ""}`
      : `Hi Tanmay,\n\n— ${name}${email ? ` <${email}>` : ""}`,
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

function ProfileLink({
  link,
  onCopy,
}: {
  link: Link;
  onCopy: () => void;
}) {
  const Icon = link.icon;
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    return () => {
      clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const handleClick = async (e: React.MouseEvent<HTMLElement>) => {
    if (!link.copyOnClick) return;
    e.preventDefault();
    const text = link.copyOnClick;
    let ta: HTMLTextAreaElement | null = null;
    try {
      let copiedOk = false;
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copiedOk = true;
      } else {
        ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copiedOk = document.execCommand("copy");
      }
      if (!copiedOk) throw new Error("copy failed");
      setCopied(true);
      onCopy();
      clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard denied.
    } finally {
      if (ta?.parentNode) ta.parentNode.removeChild(ta);
    }
  };

  const rowClass =
    "group flex min-h-[52px] w-full items-center gap-3 border-t border-border text-left text-[15px] transition-colors hover:text-accent";
  const row = (
    <>
      {copied ? (
        <Check className="h-4 w-4 shrink-0 text-accent" />
      ) : (
        <Icon className="h-4 w-4 shrink-0 text-text-3 transition-colors group-hover:text-accent" />
      )}
      <span className="w-20 shrink-0 font-medium">{link.label}</span>
      <span className="min-w-0 text-text-2 [overflow-wrap:anywhere]">{link.user}</span>
    </>
  );

  if (link.copyOnClick) {
    return (
      <li>
        <button
          type="button"
          onClick={handleClick}
          aria-label={`Copy ${link.label} username ${link.user} to clipboard`}
          className={rowClass}
        >
          {row}
        </button>
      </li>
    );
  }

  // mailto: must not open a blank tab; only web profiles open in a new one.
  const external = link.href?.startsWith("http") ?? false;
  return (
    <li>
      <a
        href={link.href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={rowClass}
      >
        {row}
      </a>
    </li>
  );
}

function CopyToast({ visible, message }: { visible: boolean; message: string }) {
  return (
    <div
      aria-live="polite"
      aria-atomic
      className={`pointer-events-none fixed bottom-6 right-6 z-50 rounded-md border border-border bg-surface px-4 py-2 text-[14px] text-text-1 transition-all duration-200 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {message}
    </div>
  );
}
