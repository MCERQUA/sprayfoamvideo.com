import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PlayCircle,
  AlertTriangle,
  Wrench,
  DollarSign,
  Droplets,
  Clock3,
  GitCompare,
  Scale,
  ExternalLink,
  ArrowRight,
  Phone,
  ShieldCheck,
  ClipboardCheck,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Homeowner Education Videos — Spray Foam Questions Answered",
  description:
    "Real answers to the spray foam insulation questions homeowners actually search — cost, pros and cons, open cell vs. closed cell, DIY vs. professional — each paired with real video content.",
  alternates: { canonical: "/homeowner-education-videos" },
};

interface Module {
  icon: typeof PlayCircle;
  question: string;
  answer: string;
  source: string;
  href: string;
  videoLabel: string;
}

const MODULES: Module[] = [
  {
    icon: AlertTriangle,
    question: "What is the downside of spray foam insulation?",
    answer:
      "Spray foam costs more upfront than fiberglass batts, it has to be installed by someone who mixes and applies it correctly (a bad mix ratio or application in the wrong conditions can cause real problems), and once it's in place it's difficult and expensive to remove if something needs to be redone. It also requires the space to be vacated for a period during and after application. None of that means it's a bad product — it means it's a product where installation quality matters more than with some alternatives.",
    source: "Spray Foam Magazine",
    href: "https://www.sprayfoammagazine.com/videos",
    videoLabel: "Trade-press coverage on spray foam installation issues and how to avoid them",
  },
  {
    icon: Wrench,
    question: "Is it possible to do spray foam insulation yourself?",
    answer:
      "Small DIY spray foam kits exist and are genuinely useful for sealing gaps, cracks, and small cavities — that's what retailers like Lowe's sell them for. Whole-home or large-cavity spray foam application is a different scale of job: it requires proprietary equipment, precise chemical mixing, and protective gear, which is why it's typically done by licensed, trained applicators rather than as a weekend project.",
    source: "Lowe's",
    href: "https://www.lowes.com",
    videoLabel: "Retailer demonstration of a small-scale DIY spray foam kit",
  },
  {
    icon: DollarSign,
    question: "How much does it cost to spray foam 1,000 or 2,000 square feet?",
    answer:
      "Cost depends on square footage, whether you choose open-cell or closed-cell foam (closed-cell costs more per board foot but delivers a higher R-value per inch), the thickness applied, and your region. Rather than quote a single number that won't match every home, the honest answer is that pricing varies enough by project that a real quote from a local, insured contractor is the only reliable way to know your actual cost.",
    source: "SPFA",
    href: "https://www.sprayfoam.org",
    videoLabel: "Association-published overview of spray foam cost factors",
  },
  {
    icon: Droplets,
    question: "Can mold grow behind spray foam insulation?",
    answer:
      "Properly applied spray foam is an air and moisture barrier, which generally makes conditions less favorable for mold growth compared to materials that trap moisture, like wet fiberglass. That said, mold can still occur if foam is applied over a substrate that already had moisture trapped in it, or if there's an ongoing water intrusion issue the foam doesn't address. Foam controls air movement — it doesn't fix an active leak.",
    source: "BASF SPF",
    href: "https://www.spf.basf.com",
    videoLabel: "Manufacturer resource on moisture management with spray foam assemblies",
  },
  {
    icon: Clock3,
    question: "What is the average lifespan of spray foam insulation?",
    answer:
      "Spray foam is generally considered a long-lasting insulation product, often cited by manufacturers as lasting the lifetime of the structure when properly installed, because unlike batt insulation it doesn't settle, sag, or compress over time. Actual longevity depends on installation quality and whether the foam is exposed to conditions (like direct UV light, if left uncovered) it wasn't designed for.",
    source: "ProFoam",
    href: "https://www.profoam.com",
    videoLabel: "Training-provider explainer on spray foam durability and what affects it",
  },
  {
    icon: GitCompare,
    question: "Open cell vs. closed cell — what's the real difference?",
    answer:
      "Open-cell foam is lighter, less expensive, and more flexible, with a lower R-value per inch — it's a good fit for interior wall cavities and sound dampening. Closed-cell foam is denser, costs more, delivers a higher R-value per inch, and adds structural rigidity and a degree of moisture resistance, which is why it's common in roof decks and exterior applications. Neither is universally &quot;better&quot; — the right choice depends on the application.",
    source: "SprayWorks",
    href: "https://sprayworksequipment.com",
    videoLabel: "Side-by-side video comparison of open-cell and closed-cell application",
  },
  {
    icon: Scale,
    question: "Spray foam vs. fiberglass — what actually changes?",
    answer:
      "Fiberglass batts insulate but don't air-seal — gaps around the batts let air move freely, which is where a lot of real-world heat loss happens. Spray foam insulates and air-seals in the same step, which is why it often outperforms fiberglass at the same nominal R-value in real homes. Fiberglass remains cheaper and easier to install or replace, which is a legitimate reason it's still widely used.",
    source: "Graco",
    href: "https://www.graco.com",
    videoLabel: "Manufacturer-produced side-by-side comparison of foam and batt insulation",
  },
];

