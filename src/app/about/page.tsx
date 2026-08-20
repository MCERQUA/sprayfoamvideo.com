import type { Metadata } from "next";
import Image from "next/image";
import { PlayCircle, ShieldCheck, Handshake, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";

export const metadata: Metadata = {
  title: "About SprayFoamVideo",
  description:
    "SprayFoamVideo is a Contractors Choice Agency resource curating real spray foam video content from manufacturers, trade associations, and training providers.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <Image
            src="/images/attic-clean-finished-foam.jpg"
            alt="A finished attic with spray foam insulation neatly applied"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28 text-center">
          <FadeIn>
            <p className="text-sm font-medium text-charcoal-foreground/70">Home / About</p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold text-charcoal-foreground">
              About SprayFoamVideo
            </h1>
          </FadeIn>
        </div>
      </section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl space-y-6 text-foreground/90 leading-relaxed">
          <p>
            SprayFoamVideo is a curated collection of real spray foam video content —
            application demonstrations, before/after transformations, homeowner education, and
            installer training footage — from manufacturers, trade associations, and training
            providers. It&apos;s organized to help homeowners understand spray foam insulation
            and see real results, and to help installers find real training resources.
          </p>
          <p>
            We don&apos;t produce this video content ourselves, and we&apos;re not a video
            production company. Every source referenced on this site is credited and linked to
            its real origin — we&apos;re the curator, not the creator.
          </p>
        </FadeIn>
      </Section>

      <Section band="tan">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground text-center">
              Who Operates This Site
            </h2>
          </FadeIn>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <FadeIn delay={0.05} className="text-center">
              <PlayCircle className="mx-auto h-9 w-9 text-primary" />
              <h3 className="mt-3 font-heading font-semibold text-foreground">Honest Curation</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Every source credited and linked — we don&apos;t claim footage that isn&apos;t
                ours.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="text-center">
              <ShieldCheck className="mx-auto h-9 w-9 text-primary" />
              <h3 className="mt-3 font-heading font-semibold text-foreground">Real Matching Service</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Contractors Choice Agency (CCA) helps homeowners get matched with vetted, insured
                spray foam contractors — a real, separate service from this content hub.
              </p>
            </FadeIn>
            <FadeIn delay={0.15} className="text-center">
              <Handshake className="mx-auto h-9 w-9 text-primary" />
              <h3 className="mt-3 font-heading font-semibold text-foreground">No Pressure</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Browse, learn, and get matched only when you&apos;re ready — no obligation at any
                point.
              </p>
            </FadeIn>
          </div>
        </div>
      </Section>

      <Section band="base">
        <FadeIn className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            Why CCA Built This
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            People researching spray foam insulation have real questions — video answers them
            well. Once you know what you want, CCA helps you find who to hire through{" "}
            <a href="/get-matched" className="text-primary underline underline-offset-2">
              Get Matched
            </a>{" "}
            — connecting you with a vetted, insured contractor from CCA&apos;s network.
          </p>
        </FadeIn>
      </Section>

      <Section band="charcoal" className="text-center">
        <FadeIn className="mx-auto max-w-xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-charcoal-foreground">
            Ready to get started?
          </h2>
          <Button href="/get-matched" variant="secondary" size="lg" className="mt-6" icon={ArrowRight}>
            Get Matched
          </Button>
        </FadeIn>
      </Section>
    </>
  );
}
