import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./App.css";
import { ProjectVisual } from "./ProjectVisuals";
import { SkillIcon, brandColor } from "./SkillIcons";
import { MiniVisual } from "./TileVisuals";
import { portfolio, services, projects, moreProjects, experience, education, achievements, certifications, caseStudies, skills } from "./data/portfolio";

const slugify = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const studyFor = name => caseStudies.find(study => study.project === name);
const featured = new Set(projects.map(p => p.name));
// Colour code for the "More builds" categories (also used by the banner tiles).
const KINDS = ["AI", "Mobile", "Web3", "Research", "Web & IoT"];
const kindClass = kind => `kind-${slugify(kind)}`;

function FadeIn({ children, className = "", delay = 0, x = 0, y = 30 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(node);
      }
    }, { threshold: 0, rootMargin: "50px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`fade-in ${visible ? "fade-in-visible" : ""} ${className}`} style={{ "--delay": `${delay}s`, "--from-x": `${x}px`, "--from-y": `${y}px` }}>{children}</div>;
}

// Runs `update` at most once per animation frame on scroll/resize. `update` writes styles directly.
function useScrollFrame(update) {
  useLayoutEffect(() => { // layout effect: unsubscribes in the same commit that removes the page, so a pending scroll can't reach a detached ref
    let frame = 0;
    const schedule = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); }); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sizes each visible `.fit-line` child so the line spans the container's full width exactly.
function useFitText(onFit) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const box = ref.current;
    const fit = () => {
      const width = box.clientWidth;
      box.querySelectorAll(".fit-line").forEach(line => {
        if (getComputedStyle(line).display === "none") return;
        line.style.fontSize = "100px";
        const natural = line.getBoundingClientRect().width;
        if (natural) line.style.fontSize = `${(100 * width) / natural}px`;
      });
      onFit?.(box);
    };
    fit();
    document.fonts.ready.then(fit);
    document.fonts.addEventListener("loadingdone", fit); // re-measure once the display font arrives
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => { observer.disconnect(); document.fonts.removeEventListener("loadingdone", fit); };
  }, []);
  return ref;
}

function ResumeButton() {
  return <a className="resume-button" href={portfolio.resume} target="_blank" rel="noreferrer" aria-label="Open résumé (PDF)">Resume <span aria-hidden="true">↗</span></a>;
}

function ContactButton({ href = `mailto:${portfolio.email}` }) {
  return <a className="contact-button" href={href}><span>Contact Me</span><span aria-hidden="true">↗</span></a>;
}

// Click-to-copy, for visitors without a mail app set up (mailto links do nothing for them).
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = () => (navigator.clipboard?.writeText(portfolio.email) ?? Promise.reject())
    .then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })
    .catch(() => { window.location.href = `mailto:${portfolio.email}`; });
  return <button type="button" className={`copy-email${copied ? " is-copied" : ""}`} onClick={copy}>{portfolio.email}<span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span></button>;
}

const Availability = ({ className }) => <p className={className}><span className="status-dot" aria-hidden="true" />{portfolio.availability}</p>;

// Drawn width of the avatar (see .hero-portrait): full width on phones and portrait tablets (capped by height), ~84% of the screen height elsewhere.
const PORTRAIT_SIZES = "(max-width: 900px) and (orientation: portrait) min(100vw, 57vh), 84vh";

function Hero() {
  const heroRef = useRef(null);
  // Tell the CSS where the name's capitals end (ignoring the entrance and scroll transforms), so the avatar can be sized to tuck only the top third of its hair behind them.
  const titleRef = useFitText(title => {
    const lines = [...title.querySelectorAll(".fit-line")].filter(line => line.offsetHeight);
    const last = lines[lines.length - 1];
    const baseline = title.closest(".hero-heading-wrap").offsetTop + last.offsetTop + last.offsetHeight - 0.096 * parseFloat(last.style.fontSize);
    heroRef.current.style.setProperty("--title-bottom", `${baseline.toFixed(1)}px`);
  });
  // Scroll-driven exit: --p goes 0 → 1 over the first screen; CSS grows/fades the name and sinks the avatar.
  useScrollFrame(() => {
    const hero = heroRef.current;
    if (prefersReducedMotion() || window.scrollY > hero.offsetHeight * 1.2) return;
    hero.style.setProperty("--p", Math.min(1, window.scrollY / hero.offsetHeight).toFixed(3));
  });
  return <section className="hero-section" ref={heroRef}>
    <nav className="navbar" aria-label="Main"><a href="#about">About</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a className="nav-wide" href="#achievements">Achievements</a><a className="nav-wide" href="#credentials">Credentials</a><a href="#contact">Contact</a></nav>
    <div className="hero-heading-wrap">
      <FadeIn y={40} delay={0.15}><h1 className="hero-heading" ref={titleRef}>
        <span className="fit-line fit-one">Hi, I&apos;m Harishram</span>
        <span className="fit-line fit-two">Hi, I&apos;m</span><span className="fit-line fit-two">Harishram</span>
      </h1></FadeIn>
    </div>
    <div className="hero-portrait"><FadeIn className="portrait-inner" delay={0.6} y={30}>
      {portfolio.portrait
        ? <img className="portrait-photo" srcSet={portfolio.portraitSrcset} sizes={PORTRAIT_SIZES} src={portfolio.portrait} alt={portfolio.name} fetchpriority="high" /> /* srcSet before src, or the browser fetches the full-size file first */
        : <><div className="portrait-orbit orbit-a" /><div className="portrait-orbit orbit-b" /><div className="portrait-glass"><span>AI</span></div></>}
    </FadeIn></div>
    <div className="hero-bottom">
      <FadeIn delay={0.35} y={20}><div className="hero-credit">
        <Availability className="hero-status" />
        <p className="hero-name">{portfolio.name}</p>
        <p className="hero-subtitle">AI / ML developer<br />building intelligent<br />software products</p>
        <p className="hero-place">Chennai, India</p>
      </div></FadeIn>
      <FadeIn delay={0.5} y={20}><div className="cta-row hero-cta"><ContactButton /><ResumeButton /></div></FadeIn>
    </div>
  </section>;
}

