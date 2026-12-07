# 05 — Financial Sector Context for AI Threat Intelligence

> **Tags:** #financial-services #FS #CBEST #TIBER #FCA #threat-intel
> **Related:** [[MOC_AI_ThreatIntel_Career]] | [[03_AI_Threat_Actor_Landscape]] | [[08_Regulatory_and_Governance]]
> **Status:** 🟢 Active

---

## Why FS Context Matters

Financial services is not just a vertical — it is a **distinct threat environment** with:
- Asymmetric risk: a single successful attack can cause systemic harm beyond the institution
- Sophisticated adversaries: the financial reward justifies advanced capabilities
- Regulatory layering: threat intelligence activity intersects with compliance obligations
- Interconnected infrastructure: third-party dependencies create cascading risk
- AI adoption leadership: FS is among the most aggressive adopters of AI, creating a larger attack surface faster than most sectors

A threat intelligence professional without FS sector knowledge will produce generic products. FS context makes intelligence **actionable**.

---

## The FS AI Threat Landscape

### Immediate Threats (Operationalised Now)

#### AI-Enhanced Fraud
The dominant near-term AI threat to FS. Three primary vectors:

**1. Synthetic Identity Fraud**
- AI generates plausible but fabricated identities
- Bypasses traditional KYC name/DOB/address checks
- Establishes credit history ("credit washing") before bust-out event
- Scale: hundreds of thousands of synthetic identities in active use across UK FS

**2. Authorised Push Payment (APP) Fraud Enhancement**
- AI-generated voice cloning of known contacts, family members, or executives
- Real-time deepfake video for authorisation of high-value transfers
- AI-personalised social engineering scripts targeting specific victims via OSINT
- AI-generated fraudulent documents (invoices, letters) indistinguishable from authentic

**3. Account Takeover (ATO) Enhancement**
- AI-generated OTP/2FA bypass scripts
- AI-assisted credential stuffing with adaptive behaviour to avoid lockout
- Voice biometric spoofing for telephony authentication bypass
- Behavioural biometric evasion (AI-modelled genuine user behaviour)

---

### Medium-Term Threats (Emerging / Partially Operationalised)

#### AI Model Attacks on FS Systems
- **Fraud detection model evasion:** Gradually probing fraud models via legitimate-looking transactions to map decision boundaries, then structuring fraudulent transactions to stay below detection thresholds
- **Credit scoring manipulation:** Model extraction followed by gaming — understanding exactly what inputs produce which scores
- **AML detection evasion:** AI-assisted structuring and layering designed to evade ML-based transaction monitoring
- **Algorithmic trading manipulation:** Adversarial inputs to AI trading systems to induce market manipulation

#### AI-Enabled Ransomware and Extortion
- AI-assisted reconnaissance to identify critical data and systems before encryption
- AI-generated ransom negotiations
- AI-assisted timing of attacks to maximise operational disruption (e.g., quarter-end, peak trading)

---

### Longer-Term / Emerging Threats

#### Agentic AI Exploitation
As banks deploy AI agents with system access (account management, payments, compliance checks):
- Prompt injection attacks on agentic systems could trigger unauthorised transactions
- Privilege escalation via AI agent that has broad tool access
- Multi-agent system manipulation — attacking orchestration layer

#### AI Supply Chain Attacks on FS
- Malicious models distributed via shared model repositories
- Poisoned datasets in federated learning across banking consortia
- Compromised AI API providers affecting multiple institutions simultaneously

---

## Intelligence-Led Testing Frameworks

### CBEST (UK)
- **Regulator:** Bank of England / PRA
- **Scope:** Systemically important UK financial institutions
- **Mechanism:** Intelligence-led penetration testing using real threat intelligence to simulate credible adversaries
- **AI TI relevance:** AI-enabled attack techniques are now expected to be included in CBEST threat intelligence packages
- **Participation:** Mandatory for some institutions; voluntary but encouraged for others

### TIBER-EU (European)
- **Regulator:** ECB framework, implemented by national central banks
- **Scope:** Financial institutions with EU operations
- **Mechanism:** Similar to CBEST — intelligence-led red team exercises
- **AI TI relevance:** TIBER threat intelligence phases must reflect current adversary TTPs including AI use

### STAR-FS (US equivalent — FYI context)
- Financial Sector Cybersecurity Assessment Tool equivalent
- Less relevant for UK practitioners but useful for benchmarking

