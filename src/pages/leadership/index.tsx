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

import shutterflyLogo from "./assets/logos/shutterfly.png";
import ebayLogo from "./assets/logos/ebay.png";
import oracleLogo from "./assets/logos/oracle.png";
import intuitLogo from "./assets/logos/intuit.png";
import yahooLogo from "./assets/logos/yahoo.png";
import amazonLogo from "./assets/logos/amazon.png";
import sapLogo from "./assets/logos/sap.png";
import kyruusHealthLogo from "./assets/logos/kyruus-health.png";
import actifioLogo from "./assets/logos/actifio.png";
import jpMorganLogo from "./assets/logos/jp-morgan.png";
import bcgLogo from "./assets/logos/bcg.png";
import kaleoLogo from "./assets/logos/kaleo.png";
import scienceExchangeLogo from "./assets/logos/science-exchange.png";
import caresyntaxLogo from "./assets/logos/caresyntax.png";
import rexamLogo from "./assets/logos/rexam.png";
import schlumbergerLogo from "./assets/logos/schlumberger.png";
import googleLogo from "./assets/logos/google.png";
import grubhubLogo from "./assets/logos/grubhub.png";
import m1FinanceLogo from "./assets/logos/m1-finance.png";
import targetLogo from "./assets/logos/target.png";
import managedByQLogo from "./assets/logos/managed-by-q.png";
import bankOfAmericaLogo from "./assets/logos/bank-of-america.png";
import merrillLynchLogo from "./assets/logos/merrill-lynch.png";
import vitallyLogo from "./assets/logos/vitally.png";
import juicedBikesLogo from "./assets/logos/juiced-bikes.png";
import perchLogo from "./assets/logos/perch.png";
import wayfairLogo from "./assets/logos/wayfair.png";
import incredibleHealthLogo from "./assets/logos/incredible-health.png";
import instacartLogo from "./assets/logos/instacart.png";
import bainAndCompanyLogo from "./assets/logos/bain-and-company.png";
import brgLogo from "./assets/logos/brg.png";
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

// Previous-experience logos, with each logo's card height in px from the design (the modal shows 1.5x).
type Logo = { name: string; src: string; height: number };
const LOGOS: Record<string, Logo> = {
  shutterfly: { name: "Shutterfly", src: shutterflyLogo, height: 18 },
  ebay: { name: "eBay", src: ebayLogo, height: 22 },
  oracle: { name: "Oracle", src: oracleLogo, height: 13 },
  intuit: { name: "Intuit", src: intuitLogo, height: 16 },
  yahoo: { name: "Yahoo!", src: yahooLogo, height: 18 },
  amazon: { name: "Amazon", src: amazonLogo, height: 18 },
  sap: { name: "SAP", src: sapLogo, height: 22 },
  "kyruus-health": { name: "Kyruus Health", src: kyruusHealthLogo, height: 18 },
  actifio: { name: "Actifio", src: actifioLogo, height: 19 },
  "jp-morgan": { name: "J.P. Morgan", src: jpMorganLogo, height: 16 },
  bcg: { name: "Boston Consulting Group", src: bcgLogo, height: 22 },
  kaleo: { name: "Kaléo", src: kaleoLogo, height: 22 },
  "science-exchange": {
    name: "Science Exchange",
    src: scienceExchangeLogo,
    height: 17,
  },
  caresyntax: { name: "Caresyntax", src: caresyntaxLogo, height: 16 },
  rexam: { name: "Rexam", src: rexamLogo, height: 16 },
  schlumberger: { name: "Schlumberger", src: schlumbergerLogo, height: 17 },
  google: { name: "Google", src: googleLogo, height: 20 },
  grubhub: { name: "Grubhub", src: grubhubLogo, height: 16 },
  "m1-finance": { name: "M1 Finance", src: m1FinanceLogo, height: 21 },
  target: { name: "Target", src: targetLogo, height: 16 },
  "managed-by-q": { name: "Managed by Q", src: managedByQLogo, height: 17 },
  "bank-of-america": {
    name: "Bank of America",
    src: bankOfAmericaLogo,
    height: 12,
  },
  "merrill-lynch": { name: "Merrill Lynch", src: merrillLynchLogo, height: 17 },
  vitally: { name: "Vitally", src: vitallyLogo, height: 18 },
  "juiced-bikes": { name: "Juiced Bikes", src: juicedBikesLogo, height: 17 },
  perch: { name: "Perch", src: perchLogo, height: 24 },
  wayfair: { name: "Wayfair", src: wayfairLogo, height: 17 },
  "incredible-health": {
    name: "Incredible Health",
    src: incredibleHealthLogo,
    height: 16,
  },
  instacart: { name: "Instacart", src: instacartLogo, height: 14 },
  "bain-and-company": {
    name: "Bain & Company",
    src: bainAndCompanyLogo,
    height: 19,
  },
  brg: { name: "Berkeley Research Group", src: brgLogo, height: 19 },
};

