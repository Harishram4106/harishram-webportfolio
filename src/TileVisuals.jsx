import "./tiles.css";

// One bespoke miniature UI per "More builds" project, shown in the banner under the hero.
// Decorative (the banner is aria-hidden). Sample text and numbers are illustrative.
const Lines = ({ widths }) => widths.map((w, i) => <span key={i} className="tv-line" style={{ width: w }} />);
const Phone = ({ className, children }) => <div className={`tv-phone ${className}`}><div className="tv-screen">{children}</div></div>;

function AuthentiQ() {
  return <div className="tv">
    <div className="aq-doc">
      <div className="aq-head"><b>offer-letter.pdf</b><span>Scanning</span></div>
      <Lines widths={["92%", "78%"]} />
      <p className="aq-flag"><span className="tv-line" /><em>Altered date</em></p>
      <Lines widths={["86%", "64%", "74%", "58%"]} />
      <i className="aq-beam" />
    </div>
    <div className="aq-result">
      <span className="aq-seal">✓</span>
      <div><b>Verification report</b><small>1 suspicious edit flagged</small></div>
      <code><i /><i /><i />anchored on-chain · 0x7e4c…</code>
    </div>
  </div>;
}

function InvoiceExtractor() {
  return <div className="tv">
    <div className="ix-paper">
      <div className="ix-top"><b>INVOICE</b><small>#INV-2041</small></div>
      <div className="ix-hit"><Lines widths={["62%", "40%"]} /></div>
      {[["4,200", "70%"], ["5,180", "55%"], ["3,100", "62%"]].map(([amount, w]) => <div className="ix-row" key={amount}><span className="tv-line" style={{ width: w }} /><b>{amount}</b></div>)}
      <div className="ix-hit ix-total">Total <b>₹12,480</b></div>
    </div>
    <span className="ix-arrow">→</span>
    <pre className="ix-json">{'{\n  "vendor": "Acme Supplies",\n  "invoice": "INV-2041",\n  "items": 3,\n  "total": 12480\n}'}</pre>
    <span className="ix-xlsx">⤓ Export .xlsx</span>
  </div>;
}

function EmailProcessing() {
  const mails = [["Refund not received", "Billing", "high"], ["Can’t log in to the app", "Support", "med"], ["Bulk pricing for 50 seats", "Sales", "low"], ["Need a copy of my invoice", "Billing", "low"]];
  return <div className="tv">
    <div className="em-inbox">
      <div className="em-head"><b>Inbox</b><span>auto-triaged</span></div>
      {mails.map(([subject, intent, priority]) => <div className="em-row" key={subject}><i className={priority} /><span>{subject}</span><em>{intent}</em></div>)}
    </div>
    <div className="em-draft">
      <small>Reply drafted · needs review</small>
      <Lines widths={["92%", "76%", "54%"]} />
      <div className="em-actions"><b>Approve</b><span>Edit</span></div>
    </div>
  </div>;
}

function ArthAI() {
  const line = "M0 34 L12 30 L24 32 L36 24 L48 26 L60 18 L72 20 L84 12 L96 14 L108 8 L120 6";
  return <div className="tv">
    <div className="ar-glass ar-goal">
      <svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" /><circle cx="18" cy="18" r="15" pathLength="100" /></svg>
      <div><small>Goal · First home</small><b>62%</b></div>
    </div>
    <div className="ar-glass ar-chart"><small>Portfolio · 1Y</small><svg viewBox="0 0 120 40" preserveAspectRatio="none"><path className="ar-area" d={`${line} L120 40 L0 40Z`} /><path className="ar-line" d={line} /></svg></div>
    <div className="ar-glass ar-risk"><small>Risk profile</small><div className="ar-meter"><i /></div><b>Moderate</b></div>
    <span className="ar-pdf">⤓ PDF advisory report</span>
  </div>;
}

function RoadmapAI() {
  const steps = [["Python fundamentals", "Weeks 1–2", "done"], ["APIs with FastAPI", "Weeks 3–4", "done"], ["Databases & SQL", "Weeks 5–6", "now"], ["Ship a project", "Weeks 7–8", ""]];
  return <div className="tv">
    <div className="rm-card">
      <small>Roadmap for</small><b>Backend Engineer</b><span className="rm-by">Generated with Claude</span>
      <div className="rm-res"><small>Free resources</small><span>Docs</span><span>Video</span><span>Project</span></div>
    </div>
    <ol className="rm-steps">{steps.map(([title, weeks, state]) => <li className={state} key={title}><i /><div><b>{title}</b><span>{weeks}</span></div></li>)}</ol>
  </div>;
}

