"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Info, Loader2 } from "lucide-react";
import { business, services, type ServiceId } from "@/data/site";
import { QUOTE_EVENT, type QuoteEventDetail } from "@/lib/quote";

/**
 * Where submissions are sent. Leave unset to run in demonstration mode:
 * the form validates input but sends nothing, and says so clearly.
 * Set NEXT_PUBLIC_CONTACT_ENDPOINT to a form backend (e.g. Formspree) to go live.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

type Fields = {
  name: string;
  email: string;
  phone: string;
  service: ServiceId | "other" | "";
  message: string;
};
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "demo" | "error";

const empty: Fields = { name: "", email: "", phone: "", service: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// UK numbers: 07… / 01… / 02… / 03… (11 digits) or the same with +44 / 0044.
const UK_PHONE_RE = /^(?:(?:\+|00)44|0)(?:1|2|3|7|8)\d{8,9}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address, like name@example.com.";
  const digits = f.phone.replace(/[\s()-]/g, "");
  if (!digits) e.phone = "Please enter a phone number so we can reach you.";
  else if (!UK_PHONE_RE.test(digits)) e.phone = "Please enter a valid UK phone number, like 07700 900123.";
  if (!f.service) e.service = "Please choose the service you need.";
  if (f.message.trim().length < 20)
    e.message = "Please tell us a little more about the job (at least 20 characters).";
  return e;
}

const order: (keyof Fields)[] = ["name", "email", "phone", "service", "message"];

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // "Ask for a quote for this" buttons preselect the service.
  useEffect(() => {
    const onQuote = (e: Event) => {
      const service = (e as CustomEvent<QuoteEventDetail>).detail?.service;
      if (service) setFields((f) => ({ ...f, service }));
      setStatus((s) => (s === "idle" || s === "error" ? s : "idle"));
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "demo" || status === "error") statusRef.current?.focus();
  }, [status]);

  const update = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    const next = { ...fields, [key]: value };
    setFields(next);
    if (touched[key]) setErrors((prev) => ({ ...prev, [key]: validate(next)[key] }));
  };

  // Check a field when the visitor leaves it, but don't flag a field they
  // simply tabbed past: empty fields are only reported on submit.
  const blur = (key: keyof Fields) => {
    if (!fields[key].trim() && !touched[key]) return;
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validate(fields)[key] }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, service: true, message: true });
    const firstInvalid = order.find((k) => found[k]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setSubmittedName(fields.name.trim().split(/\s+/)[0]);
    if (!ENDPOINT) {
      setStatus("demo");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...fields,
          service: services.find((s) => s.id === fields.service)?.title ?? "Other / not sure",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setFields(empty);
      setTouched({});
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setFields(empty);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  if (status === "sent" || status === "demo") {
    const demo = status === "demo";
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col justify-center border border-sand-200 bg-white p-8 outline-none sm:p-12"
      >
        {demo ? (
          <Info size={40} strokeWidth={1.5} aria-hidden="true" className="text-copper-600" />
        ) : (
          <CheckCircle2 size={40} strokeWidth={1.5} aria-hidden="true" className="text-copper-600" />
        )}
        <h3 className="mt-6 font-display text-3xl font-medium text-ink-900">
          {demo ? "Demonstration only: nothing was sent" : `Thank you, ${submittedName}.`}
        </h3>
        {demo ? (
          <div className="mt-4 space-y-4 leading-relaxed text-ink-600">
            <p>
              Thanks, {submittedName}. Your details passed all the checks, but this preview form
              isn&apos;t connected to an inbox yet, so <strong className="text-ink-900">your message has not been delivered</strong>.
            </p>
            <p>
              To get in touch with Darren Ellaway Roofing today, please send a message through{" "}
              <a href={business.links.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-copper-700 underline underline-offset-2">
                Facebook
              </a>{" "}
              or{" "}
              <a href={business.links.myBuilder} target="_blank" rel="noopener noreferrer" className="font-semibold text-copper-700 underline underline-offset-2">
                MyBuilder
              </a>
              .
            </p>
          </div>
        ) : (
          <p className="mt-4 leading-relaxed text-ink-600">
            Your enquiry has been sent. We&apos;ll be in touch to talk through your roof and arrange
            your free quote.
          </p>
        )}
        <button type="button" onClick={demo ? () => setStatus("idle") : reset} className="btn-ghost-dark mt-8 w-fit">
          {demo ? "Back to the form" : "Send another enquiry"}
        </button>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="quote-form-title"
      className="border border-sand-200 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(15,23,32,0.35)] sm:p-10"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h3 id="quote-form-title" className="font-display text-2xl font-medium text-ink-900">
          Tell us about your roof
        </h3>
        {!ENDPOINT && (
          <span className="inline-flex items-center gap-1.5 bg-sand-100 px-2.5 py-1 text-xs font-semibold text-ink-600">
            <Info size={13} aria-hidden="true" />
            Demo form: not yet connected
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-ink-500">All fields are required.</p>

      <div aria-live="polite" className="empty:hidden">
        {errorCount > 0 && Object.keys(touched).length === order.length ? (
          <p className="mt-6 flex items-center gap-2 border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">
            <AlertCircle size={16} aria-hidden="true" />
            Please check the {errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`}.
          </p>
        ) : null}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Your name" name="name" error={touched.name ? errors.name : undefined}>
          {(props) => (
            <input
              {...props}
              id="quote-name"
              type="text"
              autoComplete="name"
              value={fields.name}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => blur("name")}
            />
          )}
        </Field>
        <Field label="Phone number" name="phone" error={touched.phone ? errors.phone : undefined}>
          {(props) => (
            <input
              {...props}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={fields.phone}
              onChange={(e) => update("phone", e.target.value)}
              onBlur={() => blur("phone")}
            />
          )}
        </Field>
        <Field label="Email address" name="email" error={touched.email ? errors.email : undefined} className="sm:col-span-2">
          {(props) => (
            <input
              {...props}
              type="email"
              inputMode="email"
              autoComplete="email"
              value={fields.email}
              onChange={(e) => update("email", e.target.value)}
              onBlur={() => blur("email")}
            />
          )}
        </Field>
        <Field label="Service required" name="service" error={touched.service ? errors.service : undefined} className="sm:col-span-2">
          {(props) => (
            <select
              {...props}
              value={fields.service}
              onChange={(e) => update("service", e.target.value as Fields["service"])}
              onBlur={() => blur("service")}
              className={`${props.className} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%2355636f'%20stroke-width='2'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[position:right_1rem_center] bg-no-repeat pr-10`}
            >
              <option value="" disabled>
                Choose a service…
              </option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
              <option value="other">Something else / not sure</option>
            </select>
          )}
        </Field>
        <Field label="Project description" name="message" error={touched.message ? errors.message : undefined} className="sm:col-span-2">
          {(props) => (
            <textarea
              {...props}
              rows={5}
              placeholder="For example: a few slipped slates on the front of a terraced house, and the gutter is leaking at the back."
              value={fields.message}
              onChange={(e) => update("message", e.target.value)}
              onBlur={() => blur("message")}
              className={`${props.className} resize-y`}
            />
          )}
        </Field>
      </div>

      {status === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex gap-3 border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800 outline-none"
        >
          <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>
            Sorry, your message couldn&apos;t be sent. Please try again, or contact us on{" "}
            <a href={business.links.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              Facebook
            </a>
            .
          </span>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-ink-500">
          We&apos;ll only use your details to respond to your enquiry.
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-primary group disabled:opacity-70">
          {status === "sending" ? (
            <>
              <Loader2 size={16} aria-hidden="true" className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send My Quote Request
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

type ControlProps = {
  id: string;
  name: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
  required: true;
  className: string;
};

function Field({
  label,
  name,
  error,
  className = "",
  children,
}: {
  label: string;
  name: keyof Fields;
  error?: string;
  className?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const id = `quote-${name}`;
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold text-ink-800">
        {label}
      </label>
      {children({
        id,
        name,
        required: true,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: `mt-2 block w-full rounded-sm border bg-sand-50 px-4 py-3 text-base text-ink-900 placeholder:text-ink-400 transition-colors duration-200 focus:bg-white focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 ${
          error
            ? "border-red-700 focus-visible:outline-red-700"
            : "border-sand-300 hover:border-ink-400 focus-visible:outline-copper-500"
        }`,
      })}
      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm text-red-800">
          <AlertCircle size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
