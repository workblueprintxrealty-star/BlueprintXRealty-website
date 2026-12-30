import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal data.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const c = site.contact;
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`${site.name} ("we", "us", "our") respects your privacy. This policy explains what personal data we collect through this website (the "Website"), why we collect it, and the choices you have. It is written to comply with the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 and the rules made under them.`}
    >
      <h2>1. Who we are</h2>
      <p>
        {site.name} is a real estate advisory based in {c.address.city}, {c.address.region}, India. For the purposes of applicable data
        protection law we are the data fiduciary responsible for your personal data. You can reach us at{" "}
        <a href={`mailto:${c.email}`}>{c.email}</a> or <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a>.
      </p>

      <h2>2. What we collect</h2>
      <h3>Information you give us</h3>
      <p>When you fill in a form on the Website (an enquiry, brochure request, site visit request, quote request, shortlist, property listing, or the Blueprint Circle), we collect:</p>
      <ul>
        <li>your name and phone number;</li>
        <li>your email address, so we can confirm your request in writing;</li>
        <li>the property, project or neighbourhood you are interested in, and any message, preferred date or time, budget or property details you enter;</li>
        <li>the page from which you submitted the form.</li>
      </ul>
      <p>If you contact us by phone, WhatsApp, email, Instagram or Facebook, we receive whatever you share with us through those channels.</p>

      <h3>Information collected automatically</h3>
      <p>
        To understand how the Website is used, we record anonymous visit information: the pages you view, the links and buttons you
        click (such as call, WhatsApp or brochure), the website or campaign that referred you, and whether you are on a mobile or
        desktop device. This is linked to a random identifier stored in your browser, not to your name or contact details. We do not
        use advertising or third-party tracking cookies. See our <Link href="/cookie-policy">Cookie Policy</Link> for details.
      </p>
      <p>Our hosting providers may also keep standard server logs (such as IP address and browser type) for security and to keep the service running.</p>

      <h2>3. Why we use it</h2>
      <ul>
        <li>to respond to your enquiry and call, message or email you about the properties you asked about;</li>
        <li>to arrange site visits, share brochures, floor plans and prices, and prepare quotes;</li>
        <li>if you joined the Blueprint Circle, to tell you about new launches in the neighbourhoods you chose;</li>
        <li>to improve the Website and understand which pages and properties are of interest;</li>
        <li>to keep the Website secure and to meet our legal obligations.</li>
      </ul>
      <p>
        We process your data on the basis of the consent you give when you submit a form, and for legitimate uses permitted by law.
        We do not sell your personal data, and we do not use it for any purpose unrelated to the one you gave it for.
      </p>

      <h2>4. Your consent and calls</h2>
      <p>
        When you submit a form you consent to us, and where relevant the developer or owner of the property you asked about,
        contacting you about your enquiry by call, WhatsApp, SMS or email, even if your number is registered on the National Do Not
        Call (DND) registry. Giving consent is voluntary, but without your phone number we cannot respond to your enquiry. You can
        withdraw consent as easily as you gave it: reply STOP on WhatsApp, tell us on a call, or email{" "}
        <a href={`mailto:${c.email}`}>{c.email}</a>. We will stop contacting you and stop processing your data within a reasonable
        time, unless the law requires us to keep it.
      </p>

      <h2>5. Who we share it with</h2>
      <p>We share your data only where needed to help you:</p>
      <ul>
        <li>
          <strong>Developers and property owners:</strong> where you have asked about a specific project or property, we may share your
          name and contact details with that developer or owner so they can arrange a visit, a quote or a booking.
        </li>
        <li>
          <strong>Service providers:</strong> we use trusted providers to run the Website, including Vercel (hosting), Supabase
          (secure database), ImageKit (images) and Resend (which emails our team when a new enquiry arrives). Maps on project pages
          are shown by Google Maps. These providers process data only on our instructions. Some of their servers may be located
          outside India; we transfer data only to countries not restricted by the Government of India.
        </li>
        <li>
          <strong>Authorities:</strong> where required by law, court order or a government authority.
        </li>
      </ul>

      <h2>6. How long we keep it</h2>
      <p>
        We keep enquiry data for as long as needed to assist you and for a reasonable period afterwards (generally up to 3 years from
        our last contact with you), unless the law requires us to keep it longer. Anonymous visit data is kept for up to 2 years. You
        can ask us to delete your data sooner (see below).
      </p>

      <h2>7. How we protect it</h2>
      <p>
        Data is sent over encrypted connections (HTTPS) and stored in a database protected by access controls, so that only
        authorised members of our team can see it. No method of transmission or storage is completely secure, but we take reasonable
        security measures and will notify you and the Data Protection Board of India of a personal data breach, as the law requires.
      </p>

      <h2>8. Your rights</h2>
      <p>You can, at any time:</p>
      <ul>
        <li>ask for a summary of the personal data we hold about you;</li>
        <li>ask us to correct, complete or update it;</li>
        <li>withdraw your consent and ask us to delete it, or ask us to stop contacting you;</li>
        <li>nominate another person to exercise these rights on your behalf;</li>
        <li>raise a grievance with us, and, if you are not satisfied with our response, complain to the Data Protection Board of India.</li>
      </ul>
      <p>
        To do any of this, write to <a href={`mailto:${c.email}`}>{c.email}</a>. We will respond within 30 days. Withdrawing consent
        does not affect anything we did with your data before you withdrew it.
      </p>

      <h2>9. Grievance officer</h2>
      <p>
        For any concern about your personal data or this policy, contact our Grievance Officer at <a href={`mailto:${c.email}`}>{c.email}</a> or{" "}
        <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a> ({c.hours}). We acknowledge grievances within 48 hours and resolve them within 30 days.
      </p>

      <h2>10. Children</h2>
      <p>The Website is meant for adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has given us their details, write to us and we will delete them.</p>

      <h2>11. Links to other sites</h2>
      <p>
        The Website links to WhatsApp, Instagram, Facebook, maps and developer websites. Those services have their own privacy
        policies, and we are not responsible for how they handle your data.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated.</p>
    </LegalPage>
  );
}
