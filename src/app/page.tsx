import { RevealObserver } from "@/components/client";
import {
  About,
  BehindTheScenes,
  Contact,
  Footer,
  Hero,
  Marquee,
  Nav,
  Process,
  Services,
  Team,
  Upcoming,
  Work,
} from "@/components/sections";
import { founders, site } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: ["Apex R7", "ApexR7", "Apex R7 Films", "ApexR7Films"],
  description: "Creative production company in Mumbai — films, music videos and visuals.",
  url: site.url,
  logo: `${site.url}/logo.jpg`,
  sameAs: [site.instagram],
  ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
  ...(site.email && { email: site.email }),
  founder: founders.map((f) => ({ "@type": "Person", name: f.name, sameAs: [f.instagram, f.imdb].filter(Boolean) })),
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
};

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Upcoming />
        <Work />
        <Services />
        <Process />
        <BehindTheScenes />
        <Team />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
