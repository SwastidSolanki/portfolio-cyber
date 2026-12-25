import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import Aurora from './react-bits/Aurora';
import BlurText from './react-bits/BlurText';
import chromeBust from '../assets/chrome-bust.webp';
import styles from './Hero.module.css';

const ChromeBust = React.lazy(() => import('./ChromeBust'));
const auroraColors = ['#182000', '#a4ce19', '#d2ff3d', '#496008'];

class SceneBoundary extends React.Component<React.PropsWithChildren, { unavailable: boolean }> {
  state = { unavailable: false };

  static getDerivedStateFromError() {
    return { unavailable: true };
  }

  render() {
    return this.state.unavailable ? null : this.props.children;
  }
}

const Hero: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const clicks = useRef<number[]>([]);
  const [effectsPaused, setEffectsPaused] = useState(false);

  useEffect(() => {
    const pause = () => setEffectsPaused(true);
    const resume = () => setEffectsPaused(false);
    window.addEventListener('haltThreeJS', pause);
    window.addEventListener('resumeThreeJS', resume);
    return () => {
      window.removeEventListener('haltThreeJS', pause);
      window.removeEventListener('resumeThreeJS', resume);
    };
  }, []);

  const onSignalClick = () => {
    const now = performance.now();
    clicks.current = [...clicks.current.filter((time) => now - time < 8000), now];
    if (clicks.current.length >= 10) {
      clicks.current = [];
      window.dispatchEvent(new CustomEvent('triggerSecretSystem'));
    }
  };

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.atmosphere} aria-hidden="true">
        {!reducedMotion && (
          <Aurora
            className={styles.aurora}
            direction="bottom"
            colorStops={auroraColors}
            height={0.37}
            amplitude={0.62}
            blend={0.65}
            speed={0.46}
            glow={0.56}
            opacity={0.66}
            dpr={0.8}
            paused={effectsPaused}
          />
        )}
      </div>

      <div className={styles.content}>
        <p className={styles.name}>Swastid Solanki</p>
        <h1 id="hero-title" className={styles.title} aria-label="Cyber & Cloud.">
          {reducedMotion ? (
            <><span>Cyber &amp;</span> <em>Cloud.</em></>
          ) : (
            <>
              <BlurText text="Cyber &" delay={75} stepDuration={0.25} direction="bottom" />
              <em><BlurText text="Cloud." stepDuration={0.33} direction="bottom" /></em>
            </>
          )}
        </h1>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reducedMotion ? { duration: 0 } : { delay: 0.36, duration: 0.52 }}
        >
          <p className={styles.subtitle}>
            SOC Analyst at TCS. I monitor and triage security alerts, develop detection use cases, and bring a data engineering background to cybersecurity and cloud.
          </p>
          <div className={styles.actions}>
            <a href="#experience" className={styles.primaryAction}>
              View experience <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a href="#ecosystem" className={styles.secondaryAction}>Explore projects</a>
          </div>
        </motion.div>
      </div>

      <div className={styles.signal} aria-hidden="true" onClick={onSignalClick}>
        <img src={chromeBust} alt="" width="1000" height="1385" />
        {!reducedMotion && !effectsPaused && (
          <SceneBoundary>
            <React.Suspense fallback={null}>
              <ChromeBust className={styles.veil} />
            </React.Suspense>
          </SceneBoundary>
        )}
      </div>
    </section>
  );
};

export default Hero;
