"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Mode = "home" | "intake" | "results";
type Market = "United States" | "India" | "Remote / global";
type IconName = "arrow" | "spark" | "check" | "target" | "signal" | "scale" | "lock" | "play" | "chat" | "clock" | "bolt" | "chevron";

const skillsByMarket: Record<Market, { skill: string; note: string; score: number }[]> = {
  "United States": [
    { skill: "API design", note: "High signal · 92", score: 92 },
    { skill: "Cloud fundamentals", note: "High signal · 87", score: 87 },
    { skill: "PostgreSQL", note: "Core signal · 80", score: 80 },
    { skill: "Observability", note: "Growing signal · 68", score: 68 },
  ],
  India: [
    { skill: "Cloud fundamentals", note: "High signal · 91", score: 91 },
    { skill: "API design", note: "High signal · 86", score: 86 },
    { skill: "PostgreSQL", note: "Core signal · 78", score: 78 },
    { skill: "Observability", note: "Growing signal · 62", score: 62 },
  ],
  "Remote / global": [
    { skill: "API design", note: "High signal · 90", score: 90 },
    { skill: "Observability", note: "Growing signal · 84", score: 84 },
    { skill: "Cloud fundamentals", note: "High signal · 82", score: 82 },
    { skill: "PostgreSQL", note: "Core signal · 75", score: 75 },
  ],
};

const roleSignals: Record<string, string[]> = {
  "Backend engineering": ["API design", "Cloud fundamentals", "PostgreSQL", "Observability"],
  "Frontend engineering": ["Design systems", "Accessibility", "Performance", "TypeScript"],
  "Data & analytics": ["SQL modeling", "Python analysis", "Experiment design", "Data storytelling"],
  "ML / AI engineering": ["Model evaluation", "Python systems", "Data pipelines", "Inference design"],
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></>,
    spark: <><path d="m12 3-1.2 5.8L5 10l5.8 1.2L12 17l1.2-5.8L19 10l-5.8-1.2L12 3Z" /><path d="m5 17-.5 2.5L2 20l2.5.5L5 23l.5-2.5L8 20l-2.5-.5L5 17Z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v2M22 12h-2M12 22v-2M2 12h2" /></>,
    signal: <><path d="M4 18v-5M9 18V9M14 18V5M19 18v-8" /><path d="M3 21h18" /></>,
    scale: <><path d="M12 3v18M5 6h14M7 6l-3 7a3 3 0 0 0 6 0L7 6ZM17 6l-3 7a3 3 0 0 0 6 0l-3-7Z" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    play: <path d="m9 6 10 6-10 6V6Z" />,
    chat: <><path d="M20 11.5a7 7 0 0 1-8 7 8.8 8.8 0 0 1-3.5-.7L4 20l1.4-3.5A7.6 7.6 0 0 1 5 12.5a7 7 0 0 1 7-7 7 7 0 0 1 8 6Z" /><path d="M9 12h.01M12 12h.01M15 12h.01" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
    bolt: <path d="m13 2-8 12h6l-1 8 8-12h-6l1-8Z" />,
    chevron: <path d="m9 6 6 6-6 6" />,
  };

  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Brand() {
  return <div className="brand"><span className="brand-mark"><span>c</span></span><span className="brand-word">calibre<span>.</span></span></div>;
}

function OrbitalMark() {
  return <div className="orbital-mark" aria-hidden="true"><div className="orbital-core" /><i className="orbit orbit-one" /><i className="orbit orbit-two" /><i className="orbit orbit-three" /></div>;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>{children}</div>;
}

function Header({ onStart, mode }: { onStart: () => void; mode: Mode }) {
  return <header className="site-header">
    <Brand />
    <nav className="main-nav" aria-label="Primary navigation">
      <a href="#method">The method</a>
      <a href="#signals">Signals</a>
      <a href="#story">Our thinking</a>
    </nav>
    <div className="header-actions">
      <span className="live-dot"><i /> Prototype live</span>
      {mode === "home" ? <button className="nav-cta" onClick={onStart}>Explore Calibre <Icon name="arrow" size={16} /></button> : <button className="nav-ghost" onClick={onStart}>Restart demo</button>}
    </div>
  </header>;
}

