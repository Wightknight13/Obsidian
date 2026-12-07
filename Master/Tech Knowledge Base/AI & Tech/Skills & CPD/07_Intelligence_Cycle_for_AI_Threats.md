# 07 — The Intelligence Cycle Applied to AI Threats

> **Tags:** #intelligence-cycle #PIRs #collection #analysis #dissemination
> **Related:** [[MOC_AI_ThreatIntel_Career]] | [[02_Tooling_and_Platforms]] | [[05_Financial_Sector_Context]]
> **Status:** 🟢 Active

---

## The Intelligence Cycle

The intelligence cycle is the operational framework for all threat intelligence work. Applied to AI threats, each phase has specific considerations that differ from traditional CTI.

```
          ┌─────────────────┐
          │   DIRECTION     │ ← Define requirements
          └────────┬────────┘
                   │
          ┌────────▼────────┐
          │   COLLECTION    │ ← Gather raw data
          └────────┬────────┘
                   │
          ┌────────▼────────┐
          │   PROCESSING    │ ← Normalise, structure
          └────────┬────────┘
                   │
          ┌────────▼────────┐
          │    ANALYSIS     │ ← Produce intelligence
          └────────┬────────┘
                   │
          ┌────────▼────────┐
          │ DISSEMINATION   │ ← Deliver to consumers
          └────────┬────────┘
                   │
          ┌────────▼────────┐
          │    FEEDBACK     │ ← Refine requirements
          └─────────────────┘
```

---

## Phase 1: Direction

**Purpose:** Define what intelligence is needed and why.

### Priority Intelligence Requirements (PIRs) for AI Threats

PIRs are the formal expression of what decision-makers need to know. In FS AI TI, typical PIRs include:

**Strategic PIRs (Board / CISO level):**
- What is the trajectory of AI-enabled threats to the UK financial sector over the next 12–18 months?
- Which nation-state actors have demonstrated AI capabilities relevant to our business model?
- What is the regulatory exposure from AI-enabled incidents at peer institutions?

**Operational PIRs (Head of Threat Intel / Risk):**
- Which AI-enabled fraud typologies are currently active against UK retail banking customers?
- Are there credible indicators of AI supply chain attacks targeting FS AI infrastructure?
- What deepfake and voice cloning capabilities are available to threat actors targeting our sector?

**Tactical PIRs (SOC / Fraud / Engineering):**
- What are the specific IOCs associated with AI-enhanced phishing campaigns targeting FS?
- Which ML model attack techniques require updates to our detection controls?
- What prompt injection patterns are being observed against FS chatbot deployments?

### Intelligence Requirements Management
- Maintain a live PIR register — not a static document
- Map each PIR to a consuming stakeholder and review cadence
- Distinguish between standing requirements (ongoing) and ad-hoc (triggered by events)
- Use Essential Elements of Information (EEIs) to break PIRs into specific, answerable sub-questions

---

## Phase 2: Collection

**Purpose:** Gather raw data to address intelligence requirements.

### Collection Source Categories for AI TI

#### Technical Collection
| Source | AI TI Application |
|---|---|
| Threat feeds (MISP, OTX, commercial) | AI-related IOCs, malware with AI components |
| Shodan / Censys | Exposed AI APIs, model hosting infrastructure |
| VirusTotal | AI-generated malware samples, adversarial payload analysis |
| CVE / NVD | Vulnerabilities in AI frameworks |
| Certificate transparency logs | AI service infrastructure tracking |
| Passive DNS | AI C2 infrastructure, adversarial ML API endpoints |

#### Open Source (OSINT)
| Source | AI TI Application |
|---|---|
| arXiv (cs.CR, cs.LG) | Academic AI attack research — 6–18 month lead indicator |
| GitHub | AI attack tool releases, PoC code for new techniques |
| Hugging Face | Malicious model uploads, poisoned dataset detection |
| Dark web forums | Criminal AI services, AI-enabled fraud tools |
| Paste sites (Pastebin, etc.) | Leaked prompts, jailbreak techniques, model credentials |
| Social media (Twitter/X, Telegram) | Threat actor communications, AI tool announcements |

#### Human Intelligence (HUMINT) Context
| Source | AI TI Application |
|---|---|
| FS-ISAC sharing | Peer institution AI incident sharing |
| CiSP (NCSC) | UK-specific AI threat sharing |
| CREST community | CBEST/TIBER AI TI practitioner insights |
| Vendor briefings | AI security vendor threat research |
| Conference intelligence | DEF CON AI Village, USENIX Security, RSA |

#### Internal Collection
| Source | AI TI Application |
|---|---|
| SOC alerts | AI evasion indicators, anomalous ML API usage |
| Fraud operations | Synthetic identity patterns, deepfake fraud attempts |
| Incident reports | Post-incident AI TTP identification |
| Red team exercises | AI attack technique validation |
| Vendor assessments | AI supply chain risk findings |

### Collection Planning
For each PIR, document:
- Primary sources (most likely to yield relevant data)
- Secondary sources (corroboration)
- Collection frequency
- Collection gaps (what you cannot collect and why)

---

## Phase 3: Processing

**Purpose:** Transform raw data into a form suitable for analysis.

### AI TI Processing Tasks

#### Normalisation
- Convert varied data formats to STIX 2.1
- Tag AI-specific indicators with appropriate ATLAS technique IDs
- Enrich with ATT&CK mappings where applicable
- Apply consistent confidence ratings to all processed data

#### AI TI-Specific Processing Considerations

**Adversarial artifact identification:**
- Malware samples with AI-generated code components
- Adversarial image/audio files as attack payloads
- Synthetic text content in phishing campaigns