// Opening title card: shown once per visit when landing on the home page itself (not a section or case-study link); any click, key or scroll skips it.
let introPending = (() => {
  try {
    if (prefersReducedMotion() || window.location.hash || sessionStorage.getItem("introSeen")) return false;
    sessionStorage.setItem("introSeen", "1");
  } catch { /* storage blocked: still show it once for this page load */ }
  return true;
})();

function IntroCard() {
  const [phase, setPhase] = useState(() => (introPending ? "in" : "done"));
  useEffect(() => {
    if (phase !== "in") return;
    const leave = () => { introPending = false; setPhase("out"); };
    const timer = setTimeout(leave, 1700);
    const events = ["pointerdown", "keydown", "wheel", "touchmove"];
    events.forEach(type => window.addEventListener(type, leave, { passive: true }));
    return () => { clearTimeout(timer); events.forEach(type => window.removeEventListener(type, leave)); };
  }, [phase]);
  useEffect(() => {
    if (phase !== "out") return;
    const timer = setTimeout(() => setPhase("done"), 900);
    return () => clearTimeout(timer);
  }, [phase]);
  if (phase === "done") return null;
  let i = 0;
  return <div className={`intro intro--${phase}`} aria-hidden="true">
    <p className="intro-kicker">Portfolio — {new Date().getFullYear()}</p>
    <h2 className="intro-name">{portfolio.name.split(" ").map(word => <span className="intro-word" key={word}>{[...word].map(ch => <span key={i} style={{ "--i": i++ }}>{ch}</span>)}</span>)}</h2>
    <p className="intro-role">AI/ML &amp; Full-Stack Developer</p>
    <i className="intro-bar" />
  </div>;
}

// Banner tiles: one bespoke miniature UI per project with a frosted caption. Featured tiles reuse their card mock-up.
const LIGHT_TILES = new Set(["insightrag", "invoice-data-extractor", "roadmap-ai", "cadence", "dhrw", "employee-management-system"]);

function ProjectTile({ project }) {
  const slug = slugify(project.name);
  const isFeatured = featured.has(project.name);
  const link = isFeatured ? { href: `#project-${slug}` } : { href: project.url, target: "_blank", rel: "noreferrer" };
  return <a className={`tile ${isFeatured ? `tile--featured theme-${slug}` : `tl-${slug}`}${LIGHT_TILES.has(slug) ? " tile--light" : ""}`} tabIndex={-1} {...link}>
    {isFeatured ? <div className="tile-art"><ProjectVisual slug={slug} /></div> : <MiniVisual slug={slug} />}
    <div className="tile-cap">
      <span className="tile-kind">{isFeatured ? project.category : `${project.kind} · ${project.stack[0]}`}</span>
      <strong>{project.name}</strong>
      <p>{isFeatured ? project.tagline : project.description}</p>
    </div>
  </a>;
}

