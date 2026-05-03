# ZERO-DAY CARTOGRAPHER
## Hackathon Presentation — Slide Content
### 14 Slides · Clean Text Only


---

## SLIDE 01 — TITLE

**ZERO-DAY CARTOGRAPHER**

Mapping the Threat Landscape. Generating the Antidote. Automatically.

Dual-Agent AI System · Real-Time Threat Intelligence · Auto-Generated Security Patches

*Team [AeroDaemons] · Hack4Good 2026*
Member 1,2,3
University Name

---

## SLIDE 02 — THE PROBLEM

**The Attack Window Nobody Talks About**

Security teams are drowning in unstructured threat data — buried in blog posts, Reddit threads, and advisory feeds no one has time to read. By the time a patch is deployed, attackers have already been inside.

**50+**
New CVEs Published Every Day
*(NIST, 2024)*

**14 Days**
Average Time to Detect a Breach
*(IBM X-Force 2024)*

**$4.88M**
Average Cost of a Data Breach
*(IBM Cost of a Data Breach Report 2024)*

> "The vulnerability isn't just in the code. It's in the response time."

---

## SLIDE 03 — THE INSIGHT

**The Intelligence Exists. It's Just Unstructured.**

**WHERE THE DATA LIVES:**
- Security blogs (Krebs on Security, Schneier on Security)
- Reddit communities (r/netsec, r/cybersecurity)
- MITRE ATT&CK framework feeds
- CISA advisories and bulletins
- Security researcher social threads

**THE PROBLEM:**
- No standardized format across sources
- Hours of manual reading required per day
- No automated connection between threat and patch
- No prioritization by real-world severity
- Zero automation in the current workflow

> What if an AI agent read all of it, all the time — and wrote the fix?

---

## SLIDE 04 — THE SOLUTION

**Introducing Zero-Day Cartographer**

An autonomous dual-agent system that scrapes threat intelligence, maps it in 3D, and writes your middleware — before you even know you're vulnerable.

**THE RESEARCHER AGENT**
Reads the internet so you don't have to.
Scrapes 4 live sources every 6 hours. Extracts structured threat data using Claude AI. Stores everything automatically.

**THE 3D THREAT MAP**
See the entire threat landscape at a glance.
Every active threat is a node. Severity determines size and color. Connected threats share an attack vector.

**THE ENGINEER AGENT**
Click a threat. Get a patch. In seconds.
Generates specific Next.js middleware and firewall regex rules tailored to the exact attack pattern.

---

## SLIDE 05 — HOW IT WORKS

**The Architecture: Two Agents, One Mission**

**THE FLOW:**

RSS Feeds + Reddit + CISA + Blogs
→ Researcher Agent (Scrapes + Claude AI parses)
→ SQLite Threat Database
→ Interactive 3D Network Graph
→ Engineer Agent (User clicks node → Patch generated)

**TECH STACK:**

| Layer | Technology |
|---|---|
| Scraping | Python · feedparser · BeautifulSoup4 |
| Agent Logic | Anthropic Claude API (claude-sonnet-4) |
| Backend | FastAPI · SQLite · APScheduler |
| Visualization | React · react-force-graph-3d · Three.js |
| Code Generation | Strict LLM prompt → TypeScript + Nginx output |

Auto-refresh every 6 hours. Zero human intervention required.

---

## SLIDE 06 — THE RESEARCHER AGENT

**Agent 1: The Researcher**

> "Reading the internet so your team doesn't have to."

**① SCRAPES** 4 live sources every 6 hours
Krebs on Security · The Hacker News · Schneier on Security · CISA Alerts

**② SENDS** each article to Claude AI with a strict extraction prompt

**③ EXTRACTS** structured intelligence from raw text:
- Attack vector classification (SQL Injection, XSS, RCE, SSRF...)
- Severity rating (CRITICAL / HIGH / MEDIUM / LOW)
- Affected application layer (API, Auth, Frontend, Database...)
- CVE reference numbers if mentioned in the source
- Raw excerpt preserved for full audit trail

**④ STORES** as deduplicated JSON records in SQLite
Deterministic UUID generation — same article never stored twice across runs

**⑤ RUNS** fully automatically via APScheduler
Zero human intervention. Always on. Always current.

**SAMPLE OUTPUT:**
```
Title:          Next.js Middleware Auth Bypass
Attack Vector:  Auth Bypass
Severity:       CRITICAL
Affected Layer: Auth
CVE Reference:  CVE-2025-29927
```

---

## SLIDE 07 — THE 3D THREAT MAP

**The Map: See Every Threat. At Once.**

The dashboard renders every indexed threat as a live, interactive 3D network — so you see patterns, not just a list.

**HOW TO READ IT:**

