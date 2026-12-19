import { useEffect } from "react";

const projects = [
  {
    number: "01",
    name: "Emirates Boats",
    category: "Digital product · Live",
    summary:
      "A production website for a Dubai marine manufacturer—turning a live boat catalogue and deep service expertise into a considered customer experience.",
    details: [
      "React 19 · TypeScript · Directus CMS",
      "Live fleet, boat pages & service journeys",
      "Enquiries, spam protection & deployment",
    ],
    kind: "marine",
    links: [
      { href: "https://emirateboats.com", label: "Visit the live site" },
      { href: "https://github.com/rehanratnaweera/emiratesboats_website", label: "Explore the code" },
    ],
  },
  {
    number: "02",
    name: "Production infrastructure",
    category: "Platform engineering · In production",
    summary:
      "The infrastructure behind a real manufacturer's digital services and internal operations—not a one-command demo. Independent stacks, explicit network boundaries, and layered ingress.",
    details: [
      "Docker Compose · 11 service stacks",
      "Nginx Proxy Manager · scoped Anubis protection",
      "Wazuh monitoring · LAN & data services",
    ],
    kind: "infrastructure",
    note: "Operational details intentionally sanitized",
  },
  {
    number: "03",
    name: "AURA Voice",
    category: "Applied AI · Local inference",
    summary:
      "A real-time voice experience connecting browser audio to a local AI conversation loop—from live speech recognition, through language generation, back to a synthesized voice.",
    details: [
      "LiveKit WebRTC · Python worker",
      "Local Whisper STT · KoboldCpp LLM",
      "Chatterbox TTS · GPU-aware Docker stack",
    ],
    kind: "voice",
    note: "A customizable local AI system",
  },
];

const focusAreas = [
  {
    number: "01",
    title: "Products people can use",
    description:
      "Building the full journey: thoughtful interfaces, reliable data, and the details that make a product feel complete.",
    tag: "PRODUCT ENGINEERING",
  },
  {
    number: "02",
    title: "Infrastructure that holds up",
    description:
      "Designing boundaries between public services, private data, and the systems that keep production running.",
    tag: "SYSTEMS & OPERATIONS",
  },
  {
    number: "03",
    title: "AI beyond the API call",
    description:
      "Connecting models, media, and real-time systems into something that works end to end.",
    tag: "APPLIED AI",
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 16 16"
      fill="none"
    >
      {diagonal ? (
        <path d="M4 12 12 4M5 4h7v7" />
      ) : (
        <path d="M3 8h10m-4-4 4 4-4 4" />
      )}
    </svg>
  );
}

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function StatusIndicator() {
  return (
    <span className="availability">
      <span className="availability-dot" aria-hidden="true" />
      DUBAI · INDEPENDENT BUILDER
    </span>
  );
}

function Terminal() {
  return (
    <div className="terminal" role="img" aria-label="A diagram of the projects' technical layers">
      <div className="terminal-bar">
        <span className="terminal-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>rehan@workbench</span>
        <span className="terminal-path">~/systems</span>
      </div>
      <div className="terminal-body">
        <div className="terminal-command">
          <span className="terminal-prompt">$</span> map --projects
        </div>
        <div className="terminal-tree" aria-hidden="true">
          <div className="tree-line">
            <span className="tree-branch">├──</span>
            <span className="tree-key">product</span>
            <span className="tree-value">react · cms · live</span>
          </div>
          <div className="tree-line">
            <span className="tree-branch">├──</span>
            <span className="tree-key">platform</span>
            <span className="tree-value">containers · networks</span>
          </div>
          <div className="tree-line">
            <span className="tree-branch">└──</span>
            <span className="tree-key">voice-ai</span>
            <span className="tree-value">webrtc · local models</span>
          </div>
        </div>
        <div className="terminal-footer">
          <span>three different problems.</span>
          <span className="terminal-cursor" aria-hidden="true" />
        </div>
      </div>
      <div className="terminal-glow" aria-hidden="true" />
    </div>
  );
}

function MarineVisual() {
  return (
    <div className="visual visual-marine" aria-hidden="true">
      <div className="marine-topline">
        <span>EMIRATES BOATS</span>
        <span>FLEET / 2026</span>
      </div>
      <div className="marine-copy">
        <span>BUILT FOR</span>
        <strong>OPEN<br />WATER.</strong>
      </div>
      <svg className="boat-illustration" viewBox="0 0 520 170" fill="none">
        <path
          d="M46 111h424l-42 33c-12 9-27 14-42 14H134c-27 0-51-13-66-34l-22-13Z"
          fill="url(#hull)"
        />
        <path d="M155 108V77h173l42 31H155Z" fill="#152b3c" />
        <path d="m190 81 20-30h87l23 30H190Z" fill="#1d3b52" />
        <path d="m216 55 8-20h54l15 20h-77Z" fill="#28536d" />
        <path d="M74 116h359" stroke="#b6e4ff" strokeOpacity=".6" />
        <path d="M195 86h118M220 59h54" stroke="#82b8d8" strokeOpacity=".65" />
        <path d="M88 165c28-7 49-7 75 0m47 0c28-7 49-7 75 0m47 0c28-7 49-7 75 0"
          stroke="#91b5c8" strokeOpacity=".38"
        />
        <defs>
          <linearGradient id="hull" x1="258" x2="258" y1="111" y2="158" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5a9ac0" />
            <stop offset="1" stopColor="#193b50" />
          </linearGradient>
        </defs>
      </svg>
      <div className="marine-caption">
        <span>DIRECTUS → REACT</span>
        <span>BUILT TO EXPLORE <b>↗</b></span>
      </div>
      <div className="marine-grid" />
    </div>
  );
}

