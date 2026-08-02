import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import { siteInfo } from "../../data/siteInfo";
import { isRequired, isValidEmail } from "../../utils/validators";

const emptyForm = { name: "", email: "", message: "" };

// Note: no working hours or Google Maps embed are published on the
// existing site, so neither is included here — only real, verifiable
// contact details are used.
export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!isRequired(form.name)) next.name = "Name is required.";
    if (!isRequired(form.email)) {
      next.email = "Email address is required.";
    } else if (!isValidEmail(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!isRequired(form.message)) next.message = "Please add a short message.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
      setForm(emptyForm);
    }
  };

  const fieldClass = (hasError) =>
    `w-full rounded-xl border bg-cream-50 px-4 py-3.5 text-sm text-ink-900 outline-none transition-all placeholder:text-ink-500/50 ${
      hasError
        ? "border-red-400 ring-4 ring-red-100"
        : "border-navy-900/10 focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-400/15"
    }`;

  const contactDetails = [
    {
      icon: MapPin,
      label: "Address",
      value: siteInfo.address,
      href: `https://www.google.com/maps/search/${encodeURIComponent(
        siteInfo.address
      )}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: siteInfo.phoneDisplay,
      href: `tel:${siteInfo.phone}`,
    },
    {
      icon: Mail,
      label: "Email",
      value: siteInfo.emailPrimary,
      href: `mailto:${siteInfo.emailPrimary}`,
    },
  ];

  return (
    <section id="contact" className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title="We'd Love to Hear From You"
          description="Reach out with any questions about admissions, academics, or campus life — our team is happy to help."
        />

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Address" ? "_blank" : undefined}
                  rel={item.label === "Address" ? "noopener noreferrer" : undefined}
                  className="premium-shadow group flex items-start gap-4 rounded-2xl border border-navy-900/7 bg-cream-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/30"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-gold-400 transition-transform group-hover:-rotate-3">
                    <Icon size={19} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-ink-500">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-sm font-medium text-navy-900">
                      {item.value}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>

          <div className="premium-shadow rounded-[2rem] border border-navy-900/7 bg-white p-6 sm:p-9 lg:col-span-3">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center"
                >
                  <CheckCircle2 size={44} className="text-navy-700" />
                  <h3 className="text-lg font-bold text-navy-900">
                    Message Sent!
                  </h3>
                  <p className="max-w-xs text-sm text-ink-500">
                    Thanks for reaching out — we'll get back to you at the
                    email you provided.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-2"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-medium text-ink-700"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={handleChange("name")}
                        placeholder="Enter your name"
                        className={fieldClass(errors.name)}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-medium text-ink-700"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        placeholder="you@example.com"
                        className={fieldClass(errors.email)}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-medium text-ink-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange("message")}
                      placeholder="How can we help?"
                      className={fieldClass(errors.message)}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                    )}
                  </div>

                  <Button type="submit" variant="primary" className="self-start">
                    Send Message
                    <Send size={17} />
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
