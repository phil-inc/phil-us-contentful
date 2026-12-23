import React, { useEffect, useRef, useState } from "react";
import { graphql } from "gatsby";
import type { HeadFC } from "gatsby";
import { GatsbyImage, type IGatsbyImageData } from "gatsby-plugin-image";
import { SeoMeta } from "components/common/Seo/SeoMeta";
import { JsonLd } from "components/common/Seo/JsonLd";
import TrustpilotWidget from "components/common/TrustpilotWidget/TrustPilotWidget";
import { getOgImage } from "utils/getOgImage";
import { webPageSchema } from "utils/seo/schema";

import { Layout } from "layouts/Layout/Layout";
import PageContext from "contexts/PageContext";

import {
  VALUES,
  STATS,
  TRUSTPILOT_STAT,
  TEAM,
  STORY,
  PILLARS,
  TESTIMONIALS,
  LIFE_TILES,
  type CompanyStat,
} from "./_data";
import * as classes from "./company.module.css";

import heroMark from "./assets/hero-mark.png";
import crosslinkLogo from "./assets/investor-crosslink.svg";
import eniacLogo from "./assets/investor-eniac.svg";
import greatpointLogo from "./assets/investor-greatpoint.svg";
import tarsadiaLogo from "./assets/investor-tarsadia.svg";
import uncorkLogo from "./assets/investor-uncork.svg";
import warburgLogo from "./assets/investor-warburg-pincus.svg";
import life1 from "./assets/life-1.jpg";
import life2 from "./assets/life-2.jpg";
import life3 from "./assets/life-3.jpg";
import life4 from "./assets/life-4.jpg";
import life5 from "./assets/life-5.jpg";
import life6 from "./assets/life-6.jpg";

const LIFE_PHOTOS = [life1, life2, life3, life4, life5, life6];

const VIDEO_ID = "UUaMXEu4fII";

const INVESTORS = [
  { name: "Crosslink Capital", src: crosslinkLogo },
  { name: "Eniac Ventures", src: eniacLogo },
  { name: "GreatPoint Ventures", src: greatpointLogo },
  { name: "Tarsadia Investments", src: tarsadiaLogo },
  { name: "Uncork Capital", src: uncorkLogo },
  { name: "Warburg Pincus", src: warburgLogo },
];

/** Hero ring orbits: ring size (% of graphic), period (ms), direction, start angle, dot size and colour. */
const ORBITS = [
  { size: 100, ms: 22000, dir: 1, start: 30, dot: 12, color: "var(--phil-foliage)" },
  { size: 100, ms: 22000, dir: 1, start: 210, dot: 8, color: "var(--phil-tradewind)" },
  { size: 78, ms: 14000, dir: -1, start: 120, dot: 14, color: "var(--phil-tradewind)" },
  { size: 78, ms: 14000, dir: -1, start: 300, dot: 8, color: "var(--phil-forest)" },
  { size: 56, ms: 9000, dir: 1, start: 0, dot: 10, color: "var(--phil-foliage)" },
];

// Narrow screens: the team carousel moves on by one member this often.
const NARROW_STEP_MS = 3000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ─── Shared ───────────────────────────────────────────────────────────────────

const Eyebrow = ({ text, light = false }: { text: string; light?: boolean }) => (
  <div className={`${classes.eyebrow} ${light ? classes.eyebrowLight : ""}`}>
    <span className={classes.eyebrowRule} />
    <span>{text}</span>
  </div>
);