**Model-related indicators:**
- Malicious model file hashes (`.pkl`, `.pt`, `.onnx`, `.h5` formats)
- Malicious fine-tuning dataset indicators
- Adversarial example files
- Suspicious AI API endpoints

**NLP processing of threat reports:**
- Entity extraction (actor names, tool names, infrastructure)
- TTP extraction and ATLAS/ATT&CK mapping
- Sentiment and confidence extraction from analyst language

**Caution on AI-assisted processing:**
LLMs are increasingly used to process threat reports at scale. Key risks:
- Hallucination of IOCs or actor attributions that don't exist in the source
- Misattribution of techniques to incorrect actors
- Loss of nuance and qualification from source material

All AI-assisted processing output must be reviewed by a human analyst before use.

---

## Phase 4: Analysis

**Purpose:** Transform processed information into finished intelligence.

### Structured Analytic Techniques for AI TI

#### Analysis of Competing Hypotheses (ACH)
Particularly useful for attribution and capability assessment:
- Hypothesis: "This campaign used AI-generated content" — what evidence supports/contradicts?
- Hypothesis: "This actor has indigenous AI capability vs. commodity tools" — how to distinguish?

#### Key Assumptions Check
AI threat landscape moves fast — explicitly challenge assumptions:
- "Deepfake detection is adequate to protect our call centres" — is this still true?
- "Our fraud model cannot be effectively evaded without white-box access" — evidence?
- "Nation-state actors are more capable than eCrime in AI" — is the gap narrowing?

#### Red Team Analysis
- Challenge your own assessments: what would cause you to be wrong?
- Apply this to AI capability assessments of threat actors in particular — they evolve rapidly

#### Indicator Quality Assessment
For AI-specific indicators, assess:
- **Specificity:** Is this IOC specific to an AI attack, or could it occur benignly?
- **Durability:** AI-generated content IOCs are often low-durability — actors retrain constantly
- **Infrastructure overlap:** Do AI attack IOCs overlap with known actor infrastructure?

### AI TI-Specific Analytical Challenges

**Attribution complexity:**
- AI tools are widely available — capability alone doesn't attribute
- AI-generated content can be designed to mimic other actors (false flag risk)
- Criminal market AI services blur lines between actor categories

**Pace of change:**
- AI capabilities evolve faster than traditional TTPs
- A 6-month-old assessment of an actor's AI capability may be materially outdated
- Confidence degrades faster — build recency into assessments

**Dual-use research:**
- Academic AI attack papers represent both a source and a dilemma
- Publishing capability assessments based on research may assist threat actors

---

## Phase 5: Dissemination

**Purpose:** Deliver finished intelligence to the right audience at the right time.

### Intelligence Product Types for AI TI

| Product Type | Audience | Frequency | Length |
|---|---|---|---|
| Strategic Assessment | CISO, Board, Risk Committee | Quarterly | 3–5 pages |
| Threat Actor Profile (AI focus) | CISO, Head of TI | As needed / quarterly update | 2–4 pages |
| AI Threat Landscape Briefing | Risk, Fraud, Engineering leads | Monthly | 1–2 pages |
| Tactical Flash Report | SOC, Fraud Ops, Engineering | Triggered by events | 1 page |
| IOC Package | SOC, Engineering | Continuous / daily | Structured data |
| CBEST/TIBER Intelligence Package | Red team, Senior leadership | Programme-driven | Detailed |

### Dissemination Principles for AI TI

**Clarity of confidence:**
Always express confidence levels. AI threat assessments are particularly prone to overconfidence due to the novelty of the domain.

**Avoid technical jargon escalation:**
Strategic audiences do not need to understand adversarial ML — they need to understand business risk. Translate accordingly.

**Actionability:**
Every intelligence product should answer: "So what?" and "What should we do differently?"

**Timeliness vs. accuracy trade-off:**
Flash reports on emerging AI techniques may need to go out before full analysis is complete. Be explicit about what is confirmed vs. preliminary.

---

## Phase 6: Feedback

**Purpose:** Improve the intelligence cycle based on consumer input.

### Feedback Mechanisms for AI TI Programmes

- Formal quarterly review of PIR relevance with key stakeholders
- Post-incident intelligence assessment: did our intelligence anticipate this?
- Consumer surveys on product usefulness (keep brief — 3 questions maximum)
- Detection outcome tracking: which AI TI-derived indicators resulted in actual detections?

### Measuring AI TI Programme Effectiveness

| Metric | What It Measures |
|---|---|
| PIR coverage rate | % of PIRs with active collection and regular reporting |
| Intelligence lead time | How far in advance did we identify this threat? |
| Detection contribution rate | % of detections where TI provided early warning |
| Stakeholder satisfaction | Consumer-rated usefulness of products |
| Collection gap rate | % of PIRs where collection is insufficient |
| ATLAS technique coverage | % of relevant ATLAS techniques with active monitoring |

---

## AI-Specific Intelligence Cycle Considerations

### The "AI lead-lag" dynamic
Academic research → Criminal market tooling → Commodity adoption follows a predictable but shortening cycle:
- 2022–2023: 18–24 month lag
- 2024–2025: 6–12 month lag and compressing

Build this into collection planning — academic paper monitoring is a legitimate early-warning collection requirement.

### Adversarial intelligence
Be aware that sophisticated threat actors may attempt to manipulate the intelligence cycle:
- Deliberate false flag operations (misattribution bait)
- Leaking misleading capability information to intelligence communities
- Poisoning open-source threat feeds with false AI-related IOCs

---

*Next: [[08_Regulatory_and_Governance]] → The compliance and governance landscape surrounding AI threat intelligence in FS.*