function InfrastructureVisual() {
  return (
    <div className="visual visual-infra" role="img" aria-label="Ingress routes to protected application services and private data services">
      <div className="infra-heading">
        <span>PRODUCTION / SERVICE MAP</span>
        <span className="infra-lock">BOUNDARIES EXPLICIT</span>
      </div>
      <div className="infra-map">
        <div className="infra-column infra-entry">
          <span className="infra-label">INGRESS</span>
          <div className="infra-node infra-proxy">
            <span className="node-icon">↗</span>
            <span>Nginx Proxy Manager</span>
          </div>
          <div className="infra-node infra-guard">
            <span className="node-icon">◈</span>
            <span>Anubis · scoped protection</span>
          </div>
        </div>
        <div className="infra-routes" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="infra-column infra-services">
          <span className="infra-label">APPLICATIONS</span>
          <div className="infra-node infra-app">Directus · PostgreSQL</div>
          <div className="infra-node infra-app">Invoice Ninja · MySQL</div>
          <div className="infra-node infra-app">Shlink · MariaDB</div>
        </div>
        <div className="infra-column infra-ops">
          <span className="infra-label">OPERATIONS</span>
          <div className="infra-node infra-monitor">
            <span className="node-icon">⌁</span>Wazuh monitoring
          </div>
          <div className="infra-node infra-monitor">DNS · LAN · DDNS</div>
        </div>
      </div>
      <div className="infra-foot">
        <span><i /> PRIVATE DATA NETWORKS</span>
        <span>INDEPENDENT COMPOSE STACKS</span>
      </div>
    </div>
  );
}

function VoiceVisual() {
  return (
    <div className="visual visual-voice" role="img" aria-label="Speech audio flows from the browser through speech recognition, a local language model, and voice synthesis">
      <div className="voice-header">
        <span>REAL-TIME CONVERSATION LOOP</span>
        <span className="voice-signal"><i /> LOCAL INFERENCE</span>
      </div>
      <div className="waveform" aria-hidden="true">
        {Array.from({ length: 42 }, (_, index) => (
          <i key={index} style={{ "--i": index, "--height": `${6 + ((index * 13 + 19) % 29)}px` }} />
        ))}
      </div>
      <div className="voice-flow">
        <div className="voice-node">
          <span className="voice-node-icon">◉</span>
          <strong>Browser</strong>
          <small>LIVEKIT / WEBRTC</small>
        </div>
        <span className="voice-arrow" aria-hidden="true">→</span>
        <div className="voice-node">
          <span className="voice-node-icon">≋</span>
          <strong>Speech</strong>
          <small>WHISPER / STT</small>
        </div>
        <span className="voice-arrow" aria-hidden="true">→</span>
        <div className="voice-node voice-node-core">
          <span className="voice-node-icon">✳</span>
          <strong>Local LLM</strong>
          <small>KOBOLDCPP</small>
        </div>
        <span className="voice-arrow" aria-hidden="true">→</span>
        <div className="voice-node">
          <span className="voice-node-icon">◖</span>
          <strong>Voice</strong>
          <small>CHATTERBOX / TTS</small>
        </div>
      </div>
      <div className="voice-foot">
        <span>AUDIO IN</span>
        <span>PYTHON WORKER / PIPELINE</span>
        <span>AUDIO OUT</span>
      </div>
    </div>
  );
}

