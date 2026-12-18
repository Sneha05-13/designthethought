import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Design The Thought explaining Google Analytics 4 (G-3C580VTTW3), browser storage, cookies, future Google AdSense disclosures, and privacy controls.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Privacy Policy", url: "/privacy" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full">
        <header className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto">
            <nav
              className="flex items-center gap-2 text-xs font-heading tracking-[0.08em] uppercase text-[#687A89] dark:text-[#9BB0C2] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span className="text-[#A9CCE5] dark:text-[#2B354C]">/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-semibold">
                Privacy Policy
              </span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-2 block">
              Legal &amp; Transparency
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] mb-3 leading-[1.12]">
              Privacy Policy
            </h1>
            <p className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">
              Last Updated: December 2026 · Design The Thought ({siteConfig.url})
            </p>
          </div>
        </header>

        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto space-y-8 text-[#283D50]/90 dark:text-[#EAF2F8]/90">
            <div className="p-5 rounded-2xl bg-[#F4F9FD] dark:bg-[#0F1821] border-l-4 border-l-[#527D9D] border border-[#DCE8F1] dark:border-[#24384A] text-sm leading-relaxed">
              <strong>Overview:</strong> Design The Thought is an independent technology and
              editorial publication. This policy clearly separates analytics and local browser
              features that are <strong>currently active</strong> from advertising technologies that{" "}
              <strong>will only take effect</strong> if Google AdSense is activated in the future.
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                1. Information Collected Currently
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                Design The Thought does not offer public user accounts, comment logins, or an
                e-commerce checkout. When you read or browse this site today, information falls into
                three clear categories:
              </p>
              <ul className="list-none pl-0 space-y-3 text-sm sm:text-base leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <strong>Google Analytics 4 (Measurement ID: G-3C580VTTW3):</strong> We currently
                    use Google Analytics 4 via <code className="text-xs font-mono">gtag.js</code> to
                    understand site traffic and article readership. GA4 may collect usage and
                    technical signals including pages visited, session duration, referring URLs,
                    device type, browser/operating system details, general geographic region derived
                    from IP address processing, and first-party analytics cookies or similar browser
                    identifiers.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <strong>Hosting &amp; Performance Telemetry:</strong> Our hosting infrastructure
                    (Vercel) and Vercel Web Analytics may log standard HTTP request metadata and
                    aggregated page performance signals to keep the website reliable and fast.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <strong>Local Browser Preferences:</strong> When you toggle between light and
                    dark themes, your choice is stored solely in your browser&apos;s{" "}
                    <code className="text-xs font-mono">localStorage</code> under{" "}
                    <code className="text-xs font-mono">tdt_theme</code>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <strong>Direct Email Correspondence:</strong> If you email{" "}
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                    >
                      {siteConfig.contactEmail}
                    </a>{" "}
                    directly or prepare a message using our Contact or Dispatch forms, your name,
                    email address, and message contents are transmitted through your own email
                    application strictly so we can read and reply to your inquiry.
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                2. Cookies and Similar Technologies
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                Cookies are small text files placed on your browser to remember settings or measure
                website usage. Currently, cookies and local identifiers on Design The Thought are
                limited to Google Analytics 4 measurement cookies (such as{" "}
                <code className="text-xs font-mono">_ga</code>), standard hosting/security delivery
                tokens, and your local theme setting.
              </p>
              <p className="text-base leading-[1.72]">
                You can inspect, restrict, or delete cookies anytime through your browser privacy
                settings, or prevent Google Analytics measurement across sites using the{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                3. Future Google AdSense Advertising &amp; Third-Party Cookies
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                <strong>Current status:</strong> Google AdSense is{" "}
                <strong>not currently running</strong> on Design The Thought, and no third-party
                advertising scripts or ad containers are loaded on the site today.
              </p>
              <p className="text-base leading-[1.72] mb-3">
                If Design The Thought applies for and enables <strong>Google AdSense</strong> in
                the future, third-party vendors—including Google—may use cookies, web beacons, IP
                addresses, or similar browser/device identifiers to serve, cap frequency, measure
                performance, and prevent fraud on advertisements.
              </p>
              <p className="text-base leading-[1.72] mb-3">
                Google&apos;s use of advertising cookies enables Google and its partners to serve
                ads to readers based on prior visits to Design The Thought and other websites across
                the internet. Depending on visitor location and user consent choices, ads may be{" "}
                <strong>personalized</strong> (tailored to inferred interests) or{" "}
                <strong>non-personalized</strong> (contextual, relying on the current page content
                and coarse regional signals rather than behavioral profiles).
              </p>
              <p className="text-base leading-[1.72]">
                Before serving Google AdSense ads to visitors in regions governed by strict user
                consent frameworks—such as the European Economic Area (EEA), the United Kingdom, and
                Switzerland—we intend to enable a <strong>Google-certified Consent Management
                Platform (CMP)</strong> compatible with the IAB Transparency and Consent Framework
                (such as Google&apos;s Privacy &amp; messaging controls) so visitors can review,
                grant, customize, or withdraw advertising cookie consent before ad tags personalize
                content.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                4. Managing Ad Personalization &amp; External Privacy Links
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                Once advertising is enabled (or across Google services generally), readers can manage
                personalization choices and learn how Google processes partner data directly through
                these resources:
              </p>
              <ul className="list-none pl-0 space-y-2 text-sm sm:text-base leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <a
                      href="https://adssettings.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                    >
                      Google Ads Settings (My Ad Center)
                    </a>{" "}
                    — control or turn off personalized Google advertising.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <a
                      href="https://policies.google.com/technologies/ads"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                    >
                      How Google Uses Cookies in Advertising
                    </a>{" "}
                    — technical overview of ad cookies and measurement.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                    >
                      Google Privacy Policy
                    </a>{" "}
                    &amp;{" "}
                    <a
                      href="https://policies.google.com/technologies/partner-sites"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                    >
                      How Google Uses Information From Partner Sites
                    </a>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <a
                      href="https://www.aboutads.info/choices/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                    >
                      Digital Advertising Alliance (YourAdChoices)
                    </a>{" "}
                    — opt out of participating third-party behavioral advertising cookies.
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                5. External Links &amp; Partner Disclosures
              </h2>
              <p className="text-base leading-[1.72]">
                Articles, tool directories, and Medium feed cards link to external websites (such as{" "}
                <a
                  href={siteConfig.mediumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Medium (@learnwithme24)
                </a>{" "}
                or software documentation sites). Those external domains operate under their own
                privacy policies. For affiliate and editorial independence rules, please review our{" "}
                <Link
                  href="/disclosure"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Editorial &amp; Advertising Disclosure
                </Link>
                .
              </p>
            </div>

            <div className="pt-6 border-t border-[#DCE8F1] dark:border-[#24384A]">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                6. Contact Regarding Privacy
              </h2>
              <p className="text-base leading-[1.72]">
                If you have questions about this Privacy Policy, cookies, analytics, or data
                handling on Design The Thought, email{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-semibold underline underline-offset-2"
                >
                  {siteConfig.contactEmail}
                </a>{" "}
                or reach us via the{" "}
                <Link
                  href="/contact"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Contact Page
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
