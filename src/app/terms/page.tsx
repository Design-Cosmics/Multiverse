import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that apply when you use the ${site.name} website and services.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      href="/terms"
      updated="December 2026"
      intro={`These terms apply when you use this website, buy a package or sign up for updates from ${site.legalName}.`}
      sections={[
        {
          title: "Using this website",
          body: <p>You may browse and use this website for lawful purposes. Content on the site is owned by {site.legalName} unless stated otherwise.</p>,
        },
        {
          title: "Packages and pricing",
          body: (
            <>
              <p>
                Prices on our <Link href="/pricing">pricing page</Link> are starting prices in USD. The final scope, price and timeline for every project are
                confirmed in a written proposal or agreement before work begins, and that agreement takes priority over these terms.
              </p>
              <p>Promotional discounts apply only as described in the offer and cannot be combined unless we say so.</p>
            </>
          ),
        },
        {
          title: "SMS program",
          body: (
            <>
              <p>
                By opting in, you agree to receive recurring marketing and informational text messages from {site.legalName} at the number you provided,
                including messages sent by autodialer. Consent is not a condition of purchase.
              </p>
              <ul>
                <li>Message frequency varies. Message &amp; data rates may apply.</li>
                <li>Reply STOP to cancel at any time; you will receive one confirmation message.</li>
                <li>Reply HELP for help, or contact {site.email}.</li>
                <li>Carriers are not liable for delayed or undelivered messages.</li>
              </ul>
              <p>
                See our <Link href="/privacy">Privacy Policy</Link> for how we handle your information.
              </p>
            </>
          ),
        },
        {
          title: "Liability",
          body: <p>The website is provided as is. To the extent the law allows, we are not liable for indirect or consequential losses arising from its use.</p>,
        },
        {
          title: "Changes",
          body: <p>We may update these terms from time to time. The date at the top shows when they last changed.</p>,
        },
        {
          title: "Contact",
          body: (
            <p>
              Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
