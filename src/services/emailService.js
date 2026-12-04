import { EMAILJS_API_URL, getEmailConfig } from "../constants/config.js";
import { personalInfo } from "../data/socialLinks.js";

const REQUEST_TIMEOUT_MS = 12000;

async function fetchWithTimeout(url, options, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function sendContactEmail(payload, config = getEmailConfig()) {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const subject = payload.subject.trim() || `Inquiry from ${name} via Portfolio`;
  const message = payload.message.trim();

  const hasEmailJsConfig =
    Boolean(config.emailjsServiceId) &&
    Boolean(config.emailjsTemplateId) &&
    Boolean(config.emailjsPublicKey);

  if (hasEmailJsConfig) {
    const response = await fetchWithTimeout(EMAILJS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        service_id: config.emailjsServiceId,
        template_id: config.emailjsTemplateId,
        user_id: config.emailjsPublicKey,
        template_params: {
          from_name: name,
          from_email: email,
          reply_to: email,
          subject,
          message,
          to_name: personalInfo.name,
          to_email: personalInfo.email
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      throw new Error(errorText || `EmailJS request failed with status ${response.status}.`);
    }

    return { provider: "emailjs" };
  }

  if (config.contactApiUrl) {
    const response = await fetchWithTimeout(config.contactApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        toEmail: personalInfo.email
      })
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || data.message || `API request failed with status ${response.status}.`);
    }

    return { provider: "custom-api" };
  }

  throw new Error(
    "Email service is not configured yet. Please set EmailJS or Contact API environment variables, or send directly via your email client."
  );
}
