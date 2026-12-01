/** Confirmed by Rob 2026-09-03: every Rewire demo brand is fictional. 'de-identified'
 *  is deliberately NOT a legal value — it would imply a real client behind the demo. */
export type Provenance = 'fictional';

interface ProductBase {
  slug: 'dosetrack' | 'dispoint' | 'rewire' | 'wallestate' | 'beeptest';
  name: string;          // display name, verbatim from the live site's footer / venture rows
  description: string;   // verbatim from the current live site
  platforms: string;
  accent: 'volt' | 'ember' | 'cyan' | 'jade' | 'flare';
  /** Only for the things on /apps/. Rewire is a service and omits it. */
  appCategory?: 'MobileApplication' | 'WebApplication';
  /** 'coming-soon' while an app has no App Store listing: /apps/ labels its tile,
   *  and every sentence claiming you can use our apps right now leaves it out.
   *  'live' (or unset) once it ships. */
  status?: 'coming-soon' | 'live';
  /** The App Store listing, once there is one. The tile still opens our landing page. */
  appStore?: string;
}

/** A product carries either a site-relative `path` or an off-site `url`, never both, never neither. */
export type Product = ProductBase &
  ({ path: string; url?: undefined } | { url: string; path?: undefined });

/** Where a link to this product points. */
export const productHref = (p: Product): string => p.url ?? p.path;

/** Its absolute URL, for structured data. */
export const productUrl = (p: Product): string =>
  p.url ?? `https://neurotrocity.com${p.path}`;

/** How it reads in a footer directory: a path here, a host elsewhere. */
export const productLabel = (p: Product): string =>
  p.url ? new URL(p.url).host : `/${p.slug}`;

/** Something a visitor can actually get today. */
export const isReleased = (p: Product): boolean => p.status !== 'coming-soon';

export interface DemoModel {
  slug: string;
  name: string;
  description: string;
  provenance: Provenance;
  href: string;
  /** The live piece needs a desktop GPU; phones get a still of it and say so. */
  desktopOnly?: boolean;
}

export interface Rule { title: string; body: string; }

export const PRODUCTS: Product[] = [
  { slug: 'dosetrack', name: 'DoseTrack', path: '/dosetrack/landing/', accent: 'volt', platforms: 'iPhone · Watch',
    appCategory: 'MobileApplication',
    description: 'Medication reminders that actually stick — free for your first five meds, forever.' },
  { slug: 'dispoint', name: 'DisPoint', path: '/dispoint/landing/', accent: 'ember', platforms: 'iPhone',
    appCategory: 'MobileApplication',
    description: "Deals and bonus-points offers, sorted by what's about to expire." },
  { slug: 'rewire', name: 'Rewire', path: '/rewire/landing/', accent: 'cyan', platforms: 'Web · AU',
    description: 'Underperforming business websites, rebuilt so they actually work.' },
  { slug: 'wallestate', name: 'Wall Estate', url: 'https://wallestate.neurotrocity.com/',
    accent: 'jade', platforms: 'Web', appCategory: 'WebApplication',
    description: 'The calendar every agent hands out at Christmas, with your face on it and your listings in it — the whole folder done in one go.' },
  { slug: 'beeptest', name: 'Before the Beep', path: '/beeptest/landing/', accent: 'flare',
    platforms: 'iPhone · Watch', appCategory: 'MobileApplication', status: 'live',
    appStore: 'https://apps.apple.com/us/app/before-the-beep-beep-test/id6814849213',
    // Store promotional text, first sentence, verbatim (beep-test/docs/app-store-listing.md).
    description: 'Pacing cues at 70, 80 and 90 percent of every shuttle, so you learn the pace instead of guessing it.' },
];

export const DEMOS: DemoModel[] = [
  { slug: 'vernier',  name: 'Vernier',          provenance: 'fictional'    , href: '/rewire/sample/vernier/', desktopOnly: true,
    description: 'A mechanical movement rendered live in your browser. Wind it, scroll it apart into a hundred and forty pieces, and watch the escapement run in real time.' },
  { slug: 'apex',     name: 'Apex Motor Club',  provenance: 'fictional'    , href: '/rewire/sample/apex/',
    description: 'Supercar driving tours on the Great Ocean Road. Scroll-driven route map, an eight-car fleet browser, and a booking builder that prices a trip live.' },
  { slug: 'northbay', name: 'Northbay Physio',  provenance: 'fictional'    , href: '/rewire/sample/northbay/',
    description: 'A single-practitioner clinic. Interactive body map, a scroll-through of the appointment hour, and a four-step booking flow.' },
  { slug: 'forge',    name: 'Forge Athletic',   provenance: 'fictional'    , href: '/rewire/sample/forge/',
    description: 'A coached strength gym. The timetable is the homepage, and a 3D barbell loads itself as you scroll.' },
  { slug: 'lumen',    name: 'Lumen & Larch',    provenance: 'fictional'    , href: '/rewire/sample/lumen/',
    description: 'Modular shelving. It draws itself, assembles itself as you scroll, then lets you configure and price your own in 3D.' },
  { slug: 'vale',     name: 'Vale & Vine',      provenance: 'fictional',     href: '/rewire/sample/vale/',
    description: 'A vineyard wedding venue. Scroll the whole year and the light, the season and the price move with it.' },
];