// Auto-drift: rows glide in opposite directions, ease to a stop on hover/touch, get a brief boost from scrolling,
// and loop seamlessly (each row holds three copies; the offset wraps by exactly one copy's width).
function MarqueeSection() {
  const sectionRef = useRef(null);
  const rowRefs = useRef([]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current, rows = rowRefs.current;
    const BASE = 38; // px per second
    let copy = [0, 0], x = [0, 0], speed = 1, target = 1, boost = 0, lastY = window.scrollY, last = performance.now(), visible = true, frame;
    const measure = () => {
      copy = rows.map(row => row.children[row.children.length / 3].offsetLeft - row.children[0].offsetLeft);
      if (!x[1]) x[1] = -copy[1];
    };
    const tick = t => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      speed += (target - speed) * Math.min(1, dt * 4); // ~0.3s ease to pause / resume
      boost *= Math.pow(0.05, dt); // scroll boost fades out within about a second
      if (visible) {
        const dx = BASE * (speed + boost) * dt;
        x[0] -= dx; if (x[0] <= -copy[0]) x[0] += copy[0];
        x[1] += dx; if (x[1] >= 0) x[1] -= copy[1];
        rows.forEach((row, r) => { row.style.transform = `translate3d(${x[r]}px, 0, 0)`; });
      }
      frame = requestAnimationFrame(tick);
    };
    const onScroll = () => { boost = Math.min(boost + Math.abs(window.scrollY - lastY) * 0.02, 6); lastY = window.scrollY; };
    const pause = () => { target = 0; };
    const resume = () => { target = 1; };
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    measure();
    io.observe(section);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    section.addEventListener("pointerenter", pause);
    section.addEventListener("pointerleave", resume);
    section.addEventListener("pointercancel", resume);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame); io.disconnect();
      window.removeEventListener("resize", measure); window.removeEventListener("scroll", onScroll);
      section.removeEventListener("pointerenter", pause); section.removeEventListener("pointerleave", resume); section.removeEventListener("pointercancel", resume);
    };
  }, []);
  // categories taken in turn so neighbouring tiles differ; then one featured tile every four
  const byKind = KINDS.map(kind => moreProjects.filter(p => p.kind === kind));
  const mixed = byKind[0].flatMap((_, i) => byKind.map(group => group[i])).filter(Boolean);
  const tiles = projects.flatMap((p, i) => [p, ...mixed.slice(i * 3, i * 3 + 3)]).concat(mixed.slice(projects.length * 3));
  const rows = [tiles.slice(0, 12), tiles.slice(12)];
  return <section className="marquee-section" ref={sectionRef} aria-hidden="true">
    {rows.map((row, r) => <div key={r} ref={el => (rowRefs.current[r] = el)} className="marquee-row">
      {[...row, ...row, ...row].map((project, i) => <ProjectTile key={i} project={project} />)}
    </div>)}
  </section>;
}

// Frosted nav pill that appears after the hero; a liquid highlight slides to the section in view.
const NAV = [["about", "About"], ["projects", "Projects"], ["skills", "Skills"], ["experience", "Experience"], ["achievements", "Awards"], ["credentials", "Certs"], ["contact", "Contact"]];

function FloatingNav() {
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState("about");
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  useScrollFrame(() => setShown(window.scrollY > window.innerHeight * 0.85));
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useLayoutEffect(() => {
    const place = () => {
      const link = navRef.current.querySelector(`[href="#${active}"]`);
      if (link) indicatorRef.current.style.cssText = `--x:${link.offsetLeft}px;--w:${link.offsetWidth}px`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);
  return <nav ref={navRef} className={`float-nav${shown ? " is-shown" : ""}`} aria-label="Sections" {...(shown ? {} : { inert: "" })}>
    <span ref={indicatorRef} className="float-ind" aria-hidden="true" />
    {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} aria-current={active === id ? "true" : undefined}>{label}</a>)}
  </nav>;
}

// Letter-by-letter reveal: one CSS variable per frame; each letter's opacity is computed in CSS.
function AnimatedText({ text }) {
  const ref = useRef(null);
  useScrollFrame(() => {
    const rect = ref.current.getBoundingClientRect();
    const start = window.innerHeight * 0.8, end = window.innerHeight * 0.2;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / (rect.height + start - end)));
    ref.current.style.setProperty("--p", progress.toFixed(4));
  });
  return <p className="animated-text" ref={ref} style={{ "--n": text.length + 18 }}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">{[...text].map((char, i) => <span key={i} style={{ "--i": i }}>{char}</span>)}</span>
  </p>;
}

