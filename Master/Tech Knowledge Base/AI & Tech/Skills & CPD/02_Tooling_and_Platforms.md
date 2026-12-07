 02 — Tooling and Platforms for AI Threat Intelligence

> **Tags:** #tooling #MISP #STIX #threat-intel #AI-security
> **Related:** [[MOC_AI_ThreatIntel_Career]] | [[01_Core_Skills]] | [[07_Intelligence_Cycle_for_AI_Threats]]
> **Status:** 🟢 Active

---

## Tooling Landscape Overview

AI Threat Intelligence draws from three distinct tooling ecosystems:

1. **Traditional CTI platforms** — intelligence management, sharing, and enrichment
2. **AI/ML security tools** — model testing, adversarial analysis, LLM security
3. **AI-assisted intel tools** — using AI to accelerate intelligence workflows

Each is addressed below. Tool selection in practice depends on your organisation's existing stack, budget, and use case — this note covers the landscape, not a single prescribed stack.

---

## 1. Threat Intelligence Platforms (TIPs)

### MISP (Malware Information Sharing Platform)
- **Type:** Open-source TIP
- **Use:** Structured storage, correlation, and sharing of threat indicators and events
- **Key features:** Galaxy clusters (threat actors, TTPs), STIX export, feed ingestion, correlation engine
- **AI TI application:** Tag and correlate AI-specific indicators (malicious model files, adversarial payload hashes, AI-related infrastructure IOCs)
- **FS relevance:** Widely used in ISAC sharing communities (FS-ISAC, CiSP in UK)
- **URL:** https://www.misp-project.org

### OpenCTI
- **Type:** Open-source intelligence management platform
- **Use:** Graph-based knowledge management of threats, actors, campaigns, TTPs
- **Key features:** STIX 2.1 native, ATT&CK/ATLAS integration, connector ecosystem
- **AI TI application:** Model adversarial campaign tracking, linking AI TTPs to threat actors
- **Differentiator vs MISP:** Better for strategic/operational intel; MISP better for tactical IOC management
- **URL:** https://opencti.io

### Recorded Future
- **Type:** Commercial TIP and threat intelligence service
- **Use:** Automated collection, AI-driven analysis, risk scoring, dark web monitoring
- **AI TI application:** Has dedicated AI threat research and model-specific risk coverage
- **FS relevance:** Used by major UK banks; strong financial sector threat coverage
- **Cost:** Enterprise pricing (significant)

### Mandiant Advantage / Google Threat Intelligence
- **Type:** Commercial intelligence platform (Google-owned post-2022)
- **Use:** Adversary intelligence, breach analytics, threat actor profiles
- **AI TI application:** Increasingly covering AI-enabled attack techniques
- **Differentiator:** Deep APT research capability, particularly nation-state actors

### ThreatConnect
- **Type:** Commercial TIP
- **Use:** Playbook-driven intelligence operations, team collaboration
- **Relevant for:** Larger FS teams building formal TI programmes

---

## 2. Structured Threat Intelligence Standards

### STIX 2.1 (Structured Threat Information eXpression)
The de facto standard for representing and sharing cyber threat intelligence.

Key STIX object types relevant to AI TI:

| Object | AI TI Application |
|---|---|
| `threat-actor` | Track AI-capable adversary groups |
| `attack-pattern` | Map AI TTPs (linked to ATLAS) |
| `malware` | AI-generated or AI-evasive malware families |
| `indicator` | IOCs for AI infrastructure (C2, model hosting) |
| `campaign` | AI-enabled attack campaigns |
| `vulnerability` | CVEs in AI frameworks (PyTorch, TF, Hugging Face) |
| `course-of-action` | Mitigations for AI-specific threats |

**Extension opportunity:** STIX does not yet have native AI-specific objects. Custom extensions or ATLAS-aligned vocabulary can be used to fill the gap — worth tracking as the standard evolves.

### TAXII 2.1 (Trusted Automated eXchange of Intelligence Information)
- Protocol for automated STIX sharing between platforms
- Used by FS-ISAC, government sharing schemes, and commercial feeds
- Relevant when building automated AI threat feed ingestion pipelines

---

## 3. MITRE ATLAS

**The primary framework for AI-specific threat intelligence work.**

- **URL:** https://atlas.mitre.org
- **Full name:** Adversarial Threat Landscape for AI Systems
- **Structure:** Mirrors ATT&CK — Tactics > Techniques > Sub-techniques
- **Coverage:** Initial access to AI systems, ML attack execution, impact

### Key ATLAS Tactics

| Tactic | Description |
|---|---|
| ML Model Access | Gaining access to target model (API, white-box, transfer) |
| ML Attack Staging | Preparing attack artifacts (adversarial examples, backdoor triggers) |
| Reconnaissance | Gathering information about target AI system |
| Resource Development | Building AI attack capabilities |
| Initial Access | Entering the AI system's environment |
| Execution | Running attack code or manipulated inputs |
| Persistence | Backdoors in model weights or pipelines |
| Evasion | Avoiding detection by AI-based security systems |
| Exfiltration | Extracting data or model parameters |
| Impact | Degrading, corrupting, or manipulating model outputs |

