"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";

interface ContactFormData {
  name: string;
  goal: string;
  email: string;
  website?: string; // Invisible honeypot field
  formLoadedAt?: number; // Client timestamp to detect instant bot submissions
}

interface ActionResult {
  success: boolean;
  error?: string;
}

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MIN_HUMAN_SUBMIT_MS = 1500;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// In-memory sliding window store per runtime instance
const rateLimitStore = new Map<string, number[]>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Prune stale keys periodically to keep memory bounded
  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recent);
      }
    }
  }

  const recentHits = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => ts > windowStart
  );

  if (recentHits.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recentHits);
    return false;
  }

  recentHits.push(now);
  rateLimitStore.set(ip, recentHits);
  return true;
}

async function getClientIp(): Promise<string> {
  const reqHeaders = await headers();
  const forwardedFor = reqHeaders.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  return (
    reqHeaders.get("cf-connecting-ip")?.trim() ||
    reqHeaders.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

export async function sendContactEmail(
  data: ContactFormData
): Promise<ActionResult> {
  // 1. Bot traps: silently succeed without touching SMTP
  if (typeof data.website === "string" && data.website.trim().length > 0) {
    return { success: true };
  }
  if (
    typeof data.formLoadedAt === "number" &&
    Number.isFinite(data.formLoadedAt) &&
    Date.now() - data.formLoadedAt < MIN_HUMAN_SUBMIT_MS
  ) {
    return { success: true };
  }

  // 2. Per-IP sliding-window rate limit
  const clientIp = await getClientIp();
  if (!checkRateLimit(clientIp)) {
    return {
      success: false,
      error:
        "Too many submissions. Please wait a few minutes or email info@dollyva.com directly.",
    };
  }

  // 3. Validate SMTP configuration
  const host = process.env.ZOHO_SMTP_HOST || "smtp.zoho.com";
  const port = Number.parseInt(process.env.ZOHO_SMTP_PORT || "465", 10);
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  const toEmail = process.env.CONTACT_FORM_TO;

  if (!user || !pass || !toEmail || Number.isNaN(port)) {
    console.error("Missing or invalid Zoho SMTP configuration.");
    return {
      success: false,
      error:
        "Email service is temporarily unavailable. Please email info@dollyva.com directly.",
    };
  }

  // 4. Strict input validation & length caps
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const goal = typeof data.goal === "string" ? data.goal.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";

  if (!name || !goal || !email) {
    return { success: false, error: "All form fields are required." };
  }
  if (name.length < 2 || name.length > 100) {
    return {
      success: false,
      error: "Please enter a name between 2 and 100 characters.",
    };
  }
  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (goal.length < 5 || goal.length > 2000) {
    return {
      success: false,
      error: "Please describe your project in 5 to 2,000 characters.",
    };
  }

  const safeHeaderName = sanitizeHeaderValue(name);
  const safeReplyTo = sanitizeHeaderValue(email);
  const safeHtmlName = escapeHtml(name);
  const safeHtmlEmail = escapeHtml(email);
  const safeHtmlGoal = escapeHtml(goal).replace(/\r?\n/g, "<br />");

  // 5. Send via Nodemailer with explicit network timeouts
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    auth: {
      user,
      pass,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Dollyva Contact Form" <${user}>`,
      to: toEmail,
      replyTo: safeReplyTo,
      subject: `New Lead from Dollyva: ${safeHeaderName}`,
      text: `New Lead Submission\n\nName: ${name}\nEmail: ${email}\nProject Goal: ${goal}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 8px;">
          <h2 style="color: #18181b; margin-top: 0; font-size: 20px; border-bottom: 1px solid #e4e4e7; padding-bottom: 10px;">New Contact Form Submission</h2>
          <p style="margin: 15px 0;"><strong>Name:</strong> ${safeHtmlName}</p>
          <p style="margin: 15px 0;"><strong>Email:</strong> <a href="mailto:${safeHtmlEmail}" style="color: #18181b; text-decoration: underline;">${safeHtmlEmail}</a></p>
          <p style="margin: 15px 0;"><strong>Project/Goal:</strong></p>
          <blockquote style="background: #f4f4f5; padding: 15px; border-left: 4px solid #18181b; margin: 0 0 20px 0; font-style: italic; border-radius: 4px;">
            &ldquo;${safeHtmlGoal}&rdquo;
          </blockquote>
          <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 20px 0;" />
          <p style="font-size: 11px; color: #71717a; margin-bottom: 0;">This email was sent automatically from dollyva.com contact form.</p>
        </div>
      `,
    });

    return { success: true };
  } catch (error: unknown) {
    console.error("Nodemailer SMTP Error:", error);
    return {
      success: false,
      error:
        "Unable to send your message right now. Please try again or email info@dollyva.com directly.",
    };
  }
}
