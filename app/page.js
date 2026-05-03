'use client';
import { useEffect, useState, useRef } from 'react';
import usePresentationStore from '@/lib/store/usePresentationStore';
import ThemeWrapper from '@/components/core/ThemeWrapper';
import SlideWrapper from '@/components/slides/SlideWrapper';
import TitleSlide from '@/components/slides/TitleSlide';
import ContentSlide from '@/components/slides/ContentSlide';
import GridSlide from '@/components/slides/GridSlide';
import MetricSlide from '@/components/slides/MetricSlide';
import SplitCodeSlide from '@/components/slides/SplitCodeSlide';
import ImpactSlide from '@/components/slides/ImpactSlide';
import Navigation from '@/components/controls/Navigation';
import ThemeSwitcher from '@/components/controls/ThemeSwitcher';

const presentationData = [
  {
    id: 'slide-1',
    type: 'title',
    title: 'ZERO-DAY CARTOGRAPHER',
    subtitle: 'Mapping the Threat Landscape. Generating the Antidote. Automatically.',
    author: 'Team AeroDaemons · University of Lucknow',
    members: 'Ayush Raman · Vasudev Sarraf · Yameena Abbas',
    college: ''
  },
  {
    id: 'slide-2',
    type: 'metric',
    title: 'The Attack Window Nobody Talks About',
    items: [
      '50+ New CVEs Published Every Day',
      '14 Days Average Time to Detect a Breach',
      '$4.88M Average Cost of a Data Breach',
      '"The vulnerability isn\'t just in the code. It\'s in the response time."'
    ]
  },
  {
    id: 'slide-3',
    type: 'grid',
    title: "The Intelligence Exists. It's Just Unstructured.",
    items: [
      'WHERE DATA LIVES: **Security blogs**, **Reddit**, MITRE ATT&CK, **CISA**',
      'THE PROBLEM: No standardized format, manual reading, **zero automation**',
      'THE INSIGHT: What if an AI agent **read all of it**, all the time — and **wrote the fix**?'
    ]
  },
  {
    id: 'slide-4',
    type: 'grid',
    title: 'Introducing Zero-Day Cartographer',
    items: [
      'RESEARCHER AGENT: Reads the internet. Scrapes **4 live sources** every **6 hours**.',
      '3D THREAT MAP: See the **entire threat landscape** at a glance.',
      'ENGINEER AGENT: Click a threat. **Get a patch. In seconds.**'
    ]
  },
  {
    id: 'slide-5',
    type: 'grid',
    title: 'How It Works: Two Agents, One Mission',
    items: [
      'FLOW: RSS + Blogs → Researcher Agent → SQLite → **3D Graph** → Engineer Agent → **Patch**',
      'TECH STACK: **Python**, **Claude AI**, **FastAPI**, **React**, **Three.js**',
      'AUTONOMY: Auto-refresh every 6 hours. **Zero human intervention required.**'
    ]
  },
  {
    id: 'slide-6',
    type: 'grid',
    title: 'Agent 1: The Researcher',
    items: [
      'SCRAPES: **4 live sources** every 6 hours',
      'EXTRACTS: structured intelligence (Vector, Severity, Layer, CVE) using **Claude AI**',
      'STORES: as deduplicated **JSON records** in SQLite',
      'RUNS: fully **automatically** via APScheduler'
    ]
  },
  {
    id: 'slide-7',
    type: 'grid',
    title: 'The Map: See Every Threat. At Once.',
    items: [
      'VISUALS: Node color = **Severity level** (Red=Critical, Yellow=High)',
      'WEIGHTS: Node size = **Threat severity weight**',
      'CLUSTERING: Connected nodes share an **attack vector** (e.g. SQL Injection)',
      'LIVE FEATURES: **60-second auto-refresh**, hover for preview, **threat ticker**'
    ]
  },
  {
    id: 'slide-8',
    type: 'split_code',
    title: 'Agent 2: The Engineer',
    items: [
      'THE OLD WAY: Read blogs, lookup docs, write manually (**2-6 hours**)',
      'THE NEW WAY: User clicks a threat → Agent reads context → Generates patch (**~8 secs**)',
      'OUTPUT: TypeScript middleware and POSIX firewall regex rule specific to the **exact attack**.'
    ]
  },
  {
    id: 'slide-9',
    type: 'grid',
    title: 'Built to Teach, Not Just Protect',
    items: [
      'LEARN BY SEEING: Visual clustering reveals **trending attack families**',
      'UNDERSTAND ON CLICK: Full **educational breakdown** (what, how, real-world incidents)',
      'LEARN BY DOING: Generated patches **teach the defense** mechanism',
      'KNOWLEDGE BASE: Built-in knowledge for **8+ Attack Classes**'
    ]
  },
  {
    id: 'slide-10',
    type: 'grid',
    title: 'Live Demo Workflow',
    items: [
      '1. START: Run backend (**FastAPI**) and frontend (**React**)',
      '2. SEED: Load seed threats (**CVEs**)',
      '3. OBSERVE: Watch the **3D graph** populate with live nodes',
      '4. INVESTIGATE: Click the **CRITICAL** red node to view threat breakdown',
      '5. REMEDIATE: Click **GENERATE PATCH** and deploy directly to codebase'
    ]
  },
  {
    id: 'slide-11',
    type: 'grid',
    title: 'Who Needs This. Why It Matters Now.',
    items: [
      'SOLO DEVELOPERS: Enterprise-grade monitoring with **zero overhead**',
      'SMALL TEAMS: Closes the monitoring gap **automatically**',
      'SECURITY STUDENTS: Learn offensive & defensive security with **hands-on context**',
      '2.3M+ Active CVEs Tracked Globally'
    ]
  },
  {
    id: 'slide-12',
    type: 'grid',
    title: 'Built to Production Standards',
    items: [
      'UUIDs: **Deterministic UUIDs** to prevent duplicates',
      'CONCURRENCY: Concurrent LLM Processing (**20 parallel articles**)',
      'ROUTING: **Vite Proxy Pattern** for clean API routing',
      'PROMPTING: **Strict contracts** for Researcher & Engineer Agents'
    ]
  },
  {
    id: 'slide-13',
    type: 'grid',
    title: 'Roadmap: From Prototype to Platform',
    items: [
      'NOW: 4 live sources, **Claude AI** extraction, **3D Graph**, Patch Gen',
      'NEXT: **WebSockets**, GitHub Actions auto-PR, **Slack/Discord** alerts',
      'SCALE: **Multi-framework** support, Organization threat sharing, **ML prediction**'
    ]
  },
  {
    id: 'slide-14',
    type: 'grid',
    title: 'The Trust Factor: Why CISOs Will Buy This',
    items: [
      'An exoskeleton for engineers, **not a replacement**.',
      'PRIVACY-FIRST: Powered entirely by **local models** (Ollama + Qwen), meaning proprietary architecture data **never leaves** the local network.',
      'GLASS BOX TRANSPARENCY: The **3D UI** visually proves the AI\'s logic before any code is deployed.',
      'HUMAN-IN-THE-LOOP GUARDRAILS: Prompts enforce conservative, non-destructive changes. Generated code is always annotated with **source context** and test suggestions for **human review**.'
    ]
  },
  {
    id: 'slide-15',
    type: 'grid',
    title: 'The Blockchain Evolution',
    items: [
      'Moving from blind trust to **cryptographic verification**.',
      'IMMUTABLE AUDIT TRAIL: Every patch generated by the Engineer Agent and deployed by a human is **cryptographically hashed** and committed to a private ledger.',
      'AI INTEGRITY VERIFICATION: Prevents "prompt poisoning" by anchoring the LLM\'s state and system instructions to the **blockchain**.',
      'DECENTRALIZED INTELLIGENCE: Anonymized threat signatures can be broadcasted via smart contracts, creating a **global, self-vaccinating network**.'
    ]
  },
  {
    id: 'slide-16',
    type: 'grid',
    title: 'Core Use Cases',
    items: [
      'Where Arachne-Net dominates the enterprise.',
      'LIVE SOC OPERATIONS: Drastically reduces **mean time to remediate (MTTR)** by eliminating manual data translation.',
      'DEVSECOPS AUTOMATION: Prevents **repeated manual mitigations** across different engineering teams.',
      'ATTACKER DISRUPTION: Faster, consistent mitigations directly reduce **attacker dwell time** and overall breach cost.'
    ]
  },
  {
    id: 'slide-17',
    type: 'impact',
    title: 'The Gap Ends Here.',
    subtitle: 'Researcher Agent reads. Threat Map visualizes. Engineer Agent patches.',
    author: 'Team AeroDaemons · University of Lucknow'
  }
];

