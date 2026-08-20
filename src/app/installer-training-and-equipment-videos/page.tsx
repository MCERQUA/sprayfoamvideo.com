import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Wrench,
  ExternalLink,
  ArrowRight,
  Phone,
  ShieldCheck,
  Info,
  BookOpen,
  Settings2,
  Droplet,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Installer Training & Equipment Videos",
  description:
    "A directory of real spray foam training providers and equipment demonstration videos — SPFA, ProFoam, SprayWorks, BASF, and Graco — for aspiring and working applicators.",
  alternates: { canonical: "/installer-training-and-equipment-videos" },
};

interface ProviderCard {
  name: string;
  description: string;
  href: string;
}

const PROVIDERS: ProviderCard[] = [
  {
    name: "SPFA (Spray Polyurethane Foam Alliance)",
    description:
      "The trade association for the spray foam industry — publishes technical resources, safety guidance, and professional certification pathways for applicators.",
    href: "https://www.sprayfoam.org",
  },
  {
    name: "ProFoam",
    description:
      "A training provider running hands-on spray foam applicator courses covering equipment operation, safety, and application technique.",
    href: "https://www.profoam.com",
  },
  {
    name: "SprayWorks",
    description:
      "An equipment and materials supplier that also runs a training program and free online resources for applicators learning the trade.",
    href: "https://sprayworksequipment.com",
  },
  {
    name: "BASF",
    description:
      "A major spray foam chemical manufacturer offering applicator training tied to its own product systems and technical support.",
    href: "https://www.spf.basf.com",
  },
  {
    name: "Graco",
    description:
      "The leading manufacturer of spray foam proportioning equipment — publishes equipment operation, setup, and maintenance training content.",
    href: "https://www.graco.com",
  },
];

const EQUIPMENT_VIDEOS = [
  {
    title: "Proportioner Startup & Shutdown Procedure",
    description:
      "Manufacturer-published walkthrough of correctly starting up and shutting down a plural-component spray foam rig to protect the equipment and the chemical system.",
    href: "https://www.graco.com",
  },
  {
    title: "Spray Gun Cleaning & Assembly",
    description:
      "Equipment-care demonstration covering gun disassembly, cleaning, and reassembly — routine maintenance that keeps application quality consistent.",
    href: "https://www.graco.com",
  },
];

function ProviderCardBlock({ provider }: { provider: ProviderCard }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
        <GraduationCap className="h-5 w-5 text-primary" strokeWidth={2} />
      </span>
      <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{provider.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground flex-1">
        {provider.description}
      </p>
      <div className="mt-4 pt-4 border-t border-border">
        <Button href={provider.href} variant="outline" size="md" icon={ExternalLink} external className="w-full">
          Visit {provider.name.split(" (")[0]}
        </Button>
      </div>
    </div>
  );
}

