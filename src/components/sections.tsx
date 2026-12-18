import Image from "next/image";
import { about, awards, bts, departments, founders, process, projects, services, site, stats, upcoming } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { Countdown, InViewVideo, NavShell, VideoTrigger } from "./client";
import { InstagramButton, InstagramIcon, Logo, SectionHead, Wordmark, ytThumb } from "./ui";

const featured = projects[0];
const thumbOf = (p: (typeof projects)[number]) => p.thumbnail ?? (p.youtubeId ? ytThumb(p.youtubeId) : null);
const firstName = (name: string) => name.split(" ")[0];
/** "919321307353" -> "+91 93213 07353" */
const formatPhone = (n: string) => (n.length === 12 && n.startsWith("91") ? `+91 ${n.slice(2, 7)} ${n.slice(7)}` : `+${n}`);

export function Nav() {
  return (
    <NavShell>
      <div className="wrap">
        <Wordmark withLogo />
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#team">Team</a></li>
          <li><a href="#upcoming">Upcoming</a></li>
        </ul>
        <div className="nav-right">
          <InstagramButton />
          <a href="#contact" className="btn primary">Let&apos;s Shoot</a>
        </div>
      </div>
    </NavShell>
  );
}

export function Hero() {
  return (
    <header className="hero">
      <div className="hero-bg" style={{ ["--hero-img" as string]: `url(${featured?.thumbnail ?? "/raanjhana.jpg"})` }} />
      <div className="letterbox top" />
      <div className="letterbox bot" />
      <div className="wrap">
        <div className="eyebrow rv"><b>●</b> &nbsp;Creative Production Company · Mumbai</div>
        <h1 className="display rv">
          <span className="chrome-text">Kahaani aapki,</span>
          <br />
          <span className="chrome-text">Frame</span> <span className="serif">humara.</span>
        </h1>
        <p className="lead rv">
          Films, music videos aur visuals jo sirf dikhte nahi — <em>feel</em> hote hain. Apni in-house team ke saath, idea se lekar final cut tak.
        </p>
        <div className="ctas rv">
          <a href={site.showreel} target="_blank" rel="noopener noreferrer" className="btn primary">▶ &nbsp;Showreel Dekho</a>
          <a href="#contact" className="btn">Project Discuss Karein</a>
        </div>
      </div>
      <div className="hero-meta" aria-hidden="true">
        <span className="rec">REC</span>
        <br />
        19.0760° N, 72.8777° E
      </div>
    </header>
  );
}

export function Marquee() {
  const row = (
    <>
      <span className="hl">Films</span><i>✦</i><span>Music Videos</span><i>✦</i><span className="hl">Visuals</span><i>✦</i>
      <span>Ads &amp; Brand Films</span><i>✦</i><span className="hl">Made in Mumbai</span><i>✦</i>
    </>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div>{row}{row}</div>
    </div>
  );
}

export function About() {
  const [first, ...rest] = about;
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">
          <div className="rv">
            <div className="eyebrow"><b>01</b> &nbsp;About Apex R7</div>
            <h2 className="display">Hum Hain<br /><span className="chrome-text">Apex R7</span></h2>
          </div>
          <div className="about-copy rv">
            <p className="lede"><b>Apex R7</b>{first.replace(/^Apex R7/, "")}</p>
            {rest.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <p className="eyebrow founded">
              <b>Founded by</b>
              {founders.map((f, i) => (
                <span key={f.name}>
                  {i > 0 && <>&amp; </>}
                  <a href={f.instagram} target="_blank" rel="noopener noreferrer">{f.name} ↗</a>
                </span>
              ))}
            </p>
          </div>
        </div>
        <div className="pillars rv">
          <div className="pillar"><b>Team<i>work</i></b><span>Ek dedicated in-house crew — har department, ek vision.</span></div>
          <div className="pillar"><b>Creat<i>ivity</i></b><span>Har project ke liye fresh concept, koi copy-paste nahi.</span></div>
          <div className="pillar"><b>Qual<i>ity</i></b><span>Cinema-grade gear, detail pe focus, aur time pe delivery.</span></div>
        </div>
      </div>
    </section>
  );
}

