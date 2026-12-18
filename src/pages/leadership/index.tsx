import React, { useCallback, useEffect, useRef, useState } from "react";
import type { HeadFC } from "gatsby";
import { SeoMeta } from "components/common/Seo/SeoMeta";
import { JsonLd } from "components/common/Seo/JsonLd";
import { getOgImage } from "utils/getOgImage";
import { webPageSchema } from "utils/seo/schema";

import { Layout } from "layouts/Layout/Layout";
import PageContext from "contexts/PageContext";

import { LEADERS, LEADERSHIP_STATS } from "./_data";
import type { Leader } from "./_data";
import * as classes from "./leadership.module.css";

import chanderLogos from "./assets/chander-logos.png";
import dhananjayLogos from "./assets/dhananjay-logos.png";
import joshLogos from "./assets/josh-logos.png";
import justinLogos from "./assets/justin-logos.png";
import mariaLogos from "./assets/maria-logos.png";
import peggyLogos from "./assets/peggy-logos.png";
import peterLogos from "./assets/peter-logos.png";
import puranLogos from "./assets/puran-logos.png";
import robertLogos from "./assets/robert-logos.png";
import ryanLogos from "./assets/ryan-logos.png";
import sahilLogos from "./assets/sahil-logos.png";
import seanLogos from "./assets/sean-logos.png";
import deepakShutterfly from "./assets/deepak-shutterfly.png";
import deepakEbay from "./assets/deepak-ebay.png";
import deepakOracle from "./assets/deepak-oracle.png";
import kaleoLogo from "./assets/kaleo-logo.png";
import allisonPhoto from "./assets/allison.png";
import chanderPhoto from "./assets/chander.png";
import deepakPhoto from "./assets/deepak.png";
import dhananjayPhoto from "./assets/dhananjay.png";
import joshPhoto from "./assets/josh.png";
import justinPhoto from "./assets/justin.png";
import lirysPhoto from "./assets/lirys.png";
import mariaPhoto from "./assets/maria.png";
import peggyPhoto from "./assets/peggy.png";
import peterPhoto from "./assets/peter.png";
import puranPhoto from "./assets/puran.png";
import robertPhoto from "./assets/robert.png";
import ryanPhoto from "./assets/ryan.png";
import sahilPhoto from "./assets/sahil.png";
import seanPhoto from "./assets/sean.png";

// Previous-experience logo strips. A leader without an entry shows no strip.
const LEADER_LOGOS: Record<string, string> = {
  chander: chanderLogos,
  dhananjay: dhananjayLogos,
  josh: joshLogos,
  justin: justinLogos,
  maria: mariaLogos,
  peggy: peggyLogos,
  peter: peterLogos,
  puran: puranLogos,
  robert: robertLogos,
  ryan: ryanLogos,
  sahil: sahilLogos,
  sean: seanLogos,
};

// Leaders whose logos are separate files, each with its card height in px (the modal shows 1.5x).
const LEADER_LOGO_FILES: Record<string, { name: string; src: string; height: number }[]> = {
  deepak: [
    { name: "Shutterfly", src: deepakShutterfly, height: 18 },
    { name: "eBay", src: deepakEbay, height: 22 },
    { name: "Oracle", src: deepakOracle, height: 13 },
  ],
  allison: [{ name: "Kaléo", src: kaleoLogo, height: 22 }],
  lirys: [{ name: "Kaléo", src: kaleoLogo, height: 22 }],
};

// Headshots. A leader without an entry shows a monogram in the photo slot.
const LEADER_PHOTOS: Record<string, string> = {
  allison: allisonPhoto,
  chander: chanderPhoto,
  deepak: deepakPhoto,
  dhananjay: dhananjayPhoto,
  josh: joshPhoto,
  justin: justinPhoto,
  lirys: lirysPhoto,
  maria: mariaPhoto,
  peggy: peggyPhoto,
  peter: peterPhoto,
  puran: puranPhoto,
  robert: robertPhoto,
  ryan: ryanPhoto,
  sahil: sahilPhoto,
  sean: seanPhoto,
};

