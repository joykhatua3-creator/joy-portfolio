import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "./Button";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field for spam protection
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please add a short subject.";
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = "Please enter a message (at least 15 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silent drop if honeypot was filled by a bot
    if (form.website.trim() !== "") {
      setStatus("success");
      setFeedback("Thank you for reaching out!");
      setForm(initialState);
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback("");

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error("Submission failed");
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setStatus("success");
      setFeedback(
        endpoint
          ? "Message sent successfully. I will get back to you soon."
          : "Message validated! Configure VITE_FORMSPREE_ENDPOINT in .env to forward submissions directly to your inbox."
      );
      setForm(initialState);
    } catch {
      setStatus("error");
      setFeedback("Could not send your message right now. Please email hello@devfolio.dev directly.");
    }
  };

  const inputBase =
    "w-full min-h-[44px] rounded-[10px] bg-[#0B1120] border border-[#273449] px-4 py-2.5 text-sm sm:text-base text-[#F1F5F9] placeholder:text-[#A5B4C8]/60 focus:outline-none focus:border-[#63D6A5] focus:ring-1 focus:ring-[#63D6A5] transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-6 sm:p-8 space-y-5"
    >
      {/* Anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#F1F5F9] mb-2">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Alex Morgan"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            className={inputBase}
          />
          {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#F1F5F9] mb-2">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="alex@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className={inputBase}
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium text-[#F1F5F9] mb-2">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Full-Stack Role / Freelance Inquiry"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          aria-invalid={Boolean(errors.subject)}
          className={inputBase}
        />
        {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#F1F5F9] mb-2">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about the role, project scope, or timeline..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          className={`${inputBase} resize-y min-h-[132px]`}
        />
        {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-[10px] bg-[#63D6A5]/10 border border-[#63D6A5]/40 p-3.5 text-sm text-[#63D6A5]"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[10px] bg-rose-500/10 border border-rose-500/40 p-3.5 text-sm text-rose-300"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}
