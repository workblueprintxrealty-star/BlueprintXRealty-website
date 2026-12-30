import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import CookieChoice from "@/components/CookieChoice";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `How ${site.name} uses cookies and browser storage on this website, what each one does, and how you can control or clear them.`,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="This policy explains the small pieces of information the Website stores in your browser, what they are for, and how you can control them."
    >
      <h2>1. What we store</h2>
      <p>
        Instead of advertising cookies, the Website uses your browser&apos;s own storage (local storage and session storage) for a
        few simple purposes. We do not use third-party advertising, retargeting or social media tracking cookies.
      </p>
      <div className="legal__table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Purpose</th>
              <th>Type</th>
              <th>Kept for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>bx-consent</td>
              <td>Remembers your choice on this banner.</td>
              <td>Essential</td>
              <td>Until you clear it</td>
            </tr>
            <tr>
              <td>bx-shortlist</td>
              <td>Remembers the properties you have shortlisted.</td>
              <td>Functional</td>
              <td>Until you clear it</td>
            </tr>
            <tr>
              <td>bx-intro-seen</td>
              <td>Shows the opening animation only once per visit.</td>
              <td>Functional</td>
              <td>Until you close the tab</td>
            </tr>
            <tr>
              <td>bx-vid</td>
              <td>A random visitor number, so we can count unique visitors without knowing who you are.</td>
              <td>Analytics</td>
              <td>Until you clear it</td>
            </tr>
            <tr>
              <td>bx-sid, bx-src</td>
              <td>A random session number and the site or campaign that referred you.</td>
              <td>Analytics</td>
              <td>Until you close the tab</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The admin area of the Website, used only by our team, also sets secure sign-in cookies. These are not set for visitors.
      </p>

      <h2>2. Third-party services</h2>
      <p>
        When you open a map, a WhatsApp chat, or our Instagram or Facebook pages, those services may set their own cookies under
        their own policies. Images on the Website are delivered by ImageKit, which does not set tracking cookies.
      </p>

      <h2>3. Your choices</h2>
      <p>
        Essential and functional storage is needed for the Website to work as you expect. Analytics storage is optional: you can
        decline it below or on the banner, and we will stop recording your visits. You can also clear site data at any time from your
        browser settings.
      </p>
      <CookieChoice />

      <p>
        For more on how we handle personal data, see our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
