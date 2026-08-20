# Design System — sprayfoamvideo.com

## ⚠️ STITCH QUOTA-EXHAUSTED DISCLOSURE (read first)
Stitch generation was genuinely attempted for this build (project + design system created
successfully; screen generation hit `"Resource has been exhausted (e.g. check quota)"` on 2
consecutive attempts, ~30s apart). Per the stitch skill's explicit guidance to limit retries to
1-2 attempts and not loop indefinitely, and per `BUILD-PROMPT-TEMPLATE.md` §3's accepted
fallback protocol, the 3 `.stitch-pages/*.html` reference files for this build are **hand-
authored from the same design-director prompts that were sent to Stitch**, not genuine Stitch
output. This is disclosed transparently here rather than shipped silently. Full prompts, project
ID (`4171366186642967432`), and design-system asset ID (`2918418966763656171`) are preserved in
`ai/research/mockups/stitch-prompts/README.md` so the site can be regenerated with real Stitch
output later once quota clears.

## Palette
Vermillion-orange primary (#C1440E), warm ochre-yellow accent (#D4A017), warm cream background
(#FAF4E8), deep brown-black dark contrast band (#241708). Zero purple/pink/blue/emoji. More
vivid/saturated than prior fleet builds this batch — intentional, fits the video/media hub
energy while staying strictly warm-earth.

## Typography
Space Grotesk (heading) + Work Sans (body) — first use of this pairing this batch (previously
only used as a Stitch-metadata fallback enum on sprayfoamrigrental.com, never as the actual site
font).

## Motif
Filmstrip/play-button — subtle repeating sprocket-hole dot pattern for band texture, PlayCircle
icon for nav/footer branding, video-card grid with play-button overlay icons throughout category
pages.

## Layout patterns (from the design-director prompts, applied directly to the React build)
- Hero: full-bleed photo + ≥55% dark scrim + headline/subhead + dual CTA (primary "Browse
  Videos" or category-specific, secondary "Get Matched").
- Category pages: sub-filter chips → video-card grid (each card: thumbnail placeholder, play-
  button overlay, title, one-line factual caption, source attribution + outbound link) → "what
  to expect" or "question-led" text module → Get Matched CTA band.
- Every video reference is a real, credited external link (real channel/video-library URLs from
  research), never a fabricated iframe embed with an invented video ID — see
  `ai/research/03-competitor-analysis/` for the real sources being credited.