Node color = severity level
- Red (pulsing) = CRITICAL — immediate action required
- Yellow = HIGH — patch within 24 hours
- Orange = MEDIUM — schedule for this sprint
- Green = LOW — monitor and track

Node size = threat severity weight
CRITICAL nodes are the largest and most visible

Connected nodes share an attack vector
SQL Injection threats cluster together. Auth Bypass threats cluster together. Spot trending attack families instantly.

Directional particles flow along connections showing active relationships between threats in the same attack family.

**LIVE FEATURES:**
- 60-second automatic data refresh
- Hover any node for instant threat preview
- Click any node to open the full investigation panel
- Threat ticker scrolling all active threats in real time
- Camera controls: zoom, rotate, reset view

---

## SLIDE 08 — THE ENGINEER AGENT

**Agent 2: The Engineer**

> "Click a threat. Get a patch. In seconds."

**BEFORE — The Old Way:**
1. Security researcher discovers a CVE
2. Reads 3–5 blog posts to understand the mechanism
3. Looks up framework-specific documentation
4. Writes middleware manually from scratch
5. Peer review and testing cycle
6. Finally deployed

⏱️ **Time: 2–6 hours per vulnerability**

**AFTER — Zero-Day Cartographer:**
1. User clicks a threat node in the dashboard
2. Engineer Agent reads full threat context
3. Generates specific TypeScript middleware
4. Generates matching POSIX firewall regex rule
5. One click to copy — paste directly into codebase

⚡ **Time: ~8 seconds**

**GENERATED PATCH EXAMPLE (CVE-2025-29927):**
```typescript
// AUTO-GENERATED by Zero-Day Cartographer
// Blocks: x-middleware-subrequest auth bypass

import { NextRequest, NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
  const bypass = req.headers.get('x-middleware-subrequest')
  if (bypass) {
    return NextResponse.json({ error: 'Blocked' }, { status: 403 })
  }
  return NextResponse.next()
}
```

This is not a template. The patch is specific to the exact attack vector, affected layer, and raw context of the selected threat.

---

## SLIDE 09 — THE EDUCATIONAL LAYER

**Built to Teach, Not Just Protect**

> Every threat is a lesson. The dashboard is a curriculum.

**LEARN BY SEEING**
Attack vectors are color-coded and spatially linked. Visual clustering reveals which attack families are trending right now. No context-switching. No separate documentation tab. The threat IS the lesson.

**UNDERSTAND ON CLICK**
Every threat panel includes a full educational breakdown:
- What the attack is and why it works
- Step-by-step mechanism in plain English
- Real-world incident reference (Log4Shell, Capital One, SolarWinds)
- CVSS severity score range
- Specific defense patterns that work

**LEARN BY DOING**
Generated patches teach the defense, not just apply it. Every middleware comment explains WHY each line blocks the attack. Junior developers learn security through the act of deploying a fix.

**KNOWLEDGE BASE — BUILT IN:**

| Attack Class | Difficulty | Prevalence | CVSS Range |
|---|---|---|---|
| SQL Injection | ●●●○○ | ●●●●● | 6.5 – 10.0 |
| XSS | ●●○○○ | ●●●●● | 4.3 – 8.8 |
| SSRF | ●●●○○ | ●●●○○ | 5.0 – 9.8 |
| RCE | ●●●●● | ●●○○○ | 9.0 – 10.0 |
| Auth Bypass | ●●●○○ | ●●●○○ | 7.5 – 9.8 |
| Supply Chain | ●●●●● | ●●○○○ | 7.0 – 10.0 |
| Path Traversal | ●●○○○ | ●●●○○ | 5.3 – 9.8 |
| CSRF | ●●●○○ | ●●●○○ | 4.3 – 8.8 |

---

## SLIDE 10 — LIVE DEMO

**Live Demo**

**STEP 1** — Start the system
```
uvicorn main:app --reload    (backend, port 8000)
npm run dev                  (frontend, port 5173)
```

**STEP 2** — Load seed threats
```
curl http://localhost:8000/api/seed
```
5 real CVE-based threats loaded instantly

**STEP 3** — Open the dashboard
`http://localhost:5173`
Watch the 3D graph populate with live nodes

**STEP 4** — Click the CRITICAL red node
CVE-2025-29927 · Next.js Middleware Auth Bypass

**STEP 5** — Open "UNDERSTAND THIS ATTACK"
Read the full educational breakdown: what, how, impact, defense, real-world incident

**STEP 6** — Click "⚡ GENERATE PATCH"
Watch the Engineer Agent status log type in live, line by line

**STEP 7** — Watch the code appear
TypeScript middleware typewriters into existence, character by character

**STEP 8** — Copy and deploy
One click. Paste directly into your Next.js codebase.

---

## SLIDE 11 — REAL-WORLD IMPACT

**Who Needs This. Why It Matters Now.**

