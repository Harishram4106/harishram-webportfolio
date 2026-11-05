// Bespoke, decorative product mock-ups for the featured project cards.
// They are aria-hidden: the card text carries the real content. Sizes are in `em`, scaled to the card by CSS.

const repeat = (n, render) => Array.from({ length: n }, (_, i) => render(i));

function InsightRAG() {
  return <div className="v v-insight">
    <div className="doc">
      <div className="doc-head"><span className="doc-badge">PDF</span><b>retrieval-notes.pdf</b><em>p. 4</em></div>
      <span className="doc-line" style={{ "--w": "92%" }} />
      <span className="doc-line" style={{ "--w": "74%" }} />
      <p className="doc-text"><mark>Hybrid retrieval pairs BM25 keyword search with semantic search</mark><sup>1</sup>, so exact terms and paraphrases are both found.</p>
      <span className="doc-line" style={{ "--w": "86%" }} />
      <p className="doc-text"><mark className="m2">A reranking stage orders the candidates before the model answers.</mark><sup>2</sup></p>
      <span className="doc-line" style={{ "--w": "62%" }} />
      <span className="doc-line" style={{ "--w": "80%" }} />
    </div>
    <div className="answer">
      <p className="ask">How are answers grounded?</p>
      <p className="reply">From the top-ranked passages, with sources <b className="cite">1</b><b className="cite">2</b></p>
      <ul className="hits">
        <li><span>Hybrid retrieval pairs BM25…</span><b>0.92</b></li>
        <li><span>A reranking stage orders…</span><b>0.88</b></li>
        <li><span>Citations link each claim…</span><b>0.81</b></li>
      </ul>
    </div>
  </div>;
}

function PromptShield() {
  const lines = [
    <><span className="t-dim">$</span> inspect <span className="t-str">"Refund ₹2,400 to PAN ABCDE1234F, card 4111 1111 1111 1111"</span></>,
    <><span className="t-ok">✓ auth</span>    api key valid · 12/60 req</>,
    <><span className="t-warn">● regex</span>   PAN, CARD_NUMBER</>,
    <><span className="t-ok">● ner</span>     presidio + spaCy · no other PII</>,
    <><span className="t-warn">● claude</span>  risk <b>0.64</b> <span className="meter"><i /></span></>,
    <><span className="t-accent">→ MASK</span>  <span className="t-str">"Refund ₹2,400 to PAN [PAN], card [CARD]"</span></>,
    <><span className="t-dim">audit.jsonl  +1 entry</span></>,
  ];
  return <div className="v v-shield">
    <div className="term">
      <div className="term-bar"><i /><i /><i /><span>promptshield — POST /inspect</span></div>
      <div className="term-body"><div className="term-lines">{lines.map((line, i) => <p key={i}>{line}</p>)}</div></div>
    </div>
    <div className="verdicts"><span className="ok">Allow</span><span className="warn">Mask</span><span className="bad">Block</span></div>
  </div>;
}

function Pulmira() {
  const vitals = [
    ["SpO₂", "93", "%", "M0 6 L10 7 L20 6 L30 8 L40 9 L50 8 L60 11 L70 12 L80 11 L90 13 L100 14"],
    ["Resp. rate", "22", "/min", "M0 10 Q5 2 10 10 T20 10 T30 10 T40 10 T50 10 T60 10 T70 10 T80 10 T90 10 T100 10"],
    ["Heart rate", "88", "bpm", "M0 12 L18 12 L22 4 L26 18 L30 12 L52 12 L56 4 L60 18 L64 12 L86 12 L90 4 L94 18 L100 12"],
  ];
  return <div className="v v-pulmira">
    <div className="pl-bar"><b>Pulmira</b><span>Command centre</span><em>Demo session</em></div>
    <div className="pl-grid">
      <div className="pl-card">
        <div className="pl-head"><b>Patient twin · P-07</b><span>Fictional</span></div>
        {vitals.map(([label, value, unit, d], i) => <div className={`pl-vital v${i}`} key={label}><small>{label}</small><b>{value}<em>{unit}</em></b><svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d={d} /></svg></div>)}
        <div className="pl-replay"><small>BIDMC replay</small><i><b /></i><small>0–480 s</small></div>
      </div>
      <div className="pl-card pl-outlook">
        <small>7-day change score</small>
        <svg viewBox="0 0 100 56"><path className="pl-track" d="M8 50 A42 42 0 0 1 92 50" /><path className="pl-arc" pathLength="100" d="M8 50 A42 42 0 0 1 92 50" /></svg>
        <b>42<em>/100</em></b>
        <span>Unvalidated · not a probability</span>
      </div>
      <div className="pl-card pl-sim">
        <div className="pl-head"><b>Scenario simulator</b><span>2 profiles</span></div>
        <svg viewBox="0 0 120 40" preserveAspectRatio="none"><path className="base" d="M0 28 L20 26 L40 27 L60 25 L80 26 L100 24 L120 25" /><path className="scen" d="M0 28 L20 25 L40 22 L60 18 L80 15 L100 13 L120 10" /></svg>
        <div className="pl-legend"><span><i className="base" />Baseline</span><span><i className="scen" />Scenario</span></div>
      </div>
      <div className="pl-card pl-queue">
        <small>Review queue</small>
        {["Rule 2 · triggered", "Rule 5 · triggered"].map(rule => <div key={rule}><span>{rule}</span><b>Acknowledge</b></div>)}
      </div>
    </div>
    <p className="pl-note">Research prototype · not a medical device</p>
  </div>;
}

