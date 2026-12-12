"use client";

import { FC, FormEvent, useState } from "react";
import Button from "@/components/Button";
import FoldHeading from "@/components/FoldHeading";
import type { SiteContent } from "@/lib/cms/content";

type QuoteFormProps = {
  services: Pick<SiteContent["services"][number], "title">[];
  /** Address the request is sent to. */
  email: string;
  className?: string;
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-stone-400 bg-stone-100 px-4 py-3 text-base placeholder:text-stone-500 focus:border-stone-900 focus:outline-2 focus:outline-offset-2 focus:outline-hazard";
const labelClass = "text-sm font-semibold uppercase tracking-[0.14em]";

/** Web3Forms access key (public by design; set in .env.local and on the host). */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Quote request form. Sends through Web3Forms, which emails the request to
 * the address registered with the access key. Without a key it falls back to
 * opening the visitor's email app, addressed to `email`.
 */
export const QuoteForm: FC<QuoteFormProps> = ({
  services,
  email,
  className = "border border-stone-300 bg-stone-100/60",
}) => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    if (WEB3FORMS_KEY) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Site assessment request from ${get("name")}`,
            from_name: "Website quote form",
            replyto: get("email"),
            name: get("name"),
            email: get("email"),
            phone: get("phone") || "-",
            service: get("service") || "Not sure yet",
            message: get("message"),
            botcheck: data.get("botcheck") ? true : "",
          }),
        });
        const result = (await res.json()) as { success?: boolean };
        if (!res.ok || !result.success) throw new Error("Web3Forms rejected the request");
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone") || "-"}`,
      `Service: ${get("service") || "Not sure yet"}`,
      "",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      "Site assessment request"
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid sm:grid-cols-2 gap-x-6 gap-y-6 rounded-[20px] p-6 md:p-10 ${className}`}
    >
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />
      <label className="block">
        <span className={labelClass}>Name</span>
        <input name="name" required autoComplete="name" className={fieldClass} />
      </label>
      <label className="block">
        <span className={labelClass}>Email</span>
        <input name="email" type="email" required autoComplete="email" className={fieldClass} />
      </label>
      <label className="block">
        <span className={labelClass}>Phone</span>
        <input name="phone" type="tel" autoComplete="tel" className={fieldClass} />
      </label>
      <label className="block">
        <span className={labelClass}>Service</span>
        <select name="service" defaultValue="" className={fieldClass}>
          <option value="">Not sure yet</option>
          {services.map(({ title }) => (
            <option key={title}>{title}</option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className={labelClass}>About the project</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Size of the area, current surface, how the space is used…"
          className={fieldClass}
        />
      </label>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" disabled={status === "sending"} className="disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send Request"}
        </Button>
        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" &&
            "Thank you, your request has been sent. We'll be in touch to arrange a site assessment."}
          {status === "error" && (
            <span className="text-red-700">
              Sorry, that didn&apos;t send. Please try again, or email us at{" "}
              <a href={`mailto:${email}`} className="underline">
                {email}
              </a>
              .
            </span>
          )}
        </p>
      </div>
    </form>
  );
};

/** Contact page section: contact details beside the quote form. */
const ContactForm: FC<Pick<SiteContent, "site" | "services">> = ({ site, services }) => {
  return (
    <section className="pb-24 md:pb-32">
      <div className="container grid lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] gap-12 lg:gap-16">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.05]">
            <FoldHeading text="Tell us about your floor" />
          </h2>
          <p className="mt-5 text-lg text-stone-600 max-w-[40ch]">
            Share a few details about the space and we&apos;ll get back to you
            to arrange a site assessment.
          </p>
          <dl className="mt-10 space-y-6">
            <div>
              <dt className={labelClass}>Email</dt>
              <dd className="mt-1 text-xl">
                <a href={`mailto:${site.email}`} className="hover:underline">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className={labelClass}>Phone</dt>
              <dd className="mt-1 text-xl">
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">
                  {site.phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <QuoteForm services={services} email={site.email} />
      </div>
    </section>
  );
};

export default ContactForm;
