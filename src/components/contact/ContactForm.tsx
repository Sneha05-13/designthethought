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
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
      {/* Left Column: Direct Info */}
      <div className="md:col-span-5 space-y-6">
        <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 block mb-2">
            Direct Communications
          </span>
          <h2 className="font-serif text-xl font-bold text-neutral-950 dark:text-white mb-2">
            Editorial Desk Email
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed font-sans">
            For rapid correspondence, send notes directly to our central desk:
          </p>
          <div className="flex items-center justify-between p-3 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-mono text-neutral-900 dark:text-neutral-100">
            <span className="truncate mr-2">{contactEmail}</span>
            <button
              onClick={handleCopyEmail}
              type="button"
              className="text-xs font-mono text-neutral-950 dark:text-white font-bold hover:underline shrink-0 cursor-pointer"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
          <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] font-bold text-neutral-500 dark:text-neutral-400 mb-3 pb-2 border-b border-neutral-100 dark:border-neutral-800">
            Editorial Guidelines
          </h3>
          <ul className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300 font-sans">
            <li className="flex items-start gap-2.5">
              <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
              <span><strong>Story Pitches:</strong> Focused briefs on AI architecture, venture math, or design systems.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
              <span><strong>Technical Corrections:</strong> Verifiable discrepancies or code adjustments.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
              <span><strong>AI Hub Recommendations:</strong> Emerging tools or benchmark workflows to evaluate.</span>
            </li>
          </ul>
        </div>

        <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400 leading-relaxed p-2">
          <strong>Note on Independence:</strong> We do not accept paid link placements, undisclosed sponsored posts, or automated PR blasts. All reporting reflects practitioner judgment.
        </div>
      </div>

      {/* Right Column: Compose Note */}
      <div className="md:col-span-7">
        <div className="p-6 sm:p-8 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 block mb-1">
            Dispatch Form
          </span>
          <h2 className="font-serif text-2xl font-bold text-neutral-950 dark:text-white mb-2">
            Send an Inquiry
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6 font-sans">
            Enter your details below to prepare a pre-addressed email message to our desk.
          </p>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5 font-semibold">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full px-4 py-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white focus:outline-hidden focus:border-neutral-950 dark:focus:border-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5 font-semibold">
                Your Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className="w-full px-4 py-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white focus:outline-hidden focus:border-neutral-950 dark:focus:border-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5 font-semibold">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Article Pitch / Technical Inquiry"
                className="w-full px-4 py-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white focus:outline-hidden focus:border-neutral-950 dark:focus:border-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300 mb-1.5 font-semibold">
                Message Content
              </label>
              <textarea
                id="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your pitch, correction, or reader inquiry..."
                className="w-full px-4 py-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white focus:outline-hidden focus:border-neutral-950 dark:focus:border-white transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-widest font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors duration-200 cursor-pointer"
            >
              Open Email Client &rarr;
            </button>
            <p className="text-[11px] font-mono text-neutral-500 text-center">
              Direct connection to {contactEmail} with zero intermediate tracking.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