function Home({ onStart }: { onStart: () => void }) {
  return <main>
    <section className="hero-shell" id="story">
      <div className="hero-glow glow-left" /><div className="hero-glow glow-right" />
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> Evidence-grounded career intelligence</div>
        <h1>A career path built on <em>proof,</em> not promises.</h1>
        <p className="hero-lede">Calibre turns a moment of uncertainty into a plan you can actually trust — by checking what you can do, what the market rewards, and what your life can sustain.</p>
        <div className="hero-actions"><button className="primary-button" onClick={onStart}>Build my path <Icon name="arrow" size={18} /></button><a className="text-button" href="#method"><span className="play-disc"><Icon name="play" size={12} /></span> See how it works</a></div>
        <div className="hero-note"><span className="avatar-stack"><i>m</i><i>r</i><i>s</i></span><span>Designed for the decisions between “I’m interested” and “I’m ready.”</span></div>
      </div>
      <div className="hero-visual">
        <div className="signal-board" aria-hidden="true">
          <div className="signal-grid" />
          <div className="signal-scan-line" />
          <div className="signal-ring ring-a" /><div className="signal-ring ring-b" /><div className="signal-ring ring-c" />
          <span className="signal-node node-a" /><span className="signal-node node-b" /><span className="signal-node node-c" />
          <span className="signal-axis axis-x" /><span className="signal-axis axis-y" />
          <div className="board-caption"><span>LIVE SYNTHESIS</span><b>3 / 3</b></div>
        </div>
        <div className="visual-label">THE CALIBRE SIGNAL MAP <span>01 / 03</span></div>
        <div className="hero-card-path">
          <div className="path-card-top"><span className="small-label">A path for</span><span className="verified-pill"><Icon name="check" size={12} /> grounded</span></div>
          <h2>Backend engineering</h2>
          <p>From frontend fluency to systems that scale.</p>
          <div className="path-meter"><div className="meter-label"><span>Path confidence</span><strong>82%</strong></div><div className="meter-track"><i /></div></div>
          <div className="path-preview-list">
            <div className="preview-row complete"><span className="preview-icon"><Icon name="check" size={13} /></span><span><b>JavaScript foundations</b><small>Verified · strong signal</small></span><em>done</em></div>
            <div className="preview-row active"><span className="preview-icon"><span className="pulse" /></span><span><b>API design</b><small>Next · 8 hours · high demand</small></span><em>now</em></div>
            <div className="preview-row"><span className="preview-icon"><Icon name="lock" size={13} /></span><span><b>Cloud fundamentals</b><small>Unlocks after API design</small></span><em>next</em></div>
          </div>
          <div className="card-footnote"><span className="tiny-spark"><Icon name="spark" size={13} /></span> Built from your evidence, not a personality quiz.</div>
        </div>
        <div className="floating-chip chip-ability"><span className="chip-icon"><Icon name="target" size={14} /></span><span><small>ability checked</small><b>3 signals found</b></span></div>
        <div className="floating-chip chip-market"><span className="chip-icon"><Icon name="signal" size={14} /></span><span><small>market signal</small><b>US · 92 / 100</b></span></div>
        <OrbitalMark />
      </div>
    </section>

    <Reveal className="reveal-wrap"><section className="proof-strip" id="signals"><div className="proof-intro"><span className="section-kicker">A different kind of recommendation</span><p>Most tools start with your ambition. Calibre starts with evidence.</p></div><div className="proof-stat"><strong>03</strong><span>truth layers<br />in every path</span></div><div className="proof-stat"><strong>04</strong><span>career directions<br />deeply mapped</span></div><div className="proof-stat"><strong>06<span>–</span>08</strong><span>minutes from<br />signal to path</span></div></section></Reveal>

    <Reveal className="reveal-wrap"><section className="method-section" id="method"><div className="section-heading"><div><span className="section-kicker">The evidence triad</span><h2>Three checks.<br /><em>One clear next move.</em></h2></div><p>Not more noise. Just the right evidence, in the right order, at the moment you need it.</p></div><div className="triad-grid"><article className="triad-card triad-ability"><div className="triad-number">01</div><div className="triad-icon"><Icon name="target" size={20} /></div><h3>What you can do</h3><p>Short, role-specific diagnostics replace self-rated confidence with observable signals.</p><span className="triad-caption">ABILITY <i>verified, not assumed</i></span></article><article className="triad-card triad-market"><div className="triad-number">02</div><div className="triad-icon"><Icon name="signal" size={20} /></div><h3>What the market rewards</h3><p>Demand-weighted skills put the work that matters first — for the market you choose.</p><span className="triad-caption">MARKET <i>ranked, not invented</i></span></article><article className="triad-card triad-fit"><div className="triad-number">03</div><div className="triad-icon"><Icon name="scale" size={20} /></div><h3>What your life allows</h3><p>Hours, budget, and deadlines shape a plan that respects reality instead of cheerleading.</p><span className="triad-caption">FEASIBILITY <i>honest, not hopeful</i></span></article></div></section></Reveal>
    <Reveal className="journey-section"><section><div className="journey-copy"><span className="section-kicker">The moment Calibre earns trust</span><h2>Evidence goes in.<br /><em>A path comes out.</em></h2><p>Every layer leaves a trace. When the market changes, or your week gets tighter, the path reshapes instead of pretending nothing happened.</p></div><div className="journey-visual"><div className="journey-grid" /><div className="journey-scan" /><div className="journey-token token-ability"><Icon name="target" size={15} /><span>ability</span></div><div className="journey-token token-market"><Icon name="signal" size={15} /><span>market</span></div><div className="journey-token token-fit"><Icon name="scale" size={15} /><span>feasibility</span></div><div className="journey-core"><span className="core-orbit" /><Icon name="spark" size={19} /><b>your path</b><small>ranked · grounded · yours</small></div><div className="journey-result"><span className="result-kicker">NEXT RIGHT MOVE</span><strong>API design</strong><small>2 weeks · 14h · high signal</small><Icon name="arrow" size={15} /></div></div></section></Reveal>
    <Reveal className="reveal-wrap"><section className="closing-banner"><div><span className="section-kicker">Ready when you are</span><h2>Make your next move<br /><em>less of a guess.</em></h2></div><button className="primary-button" onClick={onStart}>Start with my signals <Icon name="arrow" size={18} /></button></section></Reveal>
  </main>;
}

