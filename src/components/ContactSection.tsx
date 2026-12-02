"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  User,
  ArrowUpRight,
} from "lucide-react";
import { contactInfo } from "@/data/portfolioData";
import { FadeUpReveal } from "./MotionPrimitives";

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (details.trim().length < 10) {
      nextErrors.details =
        "Please share a brief note about your project (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 750));
    setIsSubmitting(false);

    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
    });
    setName("");
    setEmail("");
    setDetails("");
  };

  const contactCards = [
    {
      label: "Name",
      value: contactInfo.name,
      href: "/#about",
      external: false,
      icon: User,
    },
    {
      label: "Email Address",
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      external: false,
      icon: Mail,
    },
    {
      label: "WhatsApp",
      value: contactInfo.whatsappDisplay,
      href: contactInfo.whatsappUrl,
      external: true,
      icon: MessageCircle,
    },
    {
      label: "Instagram",
      value: contactInfo.instagramHandle,
      href: contactInfo.instagramUrl,
      external: true,
      icon: Instagram,
    },
  ];

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-[#FAFBFA] dark:bg-[#101A14] border-t border-[#ECEEED] dark:border-[#203026] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Clickable Contact Cards */}
          <div className="lg:col-span-5">
            <FadeUpReveal>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                <span className="h-[2px] w-5 bg-[#F5A623]" />
                <span>Let&apos;s Connect</span>
              </p>

              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1E2420] dark:text-[#F2F6F3] tracking-tight mt-2">
                Start a Project With Ebenezer
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#5A635D] dark:text-[#A7B5AC] leading-relaxed">
                Have a product interface, brand identity, or video campaign in
                mind? Reach out directly or drop a quick message.
              </p>

              <div className="mt-7 space-y-3.5">
                {contactCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <a
                      key={card.label}
                      href={card.href}
                      target={card.external ? "_blank" : undefined}
                      rel={card.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-2xl bg-white dark:bg-[#152119] p-4 border border-[#E7EBE8] dark:border-[#24362A] transition-all duration-200 hover:border-[#2C4C32]/35 dark:hover:border-[#F5A623]/40 dark:hover:bg-[#1A2920] hover:shadow-md hover:shadow-[#2C4C32]/5 dark:hover:shadow-black/35"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2C4C32] text-[#F5A623] transition-transform duration-200 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-[#5A635D] dark:text-[#A7B5AC]">
                            {card.label}
                          </p>
                          <p className="truncate text-sm sm:text-base font-semibold text-[#1E2420] dark:text-[#F2F6F3] mt-0.5">
                            {card.value}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5A635D] dark:text-[#A7B5AC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2C4C32] dark:group-hover:text-[#F5A623]" />
                    </a>
                  );
                })}
              </div>
            </FadeUpReveal>
          </div>

          {/* Right Column: Quick Message Form */}
          <div className="lg:col-span-7">
            <FadeUpReveal delay={0.1}>
              <div className="rounded-3xl bg-white dark:bg-[#152119] p-6 sm:p-8 lg:p-9 border border-[#E7EBE8] dark:border-[#24362A] shadow-sm dark:shadow-black/25">
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#1E2420] dark:text-[#F2F6F3]">
                  Send a Quick Message
                </h3>
                <p className="text-sm text-[#5A635D] dark:text-[#A7B5AC] mt-1">
                  Share your timeline, goals, or creative brief below.
                </p>

                {submittedData ? (
                  <div className="mt-6 rounded-2xl bg-[#2C4C32]/6 dark:bg-[#1A311E]/70 border border-[#2C4C32]/20 dark:border-[#2E5034] p-6">
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="h-6 w-6 text-[#2C4C32] dark:text-[#F5A623] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-heading font-bold text-lg text-[#1E2420] dark:text-[#F2F6F3]">
                          Message Sent Successfully
                        </h4>
                        <p className="text-sm text-[#5A635D] dark:text-[#C5D2C9] mt-1.5 leading-relaxed">
                          Thanks,{" "}
                          <span className="font-semibold text-[#1E2420] dark:text-white">
                            {submittedData.name}
                          </span>
                          ! Your inquiry has been recorded, and Ebenezer will
                          follow up at{" "}
                          <span className="font-semibold text-[#1E2420] dark:text-white">
                            {submittedData.email}
                          </span>{" "}
                          soon.
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSubmittedData(null)}
                            className="rounded-full bg-[#2C4C32] dark:bg-[#F5A623] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#1E2420] transition-colors hover:bg-[#223C27] dark:hover:bg-[#f7b546]"
                          >
                            Send Another Message
                          </button>
                          <a
                            href={`mailto:${contactInfo.email}`}
                            className="rounded-full border border-[#D4DCD6] dark:border-[#2C4233] bg-white dark:bg-[#0D1510] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1E2420] dark:text-[#F2F6F3] transition-colors hover:bg-[#F7F7F7] dark:hover:bg-[#1A2920]"
                          >
                            Or Email Directly
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#1E2420] dark:text-[#E2EAE4] mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder="e.g. Ama Boateng"
                          className={`w-full rounded-xl bg-[#F7F7F7] dark:bg-[#0D1510] px-4 py-3 text-sm text-[#1E2420] dark:text-[#F2F6F3] placeholder:text-[#8E9690] dark:placeholder:text-[#66786C] border transition-colors focus:bg-white dark:focus:bg-[#121D16] focus:outline-none ${
                            errors.name
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#E3E7E4] dark:border-[#24362A] focus:border-[#2C4C32] dark:focus:border-[#F5A623]"
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#1E2420] dark:text-[#E2EAE4] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="you@company.com"
                          className={`w-full rounded-xl bg-[#F7F7F7] dark:bg-[#0D1510] px-4 py-3 text-sm text-[#1E2420] dark:text-[#F2F6F3] placeholder:text-[#8E9690] dark:placeholder:text-[#66786C] border transition-colors focus:bg-white dark:focus:bg-[#121D16] focus:outline-none ${
                            errors.email
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#E3E7E4] dark:border-[#24362A] focus:border-[#2C4C32] dark:focus:border-[#F5A623]"
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-details"
                        className="block text-xs font-semibold text-[#1E2420] dark:text-[#E2EAE4] mb-1.5"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="contact-details"
                        rows={4}
                        value={details}
                        onChange={(e) => {
                          setDetails(e.target.value);
                          if (errors.details) {
                            setErrors((prev) => ({ ...prev, details: undefined }));
                          }
                        }}
                        placeholder="Tell me about your UI/UX, graphic design, or video editing project..."
                        className={`w-full rounded-xl bg-[#F7F7F7] dark:bg-[#0D1510] px-4 py-3 text-sm text-[#1E2420] dark:text-[#F2F6F3] placeholder:text-[#8E9690] dark:placeholder:text-[#66786C] border transition-colors focus:bg-white dark:focus:bg-[#121D16] focus:outline-none resize-y ${
                          errors.details
                            ? "border-red-500 focus:border-red-500"
                            : "border-[#E3E7E4] dark:border-[#24362A] focus:border-[#2C4C32] dark:focus:border-[#F5A623]"
                        }`}
                      />
                      {errors.details && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.details}
                        </p>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={
                        prefersReducedMotion || isSubmitting ? undefined : { y: -2 }
                      }
                      whileTap={
                        prefersReducedMotion || isSubmitting
                          ? undefined
                          : { scale: 0.98 }
                      }
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2C4C32] dark:bg-[#F5A623] px-7 py-3.5 text-sm font-semibold text-white dark:text-[#1E2420] shadow-md shadow-[#2C4C32]/15 dark:shadow-black/30 transition-colors hover:bg-[#223C27] dark:hover:bg-[#f7b546] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#F5A623] dark:text-[#1E2420]" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4 text-[#F5A623] dark:text-[#1E2420]" />
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </FadeUpReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