function Jarvis() {
  return <div className="tv">
    <div className="jv-rings"><i /><i /><i /></div>
    <Phone className="jv-phone">
      <div className="jv-top"><b>JARVIS</b><span>free model</span></div>
      <p className="jv-me">Wake me at 6:30 and add “gym” to my calendar</p>
      <p className="jv-ai">Done: alarm set for 6:30 AM and “gym” added for tomorrow.</p>
      <div className="jv-alarm"><b>6:30</b><span>AM · Alarm</span><i /></div>
    </Phone>
    <div className="jv-side">{["OpenRouter", "Web search", "Alarms", "Calendar", "Drafts"].map(s => <span key={s}>{s}</span>)}</div>
  </div>;
}

function NaviHer() {
  return <div className="tv">
    <Phone className="nh-phone">
      <div className="nh-map">
        <svg viewBox="0 0 60 80" preserveAspectRatio="none"><path className="nh-fast" d="M10 74 L30 46 L50 8" /><path className="nh-safe" d="M10 74 C8 52 22 46 26 32 S44 22 50 8" /></svg>
        <i className="nh-pin" style={{ left: "17%", top: "92%" }} /><i className="nh-pin end" style={{ left: "83%", top: "10%" }} />
        <i className="nh-haven" style={{ left: "38%", top: "44%" }} /><i className="nh-haven" style={{ left: "64%", top: "27%" }} />
      </div>
      <div className="nh-sheet"><b>Safer route</b><span>+4 min · well-lit · busy streets</span></div>
    </Phone>
    <div className="nh-compare">
      <small>Safety vs speed</small>
      <div><span>Safety</span><i style={{ "--v": "88%" }} /></div>
      <div><span>Speed</span><i className="slow" style={{ "--v": "64%" }} /></div>
      <em>Safety corridor on</em>
    </div>
  </div>;
}

function Cadence() {
  const habits = [["Morning run", 12, true], ["Read 20 pages", 5, true], ["10k steps", 3, false]];
  return <div className="tv">
    <Phone className="cd-phone">
      <div className="cd-top"><b>Today</b><span>2 / 3 done</span></div>
      {habits.map(([habit, streak, done]) => <div className={`cd-habit${done ? " done" : ""}`} key={habit}><i /><span>{habit}</span><b>{streak}</b></div>)}
      <div className="cd-friends"><i>A</i><i>K</i><i>S</i><span>3 friends</span></div>
    </Phone>
    <div className="cd-verify"><small>Check-in</small><b>Verified by GPS ✓</b><span>Streak freeze · 1 left</span></div>
  </div>;
}

function Taskly() {
  const heat = [1, 3, 2, 0, 3, 2, 1, 2, 3, 3, 1, 0, 2, 3, 0, 1, 2, 3, 3, 2, 1];
  return <div className="tv">
    <Phone className="tk-phone">
      <div className="tk-timer"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" /><circle cx="18" cy="18" r="15" pathLength="100" /></svg><b>24:59</b><small>Focus</small></div>
      {[["Ship case study page", "P1"], ["Review pull request", "P2"], ["Plan the sprint", "P3"]].map(([task, p]) => <div className="tk-task" key={task}><i /><span>{task}</span><em className={p}>{p}</em></div>)}
    </Phone>
    <div className="tk-heat"><small>Habits · last 3 weeks</small><div>{heat.map((level, i) => <i key={i} className={`l${level}`} />)}</div></div>
  </div>;
}

function Lunaris() {
  const pairs = [[50, 62, 256, 74], [92, 100, 296, 110], [68, 128, 270, 140], [118, 48, 322, 58], [104, 76, 308, 86]];
  return <div className="tv">
    <div className="ln-img a"><span>OHRC</span></div>
    <div className="ln-img b"><span>TMC</span></div>
    <svg className="ln-match" viewBox="0 0 360 170">{pairs.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} style={{ "--i": i }} />)}</svg>
    <span className="ln-chip">Registered ✓</span>
  </div>;
}

