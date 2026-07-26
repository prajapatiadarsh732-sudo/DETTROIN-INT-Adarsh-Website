import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle2,
  User,
  Phone,
  Mail,
  GraduationCap,
  MessageSquare,
  Loader2,
  Sparkles,
  Clock3,
  School,
  ArrowRight,
} from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import { isRequired, isValidEmail, isValidPhone } from "../../utils/validators";
import { siteInfo } from "../../data/siteInfo";

const classOptions = [
  "Play Group",
  "Nursery",
  "Kindergarten",
  "Daycare",
  "1st Standard",
  "2nd Standard",
  "3rd Standard",
  "4th Standard",
  "5th Standard",
  "6th Standard",
  "7th Standard",
  "8th Standard",
  "9th Standard",
  "10th Standard",
];

const emptyForm = {
  studentName: "",
  parentName: "",
  phone: "",
  email: "",
  className: "",
  message: "",
};

const fieldLabelClass =
  "mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-700";

export default function AdmissionEnquiry() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((previous) => ({
      ...previous,
      [field]: event.target.value,
    }));

    if (errors[field]) {
      setErrors((previous) => ({
        ...previous,
        [field]: undefined,
      }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!isRequired(form.studentName)) {
      nextErrors.studentName = "Student full name is required.";
    }

    if (!isRequired(form.parentName)) {
      nextErrors.parentName = "Parent/Guardian name is required.";
    }

    if (!isRequired(form.phone)) {
      nextErrors.phone = "Phone number is required.";
    } else if (!isValidPhone(form.phone)) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!isRequired(form.email)) {
      nextErrors.email = "Email address is required.";
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!isRequired(form.className)) {
      nextErrors.className = "Please select a class.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setForm(emptyForm);
    }, 1000);
  };

  const inputContainerClass = (hasError) =>
    `group flex min-h-12 items-center gap-3 rounded-xl border bg-white px-4 text-sm text-slate-900 shadow-sm transition-all duration-200 ${
      hasError
        ? "border-red-400 ring-4 ring-red-100"
        : "border-slate-200 hover:border-slate-300 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/15"
    }`;

  return (
    <section
      id="admission"
      className="relative isolate overflow-hidden bg-emerald-950 py-16 sm:py-20 lg:py-24"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.25),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.30),transparent_40%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:42px_42px]" />

      <Container>
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          {/* Left content panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-emerald-900/40 p-7 text-white shadow-2xl backdrop-blur-md sm:p-9 lg:p-10"
          >
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-amber-400/20 blur-3xl" />

            <div className="relative z-10">
              {/* Admissions Open Badge with Pitch Black Text */}
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400 bg-amber-400 px-4 py-2 text-xs uppercase tracking-[0.16em] shadow-md">
                <Sparkles size={14} className="text-slate-950 fill-current" />
                <span className="text-slate-950 font-black tracking-widest">
                  Admissions Open 2026–2027
                </span>
              </div>

              <h2 className="mt-7 max-w-xl text-3xl font-black leading-tight sm:text-4xl lg:text-[3.25rem]">
                Start your child&apos;s{" "}
                <span className="block text-amber-400">learning journey</span>
                with confidence.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-emerald-100/90 sm:text-base">
                Complete the admission enquiry form and our admissions
                counsellor will contact you within 24 hours.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-emerald-400/20 bg-emerald-950/50 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-400 text-slate-950 font-bold shadow-md">
                    <School size={21} />
                  </span>
                  <div>
                    <p className="font-bold text-white">Choose the right class</p>
                    <p className="mt-1 text-sm leading-6 text-emerald-200/80">
                      Enquiries are available from Play Group to 10th Standard.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-emerald-400/20 bg-emerald-950/50 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-800/60 text-amber-300">
                    <Clock3 size={21} />
                  </span>
                  <div>
                    <p className="font-bold text-white">Quick follow-up</p>
                    <p className="mt-1 text-sm leading-6 text-emerald-200/80">
                      The admissions team will respond through phone or email.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-emerald-800/80 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                  Simple admission process
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-200">
                  <span className="rounded-full bg-emerald-900/80 border border-emerald-700/60 px-3.5 py-1.5">
                    Fill enquiry
                  </span>
                  <ArrowRight size={16} className="text-amber-400" />
                  <span className="rounded-full bg-emerald-900/80 border border-emerald-700/60 px-3.5 py-1.5">
                    Get a call
                  </span>
                  <ArrowRight size={16} className="text-amber-400" />
                  <span className="rounded-full bg-emerald-900/80 border border-emerald-700/60 px-3.5 py-1.5">
                    Visit school
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl sm:p-7 lg:p-8"
          >
            <div className="mb-7 flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-600">
                  Admission enquiry
                </p>
                <h3 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                  Tell us about the student
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Fields marked with * are required.
                </p>
              </div>

              <div className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-100 text-amber-700 sm:grid">
                <GraduationCap size={25} />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[510px] flex-col items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-50/70 px-6 py-10 text-center"
                >
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-white text-emerald-600 shadow-lg shadow-emerald-100">
                    <CheckCircle2 size={44} />
                  </div>

                  <h3 className="mt-6 text-2xl font-black text-slate-950">
                    Enquiry submitted successfully
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-slate-600 sm:text-base">
                    Thank you for your interest in{" "}
                    <span className="font-bold text-slate-900">
                      {siteInfo.name}
                    </span>
                    . Our admissions counsellor will contact you shortly.
                  </p>

                  <Button
                    variant="outline"
                    className="mt-7 rounded-xl border-slate-300 bg-white px-6 py-3 font-bold text-slate-800 hover:bg-slate-100"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit another enquiry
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
                  className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2"
                >
                  <div>
                    <label htmlFor="studentName" className={fieldLabelClass}>
                      Student name *
                    </label>
                    <div className={inputContainerClass(errors.studentName)}>
                      <User
                        size={18}
                        className="shrink-0 text-slate-400 transition-colors group-focus-within:text-emerald-600"
                      />
                      <input
                        id="studentName"
                        type="text"
                        value={form.studentName}
                        onChange={handleChange("studentName")}
                        placeholder="Student's full name"
                        className="w-full bg-transparent outline-none placeholder:text-slate-400"
                      />
                    </div>
                    {errors.studentName && (
                      <p className="mt-1.5 text-xs font-semibold text-red-500">
                        {errors.studentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="parentName" className={fieldLabelClass}>
                      Parent / guardian *
                    </label>
                    <div className={inputContainerClass(errors.parentName)}>
                      <User
                        size={18}
                        className="shrink-0 text-slate-400 transition-colors group-focus-within:text-emerald-600"
                      />
                      <input
                        id="parentName"
                        type="text"
                        value={form.parentName}
                        onChange={handleChange("parentName")}
                        placeholder="Parent/guardian name"
                        className="w-full bg-transparent outline-none placeholder:text-slate-400"
                      />
                    </div>
                    {errors.parentName && (
                      <p className="mt-1.5 text-xs font-semibold text-red-500">
                        {errors.parentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className={fieldLabelClass}>
                      Phone number *
                    </label>
                    <div className={inputContainerClass(errors.phone)}>
                      <Phone
                        size={18}
                        className="shrink-0 text-slate-400 transition-colors group-focus-within:text-emerald-600"
                      />
                      <input
                        id="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={form.phone}
                        onChange={handleChange("phone")}
                        placeholder="10-digit mobile number"
                        className="w-full bg-transparent outline-none placeholder:text-slate-400"
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-semibold text-red-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className={fieldLabelClass}>
                      Email address *
                    </label>
                    <div className={inputContainerClass(errors.email)}>
                      <Mail
                        size={18}
                        className="shrink-0 text-slate-400 transition-colors group-focus-within:text-emerald-600"
                      />
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        placeholder="you@example.com"
                        className="w-full bg-transparent outline-none placeholder:text-slate-400"
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-semibold text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="className" className={fieldLabelClass}>
                      Class applying for *
                    </label>
                    <div className={inputContainerClass(errors.className)}>
                      <GraduationCap
                        size={18}
                        className="shrink-0 text-slate-400 transition-colors group-focus-within:text-emerald-600"
                      />
                      <select
                        id="className"
                        value={form.className}
                        onChange={handleChange("className")}
                        className="w-full cursor-pointer bg-transparent outline-none text-slate-900"
                      >
                        <option value="">Select a class</option>
                        {classOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.className && (
                      <p className="mt-1.5 text-xs font-semibold text-red-500">
                        {errors.className}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className={fieldLabelClass}>
                      Message{" "}
                      <span className="font-medium normal-case tracking-normal text-slate-400">
                        (Optional)
                      </span>
                    </label>
                    <div className="group flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-sm transition-all duration-200 hover:border-slate-300 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/15">
                      <MessageSquare
                        size={18}
                        className="mt-0.5 shrink-0 text-slate-400 transition-colors group-focus-within:text-emerald-600"
                      />
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange("message")}
                        placeholder="Share any questions or details..."
                        className="w-full resize-none bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2 pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-8 py-4 font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:-translate-y-0.5 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={19} className="animate-spin" />
                          Submitting enquiry...
                        </>
                      ) : (
                        <>
                          Submit admission enquiry
                          <Send size={17} />
                        </>
                      )}
                    </Button>

                    <p className="mt-3 text-center text-xs leading-5 text-slate-400">
                      Please enter correct contact details so the school team can
                      reach you.
                    </p>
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