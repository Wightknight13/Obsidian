# 08 — Regulatory and Governance: AI Threat Intelligence in FS

> **Tags:** #regulatory #DORA #FCA #PRA #AI-governance #UK-AI-Act
> **Related:** [[MOC_AI_ThreatIntel_Career]] | [[05_Financial_Sector_Context]] | [[ISO_IEC_42001_2023]]
> **Status:** 🟢 Active

---

## Overview

For AI Threat Intelligence practitioners in UK financial services, regulatory literacy is not optional — it is a core competency. Regulatory frameworks define:
- What threat intelligence obligations exist
- Which AI risks are in scope for formal management
- How threat intelligence interacts with incident reporting and governance requirements
- The specific language and framing that resonates with compliance and risk functions

This note maps the key regulatory frameworks and their direct relevance to AI TI roles.

---

## UK Financial Services Regulatory Landscape

### PRA SS1/23 — Model Risk Management Principles

**What it is:** PRA Supervisory Statement setting expectations for model risk management in PRA-regulated firms, with AI/ML explicitly in scope.

**Effective:** May 2024 (most firms)

**Key provisions relevant to AI TI:**

| Provision | AI TI Relevance |
|---|---|
| Model inventory and classification | Understanding which AI models exist and their risk tier informs TI targeting priorities |
| Model validation and testing | Adversarial testing requirements align with AI TI's attack technique knowledge |
| Ongoing monitoring | Detecting model evasion and unusual behaviour is a TI/monitoring intersection |
| Model risk governance | Second-line model risk function is a key AI TI stakeholder |
| Third-party model risk | Supply chain AI risk — a core AI TI concern |

**AI TI contribution:** The threat intelligence function can provide adversarial threat context to model risk assessments — making model validation more realistic.

**Read:** https://www.bankofengland.co.uk/prudential-regulation/publication/2023/june/model-risk-management-principles-for-banks

---

### FCA DP5/22 — AI and Machine Learning Discussion Paper

**What it is:** FCA's discussion paper on the use of AI in financial services. Not yet binding as of 2025 but signals regulatory direction.

**Key themes:**
- Explainability and transparency of AI decisions (conduct risk)
- Consumer outcomes from AI (Consumer Duty intersection)
- Model bias and discrimination
- AI in financial crime and fraud detection

**AI TI relevance:**
- Threat actors exploiting explainability gaps (if model is opaque, evasion is harder to detect)
- AI-enabled fraud trends inform FCA's expectations on firm defences
- Consumer harm from AI-enabled fraud is in scope for Consumer Duty

---

### FCA Consumer Duty (PS22/9)

**What it is:** Cross-sector FCA standard requiring firms to deliver good outcomes for retail customers.

**AI TI relevance:**
- AI-enabled fraud causes direct consumer harm → Consumer Duty firms have obligations to defend against it
- LLM hallucination in customer-facing AI producing misleading information = Consumer Duty risk
- Deepfake fraud targeting retail customers = Consumer Duty consideration

**Practical implication:** AI fraud threat intelligence products should explicitly reference Consumer Duty implications when briefing business stakeholders — it gets attention.

---

### FCA PS24/1 — Critical Third Party Regime (CTP)

**What it is:** FCA/PRA framework for designating and overseeing critical third-party service providers to FS firms.

**AI TI relevance:**
- Major AI service providers (cloud AI APIs, foundation model providers) may be designated as CTPs
- CTPs will be subject to direct regulatory oversight — reducing (but not eliminating) AI supply chain risk
- Threat intelligence on CTP vulnerabilities and incidents has regulatory reporting implications

---

## European Regulatory Frameworks (Relevant Post-Brexit UK Context)

### DORA — Digital Operational Resilience Act

**What it is:** EU regulation on ICT risk management for financial entities, effective January 2025.

**Applicability to UK firms:** DORA applies to EU operations of UK financial institutions, and UK firms with EU-regulated entities (most Tier 1 banks). UK may adopt equivalent legislation.

**Key ICT risk management requirements:**
- **ICT risk framework** including AI systems in scope
- **Incident reporting** — mandatory timelines for major ICT incidents including AI-related incidents
- **Digital Operational Resilience Testing (DORT)** — includes threat-led penetration testing (TLPT) equivalent to CBEST/TIBER
- **Third-party risk management** — ICT third parties including AI service providers
- **Threat intelligence sharing** — explicit DORA requirement for financial entities to participate in threat intelligence sharing

**DORA Article 11 — ICT-related incident management:**
- Major incidents must be reported to competent authority within 4 hours (initial), 24 hours (intermediate), 1 month (final)
- AI-related incidents affecting availability or integrity of critical systems are in scope

**DORA Article 26 — Threat-Led Penetration Testing:**
- TLPT required at least every 3 years for significant institutions
- AI-enabled attack techniques must be reflected in TLPT threat intelligence packages
- Direct role for AI TI practitioners in TLPT intelligence phases

**AI TI practitioner implication:** DORA creates a formal mandate for threat intelligence that explicitly covers AI-enabled threats. This is a career opportunity — firms need practitioners who can satisfy DORA TI obligations.

---

### EU AI Act

**What it is:** World's first comprehensive AI regulation. Effective across EU; UK firms with EU operations must comply for in-scope systems.

**Risk classification relevant to FS:**