export function Upcoming() {
  return (
    <section id="upcoming" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="up-card rv">
          <div className="up-visual">
            {upcoming.video ? (
              <InViewVideo className="up-video" src={upcoming.video} poster={upcoming.poster} label="Apex R7 logo animation" />
            ) : (
              <Logo size={240} />
            )}
            <div className="stamp">Coming Soon</div>
          </div>
          <div className="up-body">
            <div className="eyebrow"><b>Next Release</b> · {upcoming.kind}</div>
            <h3 className="display">Kuch bada<br /><span className="serif">aa raha hai…</span></h3>
            <p>Hamari agli film pe kaam chal raha hai. Title, first look aur trailer — sab sabse pehle yahin aur Instagram pe drop hoga. Miss mat karna.</p>
            {upcoming.releaseDate ? <Countdown target={upcoming.releaseDate} /> : <p className="tba">Release date jaldi announce hogi…</p>}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn primary">
              <InstagramIcon /> Updates Ke Liye Follow Karo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  const shownStats = stats.filter((s) => s.value);
  const others = projects.slice(1);
  return (
    <section id="work" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <SectionHead num="02" label="Our Work & Results" title="Hamara Kaam" text="Har project ek nayi kahaani. Dekho humne ab tak kya banaya hai — aur uska result kya raha." />

        {featured && (
          <div className="work-grid">
            {featured.youtubeId ? (
              <VideoTrigger youtubeId={featured.youtubeId} title={featured.title} className="poster rv">
                <PosterInner />
              </VideoTrigger>
            ) : (
              <div className="poster rv"><PosterInner /></div>
            )}
            <div className="credits rv">
              <div>
                <div className="eyebrow"><b>Now Streaming</b> on YouTube</div>
                {featured.blurb && <h4>{featured.blurb}</h4>}
                {featured.credits && (
                  <dl>
                    {featured.credits.map(([k, v]) => (
                      <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
              <div>
                {featured.tags && <div className="tags">{featured.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>}
                {featured.youtubeId && (
                  <a href={`https://youtu.be/${featured.youtubeId}`} target="_blank" rel="noopener noreferrer" className="btn">YouTube Pe Dekho →</a>
                )}
              </div>
            </div>
          </div>
        )}

        {shownStats.length >= 2 && (
          <div className="stats rv">
            {shownStats.map((s) => (
              <div className="stat" key={s.label}><b>{s.value}<em>{s.suffix}</em></b><small>{s.label}</small></div>
            ))}
          </div>
        )}

        <div className="proj-head rv">
          <h3>Previous Projects</h3>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="eyebrow"><InstagramIcon /> Sab Dekho →</a>
        </div>
        <div className="proj-grid">
          {projects.map((p) => {
            const img = thumbOf(p);
            const inner = (
              <>
                {img && <div className="bg"><Image src={img} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" /></div>}
                <div className="eyebrow">{p.type}{p.presenter ? ` · ${p.presenter.replace(/ Presents$/, "")}` : ""}</div>
                <h4>{p.title}</h4>
              </>
            );
            return p.youtubeId ? (
              <VideoTrigger key={p.title} youtubeId={p.youtubeId} title={p.title} className="proj rv">{inner}</VideoTrigger>
            ) : (
              <div key={p.title} className="proj rv">{inner}</div>
            );
          })}
          <a href="#contact" className="proj cta rv">
            <div className="eyebrow">Your project</div>
            <h4>Agla Project <span>Aapka?</span> →</h4>
          </a>
          {others.length === 0 && (
            <div className="proj rv" aria-hidden="true">
              <div className="eyebrow">In Production</div>
              <h4>Coming Soon…</h4>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function PosterInner() {
  const img = thumbOf(featured);
  return (
    <>
      {img && <div className="img"><Image src={img} alt={`${featured.title} poster`} fill priority sizes="(max-width: 900px) 100vw, 60vw" /></div>}
      <div className="play" />
    </>
  );
}

export function Services() {
  return (
    <section id="services" className="services">
      <div className="wrap">
        <SectionHead num="03" label="Services" title="Hum Kya Karte Hain" text="Artist ho, brand ho ya startup — aapke vision ko screen tak hum le kar jaate hain." />
        <div className="svc-grid">
          {services.map((s, i) => (
            <div className="svc rv" key={s.title}>
              <div className="num">0{i + 1}</div>
              <h3 className="display">{s.title}</h3>
              <span className="serif">{s.sub}</span>
              <p>{s.text}</p>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section>
      <div className="wrap">
        <SectionHead num="04" label="Process" title={<>Kaise Kaam<br />Karte Hain</>} text="Simple, transparent aur deadline pe. Aapko har step pe pata hoga kya chal raha hai." />
        <ol className="steps">
          {process.map((s, i) => (
            <li className="step rv" key={s.title}>
              <span className="n" aria-hidden="true">0{i + 1}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Only real photos are shown; the whole section stays hidden until at least one is added. */
const btsPhotos = bts.filter((b): b is { src: string; caption: string; video?: string } => Boolean(b.src));
// Section numbers after Behind The Scenes shift down by one while it is hidden.
const n = (base: number) => String(btsPhotos.length ? base : base - 1).padStart(2, "0");

export function BehindTheScenes() {
  if (btsPhotos.length === 0) return null;
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead num="05" label="Behind The Scenes" title="Set Ki Kahaani" text="Camera ke peeche ka jaadu — lights, crew aur thoda sa chaos." />
        <div className={`bts-grid ${btsPhotos.some((b) => b.video) ? "reel" : `count-${Math.min(btsPhotos.length, 5)}`}`}>
          {btsPhotos.map((b, i) => (
            <figure className={`bts rv${b.video ? " is-video" : ""}`} key={b.src}>
              {b.video ? (
                <InViewVideo src={b.video} poster={b.src} label={b.caption} />
              ) : (
                <Image src={b.src} alt={b.caption} fill sizes={i === 0 ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"} />
              )}
              <span>{b.caption}</span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead num={n(6)} label="The Team" title="Kaun Hain Hum" text="Apex R7 koi one-man setup nahi — ek poori production company hai, apni team aur apne vision ke saath." />
        <div className="team-grid">
          {founders.map((f) => (
            <a className="member rv" key={f.name} href={f.instagram} target="_blank" rel="noopener noreferrer" title={`${f.name} on Instagram`}>
              <div className="pic">
                {f.photo ? <Image src={f.photo} alt={f.name} fill sizes="(max-width: 900px) 100vw, 30vw" /> : <span className="monogram" aria-hidden="true">{firstName(f.name)}</span>}
              </div>
              <div className="info">
                <div className="role">{f.role}</div>
                <h4>{f.name}</h4>
                <span className="handle"><InstagramIcon /> {f.handle} ↗</span>
              </div>
            </a>
          ))}
          <div className="manifesto rv">
            <blockquote>&ldquo;Hum sirf shoot nahi karte — hum <em>yaadein</em> banate hain jo frame mein hamesha zinda rehti hain.&rdquo;</blockquote>
            <p>Har project pe writers, cinematographers, technicians aur editors ek saath kaam karte hain — concept se final delivery tak, ek hi team.</p>
          </div>
        </div>

        {awards && <Awards />}

        <div className="crew rv">
          <div className="crew-top">
            <h3>Our Crew, <span className="red">One Vision</span></h3>
            <p>Har stage pe collaboration — planning se lekar execution aur final delivery tak, sab kuch apni dedicated team handle karti hai.</p>
          </div>
          <div className="depts">
            {departments.map((d) => (
              <div className="dept" key={d.title}>
                <span className="i" aria-hidden="true">{d.icon}</span>
                <b>{d.title}</b>
                <small>{d.sub}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Awards() {
  if (!awards) return null;
  return (
    <div className="awards rv">
      <div className="awards-pic">
        <Image src={awards.photo} alt={`${awards.person} with an international film festival award`} fill sizes="(max-width: 900px) 100vw, 40vw" />
      </div>
      <div className="awards-body">
        <div className="eyebrow"><b>Awards</b> &nbsp;&amp; Recognition</div>
        <div className="awards-count">
          <b>{awards.count}</b>
          <small>{awards.countLabel}</small>
        </div>
        <h3>{awards.title}</h3>
        <p>{awards.text}</p>
        <div className="tags">
          {awards.countries.map((c) => <span className="tag" key={c}>{c}</span>)}
        </div>
        <dl>
          <dt>Roles</dt><dd>{awards.roles}</dd>
          <dt>Known for</dt><dd>{awards.knownFor.join(" · ")}</dd>
        </dl>
        <a href={awards.imdb} target="_blank" rel="noopener noreferrer" className="btn">IMDb Profile Dekho ↗</a>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div className="side rv">
          <div className="eyebrow"><b>{n(7)}</b> &nbsp;Contact</div>
          <h2 className="display">Chalo, kuch<br /><span className="serif">epic</span> banate hain.</h2>
          <p>Apna project batao — hum jaldi reply karenge. Pehli consultation bilkul free.</p>
          <div className="quick">
            {site.whatsapp && (
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"><small>WhatsApp</small>{formatPhone(site.whatsapp)}</a>
            )}
            {site.email && <a href={`mailto:${site.email}`}><small>Email</small>{site.email}</a>}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer"><small>Instagram</small><InstagramIcon /> {site.instagramHandle}</a>
            <div><small>Studio</small>{site.city}</div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Wordmark />
        <div>{site.tagline}</div>
        <InstagramButton />
        <div>© {new Date().getFullYear()} · Made with ❤ in Mumbai</div>
      </div>
    </footer>
  );
}
