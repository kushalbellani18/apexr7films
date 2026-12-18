/**
 * ─────────────────────────────────────────────────────────────
 *  APEX R7 FILMS — SITE CONTENT
 *  Edit this one file to update text, links, projects and photos.
 *  Anything set to `null` or left empty is hidden on the site.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "ApexR7 Films",
  tagline: "Films · Music Videos · Visuals",
  city: "Mumbai, Maharashtra",
  url: "https://apexr7films.vercel.app", // change once a domain is bought

  instagram: "https://www.instagram.com/apexr7films/",
  instagramHandle: "@apexr7films",
  showreel: "https://youtu.be/UknFqU1wosc",

  /** WhatsApp number with country code, digits only, e.g. "919876543210". Empty = hidden. */
  whatsapp: "919321307353",
  /** Contact email. Empty = hidden. */
  email: "apexr7films.com@gmail.com",
};

export const founders = [
  {
    name: "Rahul Singh",
    role: "Founder",
    handle: "@mr_singhofficial4",
    instagram: "https://www.instagram.com/mr_singhofficial4/",
    imdb: "https://www.imdb.com/name/nm18705135/" as string | null,
    /** Put a photo in /public/team/ and set e.g. "/team/rahul.jpg". null = first name. */
    photo: "/team/rahul-singh.jpg" as string | null,
  },
  {
    name: "Rohit Singh",
    role: "Founder",
    handle: "@rohit_offical_1",
    instagram: "https://www.instagram.com/rohit_offical_1/",
    imdb: null as string | null,
    photo: "/team/rohit-singh.jpg" as string | null,
  },
];

/** Company description supplied by the founders — keep word for word. */
export const about = [
  "Apex R7 is a creative production company dedicated to bringing ideas, stories, and visions to life. We specialise in end-to-end production, creative development, and delivering high-quality visual content.",
  "With our own dedicated team of creative professionals, technicians, and production experts, we work collaboratively at every stage — from concept development and planning to execution and final delivery.",
  "We believe in teamwork, creativity, and quality-driven production. Every project we take on is an opportunity to create something impactful, meaningful, and visually compelling.",
];

export const upcoming = {
  /** e.g. "2027-03-01T00:00:00+05:30". null = no countdown, shows "date jaldi announce hogi". */
  releaseDate: null as string | null,
  kind: "Feature / Short Film",
  /** Looping video shown in the Coming Soon panel (muted). null = static logo. */
  video: "/media/logo-intro.mp4" as string | null,
  poster: "/media/logo-intro.jpg",
};

/** Founder awards block (shown in the Team section). Set to null to hide. */
export const awards: {
  person: string;
  photo: string;
  count: string;
  countLabel: string;
  title: string;
  text: string;
  countries: string[];
  roles: string;
  knownFor: string[];
  imdb: string;
} | null = {
  person: "Rahul Singh",
  photo: "/team/rahul-award.jpg",
  count: "20+",
  countLabel: "International awards",
  title: "Award-winning actor — Grahan: The Eclipse",
  text: "Our founder Rahul Singh has won 20+ awards at international film festivals for his performance in the internationally acclaimed short film Grahan: The Eclipse.",
  countries: ["Japan", "Italy", "USA", "Canada", "Thailand", "Russia"],
  roles: "Actor · Second Unit Director · Assistant Director",
  knownFor: ["Picnic", "Pizza Boy", "Fade"],
  imdb: "https://www.imdb.com/name/nm18705135/",
};

export type Project = {
  title: string;
  type: string;
  presenter?: string;
  youtubeId?: string;
  /** Optional custom thumbnail in /public, otherwise the YouTube thumbnail is used. */
  thumbnail?: string;
  blurb?: string;
  credits?: [string, string][];
  tags?: string[];
};

/** First project is the big featured one. Add newest projects at the top. */
export const projects: Project[] = [
  {
    title: "Raanjhana",
    type: "Music Video",
    presenter: "Apni Dhun Presents",
    youtubeId: "UknFqU1wosc",
    thumbnail: "/raanjhana.jpg",
    blurb:
      "Ek ishq ki kahaani — moody frames, raw emotion, aur ek gaana jo dil mein reh jaaye.",
    credits: [
      ["Singer", "Aaryam"],
      ["Music", "Arghya"],
      ["Lyrics", "Kunaal Verma"],
      ["Creative Producer", "Rahul Singh"],
      ["Production", "ApexR7 Films"],
    ],
    tags: ["Music Video", "Direction", "DOP", "Edit & Grade"],
  },
];

/**
 * Results row. Only real numbers please — items with value null are hidden,
 * and the whole row stays hidden until at least two have values.
 */
export const stats: { value: string | null; suffix: string; label: string }[] = [
  { value: null, suffix: "K+", label: "Views on YouTube" },
  { value: null, suffix: "+", label: "Projects Delivered" },
  { value: null, suffix: "+", label: "In-house Crew" },
  { value: "100", suffix: "%", label: "End-to-end In-house" },
];

/**
 * Behind-the-scenes photos and short clips. Put files in /public/bts/.
 * `src` is the image (for a clip, its still frame); add `video` for a short muted clip.
 * The section stays hidden while this list is empty.
 */
export const bts: { src: string | null; caption: string; video?: string }[] = [
  { src: "/bts/crew.jpg", caption: "The Apex R7 crew" },
  { src: "/bts/clip1.jpg", video: "/bts/clip1.mp4", caption: "On set · Raanjhana" },
  { src: "/bts/clip2.jpg", video: "/bts/clip2.mp4", caption: "Lighting setup" },
  { src: "/bts/clip3.jpg", video: "/bts/clip3.mp4", caption: "Camera rolling" },
];

export const services = [
  {
    title: "Films",
    sub: "Short films se feature tak",
    text: "Script se screen tak poori production — writing, casting, shoot aur post.",
    items: ["Short & Feature Films", "Web Series", "Documentaries"],
  },
  {
    title: "Music Videos",
    sub: "Aapka gaana, cinematic avatar mein",
    text: "Independent artists aur labels ke liye concept-driven music videos jo views aur vibe dono laayein.",
    items: ["Concept & Storyboard", "Direction & Cinematography", "Edit, Color Grade, VFX"],
  },
  {
    title: "Visuals",
    sub: "Brands ke liye scroll-stopping content",
    text: "Ads, reels, product shoots aur social content — jo audience ko rok de.",
    items: ["Ad Films & Brand Films", "Reels & Social Content", "Photography & Posters"],
  },
];

export const process = [
  { title: "Baat-Cheet", text: "Aapka idea, budget aur timeline samajhte hain. Free consultation call." },
  { title: "Pre-Production", text: "Concept, script, storyboard, location aur casting — sab lock." },
  { title: "Shoot Day", text: "Pro crew, cinema cameras aur lighting ke saath shoot." },
  { title: "Final Cut", text: "Edit, color grade, sound — aur release-ready delivery." },
];

export const departments = [
  { icon: "🎬", title: "Direction", sub: "Concept & story" },
  { icon: "🎥", title: "Cinematography", sub: "Camera & DOP" },
  { icon: "💡", title: "Lighting & Grip", sub: "Technicians" },
  { icon: "📋", title: "Production", sub: "Planning & logistics" },
  { icon: "✂️", title: "Edit & Color", sub: "Post-production" },
  { icon: "🎧", title: "Sound", sub: "Mix & design" },
];
