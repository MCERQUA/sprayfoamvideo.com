import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PlayCircle,
  Layers,
  Sparkles,
  GraduationCap,
  Wrench,
  ArrowRight,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { ServiceCard } from "@/components/ui/ServiceCard";

export const metadata: Metadata = {
  title: "See Spray Foam Insulation in Action",
  description:
    "Real application, training, and before/after spray foam video content — curated in one place, credited to its real sources. Get matched with a vetted, insured contractor.",
  alternates: { canonical: "/" },
};

const CATEGORIES = [
  {
    icon: Layers,
    title: "Application & Installation",
    description: "Real demonstration footage — attic, crawl space, walls, roof, and more.",
    href: "/application-and-installation-videos",
  },
  {
    icon: Sparkles,
    title: "Before & After Transformations",
    description: "See real outcomes — credited project footage, not fabricated case studies.",
    href: "/before-and-after-transformations",
  },
  {
    icon: PlayCircle,
    title: "Homeowner Education",
    description: "The questions people actually search, answered with real video.",
    href: "/homeowner-education-videos",
  },
  {
    icon: GraduationCap,
    title: "Installer Training & Equipment",
    description: "Real training providers and equipment demos, all in one directory.",
    href: "/installer-training-and-equipment-videos",
  },
];

const QUICK_ANSWERS = [
  { q: "Is spray foam insulation worth it?", href: "/homeowner-education-videos" },
  { q: "How much does it cost?", href: "/homeowner-education-videos" },
  { q: "Open cell vs. closed cell — what's the difference?", href: "/homeowner-education-videos" },
  { q: "Can I install it myself, or do I need a pro?", href: "/homeowner-education-videos" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-applicator-spraying-attic.jpg"
            alt="A spray foam applicator in protective gear spraying foam insulation in an attic"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/55" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <FadeIn className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-charcoal-foreground/10 px-4 py-1.5 text-sm font-medium text-charcoal-foreground ring-1 ring-charcoal-foreground/20">
              <PlayCircle className="h-4 w-4 text-accent" /> A Contractors Choice Agency resource
            </span>
            <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] text-charcoal-foreground">
              See Spray Foam Insulation in Action
            </h1>
            <p className="mt-6 text-lg text-charcoal-foreground/85 leading-relaxed max-w-xl">
              Real application, training, and before/after video content — all in one place,
              credited to its real sources.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="/application-and-installation-videos" size="lg">
                Browse Videos <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="/get-matched"
                size="lg"
                variant="outline"
                className="border-charcoal-foreground/30 text-charcoal-foreground hover:border-accent hover:text-accent"
              >
                Get Matched with a Vetted Contractor
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CATEGORY GRID */}
      <Section band="base">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Where Do You Want to Start?
          </h2>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((c) => (
            <StaggerItem key={c.title}>
              <ServiceCard icon={c.icon} title={c.title} description={c.description} href={c.href} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* WHY WE BUILT THIS */}
      <Section band="tan">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
              Why We Built This
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We don&apos;t produce this footage. SprayFoamVideo curates real videos from
              manufacturers, trade associations, and training providers — every source credited
              and linked, never presented as our own. If you&apos;re looking for the actual
              production companies, you won&apos;t find a fake portfolio here.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              What CCA actually does is real: matching homeowners with vetted, insured spray
              foam contractors. Once you&apos;ve seen enough to know what you want,{" "}
              <Link href="/get-matched" className="text-primary font-medium hover:underline">
                Get Matched
              </Link>{" "}
              is the next step.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/equipment-closeup-gun-hose.jpg"
              alt="Close-up of a spray foam gun and heated hose"
              fill
              className="object-cover"
            />
          </FadeIn>
        </div>
      </Section>

      {/* QUICK ANSWERS */}
      <Section band="accent-wash">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Quick Answers
          </h2>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {QUICK_ANSWERS.map((item) => (
            <StaggerItem key={item.q}>
              <Link
                href={item.href}
                className="group flex h-full items-center gap-3 rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer"
              >
                <PlayCircle className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm font-medium leading-relaxed text-foreground">
                  {item.q}{" "}
                  <span className="font-semibold text-primary group-hover:underline">
                    Watch →
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* FINAL CTA */}
      <Section band="charcoal" className="text-center">
        <FadeIn className="mx-auto max-w-2xl">
          <ShieldCheck className="mx-auto h-10 w-10 text-accent" />
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-semibold text-charcoal-foreground">
            Ready to Talk to Someone?
          </h2>
          <p className="mt-4 text-charcoal-foreground/80 leading-relaxed">
            Get matched with a vetted, insured spray foam contractor near you — free, no
            obligation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/get-matched" size="lg" variant="secondary" icon={ArrowRight}>
              Get Matched
            </Button>
            <Button
              href="tel:+18449675247"
              size="lg"
              variant="outline"
              className="border-charcoal-foreground/30 text-charcoal-foreground hover:border-accent hover:text-accent"
              icon={Phone}
            >
              Call 844-967-5247
            </Button>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