// Glossy decor, in order: top-left sparkle, bottom-left chat bubble, top-right cube, bottom-right cursor.
const decorIcons = [
  <svg viewBox="0 0 120 120" aria-hidden="true" key="spark"><path d="M60 6C65 40 80 55 114 60C80 65 65 80 60 114C55 80 40 65 6 60C40 55 55 40 60 6Z" fill="url(#gloss-blue)" stroke="url(#chrome)" strokeWidth="3" /><path d="M57 24C55 42 47 52 30 56" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round" /></svg>,
  <svg viewBox="0 0 120 120" aria-hidden="true" key="chat"><path d="M26 18h68a16 16 0 0 1 16 16v36a16 16 0 0 1-16 16H58l-24 20V86h-8a16 16 0 0 1-16-16V34a16 16 0 0 1 16-16z" fill="none" stroke="url(#chrome)" strokeWidth="11" strokeLinejoin="round" /><path d="M20 38c2-9 8-14 22-14" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" /><g fill="url(#chrome)"><circle cx="40" cy="52" r="7" /><circle cx="60" cy="52" r="7" /><circle cx="80" cy="52" r="7" /></g></svg>,
  <svg viewBox="0 0 120 120" aria-hidden="true" key="cube"><path d="M60 8l46 25v54l-46 25-46-25V33z" fill="url(#gloss-violet)" stroke="url(#chrome)" strokeWidth="4" strokeLinejoin="round" /><path d="M14 33l46 25 46-25M60 58v54" fill="none" stroke="url(#chrome)" strokeWidth="4" strokeLinejoin="round" /><path d="M26 38l30 16" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" /></svg>,
  <svg viewBox="0 0 120 120" aria-hidden="true" key="cursor"><path d="M20 12l82 40-36 12 24 38-16 9-24-38-26 28z" fill="url(#gloss-blue)" stroke="url(#chrome)" strokeWidth="7" strokeLinejoin="round" /><path d="M30 28l46 23" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" /></svg>,
];

function AboutSection() {
  return <section className="about-section" id="about">
    <svg className="svg-defs" aria-hidden="true"><defs>
      <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fd3ff" /><stop offset=".35" stopColor="#8a5cff" /><stop offset=".7" stopColor="#e24fd6" /><stop offset="1" stopColor="#ffd0f4" /></linearGradient>
      <radialGradient id="gloss-blue" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#e8f6ff" /><stop offset=".35" stopColor="#5cb8ff" /><stop offset=".8" stopColor="#1d3fd1" /><stop offset="1" stopColor="#120a4a" /></radialGradient>
      <radialGradient id="gloss-violet" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#f6e9ff" stopOpacity=".9" /><stop offset=".4" stopColor="#b48cff" stopOpacity=".75" /><stop offset="1" stopColor="#3a1680" stopOpacity=".85" /></radialGradient>
    </defs></svg>
    {decorIcons.map((icon, i) => <FadeIn key={i} className={`about-decor decor-${i}`} delay={[0.1, 0.25, 0.15, 0.3][i]} x={i < 2 ? -80 : 80} y={0}>{icon}</FadeIn>)}
    <FadeIn className="about-content">
      <h2 className="gradient-heading">About me</h2>
      <AnimatedText text={portfolio.about} />
      <div className="cta-row"><ContactButton /><ResumeButton /></div>
    </FadeIn>
  </section>;
}

function ServicesSection() {
  return <section className="services-section" id="services">
    <FadeIn><h2 className="section-title">Expertise</h2></FadeIn>
    <div className="services-list">
      {services.map((service, i) => <FadeIn key={service.title} delay={i * 0.08} className="service-item">
        <span className="service-number">{String(i + 1).padStart(2, "0")}</span>
        <div className="service-copy"><h3>{service.title}</h3><p>{service.description}</p></div>
      </FadeIn>)}
    </div>
  </section>;
}

// Animated pipeline: stages top to bottom, parallel steps side by side, a light pulse travelling between stages.
function FlowDiagram({ flow, large = false }) {
  return <div className={`flow${large ? " flow-large" : ""}`} role="img" aria-label={`Pipeline: ${flow.map(stage => stage.join(" and ")).join(", then ")}`}>
    {flow.map((stage, i) => <Fragment key={i}>
      {i > 0 && <span className="flow-link" style={{ "--d": `${(i - 1) * 0.5}s` }} />}
      <div className="flow-stage">{stage.map(node => <span className="flow-node" key={node}>{node}</span>)}</div>
    </Fragment>)}
  </div>;
}

const Metrics = ({ items, className }) => <ul className={className}>{items.map(([value, label]) => <li key={label}><b>{value}</b><span>{label}</span></li>)}</ul>;

function ProjectCard({ project, index, total }) {
  const ref = useRef(null);
  const cardRef = useRef(null);
  useScrollFrame(() => {
    const rect = ref.current.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.4 - rect.top) / (window.innerHeight * 0.9)));
    const target = 1 - (total - 1 - index) * 0.03;
    cardRef.current.style.setProperty("--s", (1 - (1 - target) * progress).toFixed(4));
    // Rest this card's animations while it can't be seen: still far below, or fully covered by the next card in the stack.
    const next = ref.current.nextElementSibling?.getBoundingClientRect();
    ref.current.classList.toggle("is-offscreen", rect.top > window.innerHeight * 1.25 || (!!next && next.top <= rect.top + 1));
  });
  const [inView, setInView] = useState(false);
  // Desktop only: tilt toward the cursor with a moving light sheen, settle back on leave.
  useEffect(() => {
    const card = cardRef.current;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion()) return;
    const move = e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    };
    const leave = () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    return () => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } }, { threshold: 0.25 });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);
  const study = studyFor(project.name);
  const slug = slugify(project.name);
  return <div className="project-card-wrap" id={`project-${slug}`} ref={ref} style={{ zIndex: index + 1 }}>
    <article className={`pcard theme-${slug}${inView ? " is-in" : ""}`} ref={cardRef}>
      <div className="pcard-info">
        <div className="pcard-top"><span className="pcard-num">{String(index + 1).padStart(2, "0")}</span><span className="pcard-cat">{project.category}</span></div>
        <h3 className="pcard-name">{project.name}</h3>
        <p className="pcard-tagline">{project.tagline}</p>
        <p className="pcard-desc">{project.description}</p>
        <Metrics items={project.metrics} className="pcard-metrics" />
        <ul className="pcard-stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="pcard-actions">
          {study && <a className="pbtn pbtn-solid" href={`#/work/${slug}`} aria-label={`Read the ${project.name} case study`}>Case study <span aria-hidden="true">→</span></a>}
          <a className="pbtn" href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <ProjectVisual slug={slug} />
    </article>
  </div>;
}

