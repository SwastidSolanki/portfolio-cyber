import AnimatedContent from './react-bits/AnimatedContent';
import styles from './Experience.module.css';

const experiences = [
  {
    id: 1,
    role: "Freelancer",
    company: "Freelancing",
    duration: "Feb 2021 - Dec 2025",
    description: "As a Full-stack developer, I build complete, custom web applications, Shopify stores and more. Previously, I also worked as a freelance video editor for various clients.",
    tech: ["Video Editing", "Fullstack Development"]
  },
  {
    id: 2,
    role: "Data Engineer",
    company: "TCS (Tata Consultancy Services)",
    duration: "Jan 2026 - Oct 2026",
    description: "Supported enterprise applications, handled incidents, and built ETL pipelines with Python, SQL, and cloud services.",
    tech: ["Cloud", "SQL", "Python", "ETL Pipelines"]
  },
  {
    id: 3,
    role: "SOC Analyst",
    company: "TCS (Tata Consultancy Services)",
    duration: "Nov 2026 - Present",
    description: "Monitor and triage security alerts, review suspicious activity, and develop cybersecurity detection use cases.",
    tech: ["Security Operations", "Alert Monitoring", "Alert Triage", "Detection Use Cases"]
  }
];

function Experience() {
  return (
    <section id="experience" className={styles.experienceSection}>
      <h2 className={styles.heading}>
        My <span className="text-gradient">Experience</span>
      </h2>

      <div className={styles.timeline}>
        {experiences.map((exp) => (
          <AnimatedContent
            key={exp.id}
            className={styles.timelineItem}
            direction="horizontal"
            distance={27}
            initialOpacity={0.55}
            duration={0.7}
          >
            <div className={styles.timelineDot}></div>
            <div className={styles.content}>
              <div className={styles.header}>
                <h3 className={styles.role}>{exp.role}</h3>
                <span className={styles.duration}>{exp.duration}</span>
              </div>
              <h4 className={styles.company}>{exp.company}</h4>
              <p className={styles.description}>{exp.description}</p>
              <div className={styles.techStack}>
                {exp.tech.map((tech, index) => (
                  <span key={index} className={styles.techBadge}>{tech}</span>
                ))}
              </div>
            </div>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}

export default Experience;
