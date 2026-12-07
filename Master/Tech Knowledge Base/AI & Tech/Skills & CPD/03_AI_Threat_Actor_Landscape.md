# 03 — AI Threat Actor Landscape

> **Tags:** #threat-actors #APT #eCrime #AI #nation-state
> **Related:** [[MOC_AI_ThreatIntel_Career]] | [[04_AI_Attack_Techniques]] | [[05_Financial_Sector_Context]]
> **Status:** 🟢 Active

---

## Overview

AI is not creating new categories of threat actors. It is **significantly lowering the capability threshold** for existing ones — and **substantially amplifying** the output and sophistication of capable actors.

The relevant question for threat intelligence is not "is this group using AI?" but rather:
- **Which AI capabilities** are they adopting?
- **At what stage of the kill chain** is AI being used?
- **What does that mean for detection, response, and risk to our organisation?**

---

## Threat Actor Categories and AI Adoption

### Category 1: Nation-State (Tier 1)

The most capable adversaries. AI adoption is already operationalised, not exploratory.

---

#### Lazarus Group / APT38 (North Korea / DPRK)
- **Primary motivation:** Financial — cryptocurrency theft, SWIFT fraud, ransomware
- **FS relevance:** Extremely high — responsible for over $3bn in crypto theft by 2024
- **AI adoption:**
  - AI-generated spear-phishing content (highly personalised lures targeting crypto/DeFi employees)
  - AI-assisted code generation for custom malware and blockchain exploits
  - Voice cloning used in social engineering calls
  - AI-assisted OSINT on targets (LinkedIn scraping, behavioural profiling)
- **Notable campaigns:** Bangladesh Bank heist (SWIFT), Ronin Network ($625m), ByBit ($1.5bn, 2025)
- **ATLAS relevance:** Reconnaissance, resource development, initial access via social engineering

---

#### APT29 / Cozy Bear (Russia / SVR)
- **Primary motivation:** Espionage, intelligence collection
- **FS relevance:** Moderate direct, high indirect (targeting government/regulator intelligence that affects FS)
- **AI adoption:**
  - AI-assisted vulnerability research and exploit development
  - LLM use for drafting convincing phishing and watering hole content
  - AI-enhanced malware obfuscation (evading signature-based detection)
- **Notable campaigns:** SolarWinds supply chain, Microsoft Exchange exploitation

---

#### APT41 / Winnti (China / MSS-affiliated)
- **Primary motivation:** Espionage + financial crime (dual mandate)
- **FS relevance:** High — targeting financial institutions for both data and monetary gain
- **AI adoption:**
  - AI-assisted intrusion tooling
  - Large-scale automated spear-phishing operations
  - AI for rapid vulnerability enumeration and exploitation

---

#### Sandworm (Russia / GRU)
- **Primary motivation:** Disruption, sabotage
- **FS relevance:** Operational resilience risk — targeting critical infrastructure
- **AI adoption:** Earlier stage than SVR; known for blunt-force approaches but evolving

---

### Category 2: Financially Motivated eCrime Groups

Rapidly adopting AI for scale and automation. The speed of adoption in this category is faster than most defences.

---

#### Scattered Spider (0ktapus, Starfraud)
- **Motivation:** Financial — data extortion, cryptocurrency theft
- **AI adoption:**
  - **Deep fake audio** for IT helpdesk impersonation (documented in MGM, Caesars campaigns)
  - AI-generated phishing pages indistinguishable from legitimate portals
  - Real-time voice modulation during social engineering calls
- **Tradecraft:** Social engineering first, technical exploitation second
- **FS relevance:** High — targeting customer-facing staff, IT helpdesks

---

#### FIN7 / Carbanak
- **Motivation:** Financial — payment card theft, ransomware, data sale
- **AI adoption:**
  - AI-generated malware variants to evade AV/EDR
  - LLM-assisted phishing campaigns at industrial scale
  - AI-assisted OPSEC to avoid attribution
- **FS relevance:** Historically focused on payment processing and POS systems

---

#### RansomHub / LockBit affiliates
- **Motivation:** Ransomware-as-a-Service (RaaS) — extortion
- **AI adoption:**
  - AI-generated ransom notes personalised per victim
  - AI-assisted reconnaissance to identify high-value targets
  - Emerging: AI-assisted vulnerability scanning for initial access
