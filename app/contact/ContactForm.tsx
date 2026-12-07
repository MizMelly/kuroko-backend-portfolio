"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type ContactResponse = {
  message: string;
  errors?: Partial<Record<ContactField, string>>;
};

type ContactField = "name" | "email" | "subject" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

function isContactResponse(value: unknown): value is ContactResponse {
  if (!value || typeof value !== "object") return false;
  const result = value as Record<string, unknown>;
  if (typeof result.message !== "string") return false;
  if (result.errors === undefined) return true;
  if (!result.errors || typeof result.errors !== "object" || Array.isArray(result.errors)) {
    return false;
  }

  const allowedFields: string[] = ["name", "email", "subject", "message"];
  return Object.entries(result.errors).every(
    ([field, message]) => allowedFields.includes(field) && typeof message === "string",
  );
}

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    message: string;
    isError: boolean;
  } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});

  function clearFieldError(field: ContactField) {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setStatus((current) => (current?.isError ? null : current));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const values: Record<ContactField, string> = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };
    const localErrors: ContactErrors = {};
    if (!values.name) localErrors.name = "Enter your name.";
    else if (values.name.length > 100) {
      localErrors.name = "Name must be 100 characters or fewer.";
    }

    if (!values.email) localErrors.email = "Enter your email address.";
    else if (
      values.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
    ) {
      localErrors.email = "Enter a valid email address.";
    }

    if (!values.subject) localErrors.subject = "Enter a subject.";
    else if (values.subject.length > 150) {
      localErrors.subject = "Subject must be 150 characters or fewer.";
    }

    if (!values.message) localErrors.message = "Enter a message.";
    else if (values.message.length > 5_000) {
      localErrors.message = "Message must be 5,000 characters or fewer.";
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setStatus({
        message: "Please complete the highlighted fields.",
        isError: true,
      });
      return;
    }

    setIsSending(true);
    setStatus(null);
    setFieldErrors({});
    const payload = {
      ...values,
      company: formData.get("company"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000),
      });

      const body: unknown = await response.json().catch(() => null);
      const result = isContactResponse(body) ? body : null;

      if (!response.ok) {
        const errors = result?.errors ?? {};
        setFieldErrors(errors);
        setStatus({
          message:
            result?.message ??
            "Could not send your message. Please try again or email directly.",
          isError: true,
        });
        return;
      }

      if (!result) {
        setStatus({
          message: "The server returned an unexpected response. Please try again.",
          isError: true,
        });
        return;
      }

      setStatus({ message: result.message, isError: false });
      form.reset();
    } catch (error) {
      setStatus({
        message:
          error instanceof Error && error.name === "TimeoutError"
            ? "The request timed out. Please try again or email directly."
            : "Could not reach the server. Please try again or email directly.",
        isError: true,
      });
    } finally {
      setIsSending(false);
    }
  }

  function fieldError(field: ContactField) {
    return fieldErrors[field] ? (
      <span className="contact-field-error" id={`${field}-error`}>
        {fieldErrors[field]}
      </span>
    ) : null;
  }

  return (
    <form className="contact-page-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label>
          Name
          <input
            type="text"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            maxLength={100}
            required
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            onChange={() => clearFieldError("name")}
          />
          {fieldError("name")}
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            onChange={() => clearFieldError("email")}
          />
          {fieldError("email")}
        </label>
      </div>
      <label>
        Subject
        <input
          type="text"
          name="subject"
          placeholder="What would you like to discuss?"
          maxLength={150}
          required
          aria-invalid={!!fieldErrors.subject}
          aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
          onChange={() => clearFieldError("subject")}
        />
        {fieldError("subject")}
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={5}
          placeholder="Your message..."
          maxLength={5_000}
          required
          aria-invalid={!!fieldErrors.message}
          aria-describedby={fieldErrors.message ? "message-error" : undefined}
          onChange={() => clearFieldError("message")}
        />
        {fieldError("message")}
      </label>
      <div className="contact-form-honeypot" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="contact-page-submit" type="submit" disabled={isSending}>
        {isSending ? "Sending..." : "Send message"}
        <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {status ? (
        <p
          className={`contact-form-status${status.isError ? " is-error" : " is-success"}`}
          role={status.isError ? "alert" : "status"}
        >
          {status.message}
        </p>
      ) : null}
      <a className="contact-page-email-link" href="mailto:Jkuroko@gmail.com">
        Send an email instead
        <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </form>
  );
}
