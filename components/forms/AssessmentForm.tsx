"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { contactMethodOptions, serviceFormOptions } from "@/data/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SubmitState = "idle" | "submitting" | "success" | "error";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/maqkrjkw";

export type AssessmentFormProps = {
  className?: string;
  idPrefix?: string;
  variant?: "light" | "dark";
  title?: string;
  description?: string;
  submitLabel?: string;
  showPreferredContact?: boolean;
  showPriorityBadge?: boolean;
  showServiceField?: boolean;
  /** Compact consultation layout for homepage contact section. */
  compact?: boolean;
  /** Subtle spacing refinements for the dedicated consultation request form. */
  consultation?: boolean;
};

export function AssessmentForm({
  className,
  idPrefix = "assessment",
  variant = "light",
  title = "Request Free Assessment",
  description = "",
  submitLabel = "Request Free Assessment",
  showPreferredContact = false,
  showPriorityBadge = true,
  showServiceField = true,
  compact = false,
  consultation = false,
}: AssessmentFormProps) {
  const dark = variant === "dark";
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  const inputHeight = consultation ? "h-12" : compact ? "h-10" : "h-11";

  const inputBase = dark
    ? "w-full rounded-2xl border border-white/12 bg-white/[0.06] text-sm font-medium text-white outline-none transition placeholder:text-white/35 hover:border-white/25 focus:border-[#FF6B2C]/60 focus:bg-white/[0.08] focus:shadow-[0_0_0_4px_rgba(255,107,44,0.12)]"
    : "w-full rounded-2xl border border-[#0A0F1C]/12 bg-[#FAFBFD] text-sm font-medium text-[#0A0F1C] outline-none transition placeholder:text-[#0A0F1C]/35 hover:border-[#0A0F1C]/20 focus:border-[#FF6B2C]/60 focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,107,44,0.1)]";

  const labelClass = cn(
    "text-[0.6875rem] font-bold uppercase tracking-[0.12em] leading-none",
    dark ? "text-white/80" : "text-[#0A0F1C]",
  );
  const labelGridClass = cn("grid", compact ? "gap-1" : "gap-3");

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const fields = new FormData(form);

    const email = String(fields.get("email") || "").trim();

    const formData = {
      name: String(fields.get("name") || "").trim(),
      email,
      phone: String(fields.get("phone") || "").trim(),
      company: String(fields.get("company") || "").trim(),
      ...(showServiceField
        ? { service: String(fields.get("service") || "").trim() }
        : {}),
      message: String(fields.get("message") || "").trim(),
      preferredContactMethod: String(fields.get("preferredContactMethod") || "").trim(),
      _subject: "New Cloud Assessment Lead — BYTEINFOMEDIA",
      _replyto: email,
      source: "BYTEINFOMEDIA Website",
      submittedAt: new Date().toISOString(),
      pageUri: typeof window !== "undefined" ? window.location.href : "",
    };

    console.log("[Formspree] Submitting payload:", formData);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      let result: { ok?: boolean; error?: string; errors?: { message: string }[] } = {};
      try {
        result = await response.json();
      } catch {
        result = {};
      }

      console.log("[Formspree] Response:", response.status, result);

      if (response.ok && result.ok) {
        setState("success");
        setMessage("Thanks. Our consulting team will review your request and contact you shortly.");
        form.reset();
        return;
      }

      console.error("[Formspree] Submission failed", response.status, result);
      setState("error");
      setMessage(
        result.error ||
          result.errors?.map((entry) => entry.message).join(" ") ||
          "Something went wrong. Please try again or contact us directly.",
      );
    } catch (error) {
      console.error("[Formspree] Submission error", error);
      setState("error");
      setMessage("Something went wrong. Please try again or contact us directly.");
    }
  }

  function FormField({
    label,
    required = false,
    children,
    id,
    name,
    colSpan = false,
  }: {
    label: string;
    required?: boolean;
    children: React.ReactNode;
    id: string;
    name: string;
    colSpan?: boolean;
  }) {
    return (
      <div className={cn("grid", colSpan && "sm:col-span-2")}>
        <label className={labelGridClass} htmlFor={id}>
          <div className="flex items-center gap-1">
            <span className={labelClass}>{label}</span>
            {required ? <span className="text-[#FF6B2C]">*</span> : <br/>}
          </div>
          {children}
        </label>
      </div>
    );
  }

  return (
    <form
      onSubmit={submitLead}
      className={cn(
        "relative rounded-[2rem]",
        compact ? "overflow-visible" : "overflow-hidden",
        compact ? "p-0 sm:p-6" : "p-6 sm:p-8",
        dark
          ? "glass-card border-white/10"
          : "border border-[#0A0F1C]/8 bg-white shadow-[0_24px_80px_rgba(10,15,28,0.1)]",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -top-16 h-48 w-48 rounded-full bg-[#FF6B2C]/15 blur-3xl",
          compact ? "right-0 sm:-right-16" : "-right-16",
        )}
      />
      <div className={cn("relative", compact ? "mb-2" : "mb-6")}>
        {showPriorityBadge && (
          <div
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 text-[0.6875rem] font-bold uppercase leading-tight tracking-[0.12em] text-[#0A0F1C]",
              compact ? "mb-1 py-1" : "mb-4 px-3 py-1 text-xs tracking-[0.14em]",
            )}
          >
            <ShieldCheck className={cn("text-emerald-600", compact ? "h-3 w-3" : "h-3.5 w-3.5")} />
            Priority response
          </div>
        )}
        <h3 className={cn("text-2xl font-extrabold tracking-tight text-[#0A0F1C] sm:text-3xl", dark && "text-white")}>
          {title}
        </h3>
        <p
          className={cn(
            compact ? "mt-0.5 text-sm leading-5" : "mt-3 text-sm leading-6",
            dark ? "text-white/70" : "text-[#0A0F1C]",
          )}
        >
          {description}
        </p>
      </div>

      <div className="relative grid gap-4 sm:grid-cols-2">
        {/* Contact Details */}
        <div className="sm:col-span-2">
          <h4
            className={cn(
              "text-xs font-bold uppercase tracking-[0.16em] text-[#0A0F1C]/60 mb-3",
              dark && "text-white/50",
            )}
          >
            Contact Details
          </h4>
        </div>

        <FormField
          label="Full Name"
          required
          id={`${idPrefix}-name`}
          name="name"
        >
          <input
            id={`${idPrefix}-name`}
            name="name"
            required
            placeholder="Your full name"
            className={cn(inputBase, inputHeight, compact ? "px-3" : "px-4 py-3.5")}
          />
        </FormField>
        <FormField
          label="Work Email"
          required
          id={`${idPrefix}-email`}
          name="email"
        >
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            placeholder="name@company.com"
            className={cn(inputBase, inputHeight, compact ? "px-3" : "px-4 py-3.5")}
          />
        </FormField>
        <FormField
          label="Phone Number"
          required
          id={`${idPrefix}-phone`}
          name="phone"
        >
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            required
            placeholder="+91 98765 43210"
            className={cn(inputBase, inputHeight, compact ? "px-3" : "px-4 py-3.5")}
          />
        </FormField>
        <FormField
          label="Company Name"
          id={`${idPrefix}-company`}
          name="company"
        >
          <input
            id={`${idPrefix}-company`}
            name="company"
            placeholder="Company or organization"
            className={cn(inputBase, inputHeight, compact ? "px-3" : "px-4 py-3.5")}
          />
        </FormField>

        {showServiceField && (
          <FormField
            label="Service Required"
            required
            id={`${idPrefix}-service`}
            name="service"
            colSpan
          >
            <select
              id={`${idPrefix}-service`}
              name="service"
              required
              defaultValue=""
              className={cn(inputBase, inputHeight, compact ? "px-3" : "px-4 py-3.5")}
            >
              <option value="" disabled>
                Select service
              </option>
              {serviceFormOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </FormField>
        )}

        {showPreferredContact && (
          <FormField
            label="Preferred Contact Method"
            id={`${idPrefix}-contact-method`}
            name="preferredContactMethod"
            colSpan
          >
            <select
              id={`${idPrefix}-contact-method`}
              name="preferredContactMethod"
              className={cn(inputBase, inputHeight, compact ? "px-3" : "px-4 py-3.5")}
              defaultValue=""
            >
              <option value="" disabled>
                Choose method
              </option>
              {contactMethodOptions.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
          </FormField>
        )}

        <FormField label="Project Requirements" id={`${idPrefix}-message`} name="message" colSpan>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={3}
            placeholder={"Cloud, DevOps, Security, AI or Digital Marketing.\nTell Us, Trust Us."}
            className={cn(
              inputBase,
              inputHeight,
              "!h-auto !max-h-none !min-h-[88px] resize-none py-2.5 leading-snug",
              compact ? "px-3" : "px-4",
            )}
          />
        </FormField>
      </div>

      <Button
        type="submit"
        disabled={state === "submitting"}
        size={consultation ? "lg" : compact ? "sm" : "default"}
        className={cn("w-full", compact ? "mt-2" : "mt-8")}
      >
        {state === "submitting" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ArrowRight className="h-4 w-4" />
        )}
        {submitLabel}
      </Button>

      {message && (
        <p
          className={cn(
            "rounded-2xl border text-sm text-[#0A0F1C]",
            compact ? "mt-2 px-3 py-1.5" : "mt-4 px-4 py-3",
            state === "success" ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50",
          )}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
}