### Application to AI TI Role
Practitioners in AI Threat Intelligence may be called upon to:
- Contribute to the **Threat Intelligence phase** of CBEST/TIBER exercises
- Provide AI-specific threat actor profiles and TTPs for red team scenario design
- Review completed exercise reports for AI-relevant gaps and lessons learned

---

## Key FS Threat Actor Profiles (Targeted at UK Banking)

| Actor | Type | Primary AI-Enabled TTPs | UK FS Relevance |
|---|---|---|---|
| Lazarus Group / APT38 | Nation-state (DPRK) | AI phishing, voice cloning, AI-assisted crypto theft | Very High — direct financial targeting |
| Scattered Spider | eCrime | Deepfake voice, AI-generated phishing | High — social engineering against FS staff |
| FIN7 | eCrime | AI malware, mass phishing campaigns | High — payment systems targeting |
| RansomHub affiliates | RaaS | AI-assisted recon, personalised ransom notes | High — operational disruption risk |
| Unknown Fraud Actors | eCrime (fraud) | Synthetic identity, AI-generated documents, APP fraud | Very High — daily operational risk |

---

## FS-Specific Intelligence Requirements

### Priority Intelligence Requirements (PIRs) for UK FS

1. What AI-enabled fraud techniques are being actively deployed against UK financial institutions?
2. Are there credible intelligence indicators of AI-enabled attacks targeting our sector?
3. Which threat actors have demonstrated capability to evade ML-based fraud/AML detection?
4. What AI capabilities are available on criminal markets targeting FS customers?
5. Are there indicators of supply chain attacks on AI systems used by FS peers?
6. How are deepfake and voice cloning capabilities being used for FS fraud, and what is the current detection evasion rate?

---

## Sector Sharing and Intelligence Communities

### FS-ISAC (Financial Services Information Sharing and Analysis Centre)
- Global sharing community for financial sector threat intelligence
- AI-specific working groups emerging
- Threat feeds, analyst reports, incident sharing
- Relevant for UK FS practitioners; subscription required

### CREST (UK)
- Professional body and certifier for threat intelligence and penetration testing
- Involved in CBEST framework
- Relevant certifications: CREST Certified Threat Intelligence Manager (CCTIM)

### UK Finance
- Industry body for UK banking and payments
- Publishes Annual Fraud Report — essential reading for AI fraud trends
- Coordinates sector-level response to fraud trends

### CiSP (Cyber Security Information Sharing Partnership)
- NCSC-run platform for UK cyber threat sharing
- Financial sector participation actively encouraged
- Relevant for smaller institutions without FS-ISAC membership

### NCSC
- National Cyber Security Centre
- Produces AI-specific cybersecurity guidance
- Published "Guidelines for Secure AI System Development" (with CISA, 2024)
- Regular threat assessments relevant to FS

---

## Mapping AI Threats to FS Risk Categories

| FS Risk Category | AI Threat Vector |
|---|---|
| Credit risk | Credit score gaming, synthetic borrower, model manipulation |
| Fraud risk | APP fraud, synthetic identity, deepfake authorisation, ATO |
| Operational risk | Agentic AI failure, model poisoning, LLM availability attack |
| Conduct risk | AI-generated misleading advice, model bias, hallucination in customer comms |
| Cyber risk | AI-enhanced malware, model evasion, supply chain |
| Reputational risk | Deepfake impersonation of executives, AI-generated disinformation |
| Model risk | Adversarial evasion, data poisoning, model inversion, membership inference |
| Third-party risk | AI supply chain, compromised AI service providers |

---

## Practical Intelligence Products for FS

### For Risk / CISO Audience
- Monthly AI threat landscape briefing (1–2 pages, non-technical)
- Quarterly AI threat actor update with FS-relevant campaign analysis
- Incident-triggered flash reports on AI-enabled attacks affecting sector peers

### For Technical / SOC Audience
- AI-specific IOCs and detection rules (YARA, Sigma)
- ATLAS-mapped TTPs with ATT&CK cross-reference
- AI evasion technique briefings with detection guidance

### For Fraud / Financial Crime Audience
- Synthetic identity fraud trend reporting
- Deepfake fraud typology updates
- AI-enabled AML evasion technique briefings

### For Compliance / Governance Audience
- Regulatory mapping: AI threats to FCA/PRA obligations
- AI risk taxonomy updates aligned to SS1/23, DORA
- Third-party AI risk assessments

---

*Next: [[06_Certifications_and_Training]] → How to build and demonstrate expertise in this space.*
