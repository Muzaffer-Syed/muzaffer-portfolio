import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
  CalendarCheck,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";
import { CONTACT } from "../data/socials";
import { validateContactForm } from "../lib/validateContactForm";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const DETAILS = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, Icon: Mail },
  { label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phoneHref}`, Icon: Phone },
  { label: "WhatsApp", value: CONTACT.phone, href: CONTACT.whatsapp, Icon: SiWhatsapp },
  { label: "Location", value: CONTACT.location, href: null, Icon: MapPin },
  { label: "Availability", value: "Open to new opportunities", href: null, Icon: CalendarCheck },
];

// EmailJS credentials — set these in a .env file (never commit real values).
// See the "Contact Form Setup (EmailJS)" section in README.md for exact steps.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

function FloatingField({ label, name, value, onChange, error, type = "text", textarea = false }) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;
  const Tag = textarea ? "textarea" : "input";

  return (
    <div>
      <div className="relative">
        <Tag
          id={name}
          type={textarea ? undefined : type}
          name={name}
          rows={textarea ? 5 : undefined}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder=" "
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`peer w-full rounded-lg border bg-white/[0.03] px-4 pb-3 pt-5 text-sm text-white outline-none transition-all duration-300 ${
            textarea ? "resize-none" : ""
          } ${
            error
              ? "border-red-400/60 shadow-[0_0_0_3px_rgba(248,113,113,0.12)]"
              : focused
              ? "border-cyan-400/60 shadow-[0_0_0_3px_rgba(34,211,238,0.12)]"
              : "border-white/10"
          }`}
        />
        <label
          htmlFor={name}
          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
            focused || filled
              ? "top-2 text-[11px] text-cyan-300"
              : "top-1/2 -translate-y-1/2 text-sm text-slate-500"
          }`}
        >
          {label}
        </label>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${name}-error`}
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
          >
            <AlertCircle size={12} className="shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    // Clear a field's error the moment the person starts fixing it.
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!EMAILJS_CONFIGURED) {
      setStatus("error");
      setErrorMessage(
        "Email sending isn't configured yet. Add your EmailJS credentials to a .env file — see README.md."
      );
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: CONTACT.email,
        },
        { publicKey: PUBLIC_KEY }
      );
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err?.text || err?.message || "Something went wrong sending your message. Please try again."
      );
    }
  };

  const handleRetry = () => {
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          subtitle="Have a project in mind, or just want to talk shop? My inbox is open."
        />

        <div className="grid gap-8 md:grid-cols-5">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            custom={0}
            className="md:col-span-2"
          >
            <GlassCard className="flex h-full flex-col gap-5 p-8">
              {DETAILS.map(({ label, value, href, Icon }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-400/20 text-cyan-300">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noreferrer" : undefined}
                        className="text-sm font-medium text-slate-200 transition-colors hover:text-cyan-300"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-slate-200">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </GlassCard>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={1}
            className="md:col-span-3"
          >
            <GlassCard className="p-8 sm:p-10">
              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-3 py-10 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20 text-cyan-300">
                    <CheckCircle2 size={22} />
                  </div>
                  <p className="font-display text-lg font-semibold text-white">
                    Message sent
                  </p>
                  <p className="text-sm text-slate-400">
                    Thanks for reaching out — I'll get back to you soon.
                  </p>
                  <button
                    onClick={handleRetry}
                    className="mt-2 text-xs font-medium text-cyan-300 underline-offset-4 hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FloatingField
                      label="Name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      error={errors.name}
                    />
                    <FloatingField
                      label="Email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      error={errors.email}
                    />
                  </div>
                  <FloatingField
                    label="Message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    error={errors.message}
                    textarea
                  />

                  <AnimatePresence>
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -6, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-start gap-2.5 rounded-lg border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                      >
                        <AlertCircle size={16} className="mt-0.5 shrink-0" />
                        <div className="flex-1">
                          <p>{errorMessage}</p>
                          <button
                            type="button"
                            onClick={handleRetry}
                            className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-200 underline-offset-4 hover:underline"
                          >
                            <RotateCcw size={11} />
                            Dismiss and try again
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-transform duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-80"
                  >
                    {status === "sending" ? (
                      <>
                        Sending
                        <Loader2 size={15} className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send
                          size={15}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