function ArchiveIndex() {
  const [kind, setKind] = useState("All");
  const shown = kind === "All" ? moreProjects : moreProjects.filter(p => p.kind === kind);
  return <div className="archive">
    <div className="archive-head">
      <h3>More builds <span>{moreProjects.length}</span></h3>
      <div className="archive-filters" role="group" aria-label="Filter projects">
        {["All", ...KINDS].map(k => <button key={k} type="button" className={k === "All" ? "" : kindClass(k)} aria-pressed={kind === k} onClick={() => setKind(k)}>
          {k}<sup>{k === "All" ? moreProjects.length : moreProjects.filter(p => p.kind === k).length}</sup>
        </button>)}
      </div>
    </div>
    <ul className="archive-list">{shown.map(p => <li key={p.name} className={kindClass(p.kind)}>
      <a href={p.url} target="_blank" rel="noreferrer">
        <span className="a-kind">{p.kind}</span>
        <strong>{p.name}</strong>
        <span className="a-desc">{p.description}</span>
        <span className="a-stack">{p.stack.join(" · ")}</span>
        <span className="a-arrow" aria-hidden="true">↗</span>
      </a>
    </li>)}</ul>
  </div>;
}

function ProjectsSection() {
  return <section className="projects-section" id="projects">
    <FadeIn className="section-heading"><h2 className="gradient-heading">Projects</h2></FadeIn>
    <div className="project-list">{projects.map((project, i) => <ProjectCard key={project.name} project={project} index={i} total={projects.length} />)}</div>
    <ArchiveIndex />
    <div className="more-projects"><span>MORE WORK / CODE / EXPERIMENTS</span><a href={portfolio.github} target="_blank" rel="noreferrer">Explore GitHub <span aria-hidden="true">↗</span></a></div>
  </section>;
}

function SkillsSection() {
  const total = new Set(skills.groups.flatMap(group => group.items)).size + skills.soft.length;
  return <section className="skills-section" id="skills">
    <FadeIn className="section-heading"><h2 className="gradient-heading">Skills</h2><p className="section-sub">{total} skills · core stack, toolbox and people skills</p></FadeIn>
    <p className="eyebrow skills-label">Core stack</p>
    <div className="skills-core"><i className="liquid liquid-core-a" aria-hidden="true" /><i className="liquid liquid-core-b" aria-hidden="true" />{skills.core.map((skill, i) => <FadeIn key={skill.name} delay={i * 0.04} className="core-cell">
      <div className="core-tile" style={{ "--brand": brandColor(skill.name) }}><SkillIcon name={skill.name} /><strong>{skill.name}</strong><span>{skill.usedIn}</span></div>
    </FadeIn>)}</div>
    <p className="eyebrow skills-label">Toolbox</p>
    <div className="skills-groups">{skills.groups.map((group, i) => <div className={`skill-group sg-${i}`} key={group.title}>
      <h3><SkillIcon name={`group:${group.title}`} className="sg-icon" />{group.title}<span>{String(group.items.length).padStart(2, "0")}</span></h3>
      <ul>{group.items.map(item => <li key={item} style={{ "--brand": brandColor(item) }}><SkillIcon name={item} />{item}</li>)}</ul>
    </div>)}</div>
    <div className="skills-soft">
      <div className="soft-intro"><p className="eyebrow">Beyond the code</p><h3>People skills</h3></div>
      <ul className="soft-grid">{skills.soft.map(skill => <li key={skill}><SkillIcon name={skill} /><span>{skill}</span></li>)}</ul>
      <div className="spoken"><span className="eyebrow">Languages</span>{skills.spoken.map(lang => <span key={lang.name}><b>{lang.name}</b>{lang.level}</span>)}</div>
    </div>
  </section>;
}

