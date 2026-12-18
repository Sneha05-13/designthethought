"use client";

import React, { useState } from "react";

interface ContactFormProps {
  contactEmail: string;
}

export default function ContactForm({ contactEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `[Design The Thought Inquiry] ${subject || "Editorial Pitch"}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
      {/* Left Column: Direct Info */}
      <div className="md:col-span-5 space-y-6">
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]">
          <span className="text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#527D9D] dark:text-[#7DAAC9] block mb-2">
            Direct Communications
          </span>
          <h2 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2">
            Editorial Desk Email
          </h2>
          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] mb-4 leading-relaxed">
            For rapid correspondence, send notes directly to our central desk:
          </p>
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] text-xs font-mono text-[#283D50] dark:text-[#EAF2F8]">
            <a
              href={`mailto:${contactEmail}`}
              className="truncate mr-2 hover:text-[#527D9D] dark:hover:text-[#7DAAC9] underline underline-offset-2"
            >
              {contactEmail}
            </a>
            <button
              onClick={handleCopyEmail}
              type="button"
              className="text-xs font-heading text-[#527D9D] dark:text-[#7DAAC9] font-bold hover:underline shrink-0 cursor-pointer"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]">
          <h3 className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#687A89] dark:text-[#9BB0C2] mb-3 pb-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
            Editorial Guidelines
          </h3>
          <ul className="space-y-3 text-sm text-[#283D50]/90 dark:text-[#EAF2F8]/90">
            <li className="flex items-start gap-2.5">
              <span className="text-[#527D9D] font-bold mt-0.5">—</span>
              <span>
                <strong>Story Pitches:</strong> Focused briefs on AI architecture, venture math, or
                design systems.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#527D9D] font-bold mt-0.5">—</span>
              <span>
                <strong>Technical Corrections:</strong> Verifiable discrepancies or code
                adjustments.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#527D9D] font-bold mt-0.5">—</span>
              <span>
                <strong>AI Hub Recommendations:</strong> Emerging tools or benchmark workflows to
                evaluate.
              </span>
            </li>
          </ul>
        </div>

        <div className="text-xs text-[#687A89] dark:text-[#9BB0C2] leading-relaxed p-2">
          <strong>Note on Independence:</strong> We do not accept paid link placements, undisclosed
          sponsored posts, or automated PR blasts. All articles reflect independent editorial
          judgment.
        </div>
      </div>

      {/* Right Column: Compose Note */}
      <div className="md:col-span-7">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]">
          <span className="text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
            Dispatch Form
          </span>
          <h2 className="font-heading text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2">
            Send an Inquiry
          </h2>
          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] mb-6">
            Enter your details below to prepare a pre-addressed email message to our desk.
          </p>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-heading uppercase tracking-wider text-[#687A89] dark:text-[#9BB0C2] mb-1.5 font-semibold"
              >
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder-[#687A89] focus:outline-hidden focus:border-[#527D9D] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-heading uppercase tracking-wider text-[#687A89] dark:text-[#9BB0C2] mb-1.5 font-semibold"
              >
                Your Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder-[#687A89] focus:outline-hidden focus:border-[#527D9D] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-xs font-heading uppercase tracking-wider text-[#687A89] dark:text-[#9BB0C2] mb-1.5 font-semibold"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Article Pitch / Technical Inquiry"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder-[#687A89] focus:outline-hidden focus:border-[#527D9D] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-heading uppercase tracking-wider text-[#687A89] dark:text-[#9BB0C2] mb-1.5 font-semibold"
              >
                Message Content
              </label>
              <textarea
                id="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your pitch, correction, or reader inquiry..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder-[#687A89] focus:outline-hidden focus:border-[#527D9D] transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#283D50] dark:bg-[#EAF2F8] text-white dark:text-[#283D50] font-heading text-xs uppercase tracking-widest font-bold hover:bg-[#527D9D] dark:hover:bg-[#527D9D] dark:hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Open Email Client &rarr;
            </button>
            {submitted && (
              <p className="text-xs text-[#527D9D] dark:text-[#7DAAC9] font-medium text-center">
                Your email app was prompted with a draft to {contactEmail}. If no app opened, copy or
                email {contactEmail} directly.
              </p>
            )}
            <p className="text-[11px] font-heading text-[#687A89] text-center">
              Direct connection to {contactEmail} with zero intermediate tracking.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
