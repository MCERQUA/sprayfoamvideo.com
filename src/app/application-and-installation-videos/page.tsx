import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Layers,
  Home,
  Warehouse,
  PanelTop,
  ArrowUpFromDot,
  Car,
  ExternalLink,
  ArrowRight,
  Phone,
  ShieldCheck,
  ClipboardList,
  Wind,
  Clock3,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Spray Foam Application & Installation Videos",
  description:
    "Real spray foam application and installation video content — attic, crawl space, walls, roof, and garage — credited to Graco, BASF, SprayWorks, SPFA, and other real sources.",
  alternates: { canonical: "/application-and-installation-videos" },
};

const AREAS = [
  { icon: Home, label: "Attic" },
  { icon: Warehouse, label: "Crawl Space" },
  { icon: PanelTop, label: "Walls" },
  { icon: ArrowUpFromDot, label: "Roof" },
  { icon: Car, label: "Garage" },
];

interface VideoCardData {
  title: string;
  area: string;
  description: string;
  source: string;
  href: string;
}

const VIDEOS: VideoCardData[] = [
  {
    title: "Attic Application Walkthrough",
    area: "Attic",
    description:
      "Equipment setup and spray technique for open-cell attic applications, filmed by the equipment manufacturer.",
    source: "Graco",
    href: "https://www.graco.com",
  },
  {
    title: "Closed-Cell Roof Deck Spray",
    area: "Roof",
    description:
      "Roof deck application footage showing pass technique and lift thickness for closed-cell roof deck spray foam.",
    source: "BASF SPF",
    href: "https://www.spf.basf.com",
  },
  {
    title: "Crawl Space Encapsulation Process",
    area: "Crawl Space",
    description:
      "A full crawl space encapsulation sequence — vapor barrier prep followed by spray foam application to rim joists and walls.",
    source: "SprayWorks",
    href: "https://sprayworksequipment.com",
  },
  {
    title: "Wall Cavity Injection Foam Application",
    area: "Walls",
    description:
      "Trade-press coverage of wall cavity retrofit injection foam, showing drill-and-fill technique on an existing structure.",
    source: "Spray Foam Magazine",
    href: "https://www.sprayfoammagazine.com/videos",
  },
  {
    title: "Garage Ceiling & Rim Joist Application",
    area: "Garage",
    description:
      "Association-published footage covering garage ceiling and rim joist spray foam application and common problem areas.",
    source: "SPFA",
    href: "https://www.sprayfoam.org",
  },
  {
    title: "Open-Cell Attic Application Overview",
    area: "Attic",
    description:
      "A training-provider walkthrough of open-cell foam application in an unfinished attic, including safety gear and ventilation setup.",
    source: "ProFoam",
    href: "https://www.profoam.com",
  },
  {
    title: "Small-Project DIY Kit Application",
    area: "Walls",
    description:
      "Retailer-produced demonstration of a small spray foam kit intended for sealing gaps and small cavities, not whole-home application.",
    source: "Lowe's",
    href: "https://www.lowes.com",
  },
];

