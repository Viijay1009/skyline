import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/data/site";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Skyline Healthcare collects, uses and protects the personal information you share through this website.",
  path: "/privacy-policy",
});

// Describes what this website actually does. Hospital management should review it with legal counsel
// (see SECURITY_CHECKLIST.md) before launch.
export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="15 December 2026"
      intro="This policy explains what information Skyline Healthcare collects through this website, why we collect it, and how we look after it."
    >
      <section>
        <h2>Who we are</h2>
        <p>
          This website is operated by {site.name}, {site.address.full}. For any privacy question, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone.main.display}.
        </p>
      </section>
      <section>
        <h2>Information we collect</h2>
        <p>When you send an appointment enquiry, we collect the details you enter:</p>
        <ul>
          <li>Patient name, phone number and (optionally) email address</li>
          <li>Department, preferred doctor, reason for visit, preferred date and time</li>
          <li>Any message you choose to include</li>
        </ul>
        <p className="mt-3">
          Please do not include detailed medical records in the message field — our team will discuss clinical details with you directly.
        </p>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>
          Your enquiry is emailed securely to our appointments team so we can check the doctor’s availability and contact you. We do not use enquiry
          details for marketing, and we do not sell or share them with third parties, except the service providers that deliver our email and host this
          website, who process data only on our instructions.
        </p>
      </section>
      <section>
        <h2>Security and abuse prevention</h2>
        <p>
          Enquiries are sent over encrypted connections. To protect the form from spam and abuse, we limit how often enquiries can be sent from the same
          network. For this we store a one-way hash of your IP address for a short period — never the address itself.
        </p>
      </section>
      <section>
        <h2>Cookies and local storage</h2>
        <p>
          This website does not use advertising or tracking cookies. It stores a single flag in your browser’s session storage so the opening animation
          is shown only once per visit; it is deleted when you close the browser tab.
        </p>
      </section>
      <section>
        <h2>Embedded maps</h2>
        <p>
          Our location map is provided by Google Maps. When the map loads, Google may receive information such as your IP address, under Google’s own
          privacy policy.
        </p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          Consistent with India’s Digital Personal Data Protection Act, 2023, you may ask us to access, correct or erase the personal data you have
          shared with us, or withdraw your consent. Contact us using the details above and we will respond within a reasonable time.
        </p>
      </section>
      <section>
        <h2>Retention</h2>
        <p>We keep enquiry emails only as long as needed to arrange your care and meet our legal obligations.</p>
      </section>
      <section>
        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The date at the top shows when it last changed. See also our{" "}
          <Link href="/terms-and-conditions">terms and conditions</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
