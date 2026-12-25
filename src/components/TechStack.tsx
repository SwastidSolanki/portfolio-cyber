import { useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Cloud, Pause, Play, ShieldCheck } from 'lucide-react';
import LogoLoop, { type LogoItem } from './react-bits/LogoLoop';
import styles from './TechStack.module.css';

const entries = [
  ['VirusTotal', 'virustotal.png', 'https://www.virustotal.com/'],
  ['Splunk', 'splunk.png', 'https://www.splunk.com/en_us/products/enterprise-security.html'],
  ['Cisco Talos', 'talos.png', 'https://www.talosintelligence.com/'],
  ['IBM X-Force Exchange', 'xforce.png', 'https://exchange.xforce.ibmcloud.com/'],
  ['AWS', 'aws.png', 'https://aws.amazon.com/'],
  ['ANY.RUN', 'anyrun.png', 'https://any.run/'],
  ['IPVoid', 'ipvoid.png', 'https://www.ipvoid.com/'],
  ['Microsoft Azure', 'azure.svg', 'https://azure.microsoft.com/'],
  ['URLVoid', 'urlvoid.png', 'https://www.urlvoid.com/'],
  ['Zscaler', 'zscaler.png', 'https://sitereview.zscaler.com/'],
  ['AbuseIPDB', 'abuseipdb.png', 'https://www.abuseipdb.com/'],
  ['urlscan.io', 'urlscan.png', 'https://urlscan.io/'],
  ['Google Cloud', 'gcp.svg', 'https://cloud.google.com/'],
  ['GreyNoise', 'greynoise.png', 'https://www.greynoise.io/'],
  ['Shodan', 'shodan.svg', 'https://www.shodan.io/'],
  ['AlienVault OTX', 'otx.png', 'https://otx.alienvault.com/'],
  ['Cloudflare', 'cloudflare.svg', 'https://www.cloudflare.com/'],
  ['React', 'react.svg', 'https://react.dev/'],
  ['Redux', 'redux.svg', 'https://redux.js.org/'],
  ['JavaScript', 'javascript.svg', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'],
  ['TypeScript', 'typescript.svg', 'https://www.typescriptlang.org/'],
  ['HTML5', 'html5.svg', 'https://developer.mozilla.org/en-US/docs/Web/HTML'],
  ['CSS3', 'css3.svg', 'https://developer.mozilla.org/en-US/docs/Web/CSS'],
  ['Tailwind CSS', 'tailwindcss.svg', 'https://tailwindcss.com/'],
  ['Bootstrap', 'bootstrap.svg', 'https://getbootstrap.com/'],
  ['Three.js', 'threejs.svg', 'https://threejs.org/'],
  ['Framer Motion', 'framermotion.png', 'https://motion.dev/'],
  ['Node.js', 'nodejs.svg', 'https://nodejs.org/'],
  ['Express.js', 'express.svg', 'https://expressjs.com/'],
  ['Next.js', 'nextjs.svg', 'https://nextjs.org/'],
  ['MongoDB', 'mongodb.svg', 'https://www.mongodb.com/'],
  ['Supabase', 'supabase.svg', 'https://supabase.com/'],
  ['Firebase', 'firebase.svg', 'https://firebase.google.com/'],
  ['Cloudinary', 'cloudinary.svg', 'https://cloudinary.com/'],
  ['Git', 'git.svg', 'https://git-scm.com/'],
  ['GitHub', 'github.svg', 'https://github.com/'],
  ['VS Code', 'vscode.svg', 'https://code.visualstudio.com/'],
  ['Postman', 'postman.svg', 'https://www.postman.com/'],
  ['Bash', 'bash.svg', 'https://www.gnu.org/software/bash/'],
  ['Linux', 'linux.svg', 'https://www.kernel.org/'],
  ['Figma', 'figma.svg', 'https://www.figma.com/'],
  ['Framer', 'framer.svg', 'https://www.framer.com/'],
  ['Notion', 'notion.svg', 'https://www.notion.com/'],
  ['Chart.js', 'chartjs.svg', 'https://www.chartjs.org/'],
  ['Premiere Pro', 'premierepro.svg', 'https://www.adobe.com/products/premiere.html'],
  ['Photoshop', 'photoshop.svg', 'https://www.adobe.com/products/photoshop.html'],
  ['Illustrator', 'illustrator.svg', 'https://www.adobe.com/products/illustrator.html'],
  ['GSAP', 'greensock.svg', 'https://gsap.com/'],
];

const logos: LogoItem[] = [
  ...entries.map(([name, file, href]) => ({
    title: name,
    src: import.meta.env.BASE_URL + 'brands/' + file,
    href,
  })),
  { title: 'Cybersecurity', node: <ShieldCheck size={32} /> },
  { title: 'Cloud', node: <Cloud size={32} /> },
];
const forward = logos.filter((_, index) => index % 2 === 0);
const reverse = logos.filter((_, index) => index % 2 === 1);

function renderLogo(item: LogoItem, _key: React.Key, duplicate: boolean) {
  const inner = (
    <>
      {'src' in item
        ? <img src={item.src} alt="" width="44" height="44" decoding="async" draggable={false} />
        : <span className={styles.symbol} aria-hidden="true">{item.node}</span>}
      <span className={styles.tooltip} aria-hidden="true">{item.title}</span>
    </>
  );

  return item.href ? (
    <a
      href={item.href}
      className={styles.tool}
      aria-label={item.title}
      tabIndex={duplicate ? -1 : undefined}
      target="_blank"
      rel="noopener noreferrer"
    >
      {inner}
    </a>
  ) : (
    <span className={styles.tool} role="img" aria-label={item.title} tabIndex={duplicate ? -1 : 0}>
      {inner}
    </span>
  );
}

export default function TechStack() {
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const showGrid = Boolean(reducedMotion) || paused;

  return (
    <section id="tech" ref={section} className={styles.section} aria-labelledby="tech-heading">
      <div className={styles.header}>
        <h2 id="tech-heading" className="section-title">Cyber &amp; Cloud Tools</h2>
        {!reducedMotion && (
          <button
            type="button"
            className={styles.toggle}
            aria-label={paused ? 'Resume logo scrolling' : 'Pause logo scrolling'}
            onClick={() => setPaused((previous) => !previous)}
          >
            {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
          </button>
        )}
      </div>
      {showGrid ? (
        <ul className={styles.grid}>
          {logos.map((item, i) => <li key={item.title}>{renderLogo(item, i, false)}</li>)}
        </ul>
      ) : (
        <div className={styles.tracks}>
          <LogoLoop logos={forward} speed={visible ? 58 : 0} logoHeight={44} gap={16}
            pauseOnHover fadeOut fadeOutColor="#150f17" className={styles.loop} renderItem={renderLogo}
            ariaLabel="Tool logos" />
          <LogoLoop logos={reverse} speed={visible ? 48 : 0} direction="right" logoHeight={44} gap={16}
            pauseOnHover fadeOut fadeOutColor="#150f17" className={styles.loop} renderItem={renderLogo}
            ariaLabel="More tool logos" />
        </div>
      )}
    </section>
  );
}