**Practice:** Annotate threat reports with ATLAS technique IDs alongside ATT&CK IDs. This builds a corpus of AI TTP intelligence over time.

---

## 4. AI/ML Security Tools

### Adversarial Robustness Toolbox (ART)
- **Developer:** IBM Research (open-source)
- **Use:** Testing ML models against adversarial attacks
- **Techniques covered:** Evasion, poisoning, extraction, inference attacks
- **Relevance:** Hands-on adversarial ML testing; useful for red team / research roles
- **URL:** https://github.com/Trusted-AI/adversarial-robustness-toolbox

### Garak (LLM Vulnerability Scanner)
- **Developer:** NVIDIA (open-source)
- **Use:** Automated probing of LLMs for vulnerabilities
- **Techniques:** Prompt injection, jailbreaking, toxicity, hallucination, data leakage
- **Relevance:** Essential for anyone assessing LLM deployments
- **URL:** https://github.com/NVIDIA/garak

### PyRIT (Python Risk Identification Toolkit)
- **Developer:** Microsoft (open-source)
- **Use:** AI red teaming — automated adversarial probing of LLM systems
- **Relevance:** Growing adoption in enterprise AI security teams
- **URL:** https://github.com/Azure/PyRIT

### Counterfit
- **Developer:** Microsoft (open-source)
- **Use:** Security testing framework for ML models
- **Techniques:** Attacks on image classifiers, tabular models, NLP models
- **URL:** https://github.com/Azure/counterfit

### Audit AI / FairLearn
- **Use:** Bias and fairness testing (relevant for regulatory AI risk assessment)
- **FS relevance:** Credit scoring, fraud detection model fairness — FCA/PRA focus

---

## 5. Collection and OSINT Tools

### Standard CTI Collection
| Tool | Use |
|---|---|
| Shodan | Internet-connected device and AI API discovery |
| Censys | Certificate and service enumeration |
| VirusTotal | Malware and URL analysis (API for automation) |
| URLhaus | Malicious URL tracking |
| AlienVault OTX | Open threat exchange, community feeds |
| Abuse.ch | Malware/botnet tracking (Feodo, MalwareBazaar) |
| PassiveTotal (RiskIQ) | Infrastructure pivoting, passive DNS |

### AI-Specific Collection Sources
| Source | What to Monitor |
|---|---|
| Hugging Face | Malicious model uploads, poisoned datasets |
| GitHub | AI attack tool releases, PoC adversarial code |
| arXiv (cs.CR) | Academic AI security research — often ahead of threat actors |
| NCSC / CISA advisories | Official AI threat guidance |
| CVE / NVD | Vulnerabilities in AI frameworks |
| AI incident database | Real-world AI failures and attacks |

---

## 6. AI-Assisted Intelligence Tools

Using AI to do threat intelligence work — the meta-layer.

### LLM-Augmented Analysis
- **Summarisation:** Processing large volumes of threat reports, paste site data, dark web content
- **Entity extraction:** Pulling IOCs, threat actor names, TTPs from unstructured text
- **Translation:** Real-time translation of foreign-language threat actor communications
- **Report drafting:** First-draft intelligence products for analyst review

**Caution:** LLM hallucination in a CTI context is a serious risk. Never use LLM output as a primary intelligence source without verification. Treat as a collection and processing accelerant, not an analytical authority.

### Automated Feed Processing
- n8n / Shuffle: Open-source automation platforms for feed ingestion and enrichment
- Cortex (TheHive integration): Observable analysis automation
- XSOAR (Palo Alto): Enterprise SOAR with TI playbook support

### Threat Hunting with AI
- Microsoft Sentinel: KQL-based hunting with Copilot for Security integration
- Splunk ES + AI/ML Toolkit: Anomaly detection and pattern recognition
- Elastic Security: ML-based anomaly detection for AI infrastructure logs

---

## Tooling Stack Recommendation by Role Level

### Junior Analyst
- MISP (learn the data model thoroughly)
- MITRE ATT&CK Navigator
- VirusTotal + Shodan (manual OSINT)
- ATLAS framework familiarity
- Garak (LLM scanning — hands-on learning)

### Mid-Level Analyst
- OpenCTI (add graph-based intel management)
- ART or PyRIT (adversarial testing fundamentals)
- Python scripting for feed automation
- STIX 2.1 fluency
- Recorded Future or similar commercial feed (if budget allows)

### Senior Analyst / Lead
- Full MISP/OpenCTI platform management
- Custom STIX extension design for AI-specific objects
- SOAR integration and playbook design
- AI security tooling evaluation and onboarding
- Threat modelling integration (ATLAS-based)

---

*Next: [[03_AI_Threat_Actor_Landscape]] → Who the adversaries are and how they use AI.*
