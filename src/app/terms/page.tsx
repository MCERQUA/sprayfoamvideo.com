import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { EMAIL, HQ_ADDRESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for SprayFoamVideo.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Section band="base" className="pt-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold text-foreground">Terms of Use</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: August 2026</p>

        <div className="mt-10 space-y-8 text-foreground/85 leading-relaxed">
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">Content Curation &amp; Third-Party Sources</h2>
            <p className="mt-3">
              SprayFoamVideo curates and links to real, third-party video content about spray
              foam insulation from manufacturers, trade associations, and training providers. We
              do not produce this content and are not affiliated with, sponsored by, or endorsed
              by any company or organization referenced on this site unless explicitly stated.
              Every source is credited to the best of our knowledge; if you believe a credit is
              inaccurate, contact us and we will correct it promptly.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">Educational Purpose</h2>
            <p className="mt-3">
              Content on this site is general educational information about spray foam
              insulation, not professional engineering, construction, or insurance advice. Cost
              figures referenced are general ranges, not quotes.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">No Guarantee of Match</h2>
            <p className="mt-3">
              Submitting the Get Matched form does not guarantee you will be connected with a
              contractor, and does not obligate you to hire any contractor we introduce you to.
              Contractors Choice Agency reviews license and insurance documentation for
              contractors in its network but is not a party to, and is not liable for, any
              agreement you enter into with a contractor.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">Limitation of Liability</h2>
            <p className="mt-3">
              SprayFoamVideo and Contractors Choice Agency are not liable for any damages arising
              from your use of this site, third-party content referenced or linked here, or your
              decision to hire any contractor, whether or not introduced through our matching
              service.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">Contact</h2>
            <p className="mt-3">Questions about these terms: {EMAIL} — {HQ_ADDRESS}.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
