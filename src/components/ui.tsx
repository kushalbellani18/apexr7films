import Image from "next/image";
import { site } from "@/content/site";

export function InstagramIcon() {
  return (
    <svg className="ig" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Round icon button that opens the official Apex R7 Instagram. */
export function InstagramButton() {
  return (
    <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="ig-btn" aria-label="ApexR7 Films on Instagram">
      <InstagramIcon />
    </a>
  );
}

export function Logo({ className = "logo", size = 44, priority = false }: { className?: string; size?: number; priority?: boolean }) {
  return <Image className={className} src="/logo.jpg" alt="ApexR7 Films logo" width={size} height={size} priority={priority} />;
}

/** "APEX R7 FILMS" wordmark — links to the official Instagram, as requested by the founders. */
export function Wordmark({ withLogo = false }: { withLogo?: boolean }) {
  return (
    <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="brand" title="ApexR7 Films on Instagram">
      {withLogo && <Logo priority />}
      <span>
        APEX<em>R7</em> FILMS
      </span>
    </a>
  );
}

export function SectionHead({ num, label, title, text }: { num: string; label: string; title: React.ReactNode; text?: string }) {
  return (
    <div className="sec-head rv">
      <div>
        <div className="eyebrow">
          <b>{num}</b> &nbsp;{label}
        </div>
        <h2 className="display">{title}</h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}

export const ytThumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