function StepRail({ active }: { active: number }) {
  const steps = ["Intent", "Signal check", "Constraints", "Your path"];
  return <aside className="step-rail"><div className="rail-heading"><span className="section-kicker">Your path, in four moves</span><strong>calibre / <span>demo</span></strong></div><div className="rail-steps">{steps.map((step, index) => <div className={`rail-step ${index === active ? "active" : ""} ${index < active ? "complete" : ""}`} key={step}><span className="rail-dot">{index < active ? <Icon name="check" size={12} /> : `0${index + 1}`}</span><span>{step}</span>{index < steps.length - 1 && <i className="rail-line" />}</div>)}</div><div className="rail-quote"><Icon name="spark" size={16} /><p>“The best path is the one that still works on an ordinary Tuesday.”</p><small>— Calibre principle 01</small></div><div className="rail-footer"><span className="security-icon"><Icon name="lock" size={13} /></span><span>Your answers stay yours.<br /><b>Private by design.</b></span></div></aside>;
}

function Intake({ onComplete, onBack }: { onComplete: (role: string, market: Market) => void; onBack: () => void }) {
  const [role, setRole] = useState("Backend engineering");
  const [market, setMarket] = useState<Market>("United States");
  const [isScanning, setIsScanning] = useState(false);
  const handleContinue = () => { if (isScanning) return; setIsScanning(true); window.setTimeout(() => onComplete(role, market), 1650); };
  return <main className="workspace-shell"><StepRail active={0} /><section className="intake-panel"><div className="workspace-topbar"><button className="back-button" onClick={onBack}><span>←</span> Back to overview</button><span className="time-chip"><Icon name="clock" size={14} /> 6–8 min to your path</span></div><div className="intake-content"><div className="intake-intro"><span className="eyebrow"><span className="eyebrow-line" /> Step 01 · Start with intent</span><h1>Tell us where you’re<br /><em>heading.</em></h1><p>A little context lets Calibre ask better questions. No personality tests. No life story required.</p></div><div className="goal-field"><div className="field-top"><label>Your goal, in your own words</label><span>Recommended</span></div><div className="goal-input"><span className="input-spark"><Icon name="spark" size={16} /></span><span className="typed-text">I want to move from frontend to backend engineering in 3 months.</span><span className="cursor" /></div><div className="field-helper">Calibre will turn your intent into a focused, testable path.</div></div><div className="selection-grid"><div className="selection-block"><div className="field-top"><label>Direction</label><span>Choose one</span></div><div className="choice-row">{["Backend engineering", "Frontend engineering", "Data & analytics", "ML / AI engineering"].map((item, i) => <button key={item} className={`choice-card ${role === item ? "selected" : ""}`} onClick={() => setRole(item)}><span className="choice-orb">{["⌁", "◌", "∿", "✦"][i]}</span><span>{item}</span>{role === item && <Icon name="check" size={14} />}</button>)}</div></div><div className="selection-block"><div className="field-top"><label>Market signal</label><span>Where do you want to work?</span></div><div className="market-select">{(["United States", "India", "Remote / global"] as Market[]).map(item => <button key={item} className={`market-option ${market === item ? "selected" : ""}`} onClick={() => setMarket(item)}><span className="market-radio" /><span>{item}</span><small>{item === "United States" ? "Deep signal pack" : item === "India" ? "Engineering hub" : "Distributed roles"}</small></button>)}</div></div></div><div className="intake-bottom"><div className="preset-hint"><span className="preset-icon"><Icon name="bolt" size={15} /></span><span><b>In a hurry?</b> Use the judge fast-track profile.</span></div><button className="primary-button" onClick={handleContinue} disabled={isScanning}>{isScanning ? <>Reading your signal <span className="button-loader" /></> : <>Continue to signal check <Icon name="arrow" size={17} /></>}</button></div></div></section>{isScanning && <div className="scan-overlay"><div className="scan-panel"><div className="scan-orbit"><span /><i /><b><Icon name="spark" size={22} /></b></div><span className="section-kicker">Calibre / live synthesis</span><h2>Reading the signal.</h2><p>Turning intent into evidence, then evidence into a path.</p><div className="scan-steps"><span className="scan-step done"><Icon name="check" size={13} /> goal understood</span><span className="scan-step active"><i /> mapping skill signals</span><span className="scan-step"><i /> checking feasibility</span></div></div></div>}</main>;
}