export default function PresentationApp() {
  const { currentSlide, setTotalSlides } = usePresentationStore();
  const [mounted, setMounted] = useState(false);
  const prevSlideRef = useRef(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setTotalSlides(presentationData.length);
    setMounted(true);
  }, [setTotalSlides]);

  useEffect(() => {
    setDirection(currentSlide > prevSlideRef.current ? 1 : -1);
    prevSlideRef.current = currentSlide;
  }, [currentSlide]);

  if (!mounted) return null;

  const currentSlideData = presentationData[currentSlide];

  const renderSlideContent = () => {
    switch (currentSlideData.type) {
      case 'title':
        return <TitleSlide {...currentSlideData} />;
      case 'metric':
        return <MetricSlide {...currentSlideData} />;
      case 'grid':
        return <GridSlide {...currentSlideData} />;
      case 'split_code':
        return <SplitCodeSlide {...currentSlideData} />;
      case 'impact':
        return <ImpactSlide {...currentSlideData} />;
      case 'content':
      default:
        return <ContentSlide {...currentSlideData} />;
    }
  };

  return (
    <ThemeWrapper>
      <ThemeSwitcher />

      <SlideWrapper slideKey={currentSlideData.id} direction={direction}>
        {renderSlideContent()}
      </SlideWrapper>

      <Navigation />
    </ThemeWrapper>
  );
}