const monthIndex = date => { const [month, year] = date.split(" "); return +year * 12 + "JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(month) / 3; };
const monthsIn = period => { const [from, to] = period.split(" – ").map(monthIndex); return to - from + 1; };
// The rail shows the year large, then the period without repeating it ("Apr – May"), or in full when it spans years.
const railDates = period => { const years = period.match(/\d{4}/g); return [years[0], years.every(y => y === years[0]) ? period.replace(/ \d{4}/g, "") : period]; };
const projectLink = name => studyFor(name) ? { href: `#/work/${slugify(name)}` } : { href: [...projects, ...moreProjects].find(p => p.name === name).url, target: "_blank", rel: "noreferrer" };

// Career timeline: the spine fills with each stop's colour as you scroll, and each node lights up as the line reaches it.
function ExperienceSection() {
  const ref = useRef(null);
  useScrollFrame(() => {
    const list = ref.current;
    const mark = prefersReducedMotion() ? Infinity : window.innerHeight * 0.6;
    const rect = list.getBoundingClientRect();
    list.style.setProperty("--fill", Math.max(0, Math.min(1, (mark - rect.top) / rect.height)).toFixed(3));
    list.querySelectorAll(".xp-node").forEach(node => node.classList.toggle("is-reached", node.getBoundingClientRect().top < mark));
  });
  const stop = (key, accent, label, period, meta, entry) => {
    const [year, span] = railDates(period);
    return <li className="xp-item" key={key} style={{ "--k": accent }}>
      <span className="xp-node" aria-hidden="true" />
      <div className="xp-when"><span className="xp-label">{label}</span><b className="xp-year">{year}</b><span className="xp-span">{span}</span><span className="xp-meta">{meta}</span></div>
      <FadeIn className="xp-entry" y={24}>{entry}</FadeIn>
    </li>;
  };
  const spine = `linear-gradient(180deg, ${[...experience.map(job => job.accent), education.accent].join(", ")})`;
  return <section className="experience-section" id="experience">
    <FadeIn className="section-heading"><h2 className="gradient-heading">Experience</h2></FadeIn>
    <ol className="xp-timeline" ref={ref} style={{ "--spine": spine }}>
      {experience.map((job, i) => stop(job.company, job.accent, i === 0 ? "Latest internship" : "Internship", job.period, `${monthsIn(job.period)} months · ${job.location}`,
        <article>
          <h3 className="xp-role">{job.role}</h3>
          <p className="xp-org"><em>at</em> {job.company} <span>— {job.detail}</span></p>
          <ol className="xp-points">{job.points.map(point => <li key={point}>{point}</li>)}</ol>
          <p className="xp-tags">{job.tags.join(" · ")}</p>
          {job.related && <p className="xp-related"><em>Related work</em>{job.related.map(name => <a key={name} {...projectLink(name)}>{name}</a>)}</p>}
        </article>))}
      {stop("education", education.accent, "Education", education.period, education.location,
        <article>
          <h3 className="xp-role">{education.degree}</h3>
          <p className="xp-org"><em>at</em> {education.school}</p>
          <div className="edu-stats">
            <div className="edu-gauge" role="img" aria-label={`CGPA ${education.cgpa} out of 10`} style={{ "--v": education.cgpa * 10 }}>
              <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" /><circle className="edu-arc" cx="60" cy="60" r="56" pathLength="100" /></svg>
              <b aria-hidden="true">{education.cgpa}</b><span aria-hidden="true">CGPA of 10</span>
            </div>
            <div className="edu-years">
              <span className="edu-label">Year {education.year} of {education.years}</span>
              <ol aria-hidden="true">{Array.from({ length: education.years }, (_, i) => i + 1).map(y => <li key={y} className={y < education.year ? "is-done" : y === education.year ? "is-now" : ""}>Year {y}{y === education.year && <em>now</em>}</li>)}</ol>
              <p>{education.note}</p>
            </div>
          </div>
        </article>)}
    </ol>
  </section>;
}

// Editorial layout: the top award as a lead story, the rest as a numbered index (ii, iii, …) beside it.
function AchievementsSection() {
  const [top, ...rest] = achievements;
  return <section className="achievements-section" id="achievements">
    <FadeIn className="section-heading"><h2 className="gradient-heading">Achievements</h2></FadeIn>
    <div className="ach-layout">
      <FadeIn className="ach-feature">
        <p className="ach-kicker">{top.tag}</p>
        <strong>{top.result}</strong>
        <h3>{top.title}</h3>
        <p>{top.detail}</p>
      </FadeIn>
      <ol className="ach-list">{rest.map(item => <li key={item.title}>
        <span className="ach-result">{item.result}</span>
        <div><h3>{item.title}</h3><p><em>{item.tag}</em> — {item.detail}</p></div>
      </li>)}</ol>
    </div>
  </section>;
}

// Long issuer lists start collapsed so the section stays scannable on phones.
function CertGroup({ issuer, certs, preview = 6, tagged = false }) {
  const [open, setOpen] = useState(false);
  return <div className={`cert-group issuer-${slugify(issuer)}`}>
    <h3 aria-label={`${issuer}, ${certs.length} certificates`}>{issuer}<span>{String(certs.length).padStart(2, "0")}</span></h3>
    <ul>{(open ? certs : certs.slice(0, preview)).map(cert => <li key={cert.issuer + cert.name}>{tagged && <span className={`cert-issuer issuer-${slugify(cert.issuer)}`}>{cert.issuer}</span>}{cert.name}</li>)}</ul>
    {certs.length > preview && <button type="button" className="cert-more" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Show fewer" : `Show all ${certs.length}`}</button>}
  </div>;
}

function CredentialsSection() {
  const exams = certifications.filter(cert => cert.exam);
  const groups = Object.entries(Object.groupBy(certifications.filter(cert => !cert.exam), cert => cert.issuer)).sort((a, b) => b[1].length - a[1].length);
  const major = groups.filter(([, certs]) => certs.length >= 3);
  const minor = groups.filter(([, certs]) => certs.length < 3).flatMap(([, certs]) => certs); // one card instead of many near-empty ones
  return <section className="credentials-section" id="credentials">
    <FadeIn className="section-heading"><h2 className="gradient-heading">Credentials</h2><p className="section-sub">{certifications.length} certificates · {new Set(certifications.map(c => c.issuer)).size} issuers</p></FadeIn>
    <div className="cert-exams">{exams.map(cert => <FadeIn key={cert.name} className={`cert-exam issuer-${slugify(cert.issuer)}`}>
      <i className="liquid liquid-issuer" aria-hidden="true" />
      <span className="cert-seal" aria-hidden="true">{cert.issuer}</span>
      <div><span className="eyebrow">{`Certification exam${cert.code ? ` · ${cert.code}` : ""}`}</span><h3>{cert.name}</h3>{cert.verify && <a className="cert-verify" href={cert.verify} target="_blank" rel="noreferrer" aria-label={`Verify ${cert.name} on Credly`}>Verify on Credly <span aria-hidden="true">↗</span></a>}</div>
      {cert.score && <p className="cert-score" aria-label={`Scored ${cert.score} out of 1000`}><b>{cert.score}</b><span>/ 1000</span></p>}
    </FadeIn>)}</div>
    <div className="cert-groups">{major.map(([issuer, certs]) => <CertGroup key={issuer} issuer={issuer} certs={certs} />)}{minor.length > 0 && <CertGroup issuer="Other issuers" certs={minor} tagged />}</div>
  </section>;
}

const toTop = e => { e.preventDefault(); window.scrollTo(0, 0); };

function Footer() {
  const nameRef = useFitText();
  useScrollFrame(() => {
    const el = nameRef.current;
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight) return;
    const fill = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight * 0.6)));
    el.style.setProperty("--fill", `${(fill * 100).toFixed(1)}%`);
  });
  return <footer className="footer-section" id="contact">
    <i className="liquid liquid-footer" aria-hidden="true" />
    <div className="footer-top"><Availability className="eyebrow" /><h2>Let&apos;s build<br /><span>something useful.</span></h2><div className="cta-row"><ContactButton /><ResumeButton /><CopyEmail /></div></div>
    <div className="footer-bottom"><a className="footer-mark" href="#top" onClick={toTop}>HB<span>.</span></a><span>© {new Date().getFullYear()} {portfolio.name}</span><div><a href={portfolio.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a><a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a><a href={`mailto:${portfolio.email}`}>Email <span aria-hidden="true">↗</span></a></div><a href="#top" onClick={toTop}>BACK TO TOP <span aria-hidden="true">↑</span></a></div>
    <div className="footer-name" ref={nameRef} aria-hidden="true">
      <span className="fit-line fit-one">{portfolio.name}</span>
      {portfolio.name.split(" ").map(word => <span className="fit-line fit-two" key={word}>{word}</span>)}
    </div>
  </footer>;
}