export const RULES: Rule[] = [
  { title: 'Sharp, not sprawling.', body: 'One thing, done properly. No feature bloat, no roadmap theatre, no app that grows until it’s miserable to use.' },
  { title: 'Honest by default.',    body: 'No manipulative nudges, no engineered regret. If a choice is good for us and bad for you, we don’t ship it.' },
  { title: 'Your data stays yours.', body: 'On your device wherever it can be, synced privately through your own iCloud. Never sold. Ever.' },
  { title: 'Answered by a person.', body: 'You email us, a person reads it and replies — no ticket queue, no bot, no runaround.' },
];

export const CONTACT = {
  general: 'hello@neurotrocity.com',
  rewire: 'rewire@neurotrocity.com',
  madeIn: 'Australia',
} as const;

/**
 * How an engagement starts, and what it costs to find out.
 *
 * These are promises about our own conduct — not claims about results — which
 * is why they live here with the other facts rather than being typed into a
 * page's copy. Stated once so the next page that talks about pricing quotes
 * the same words rather than inventing its own.
 */
export const ENGAGEMENT = {
  conversation: 'A free conversation about what you need — no charge, no obligation.',
  quote: 'One fixed quote, agreed upfront. No hidden expenses, no surprise invoices.',
} as const;

/** The Rewire process claims, verbatim from the live /rewire/landing/ page
 *  ("Who this is for" and "How it works"). Presentation copy may frame these
 *  but must not add steps, promises or numbers beyond them. */
export interface Fit  { title: string; body: string; }
export interface Step { title: string; body: string; }

export const REWIRE = {
  fits: [
    { title: 'It looks dated',
      body: 'Built years ago, never touched since. Customers notice before they even read a word.' },
    { title: "It's slow or broken on mobile",
      body: "Most of your visitors are on a phone. If it's clunky there, they leave before they see what you offer." },
    { title: 'People land on it and leave',
      body: "Traffic shows up, nobody calls, books, or buys. The message isn't landing." },
    { title: "You don't know what to fix",
      body: "You know something's wrong. You just don't know what — that's what the free review is for." },
  ] as Fit[],
  steps: [
    { title: 'Free review',
      body: "We look at your current site and tell you, in plain language, what's actually costing you customers." },
    { title: 'A plan, priced upfront',
      body: 'You get a clear scope and a fixed quote before any work starts — no surprises, no hourly guessing games.' },
    { title: 'Rebuild',
      body: 'We design and build the new site — faster, clearer, and built around what your customers actually need to see.' },
    { title: 'Handover, not lock-in',
      body: "The site is yours. You're never stuck paying us just to keep it online." },
  ] as Step[],
  contact: { form: '/rewire/contact/', email: CONTACT.rewire },
} as const;

/* ── ReWire skill pack ────────────────────────────────────────────────────
 * The paid digital product sold through Gumroad, distinct from the Rewire
 * done-for-you service above.
 *
 * Everything here is a checkable fact about what ships. No outcome claims, no
 * earnings figures, no testimonials — there are no buyers yet, and inventing
 * proof would contradict RULES[1] ("Honest by default"). The craft details are
 * quoted from the pack's own `taste` skill and are verifiable in the sample
 * builds under /rewire/sample/.
 */
export interface PackItem { title: string; body: string; }

