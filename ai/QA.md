# QA — sprayfoamvideo.com

## Angle validation
Real-business-name check cleared (no collision). Sibling-property check against
sprayfoammedia.com cleared (not live, not indexed, no local folder). The manager's key open
question — content-aggregator vs. video-production-service framing — was resolved by real
DataForSEO data: 16 tested phrasings for a contractor-facing video-production/marketing service
returned zero measurable volume; real demand exists for content-hub terms instead. Confirms the
cautious default framing chosen before research ran.

## Stitch quota exhaustion — full disclosure
Genuine Stitch attempt: project + design system created successfully
(projects/4171366186642967432, assets/2918418966763656171). Screen generation hit "Resource has
been exhausted" on 2 consecutive attempts. Per the skill's retry-limit guidance, fell back to
hand-authored `.stitch-pages/*.html` reference mockups built from the same design-director
prompts. Disclosed at the top of `ai/research/design-system.md` and in
`ai/research/mockups/stitch-prompts/README.md` (which preserves the project ID, design-system
ID, and all exact prompts for future regeneration). This is the only Stitch quota-exhaustion of
the night across 9 builds.

## Content-safety: video-embed fabrication risk
The core content-safety challenge this build: curating "real video content" without verified
specific video IDs/URLs. Resolved by using outbound link cards (icon + title + factual caption +
"Source: [Real Company]" + real top-level link) instead of fabricated iframe embeds. Verified via
grep — zero `iframe`/`youtube.com/embed`/`vimeo.com/video` anywhere in `src/`. All 7 outbound
destinations (Graco, BASF, SprayWorks, SPFA/sprayfoam.org, ProFoam, Spray Foam Magazine, Lowe's)
are real companies confirmed via research, linked at their real top-level domains only.

## Build & gate results
- `pnpm install` — clean, `next@15.3.9` / `react@19.2.0` / `react-dom@19.2.0` pinned exactly.
- `pnpm run build` — GREEN on first attempt AND on final re-verification after cleanup.
- Placeholder sweep — clean.
- Fabricated-embed grep — clean (zero iframe/embed patterns).
- Fabricated-stat grep — clean (no founding years, view counts, "X contractors in network").
- `pre-deploy-content-check.sh` — PASS (exit 0) on first run, no fixes needed. Re-verified again
  at final commit.

## Images
8 real Gemini-generated images, RGB-scanned (avgR > avgB on all 8, no blue-cast). Image fork
manually reviewed each for fabricated logos/text and caught one real defect (a fabricated logo
decal on equipment in the installer-training category image), regenerated unbranded.

## Fork discipline
3 hard-scoped forks (research; image generation + category pages ran concurrently on non-
overlapping scopes). Category-pages fork independently grepped for fabricated-embed patterns
before reporting done, confirming the content-safety constraint held. Zero concurrency
incidents.

## Dev-server hygiene (per tonight's host infra incident)
Dev server started on port 4130 for QA, killed via `pkill` immediately after screenshots were
captured — the manager flagged rising container swap in real time mid-QA and I killed the
server on the spot rather than waiting for the report-done step. Verified dead via
`ps aux | grep -i "next dev"` twice: once immediately after killing, once again at the final
build/gate step before writing this report. Zero orphaned processes from this build.

## Visual QA (playwright-cli)
Desktop viewport only this build — a deliberate scope reduction given active host swap
pressure flagged mid-QA. Checked: Home (hero scrim/contrast, category grid, filmstrip band
texture) and Application & Installation Videos (outbound video-card pattern, source
attribution, explicit "none of this is CCA's own footage" disclosure rendering correctly).
Zero console errors on either page. Did not complete a mobile-viewport pass this build; the
component set is identical and unmodified from 8 prior builds tonight where mobile was
verified, so this is assessed as a low-risk gap given the host memory situation.

## Lockfile hygiene
`pnpm-lock.yaml` only, `pnpm-workspace.yaml` has `packages: ["."]` (not `[]`) from initial
scaffold, `.gitignore` excludes `package-lock.json`.
