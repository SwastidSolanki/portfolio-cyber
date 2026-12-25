import { useReducedMotion } from 'framer-motion';
import AnimatedContent from './react-bits/AnimatedContent';
import CountUp from './react-bits/CountUp';
import DotGrid from './react-bits/DotGrid';
import styles from './About.module.css';

const stats = [
  { value: 2, label: 'Years of experience' },
  { value: 10, label: 'Projects launched' },
];

export default function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div className={styles.layout}>
        <AnimatedContent className={styles.intro} distance={26} initialOpacity={0.55}>
          <h2 id="about-heading">Who I <em>am.</em></h2>
          <div className={styles.radar} aria-hidden="true">
            {!reducedMotion && (
              <DotGrid
                dotSize={2}
                gap={14}
                baseColor="#876179"
                activeColor="#b2d3a6"
                proximity={92}
                speedTrigger={260}
                shockRadius={90}
                shockStrength={2}
              />
            )}
            <div className={styles.radarFace}>
              <span className={styles.sweep} />
            </div>
          </div>
        </AnimatedContent>

        <div className={styles.details}>
          <AnimatedContent className={styles.bio} distance={32} initialOpacity={0.55} delay={0.08}>
            <p className={styles.lead}>Hi, I’m Swastid Solanki, a SOC Analyst at TCS.</p>
            <p>I monitor security alerts and develop detection use cases. My background spans data engineering and full-stack development.</p>
          </AnimatedContent>
          <dl className={styles.stats}>
            {stats.map(({ label, value }) => (
              <div key={label} className={styles.stat}>
                <dt>{label}</dt>
                <dd aria-label={value + ' or more'}>
                  <span aria-hidden="true">{reducedMotion ? value : <CountUp to={value} duration={1.1} />}+</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
