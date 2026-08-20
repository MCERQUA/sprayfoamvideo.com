# Stitch quota-exhausted fallback — sprayfoamvideo.com

**Status:** Stitch generation was attempted, hit `"Resource has been exhausted (e.g. check
quota)."` on 2 consecutive attempts (2026-08-20, ~30s apart), per the stitch skill's guidance to
limit retries to 1-2 attempts and not loop indefinitely. Falling back to hand-authored design
mockups as an accepted, transparent substitute per `BUILD-PROMPT-TEMPLATE.md` §3.

**Preserved for regeneration once quota clears:**
- Stitch project ID: `4171366186642967432` (projects/4171366186642967432)
- Design system asset ID: `2918418966763656171` (assets/2918418966763656171)
- Design system theme: colorMode LIGHT, headlineFont SPACE_GROTESK, bodyFont WORK_SANS,
  roundness ROUND_TWELVE, customColor #C1440E, full designMd brief below.

## Design system designMd (verbatim, as sent to Stitch)

> Light, warm, media and video focused content hub website for a Contractors Choice Agency
> resource curating real spray foam insulation video content - application demonstrations,
> before and after transformations, homeowner education, and installer training footage. This
> is an honest curated aggregator, not a video production service - it does not claim to
> produce the footage itself. Warm-earth palette ONLY: vermillion-orange primary (#C1440E),
> warm ochre-yellow accent (#D4A017), warm cream background (#FAF4E8), deep brown-black dark
> contrast band (#241708). ZERO purple, pink, or blue anywhere. ZERO emoji. Video card grid
> layouts with play-button overlay icons, category filter chips, source-attribution captions
> under each video card. A Get Matched with a Vetted Insured Contractor call to action appears
> on every page. Hero images need at least 55 percent dark scrim under any overlaid text for
> contrast.

## Screen prompts (exact text sent, first one attempted before quota hit)

### home.html
> Homepage for sprayfoamvideo.com, a Contractors Choice Agency curated video content hub for
> the spray foam insulation industry. This is honestly an aggregator of real third-party video
> content, not a video production service. Sections in order: (1) Full-bleed hero photo of a
> spray foam applicator spraying foam insulation in an attic mid-action, warm daylight, dark
> scrim overlay at least 55 percent opacity under the headline text, headline like See Spray
> Foam Insulation in Action, subheadline about real application, training, and before and after
> video content all in one place, two buttons: Browse Videos (primary) and Get Matched with a
> Vetted Contractor (secondary outline). (2) A four category showcase grid: Application and
> Installation, Before and After Transformations, Homeowner Education, Installer Training and
> Equipment - each card with a video thumbnail placeholder, a small play button overlay icon,
> and a one line description. (3) A Why We Built This trust band on a warm tan background
> explaining this curates real videos from manufacturers, trade associations, and training
> providers, credited and linked. (4) A quick answers band with 3-4 short question and answer
> snippets like Is spray foam insulation worth it. (5) A dark brown-black call to action band:
> Get Matched with a Vetted, Insured Spray Foam Contractor, phone 844-967-5247. Vermillion-
> orange primary and warm ochre-yellow accent colors only, warm cream background, dark
> brown-black band. No purple, pink, or blue. No emoji. No fabricated view counts or
> testimonials.

### application-and-installation-videos.html (not yet attempted — quota hit on home)
> Application & Installation Videos category page for sprayfoamvideo.com. A curated hub of real
> application/installation demonstration video content, segmented by area: Attic, Crawl Space,
> Walls, Roof, Garage. Sections: hero (category framing + sourcing transparency statement),
> sub-filter chips for each area, embedded video-card grid each credited to a real source (Graco,
> BASF, SprayWorks, etc.) with a short factual caption, a "what to expect" step-by-step text
> block (prep, application, curing — generic, not brand-tied), a real PAA Q&A section, and a Get
> Matched CTA band. Same palette/typography as the design system. No fabricated video
> descriptions, no CCA-crew claims.

### homeowner-education-videos.html (not yet attempted — quota hit on home)
> Homeowner Education Videos category page for sprayfoamvideo.com — the highest-intent
> informational category. Sections: hero, a question-led module grid (each tied to a real PAA
> question with a short written answer + video-card placeholder — cost, pros/cons, DIY
> feasibility, mold concerns, lifespan, open vs. closed cell, spray foam vs. fiberglass), a "why
> professional installation matters" factual module (code compliance, mixing ratios, ventilation,
> warranty), and a Get Matched CTA band. Same palette/typography as the design system.

## Next steps once quota clears
Re-run `create_project`/`create_design_system`/`generate_screen_from_text` with the exact
payloads above (project/design-system IDs may be stale by then — recreate if so) to replace the
hand-authored `.stitch-pages/*.html` files with genuine Stitch output.