function Alfred() {
  return <div className="v v-alfred">
    <div className="hud">
      <div className="hud-bar"><i /><i /><i /><span>Alfred</span><em>On-device</em></div>
      <div className="keys"><kbd>⌃</kbd><kbd>⌥</kbd><kbd>A</kbd><span>listening…</span></div>
      <div className="wave">{repeat(32, i => <span key={i} style={{ "--i": i }} />)}</div>
      <p className="said">“Play focus music on Spotify and start a 25-minute timer.”</p>
      <div className="did"><span><b>♫</b> Spotify · Focus</span><span><b>◷</b> Timer · 25:00</span></div>
    </div>
    <div className="skills">{["Apps", "WhatsApp", "Calendar", "Notes", "Screen", "Web"].map(s => <span key={s}>{s}</span>)}</div>
  </div>;
}

function OutpaceHQ() {
  return <div className="v v-outpace">
    <div className="slack"><span>#events</span><code>/generate-marketing linkedin</code></div>
    <div className="ticket">
      <div className="ticket-main"><small>Event</small><strong>AI Builders Meetup</strong><span>Sat · 6:30 PM · Chennai</span></div>
      <div className="ticket-stub"><small>Luma</small><b>Mirrored ✓</b></div>
    </div>
    <div className="channels">{["LinkedIn", "X", "Instagram", "Email"].map((c, i) => <span key={c} style={{ "--i": i }}>{c}<b>Posted</b></span>)}</div>
    <div className="concierge"><p className="q">Is there parking at the venue?</p><p className="a">Yes, at the main gate. <em>— from the event FAQ</em></p></div>
  </div>;
}

function Perpetua() {
  const done = [["041", "workflow.started"], ["042", "step.fetch_orders.done"], ["043", "step.charge.done"]];
  return <div className="v v-perpetua">
    <div className="log-head"><b>workflow 7f3a</b><span>append-only event log</span></div>
    <ol className="log">
      {done.map(([n, e]) => <li key={n}><b>{n}</b><span>{e}</span><em>✓</em></li>)}
      <li className="crash"><span>worker crashed mid-run</span></li>
      <li className="replay"><span>replay · 041–043 already done, skipped</span></li>
      <li><b>044</b><span>step.send_receipts.done</span><em>✓</em></li>
      <li><b>045</b><span>workflow.completed</span><em>✓</em></li>
    </ol>
    <div className="pg"><i />PostgreSQL · immutable events</div>
  </div>;
}

function Vantage() {
  const sources = [["Brokers", 38], ["Mutual funds", 30], ["EPF", 14], ["Bonds", 8], ["Gold", 6], ["REITs", 4]];
  const sectors = [["Banking", 24], ["IT services", 17], ["Energy", 11], ["Consumer", 9], ["Pharma", 7]];
  return <div className="v v-vantage">
    <div className="vt-head"><span>Look-through exposure</span><em>Sample data</em></div>
    <strong className="vt-title">Every holding, one view.</strong>
    <div className="vt-stack">{sources.map(([name, v], i) => <span key={name} style={{ "--v": v, "--i": i }} />)}</div>
    <ul className="vt-legend">{sources.map(([name, v], i) => <li key={name} style={{ "--i": i }}><i />{name}<b>{v}%</b></li>)}</ul>
    <p className="vt-sub">Inside the funds</p>
    <ul className="vt-bars">{sectors.map(([name, v]) => <li key={name}><span>{name}</span><i style={{ "--v": v }} /><b>{v}%</b></li>)}</ul>
  </div>;
}

const visuals = { insightrag: InsightRAG, promptshield: PromptShield, pulmira: Pulmira, alfred: Alfred, "outpace-hq": OutpaceHQ, perpetua: Perpetua, vantage: Vantage };

export function ProjectVisual({ slug }) {
  const Visual = visuals[slug];
  return Visual ? <div className="pcard-visual" aria-hidden="true"><i className="liquid liquid-stage" /><Visual /></div> : null;
}
