import { NextResponse } from "next/server";

const recipientEmail = "Jkuroko@gmail.com";
const fallbackSenderEmail = "Jkuroko@gmail.com";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
};

type ContactField = "name" | "email" | "subject" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

const fieldLimits: Record<ContactField, number> = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5_000,
};

function isValidEmail(value: string) {
  if (
    value.length > fieldLimits.email ||
    /[\s<>()[\]\\,;:"\u0000-\u001f\u007f]/.test(value)
  ) {
    return false;
  }

  const parts = value.split("@");
  if (parts.length !== 2) return false;

  const [local, domain] = parts;
  if (
    !local ||
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..")
  ) {
    return false;
  }

  const labels = domain.split(".");
  return (
    labels.length >= 2 &&
    labels.every(
      (label) =>
        label.length > 0 &&
        label.length <= 63 &&
        /^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(label),
    )
  );
}

function hasUnsafeControlCharacters(value: string) {
  return /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);
}

function isContactPayload(value: unknown): value is ContactPayload {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateContactPayload(payload: ContactPayload) {
  const fields: Record<ContactField, string> = {
    name: typeof payload.name === "string" ? payload.name.trim() : "",
    email: typeof payload.email === "string" ? payload.email.trim() : "",
    subject: typeof payload.subject === "string" ? payload.subject.trim() : "",
    message: typeof payload.message === "string" ? payload.message.trim() : "",
  };
  const errors: ContactErrors = {};

  if (!fields.name) errors.name = "Enter your name.";
  else if (fields.name.length > fieldLimits.name) {
    errors.name = "Name must be 100 characters or fewer.";
  } else if (hasUnsafeControlCharacters(fields.name)) {
    errors.name = "Name contains unsupported characters.";
  }

  if (!fields.email) errors.email = "Enter your email address.";
  else if (!isValidEmail(fields.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.subject) errors.subject = "Enter a subject.";
  else if (fields.subject.length > fieldLimits.subject) {
    errors.subject = "Subject must be 150 characters or fewer.";
  } else if (
    /[\r\n]/.test(fields.subject) ||
    hasUnsafeControlCharacters(fields.subject)
  ) {
    errors.subject = "Subject contains unsupported characters.";
  }

  if (!fields.message) errors.message = "Enter a message.";
  else if (fields.message.length > fieldLimits.message) {
    errors.message = "Message must be 5,000 characters or fewer.";
  } else if (hasUnsafeControlCharacters(fields.message)) {
    errors.message = "Message contains unsupported characters.";
  }

  return { fields, errors };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  const mediaType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
  if (mediaType !== "application/json") {
    return NextResponse.json(
      { message: "Request must use JSON.", errors: {} },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12_000) {
    return NextResponse.json(
      { message: "The submitted message is too large.", errors: {} },
      { status: 413 },
    );
  }

  if (!request.body) {
    return NextResponse.json(
      { message: "Please submit a valid contact message.", errors: {} },
      { status: 400 },
    );
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  console.log("");
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > 12_000) {
        await reader.cancel();
        return NextResponse.json(
          { message: "The submitted message is too large.", errors: {} },
          { status: 413 },
        );
      }
      chunks.push(value);
    }
  } catch (error) {
    console.error(
      "Contact request body could not be read.",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { message: "Could not read the request. Please try again.", errors: {} },
      { status: 400 },
    );
  }

  const requestBytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    requestBytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let payload: unknown;
  try {
    payload = JSON.parse(new TextDecoder().decode(requestBytes));
  } catch {
    return NextResponse.json(
      { message: "Request body must contain valid JSON.", errors: {} },
      { status: 400 },
    );
  }

  if (!isContactPayload(payload)) {
    return NextResponse.json(
      { message: "Please submit a valid contact message.", errors: {} },
      { status: 400 },
    );
  }

  const contactPayload = payload;
  if (
    typeof contactPayload.company === "string" &&
    contactPayload.company.trim()
  ) {
    return NextResponse.json({ message: "Message sent." });
  }

  const { fields, errors } = validateContactPayload(contactPayload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        message: "Please correct the highlighted fields and try again.",
        errors,
      },
      { status: 400 },
    );
  }
  const { name, email, subject, message } = fields;

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error("Contact form unavailable: BREVO_API_KEY is not configured.");
    return NextResponse.json(
      {
        message:
          "The contact form is temporarily unavailable. Please email directly.",
        errors: {},
      },
      { status: 503 },
    );
  }

  const senderEmail = process.env.BREVO_SENDER_EMAIL || fallbackSenderEmail;
  if (!isValidEmail(senderEmail)) {
    console.error("Contact form unavailable: BREVO_SENDER_EMAIL is invalid.");
    return NextResponse.json(
      {
        message:
          "The contact form is temporarily unavailable. Please email directly.",
        errors: {},
      },
      { status: 503 },
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br>");

  let brevoResponse: Response;
  try {
    brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: { email: senderEmail, name: "Kuroko Joy Portfolio" },
        to: [{ email: recipientEmail, name: "Kuroko Joy" }],
        replyTo: { email, name },
        subject: `Portfolio contact: ${subject}`,
        textContent: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        htmlContent: `<h2>New portfolio contact message</h2><p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p><p><strong>Subject:</strong> ${safeSubject}</p><p>${safeMessage}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return NextResponse.json(
        {
          message: "Email delivery took too long. Please try again.",
          errors: {},
        },
        { status: 504 },
      );
    }

    console.error(
      "Brevo contact delivery request failed.",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      {
        message:
          "Could not send your message. Please try again or email directly.",
        errors: {},
      },
      { status: 502 },
    );
  }

  if (!brevoResponse.ok) {
    console.error(
      `Brevo rejected contact message with HTTP ${brevoResponse.status}.`,
    );

    if (brevoResponse.status === 401) {
      return NextResponse.json(
        {
          message:
            "Email delivery is not authorized. Check that BREVO_API_KEY is an active Brevo API key.",
          errors: {},
        },
        { status: 503 },
      );
    }

    if (brevoResponse.status === 403) {
      return NextResponse.json(
        {
          message:
            "Brevo denied this send. Check that the configured sender is verified and allowed to send.",
          errors: {},
        },
        { status: 503 },
      );
    }

    if (brevoResponse.status === 429) {
      return NextResponse.json(
        {
          message: "The contact service is busy. Please try again shortly.",
          errors: {},
        },
        { status: 503 },
      );
    }

    if (brevoResponse.status >= 400 && brevoResponse.status < 500) {
      return NextResponse.json(
        {
          message:
            "Brevo rejected the message. Check the sender configuration and try again.",
          errors: {},
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        message:
          "Could not send your message. Please try again or email directly.",
        errors: {},
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    message: "Thanks for reaching out. Your message has been sent.",
  });
}
