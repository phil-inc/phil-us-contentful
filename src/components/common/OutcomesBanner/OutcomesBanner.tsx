import React, { useEffect, useRef, useState } from "react";
import { VisuallyHidden } from "@mantine/core";
import { TRUSTPILOT_SCORE, TRUSTPILOT_SCORE_LABEL } from "constants/trustpilot";
import * as classes from "./outcomesBanner.module.css";

const TRUSTPILOT_SCRIPT = "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
const COUNT_DURATION_MS = 1800;

const MULTIPLIER_STATS: { value: number; decimals?: number; label: string; sublabel: string }[] = [
  { value: 2, label: "Patient Starts", sublabel: "vs. Traditional Channels" },
  { value: 3.5, decimals: 1, label: "Refill Adherence", sublabel: "vs. Traditional Channels" },
  { value: 3, label: "Gross-to-Net Performance", sublabel: "vs. Traditional Channels" },
];

/**
 * The PHIL outcomes banner: three "x+" multipliers and the Trustpilot patient
 * satisfaction score on a white card over a green band. The figures count up
 * once when the banner scrolls into view, or show at once for reduced motion.
 * Shared by /solution/hub/ and /approach/.
 */
const OutcomesBanner: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const tpRef = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setT(1);
      return;
    }
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / COUNT_DURATION_MS);
        setT(1 - Math.pow(1 - p, 3));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!document.querySelector(`script[src="${TRUSTPILOT_SCRIPT}"]`)) {
      const script = document.createElement("script");
      script.src = TRUSTPILOT_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }
    // The page may load the Trustpilot script too, so wait for it whoever adds it.
    let timer: ReturnType<typeof setTimeout>;
    const load = (attempt = 0) => {
      const el = tpRef.current;
      if (!el || el.dataset.initialized) return;
      if (window.Trustpilot) {
        window.Trustpilot.loadFromElement(el, true);
        el.dataset.initialized = "true";
      } else if (attempt < 50) {
        timer = setTimeout(() => load(attempt + 1), 100);
      }
    };
    load();
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={rootRef} className={classes.section} aria-label="Outcomes">
      <div className={classes.band} />
      <div className={classes.card}>
        <div className={classes.grid}>
          {MULTIPLIER_STATS.map((stat) => (
            <div key={stat.label} className={classes.item}>
              <div className={classes.num}>
                <VisuallyHidden>{stat.value}x+</VisuallyHidden>
                <span className={classes.digits} aria-hidden="true" data-llms-skip="true">
                  {(stat.value * t).toFixed(stat.decimals ?? 0)}
                </span>
                <span aria-hidden="true" data-llms-skip="true">x</span>
                <span className={classes.plus} aria-hidden="true" data-llms-skip="true">+</span>
              </div>
              <div className={classes.label}>{stat.label}</div>
              <div className={classes.sublabel}>{stat.sublabel}</div>
            </div>
          ))}
          <div className={classes.item}>
            <div className={`${classes.num} ${classes.numScore}`}>
              <VisuallyHidden>{TRUSTPILOT_SCORE_LABEL}</VisuallyHidden>
              <span className={classes.digits} aria-hidden="true" data-llms-skip="true">
                {(TRUSTPILOT_SCORE * t).toFixed(1)}
              </span>
              <span aria-hidden="true" data-llms-skip="true">/5.0</span>
            </div>
            <div className={classes.label}>Patient Satisfaction Score</div>
            <div
              ref={tpRef}
              className={`trustpilot-widget ${classes.trustpilot}`}
              data-locale="en-US"
              data-template-id="5419b732fbfb950b10de65e5"
              data-businessunit-id="60e5837e95cb800001e58b14"
              data-style-height="24px"
              data-style-width="100%"
              data-theme="light"
            >
              <a href="https://www.trustpilot.com/review/phil.us" target="_blank" rel="noopener noreferrer">
                Trustpilot
              </a>
            </div>
            <div className={classes.tagline}>#1-Rated Pharmacy &amp; Medicine Platform in the U.S.</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OutcomesBanner;
