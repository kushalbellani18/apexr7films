"use client";

import { useState } from "react";
import { site } from "@/content/site";

const TYPES = ["Music Video", "Film", "Ad / Brand", "Reels / Social"];
const BUDGETS = ["₹25K se kam", "₹25K – ₹1L", "₹1L – ₹5L", "₹5L+", "Abhi pata nahi"];
const TIMELINES = ["ASAP", "1 mahine mein", "2–3 mahine", "Flexible"];

/**
 * No server needed: the enquiry is turned into a ready-made message and opened
 * in WhatsApp (if a number is set), else email, else an Instagram DM.
 */
export function ContactForm() {
  const [note, setNote] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "Hi ApexR7 Films! 🎬",
      "",
      `Naam: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Project: ${f.get("type")}`,
      `Budget: ${f.get("budget")}`,
      `Timeline: ${f.get("timeline")}`,
      "",
      String(f.get("details") || "").trim(),
    ].join("\n");

    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      setNote("WhatsApp khul gaya — bas Send dabao. Shukriya! ✦");
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New enquiry: ${f.get("type")}`)}&body=${encodeURIComponent(msg)}`;
      setNote("Email draft ready hai — bas Send dabao. Shukriya! ✦");
    } else {
      try {
        await navigator.clipboard.writeText(msg);
      } catch {}
      window.open("https://ig.me/m/apexr7films", "_blank", "noopener");
      setNote("Message copy ho gaya — Instagram DM mein paste karke bhej do. Shukriya! ✦");
    }
  }

  const via = site.whatsapp ? "WhatsApp" : site.email ? "Email" : "Instagram DM";

  return (
    <form className="form rv" onSubmit={onSubmit}>
      <div>
        <label htmlFor="name">Aapka Naam</label>
        <input id="name" name="name" required autoComplete="name" placeholder="Aapka poora naam" />
      </div>
      <div>
        <label htmlFor="phone">Phone / WhatsApp</label>
        <input id="phone" name="phone" required type="tel" autoComplete="tel" placeholder="+91" />
      </div>
      <fieldset className="full">
        <legend>Project Type</legend>
        <div className="chips">
          {TYPES.map((t, i) => (
            <span key={t}>
              <input type="radio" name="type" id={`t${i}`} value={t} defaultChecked={i === 0} />
              <label htmlFor={`t${i}`}>{t}</label>
            </span>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="budget">Budget Range</label>
        <select id="budget" name="budget">{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>
      </div>
      <div>
        <label htmlFor="timeline">Kab Tak Chahiye?</label>
        <select id="timeline" name="timeline">{TIMELINES.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <div className="full">
        <label htmlFor="details">Project Ke Baare Mein</label>
        <textarea id="details" name="details" placeholder="Gaane ka naam, vibe, reference videos… jo bhi idea hai, batao" />
      </div>
      <button className="btn primary full" type="submit">Request Bhejo →</button>
      <p className="form-note full">Aapka message {via} pe ready ho jayega — bas Send dabana hai.</p>
      {note && <p className="form-note ok full" role="status">{note}</p>}
    </form>
  );
}
