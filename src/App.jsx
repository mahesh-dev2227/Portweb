import './App.css'
import { useEffect } from "react";
import greet from './utils';   // ✅ correct import

function App() {

  useEffect(() => {
    greet();   
  }, []);

  return (
    <>
   <div class="cursor" id="cursor"></div>
  <div class="cursor-ring" id="cursor-ring"></div>

  {/* <!-- NAV --> */}
  <nav>
    <a class="nav-logo" href="#">DEV<span>.</span>MAHESH</a>
    <ul class="nav-links">
      <li><a href="#about">About</a></li>
      <li><a href="#projects">Work</a></li>
      <li><a href="#process">Process</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>

  {/* <!-- HERO --> */}
  <section class="hero">
    <div class="hero-grid-lines"></div>
    <p class="hero-tag">✦ Available for freelance — 2026</p>
    <h1 class="hero-title">
      <div>I BUILD</div>
      <div class="line2">DIGITAL</div>
      <div class="line3">PRODUCTS.</div>
    </h1>
    <p class="hero-sub">
      Freelance web & app developer crafting high-performance, pixel-perfect digital experiences. From concept to deployment — I make it work beautifully.
    </p>
    <div class="hero-actions">
      <a href="#projects" class="btn-primary">View My Work</a>
      <a href="#contact" class="btn-outline">Let's Talk</a>
    </div>
    <div class="hero-scroll">
      <span class="scroll-line"></span>
      Scroll to explore
    </div>
  </section>

  {/* <!-- MARQUEE --> */}
  <div class="marquee-wrap">
    <div class="marquee-inner">
      <span class="marquee-item">React <span>✦</span></span>
      <span class="marquee-item">Next.js <span>✦</span></span>
      <span class="marquee-item">Node.js <span>✦</span></span>
      <span class="marquee-item">TypeScript <span>✦</span></span>
      <span class="marquee-item">Mobile Apps <span>✦</span></span>
      <span class="marquee-item">REST APIs <span>✦</span></span>
      <span class="marquee-item">UI / UX <span>✦</span></span>
      <span class="marquee-item">Tailwind CSS <span>✦</span></span>
      <span class="marquee-item">React <span>✦</span></span>
      <span class="marquee-item">Next.js <span>✦</span></span>
      <span class="marquee-item">Node.js <span>✦</span></span>
      <span class="marquee-item">TypeScript <span>✦</span></span>
      <span class="marquee-item">Mobile Apps <span>✦</span></span>
      <span class="marquee-item">REST APIs <span>✦</span></span>
      <span class="marquee-item">UI / UX <span>✦</span></span>
      <span class="marquee-item">Tailwind CSS <span>✦</span></span>
    </div>
  </div>

  {/* <!-- ABOUT --> */}
  <section class="about" id="about">
    <div>
      <p class="section-label">// 001 — About</p>
      <h2 class="about-title">Code is my craft,<br/><em>results</em> are my product.</h2>
      <p class="about-text">I'm a freelance developer with a passion for building clean, fast, and scalable web and mobile applications. I work closely with clients to turn their ideas into real products that users love.</p>
      <p class="about-text">Whether you need a landing page, a SaaS platform, or a full mobile app — I've got you covered from design handoff to live deployment.</p>
    </div>
    <div class="skills-grid">
      <div class="skill-card">
        <h4>Frontend</h4>
        <p>React, Next.js, Vue, Tailwind — fast, accessible, beautiful interfaces.</p>
      </div>
      <div class="skill-card">
        <h4>Backend</h4>
        <p>Node.js, Express, REST APIs, databases — solid architecture under the hood.</p>
      </div>
      <div class="skill-card">
        <h4>Mobile</h4>
        <p>React Native & Flutter — cross-platform apps for iOS and Android.</p>
      </div>
      <div class="skill-card">
        <h4>Deploy</h4>
        <p>Vercel, AWS, Docker — seamless CI/CD pipelines from day one.</p>
      </div>
    </div>
  </section>

  {/* <!-- PROJECTS --> */}
  <section class="projects" id="projects">
    <div class="projects-header">
      <div>
        <p class="section-label">// 002 — Selected Work</p>
        <h2 class="projects-title">Things I've Built</h2>
      </div>
    </div>
    <div class="projects-grid">
      <div class="project-card">
        <div class="project-inner">
          <p class="project-num">01</p>
          <h3 class="project-name">TaskFlow SaaS</h3>
          <p class="project-desc">A full-stack project management app with real-time updates, team collaboration, and Kanban boards. Built from scratch to production.</p>
          <div class="project-tags">
            <span class="project-tag">React</span>
            <span class="project-tag">Node.js</span>
            <span class="project-tag">Socket.io</span>
          </div>
        </div>
      </div>
      <div class="project-card">
        <div class="project-inner">
          <p class="project-num">02</p>
          <h3 class="project-name">ShopNative App</h3>
          <p class="project-desc">E-commerce mobile app with a custom cart system, Stripe payments, and push notifications. Launched on both iOS and Android.</p>
          <div class="project-tags">
            <span class="project-tag">React Native</span>
            <span class="project-tag">Stripe</span>
            <span class="project-tag">Firebase</span>
          </div>
        </div>
      </div>
      <div class="project-card">
        <div class="project-inner">
          <p class="project-num">03</p>
          <h3 class="project-name">PortalAI Dashboard</h3>
          <p class="project-desc">Analytics dashboard for a data company. Complex charts, role-based access, and a blazing-fast data pipeline on the backend.</p>
          <div class="project-tags">
            <span class="project-tag">Next.js</span>
            <span class="project-tag">PostgreSQL</span>
            <span class="project-tag">Recharts</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* <!-- PROCESS --> */}
  <section class="process" id="process">
    <p class="section-label">// 003 — How I Work</p>
    <h2 class="process-title">My Process</h2>
    <div class="process-steps">
      <div class="step">
        <div class="step-num">01</div>
        <h4>Discover</h4>
        <p>We talk through your goals, users, and scope. I ask a lot of questions — the right ones matter.</p>
      </div>
      <div class="step">
        <div class="step-num">02</div>
        <h4>Design</h4>
        <p>Wireframes, prototypes, and design decisions before a single line of code is written.</p>
      </div>
      <div class="step">
        <div class="step-num">03</div>
        <h4>Build</h4>
        <p>Clean, documented, scalable code. Regular check-ins and demos so there are no surprises.</p>
      </div>
      <div class="step">
        <div class="step-num">04</div>
        <h4>Launch</h4>
        <p>Testing, deployment, and handoff. I stick around after launch to make sure everything runs smooth.</p>
      </div>
    </div>
  </section>

  {/* <!-- CONTACT --> */}
  <section class="contact" id="contact">
    <div class="contact-bg"></div>
    <p class="contact-label">// 004 — Get In Touch</p>
    <h2 class="contact-title">
      <div>GOT A</div>
      <div class="stroke">PROJECT?</div>
    </h2>
    <p class="contact-sub">I'm currently available for new freelance projects. Let's build something great together.</p>
    <a class="contact-email" href="mailto:hello@yourname.dev">mahesh.dev@gmail.com</a>
  </section>

  {/* <!-- FOOTER --> */}
  <footer>
    <p class="footer-copy">© 2025 — Your Name. All rights reserved.</p>
    <div class="footer-links">
      <a href="#">GitHub</a>
      <a href="#">LinkedIn</a>
      <a href="#">Twitter</a>
      <a href="#">Resume</a>
    </div>
  </footer>

    </>
  )
}

export default App;