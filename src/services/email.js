import emailjs from "@emailjs/browser";

// Phase 4: EmailJS configuration comes from environment variables only.
// Set these in Vercel (Production + Preview) and in a local .env file
// (see .env.example). No identifiers are hardcoded in source.
// NOTE: VITE_* values are embedded in the client bundle at build time —
// they are configuration, not secrets. Protect the account in the
// EmailJS dashboard: rotate the exposed key, restrict allowed origins
// to the live site, and enable MFA before deploying this change.
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const isEmailConfigured = Boolean(serviceId && templateId && publicKey);

export async function sendContactMessage(formElement) {
  if (!isEmailConfigured) {
    const error = new Error("Email service is not configured.");
    error.text = "Email service is not configured.";
    throw error;
  }
  return emailjs.sendForm(serviceId, templateId, formElement, {
    publicKey,
  });
}