function ProjectVisual({ kind }) {
  if (kind === "marine") return <MarineVisual />;
  if (kind === "infrastructure") return <InfrastructureVisual />;
  return <VoiceVisual />;
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card project-${project.kind}`} data-reveal>
      <div className="project-visual-wrap">
        <ProjectVisual kind={project.kind} />
        <span className="project-index">{project.number} / 03</span>
      </div>
      <div className="project-content">
        <div className="project-meta">{project.category}</div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-details">
          {project.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        {project.links ? (
          <div className="project-links">
            {project.links.map((link) => (
              <a className="project-link" key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}<ArrowIcon diagonal />
              </a>
            ))}
          </div>
        ) : (
          <p className="project-note">{project.note}</p>
        )}
      </div>
    </article>
  );
}

function App() {
  useReveal();

  return (
    <>
      <div className="site-grid" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Rehan Ratnaweera, home">
          <span className="brand-mark">R<span>.</span></span>
          <span className="brand-name">REHAN R.<small>SYSTEMS ENGINEER</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#impact">Impact</a>
          <a href="#approach">What I do</a>
          <a className="nav-contact" href="#contact">Let's talk <ArrowIcon diagonal /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="hero-kicker"><StatusIndicator /><span className="kicker-divider" /> MARINE / SYSTEMS / SOFTWARE</div>
            <h1>I engineer systems<br />that <span>work in the<br className="mobile-break" /> real world.</span></h1>
            <p className="hero-intro">
              From digital switching aboard working boats to Linux infrastructure
              and software, I build across the layers real operations depend on.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">Explore selected work <ArrowIcon /></a>
              <a className="button-text" href="mailto:rehanratnaweera@gmail.com">Get in touch</a>
            </div>
            <div className="hero-proof">
              <span><b>10+</b> boats engineered</span>
              <span><b>70+</b> endpoints monitored</span>
              <span><b>~AED 1M</b> supplier savings</span>
            </div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="visual-coordinate coordinate-top">PRODUCT&nbsp; ↔ &nbsp;SYSTEMS</div>
            <Terminal />
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <span className="visual-caption">FROM THE INTERFACE TO THE INFRASTRUCTURE.</span>
          </div>
          <a className="scroll-cue" href="#work"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading" data-reveal>
            <div>
              <div className="section-kicker">SELECTED WORK <span>— THREE SYSTEMS / ONE BUILDER</span></div>
              <h2>Different problems.<br /><span>Same attention to detail.</span></h2>
            </div>
            <p>Three projects across product, platform, and AI.<br />Built for real constraints—not just the demo.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
        </section>

        <section className="impact-section section-wrap" id="impact">
          <div className="impact-heading" data-reveal>
            <div className="section-kicker">PROVEN IN THE FIELD <span>— PRACTICAL ENGINEERING</span></div>
            <h2>Built for real systems.<br /><span>Measured in real outcomes.</span></h2>
          </div>
          <div className="impact-grid">
            <article className="impact-item" data-reveal>
              <span className="impact-value">10<span>+</span></span>
              <h3>Boats engineered</h3>
              <p>Delivered marine digital-switching systems, including EB63 builds with 150+ circuits.</p>
            </article>
            <article className="impact-item" data-reveal>
              <span className="impact-value">70<span>+</span></span>
              <h3>Endpoints monitored</h3>
              <p>Rolled out Wazuh XDR/SIEM and file-integrity monitoring across business endpoints.</p>
            </article>
            <article className="impact-item" data-reveal>
              <span className="impact-value">~1M</span>
              <h3>AED supplier savings</h3>
              <p>Estimated savings over the past year through practical in-house engineering.</p>
            </article>
          </div>
        </section>

        <section className="approach-section section-wrap" id="approach">
          <div className="approach-intro" data-reveal>
            <div className="section-kicker">THE THROUGH-LINE <span>— HOW I BUILD</span></div>
            <h2>Curiosity across<br />the <span>whole stack.</span></h2>
            <p>
              My work spans marine automation, Linux systems, security, and
              software. I like understanding how the pieces fit together—from
              the first screen someone sees to the services quietly making it
              work. That's where the most interesting engineering happens.
            </p>
          </div>
          <div className="focus-list">
            {focusAreas.map((area) => (
              <article className="focus-item" key={area.number} data-reveal>
                <span className="focus-number">{area.number}</span>
                <div>
                  <span className="focus-tag">{area.tag}</span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>
                <span className="focus-cross" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-orbit" aria-hidden="true"><span>RR</span></div>
          <div className="contact-content" data-reveal>
            <div className="section-kicker">HAVE SOMETHING INTERESTING?</div>
            <h2>Let's build<br /><span>something real.</span></h2>
            <p>For thoughtful teams and ambitious problems. My inbox is open.</p>
            <a className="button-primary" href="mailto:rehanratnaweera@gmail.com">
              rehanratnaweera@gmail.com <ArrowIcon diagonal />
            </a>
          </div>
          <div className="contact-links">
            <a href="https://github.com/rehanratnaweera" target="_blank" rel="noopener noreferrer">GITHUB <ArrowIcon diagonal /></a>
            <a href="https://www.linkedin.com/in/rehanratnaweera/" target="_blank" rel="noopener noreferrer">LINKEDIN <ArrowIcon diagonal /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">REHAN RATNAWEERA<span>®</span></a>
        <span>BUILT WITH CURIOSITY <span className="footer-star">✳</span></span>
        <span>© {new Date().getFullYear()} · BUILT TO CONNECT</span>
      </footer>
    </>
  );
}

export default App;
