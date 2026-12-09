import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      href="/privacy"
      updated="December 2026"
      intro={`This policy explains what information ${site.legalName} collects when you use our website, contact us or sign up for updates, and how we use it.`}
      sections={[
        {
          title: "Information we collect",
          body: (
            <>
              <p>We collect the information you give us directly, for example when you send a project brief or sign up for SMS updates:</p>
              <ul>
                <li>Your name, email address, phone number and company</li>
                <li>Details you share about your project</li>
                <li>Your consent choices and when you gave them</li>
              </ul>
              <p>We also collect basic technical data such as browser type and pages visited to keep the site secure and working well.</p>
            </>
          ),
        },
        {
          title: "How we use it",
          body: (
            <ul>
              <li>To reply to your enquiry and deliver the services you ask for</li>
              <li>To send SMS or email updates and offers you have agreed to receive</li>
              <li>To improve our website and services</li>
              <li>To meet legal and security obligations</li>
            </ul>
          ),
        },
        {
          title: "SMS messages",
          body: (
            <>
              <p>
                If you opt in to text messages, we use your number only to send the updates and offers you signed up for. Message frequency varies and
                message &amp; data rates may apply. Reply <strong>STOP</strong> at any time to unsubscribe, or <strong>HELP</strong> for help.
              </p>
              <p>
                We do not sell, rent or share your mobile number or SMS opt-in consent with third parties for their own marketing purposes.
              </p>
            </>
          ),
        },
        {
          title: "Sharing",
          body: (
            <p>
              We share information only with service providers that help us run our business (for example hosting, email and SMS delivery), under
              contracts that require them to protect it, or when the law requires us to.
            </p>
          ),
        },
        {
          title: "Retention and security",
          body: <p>We keep personal information only as long as we need it for the purposes above, and protect it with reasonable technical and organisational measures.</p>,
        },
        {
          title: "Your rights",
          body: (
            <p>
              You can ask to see, correct or delete the information we hold about you, or withdraw consent at any time, by emailing{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          ),
        },
        {
          title: "Contact",
          body: (
            <p>
              Questions about this policy? Email <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}.
            </p>
          ),
        },
      ]}
    />
  );
}
