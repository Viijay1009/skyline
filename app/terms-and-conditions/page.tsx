import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/data/site";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Terms for using the Skyline Healthcare website and its appointment enquiry service.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms-and-conditions"
      updated="15 December 2026"
      intro="By using this website you agree to the terms below. Please read them together with our privacy policy."
    >
      <section>
        <h2>Medical information</h2>
        <p>
          Content on this website, including health articles, is for general information only. It is not a diagnosis or a substitute for advice from
          a qualified doctor who has examined you.
        </p>
      </section>
      <section>
        <h2>Emergencies</h2>
        <p>
          Do not use the online form in an emergency. Call {site.phone.main.display} — Skyline Healthcare is open 24 hours — or go to the nearest
          emergency department.
        </p>
      </section>
      <section>
        <h2>Appointment enquiries</h2>
        <p>
          Submitting the appointment form sends an enquiry, not a confirmed booking. An appointment is confirmed only when a member of our team
          contacts you and agrees a time. Doctor availability can change, and we may suggest another specialist or time where needed.
        </p>
      </section>
      <section>
        <h2>Accurate information</h2>
        <p>Please provide accurate contact details so we can reach you. Misuse of the form, including automated or abusive submissions, is not permitted.</p>
      </section>
      <section>
        <h2>Intellectual property</h2>
        <p>
          The Skyline Healthcare name, logo, photographs and video on this website belong to {site.name} or are used with permission, and may not be
          reused without written consent.
        </p>
      </section>
      <section>
        <h2>External links</h2>
        <p>Links to third-party sites (such as Google Maps, Instagram and YouTube) are provided for convenience; we are not responsible for their content.</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>. See our{" "}
          <Link href="/privacy-policy">privacy policy</Link> for how we handle your data.
        </p>
      </section>
    </LegalPage>
  );
}
