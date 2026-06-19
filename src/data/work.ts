// Curated, hand-written highlights. Public repos for the archive are generated
// separately in repos.ts (via `npm run sync`).
//
// NOTE: products below are built from private repositories — we link only to the
// live, public app. We never link private source.

export type Product = {
  name: string;
  tagline: string;
  url?: string;
  stack: string[];
  flagship?: boolean;
};

// Bigger products / apps that are live in production.
export const products: Product[] = [
  {
    name: "BestKeystone",
    tagline:
      "World of Warcraft Mythic+ analytics platform — leaderboards, comp/affix success rates and weekly player stats, fed by a fleet of data-generators and a Discord bot.",
    url: "https://bestkeystone.com",
    stack: ["Vue", "C# / .NET", "Discord bot", "Kubernetes"],
    flagship: true,
  },
  {
    name: "TeslaMap",
    tagline:
      "Live map of my Tesla, streaming location and vehicle telemetry through a TeslaMate bridge.",
    url: "https://car.sindrema.com",
    stack: ["Vue", "C# / .NET", "TeslaMate"],
  },
  {
    name: "HourTracker",
    tagline: "Time-tracking app — log hours, generate reports.",
    url: "https://hourtracker.sindrema.com",
    stack: ["Vue", "C# / .NET"],
  },
  {
    name: "Matcros",
    tagline: "Web app backed by a Rust API.",
    url: "https://matcros.sindrema.com",
    stack: ["Vue", "Rust"],
  },
  {
    name: "PrettyPlease",
    tagline: "Full-stack web product with a .NET back end.",
    url: "https://prettyplease.sindrema.com",
    stack: ["Vue", "C# / .NET"],
  },
  {
    name: "Running Data",
    tagline:
      "Running analytics app with a route/elevation map service on top of an activity API.",
    url: "https://running.sindrema.com",
    stack: ["Vue", "C# / .NET", "Maps"],
  },
  {
    name: "Company Search",
    tagline:
      "Norwegian company lookup against the Brønnøysund registry (built at WA.works).",
    url: "https://gyril.sindrema.com",
    stack: ["Vue", "C# / .NET"],
  },
  {
    name: "Stine & Will",
    tagline: "Wedding website with its own RSVP/back-end API.",
    url: "https://keogh.party",
    stack: ["Astro", "C# / .NET"],
  },
];

// Open-source work worth pointing at directly (public, original repos only).
export type OpenSource = {
  name: string;
  description: string;
  lang: string;
  stars?: number;
  url: string;
};

export const openSource: OpenSource[] = [
  {
    name: "ChannelLinkerBot",
    description:
      "Discord bot that links and mirrors channels across servers. My most popular project.",
    lang: "C#",
    stars: 13,
    url: "https://github.com/SindreMA/ChannelLinkerBot",
  },
  {
    name: "RoleBot",
    description: "Discord bot that assigns roles based on the game you're playing.",
    lang: "C#",
    stars: 4,
    url: "https://github.com/SindreMA/RoleBot",
  },
  {
    name: "WowChatGrabber",
    description:
      "Captures a screen region, OCRs in-game chat and pipes it to text-to-speech.",
    lang: "C#",
    stars: 1,
    url: "https://github.com/SindreMA/WowChatGrabber",
  },
  {
    name: "LiveTranslator",
    description: "Real-time translation tool.",
    lang: "Go",
    stars: 1,
    url: "https://github.com/SindreMA/LiveTranslator",
  },
  {
    name: "PlexFileRenamer",
    description: "Renames media files into Plex-friendly naming.",
    lang: "Go",
    url: "https://github.com/SindreMA/PlexFileRenamer",
  },
  {
    name: "WA_Addons",
    description: "World of Warcraft addons converted from WeakAuras.",
    lang: "Lua",
    url: "https://github.com/SindreMA/WA_Addons",
  },
];

// The self-hosted platform everything above runs on. Capabilities only — no admin links.
export const platform = {
  summary:
    "Everything above runs on a production Kubernetes cluster I operate myself — 80+ services across 25+ namespaces, deployed with GitOps.",
  items: [
    "GitOps continuous delivery with Flux",
    "Private Harbor container registry + NuGet/npm registries",
    "Single sign-on with Keycloak & Dex",
    "Monitoring & dashboards with Grafana / Prometheus",
    "Netbird mesh VPN & secrets management",
    "Self-hosted media stack and S3-compatible storage (MinIO)",
  ],
};

// Smaller live apps, demos and experiments (verified reachable, public).
export type Experiment = { name: string; url: string };

export const experiments: Experiment[] = [
  { name: "Brønnøysund lookup", url: "https://brreg.sindrema.com" },
  { name: "OMDB Viewer", url: "https://omdb.sindrema.com" },
  { name: "Terminal Viewer", url: "https://terminal.sindrema.com" },
  { name: "SimHammer", url: "https://sim.sindrema.com" },
  { name: "Memeify Text", url: "https://memeify.sindrema.com" },
  { name: "Trackmania Utils", url: "https://tm-utils.sindrema.com" },
  { name: "YouTube Player", url: "https://youtubeplayer.sindrema.com" },
  { name: "WatchDiscord", url: "https://watch.sindrema.com" },
  { name: "StrongAuras", url: "https://strongauras.sindrema.com" },
  { name: "Angular demo", url: "https://angular.sindrema.com" },
  { name: "Nigerian Super Prince", url: "https://nigeriansuperprince.sindrema.com" },
  { name: "404", url: "https://404.sindrema.com" },
];
