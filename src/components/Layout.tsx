import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import Navbar from './Navbar';
import Cursor from './Cursor';

gsap.registerPlugin(ScrollTrigger);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 190, damping: 34 });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: !reducedMotion,
    });

    lenis.on('scroll', (e: any) => {
      ScrollTrigger.update();
      if (e.scroll > 500) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    });

    const updateScroll = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateScroll);

    gsap.ticker.lagSmoothing(0);

    const observer = new MutationObserver(() => {
      if (document.documentElement.classList.contains('secret-active')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => {
      lenis.destroy();
      observer.disconnect();
      gsap.ticker.remove(updateScroll);
    };
  }, [reducedMotion]);

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth'
    });
  };

  return (
    <>
      {!reducedMotion && <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: progress }} />}
      <Cursor />
      <Navbar />
      <main>{children}</main>
      <button 
        className={`scrollTopBtn ${showTopBtn ? 'visible' : ''}`}
        onClick={goToTop}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </>
  );
};

export default Layout;
