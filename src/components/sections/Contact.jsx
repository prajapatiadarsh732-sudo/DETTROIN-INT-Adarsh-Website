import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  User,
  MessageSquare,
  Loader2,
  Sparkles,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import { siteInfo } from "../../data/siteInfo";
import { isRequired, isValidEmail } from "../../utils/validators";

const emptyForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!isRequired(form.name)) next.name = "Your name is required.";
    if (!isRequired(form.email)) {
      next.email = "Email address is required.";
    } else if (!isValidEmail(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!isRequired(form.message)) next.message = "Please enter your message.";
    
    setErrors(next);

    if (Object.keys(next).length === 0) {
      setIsSubmitting(true);
      // Simulating network delay for smooth UX transition
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
        setForm(emptyForm);
      }, 1000);
    }
  };

  const contactDetails = [
    {
      icon: MapPin,
      label: "Our Campus Address",
      value: siteInfo.address,
      href: `https://www.google.com/maps/search/${encodeURIComponent(
        siteInfo.address
      )}`,
    },
    {
      icon: Phone,
      label: "Phone / Support Line",
      value: siteInfo.phoneDisplay,
      href: `tel:${siteInfo.phone}`,
    },
    {
      icon: Mail,
      label: "Official Email",
      value: siteInfo.emailPrimary,
      href: `mailto:${siteInfo.emailPrimary}`,
    },
  ];

  const inputContainerClass = (hasError) =>
    `flex items-center gap-3 rounded-xl border bg-slate-50 px-4 py-3.5 text-sm text-slate-900 transition-all shadow-sm ${
      hasError
        ? "border-red-400 focus-within:border-red-500 ring-2 ring-red-400/20"
        : "border-slate-200 focus-within:border-amber-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-amber-500/20 hover:border-slate-300"
    }`;

  return (
    <section id="contact" className="relative bg-slate-50 py-16 sm:py-20 lg:py-24 text-slate-900 overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Get In Touch"
          title="We'd Love to Hear From You"
          description="Reach out with any questions about admissions, academics, or campus visits — our team is happy to assist you."
        />

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-5">
          
          {/* Left Side: Contact Cards */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-4">
            {contactDetails.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Our Campus Address" ? "_blank" : undefined}
                  rel={item.label === "Our Campus Address" ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-md shadow-slate-200/50 transition-all hover:border-amber-400 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-amber-400 transition-transform group-hover:scale-110 shadow-md">
                    <Icon size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                      {item.value}
                    </span>
                  </div>
                </motion.a>
              );
            })}

            {/* Additional Info Box */}
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-5 mt-2">
              <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider mb-1">
                <Sparkles size={14} className="text-amber-600" />
                <span>Visit Hours</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                Monday to Saturday: 8:00 AM – 3:30 PM
              </p>
            </div>
          </div>

          {/* Right Side: Interactive Form Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 lg:col-span-3 shadow-xl shadow-slate-200/60"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full flex-col items-center justify-center gap-4 py-8 text-center"
                >
                  <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-200">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Message Sent Successfully!
                  </h3>
                  <p className="max-w-sm text-sm text-slate-600 leading-relaxed">
                    Thank you for reaching out to us. Our administration team will review your message and respond shortly.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4 border-slate-300 hover:bg-slate-100 text-slate-800 font-bold px-6 py-2.5 rounded-xl"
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
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Your Full Name *
                      </label>
                      <div className={inputContainerClass(errors.name)}>
                        <User size={18} className="text-slate-400 shrink-0" />
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={handleChange("name")}
                          placeholder="Enter your name"
                          className="w-full bg-transparent outline-none placeholder:text-slate-400"
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-500">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Email Address *
                      </label>
                      <div className={inputContainerClass(errors.email)}>
                        <Mail size={18} className="text-slate-400 shrink-0" />
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={handleChange("email")}
                          placeholder="you@example.com"
                          className="w-full bg-transparent outline-none placeholder:text-slate-400"
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-500">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Your Message *
                    </label>
                    <div className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm transition-all focus-within:border-amber-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-amber-500/20 hover:border-slate-300 shadow-sm">
                      <MessageSquare size={18} className="text-slate-400 shrink-0 mt-0.5" />
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange("message")}
                        placeholder="How can we help you today?"
                        className="w-full bg-transparent outline-none text-slate-900 placeholder:text-slate-400 resize-none"
                      />
                    </div>
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-500">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div>
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={16} />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}