- **FS relevance:** High — UK FS sector has been targeted by ransomware; operational resilience obligations

---

### Category 3: Lower-Capability Actors Elevated by AI

AI has democratised capabilities previously requiring significant technical expertise. This category is growing fastest by volume.

**Profiles:**
- Script kiddies using AI to write functional malware without coding skills
- Fraud operators using AI-generated synthetic identities at scale
- Phishing-as-a-service operators using LLMs to remove the language/grammar tells
- Insider threat actors using AI to accelerate data exfiltration or cover tracks

**Key threat:** Volume and noise. AI-lowered barriers mean significantly more attack attempts, overwhelming manual analysis. Requires AI-augmented defence in response.

---

### Category 4: Insider Threats

Distinct category — the threat is **within** the organisation using AI to amplify impact.

**AI-enabled insider threat patterns:**
- Using LLMs to accelerate data extraction and summarisation before exfiltration
- Generating synthetic cover stories or falsifying audit logs using AI
- Using AI tools to identify sensitive data stores they have access to
- Training on organisational data via personal AI tool use (data leakage via input)

**FS specific:** Trading manipulation using AI, model manipulation by those with MLOps access, unauthorised use of customer data to train personal models.

---

## AI Adoption Maturity by Actor Type

| Actor Category | Current AI Use | Trajectory |
|---|---|---|
| Nation-State (Tier 1) | Operational — integrated into campaigns | Accelerating; custom model development likely |
| eCrime (Sophisticated) | Operational — phishing, social engineering, malware | Fast adoption; AI-as-a-service from criminal markets |
| eCrime (Low-tier) | Commodity — off-the-shelf tools | Volume explosion; WormGPT-type services |
| Insider Threat | Emerging — opportunistic AI use | Growing as AI tools proliferate in workplaces |
| Hacktivists | Commodity | Limited sophistication increase |

---

## AI-Specific Criminal Markets

### Dark Web AI Services (Observed 2023–2025)
- **WormGPT / FraudGPT / DarkGPT:** Jailbroken LLMs sold as-a-service for malware generation, phishing, and social engineering — no safety guardrails
- **DeepFake-as-a-Service:** Voice and video synthesis for fraud, sold per-minute or per-project
- **Synthetic Identity Services:** AI-generated identity documents, selfie bypass kits for KYC
- **AI CAPTCHA solvers:** Used for credential stuffing at scale
- **Malware mutation services:** AI-powered polymorphic malware generation

**Intelligence implication:** Monitoring criminal AI services is now a legitimate collection requirement. Track pricing, capability evolution, and FS-specific tooling development.

---

## Tracking AI-Enabled Threat Actors: Practical Approach

### 1. Attribute AI Capability to Known Groups
When reporting on a known threat actor, add an AI capability assessment:
```
Actor: [Group Name]
AI Capability Level: Low / Medium / High / Advanced
Documented AI Use: [specific techniques]
Confidence: [HIGH/MEDIUM/LOW]
Last Updated: [date]
```

### 2. ATLAS + ATT&CK Combined Mapping
For each campaign involving AI techniques, map both:
- **ATT&CK** for the overall campaign TTPs
- **ATLAS** for the AI-specific techniques within the campaign

### 3. Monitor Criminal AI Service Evolution
Set up collection requirements against:
- WormGPT-type service listings and pricing
- New deepfake/synthetic identity services
- AI-generated phishing kit marketplaces

### 4. Academic Research as Early Warning
Many attack techniques appear in academic papers before threat actors operationalise them. arXiv (cs.CR) monitoring with a 6–18 month operationalisation lag is a reasonable heuristic.

---

## Key Intelligence Questions (PIRs) for This Domain

1. Which threat actors targeting UK financial services have documented AI capabilities?
2. What AI tools are being actively sold on criminal marketplaces targeting FS?
3. Are there indicators of AI-enabled attacks against our sector peers?
4. Which academic AI attack techniques are likely to be operationalised in the next 12 months?
5. How are AI-enabled fraud techniques (synthetic identity, voice cloning) evolving in volume and sophistication?

---

*Next: [[04_AI_Attack_Techniques]] → Deep-dive on the techniques themselves.*