export const SKILL_PACK = {
  name: 'ReWire',
  /** One-off, AUD, inclusive of tax — Gumroad is merchant of record and
   *  handles GST/VAT. Single price, no anchor and no countdown: an inflated
   *  "was" price is exactly the engineered regret RULES[1] rules out. */
  price: { amount: 79, currency: 'AUD', note: 'one-off · includes every future update' },
  checkout: 'https://neurotrocity.gumroad.com/l/rewire',

  /** Free edition, delivered as a $0 Gumroad product so the download is
   *  email-gated and past downloaders get every future version automatically.
   *  Set to null until that listing exists — the page hides the whole free
   *  section rather than shipping a button that 404s. */
  freeCheckout: null as string | null,

  /** Unlisted YouTube id for the walkthrough — the id only, not the URL.
   *  Set to null until the video is uploaded; the page hides the player
   *  rather than rendering an empty frame. */
  videoId: null as string | null,

  /** Stated plainly and early. Filtering unqualified buyers is deliberate:
   *  a refund from someone who could never have run it costs more than the sale. */
  prerequisites: [
    'A Claude Code subscription',
    'A computer with git and Node — you will not be typing commands, Claude runs them',
    'About 6 GB of disk space; the install clones ~24 public library repos',
    'Willingness to make design decisions at five gates',
    'A free Netlify account, only if you want the live demo link',
  ],
  notFor: [
    { title: "You want a website, not a workflow",
      body: 'If you need a site built rather than the means to build one, the done-for-you service is the better buy — and cheaper than learning this to do it once.' },
    { title: "You won't make the calls",
      body: 'The pipeline stops five times and asks you to choose the direction. It will not pick for you, and picking well is what makes the result good.' },
    { title: 'You want it to work without you',
      body: 'The pack raises the ceiling on what you can build. It does not remove the judgement — deciding what looks right is still your job.' },
  ] as PackItem[],

  /** What is in the zip. Each maps to a real file or folder in the payload. */
  contents: [
    { title: 'The taste layer',
      body: 'The craft skill — the actual numbers behind the sample builds. Type roles, the easing vocabulary, scroll-stage architecture, adaptive 3D quality tiering and the mobile WebGL policy, each with the reasoning and the evidence attached.' },
    { title: 'hydra — adversarial review',
      body: 'Fans out independent reviewers in fresh contexts, then merges what they find. Runs automatically before the flagship gate. Works on any Claude Code project, not just websites.' },
    { title: 'The eight-phase pipeline',
      body: 'harvest · analyse · angles · brief · build, plus the rewire orchestrator that runs them and stops at five gates for your input. Every phase is usable on its own.' },
    { title: 'A working starter',
      body: 'A scroll stage you can serve and scroll immediately: CSS-pinned rather than GSAP-pinned, scrub-driven, with frame-time tiering and a static fallback. The shortest path from the pack to something that looks like the samples.' },
    { title: 'Vendored runtimes',
      body: 'GSAP, ScrollTrigger, Three.js and Lenis as minified files, with licences. No build step and no framework — this is genuinely all the sample builds use.' },
    { title: 'Spec template and prompt library',
      body: 'The build spec with its acceptance checklist, and a copy-paste prompt library grouped by what you are trying to fix.' },
  ] as PackItem[],

  /** Why this is not a video course. The central positioning decision. */
  form: 'A versioned zip, not a video course. Updates ship through Gumroad and past buyers re-download.',
} as const;

/** The NeuroTrocity author store on Amazon AU. A live book links here until it
 *  has its own listing URL, which then replaces its `url`. */
export const STORE_URL =
  'https://www.amazon.com.au/s?i=books-single-index&rh=p_27%3ANeuroTrocity&s=relevancerank&text=NeuroTrocity&ref=dp_byline_sr_book_1';

interface BookBase {
  slug: string;
  /** Verbatim as published on the cover. */
  title: string;
  /** The cover's voice line, from colouring-books/<book>/kdp/listing*.md. */
  hook: string;
  cover: string;
  coverAlt: string;
  /** Two inside pages shown beside the cover: Amazon has no look-inside for these. */
  peeks: readonly [string, string];
}

/** A coming-soon book is finished but not yet on Amazon: it has no url, so its
 *  row is not a link and it is left out of the JSON-LD. */
export type Book = BookBase & (
  | { status: 'live'; url: string }
  | { status: 'coming-soon' }
);

export const isLive = (b: Book): b is Extract<Book, { status: 'live' }> => b.status === 'live';