function CaseStudy({ study }) {
  const index = projects.findIndex(p => p.name === study.project);
  const project = projects[index];
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  return <main className={`site-shell study theme-${slugify(project.name)}`} id="top">
    <nav className="study-nav" aria-label="Case study">
      <a href={`#project-${slugify(project.name)}`}><span aria-hidden="true">←</span> Back to projects</a>
      <a href={project.url} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
    <header className="study-hero">
      <i className="liquid liquid-study" aria-hidden="true" />
      <FadeIn y={20}><p className="eyebrow">Case study · {project.category}</p></FadeIn>
      <FadeIn y={40} delay={0.1}><h1 className="gradient-heading">{project.name}</h1></FadeIn>
      <FadeIn y={20} delay={0.2}><p className="study-tagline">{project.tagline}</p>
        <div className="study-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div></FadeIn>
      <FadeIn y={20} delay={0.3}><Metrics items={project.metrics} className="study-metrics" /></FadeIn>
    </header>
    <section className="study-section"><h2>The problem</h2><p className="study-lead">{study.problem}</p></section>
    <section className="study-section">
      <h2>How it works</h2>
      <FadeIn className="study-diagram"><FlowDiagram flow={study.flow} large /></FadeIn>
      <ol className="study-steps" role="list">{study.steps.map((step, i) => <li key={step.title} className="study-step">
        <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.text}</p></div>
      </li>)}</ol>
    </section>
    <section className="study-section">
      <h2>Design decisions</h2>
      <div className="study-decisions">{study.decisions.map((item, i) => <FadeIn key={item.title} delay={i * 0.06} className="study-decision"><h3>{item.title}</h3><p>{item.text}</p></FadeIn>)}</div>
    </section>
    <section className="study-section">
      <h2>Highlights</h2>
      <ul className="study-highlights">{study.highlights.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <div className="study-next">
      <a className="live-project-button is-primary" href={project.url} target="_blank" rel="noreferrer">View the code <span aria-hidden="true">↗</span></a>
      <a className="study-next-link" href={`#/work/${slugify(next.project)}`}><span>Next case study</span><strong>{next.project} <span aria-hidden="true">→</span></strong></a>
    </div>
    <Footer />
  </main>;
}

// Small mono labels decode from random characters into their text as they scroll in.
// Only single-text-node labels are touched, and the same text node is updated, so React's DOM stays intact.
function useDecodeLabels(page) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+";
    const originals = new Map();
    const timers = new Set();
    const run = el => {
      const node = el.firstChild, text = node.nodeValue, start = performance.now();
      originals.set(node, text);
      const id = setInterval(() => {
        const t = (performance.now() - start) / 750;
        if (t >= 1) { node.nodeValue = text; clearInterval(id); timers.delete(id); return; }
        node.nodeValue = [...text].map((ch, i) => (ch === " " || i / text.length < t ? ch : glyphs[(Math.random() * glyphs.length) | 0])).join("");
      }, 40);
      timers.add(id);
    };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { observer.unobserve(entry.target); run(entry.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".eyebrow, .section-sub, .pcard-cat").forEach(el => {
      if (el.childNodes.length === 1 && el.firstChild.nodeType === Node.TEXT_NODE && !el.closest(".marquee-section")) observer.observe(el);
    });
    return () => { observer.disconnect(); timers.forEach(clearInterval); originals.forEach((text, node) => { node.nodeValue = text; }); };
  }, [page]);
}

