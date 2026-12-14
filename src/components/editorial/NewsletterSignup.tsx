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
      className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] scroll-mt-24 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="rounded-[8px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] mb-2.5">
              Weekly Reading Dispatch
            </span>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-tight leading-[1.15] mb-3">
              Stay Curious. Read Along Weekly.
            </h2>

            <p className="text-base text-[#687A89] dark:text-[#9BB0C2] max-w-xl leading-[1.7]">
              Receive thoughtful dispatches covering artificial intelligence, software engineering
              craft, startup strategy, and practical product design.
            </p>
          </div>

          <div className="lg:col-span-5">
            {status === "success" ? (
              <div className="p-6 rounded-[8px] border-l-4 border-l-[#527D9D] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-bold block mb-1.5">
                  Confirmed
                </span>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                  Thanks for subscribing to Design The Thought. Look out for our next issue.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <label
                  htmlFor="newsletter-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#283D50] dark:text-[#EAF2F8]"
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
                    className={`flex-1 px-4 py-3 rounded-[6px] bg-[#FFFFFF] dark:bg-[#15212C] border ${
                      status === "error"
                        ? "border-red-500"
                        : "border-[#DCE8F1] dark:border-[#24384A] focus:border-[#527D9D]"
                    } text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89] text-sm focus:outline-hidden`}
                  />
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="px-6 py-3 rounded-[6px] bg-[#283D50] hover:bg-[#527D9D] text-white dark:bg-[#527D9D] dark:hover:bg-[#7DAAC9] font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
                  >
                    {status === "submitting" ? "Joining..." : "Subscribe"}
                  </button>
                </div>
                {status === "error" && <p className="text-xs text-red-600">{errorMsg}</p>}
                <p className="text-xs text-[#687A89] dark:text-[#9BB0C2]">
                  Saved in your browser for reading reminders. Zero spam.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
