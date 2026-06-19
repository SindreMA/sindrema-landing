# Design prompt — paste into Claude

Copy everything in the block below into Claude (claude.ai) and ask for an
artifact. It already contains all of Sindre's real content, so the output comes
back populated — not lorem ipsum. Tweak the **Aesthetic** section to taste.

---

You are a senior product designer + front-end engineer. Design a **stunning,
modern personal landing page** for a developer. Build it as a single,
self-contained, responsive HTML file (inline CSS, minimal vanilla JS only if
needed). Make it genuinely beautiful — this is a portfolio centrepiece, not a
template. Use the real content below verbatim.

## Who it's for
- **Name:** Sindre (handle `@sindrema`)
- **Title:** Full-stack Developer & self-hoster
- **Location:** Bergen, Norway
- **Tagline:** "I make useful stuff sometimes : )"
- **One-liner:** Back-end/full-stack dev by day; by night ships his own products
  and runs them on a self-hosted Kubernetes cluster he operates end-to-end.
- **Links:** GitHub github.com/sindrema · LinkedIn linkedin.com/in/sindrema ·
  Site sindrema.com

## Headline stats (hero)
- **114** public repos
- **80+** services he self-hosts
- **10+** languages shipped
- Building since **2014**

## Skills
C# / .NET · TypeScript · Vue · Go · Rust · Node.js · PostgreSQL/SQL · Docker ·
Kubernetes · GitOps (Flux) · Linux

## Selected work (products — link to the live app)
1. **BestKeystone** *(flagship)* — World of Warcraft Mythic+ analytics platform:
   leaderboards, comp/affix success rates, weekly player stats, fed by a fleet of
   data-generators and a Discord bot. Stack: Vue · C#/.NET · Kubernetes.
   → https://bestkeystone.com
2. **TeslaMap** — live map of his Tesla, streaming telemetry via a TeslaMate
   bridge. Vue · C#/.NET. → https://car.sindrema.com
3. **HourTracker** — time-tracking app with reporting. Vue · C#/.NET.
   → https://hourtracker.sindrema.com
4. **Matcros** — web app backed by a Rust API. Vue · Rust.
   → https://matcros.sindrema.com
5. **PrettyPlease** — full-stack web product. Vue · C#/.NET.
   → https://prettyplease.sindrema.com
6. **Running Data** — running analytics with a route/elevation map service.
   Vue · C#/.NET. → https://running.sindrema.com
7. **Company Search** — Norwegian company lookup (Brønnøysund registry), built at
   WA.works. Vue · C#/.NET. → https://gyril.sindrema.com
8. **Stine & Will** — wedding site with its own RSVP API. Astro · C#/.NET.
   → https://keogh.party

## Platform & infrastructure
"Everything above runs on a production Kubernetes cluster I operate myself — 80+
services across 25+ namespaces, deployed with GitOps." Highlights: Flux GitOps ·
private Harbor + NuGet/npm registries · Keycloak & Dex SSO · Grafana/Prometheus
monitoring · Netbird mesh VPN & secrets · self-hosted media stack · MinIO S3.

## Open source (link to GitHub)
- **ChannelLinkerBot** (C#, ★13) — Discord bot that links/mirrors channels across
  servers. His most popular project.
- **RoleBot** (C#, ★4) — assigns Discord roles based on the game you're playing.
- **WowChatGrabber** (C#, ★1) — OCRs a screen region of in-game chat → text-to-speech.
- **LiveTranslator** (Go, ★1) — real-time translation.
- **PlexFileRenamer** (Go) — Plex-friendly media renaming.
- **WA_Addons** (Lua) — WoW addons converted from WeakAuras.

## Experience (timeline, newest first)
- **Full-stack Developer · Praktisk Utdanning** — Mar 2026–Present · Bergen · On-site *(current)*
- **Back-end Developer · Fjord Line AS** — Dec 2023–Mar 2026 · Bergen · .NET
- **Full-stack Developer · WA.works** — Dec 2020–Jan 2024 · Bergen · Vue, Docker, SQL
- **IT Help Desk Technician · Serversky AS** — Feb 2016–Mar 2022 · Norway
- **Apprentice (Lærling) · Askøy Kommune** — Aug 2014–Jan 2016 · Norway

## Live experiments & demos (small chips, link out)
Brønnøysund lookup, OMDB Viewer, Terminal Viewer, SimHammer, Memeify Text,
Trackmania Utils, YouTube Player, WatchDiscord, StrongAuras, Angular demo,
Nigerian Super Prince, 404. (All hosted on his own cluster.)

## "All projects" archive
A dense, filterable grid of ~106 original public repos (filter by language +
text search). C# dominates (~70), then TypeScript, Vue, Go, Rust, Python, etc.

## Aesthetic direction (edit me)
- Mood: dark, sleek, "engineer who ships" — confident but not flashy.
- A tasteful accent (teal/cyan or electric violet), generous whitespace, strong
  type hierarchy, monospace touches for a dev feel.
- Subtle motion: fade/slide on scroll, hover lift on cards, animated stat counters.
- Make the **flagship** product and the **self-hosted platform** the visual
  highlights — those are the differentiators.
- Fully responsive, accessible (semantic HTML, good contrast, keyboard-friendly),
  fast (no heavy frameworks). Include a favicon/monogram "S".

Deliver one polished HTML artifact. Then suggest 2–3 alternative visual
directions I could try.

---

## Bringing a design back into this Astro project
This repo already separates content from layout, so a redesign usually means
editing **one file**:
- Visuals/layout/CSS → `src/pages/index.astro` (and `src/layouts/Layout.astro`)
- Content → `src/data/profile.ts`, `src/data/work.ts`, `src/content/about.md`
- The public-repo archive is generated — refresh it any time with `npm run sync`.

If Claude returns a single HTML file, paste its `<style>`/markup into
`index.astro` and keep wiring the text from the data files so future updates stay
one-liners.
