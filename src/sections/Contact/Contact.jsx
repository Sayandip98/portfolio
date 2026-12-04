import React from "react";
import SectionHeader from "../../components/common/SectionHeader";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import "./Contact.css";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-wrapper contact-section"
      aria-label="Contact and Inquiries"
    >
      <div className="container">
        <SectionHeader
          tag="05. Contact"
          title="Let's Build Something"
          highlight="Exceptional Together."
          description="Whether you have an engineering role, collaborative project idea, or wish to discuss full-stack web architecture and scalable systems, my inbox is open."
        />

        <div className="contact-layout">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
