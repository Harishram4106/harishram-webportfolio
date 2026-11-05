import { siChartdotjs, siClaude, siDart, siDocker, siEthereum, siEthers, siExpress, siFastapi, siFirebase, siFlutter, siGit, siGithub, siHtml5, siJavascript, siModelcontextprotocol, siMongodb, siNextdotjs, siNodedotjs, siOpenjdk, siPostgresql, siPrisma, siPython, siReact, siSolidity, siSpacy, siSqlite, siSupabase, siTailwindcss, siTypescript } from "simple-icons";
import { Binary, Blocks, Bot, Boxes, Braces, Brain, BrainCircuit, CalendarCheck, Clock, Cloud, CloudCog, Code, Cpu, Database, FileCode2, FileSearch, Flag, Globe, Hammer, Hash, Languages, Layers, Lightbulb, MessageSquare, MessagesSquare, Network, Presentation, Puzzle, Receipt, Server, ShieldCheck, Shuffle, Smartphone, Sparkles, UserCog, Users, WandSparkles, Webhook, Workflow, Zap } from "lucide-react";

// Official logos (Simple Icons) where a product has one.
const brands = {
  Python: siPython, JavaScript: siJavascript, TypeScript: siTypescript, Java: siOpenjdk, Dart: siDart, HTML: siHtml5,
  FastAPI: siFastapi, "Node.js": siNodedotjs, "Express.js": siExpress, Prisma: siPrisma, Docker: siDocker,
  React: siReact, "Next.js": siNextdotjs, "React Native": siReact, "Tailwind CSS": siTailwindcss, Flutter: siFlutter, "Chart.js": siChartdotjs,
  PostgreSQL: siPostgresql, SQLite: siSqlite, MongoDB: siMongodb, Firebase: siFirebase, Supabase: siSupabase,
  Ethereum: siEthereum, Solidity: siSolidity, "ethers.js": siEthers, Git: siGit, GitHub: siGithub,
  Claude: siClaude, MCP: siModelcontextprotocol, spaCy: siSpacy,
};

// Line icons (Lucide) for concepts, brands without a logo in the set, soft skills and group headers.
const lines = {
  "Artificial Intelligence": Brain, "Machine Learning": BrainCircuit, "Generative AI": Sparkles, LLMs: MessagesSquare, RAG: FileSearch,
  "Prompt Engineering": WandSparkles, "Agentic AI": Bot, NLP: Languages, "OpenAI API": Zap, "AWS Bedrock": Cloud, Presidio: ShieldCheck,
  "Invoice Processing": Receipt, SQL: Database, "REST APIs": Webhook, "API Design": Braces, "Back-End Development": Server,
  "Full-Stack Development": Layers, AWS: Cloud, "Cloud Computing": CloudCog, "Internet of Things": Cpu, Blockchain: Blocks,
  "Smart Contracts": FileCode2, Web3: Globe, Hardhat: Hammer, "Systems Design": Network, "Data Structures": Binary,
  "Object-Oriented Programming": Boxes, "Software Development": Code, Slack: Hash,
  Communication: MessageSquare, Presentation, Leadership: Flag, "People Management": UserCog, Teamwork: Users,
  "Problem Solving": Puzzle, "Critical Thinking": Lightbulb, "Time Management": Clock, Adaptability: Shuffle, "Event Organisation": CalendarCheck,
  "group:AI & LLMs": Brain, "group:Languages": Code, "group:Backend & APIs": Server, "group:Frontend & Mobile": Smartphone,
  "group:Data & Cloud": Database, "group:Web3": Blocks, "group:Engineering": Workflow,
};

// Brand colour for a skill, or undefined for line icons. Near-black logos (Next.js, GitHub…) fall back to light so they stay visible.
export function brandColor(name) {
  const hex = brands[name]?.hex;
  if (!hex) return undefined;
  const n = parseInt(hex, 16);
  const luminance = (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  return luminance < 0.28 ? "#e8edf1" : `#${hex}`;
}

export function SkillIcon({ name, className = "skill-icon" }) {
  const brand = brands[name];
  if (brand) return <svg className={`${className} is-brand`} viewBox="0 0 24 24" aria-hidden="true"><path d={brand.path} /></svg>;
  const Line = lines[name];
  return Line ? <Line className={className} aria-hidden="true" strokeWidth={1.75} /> : null;
}
