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
      className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#1B1B18] border-t border-[#E7E3DB] dark:border-[#2C2B26] scroll-mt-24 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-8 border-t-2 border-[#252522] dark:border-[#E7E3DB]/30">
          <div className="lg:col-span-7">
            <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#85866A] block mb-2.5">
              Weekly Reading Dispatch
            </span>

            <h2 className="font-heading text-[28px] sm:text-[34px] font-bold text-[#252522] dark:text-[#F8F7F3] tracking-tight leading-[1.15] mb-3">
              Stay Curious. Read Along Every Week.
            </h2>

            <p className="text-base text-[#77746D] dark:text-[#A6A39B] max-w-xl leading-[1.7]">
              Receive clear essays on artificial intelligence, software craft, startup strategy, and digital design without hype or clutter.
            </p>
          </div>

          <div className="lg:col-span-5">
            {status === "success" ? (
              <div className="p-6 border-l-2 border-l-[#85866A] bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26]">
                <span className="font-heading text-xs uppercase tracking-[0.1em] text-[#85866A] font-bold block mb-1.5">
                  Subscribed
                </span>
                <p className="text-sm text-[#77746D] dark:text-[#A6A39B] leading-relaxed">
                  Thanks for joining Design The Thought. Look out for our next issue.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <label
                  htmlFor="newsletter-email"
                  className="block font-heading text-xs uppercase tracking-[0.1em] font-semibold text-[#252522] dark:text-[#F8F7F3]"
                >
                  Reader Email
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="you@example.com"
                    required
                    className={`flex-1 px-4 py-3 bg-[#F8F7F3] dark:bg-[#141412] border ${
                      status === "error"
                        ? "border-red-500"
                        : "border-[#E7E3DB] dark:border-[#2C2B26] focus:border-[#C87550]"
                    } text-[#252522] dark:text-[#F8F7F3] placeholder:text-[#77746D] text-sm focus:outline-hidden`}
                  />
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="px-6 py-3 bg-[#252522] hover:bg-[#C87550] text-[#F8F7F3] dark:bg-[#F8F7F3] dark:hover:bg-[#C87550] dark:text-[#252522] dark:hover:text-white font-heading text-xs uppercase tracking-[0.1em] font-bold transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
                  >
                    {status === "submitting" ? "Joining..." : "Subscribe"}
                  </button>
                </div>
                {status === "error" && (
                  <p className="text-xs text-red-600">{errorMsg}</p>
                )}
                <p className="text-xs text-[#77746D] dark:text-[#A6A39B]">
                  Independent reading notes only. Stored locally in this browser.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
