# 01 — Core Skills for AI Threat Intelligence

> **Tags:** #skills #threat-intel #AI #adversarial-ml
> **Related:** [[MOC_AI_ThreatIntel_Career]] | [[00_Career_Overview]] | [[02_Tooling_and_Platforms]]
> **Status:** 🟢 Active

---

## Skill Architecture Overview

AI Threat Intelligence requires a layered skill set. Unlike pure threat intel or pure AI roles, this specialism demands **breadth across three domains** rather than deep expertise in one:

```
┌─────────────────────────────────────────────┐
│         AI THREAT INTELLIGENCE              │
│                                             │
│  ┌───────────────┐  ┌────────────────────┐  │
│  │  Threat Intel │  │   AI / ML Literacy │  │
│  │  Foundations  │  │   & Attack Surface │  │
│  └───────┬───────┘  └─────────┬──────────┘  │
│          │                    │              │
│          └────────┬───────────┘              │
│                   │                          │
│        ┌──────────▼──────────┐               │
│        │  Domain Context     │               │
│        │  (FS / Regulated)   │               │
│        └─────────────────────┘               │
└─────────────────────────────────────────────┘
```

---

## Tier 1: Threat Intelligence Foundations

These are non-negotiable. Without these, you are not a threat intelligence professional.

### Intelligence Analysis
- Applying structured analytic techniques (SATs): ACH, key assumptions check, red team analysis
- Distinguishing between raw data, information, and finished intelligence
- Calibrated uncertainty — communicating confidence levels (HIGH/MEDIUM/LOW or probabilistic)
- Source evaluation: reliability and credibility assessment

### Adversary Tracking
- Understanding threat actor profiling: motivations, capabilities, infrastructure, TTPs
- Diamond Model of Intrusion Analysis
- MITRE ATT&CK framework — fluency, not just awareness
- Kill Chain methodology (Lockheed Martin) and its limitations
- Tracking infrastructure: passive DNS, WHOIS, certificate transparency logs

### Intelligence Cycle
- Direction → Collection → Processing → Analysis → Dissemination → Feedback
- Writing intelligence requirements (PIRs, SIRs, EEIs)
- Producing tiered intelligence products: strategic, operational, tactical
- Measuring intelligence programme effectiveness

### OSINT & Collection
- Surface, deep, and dark web collection
- Social media intelligence (SOCMINT) — platform-specific tradecraft
- Technical collection: Shodan, Censys, VirusTotal, URLhaus, threat feeds
- OPSEC during collection — avoiding tipping off adversaries

---

## Tier 2: AI / ML Literacy and Attack Surface

You do not need to build ML models. You need to understand them well enough to reason about their security properties.

### Machine Learning Fundamentals
- Supervised, unsupervised, and reinforcement learning — concepts only
- Training data, model weights, inference — the pipeline at a high level
- Common model types: neural networks, transformers, decision trees, gradient boosting
- What "fine-tuning" means and why it matters for security
- The difference between a model, an API, and a hosted service

### AI Attack Taxonomy
Master the MITRE ATLAS categories:

| Attack Type | Description |
|---|---|
| **Evasion** | Crafting inputs that cause a model to misclassify (adversarial examples) |
| **Poisoning** | Corrupting training data to degrade or backdoor a model |
| **Model Inversion** | Extracting training data from model outputs |
| **Membership Inference** | Determining whether a specific record was in training data |
| **Model Extraction / Stealing** | Reconstructing a proprietary model via API queries |
| **Prompt Injection** | Hijacking LLM behaviour via malicious input (direct or indirect) |
| **Jailbreaking** | Bypassing safety guardrails of LLMs |
| **Data Exfiltration via LLM** | Using model output to leak sensitive context |
| **Backdoor / Trojan Attacks** | Embedding hidden behaviours triggered by specific inputs |

### LLM-Specific Security
- OWASP LLM Top 10 (2025 edition) — know all 10, not just the top 3
- Prompt injection: direct (user input) vs indirect (via retrieved content / RAG poisoning)
- Agentic AI risks: autonomous tool use, permission escalation, uncontrolled side effects
- Multi-modal attack surfaces: image, audio, document inputs to LLMs
- Supply chain risks: open-source model weights, Hugging Face, malicious fine-tunes