const CHAPTERS = [["about", "About"], ["services", "Expertise"], ["projects", "Projects"], ["skills", "Skills"], ["experience", "Experience"], ["achievements", "Achievements"], ["credentials", "Credentials"], ["contact", "Contact"]];

// Film-style chapter label + reading progress line.
function ChapterMarker() {
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(0);
  const barRef = useRef(null);
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    barRef.current.style.transform = `scaleX(${max > 0 ? (window.scrollY / max).toFixed(4) : 0})`;
    setShown(window.scrollY > window.innerHeight * 0.85);
  });
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActive(CHAPTERS.findIndex(([id]) => id === entry.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    CHAPTERS.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <>
    <div className="chapter-progress" aria-hidden="true"><i ref={barRef} /></div>
    <div className={`chapter${shown ? " is-shown" : ""}`} aria-hidden="true">
      <span key={active}><b>{String(active + 1).padStart(2, "0")}</b>{CHAPTERS[active][1]}</span>
      <em>/ {String(CHAPTERS.length).padStart(2, "0")}</em>
    </div>
  </>;
}

function Home() {
  return <main className="site-shell" id="top">
    <a className="skip-link" href="#about">Skip to content</a>
    <IntroCard />
    <FloatingNav />
    <ChapterMarker />
    <Hero />
    <MarqueeSection />
    <AboutSection />
    <ServicesSection />
    <ProjectsSection />
    <SkillsSection />
    <ExperienceSection />
    <AchievementsSection />
    <CredentialsSection />
    <Footer />
  </main>;
}

// Pause CSS animations in sections well outside the viewport; they resume exactly where they were before scrolling back in.
function useRestOffscreen(page) {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle("is-offscreen", !entry.isIntersecting)), { rootMargin: "25% 0px" });
    document.querySelectorAll("main > section, main > header, main > footer").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [page]);
}

// Project-theme typefaces only appear off-screen at first, so they download after the hero's fonts: once the intro is over, or on the first scroll.
const THEME_FONTS = ["500 1em Newsreader", "700 1em 'JetBrains Mono'", "600 1em Sora", "800 1em 'Bricolage Grotesque'", "600 1em 'IBM Plex Sans'", "400 1em 'IBM Plex Sans'"];
function useLoadThemeFonts() {
  useEffect(() => {
    const load = () => { clearTimeout(timer); window.removeEventListener("scroll", load); THEME_FONTS.forEach(font => document.fonts.load(font)); };
    const timer = setTimeout(load, 3000);
    window.addEventListener("scroll", load, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", load); };
  }, []);
}

// Hash routes: #/work/<slug> shows a case study, anything else shows the home page.
// Switching between pages plays a curtain in the project's colours; in-page anchors stay instant.
const studyAt = hash => caseStudies.find(item => hash === `#/work/${slugify(item.project)}`);

export default function App() {
  const [hash, setHash] = useState(window.location.hash); // where the URL points
  const [shownHash, setShownHash] = useState(window.location.hash); // what is rendered
  const [curtain, setCurtain] = useState(null);
  const homeScroll = useRef(0);
  const shown = useRef(null);
  useEffect(() => {
    const onHash = e => {
      if (!e.oldURL.includes("#/work/")) homeScroll.current = window.scrollY; // where to return to
      setHash(window.location.hash);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    const next = studyAt(hash), current = studyAt(shownHash);
    if (next === current || prefersReducedMotion()) { setShownHash(hash); return; }
    setCurtain({ theme: slugify((next ?? current).project), label: next ? next.project : portfolio.name, phase: "in" });
    const swap = setTimeout(() => { setShownHash(hash); setCurtain(c => c && { ...c, phase: "out" }); }, 560);
    const done = setTimeout(() => setCurtain(null), 560 + 750);
    return () => { clearTimeout(swap); clearTimeout(done); };
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps
  const study = studyAt(shownHash);
  useLayoutEffect(() => {
    const page = study ? study.project : "home";
    if (shown.current !== null && shown.current !== page) { // switched pages: jump (under the curtain), don't animate
      const card = !study && shownHash.startsWith("#project-") && document.getElementById(shownHash.slice(1));
      if (card) card.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: study ? 0 : homeScroll.current, behavior: "instant" });
    }
    shown.current = page;
    document.title = study ? `${study.project} case study — ${portfolio.name}` : `${portfolio.name} — AI/ML & Full-Stack Developer`;
  }, [study, shownHash]);
  useDecodeLabels(study ? study.project : "home");
  useRestOffscreen(study ? study.project : "home");
  useLoadThemeFonts();
  return <>
    {study ? <CaseStudy study={study} /> : <Home />}
    {curtain && <div className={`curtain curtain--${curtain.phase} theme-${curtain.theme}`} aria-hidden="true"><span>{curtain.label}</span></div>}
    <div className="film" aria-hidden="true"><i className="film-grain" /><i className="film-vignette" /></div>
  </>;
}