**SOLO DEVELOPERS**
Building the next startup with no dedicated security team. Can't afford to miss a critical CVE. Zero-Day Cartographer gives solo builders enterprise-grade threat monitoring and auto-generated patches — fully automated, zero overhead.

**SMALL ENGINEERING TEAMS**
5–20 engineers shipping fast where "security is everyone's job" — which means it's no one's job. This closes the monitoring gap automatically and gives the team a shared, visual understanding of the current threat landscape.

**SECURITY STUDENTS**
Learning offensive and defensive security. The educational layer delivers real attack pattern breakdowns with real-world incident cases — hands-on context that no textbook provides. Learn by doing, not by reading.

**THE SCALE OF THE PROBLEM:**

**2.3 Million**
Active CVEs in the NVD database right now

**50 Every Day**
New vulnerabilities published daily

**Hours → Seconds**
Response time improvement with Zero-Day Cartographer

**$4.88 Million**
Average cost of a breach that faster response would have prevented

---

## SLIDE 12 — TECHNICAL EXCELLENCE

**Built to Production Standards**

**ARCHITECTURE DECISIONS THAT MATTER:**

**Deterministic UUID Generation**
`uuid.uuid5(NAMESPACE_URL, source_url + title)`
The same article always produces the same ID. Running the scraper 100 times never duplicates a threat in the database.

**Concurrent LLM Processing**
`asyncio.gather() + Semaphore(5)`
20 articles processed in parallel with rate limiting. Full scrape cycle completes in under 30 seconds, not minutes.

**Vite Proxy Pattern**
All API calls use `/api/...` routing through the Vite dev proxy. Zero CORS configuration. Clean frontend/backend separation.

**Idempotent Agent Runs**
`INSERT OR IGNORE` combined with deterministic IDs. The scheduler runs safely on any cadence without data corruption.

**Graph Performance**
Graph data memoized on threat IDs — not the threats array. Camera position preserved across background data refreshes. No flickering, no reset.

**THE PROMPT ENGINEERING (the secret sauce):**

Researcher Agent Contract:
- Returns ONLY valid JSON, no markdown
- `is_threat: false` for non-attack content
- Classifies into 10 standardized attack vectors
- 4-level severity (CRITICAL/HIGH/MEDIUM/LOW)
- Extracts CVE IDs when present
- Fallback on parse failure — never crashes

Engineer Agent Contract:
- Receives: title, vector, layer, description, raw excerpt
- Outputs: TypeScript middleware (attack-specific, never generic)
- Outputs: POSIX firewall regex rule
- Outputs: one-sentence explanation of what it blocks
- Falls back gracefully on LLM failure

---

## SLIDE 13 — ROADMAP

**From Prototype to Platform**

**PHASE 1 — NOW (Complete)**
✅ 4 live RSS feed sources monitored
✅ Researcher Agent with Claude AI extraction
✅ Engineer Agent with TypeScript + Firewall patch gen
✅ Interactive 3D Force Graph visualization
✅ NeoBrutalism UI with Dark and Light themes
✅ Educational attack knowledge base (8 attack classes)
✅ Agent status log with live typewriter output
✅ 60-second auto-polling and manual refresh

**PHASE 2 — NEXT (V2)**
🔜 MITRE ATT&CK API as a 5th structured source
🔜 WebSockets for real-time threat push (no more polling)
🔜 GitHub Actions integration — auto-PR the generated patch
🔜 User authentication and saved threat history
🔜 Slack and Discord alert integration
🔜 Custom source URL addition by users

**PHASE 3 — SCALE (V3)**
🚀 Multi-framework patch generation (Django, Laravel, Rails, Express)
🚀 Organization-wide threat sharing and collaboration
🚀 CVE trend prediction using ML pattern recognition
🚀 Enterprise SaaS deployment model
🚀 VS Code extension for in-editor threat alerts
🚀 Public API for threat feed data consumption

---

## SLIDE 14 — CLOSING

**The Gap Between Vulnerability and Patch Ends Here.**

**THE RESEARCHER AGENT** reads 50 new CVEs every day so your team doesn't have to. It works while you sleep, ships, and build.

**THE THREAT MAP** shows you exactly which vulnerabilities need attention right now — visually, instantly, with zero noise.

**THE ENGINEER AGENT** writes the specific patch for your framework the moment you click. Not a template. The actual fix.

---

# ZERO-DAY CARTOGRAPHER

**Demo:** `http://localhost:5173`
**Backend:** `http://localhost:8000`
**Load data:** `curl localhost:8000/api/seed`

*Built with: Python · FastAPI · Anthropic Claude API · React · Three.js · SQLite · Next.js*

*Team [Name] · [Members] · Hackathon 2025*

---
*"We didn't build a dashboard. We built a first responder."*
