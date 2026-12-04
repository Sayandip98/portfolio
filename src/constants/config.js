import { navigationLinks, personalInfo } from "../data/socialLinks.js";

export const RESUME_URL = personalInfo.resumePath;
export const RESUME_FILENAME = "Sayandip_Kundu_Resume.pdf";
export const SECTION_IDS = navigationLinks.map((link) => link.href.replace(/^#/, ""));

export const EMAILJS_API_URL = "https://api.emailjs.com/api/v1.0/email/send";

function readEnvValue(value) {
  const trimmed = value?.trim() || "";
  if (!trimmed || trimmed.startsWith("your_emailjs_")) return "";
  return trimmed;
}

export function getEmailConfig(env = import.meta.env) {
  return {
    emailjsServiceId: readEnvValue(env?.VITE_EMAILJS_SERVICE_ID),
    emailjsTemplateId: readEnvValue(env?.VITE_EMAILJS_TEMPLATE_ID),
    emailjsPublicKey: readEnvValue(env?.VITE_EMAILJS_PUBLIC_KEY),
    contactApiUrl: readEnvValue(env?.VITE_CONTACT_API_URL)
  };
}