/** Counts a stat up from zero the first time it scrolls into view. */
const CountUp = ({ stat, delay }: { stat: CompanyStat; delay: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const decimals = (String(stat.value).split(".")[1] || "").length;
  const final = String(stat.value);
  const [text, setText] = useState(final);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    setText((0).toFixed(decimals));
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now() + delay;
        const step = (now: number) => {
          const p = Math.min(1, Math.max(0, (now - t0) / 1800));
          const value = stat.value * (1 - Math.pow(1 - p, 3));
          if (p >= 1 || value >= stat.value) {
            setText(final);
            return;
          }
          setText(value.toFixed(decimals));
          raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [stat.value, delay, decimals, final]);

  return (
    <div className={classes.statFigure}>
      <span ref={ref} className={classes.statValue}>
        {text}
      </span>
      <span className={classes.statSuffix}>{stat.suffix}</span>
    </div>
  );
};

const StatLabel = ({ lines }: { lines: string[] }) => (
  <div className={classes.statLabel}>
    {lines.map((line, i) => (
      <React.Fragment key={line}>
        {i > 0 && <br />}
        {line}
      </React.Fragment>
    ))}
  </div>
);

// ─── Hero ─────────────────────────────────────────────────────────────────────

const HeroGraphic = () => (
  <div className={classes.ringWrap} data-reveal="true" aria-hidden="true">
    <div className={classes.ring}>
      <div className={classes.ringOuter} />
      <div className={classes.ringInner} />
      <div className={classes.ripple} />
      <div className={`${classes.ripple} ${classes.rippleLate}`} />
      <div className={classes.ringFill} />
      <div className={`${classes.breathe} ${classes.breatheOne}`} />
      <div className={`${classes.breathe} ${classes.breatheTwo}`} />
      <div className={classes.ringCore}>
        <img src={heroMark} alt="" className={classes.ringMark} />
      </div>
      {ORBITS.map((o) => (
        <div
          key={`${o.ms}-${o.start}`}
          className={classes.orbit}
          style={
            {
              width: `${o.size}%`,
              height: `${o.size}%`,
              "--orbit-start": `${o.start}deg`,
              "--orbit-end": `${o.start + 360 * o.dir}deg`,
              animationDuration: `${o.ms}ms`,
            } as React.CSSProperties
          }
        >
          <div
            className={classes.orbitDot}
            style={{ width: o.dot, height: o.dot, margin: `${-o.dot / 2}px 0 0 ${-o.dot / 2}px`, background: o.color }}
          />
        </div>
      ))}
    </div>
  </div>
);

const HeroSection = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className={classes.hero}>
      <div className={classes.heroBg} aria-hidden="true" />
      <div className={`xl-container ${classes.heroInner}`}>
        <div className={classes.heroGrid}>
          <div data-reveal="true">
            <Eyebrow text="About PHIL" />
            <h1 className={classes.h1}>
              Simplifying Medication <span className={classes.accent}>Access for All</span>
            </h1>
            <p className={classes.heroLead}>
              We believe that helping patients get their prescriptions easily and affordably can improve health
              outcomes and equity. We help pharma brands of every size make it easier for patients to access and
              adhere to their prescribed treatment.
            </p>
            <a href="/demo/" className={classes.btnPrimary}>
              Book Demo
            </a>
          </div>
          <HeroGraphic />
        </div>

        <div className={classes.valuesHead}>
          <Eyebrow text="We Believe In" />
        </div>
        <div className={classes.values} onMouseLeave={() => setHovered(null)}>
          {VALUES.map((v, i) => (
            <div
              key={v.num}
              data-reveal="true"
              className={`${classes.value} ${hovered === i ? classes.valueActive : ""} ${
                hovered !== null && i <= hovered ? classes.valueFilled : ""
              }`}
              onMouseEnter={() => setHovered(i)}
            >
              <div className={classes.valueBar} style={{ background: v.bar }} aria-hidden="true" />
              <div className={classes.valueNum}>{v.num}</div>
              <div className={classes.valueTitle}>{v.title}</div>
              <div className={classes.valueBody}>{v.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Outcomes ─────────────────────────────────────────────────────────────────

const OutcomesSection = () => (
  <section className={classes.proof}>
    <div className={`xl-container ${classes.proofInner}`}>
      <Eyebrow text="Outcomes Our Partners See" light />
      <div className={classes.stats}>
        {STATS.map((s, i) => (
          <div key={s.label[0]} data-reveal="true" className={classes.stat}>
            <CountUp stat={s} delay={i * 120 + 200} />
            <StatLabel lines={s.label} />
          </div>
        ))}
        <div data-reveal="true" className={`${classes.stat} ${classes.statWide}`}>
          <CountUp stat={TRUSTPILOT_STAT} delay={STATS.length * 120 + 200} />
          <StatLabel lines={TRUSTPILOT_STAT.label} />
          <a
            href="https://www.trustpilot.com/review/phil.us"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rated on Trustpilot"
            className={classes.tpLink}
          >
            <span className={classes.tpStars}>
              {[0, 1, 2, 3, 4].map((n) => (
                <span key={n} className={classes.tpStar}>
                  ★
                </span>
              ))}
            </span>
            <span className={classes.tpBrand}>
              <span className={classes.tpBrandStar}>★</span>Trustpilot
            </span>
          </a>
          <div className={classes.tpNote}>
            #1-Rated Pharmacy &amp; Medicine Platform <span className={classes.nowrap}>in&nbsp;the&nbsp;U.S.</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── Leadership ───────────────────────────────────────────────────────────────

// Portraits come from the Contentful "Leadership" page that serves /leadership/, matched to TEAM by name.
type LeadershipPhotosData = {
  contentfulPage: {
    sections: { references?: { heading?: string; media?: { media?: { gatsbyImageData: IGatsbyImageData } } }[] }[];
  } | null;
};

const TeamCard = ({
  name,
  role,
  photo,
  clone,
}: {
  name: string;
  role: string[];
  photo?: IGatsbyImageData;
  clone?: "first" | "rest";
}) => (
  <div className={classes.member} aria-hidden={clone ? true : undefined} data-clone={clone === "first" ? "true" : undefined}>
    <div className={classes.memberPhoto}>
      {photo && <GatsbyImage image={photo} alt={clone ? "" : name} className={classes.memberImage} />}
    </div>
    <div>
      <div className={classes.memberName}>{name}</div>
      <div className={classes.memberRole}>
        {role.map((line, i) => (
          <React.Fragment key={line}>
            {i > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </div>
    </div>
  </div>
);

const LeadershipSection = ({ photos }: { photos: Record<string, IGatsbyImageData> }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const pauseUntil = useRef(0);
  const pos = useRef(0);

  // Wide screens: the track drifts left on a loop (a cloned set follows the real one) and pauses on hover.
  // Narrow screens: the track steps one member at a time and goes back to the start after the last,
  // so whole members always show; the arrows also page through it, and a touch pauses it.
  // The motion starts when the track first comes into view, so the visitor always sees the first member first.
  useEffect(() => {
    const el = trackRef.current;
    if (!el || prefersReducedMotion()) return;
    const narrow = window.matchMedia("(max-width: 899px)");
    let raf = 0;
    let nextStep = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      el.scrollLeft = 0;
      pos.current = 0;
      nextStep = performance.now() + NARROW_STEP_MS;
      raf = requestAnimationFrame(tick);
    });
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const clone = el.querySelector<HTMLElement>("[data-clone]");
      const first = el.firstElementChild as HTMLElement | null;
      const loopW = clone && first ? clone.offsetLeft - first.offsetLeft : 0;
      if (Math.abs(el.scrollLeft - pos.current) > 2) pos.current = el.scrollLeft;
      if (narrow.matches) {
        const now = performance.now();
        if (document.hidden || now < Math.max(nextStep, pauseUntil.current)) return;
        nextStep = now + NARROW_STEP_MS;
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) el.scrollTo({ left: 0, behavior: "smooth" });
        else page(1);
        return;
      }
      if (document.hidden || el.matches(":hover") || performance.now() < pauseUntil.current) return;
      pos.current += 0.41;
      if (loopW && pos.current >= loopW) pos.current -= loopW;
      el.scrollLeft = pos.current;
    };
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const page = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    pauseUntil.current = performance.now() + 2500;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className={classes.leadership}>
      <div className={`xl-container ${classes.band}`}>
        <div className={classes.leadHead} data-reveal="true">
          <h2 className={classes.h2}>Meet the Team Behind the Mission</h2>
          <p className={classes.leadLead}>
            Leaders from pharma, healthcare technology, and operations, united by one goal: helping more patients
            access and adhere to their prescribed treatment to improve patient outcomes and brand performance.
          </p>
        </div>
        <div className={classes.teamRow} data-reveal="true">
          <button type="button" aria-label="Previous team members" className={classes.teamArrow} onClick={() => page(-1)}>
            ←
          </button>
          <div
            ref={trackRef}
            className={classes.teamTrack}
            onTouchStart={() => (pauseUntil.current = performance.now() + 2500)}
          >
            {TEAM.map((m) => (
              <TeamCard key={m.name} name={m.name} role={m.role} photo={photos[m.name]} />
            ))}
            {TEAM.map((m, i) => (
              <TeamCard
                key={`clone-${m.name}`}
                name={m.name}
                role={m.role}
                photo={photos[m.name]}
                clone={i === 0 ? "first" : "rest"}
              />
            ))}
          </div>
          <button type="button" aria-label="Next team members" className={classes.teamArrow} onClick={() => page(1)}>
            →
          </button>
        </div>
        <div className={classes.center}>
          <a href="/leadership/" data-reveal="true" className={classes.btnWhite}>
            Meet Our Leadership Team
          </a>
        </div>
      </div>
    </section>
  );
};

// ─── What We Do ───────────────────────────────────────────────────────────────

const Compliance = () => (
  <div className={classes.compliance}>
    <p className={classes.complianceText}>
      PHIL is HIPAA compliant, independently audited to AICPA SOC standards, and LegitScript certified.
    </p>
    <div className={classes.badges}>
      <img src="/img/soc.png" alt="AICPA SOC" className={classes.badgeTall} />
      <img src="/img/hipaa-compliant.svg" alt="HIPAA Compliant" className={classes.badgeShort} />
      <a
        href="https://www.legitscript.com/websites/?checker_keywords=phil.us"
        target="_blank"
        rel="noopener noreferrer"
        title="Verify LegitScript Approval for www.phil.us"
      >
        <img src="https://static.legitscript.com/seals/1053388.png" alt="LegitScript Certified" className={classes.badgeTall} />
      </a>
    </div>
  </div>
);

type Flow = { top: number; height: number; mids: number[] };

/** Dashed, moving side connectors that run from the pillar cards down into the "Powering Every Step" bar. */
const FlowLines = ({ flow, narrow }: { flow: Flow; narrow: boolean }) => {
  const w = narrow ? 12 : 22;
  const inset = narrow ? -12 : -22;
  const hz = (key: string, style: React.CSSProperties, reverse: boolean) => (
    <div key={key} className={`${classes.dashH} ${reverse ? classes.dashHRev : ""}`} style={{ width: w, ...style }} />
  );
  return (
    <div
      aria-hidden="true"
      className={classes.flow}
      style={{ left: inset, right: inset, top: flow.top, height: flow.height }}
    >
      {hz("tl", { left: 0, top: -1 }, true)}
      <div className={classes.dashV} style={{ left: -1 }} />
      {hz("bl", { left: 0, bottom: -1 }, false)}
      {hz("tr", { right: 0, top: -1 }, false)}
      <div className={classes.dashV} style={{ right: -1 }} />
      {hz("br", { right: 0, bottom: -1 }, true)}
      {narrow &&
        flow.mids.flatMap((m, k) => [
          hz(`ml${k}`, { left: 0, top: m - 1 }, true),
          hz(`mr${k}`, { right: 0, top: m - 1 }, false),
        ])}
    </div>
  );
};

const WhatWeDoSection = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [flow, setFlow] = useState<Flow | null>(null);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 899px)");
    let timer = 0;
    const measure = () => {
      const wrap = wrapRef.current;
      const cards = cardsRef.current;
      const bar = barRef.current;
      if (!wrap || !cards || !bar) return;
      setNarrow(mq.matches);
      const w = wrap.getBoundingClientRect();
      const title = cards.children[0]?.children[1] as HTMLElement | undefined;
      const t = (title ?? cards).getBoundingClientRect();
      const b = bar.getBoundingClientRect();
      const mid = t.top + t.height / 2;
      const mids = Array.from(cards.children)
        .slice(1)
        .map((c) => {
          const r = c.getBoundingClientRect();
          return Math.round(r.top + r.height / 2 - mid);
        });
      setFlow({ top: Math.round(mid - w.top), height: Math.round(b.top + b.height / 2 - mid), mids });
    };
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(measure, 80);
    };
    measure();
    const late = window.setTimeout(measure, 1200);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(late);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className={classes.wwd}>
      <div className={`xl-container ${classes.wwdInner}`}>
        <div data-reveal="true">
          <Eyebrow text="What We Do" />
        </div>
        <h2 data-reveal="true" className={classes.wwdTitle}>
          Closing the Gap Between Prescription and Therapy
        </h2>
        <div className={classes.wwdGrid}>
          <div data-reveal="true" className={classes.story}>
            {STORY.map((s) => (
              <div key={s.label} className={classes.storyItem}>
                <div className={classes.storyRule} style={{ background: s.color }} />
                <div className={classes.storyText}>
                  <div className={classes.label}>{s.label}</div>
                  <p className={classes.storyBody}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div data-reveal="true" className={classes.media}>
            <div className={classes.videoBox}>
              <div className={classes.video}>
                <iframe
                  src={`https://www.youtube.com/embed/${VIDEO_ID}?rel=0&autoplay=1&mute=1&playsinline=1`}
                  title="How the PHIL Platform Works"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
            <Compliance />
          </div>
        </div>

        <div ref={wrapRef} className={classes.pillarsWrap}>
          {flow && <FlowLines flow={flow} narrow={narrow} />}
          <div ref={cardsRef} className={classes.pillars}>
            {PILLARS.map((p) => (
              <div key={p.title} data-reveal="true" className={classes.pillar} style={{ background: p.bg }}>
                <div className={classes.pillarBar} style={{ background: p.bar }} aria-hidden="true" />
                <div className={classes.pillarTitle}>{p.title}</div>
                <div className={classes.pillarRule} style={{ background: p.rule }} />
                <div className={classes.pillarLead}>{p.lead}</div>
                <div className={classes.pillarBody}>{p.body}</div>
              </div>
            ))}
          </div>
          <div className={classes.pillarsGap} />
        </div>
        <div className={classes.barGap} />
        <div ref={barRef} data-reveal="true" className={classes.powerBar}>
          <div className={classes.powerHead}>
            <div aria-hidden="true" className={classes.powerSide}>
              <div className={classes.arrowLeft} />
              <div className={classes.powerLine} />
            </div>
            <div className={classes.powerLabel}>Powering Every Step</div>
            <div aria-hidden="true" className={classes.powerSide}>
              <div className={classes.powerLine} />
              <div className={classes.arrowRight} />
            </div>
          </div>
          <p className={classes.powerText}>
            AI-powered dashboards and workflows give teams real-time data at the script, provider, and payer level,
            backed by a pharmacy network with 99%+ plan coverage across the U.S.
          </p>
        </div>
        <div data-reveal="true" className={`${classes.center} ${classes.wwdCta}`}>
          <a href="/approach/" className={`${classes.btnPrimary} ${classes.btnSmall}`}>
            See How It Works
          </a>
        </div>
      </div>
    </section>
  );
};

// ─── Testimonials ─────────────────────────────────────────────────────────────

const TestimonialsSection = () => (
  <section className={classes.voices}>
    <div className={classes.voicesBg} aria-hidden="true" />
    <div className={`xl-container ${classes.voicesInner}`}>
      <div data-reveal="true" className={classes.voicesHead}>
        <h2 className={classes.h2}>What Pharma, Patients, and Providers Say</h2>
      </div>
      <div className={classes.quotes}>
        {TESTIMONIALS.map((t) => (
          <div key={t.eyebrow} data-reveal="true" className={`${classes.quote} ${t.featured ? classes.quoteFeatured : ""}`}>
            <div className={classes.quoteEyebrow}>{t.eyebrow}</div>
            <div className={classes.quoteMark} aria-hidden="true">
              “
            </div>
            <p className={classes.quoteText}>{t.quote}</p>
            <div className={classes.quoteBy}>
              <div className={classes.quoteName}>{t.name}</div>
              <div className={classes.quoteRole}>{t.role}</div>
            </div>
          </div>
        ))}
      </div>
      <div data-reveal="true" className={classes.tpWidgetRow}>
        <div
          className={`trustpilot-widget ${classes.tpWidget}`}
          data-locale="en-US"
          data-template-id="5419b6ffb0d04a076446a9af"
          data-businessunit-id="60e5837e95cb800001e58b14"
          data-style-height="20px"
          data-style-width="100%"
          data-style-alignment="center"
        >
          <a href="https://www.trustpilot.com/review/phil.us" target="_blank" rel="noopener noreferrer">
            Trustpilot
          </a>
        </div>
      </div>
    </div>
  </section>
);

// ─── Life at PHIL ─────────────────────────────────────────────────────────────

/** Swaps the unshown photo into one tile every 3.2s, in the design's tile order. */
const useLifeSlots = (tiles: number) => {
  const [slots, setSlots] = useState(() => Array.from({ length: tiles }, (_, i) => i));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const order = [0, 3, 1, 4, 2];
    let tick = 0;
    const id = window.setInterval(() => {
      setSlots((prev) => {
        const free = LIFE_PHOTOS.findIndex((_, p) => !prev.includes(p));
        if (free < 0) return prev;
        const next = [...prev];
        next[order[tick++ % order.length]] = free;
        return next;
      });
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return slots;
};

const LifeSection = () => {
  const slots = useLifeSlots(LIFE_TILES.filter((t) => t.kind === "photo").length);
  let photoTile = 0;
  return (
    <section className={classes.life}>
      <div className={classes.lifeBg} aria-hidden="true" />
      <div className={`xl-container ${classes.lifeInner}`}>
        <div className={classes.lifeNarrowEyebrow}>
          <Eyebrow text="Careers" />
        </div>
        <div className={classes.lifeGrid}>
          <div data-reveal="true" className={classes.lifeTiles}>
            {LIFE_TILES.map((tile, i) => {
              if (tile.kind !== "photo") {
                return <div key={i} aria-hidden="true" className={classes.lifeDot} style={{ background: tile.color }} />;
              }
              const shown = slots[photoTile++];
              return (
                <div key={i} className={classes.lifePhoto}>
                  {LIFE_PHOTOS.map((src, p) => (
                    <img
                      key={p}
                      src={src}
                      alt={p === shown ? "Life at PHIL" : ""}
                      loading="lazy"
                      className={classes.lifeImg}
                      style={{ opacity: p === shown ? 1 : 0 }}
                    />
                  ))}
                </div>
              );
            })}
          </div>
          <div data-reveal="true">
            <div className={classes.lifeWideEyebrow}>
              <Eyebrow text="Careers" />
            </div>
            <h2 className={`${classes.h2} ${classes.lifeTitle}`}>Life at PHIL</h2>
            <p className={classes.lifeText}>
              We are a mission-driven team united by one purpose: simplifying medication access for patients. We come
              from diverse backgrounds across healthcare, technology, and operations, and work together to deliver
              meaningful impact for our patients, partners, and clients. If that sounds like you, explore our open roles.
            </p>
            <a href="/careers/" className={`${classes.btnPrimary} ${classes.btnSmall}`}>
              Explore Open Roles
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Investors ────────────────────────────────────────────────────────────────

const InvestorsSection = () => (
  <section className={classes.investors}>
    <div className={`xl-container ${classes.investorsInner}`}>
      <div data-reveal="true" className={classes.investorsHead}>
        <h2 className={classes.h2}>Select Investors</h2>
        <p className={classes.investorsLead}>
          PHIL is an established Series D company backed by leading healthcare and technology investors.
        </p>
      </div>
      <div data-reveal="true" className={classes.logos}>
        {INVESTORS.map((inv) => (
          <img key={inv.name} src={inv.src} alt={inv.name} className={classes.logo} />
        ))}
      </div>
    </div>
  </section>
);

// ─── Closing CTA ──────────────────────────────────────────────────────────────

const ClosingCta = () => (
  <section className={classes.cta}>
    <div data-reveal="true" className={`xl-container ${classes.ctaInner}`}>
      <div className={classes.ctaCopy}>
        <h2 className={classes.ctaTitle}>Ready to Simplify Access for Your Brand?</h2>
        <p className={classes.ctaText}>
          Meet with our team to discover how PHIL can help your brands improve patient outcomes and brand performance.
        </p>
      </div>
      <a href="/demo/" className={classes.ctaBtn}>
        Book Demo <span className={classes.ctaArrow}>→</span>
      </a>
    </div>
  </section>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

const CompanyPage: React.FC<{ data: LeadershipPhotosData }> = ({ data }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const photos: Record<string, IGatsbyImageData> = {};
  data.contentfulPage?.sections.forEach((section) =>
    section.references?.forEach((ref) => {
      const image = ref.media?.media?.gatsbyImageData;
      if (ref.heading && image) photos[ref.heading.trim()] = image;
    }),
  );

  // Fades each [data-reveal] block up as it enters the viewport, staggered across its siblings.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => (c as HTMLElement).dataset.reveal);
          el.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], {
            duration: 500,
            delay: Math.max(0, sibs.indexOf(el)) * 80,
            easing: "cubic-bezier(0.2,0,0,1)",
            fill: "backwards",
          });
        });
      },
      { threshold: 0.15 },
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <PageContext.Provider value={{ title: "Company" }}>
      <Layout>
        <TrustpilotWidget />
        <div ref={rootRef} className={classes.page}>
          <HeroSection />
          <OutcomesSection />
          <LeadershipSection photos={photos} />
          <WhatWeDoSection />
          <TestimonialsSection />
          <LifeSection />
          <InvestorsSection />
          <ClosingCta />
        </div>
      </Layout>
    </PageContext.Provider>
  );
};

export default CompanyPage;

export const query = graphql`
  query CompanyLeadershipPhotos {
    contentfulPage(title: { eq: "Leadership" }) {
      sections {
        ... on ContentfulReferencedSection {
          references {
            ... on ContentfulResource {
              heading
              media {
                media {
                  gatsbyImageData(width: 248, height: 248, layout: CONSTRAINED, placeholder: BLURRED)
                }
              }
            }
          }
        }
      }
    }
  }
`;

const COMPANY_TITLE = "About PHIL | Simplifying Medication Access for All";
const COMPANY_DESC =
  "PHIL helps pharma brands of every size make it easier for patients to access, afford, and adhere to their prescribed treatment, always putting patients first.";
const COMPANY_PATH = "/company/";
const COMPANY_OG_IMAGE = getOgImage(null);
const COMPANY_SCHEMA = webPageSchema({
  path: COMPANY_PATH,
  name: COMPANY_TITLE,
  description: COMPANY_DESC,
  image: COMPANY_OG_IMAGE,
});

export const Head: HeadFC = () => (
  <>
    <SeoMeta title={COMPANY_TITLE} description={COMPANY_DESC} path={COMPANY_PATH} image={COMPANY_OG_IMAGE} />
    <JsonLd data={COMPANY_SCHEMA} />
  </>
);
