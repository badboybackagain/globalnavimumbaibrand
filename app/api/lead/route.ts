import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  enqueueSubmission,
  updateSubmissionWebhook,
  type StoredSubmission,
} from "@/lib/submissionsStore";

interface LeadRequestBody {
  name?: string;
  fullName?: string;
  phone?: string;
  mobile?: string;
  email?: string;
  message?: string;
  Message?: string;
  rawMessage?: string;
  source?: string;
  referenceId?: string;
  consent?: boolean;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  submittedAt?: string;
}

export async function POST(req: Request) {
  let body: LeadRequestBody;
  try {
    body = (await req.json()) as LeadRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = String(body.name || body.fullName || "").trim();
  const rawPhone = String(body.phone || body.mobile || "").trim();
  const phone = rawPhone.replace(/\D/g, "").slice(-10);
  const email = String(body.email || "").trim();
  const userMessage = String(body.rawMessage || body.message || body.Message || "").trim();
  const source = String(body.source || "Brand Website").trim() || "Brand Website";
  const referenceId =
    String(body.referenceId || "").trim() ||
    `GNM-${Date.now().toString(36).toUpperCase()}`;

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid full name." },
      { status: 400 }
    );
  }
  if (!/^\d{10}$/.test(phone) || /^(\d)\1+$/.test(phone)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid 10-digit mobile number." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }
  if (body.consent === false) {
    return NextResponse.json(
      { ok: false, error: "Consent is required to submit." },
      { status: 400 }
    );
  }

  const entry: StoredSubmission = {
    id: crypto.randomUUID(),
    referenceId,
    name,
    phone,
    email,
    message: userMessage,
    source,
    ...(body.utm_source ? { utm_source: String(body.utm_source) } : {}),
    ...(body.utm_medium ? { utm_medium: String(body.utm_medium) } : {}),
    ...(body.utm_campaign ? { utm_campaign: String(body.utm_campaign) } : {}),
    ...(body.utm_content ? { utm_content: String(body.utm_content) } : {}),
    ...(body.utm_term ? { utm_term: String(body.utm_term) } : {}),
    webhookStatus: "not_configured",
    submittedAt: body.submittedAt || new Date().toISOString(),
  };

  await enqueueSubmission(entry);

  const webhookUrl =
    process.env.LEAD_WEBHOOK_URL?.trim() ||
    process.env.NEXT_PUBLIC_LEAD_ENDPOINT?.trim();

  if (webhookUrl) {
    const webhookPayload = {
      name,
      phone,
      email,
      source,
      referenceId,
      ...(userMessage
        ? { Message: `${userMessage} | Ref: ${referenceId} | Source: ${source}` }
        : {}),
      ...(entry.utm_source ? { utm_source: entry.utm_source } : {}),
      ...(entry.utm_medium ? { utm_medium: entry.utm_medium } : {}),
      ...(entry.utm_campaign ? { utm_campaign: entry.utm_campaign } : {}),
      ...(entry.utm_content ? { utm_content: entry.utm_content } : {}),
      ...(entry.utm_term ? { utm_term: entry.utm_term } : {}),
      consent: true,
      submittedAt: entry.submittedAt,
    };

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(webhookPayload),
        signal: controller.signal,
      });
      clearTimeout(timer);

      const finalStatus = res.ok ? "sent" : "failed";
      await updateSubmissionWebhook(entry.id, finalStatus, res.status);
      return NextResponse.json({
        ok: true,
        id: entry.id,
        referenceId: entry.referenceId,
        webhookStatus: finalStatus,
      });
    } catch {
      await updateSubmissionWebhook(entry.id, "failed");
      return NextResponse.json({
        ok: true,
        id: entry.id,
        referenceId: entry.referenceId,
        webhookStatus: "failed",
      });
    }
  }

  return NextResponse.json({
    ok: true,
    id: entry.id,
    referenceId: entry.referenceId,
    webhookStatus: "not_configured",
  });
}
