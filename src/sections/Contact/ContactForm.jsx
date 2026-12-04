import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { personalInfo } from "../../data/socialLinks";
import { sendContactEmail } from "../../services/emailService";
import { copyToClipboard } from "../../utils/clipboard";
import { validateContactForm } from "../../utils/validation";

const INITIAL_FORM_STATE = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedMessage, setCopiedMessage] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await sendContactEmail(formData);
      setFormData(INITIAL_FORM_STATE);
      setSubmissionStatus("success");
    } catch (err) {
      const fallbackError =
        err?.name === "AbortError"
          ? "Request timed out while sending your message. Please try again or use your email client below."
          : err?.message || "Failed to send message. Please try again or use your email client below.";
      setErrorMessage(fallbackError);
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLaunchMailClient = () => {
    const subject = encodeURIComponent(formData.subject.trim() || `Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Sayandip,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()} (${formData.email.trim()})`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyPreparedMessage = async () => {
    try {
      const textToCopy = `To: ${personalInfo.email}\nSubject: ${
        formData.subject.trim() || "Portfolio Inquiry"
      }\nFrom: ${formData.name.trim()} (${formData.email.trim()})\n\n${formData.message.trim()}`;
      await copyToClipboard(textToCopy);
      setCopiedMessage(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedMessage(false), 2500);
    } catch (err) {
      console.error("Clipboard copy message failed:", err);
    }
  };

  const handleReset = () => {
    setSubmissionStatus(null);
    setErrorMessage("");
    setErrors({});
    setFormData(INITIAL_FORM_STATE);
  };

  return (
    <motion.div
      className="contact-form-col"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="contact-form-card card-base">
        <h3 className="form-card-title">Send a Direct Message</h3>
        <p className="form-card-subtitle">
          Fill out the details below. This form directly delivers your message to my inbox.
        </p>

        {submissionStatus === "success" ? (
          <div className="form-success-container" role="status" aria-live="polite">
            <div className="success-icon-box">
              <CheckCircle2 size={32} />
            </div>
            <h4 className="success-title">Message Delivered Successfully!</h4>
            <p className="success-desc">
              Thank you! Your inquiry has been sent directly to{" "}
              <strong>{personalInfo.email}</strong>. I will review it and reply as soon as
              possible.
            </p>

            <div className="success-actions">
              <button type="button" className="btn btn-primary" onClick={handleReset}>
                <span>Send Another Message</span>
              </button>
            </div>
          </div>
        ) : submissionStatus === "error" ? (
          <div className="form-success-container" role="alert">
            <div className="success-icon-box warning">
              <AlertCircle size={32} />
            </div>
            <h4 className="success-title">Unable to Send Message</h4>
            <p className="success-desc">
              {errorMessage} You can also send your prepared message directly using your mail app or
              copy it to your clipboard.
            </p>

            <div className="success-actions">
              <button type="button" className="btn btn-primary" onClick={handleLaunchMailClient}>
                <span>Open in Mail Client</span>
                <Send size={16} />
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyPreparedMessage}
              >
                <span>{copiedMessage ? "✓ Copied to Clipboard!" : "Copy Prepared Message"}</span>
              </button>

              <button
                type="button"
                className="btn btn-outline-cyan"
                onClick={() => setSubmissionStatus(null)}
              >
                <span>Back to Form</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="contact-form">
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Your Name <span className="req">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="e.g. Alex Rivera"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-input ${errors.name ? "input-error" : ""}`}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  disabled={isSubmitting}
                  required
                />
                {errors.name && (
                  <span id="name-error" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Your Email <span className="req">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? "input-error" : ""}`}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  disabled={isSubmitting}
                  required
                />
                {errors.email && (
                  <span id="email-error" className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject" className="form-label">
                Subject / Topic
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="e.g. Full-Stack Developer Role / Project Inquiry"
                value={formData.subject}
                onChange={handleChange}
                className="form-input"
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Your Message <span className="req">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                className={`form-input textarea-input ${errors.message ? "input-error" : ""}`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                disabled={isSubmitting}
                required
              />
              {errors.message && (
                <span id="message-error" className="field-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary submit-btn"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? (
                <span>Sending Message...</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={16} />
                </>
              )}
            </button>

            <div className="form-footer-actions">
              <button type="button" onClick={handleLaunchMailClient} className="form-mail-link">
                <Mail size={13} />
                <span>Or send directly via your email client</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </motion.div>
  );
}