const TRUSTPILOT_URL = "https://www.trustpilot.com/review/phil.us";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

// ─── Icons ────────────────────────────────────────────────────────────────────

const StarPath = () => (
  <path d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.7l7.1-.6z" />
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#00827E" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 6h17M13 1l5 5-5 5" />
  </svg>
);

const stopPropagation = (e: React.SyntheticEvent) => e.stopPropagation();

// ─── Leader photo ─────────────────────────────────────────────────────────────

const LeaderPhoto = ({ leader, className }: { leader: Leader; className: string }) => {
  const photo = LEADER_PHOTOS[leader.id];
  if (photo) return <img src={photo} alt={leader.name} className={className} />;
  return (
    <div className={`${className} ${classes.monogram}`} aria-hidden="true">
      {initials(leader.name)}
    </div>
  );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────

const STAT_DELAY_MS = 700;
const STAT_DURATION_MS = 1600;

const useCountUp = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / STAT_DURATION_MS);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const timeout = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, STAT_DELAY_MS);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, []);

  return progress;
};

const HeroSection = () => {
  const progress = useCountUp();

  return (
    <section className={classes.hero}>
      <div className={`xl-container ${classes.heroGrid}`}>
        <div className={classes.heroCopy}>
          <div className={classes.eyebrow}>
            <span className={classes.eyebrowRule} />
            <span>Our Leadership</span>
          </div>
          <h1 className={classes.h1}>
            Built by People Who Believe Medication Access{" "}
            <span className={classes.accent}>Should Be Simple</span>
          </h1>
          <p className={classes.heroLead}>
            PHIL began with a patient and a mission to simplify medication
            access for all. Our leaders bring deep experience across pharma,
            healthcare technology, and strategic operations. Together, we’re
            focused on one thing: helping more patients access, afford, and
            stay on their prescribed therapies.
          </p>
        </div>

        <div className={classes.statsPanel}>
          <div className={classes.statsLabel}>Outcomes Our Partners See</div>
          <div className={classes.statsGrid}>
            {LEADERSHIP_STATS.map((stat, i) => {
              const done = progress >= 1;
              const shown = done
                ? Number.isInteger(stat.value)
                  ? String(stat.value)
                  : stat.value.toFixed(1)
                : (stat.value * progress).toFixed(1);
              const isTrustpilot = i === LEADERSHIP_STATS.length - 1;
              return (
                <div key={stat.label} className={classes.stat}>
                  <div
                    className={classes.statRule}
                    style={{ animationDelay: `${500 + i * 120}ms` }}
                  />
                  <div className={classes.statValue}>
                    {shown}
                    {stat.suffix}
                  </div>
                  <div className={classes.statText}>{stat.label}</div>
                  {isTrustpilot && (
                    <a
                      href={TRUSTPILOT_URL}
                      target="_blank"
                      rel="noopener"
                      aria-label={`Rated ${stat.value} out of 5 on Trustpilot`}
                      className={classes.trustpilot}
                    >
                      <span className={classes.tpStars}>
                        {[0, 1, 2, 3, 4].map((s) => (
                          <span key={s} className={classes.tpStar}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
                              <StarPath />
                            </svg>
                          </span>
                        ))}
                      </span>
                      <span className={classes.tpBrand}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#00B67A" aria-hidden="true">
                          <StarPath />
                        </svg>
                        <span>Trustpilot</span>
                      </span>
                    </a>
                  )}
                  {isTrustpilot && (
                    <em className={classes.tpTagline}>
                      #1-Rated Pharmacy &amp; Medicine Platform in the U.S.
                    </em>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Team grid ────────────────────────────────────────────────────────────────

const MAX_BIO_FONT = 16;
const MIN_BIO_FONT = 10;

// Shrinks every hover bio to the largest font size at which all of them fit.
const fitBios = (els: HTMLElement[]) => {
  let min = MAX_BIO_FONT;
  els.forEach((el) => {
    let size = MAX_BIO_FONT;
    el.style.fontSize = `${size}px`;
    while (el.scrollHeight > el.clientHeight + 1 && size > MIN_BIO_FONT) {
      size -= 0.25;
      el.style.fontSize = `${size}px`;
    }
    min = Math.min(min, size);
  });
  els.forEach((el) => {
    el.style.fontSize = `${min}px`;
  });
};

const LeaderCard = ({
  leader,
  onOpen,
  bioRef,
}: {
  leader: Leader;
  onOpen: () => void;
  bioRef: (el: HTMLDivElement | null) => void;
}) => {
  const logos = LEADER_LOGOS[leader.id];
  const logoFiles = LEADER_LOGO_FILES[leader.id];
  return (
    <div
      role="button"
      tabIndex={0}
      className={classes.card}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <div className={classes.cardFront}>
        <div className={classes.cardPhotoWrap}>
          <LeaderPhoto leader={leader} className={classes.cardPhoto} />
        </div>
        <div className={classes.cardBody}>
          <div className={classes.cardHead}>
            <div className={classes.cardName}>{leader.name}</div>
            <div className={classes.cardTitle}>{leader.title}</div>
          </div>
          {logoFiles ? (
            <div className={`${classes.cardLogos} ${classes.logoFiles}`}>
              {logoFiles.map((l) => (
                <img key={l.name} src={l.src} alt={l.name} style={{ height: l.height }} />
              ))}
            </div>
          ) : (
            logos && (
              <img
                src={logos}
                alt="Previous experience"
                className={`${classes.cardLogos} ${classes.logoStrip}`}
              />
            )
          )}
          <div className={classes.cardFoot}>
            <a
              href={leader.linkedIn}
              target="_blank"
              rel="noopener"
              onClick={stopPropagation}
              aria-label="LinkedIn profile"
              className={classes.linkedIn}
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
      <div className={classes.cardBack}>
        <div className={classes.cardBackName}>{leader.name}</div>
        <div ref={bioRef} className={classes.cardBackBio}>
          {leader.bio}
        </div>
        <div className={classes.cardBackFoot}>
          <a
            href={leader.linkedIn}
            target="_blank"
            rel="noopener"
            onClick={stopPropagation}
            aria-label="LinkedIn profile"
            className={`${classes.linkedIn} ${classes.linkedInBold}`}
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </div>
  );
};

// ─── Bio modal ────────────────────────────────────────────────────────────────

const LeaderModal = ({
  index,
  onClose,
  onStep,
}: {
  index: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}) => {
  const n = LEADERS.length;
  const leader = LEADERS[index];
  const prev = LEADERS[(index - 1 + n) % n];
  const next = LEADERS[(index + 1) % n];
  const logos = LEADER_LOGOS[leader.id];
  const logoFiles = LEADER_LOGO_FILES[leader.id];

  return (
    <div className={classes.modalBackdrop} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={leader.name}
        className={classes.modal}
        onClick={stopPropagation}
      >
        <div className={classes.modalPhotoWrap}>
          <LeaderPhoto leader={leader} className={classes.modalPhoto} />
        </div>
        <div className={classes.modalBody}>
          <div className={classes.modalTop}>
            <div className={classes.modalCounter}>
              {index + 1} of {n}
            </div>
            <button type="button" aria-label="Close" className={classes.modalClose} onClick={onClose}>
              ×
            </button>
          </div>
          <div className={classes.modalHead}>
            <div className={classes.modalName}>{leader.name}</div>
            <div className={classes.modalTitle}>{leader.title}</div>
          </div>
          {logoFiles ? (
            <div className={`${classes.modalLogos} ${classes.logoFilesLg}`}>
              {logoFiles.map((l) => (
                <img key={l.name} src={l.src} alt={l.name} style={{ height: Math.round(l.height * 1.5) }} />
              ))}
            </div>
          ) : (
            logos && (
              <div className={classes.modalLogos}>
                <img src={logos} alt="Previous experience" />
              </div>
            )
          )}
          <p className={classes.modalBio}>{leader.bio}</p>
          <a
            href={leader.linkedIn}
            target="_blank"
            rel="noopener"
            className={`${classes.linkedIn} ${classes.linkedInBold}`}
          >
            <LinkedInIcon />
            View LinkedIn Profile
          </a>
          <div className={classes.modalNav}>
            <button type="button" className={classes.modalPrev} onClick={() => onStep(-1)}>
              <span className={classes.modalPrevIcon}>←</span>
              <span className={classes.modalNavText}>
                Previous<strong>{prev.name}</strong>
              </span>
            </button>
            <button type="button" className={classes.modalNext} onClick={() => onStep(1)}>
              <span className={classes.modalNavText}>
                Next<strong>{next.name}</strong>
              </span>
              <span className={classes.modalNextIcon}>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamSection = () => {
  const [open, setOpen] = useState(-1);
  const bioRefs = useRef<HTMLDivElement[]>([]);

  const isOpen = open >= 0;

  const step = useCallback((delta: number) => {
    const n = LEADERS.length;
    setOpen((current) => (current + delta + n) % n);
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const fit = () => fitBios(bioRefs.current.filter(Boolean));
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(fit, 120);
    };
    fit();
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, step]);

  return (
    <section className={classes.team}>
      <div className="xl-container">
        <div className={classes.teamHead}>
          <h2 className={classes.h2}>Meet the PHIL Leadership Team</h2>
        </div>
        <div className={classes.teamGrid}>
          {LEADERS.map((leader, i) => (
            <LeaderCard
              key={leader.id}
              leader={leader}
              onOpen={() => setOpen(i)}
              bioRef={(el) => {
                if (el) bioRefs.current[i] = el;
              }}
            />
          ))}
        </div>
      </div>
      {open >= 0 && (
        <LeaderModal index={open} onClose={() => setOpen(-1)} onStep={step} />
      )}
    </section>
  );
};

// ─── CTA ──────────────────────────────────────────────────────────────────────

const CtaSection = () => (
  <section className={classes.cta}>
    <div className={`xl-container ${classes.ctaInner}`}>
      <div className={classes.ctaCopy}>
        <h2 className={classes.ctaTitle}>Experience An Outcomes-Based Partnership</h2>
        <p className={classes.ctaText}>
          See how PHIL can help your brand improve patient starts, coverage, and
          adherence, with an expert team to scale your growth.
        </p>
      </div>
      <div className={classes.ctaActions}>
        <a href="/demo/" className={classes.ctaButton}>
          <span>Book Demo</span>
          <ArrowIcon />
        </a>
      </div>
    </div>
  </section>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

const LeadershipPage = () => (
  <PageContext.Provider value={{ title: "Leadership" }}>
    <Layout>
      <main className={classes.page}>
        <HeroSection />
        <TeamSection />
        <CtaSection />
      </main>
    </Layout>
  </PageContext.Provider>
);

export default LeadershipPage;

// ─── SEO ──────────────────────────────────────────────────────────────────────

const LEADERSHIP_TITLE = "Meet the PHIL Leadership Team | Medication Access Experts";
const LEADERSHIP_DESC =
  "PHIL began with a patient and a mission to simplify medication access. Meet the leaders across pharma, health tech, and operations who guide PHIL today.";
const LEADERSHIP_PATH = "/leadership/";
const LEADERSHIP_OG_IMAGE = getOgImage(null);
const LEADERSHIP_SCHEMA = webPageSchema({
  path: LEADERSHIP_PATH,
  name: LEADERSHIP_TITLE,
  description: LEADERSHIP_DESC,
  image: LEADERSHIP_OG_IMAGE,
});

export const Head: HeadFC = () => (
  <>
    <SeoMeta
      title={LEADERSHIP_TITLE}
      description={LEADERSHIP_DESC}
      path={LEADERSHIP_PATH}
      image={LEADERSHIP_OG_IMAGE}
    />
    <JsonLd data={LEADERSHIP_SCHEMA} />
  </>
);