const FAQ_ITEMS = MODULES.map((m) => ({ question: m.question, answer: m.answer }));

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

export default function HomeownerEducationPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <Image
            src="/images/category-homeowner-education.jpg"
            alt="A homeowner reviewing spray foam insulation options in an attic"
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
              <PlayCircle className="h-4 w-4 text-accent" /> Homeowner Education
            </span>
            <h1 className="mt-6 font-heading text-4xl sm:text-5xl font-semibold leading-[1.1] text-charcoal-foreground">
              What People Actually Ask About Spray Foam
            </h1>
            <p className="mt-6 text-lg text-charcoal-foreground/85 leading-relaxed max-w-xl">
              Real questions homeowners search, answered honestly and illustrated with real video
              — no sales pitch, no fabricated numbers, no insurance-adjacent claims.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* QUESTION-LED MODULE GRID */}
      <Section band="base">
        <StaggerChildren className="grid grid-cols-1 gap-6">
          {MODULES.map((m) => (
            <StaggerItem key={m.question}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 rounded-xl border border-border bg-card p-6 sm:p-8">
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <m.icon className="h-4.5 w-4.5 text-primary" />
                    </span>
                    <h2 className="font-heading text-xl font-semibold text-foreground">
                      {m.question}
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.answer}</p>
                </div>
                <div className="flex flex-col justify-between rounded-lg bg-secondary/60 p-5">
                  <div>
                    <PlayCircle className="h-6 w-6 text-primary" />
                    <p className="mt-2 text-sm leading-relaxed text-foreground">{m.videoLabel}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Source: {m.source}
                    </p>
                  </div>
                  <Button href={m.href} variant="outline" size="md" icon={ExternalLink} external className="mt-4 w-full">
                    Watch on {m.source}
                  </Button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* WHY PROFESSIONAL INSTALLATION MATTERS */}
      <Section band="tan">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Why Professional Installation Matters
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            This isn&apos;t a case against DIY in general — it&apos;s a factual look at what a
            professional installer is actually managing on a spray foam job.
          </p>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StaggerItem>
            <div className="h-full rounded-xl border border-border bg-card p-6">
              <ClipboardCheck className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                Code Compliance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Thickness, ignition barrier, and ventilation requirements vary by jurisdiction and
                assembly type — a licensed installer knows what your local code actually requires.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="h-full rounded-xl border border-border bg-card p-6">
              <Wrench className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                Mixing Ratios
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Spray foam is a two-component chemical reaction. An off-ratio mix can cause
                shrinkage, odor, or foam that never fully cures correctly.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="h-full rounded-xl border border-border bg-card p-6">
              <Droplets className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                Ventilation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Proper ventilation during and after application protects occupants and affects how
                evenly the foam cures.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="h-full rounded-xl border border-border bg-card p-6">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                Warranty
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Many manufacturer product warranties require installation by a certified applicator
                — a DIY application typically won&apos;t carry the same coverage.
              </p>
            </div>
          </StaggerItem>
        </StaggerChildren>
      </Section>

      {/* FAQ */}
      <Section band="card">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Frequently Asked Questions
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
            Want to see these differences in action?{" "}
            <Link href="/application-and-installation-videos" className="text-primary font-medium hover:underline">
              Watch real application videos
            </Link>
            , or see the finished results in{" "}
            <Link href="/before-and-after-transformations" className="text-primary font-medium hover:underline">
              Before & After Transformations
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
            Have More Questions Than a Video Can Answer?
          </h2>
          <p className="mt-4 text-charcoal-foreground/80 leading-relaxed">
            Get matched with a vetted, insured spray foam contractor who can walk your specific
            space — free, no obligation.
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