function Dusk() {
  return <div className="tv">
    <div className="dk-mods">
      <div className="dk-mod"><small>Reaction & memory</small><div className="dk-bars">{[60, 45, 72, 52, 40, 66].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>
      <div className="dk-mod"><small>Hand tremor · FFT</small><div className="dk-bars fft">{[18, 30, 82, 54, 30, 20, 14, 10].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>
      <div className="dk-mod"><small>Speech prosody</small><svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M0 15 Q5 4 10 15 T20 15 T30 15 Q35 2 40 15 T50 15 Q55 10 60 15 T70 15 Q75 0 80 15 T90 15 T100 15" /></svg></div>
    </div>
    <div className="dk-score"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" /><circle cx="18" cy="18" r="15" pathLength="100" /></svg><b>Ready</b><small>for shift</small></div>
  </div>;
}

function Herizon() {
  const qr = [1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1];
  return <div className="tv">
    <div className="hz-sos"><b>SOS</b><small>tap or shake</small></div>
    <div className="hz-side">
      <div className="hz-card"><small>Check-in timer</small><b>12:00</b><i className="hz-bar" /></div>
      <div className="hz-card hz-share"><div className="hz-qr">{qr.map((on, i) => <i key={i} className={on ? "on" : ""} />)}</div><div><small>Live location</small><b>Shared with 2</b></div></div>
      <div className="hz-card hz-word"><small>Safe word</small><b>••••••</b></div>
    </div>
  </div>;
}

function DHRW() {
  return <div className="tv">
    <div className="dh-wallet">
      <div className="dh-head"><b>My records</b><span>Patient</span></div>
      {[["Blood test report", "PDF"], ["Chest X-ray", "IMG"], ["Prescription", "PDF"]].map(([name, type]) => <div className="dh-rec" key={name}><em>{type}</em><span>{name}</span><i /></div>)}
      <div className="dh-access"><span>Doctor access</span><i /></div>
    </div>
    <div className="dh-ai">
      <small>AI report analysis</small>
      {["Basic", "Detailed", "Comprehensive"].map((tier, i) => <span key={tier} className={i === 1 ? "on" : ""}>{tier}</span>)}
      <b>Pay with SHM</b>
    </div>
  </div>;
}

function CrowdFund() {
  return <div className="tv">
    <div className="cf-card">
      <div className="cf-cover"><span>Campaign</span></div>
      <div className="cf-body">
        <b>Solar lamps for rural schools</b>
        <div className="cf-progress"><i /></div>
        <div className="cf-stats"><span><b>3.4 ETH</b> raised</span><span>of 5 ETH</span><span><b>48</b> backers</span></div>
        <span className="cf-btn">Back this project</span>
      </div>
    </div>
    <div className="cf-wallet"><i />0x9a3…f21 <em>connected</em></div>
    <div className="cf-mail"><small>Email sent</small><b>New backer · +0.1 ETH</b></div>
  </div>;
}

function TrustPay() {
  return <div className="tv">
    <div className="tp-balance"><small>Wallet balance</small><b>0.84 ETH</b><span>+120 reward pts</span></div>
    <div className="tp-intent">
      <small>Pay by intent</small>
      <p>“pay <mark>0.05 ETH</mark> to <mark>alex.eth</mark> for <mark>dinner</mark>”</p>
      <div className="tp-pin"><i /><i /><i /><i /><span>PIN</span></div>
    </div>
    <div className="tp-subs"><span>Subscriptions</span><b>2 active</b><em>expiry handled</em></div>
    <code className="tp-log">tx 0x5b…e9 · logged on-chain</code>
  </div>;
}

function WaterGuard() {
  return <div className="tv">
    <svg className="wg-pipes" viewBox="0 0 220 150">
      <path d="M10 30 H110 V110 H210 M110 30 H210 M60 30 V130 H160" />
      {[[10, 30], [110, 30], [210, 30], [60, 80], [110, 110], [210, 110], [160, 130]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />)}
      <circle className="leak" cx="110" cy="70" r="6" />
    </svg>
    <div className="wg-alert"><b>Leak detected</b><span>Zone B · pressure drop</span></div>
    <div className="wg-panel">
      <small>Flow · L/min</small>
      <svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M0 12 L12 10 L24 13 L36 11 L48 12 L60 9 L72 22 L84 25 L100 24" /></svg>
      <div className="wg-valve"><span>Valve 3</span><i /><b>Closed</b></div>
    </div>
  </div>;
}

function EmployeeMS() {
  const rows = [["AK", "Engineering"], ["PR", "Design"], ["SM", "HR"], ["JD", "Sales"]];
  return <div className="tv">
    <div className="ems">
      <div className="ems-head"><b>Employees</b><span className="ems-search">Search…</span><span className="ems-add">+ Add</span></div>
      {rows.map(([initials, team], i) => <div className="ems-row" key={initials}><em>{initials}</em><span className="tv-line" /><b className={`t${i}`}>{team}</b><i>✎</i><i>✕</i></div>)}
    </div>
  </div>;
}

const minis = {
  authentiq: AuthentiQ, "invoice-data-extractor": InvoiceExtractor, "intelligent-email-processing": EmailProcessing, "arth-ai": ArthAI,
  "roadmap-ai": RoadmapAI, jarvis: Jarvis, naviher: NaviHer, cadence: Cadence, taskly: Taskly, lunaris: Lunaris, dusk: Dusk,
  herizon: Herizon, dhrw: DHRW, crowdfund: CrowdFund, "trustpay-zeropoint": TrustPay, "waterguard-iot-dashboard": WaterGuard,
  "employee-management-system": EmployeeMS,
};

export function MiniVisual({ slug }) {
  const Mini = minis[slug];
  return Mini ? <div className="tile-art"><Mini /></div> : null;
}