const LEADER_LOGO_SLUGS: Record<string, string[]> = {
  deepak: ["shutterfly", "ebay", "oracle"],
  puran: ["shutterfly", "intuit", "yahoo"],
  chander: ["amazon", "sap"],
  sean: ["kyruus-health", "actifio", "jp-morgan"],
  sahil: ["bcg"],
  allison: ["kaleo"],
  josh: ["bcg", "science-exchange", "caresyntax"],
  maria: ["google", "grubhub", "m1-finance"],
  robert: ["target", "managed-by-q"],
  peter: ["bain-and-company", "brg"],
  lirys: ["kaleo"],
  dhananjay: ["amazon", "rexam", "schlumberger"],
  peggy: ["bank-of-america", "merrill-lynch", "vitally"],
  ryan: ["juiced-bikes", "perch", "wayfair"],
  justin: ["incredible-health", "instacart"],
};

// Extra modal logo scale on small screens, from the design.
const MOBILE_MODAL_LOGO_SCALE: Record<string, number> = {
  chander: 1.1,
  sahil: 1.2,
  allison: 1.15,
  lirys: 1.15,
  justin: 1.1,
};

const leaderLogos = (id: string) =>
  (LEADER_LOGO_SLUGS[id] ?? []).map((slug) => LOGOS[slug]);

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
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="#00827E"
    aria-hidden="true"
  >
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    width="20"
    height="12"
    viewBox="0 0 20 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 6h17M13 1l5 5-5 5" />
  </svg>
);

const stopPropagation = (e: React.SyntheticEvent) => e.stopPropagation();

// ─── Leader photo ─────────────────────────────────────────────────────────────

const LeaderPhoto = ({
  leader,
  className,
}: {
  leader: Leader;
  className: string;
}) => {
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
            focused on one thing: helping more patients access, afford, and stay
            on their prescribed therapies.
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
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="#FFFFFF"
                              aria-hidden="true"
                            >
                              <StarPath />
                            </svg>
                          </span>
                        ))}
                      </span>
                      <span className={classes.tpBrand}>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#00B67A"
                          aria-hidden="true"
                        >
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
  const logos = leaderLogos(leader.id);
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
          {logos.length > 0 && (
            <div className={classes.cardLogos}>
              {logos.map((l) => (
                <img
                  key={l.name}
                  src={l.src}
                  alt={`${l.name} logo`}
                  style={{ "--logo-h": `${l.height}px` } as React.CSSProperties}
                />
              ))}
            </div>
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
  const logos = leaderLogos(leader.id);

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
            <button
              type="button"
              aria-label="Close"
              className={classes.modalClose}
              onClick={onClose}
            >
              ×
            </button>
          </div>
          <div className={classes.modalHead}>
            <div className={classes.modalName}>{leader.name}</div>
            <div className={classes.modalTitle}>{leader.title}</div>
          </div>
          {logos.length > 0 && (
            <div
              className={classes.modalLogos}
              style={
                {
                  "--logo-count": logos.length,
                  "--logo-scale": MOBILE_MODAL_LOGO_SCALE[leader.id] ?? 1,
                } as React.CSSProperties
              }
            >
              {logos.map((l) => (
                <img
                  key={l.name}
                  src={l.src}
                  alt={`${l.name} logo`}
                  style={
                    { "--logo-h": `${l.height * 1.5}px` } as React.CSSProperties
                  }
                />
              ))}
            </div>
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
            <button
              type="button"
              className={classes.modalPrev}
              onClick={() => onStep(-1)}
            >
              <span className={classes.modalPrevIcon}>←</span>
              <span className={classes.modalNavText}>
                Previous<strong>{prev.name}</strong>
              </span>
            </button>
            <button
              type="button"
              className={classes.modalNext}
              onClick={() => onStep(1)}
            >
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
        <h2 className={classes.ctaTitle}>
          Experience An Outcomes-Based Partnership
        </h2>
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

const LEADERSHIP_TITLE =
  "Meet the PHIL Leadership Team | Medication Access Experts";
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
