import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Important information about the project and property details shown on the ${site.name} website.`,
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      intro="Please read this before relying on any information on the Website."
    >
      <h2>Information is indicative</h2>
      <p>
        All project and property information on this Website, including prices, offers, configurations, carpet areas, amenities,
        specifications, floor plans, possession timelines, images, walkthroughs and maps, is indicative and for general information
        only. Images and renders may be artist&apos;s impressions, and furniture and fittings shown may not be part of the offering.
        Details are subject to change by the developer or owner without notice.
      </p>

      <h2>Not an offer</h2>
      <p>
        Nothing on this Website is an offer, invitation to offer, or a binding commitment of any kind. Any booking or purchase is
        governed solely by the agreement for sale, allotment letter or other documents executed between you and the developer or
        owner.
      </p>

      <h2>RERA</h2>
      <p>
        {site.name} is a real estate agent registered with MahaRERA under registration number {site.rera}. Projects registered under the Real Estate (Regulation and
        Development) Act, 2016 can be verified on the MahaRERA website at{" "}
        <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noopener noreferrer">
          maharera.maharashtra.gov.in
        </a>
        . Please check the project&apos;s registration number, approvals and details there, and with the developer, before you make
        any payment or decision.
      </p>

      <h2>Independent advice</h2>
      <p>
        Our guidance is offered in good faith but is not legal, tax or financial advice. We recommend consulting your own legal and
        financial advisors before purchasing or renting property.
      </p>

      <h2>Trademarks</h2>
      <p>
        Project names, developer names and logos belong to their respective owners and are used only to identify the projects we
        represent or advise on.
      </p>

      <p>
        See also our <Link href="/terms">Terms of Use</Link>.
      </p>
    </LegalPage>
  );
}