### AI Infrastructure Security
- MLOps pipeline attack surfaces: data lakes, model registries, feature stores
- API security for AI services: rate limiting, authentication, output filtering
- Container and GPU infrastructure specific risks
- Dependency risks in AI frameworks (PyTorch, TensorFlow, Hugging Face Transformers)

---

## Tier 3: Financial Services Domain Context

Generic CTI skills applied without sector context produce low-value intelligence. FS context is a force multiplier.

### Financial Threat Landscape
- Payment fraud typologies: authorised push payment (APP), card-not-present, account takeover
- Synthetic identity fraud — AI's most immediate impact on FS fraud
- Deepfake-enabled fraud: CEO impersonation, voice cloning for authorisation bypass
- Insider threat in FS: privileged access, trading manipulation, data exfiltration
- Third-party / supply chain risk in FS: critical service providers, payment processors

### Regulatory Literacy
- FCA/PRA expectations: Consumer Duty, operational resilience, model risk management
- PRA SS1/23: supervisory statement on AI and ML — know the key provisions
- DORA: ICT risk, threat intelligence obligations, TLPT requirements
- UK GDPR / Data Protection Act 2018: AI training data, automated decision-making
- EU AI Act: high-risk AI system classification (credit scoring, fraud detection)

### FS-Specific Threat Actor Behaviour
- Nation-state targeting of financial infrastructure (Lazarus Group / DPRK, APT38)
- eCrime groups targeting FS: FIN7, Scattered Spider, TA505
- Ransomware impact on FS operational continuity
- AI-enabled financial crime: money laundering, market manipulation

---

## Tier 4: Technical and Engineering Skills

These are differentiators, not entry requirements. Build them progressively.

### Programming / Scripting
- **Python** — essential: API calls, data parsing, automation, basic ML interaction
- **Regular expressions** — for IOC extraction, log parsing
- **YARA / Sigma** — rule writing for detection
- **SQL / KQL** — querying threat data and SIEM logs
- **Bash** — scripting and automation in Linux environments

### Threat Intelligence Platforms & Engineering
- MISP: ingestion, tagging, correlation, galaxy clusters
- OpenCTI: graph-based intelligence management
- STIX 2.1 / TAXII 2.1: structured threat information exchange
- Threat feed management: commercial and open-source integration
- Automation: n8n, Shuffle, XSOAR playbooks for TI enrichment

### Data Analysis
- Working with large structured/unstructured datasets
- Visualisation: Maltego for link analysis, network graph tools
- Basic NLP: entity extraction from unstructured text (threat reports, paste sites)
- Statistical literacy: understanding base rates, false positive rates, Bayesian reasoning

---

## Soft Skills That Are Actually Hard

These are chronically underrated and routinely separate strong analysts from great ones:

| Skill | Why It Matters in AI TI |
|---|---|
| **Written communication** | Intelligence products are only as good as their readability. Board-level briefings require precision. |
| **Sceptical thinking** | AI-generated threat reports are increasingly common — and increasingly unreliable. Critical evaluation is essential. |
| **Cross-functional translation** | You will brief data scientists, fraud teams, compliance officers, and CISOs. Each needs a different version of the same intelligence. |
| **Curiosity** | AI threat landscape moves fast. Intrinsic motivation to stay current is the most durable skill. |
| **Stakeholder management** | Intelligence requirements come from many directions. Managing them without over-committing is an art. |
| **Ethical reasoning** | AI threat research involves dual-use knowledge. Knowing where the lines are matters. |

---

## Skill Gap Self-Assessment

Use this to identify your development priorities:

| Skill Area | 1 (Awareness) | 2 (Working Knowledge) | 3 (Practitioner) | 4 (Expert) |
|---|---|---|---|---|
| Intelligence cycle | | | | |
| MITRE ATT&CK | | | | |
| Adversarial ML concepts | | | | |
| LLM security (OWASP) | | | | |
| MITRE ATLAS | | | | |
| MISP / OpenCTI | | | | |
| Python scripting | | | | |
| FS regulatory context | | | | |
| Threat actor tracking | | | | |
| Written intelligence production | | | | |

---

*Next: [[02_Tooling_and_Platforms]] → The platforms and tools that operationalise these skills.*
