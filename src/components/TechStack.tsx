import { ArrowUpRight, Cloud, Fingerprint, ShieldCheck } from 'lucide-react';
import AnimatedContent from './react-bits/AnimatedContent';
import styles from './TechStack.module.css';

const groups = [
  {
    name: 'Threat intelligence & OSINT',
    Icon: Fingerprint,
    links: [
      ['VirusTotal', 'https://www.virustotal.com/'],
      ['Cisco Talos', 'https://www.talosintelligence.com/'],
      ['IBM X-Force Exchange', 'https://exchange.xforce.ibmcloud.com/'],
      ['IPVoid', 'https://www.ipvoid.com/'],
      ['URLVoid', 'https://www.urlvoid.com/'],
      ['AbuseIPDB', 'https://www.abuseipdb.com/'],
      ['urlscan.io', 'https://urlscan.io/'],
      ['GreyNoise', 'https://www.greynoise.io/'],
      ['Shodan', 'https://www.shodan.io/'],
      ['AlienVault OTX', 'https://otx.alienvault.com/'],
    ],
  },
  {
    name: 'SOC & analysis',
    Icon: ShieldCheck,
    links: [
      ['Splunk', 'https://www.splunk.com/en_us/products/enterprise-security.html'],
      ['ANY.RUN', 'https://any.run/'],
      ['Zscaler', 'https://sitereview.zscaler.com/'],
    ],
  },
  {
    name: 'Cloud',
    Icon: Cloud,
    links: [
      ['AWS', 'https://aws.amazon.com/'],
      ['Microsoft Azure', 'https://azure.microsoft.com/'],
      ['Google Cloud', 'https://cloud.google.com/'],
      ['Cloudflare', 'https://www.cloudflare.com/'],
    ],
  },
];

export default function TechStack() {
  return (
    <section id="tech" className={styles.section} aria-labelledby="tech-heading">
      <h2 id="tech-heading" className="section-title">Cyber &amp; Cloud Tools</h2>
      <div className={styles.directory}>
        {groups.map(({ name, Icon, links }) => (
          <AnimatedContent key={name} className={styles.group} distance={22} initialOpacity={0.6}>
            <h3><Icon size={20} aria-hidden="true" /> {name}</h3>
            <ul>
              {links.map(([tool, url]) => (
                <li key={tool}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    <span>{tool}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
