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
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
      {/* Left Column: Direct Info */}
      <div className="md:col-span-5 space-y-6">
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B]">
          <span className="text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-2">
            Direct Communications
          </span>
          <h2 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-2">
            Editorial Desk Email
          </h2>
          <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] mb-4 leading-relaxed">
            For rapid correspondence, send notes directly to our central desk:
          </p>
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#ECEFF5] dark:bg-[#1D2130] border border-[#DFE3EE] dark:border-[#252A3B] text-xs font-mono text-[#161822] dark:text-[#F5F6FA]">
            <span className="truncate mr-2">{contactEmail}</span>
            <button
              onClick={handleCopyEmail}
              type="button"
              className="text-xs font-heading text-[#2B4EFF] dark:text-[#5D7BFF] font-bold hover:underline shrink-0 cursor-pointer"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B]">
          <h3 className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#5E6270] dark:text-[#9BA1B4] mb-3 pb-2 border-b border-[#DFE3EE] dark:border-[#252A3B]">
            Editorial Guidelines
          </h3>
          <ul className="space-y-3 text-sm text-[#161822]/90 dark:text-[#F5F6FA]/90">
            <li className="flex items-start gap-2.5">
              <span className="text-[#2B4EFF] font-bold mt-0.5">—</span>
              <span>
                <strong>Story Pitches:</strong> Focused briefs on AI architecture, venture math, or
                design systems.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#2B4EFF] font-bold mt-0.5">—</span>
              <span>
                <strong>Technical Corrections:</strong> Verifiable discrepancies or code
                adjustments.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#2B4EFF] font-bold mt-0.5">—</span>
              <span>
                <strong>AI Hub Recommendations:</strong> Emerging tools or benchmark workflows to
                evaluate.
              </span>
            </li>
          </ul>
        </div>

        <div className="text-xs text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed p-2">
          <strong>Note on Independence:</strong> We do not accept paid link placements, undisclosed
          sponsored posts, or automated PR blasts. All reporting reflects practitioner judgment.
        </div>
      </div>

      {/* Right Column: Compose Note */}
      <div className="md:col-span-7">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B]">
          <span className="text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-1">
            Dispatch Form
          </span>
          <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-2">
            Send an Inquiry
          </h2>
          <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] mb-6">
            Enter your details below to prepare a pre-addressed email message to our desk.
          </p>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-heading uppercase tracking-wider text-[#5E6270] dark:text-[#9BA1B4] mb-1.5 font-semibold"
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
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0E1016] border border-[#DFE3EE] dark:border-[#252A3B] text-sm text-[#161822] dark:text-[#F5F6FA] placeholder-[#7C8191] focus:outline-hidden focus:border-[#2B4EFF] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-heading uppercase tracking-wider text-[#5E6270] dark:text-[#9BA1B4] mb-1.5 font-semibold"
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
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0E1016] border border-[#DFE3EE] dark:border-[#252A3B] text-sm text-[#161822] dark:text-[#F5F6FA] placeholder-[#7C8191] focus:outline-hidden focus:border-[#2B4EFF] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-xs font-heading uppercase tracking-wider text-[#5E6270] dark:text-[#9BA1B4] mb-1.5 font-semibold"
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
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0E1016] border border-[#DFE3EE] dark:border-[#252A3B] text-sm text-[#161822] dark:text-[#F5F6FA] placeholder-[#7C8191] focus:outline-hidden focus:border-[#2B4EFF] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-heading uppercase tracking-wider text-[#5E6270] dark:text-[#9BA1B4] mb-1.5 font-semibold"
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
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0E1016] border border-[#DFE3EE] dark:border-[#252A3B] text-sm text-[#161822] dark:text-[#F5F6FA] placeholder-[#7C8191] focus:outline-hidden focus:border-[#2B4EFF] transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#161822] dark:bg-[#F5F6FA] text-white dark:text-[#161822] font-heading text-xs uppercase tracking-widest font-bold hover:bg-[#2B4EFF] dark:hover:bg-[#2B4EFF] dark:hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Open Email Client &rarr;
            </button>
            <p className="text-[11px] font-heading text-[#7C8191] text-center">
              Direct connection to {contactEmail} with zero intermediate tracking.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