export const BOOKS: Book[] = [
  // Second editions (Oct 2026): titles uncensored to match the covers; hooks
  // are each cover's voice line, from colouring-books/<book>/kdp/listing-v2.md.
  { slug: 'nurses', title: 'Nurse Sh*t', status: 'live', url: 'https://www.amazon.com.au/dp/B0HNFG6G3V',
    hook: 'Tell the patients and doctors how you really feel.',
    cover: '/assets/img/books/nurses.webp',
    peeks: ['/assets/img/books/pages/nurses-t1-10.webp', '/assets/img/books/pages/nurses-t2-10.webp'],
    coverAlt: 'Cover: the title in fat teal bubble letters, framed by flowers, syringes, stethoscopes and bandages' },
  { slug: 'teachers', title: 'Little Kid Teacher Shit', status: 'live', url: 'https://www.amazon.com.au/dp/B0HPGNB2MW',
    hook: 'Everything you wish you could scream at the kids.',
    cover: '/assets/img/books/teachers.webp',
    peeks: ['/assets/img/books/pages/teachers-t1-05.webp', '/assets/img/books/pages/teachers-t2-01.webp'],
    coverAlt: 'Cover: the title in fat yellow bubble letters, framed by flowers, pencils, paintbrushes, an apple and a school bell' },
  { slug: 'high-school', title: 'Big Kid Teacher Shit', status: 'live', url: 'https://www.amazon.com.au/dp/B0HP9CR9T2',
    hook: 'Kids suck, especially the big ones.',
    cover: '/assets/img/books/high-school.webp',
    peeks: ['/assets/img/books/pages/high-school-t1-01.webp', '/assets/img/books/pages/high-school-t2-14.webp'],
    coverAlt: 'Cover: the title in fat pink bubble letters, framed by flowers, phones, headphones, a skateboard and a basketball' },
  { slug: 'ambos', title: 'Ambo Sh*t', status: 'live', url: 'https://www.amazon.com.au/dp/B0HNNYNXF1',
    hook: 'Tell the radio, patients, and hospital how you really feel.',
    cover: '/assets/img/books/ambos.webp',
    peeks: ['/assets/img/books/pages/ambos-t1-01.webp', '/assets/img/books/pages/ambos-t2-01.webp'],
    coverAlt: 'Cover: the title in fat green bubble letters, framed by flowers, a stretcher, a stethoscope, a radio and a traffic cone' },
  { slug: 'ambos2', title: 'More Ambo Sh*t', status: 'live', url: 'https://www.amazon.com.au/dp/B0HTFFLC47',
    hook: 'For paramedics, EMDs and Triple Zero call-takers.',
    cover: '/assets/img/books/ambos2.webp',
    peeks: ['/assets/img/books/pages/ambos2-t1-01.webp', '/assets/img/books/pages/ambos2-t2-04.webp'],
    coverAlt: 'Cover: the title in fat teal bubble letters on navy, framed by waratahs, banksias, a headset, a radio, a defib, boots and an ambulance' },
  { slug: 'gym', title: 'Gym Sh*t', status: 'live', url: 'https://www.amazon.com.au/dp/B0HQ2PJSXJ',
    hook: 'For gym bros, gym girls and everyone who wipes the bench.',
    cover: '/assets/img/books/gym.webp',
    peeks: ['/assets/img/books/pages/gym-t1-02.webp', '/assets/img/books/pages/gym-t2-13.webp'],
    coverAlt: 'Cover: the title in fat bubble letters on a cobalt ground, framed by flowers, dumbbells, kettlebells and shaker bottles' },
  { slug: 'cops', title: 'Cop Sh*t', status: 'live', url: 'https://www.amazon.com.au/dp/B0HSSPVDNV',
    hook: 'For Australian police officers and everyone who has shared the station fork.',
    cover: '/assets/img/books/cops.webp',
    peeks: ['/assets/img/books/pages/cops-t1-03.webp', '/assets/img/books/pages/cops-t2-02.webp'],
    coverAlt: 'Cover: the title in fat white bubble letters, framed by flowers, a police cap, handcuffs, a traffic cone, a magpie and a police dog' },
  { slug: 'firefighters', title: 'Firefighter Sh*t', status: 'live', url: 'https://www.amazon.com.au/dp/B0HSS6BQXH',
    hook: 'For firies and hose fairies.',
    cover: '/assets/img/books/firefighters.webp',
    peeks: ['/assets/img/books/pages/firefighters-t1-02.webp', '/assets/img/books/pages/firefighters-t2-03.webp'],
    coverAlt: 'Cover: the title in fat red bubble letters, framed by flowers, helmets, a coiled hose, a hydrant, boots and a turnout coat' },
  { slug: 'parents', title: 'Parent Sh*t', status: 'live', url: 'https://www.amazon.com.au/dp/B0HTDWT9FN',
    hook: 'Tantrums, teenagers, and the joys of children!',
    cover: '/assets/img/books/parents.webp',
    peeks: ['/assets/img/books/pages/parents-t1-05.webp', '/assets/img/books/pages/parents-t2-03.webp'],
    coverAlt: 'Cover: the title in fat purple bubble letters, framed by flowers, a teddy bear, a baby bottle, Lego, a lunchbox and a glass of wine' },
];
