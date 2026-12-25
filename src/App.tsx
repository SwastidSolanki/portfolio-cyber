import Layout from './components/Layout';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import About from './components/About';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import SecretSystem from './components/simulation/SecretSystem';

function App() {
  return (
    <>
    <div id="main-content">
      <Layout>
        <Hero />
        <div className="portfolio-content light-theme">
          <About />
          <Experience />
          <div id="ecosystem">
            <BentoGrid />
          </div>
          <TechStack />
        </div>
      </Layout>
      <footer className="portfolio-footer">
        <span>Speak thy spell, and the path shall reveal itself.</span>
        <a href="https://github.com/mrdoob/three.js/blob/r183/examples/models/gltf/LeePerrySmith/LeePerrySmith_License.txt" target="_blank" rel="noreferrer">
          3D scan by Lee Perry-Smith
        </a>
      </footer>
    </div>
    <SecretSystem />
      <div
        onClick={() => window.dispatchEvent(new CustomEvent('triggerSecretDirect'))}
        style={{
          position: 'fixed',
          bottom: '10px',
          left: '10px',
          width: '8px',
          height: '8px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '50%',
          cursor: 'pointer',
          zIndex: 100,
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
        title="Quick Access"
      />
    </>
  );
}

export default App;