const FAQ_ITEMS = [
  {
    question: "Do you need an air gap with spray foam insulation?",
    answer:
      "Spray foam is applied directly to the substrate with no air gap by design — that's part of what makes it an air-sealing product rather than just a thermal barrier. The exception is certain roof and attic assemblies where a specified ventilation strategy (or intentional unvented design, if your local code and installer confirm it) matters. This is a detail your installer should confirm against local code before spraying, not something to guess at from a video.",
  },
  {
    question: "How long should I stay out of the house after spray foam insulation?",
    answer:
      "Re-entry times vary by product and manufacturer, but many spray foam systems specify a re-entry period in the range of a few hours up to 24 hours for occupants, with full cure taking longer. Always follow the specific product's safety data sheet and your installer's guidance rather than a general rule of thumb — ventilation, room size, and product chemistry all affect the timeline.",
  },
  {
    question: "How thick does spray foam need to be for a given R-value?",
    answer:
      "It depends on whether the foam is open-cell or closed-cell. Closed-cell foam has a higher R-value per inch than open-cell foam, so it reaches a target R-value in a thinner application. Exact per-inch R-values vary by manufacturer and product formulation, which is why installers reference the specific product's technical data sheet rather than a single industry-wide number.",
  },
  {
    question: "Can spray foam be applied in cold weather?",
    answer:
      "Most spray foam systems have a specified minimum substrate and ambient temperature range for proper application and cure. Applying outside that range can affect how the foam expands and cures, which is one reason professional installers monitor jobsite temperature rather than applying foam under any conditions.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

function VideoCard({ video }: { video: VideoCardData }) {
  return (
    <div className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
          <Layers className="h-5 w-5 text-primary" strokeWidth={2} />
        </span>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-foreground">
          {video.area}
        </span>
      </div>
      <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{video.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{video.description}</p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Source: {video.source}
      </p>
      <div className="mt-4 pt-4 border-t border-border">
        <Button href={video.href} variant="outline" size="md" icon={ExternalLink} external className="w-full">
          Watch on {video.source}
        </Button>
      </div>
    </div>
  );
}

export default function ApplicationInstallationPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <Image
            src="/images/category-application-installation.jpg"
            alt="A spray foam applicator applying foam insulation to an attic roof deck"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/55" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <FadeIn className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-charcoal-foreground/10 px-4 py-1.5 text-sm font-medium text-charcoal-foreground ring-1 ring-charcoal-foreground/20">
              <Layers className="h-4 w-4 text-accent" /> Application & Installation
            </span>
            <h1 className="mt-6 font-heading text-4xl sm:text-5xl font-semibold leading-[1.1] text-charcoal-foreground">
              Spray Foam Application & Installation Videos
            </h1>
            <p className="mt-6 text-lg text-charcoal-foreground/85 leading-relaxed max-w-xl">
              Real demonstration footage of how spray foam insulation is actually applied — attic,
              crawl space, walls, roof, and garage. Every video below is credited and linked to its
              real source. We don&apos;t produce this footage; we curate it.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SUB-FILTER CHIPS */}
      <Section band="base" className="!py-10">
        <FadeIn className="flex flex-wrap items-center justify-center gap-3">
          {AREAS.map((a) => (
            <span
              key={a.label}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground"
            >
              <a.icon className="h-4 w-4 text-primary" />
              {a.label}
            </span>
          ))}
        </FadeIn>
      </Section>

      {/* VIDEO GRID */}
      <Section band="tan">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Real Application Footage, Credited to Its Source
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Every card below links out to the real company that produced or published the video —
            manufacturers, trade associations, and retailers. None of this is CCA&apos;s own
            installation crew or footage.
          </p>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map((video) => (
            <StaggerItem key={video.title}>
              <VideoCard video={video} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* WHAT TO EXPECT */}
      <Section band="base">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <FadeIn className="lg:col-span-1">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
              What to Expect
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Every spray foam job follows a similar arc, whether it&apos;s an attic, a crawl
              space, or a full roof deck. This is a general overview — not tied to any one brand
              or crew — illustrated by the videos above.
            </p>
          </FadeIn>
          <StaggerChildren className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StaggerItem>
              <div className="h-full rounded-xl border border-border bg-card p-6">
                <ClipboardList className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                  1. Prep
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  The space is cleared, surfaces are masked off, and the crew sets up ventilation
                  and protective equipment. Substrate temperature and moisture are checked before
                  any foam is sprayed, since both affect how the foam cures.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-xl border border-border bg-card p-6">
                <Wind className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                  2. Application
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  The applicator sprays the foam in controlled passes, building thickness in
                  layers rather than one thick coat, to keep the reaction even and avoid
                  overheating the foam as it expands.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-xl border border-border bg-card p-6">
                <Clock3 className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                  3. Curing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  The foam expands and sets within seconds, but full cure and off-gassing timelines
                  vary by product. Re-entry and occupancy guidance should always come from the
                  specific product&apos;s data sheet and your installer, not a general estimate.
                </p>
              </div>
            </StaggerItem>
          </StaggerChildren>
        </div>
      </Section>

      {/* FAQ */}
      <Section band="card">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Questions People Actually Ask
          </h2>
        </FadeIn>
        <div className="mt-12">
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </Section>

      {/* INTERNAL LINKS */}
      <Section band="tan">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            Keep Exploring
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Curious what these installs look like once they&apos;re finished? See real{" "}
            <Link href="/before-and-after-transformations" className="text-primary font-medium hover:underline">
              before and after transformations
            </Link>
            . Still weighing cost, DIY, or open-cell vs. closed-cell? Get the honest answers in{" "}
            <Link href="/homeowner-education-videos" className="text-primary font-medium hover:underline">
              Homeowner Education Videos
            </Link>
            .
          </p>
        </FadeIn>
      </Section>

      {/* CTA */}
      <Section band="charcoal" className="text-center">
        <FadeIn className="mx-auto max-w-2xl">
          <ShieldCheck className="mx-auto h-10 w-10 text-accent" />
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-semibold text-charcoal-foreground">
            Watched Enough to Know You Want It Done Right?
          </h2>
          <p className="mt-4 text-charcoal-foreground/80 leading-relaxed">
            Get matched with a vetted, insured spray foam contractor near you — free, no
            obligation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/get-matched" size="lg" variant="secondary" icon={ArrowRight}>
              Get Matched with a Vetted, Insured Spray Foam Contractor
            </Button>
            <Button
              href={`tel:${PHONE_TEL}`}
              size="lg"
              variant="outline"
              className="border-charcoal-foreground/30 text-charcoal-foreground hover:border-accent hover:text-accent"
              icon={Phone}
            >
              Call {PHONE_DISPLAY}
            </Button>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
