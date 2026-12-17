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
    /** Put a photo in /public/team/ and set e.g. "/team/rahul.jpg". null = first name. */
    photo: "/team/rahul.jpg" as string | null,
  },
  {
    name: "Rohit Singh",
    role: "Founder",
    handle: "@rohit_offical_1",
    instagram: "https://www.instagram.com/rohit_offical_1/",
    photo: null as string | null,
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

/** Behind-the-scenes photos: put files in /public/bts/ and list them here. */
export const bts: { src: string | null; caption: string }[] = [
  { src: null, caption: "Lighting setup · Raanjhana" },
  { src: null, caption: "Director's monitor" },
  { src: null, caption: "Crew" },
  { src: null, caption: "On location" },
  { src: null, caption: "Wrap" },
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
