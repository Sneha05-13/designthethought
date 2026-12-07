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
      className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] scroll-mt-24 transition-colors"
    >
      <div className="rounded-[22px] bg-[#ECEFF6] dark:bg-[#171F30] border border-[#D4DCEB] dark:border-[#273149] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2B4EFF] dark:text-[#5D7BFF] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4EFF]" />
            Weekly Reading Dispatch
          </span>

          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#172033] dark:text-[#F5F6FA] tracking-tight leading-[1.15] mb-3">
            Stay Curious. Read Along Weekly.
          </h2>

          <p className="text-base text-[#4C566E] dark:text-[#A9B3C9] max-w-xl leading-[1.7]">
            Receive thoughtful dispatches covering artificial intelligence, software engineering
            craft, startup strategy, and surprising discoveries from science.
          </p>
        </div>

        <div className="lg:col-span-5">
          {status === "success" ? (
            <div className="p-6 rounded-2xl border-l-4 border-l-[#2B4EFF] bg-[#FFFFFF] dark:bg-[#131826] border border-[#D4DCEB] dark:border-[#273149]">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#2B4EFF] font-bold block mb-1.5">
                Confirmed
              </span>
              <p className="text-sm text-[#4C566E] dark:text-[#A9B3C9] leading-relaxed">
                Thanks for subscribing to Design The Thought. Look out for our next issue.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <label
                htmlFor="newsletter-email"
                className="block font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#172033] dark:text-[#F5F6FA]"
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
                  className={`flex-1 px-4 py-3 rounded-full bg-[#FFFFFF] dark:bg-[#131826] border ${
                    status === "error"
                      ? "border-red-500"
                      : "border-[#C5CFE0] dark:border-[#2A354D] focus:border-[#2B4EFF]"
                  } text-[#172033] dark:text-[#F5F6FA] placeholder:text-[#6B768E] text-sm focus:outline-hidden`}
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="px-6 py-3 rounded-full bg-[#172033] hover:bg-[#2B4EFF] text-white dark:bg-[#2B4EFF] dark:hover:bg-[#5D7BFF] font-heading text-xs uppercase tracking-[0.1em] font-bold transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
                >
                  {status === "submitting" ? "Joining..." : "Subscribe"}
                </button>
              </div>
              {status === "error" && <p className="text-xs text-red-600">{errorMsg}</p>}
              <p className="text-xs text-[#6B768E]">
                Saved in your browser for reading reminders. Zero spam.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
