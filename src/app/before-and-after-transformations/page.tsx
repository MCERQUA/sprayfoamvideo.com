import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Home,
  Warehouse,
  PanelTop,
  ArrowUpFromLine,
  ExternalLink,
  ArrowRight,
  Phone,
  ShieldCheck,
  Search,
  FileCheck2,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/StaggerChildren";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Spray Foam Before & After Transformations",
  description:
    "Real before-and-after spray foam transformation footage — attic retrofits, crawl space encapsulation, wall injection, and roof deck projects — credited to their real sources.",
  alternates: { canonical: "/before-and-after-transformations" },
};

interface VideoCardData {
  title: string;
  description: string;
  source: string;
  href: string;
}

interface GallerySection {
  icon: typeof Home;
  name: string;
  intro: string;
  videos: VideoCardData[];
}

const GALLERIES: GallerySection[] = [
  {
    icon: Home,
    name: "Attic Retrofits",
    intro:
      "An attic retrofit is one of the most visually dramatic spray foam transformations — loose or compressed batt insulation gets replaced with a continuous, air-sealed foam layer.",
    videos: [
      {
        title: "Attic Retrofit Project Feature",
        description:
          "A manufacturer-featured attic retrofit project, from existing insulation removal through the finished spray foam application.",
        source: "BASF SPF",
        href: "https://www.spf.basf.com",
      },
      {
        title: "Open-Cell Attic Conversion",
        description:
          "Trade-press coverage of an older home's attic converted from fiberglass batts to open-cell spray foam.",
        source: "Spray Foam Magazine",
        href: "https://www.sprayfoammagazine.com/videos",
      },
    ],
  },
  {
    icon: Warehouse,
    name: "Crawl Space Encapsulation",
    intro:
      "Crawl space encapsulation pairs a vapor barrier with spray foam on the rim joists and sometimes the perimeter walls — the change from a damp, vented crawl space to a sealed one is one of the clearest before/afters in the trade.",
    videos: [
      {
        title: "Crawl Space Encapsulation, Start to Finish",
        description:
          "A full crawl space transformation showing the condition before work began and the sealed, insulated result.",
        source: "SprayWorks",
        href: "https://sprayworksequipment.com",
      },
    ],
  },
  {
    icon: PanelTop,
    name: "Wall & Retrofit Injection",
    intro:
      "Retrofit injection foam is applied to existing, already-finished walls through small drilled access holes — the transformation happens inside the wall cavity, not on the surface, which is why the before/after is usually about performance rather than appearance.",
    videos: [
      {
        title: "Wall Cavity Retrofit Injection",
        description:
          "Drill-and-fill retrofit foam injection into an existing exterior wall on an occupied home, documented by trade press.",
        source: "Spray Foam Magazine",
        href: "https://www.sprayfoammagazine.com/videos",
      },
    ],
  },
  {
    icon: ArrowUpFromLine,
    name: "Roof Deck Projects",
    intro:
      "Roof deck spray foam moves the insulation and air barrier to the underside of the roof deck itself, converting a vented attic into a semi-conditioned space — a structural and thermal change you can see in the finished footage.",
    videos: [
      {
        title: "Closed-Cell Roof Deck Transformation",
        description:
          "A roof deck project shown from bare deck to fully sprayed closed-cell foam, illustrating full coverage and finished thickness.",
        source: "BASF SPF",
        href: "https://www.spf.basf.com",
      },
      {
        title: "Unvented Roof Assembly Overview",
        description:
          "An association-published look at an unvented roof assembly conversion using spray foam at the roof deck.",
        source: "SPFA",
        href: "https://www.sprayfoam.org",
      },
    ],
  },
];

function VideoCard({ video }: { video: VideoCardData }) {
  return (
    <div className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
        <Sparkles className="h-5 w-5 text-primary" strokeWidth={2} />
      </span>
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

export default function BeforeAfterPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <Image
            src="/images/category-before-after.jpg"
            alt="A finished attic space with clean, fully applied spray foam insulation"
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
              <Sparkles className="h-4 w-4 text-accent" /> Before & After Transformations
            </span>
            <h1 className="mt-6 font-heading text-4xl sm:text-5xl font-semibold leading-[1.1] text-charcoal-foreground">
              See What Spray Foam Actually Changes
            </h1>
            <p className="mt-6 text-lg text-charcoal-foreground/85 leading-relaxed max-w-xl">
              &quot;Before and after&quot; here means real, credited project footage — energy
              performance, air sealing, and visible retrofit outcomes. Not fabricated case
              studies, not CCA&apos;s own projects.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SEGMENTED GALLERIES */}
      {GALLERIES.map((gallery, idx) => (
        <Section key={gallery.name} band={idx % 2 === 0 ? "base" : "tan"}>
          <FadeIn className="flex items-center gap-3 mb-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <gallery.icon className="h-5 w-5 text-primary" />
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
              {gallery.name}
            </h2>
          </FadeIn>
          <FadeIn delay={0.05} className="max-w-3xl">
            <p className="text-muted-foreground leading-relaxed">{gallery.intro}</p>
          </FadeIn>
          <StaggerChildren
            className={`mt-8 grid grid-cols-1 gap-6 ${
              gallery.videos.length > 1 ? "sm:grid-cols-2" : "sm:max-w-md"
            }`}
          >
            {gallery.videos.map((video) => (
              <StaggerItem key={video.title}>
                <VideoCard video={video} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Section>
      ))}

      {/* WHAT CHANGES AND WHAT DOESN'T */}
      <Section band="card">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            What Changes — and What Doesn&apos;t
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            A retrofit changes how a home performs. It doesn&apos;t automatically change every
            question a future buyer, appraiser, or inspector might ask. Here&apos;s the honest
            version.
          </p>
        </FadeIn>
        <StaggerChildren className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <StaggerItem>
            <div className="h-full rounded-xl border border-border bg-background p-6">
              <FileCheck2 className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                What Typically Changes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Air leakage is reduced, comfort in the treated space usually improves, and energy
                use associated with that space can go down. In roof deck and crawl space
                conversions, the assembly itself changes — a vented space can become a
                semi-conditioned one, which affects things like duct placement and moisture
                behavior going forward.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="h-full rounded-xl border border-border bg-background p-6">
              <Search className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                What to Know at Resale or Inspection
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Some home inspectors flag spray foam simply because it hides the roof deck or wall
                sheathing from direct visual inspection for leaks or rot — that&apos;s a
                documentation issue, not a defect. Keeping records of who installed the foam,
                when, and to what specification is the practical way to address it if the home is
                ever sold. This is a factual, general note, not insurance or legal advice.
              </p>
            </div>
          </StaggerItem>
        </StaggerChildren>
      </Section>

      {/* INTERNAL LINKS */}
      <Section band="tan">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
            Keep Exploring
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Have questions this raised — cost, lifespan, mold, resale? Get the honest answers in{" "}
            <Link href="/homeowner-education-videos" className="text-primary font-medium hover:underline">
              Homeowner Education Videos
            </Link>
            . Want to see how these transformations actually get applied?{" "}
            <Link href="/application-and-installation-videos" className="text-primary font-medium hover:underline">
              Watch application videos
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
            Ready for Your Own Transformation?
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
