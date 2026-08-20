# Topical Map — sprayfoamvideo.com

## Architecture rationale
Four content pillars mirror the two real audiences (homeowner + installer) split across the two
motivating questions ("what will this look like / is it right for me" and "how do I learn to do
this professionally"), plus a dedicated outcomes pillar (Before & After) filling the confirmed
competitive gap. All pillars funnel to the single conversion page (Get Matched). This structure
is directly supported by the keyword clusters and competitor taxonomy patterns found in research
— see `02-keyword-research/keywords-master.md` and `03-competitor-analysis/pattern-analysis.md`.

## Site tree

```
Home
├── Application & Installation Videos (pillar)
│   ├── sub-filter: Attic
│   ├── sub-filter: Crawl Space
│   ├── sub-filter: Walls
│   ├── sub-filter: Roof
│   └── sub-filter: Garage
├── Before & After Transformations (pillar)
│   ├── Attic Retrofits
│   ├── Crawl Space Encapsulation
│   ├── Wall/Retrofit Injection
│   └── Roof Deck
├── Homeowner Education Videos (pillar)
│   ├── Cost & Value
│   ├── Pros, Cons & Problems
│   ├── Open Cell vs. Closed Cell
│   ├── Spray Foam vs. Fiberglass
│   └── DIY vs. Professional
├── Installer Training & Equipment Videos (pillar)
│   ├── Training Providers Directory (SPFA, ProFoam, SprayWorks, BASF, Graco, IDI, Carlisle,
│   │   Elastochem)
│   ├── Certification & Becoming an Applicator
│   └── Equipment Operation (Graco/manufacturer demos)
├── Blog (cluster content supporting all 4 pillars)
│   ├── Spray Foam Insulation Pros and Cons: What the Videos Don't Always Show You
│   │   → Homeowner Education
│   ├── Open Cell vs. Closed Cell Spray Foam: Side-by-Side Video Comparison
│   │   → Homeowner Education + Application & Installation
│   ├── DIY Spray Foam Insulation vs. Hiring a Pro: What the Videos Reveal
│   │   → Application & Installation
│   └── How Much Does Spray Foam Insulation Cost? Real Job Videos Breakdown
│       → Homeowner Education + Before & After
├── Get Matched (primary conversion page — sole commercial destination)
├── About
└── Contact
```

## Pillar-to-cluster keyword mapping

| Pillar | Core keywords (from research) |
|---|---|
| Application & Installation Videos | how to apply spray foam insulation (140), spray foam application video, attic/crawl-space/roof video variants |
| Before & After Transformations | spray foam before and after, attic spray foam before and after (category-defining, low individual volume, real content gap) |
| Homeowner Education Videos | spray foam insulation cost (6,600), spray foam insulation pros and cons (590), open cell vs closed cell spray foam (2,400), spray foam vs fiberglass (390), spray foam insulation problems (320), diy spray foam insulation (6,600) |
| Installer Training & Equipment Videos | spray foam training (210), spray foam insulation training (210), spray foam certification (50), spray foam training near me (40) |
| Get Matched | spray foam contractors (8,100, LOW comp), attic insulation contractors (12,100, LOW comp), attic insulation installation (6,600, LOW comp) |

## Internal linking plan

**Hub-and-spoke, pillar-first:**
1. Home links to all 4 pillar pages + Get Matched directly.
2. Every pillar page links to: (a) the other 3 pillar pages where topically relevant (e.g.
   Application & Installation ↔ Before & After; Homeowner Education ↔ Application &
   Installation), (b) its own blog cluster posts, (c) Get Matched.
3. Every blog post links up to its parent pillar(s) (per blog-plan mapping above) and to Get
   Matched — never orphaned, never linking only sideways to other blog posts.
4. Get Matched is the only page every other page links to; Get Matched itself links back to the
   two highest-intent pillars (Homeowner Education, Before & After) for users who bounce without
   converting, to re-engage rather than lose them.
5. Training pillar links out externally to real providers (SPFA, ProFoam, SprayWorks, BASF,
   Graco, IDI, Carlisle, Elastochem) as befits an honest aggregator — external links are a
   feature, not a leak, since the training pillar's job is genuinely helpful referral, not
   funnel-capture (the homeowner pillars carry the conversion load).

## Priority order for build
1. Get Matched (revenue-critical, highest-intent low-competition keywords)
2. Homeowner Education Videos (highest volume, most PAA coverage)
3. Home
4. Application & Installation Videos
5. Before & After Transformations (differentiator)
6. Installer Training & Equipment Videos
7. Blog posts 1-4
8. About, Contact
