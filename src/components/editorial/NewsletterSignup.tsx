"use client";

import React, { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");

    setTimeout(() => {
      try {
        if (typeof window !== "undefined") {
          const stored = JSON.parse(localStorage.getItem("tdt_newsletter_subscribers") || "[]");
          if (!stored.includes(email.trim())) {
            stored.push(email.trim());
            localStorage.setItem("tdt_newsletter_subscribers", JSON.stringify(stored));
          }
        }
      } catch {
        // Ignore storage restrictions
      }
      setStatus("success");
      setEmail("");
    }, 350);
  };

  return (
    <section
      id="newsletter"
      className="py-16 sm:py-20 bg-[#EEEAE2]/70 dark:bg-[#1B1A17] border-t border-[#E7E3DB] dark:border-[#2B2924] scroll-mt-24 transition-colors"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-2.5">
          Weekly Reading Notes
        </span>

        <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#252522] dark:text-[#F2EFE9] tracking-tight mb-3">
          Stay Curious. Read Along Weekly.
        </h2>

        <p className="text-base text-[#5E5B54] dark:text-[#B5B1A8] max-w-xl mx-auto mb-7 leading-[1.65]">
          Get thoughtful essays on technology, science discoveries, AI tools, and practical learning guides sent directly to your inbox.
        </p>

        {status === "success" ? (
          <div className="p-6 border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] max-w-md mx-auto">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1.5">
              Subscribed
            </span>
            <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8]">
              Thanks for joining Design The Thought. Look out for our next issue.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <div className="flex-1 text-left">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="you@example.com"
                aria-label="Email address"
                required
                className={`w-full px-4 py-2.5 rounded-[4px] bg-[#FFFFFF] dark:bg-[#141412] border ${
                  status === "error"
                    ? "border-red-500"
                    : "border-[#E7E3DB] dark:border-[#2B2924] focus:border-[#C87550]"
                } text-[#252522] dark:text-[#F2EFE9] placeholder:text-[#77746D] text-sm focus:outline-hidden`}
              />
              {status === "error" && (
                <p className="text-xs text-red-600 mt-1">{errorMsg}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="px-5 py-2.5 rounded-[4px] bg-[#252522] hover:bg-[#C87550] text-[#F8F7F3] dark:bg-[#F2EFE9] dark:hover:bg-[#C87550] dark:text-[#141412] dark:hover:text-white font-heading text-xs font-medium transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
            >
              {status === "submitting" ? "Joining..." : "Subscribe"}
            </button>
          </form>
        )}

        <p className="text-xs text-[#77746D] mt-4">
          Zero spam · Unsubscribe anytime
        </p>
      </div>
    </section>
  );
}
