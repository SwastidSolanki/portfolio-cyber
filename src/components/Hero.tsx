import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './Hero.module.css';

const ThreeBackground = React.lazy(() => import('./ThreeBackground'));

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
  const comp = useRef(null);
  const reducedMotion = useReducedMotion();
  const [showBlob, setShowBlob] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => setShowBlob(window.innerWidth > 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".title-word", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.2
      })
        .from(".hero-sub", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.6")
        .from(".scroll-indicator", {
          opacity: 0,
          y: -10,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.4");

    }, comp);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section className={styles.hero} ref={comp}>
      <div className={styles.network} aria-hidden="true" />
      <div className={styles.content}>
        <h1 className={styles.title}>
          <div className={styles.line}>
            <span className="title-word">Swastid</span>
            <span className="title-word">Solanki</span>
          </div>
          <div className={styles.line}>
            <span className="title-word">Cyber &</span>
            <span className={`title-word text-gradient ${styles.italic}`}>Cloud.</span>
          </div>
        </h1>

        <p className={`hero-sub ${styles.subtitle}`}>
          SOC Analyst focused on cybersecurity and cloud, with hands-on work in alert monitoring, triage, and detection use cases.
        </p>
      </div>

      {showBlob && !reducedMotion && (
        <SceneBoundary>
          <React.Suspense fallback={null}>
            <ThreeBackground />
          </React.Suspense>
        </SceneBoundary>
      )}

      <div className={`scroll-indicator ${styles.scroll}`}>
        <span>Scroll</span>
        <div className={styles.scrollLine}>
          <motion.div
            className={styles.scrollDot}
            animate={reducedMotion ? { y: 22 } : { y: [0, 50, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