export default function InstallerTrainingPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <Image
            src="/images/category-installer-training.jpg"
            alt="Spray foam equipment and hoses staged for an installer training demonstration"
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
              <GraduationCap className="h-4 w-4 text-accent" /> Installer Training & Equipment
            </span>
            <h1 className="mt-6 font-heading text-4xl sm:text-5xl font-semibold leading-[1.1] text-charcoal-foreground">
              Real Training Content, From Real Providers, In One Place
            </h1>
            <p className="mt-6 text-lg text-charcoal-foreground/85 leading-relaxed max-w-xl">
              CCA does not run, sponsor, or certify any spray foam training program. This page is
              a directory of real, independent training providers and equipment manufacturers —
              every link goes to their own site.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* PROVIDER DIRECTORY */}
      <Section band="base">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Training Providers
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            These are the real organizations training and certifying spray foam applicators in the
            industry today. Click through to any of them to see their current programs and
            requirements directly.
          </p>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROVIDERS.map((p) => (
            <StaggerItem key={p.name}>
              <ProviderCardBlock provider={p} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* HOW TO BECOME AN APPLICATOR */}
      <Section band="tan">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Info className="h-3.5 w-3.5" /> General guidance
            </div>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-semibold text-foreground">
              How to Become a Spray Foam Applicator
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              There isn&apos;t one single national license for spray foam application — requirements
              vary by state, and in some states there&apos;s no dedicated license at all, though
              general contractor or insulation contractor licensing may still apply. What&apos;s
              consistent is that most working applicators go through manufacturer or
              association-run training that covers chemical safety, equipment operation, and
              proper application technique before working on real jobs.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Rather than inventing a generic step-by-step checklist, the most accurate path is to
              go directly to the providers above — SPFA, ProFoam, SprayWorks, BASF, and Graco all
              publish their current course offerings, and requirements can change, so their own
              sites are the source of truth.
            </p>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 gap-4">
            <StaggerItem>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Association and manufacturer-run courses typically cover chemistry basics,
                  safety data sheets, and personal protective equipment.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
                <Settings2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Hands-on equipment training covers proportioner setup, spray gun operation, and
                  routine maintenance.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  State licensing and insurance requirements vary — check your state&apos;s
                  contractor licensing board directly rather than relying on a national assumption.
                </p>
              </div>
            </StaggerItem>
          </StaggerChildren>
        </div>
      </Section>

      {/* EQUIPMENT OPERATION */}
      <Section band="base">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Equipment Operation
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Manufacturer-produced equipment demos for applicators researching gear — startup,
            shutdown, and routine maintenance.
          </p>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {EQUIPMENT_VIDEOS.map((v) => (
            <StaggerItem key={v.title}>
              <div className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <Droplet className="h-5 w-5 text-primary" strokeWidth={2} />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground flex-1">
                  {v.description}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Source: Graco
                </p>
                <div className="mt-4 pt-4 border-t border-border">
                  <Button href={v.href} variant="outline" size="md" icon={ExternalLink} external className="w-full">
                    Watch on Graco
                  </Button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* INTERNAL LINKS */}
      <Section band="tan">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            Keep Exploring
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Want to see these techniques applied on real jobs?{" "}
            <Link href="/application-and-installation-videos" className="text-primary font-medium hover:underline">
              Watch application & installation videos
            </Link>
            .
          </p>
        </FadeIn>
      </Section>

      {/* DUAL-PATH CTA */}
      <Section band="charcoal">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <FadeIn className="rounded-xl border border-charcoal-foreground/15 bg-charcoal-foreground/5 p-8">
            <Wrench className="h-8 w-8 text-accent" />
            <h2 className="mt-4 font-heading text-2xl font-semibold text-charcoal-foreground">
              Training to Become an Applicator?
            </h2>
            <p className="mt-3 text-charcoal-foreground/80 leading-relaxed">
              Go straight to the providers above — SPFA, ProFoam, SprayWorks, BASF, and Graco all
              run their own current programs.
            </p>
            <Button
              href="https://www.sprayfoam.org"
              external
              size="lg"
              variant="outline"
              icon={ExternalLink}
              className="mt-6 border-charcoal-foreground/30 text-charcoal-foreground hover:border-accent hover:text-accent"
            >
              Start with SPFA
            </Button>
          </FadeIn>
          <FadeIn delay={0.05} className="rounded-xl border border-charcoal-foreground/15 bg-charcoal-foreground/5 p-8 text-center lg:text-left">
            <ShieldCheck className="h-8 w-8 text-accent" />
            <h2 className="mt-4 font-heading text-2xl font-semibold text-charcoal-foreground">
              Looking to Hire, Not Train?
            </h2>
            <p className="mt-3 text-charcoal-foreground/80 leading-relaxed">
              If you landed here as a homeowner, you&apos;re in the wrong place — get matched with
              a vetted, insured spray foam contractor instead.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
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
        </div>
      </Section>
    </>
  );
}
