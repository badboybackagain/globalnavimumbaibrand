"use client";

import React, { useId, useRef, useState } from "react";

interface LeadFormProps {
  variant?: "modal" | "inline";
  onSuccess?: () => void;
}

interface FormValues {
  fullName: string;
  mobile: string;
  email: string;
  message: string;
  consent: boolean;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  mobile: "",
  email: "",
  message: "",
  consent: true,
};

function validateValues(values: FormValues): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  const stripped = values.mobile.replace(/[\s\-()]/g, "");
  const digitsOnly = stripped.replace(/^\+/, "");
  const isAllSame = /^(\d)\1+$/.test(digitsOnly);
  if (!/^\d{10,15}$/.test(digitsOnly) || isAllSame) {
    errors.mobile = "Please enter a valid 10-digit mobile number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.consent) {
    errors.consent = "Please accept the consent checkbox to proceed.";
  }
  return errors;
}

export function LeadForm({
  variant = "modal",
  onSuccess,
}: LeadFormProps) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "local-preview" | "submitted" | "error"
  >("idle");
  const [statusMsg, setStatusMsg] = useState<string>("");

  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT?.trim();

  const handleChange = (field: keyof FormValues, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateValues(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = (["fullName", "mobile", "email", "consent"] as const).find(
        (k) => nextErrors[k]
      );
      if (firstKey) {
        const target = formRef.current?.querySelector<HTMLElement>(
          `[name="${firstKey}"]`
        );
        target?.focus();
      }
      return;
    }

    setStatus("submitting");
    setStatusMsg("");

    const params =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search)
        : null;
    const trimmedMsg = values.message.trim();
    const cleanPhone = values.mobile.replace(/\D/g, "").slice(-10);
    const refId = `GNM-${Date.now().toString(36).toUpperCase()}`;

    const payload = {
      name: values.fullName.trim(),
      phone: cleanPhone,
      email: values.email.trim(),
      source: "Brand Website",
      referenceId: refId,
      ...(trimmedMsg
        ? { Message: `${trimmedMsg} | Ref: ${refId} | Source: Brand Website` }
        : {}),
      ...(params?.get("utm_source")
        ? { utm_source: params.get("utm_source") }
        : {}),
      ...(params?.get("utm_medium")
        ? { utm_medium: params.get("utm_medium") }
        : {}),
      ...(params?.get("utm_campaign")
        ? { utm_campaign: params.get("utm_campaign") }
        : {}),
      ...(params?.get("utm_content")
        ? { utm_content: params.get("utm_content") }
        : {}),
      ...(params?.get("utm_term") ? { utm_term: params.get("utm_term") } : {}),
      consent: values.consent,
      submittedAt: new Date().toISOString(),
    };

    if (!endpoint) {
      await new Promise((r) => setTimeout(r, 350));
      setStatus("local-preview");
      setStatusMsg(
        "Local Testing Mode: Your Enquiry passed validation locally. Configure NEXT_PUBLIC_LEAD_ENDPOINT to connect a live CRM or webhook."
      );
      setValues(INITIAL_VALUES);
      onSuccess?.();
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error(`Submission failed (${res.status})`);
      }
      setStatus("submitted");
      setStatusMsg(
        "Thank you. Your enquiry has been received. Our team will connect with you shortly."
      );
      setValues(INITIAL_VALUES);
      onSuccess?.();
    } catch {
      setStatus("error");
      setStatusMsg(
        "Unable to submit right now. Please check your connection and try again."
      );
    }
  };

  if (status === "submitted" || status === "local-preview") {
    return (
      <div
        role="status"
        className={`font-futura-medium border ${
          status === "local-preview"
            ? "border-[#f6851f]/55 bg-[#fef1ea]/70"
            : "border-[#f6851f] bg-[#fef1ea]/45"
        } p-5 sm:p-6 text-[#414143] space-y-3`}
      >
        <div className="text-[13px] uppercase tracking-[0.16em] text-[#f6851f]">
          {status === "local-preview"
            ? "Local Testing Mode — Validated"
            : "Enquiry Received"}
        </div>
        <p className="text-[15px] sm:text-base leading-[1.55]">{statusMsg}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setStatusMsg("");
          }}
          className="inline-flex items-center justify-center px-5 py-2.5 bg-[#f6851f] text-white text-[13px] uppercase tracking-[0.15em] hover:bg-[#d43f27] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className={`font-futura-medium ${variant === "modal" ? "space-y-3.5" : "space-y-4"}`}
    >
      {status === "error" && (
        <div
          role="alert"
          className="p-3.5 border border-[#d43f27] bg-[#d43f27]/10 text-[#d43f27] text-sm leading-relaxed"
        >
          {statusMsg}
        </div>
      )}

      <div>
        <label
          htmlFor={`${uid}-name`}
          className="block text-[13px] uppercase tracking-[0.12em] text-[#414143] mb-1.5"
        >
          Full Name <span className="text-[#f6851f]">*</span>
        </label>
        <input
          id={`${uid}-name`}
          name="fullName"
          type="text"
          required
          autoComplete="name"
          value={values.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          placeholder="Enter your full name"
          aria-invalid={Boolean(errors.fullName)}
          className="w-full px-3.5 py-2.5 text-base text-[#231f20] bg-white border border-[#cecfd1] focus:border-[#f6851f] focus:outline-none transition-colors"
        />
        {errors.fullName && (
          <p role="alert" className="mt-1.5 text-[13px] text-[#d43f27]">
            {errors.fullName}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        <div>
          <label
            htmlFor={`${uid}-mobile`}
            className="block text-[13px] uppercase tracking-[0.12em] text-[#414143] mb-1.5"
          >
            Mobile Number <span className="text-[#f6851f]">*</span>
          </label>
          <input
            id={`${uid}-mobile`}
            name="mobile"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            value={values.mobile}
            onChange={(e) => handleChange("mobile", e.target.value)}
            placeholder="e.g. 9876543210"
            aria-invalid={Boolean(errors.mobile)}
            className="w-full px-3.5 py-2.5 text-base text-[#231f20] bg-white border border-[#cecfd1] focus:border-[#f6851f] focus:outline-none transition-colors"
          />
          {errors.mobile && (
            <p role="alert" className="mt-1.5 text-[13px] text-[#d43f27]">
              {errors.mobile}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${uid}-email`}
            className="block text-[13px] uppercase tracking-[0.12em] text-[#414143] mb-1.5"
          >
            Email Address <span className="text-[#f6851f]">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full px-3.5 py-2.5 text-base text-[#231f20] bg-white border border-[#cecfd1] focus:border-[#f6851f] focus:outline-none transition-colors"
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-[13px] text-[#d43f27]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${uid}-message`}
          className="block text-[13px] uppercase tracking-[0.12em] text-[#414143] mb-1.5"
        >
          Message / Requirement{" "}
          <span className="text-[#515254] normal-case">(Optional)</span>
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={variant === "modal" ? 2 : 3}
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="How can our team assist you?"
          className="w-full px-3.5 py-2.5 text-base text-[#231f20] bg-white border border-[#cecfd1] focus:border-[#f6851f] focus:outline-none transition-colors resize-none"
        />
      </div>

      <div>
        <label className="flex items-start gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => handleChange("consent", e.target.checked)}
            className="mt-1 h-4 w-4 accent-[#f6851f] shrink-0"
          />
          <span className="text-[13px] sm:text-sm text-[#515254] leading-[1.5]">
            I authorize Today (Bhadresh &amp; Bhavesh Group) and Prachar
            Developers to contact me with project updates and information
            regarding Global Navi Mumbai.
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1.5 text-[13px] text-[#d43f27]">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full py-3 px-6 bg-[#f6851f] hover:bg-[#d43f27] disabled:opacity-60 text-white font-futura-medium uppercase text-sm tracking-[0.16em] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
      >
        {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