function MiniBar({ value }: { value: number }) { return <div className="mini-bar"><i style={{ width: `${value}%` }} /></div>; }

function Results({ onRestart, initialRole, initialMarket }: { onRestart: () => void; initialRole: string; initialMarket: Market }) {
  const [market, setMarket] = useState<Market>(initialMarket);
  const [role] = useState(initialRole);
  const [hours, setHours] = useState("6–10 hrs / week");
  const [chatOpen, setChatOpen] = useState(false);
  const marketSkills = useMemo(() => {
    const base = skillsByMarket[market];
    const preferred = roleSignals[role] || roleSignals["Backend engineering"];
    return preferred.map((skill, index) => ({ skill, note: `${index < 2 ? "High" : index === 2 ? "Core" : "Growing"} signal · ${Math.max(62, base[index]?.score ?? 72)}`, score: Math.max(62, (base[index]?.score ?? 72) - (index === 3 ? 4 : 0)) }));
  }, [market, role]);
  return <main className="results-shell"><div className="results-topbar"><div className="results-brand"><Brand /><span className="slash">/</span><span>Your path</span></div><div className="results-actions"><button className="topbar-link" onClick={onRestart}>← Start over</button><button className="outline-button" onClick={() => setChatOpen(true)}><Icon name="chat" size={15} /> Ask Calibre</button><div className="profile-avatar">M</div></div></div><section className="results-hero"><div><span className="eyebrow"><span className="eyebrow-line" /> Your evidence-grounded path</span><h1>Backend engineering<br /><em>from here.</em></h1><p>Built for a frontend developer switching lanes in 3 months, with 6–10 hours a week to invest.</p><div className="path-tags"><span><Icon name="check" size={13} /> goal understood</span><span><Icon name="signal" size={13} /> {market}</span><span><Icon name="clock" size={13} /> {hours}</span></div></div><div className="confidence-orbit"><div className="confidence-ring"><div><strong>82</strong><span>path<br />confidence</span></div></div><span className="orbit-label top">verified signal</span><span className="orbit-label bottom">calibre score</span></div></section><section className="control-bar"><div className="control-group"><span className="control-label">Market signal</span><div className="segmented">{(["United States", "India", "Remote / global"] as Market[]).map(item => <button className={market === item ? "selected" : ""} onClick={() => setMarket(item)} key={item}>{item === "United States" ? "US" : item === "India" ? "India" : "Remote"}</button>)}</div></div><div className="control-divider" /><div className="control-group"><span className="control-label">Your weekly bandwidth</span><select value={hours} onChange={e => setHours(e.target.value)}><option>3–5 hrs / week</option><option>6–10 hrs / week</option><option>11–15 hrs / week</option><option>16+ hrs / week</option></select></div><div className="control-result"><Icon name="bolt" size={15} /><span>Path updates live</span></div></section><section className="evidence-grid"><article className="evidence-card ability-card"><div className="evidence-top"><span className="evidence-icon"><Icon name="target" size={18} /></span><span className="evidence-status"><i /> verified</span></div><span className="evidence-label">01 / Ability</span><h3>You already have a strong starting point.</h3><p>Your reasoning signals are strong. The gap is not “learn backend” — it is making your API decisions production-ready.</p><div className="ability-metrics"><div><span>Frontend fluency</span><MiniBar value={88} /><b>strong</b></div><div><span>API reasoning</span><MiniBar value={48} /><b className="needs-work">needs work</b></div></div><button className="card-link">View rubric evidence <Icon name="arrow" size={14} /></button></article><article className="evidence-card market-card"><div className="evidence-top"><span className="evidence-icon"><Icon name="signal" size={18} /></span><span className="evidence-status market-status"><i /> {market === "United States" ? "US signal pack" : "re-ranked"}</span></div><span className="evidence-label">02 / Market</span><h3>We know what to put first.</h3><p>For {market}, these are the skills with the strongest hiring signal for your target direction.</p><div className="market-bars">{marketSkills.map((item, index) => <div className="market-bar-row" key={item.skill}><span className="rank">0{index + 1}</span><span className="market-skill">{item.skill}</span><MiniBar value={item.score} /><strong>{item.score}</strong></div>)}</div><button className="card-link">See signal methodology <Icon name="arrow" size={14} /></button></article><article className="evidence-card fit-card"><div className="evidence-top"><span className="evidence-icon"><Icon name="scale" size={18} /></span><span className="evidence-status fit-status"><i /> fits your life</span></div><span className="evidence-label">03 / Feasibility</span><h3>Ambitious, but not absurd.</h3><p>At {hours}, this plan fits if you protect two focused sessions each week.</p><div className="fit-meter"><div><span>Target</span><b>3 months</b></div><div className="fit-line"><i /></div><div><span>Plan</span><b>11 weeks</b></div></div><div className="fit-foot"><Icon name="check" size={14} /> 7h 30m average / week <span>·</span> no paid tools required</div><button className="card-link">Show alternate plan <Icon name="arrow" size={14} /></button></article></section><section className="roadmap-section"><div className="roadmap-heading"><div><span className="section-kicker">Your ordered path</span><h2>The next right things, <em>in order.</em></h2></div><span className="roadmap-meta"><Icon name="clock" size={14} /> 11 weeks · 4 milestones</span></div><div className="roadmap-card"><div className="timeline-line" />{marketSkills.slice(0, 4).map((item, index) => <div className={`roadmap-item ${index === 0 ? "current" : ""}`} key={item.skill}><div className="timeline-node">{index === 0 ? <span className="node-pulse" /> : index === 1 ? "02" : index === 2 ? "03" : "04"}</div><div className="roadmap-copy"><div className="roadmap-item-top"><span className="roadmap-phase">{index === 0 ? "NOW · MILESTONE 01" : `NEXT · MILESTONE 0${index + 1}`}</span><span className="roadmap-hours">{index === 0 ? "2 weeks · 14h" : index === 1 ? "3 weeks · 21h" : index === 2 ? "3 weeks · 18h" : "3 weeks · 17h"}</span></div><h3>{item.skill}</h3><p>{index === 0 ? "Design and defend a versioned REST API for a real product surface." : index === 1 ? "Deploy a service, understand its boundaries, and make failure visible." : index === 2 ? "Model data that stays correct when the traffic gets interesting." : "Ship a monitored capstone that tells the story end to end."}</p><div className="roadmap-chips"><span><Icon name="play" size={11} /> {index === 0 ? "Course + diagnostic" : "Course"}</span><span><Icon name="bolt" size={11} /> hands-on project</span></div></div><button className="roadmap-more" aria-label={`Open ${item.skill}`}><Icon name="chevron" size={16} /></button></div>)}</div></section><section className="results-footer"><div><span className="tiny-spark"><Icon name="spark" size={13} /></span><span>Calibre is transparent by design. Every recommendation has a reason.</span></div><button className="primary-button" onClick={() => setChatOpen(true)}>Ask about this path <Icon name="chat" size={16} /></button></section>{chatOpen && <div className="chat-backdrop" onClick={() => setChatOpen(false)}><aside className="chat-drawer" onClick={e => e.stopPropagation()}><div className="drawer-top"><div><span className="drawer-kicker"><Icon name="spark" size={14} /> Ask Calibre</span><h2>Make the path yours.</h2></div><button className="close-button" onClick={() => setChatOpen(false)}>×</button></div><p className="drawer-intro">Ask anything about your recommendation. Calibre will answer from your evidence, market signal, and constraints.</p><div className="suggested-questions"><button>Why API design before cloud?</button><button>Can I use free resources?</button><button>What if I only have 3 hours?</button></div><div className="drawer-input"><span>Ask about your path...</span><Icon name="arrow" size={16} /></div><div className="drawer-note"><Icon name="lock" size={13} /> Grounded answers only · no generic career advice</div></aside></div>}</main>;
}

export default function Page() {
  const [mode, setMode] = useState<Mode>("home");
  const [profile, setProfile] = useState({ role: "Backend engineering", market: "United States" as Market });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [mode]);
  return <div className={`app-root mode-${mode}`}><Header onStart={() => setMode(mode === "home" ? "intake" : "home")} mode={mode} />{mode === "home" && <Home onStart={() => setMode("intake")} />}{mode === "intake" && <Intake onComplete={(role, market) => { setProfile({ role, market }); setMode("results"); }} onBack={() => setMode("home")} />}{mode === "results" && <Results initialRole={profile.role} initialMarket={profile.market} onRestart={() => setMode("intake")} />}</div>;
}