| AI Act Risk Tier | FS AI System Examples |
|---|---|
| Unacceptable risk (prohibited) | Social scoring by public authorities; real-time biometric surveillance in public spaces |
| High risk | Credit scoring; fraud detection with significant impact on individuals; biometric ID verification; insurance risk assessment |
| Limited risk | Chatbots (disclosure obligations) |
| Minimal risk | Most internal AI tools |

**High-risk AI system obligations:**
- Conformity assessment before deployment
- Ongoing monitoring and incident reporting
- Human oversight requirements
- Transparency and explainability obligations
- Data governance and quality requirements

**AI TI relevance:**
- High-risk AI systems are high-value targets — threat intelligence priority should reflect this
- Adversarial attacks on high-risk AI systems carry elevated regulatory consequences (incident reporting)
- AI Act incident reporting obligations overlap with DORA — understanding both is important

---

## UK AI Governance Landscape

### UK AI Safety Institute (DSIT)
- Government body for AI safety and security research
- Publishes evaluations of frontier AI models
- Relevant for understanding UK government's view on AI threat vectors
- Practitioners should monitor AISI publications — they increasingly intersect with cybersecurity

### NCSC AI Cybersecurity Guidance
- **"Guidelines for Secure AI System Development" (2024)** — co-authored with CISA and 16 other national agencies
- Covers the full AI development lifecycle with security considerations
- Practical baseline for AI security programmes
- Should be part of every AI TI practitioner's core reading

### UK AI Action Plan (2025)
- Government commitment to AI adoption across sectors
- Regulatory sandbox approach (less prescriptive than EU AI Act)
- Creates pressure on FS firms to adopt AI faster — expanding attack surface
- AI TI implication: UK FS AI adoption acceleration = expanded threat landscape

---

## ISO/IEC 42001:2023 — AI Management Systems

**What it is:** International standard for AI management systems — the "ISO 27001 for AI."

**Key elements:**
- AI risk assessment and treatment
- AI policy and governance framework
- Accountability and responsibility for AI systems
- Monitoring and continual improvement

**AI TI relevance:**
- Threat intelligence is a key input to ISO 42001 AI risk assessment
- AI incident tracking feeds into the ISO 42001 monitoring requirements
- AI TI practitioners can position their work as core to ISO 42001 compliance

**See also:** [[ISO_IEC_42001_2023]] in the main vault.

---

## AI Incident Reporting Landscape

| Framework | Reporting Trigger | Timeline | AI Specifics |
|---|---|---|---|
| DORA (EU) | Major ICT incident | 4h / 24h / 1 month | AI systems in scope |
| PRA/FCA (UK) | Material operational incident | Varies by severity | AI incidents captured under operational risk |
| UK GDPR | Personal data breach | 72 hours (to ICO) | AI-related data breaches (model inversion, training data leak) |
| EU AI Act | Serious incident for high-risk AI | As specified by national authority | Mandatory for high-risk AI systems |
| NIS2 (EU) | Significant incident | 24h / 72h / 1 month | AI-dependent critical infrastructure in scope |

**AI TI contribution:** Understanding reporting obligations shapes how the intelligence team frames incident intelligence — what counts as reportable, what timelines apply, what evidence is needed.

---

## Practical Governance: AI TI's Role in the Three Lines Model

### First Line (Business / AI Operations)
- AI TI provides threat context for AI risk owners
- Informs defensive design of AI systems (threat-informed architecture)
- Supports AI incident response with threat actor context

### Second Line (Risk / Compliance / Model Risk)
- AI TI is a primary input to model risk assessments (adversarial threat perspective)
- Supports AI governance framework with current threat landscape awareness
- Contributes to DORA/CBEST/TIBER compliance

### Third Line (Internal Audit)
- AI TI evidence base supports audit of AI controls effectiveness
- Adversarial testing results (AI TI-informed) validate audit findings

---

## Key Documents Every AI TI Practitioner Should Have Read

| Document | Source | Why |
|---|---|---|
| PRA SS1/23 | Bank of England | Core model risk expectations |
| FCA DP5/22 | FCA | AI in FS regulatory direction |
| DORA full text + RTS | EU | Operational resilience and TI obligations |
| EU AI Act full text | EU | High-risk AI system obligations |
| NCSC AI Security Guidelines (2024) | NCSC / CISA | Practical AI security baseline |
| MITRE ATLAS framework | MITRE | AI threat taxonomy |
| OWASP LLM Top 10 (2025) | OWASP | LLM-specific threat reference |
| ISO/IEC 42001:2023 | ISO | AI management system standard |
| UK Finance Annual Fraud Report | UK Finance | Sector fraud trends including AI |
| FS-ISAC AI Threat Reports | FS-ISAC | Sector-specific AI threat intelligence |

---

## Regulatory Trend Watch

These are developing areas to monitor — expect material regulatory change by 2026–2027:

- **UK AI Act equivalent:** UK government reviewing EU AI Act; expect domestic legislation
- **FCA AI supervisory strategy:** DP5/22 likely to become binding guidance
- **PRA model risk expansion:** SS1/23 scope may be extended to broader AI governance
- **Agentic AI regulation:** No framework yet — regulatory vacuum that will be filled
- **AI liability:** Who is liable when an AI system causes harm? EU AI Act provides a partial answer; UK TBC

---

*This completes the AI Threat Intelligence Career vault cluster. Return to [[MOC_AI_ThreatIntel_Career]] for navigation.*
