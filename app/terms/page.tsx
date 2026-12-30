import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for the ${site.name} website: listing information, enquiries, RERA disclosures, intellectual property and governing law.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  const c = site.contact;
  return (
    <LegalPage
      title="Terms of Use"
      intro={`These terms apply to your use of the ${site.name} website (the "Website"). By using the Website you agree to them. If you do not agree, please do not use the Website.`}
    >
      <h2>1. About us and the Website</h2>
      <p>
        {site.name} is a real estate advisory and channel partner based in {c.address.city}, India. The Website presents residential
        projects and properties for sale or rent and lets you contact us about them. We act as an intermediary between buyers or
        tenants and developers or owners; we are not the developer or owner of the properties shown unless we say so.
      </p>

      <h2>2. Information on the Website</h2>
      <p>
        Project and property details, including prices, configurations, carpet areas, amenities, possession dates, floor plans,
        images and maps, are provided for general information. They are based on material from developers, owners and public
        sources, may be artist&apos;s impressions, and can change without notice. They do not form an offer, contract or
        commitment. Please read our <Link href="/disclaimer">Disclaimer</Link> and verify all details with the developer and the
        MahaRERA website before making any decision.
      </p>

      <h2>3. Enquiries and communication</h2>
      <p>
        When you submit a form or contact us, you confirm that the details you give are your own and accurate, and you agree that we
        and, where relevant, the developer or owner of the property you asked about may contact you by phone, SMS, WhatsApp or email
        about your enquiry, even if your number is registered on the National Do Not Call registry. You can ask us to stop at any time
        by writing to <a href={`mailto:${c.email}`}>{c.email}</a>.
      </p>

      <h2>4. Our fees</h2>
      <p>
        For most primary (new launch) purchases our fee is paid by the developer. For resale, rentals and other services, any fee
        payable by you will be agreed in writing before you commit. Nothing on the Website creates a brokerage obligation on its own.
      </p>

      <h2>5. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>submit false, misleading or someone else&apos;s information;</li>
        <li>copy, scrape or republish content from the Website for commercial purposes without our written permission;</li>
        <li>interfere with the Website&apos;s security or operation, or try to access areas you are not authorised to use;</li>
        <li>use the Website for any unlawful purpose.</li>
      </ul>

      <h2>6. Intellectual property</h2>
      <p>
        The Blueprint X Realty name, logo, design and original text on the Website belong to us. Project names, logos, images and
        brochures belong to their respective developers and are used for the purpose of marketing their projects.
      </p>

      <h2>7. Links to other sites</h2>
      <p>
        The Website links to third-party sites and services such as WhatsApp, Instagram, Facebook, maps and developer websites. We
        do not control them and are not responsible for their content or practices.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        The Website is provided &quot;as is&quot;. To the extent permitted by law, we are not liable for any loss arising from your
        reliance on information on the Website, from any decision to buy, sell or rent property, or from the Website being
        unavailable or containing errors. Any transaction is between you and the developer or owner, under the agreements you sign
        with them.
      </p>

      <h2>9. Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/cookie-policy">Cookie Policy</Link> explain how we
        handle your data, and form part of these terms.
      </p>

      <h2>10. Changes</h2>
      <p>We may update these terms from time to time. The version on this page applies from the date shown above.</p>

      <h2>11. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts in Mumbai, Maharashtra have exclusive jurisdiction over any dispute
        relating to the Website.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${c.email}`}>{c.email}</a> or{" "}
        <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a>.
      </p>
    </LegalPage>
  );
}
