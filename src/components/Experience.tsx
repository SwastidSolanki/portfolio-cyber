import { Activity, BriefcaseBusiness, Code2, Database } from 'lucide-react';
import AnimatedContent from './react-bits/AnimatedContent';
import SpotlightCard from './react-bits/SpotlightCard';
import styles from './Experience.module.css';

const previousRoles = [
  {
    title: 'Data Engineer',
    company: 'Tata Consultancy Services',
    duration: 'Jan 2026 – Oct 2026',
    description: 'Supported enterprise applications, handled incidents, and built ETL pipelines with Python, SQL, and cloud services.',
    Icon: Database,
  },
  {
    title: 'Freelancer',
    company: 'Independent',
    duration: 'Feb 2021 – Dec 2025',
    description: 'Built custom full-stack web applications and Shopify stores, and edited video for freelance clients.',
    Icon: Code2,
  },
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className={styles.section}>
      <h2 id="experience-heading" className="section-title">Experience</h2>
      <AnimatedContent distance={28} initialOpacity={0.55}>
        <SpotlightCard className={styles.feature} spotlightColor="rgba(248, 185, 216, 0.23)">
          <div>
            <div className={styles.status}><span /> Current role</div>
            <h3>SOC Analyst</h3>
            <p className={styles.company}>Tata Consultancy Services</p>
            <p className={styles.date}>Nov 2026 – Present</p>
          </div>
          <div className={styles.responsibilities}>
            <Activity size={24} aria-hidden="true" />
            <p>Monitor and triage security alerts, review suspicious activity, and develop cybersecurity detection use cases.</p>
            <ul aria-label="Areas of work">
              <li>Alert monitoring</li>
              <li>Alert triage</li>
              <li>Detection use cases</li>
            </ul>
          </div>
        </SpotlightCard>
      </AnimatedContent>

      <div className={styles.previous}>
        <h3><BriefcaseBusiness size={17} aria-hidden="true" /> Previous roles</h3>
        <div className={styles.roles}>
          {previousRoles.map(({ title, company, duration, description, Icon }, index) => (
            <AnimatedContent className={styles.role} key={title} distance={22} delay={index * 0.08} initialOpacity={0.55}>
              <Icon size={19} className={styles.roleIcon} aria-hidden="true" />
              <div>
                <h4>{title}</h4>
                <p className={styles.company}>{company}</p>
              </div>
              <p className={styles.date}>{duration}</p>
              <p className={styles.description}>{description}</p>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
