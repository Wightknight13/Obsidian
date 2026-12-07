# 06 — Certifications and Training for AI Threat Intelligence

> **Tags:** #certifications #training #SANS #CREST #career-development
> **Related:** [[MOC_AI_ThreatIntel_Career]] | [[00_Career_Overview]] | [[01_Core_Skills]]
> **Status:** 🟢 Active

---

## Overview

No single certification defines the AI Threat Intelligence specialism — the field is too new for that. Instead, a **portfolio approach** is most effective: strong threat intelligence credentials, supplemented by AI/ML security knowledge, with FS regulatory literacy as a differentiator.

This note maps certifications by domain, recommends sequencing by career stage, and covers self-study and community learning paths.

---

## Tier 1: Core Threat Intelligence Certifications

### CREST Certified Threat Intelligence Manager (CCTIM)
- **Body:** CREST (UK professional body)
- **Level:** Senior/Lead
- **Focus:** Intelligence management, programme design, stakeholder engagement
- **Exam:** Written + practical assessment
- **Relevance:** High for UK FS roles; CREST involvement in CBEST makes this credential well-recognised
- **Pre-requisites:** Significant TI experience; typically 5+ years
- **Cost:** £1,200–£2,000 (approximate)
- **URL:** https://www.crest-approved.org

### CREST Practitioner Threat Intelligence Analyst (CPTIA)
- **Body:** CREST
- **Level:** Mid-level
- **Focus:** Practical threat analysis, collection, production
- **Relevance:** Good UK market recognition; stepping stone to CCTIM
- **Cost:** £600–£1,200 (approximate)

### GIAC Cyber Threat Intelligence (GCTI)
- **Body:** GIAC / SANS
- **Level:** Mid to Senior
- **Focus:** Intelligence cycle, structured analytic techniques, threat actor profiling, ATT&CK
- **Exam:** Proctored; open-book (GIAC style)
- **Paired course:** FOR578: Cyber Threat Intelligence (SANS) — one of the best TI courses available
- **Relevance:** Internationally recognised; strong market recognition in UK FS
- **Cost:** ~£5,000–£7,000 (course + exam)
- **URL:** https://www.giac.org/certifications/cyber-threat-intelligence-gcti/

### SANS FOR578: Cyber Threat Intelligence (Course, no cert required)
- Even without pursuing the GCTI, FOR578 is the most comprehensive publicly available TI training
- Covers structured analytics, adversary tracking, diamond model, ATT&CK application
- Available on-demand or instructor-led

---

## Tier 2: AI / ML Security Certifications

This space is newer and less standardised. Certifications are emerging; some established ones cover adjacent territory.

### GIAC Machine Learning Engineer (GMLE)
- **Body:** GIAC / SANS
- **Level:** Technical
- **Focus:** ML security, MLSecOps, model protection
- **Relevance:** More engineering-focused; useful for those building ML security capabilities
- **Paired course:** SEC595: Applied Data Science and Machine Learning for Cybersecurity Professionals
- **Cost:** ~£5,000–£7,000

### SANS SEC595: Applied Data Science and AI/ML for Cybersecurity
- Not strictly AI security — covers using ML for security analytics
- But includes adversarial ML concepts and AI security considerations
- Good bridge course for TI analysts wanting AI fluency

### Certified AI Security Professional (CASP) — Emerging
- Multiple vendors developing AI security certifications
- Market still consolidating — verify current status and recognition before investing
- Watch: ISACA, (ISC)², CompTIA for AI security cert launches

### Google / Coursera: Machine Learning Crash Course
- **Cost:** Free
- **Use:** Foundational ML literacy — not a credential but essential knowledge
- Prerequisite for anything else in this list

### Fast.ai: Practical Deep Learning
- **Cost:** Free
- **Use:** Hands-on ML understanding; builds intuition for model behaviour
- Relevant for understanding adversarial ML concepts concretely

---

## Tier 3: Broader Cybersecurity Credentials (Relevant Context)

### CISSP (ISC²)
- **Level:** Senior
- **Relevance:** Broad recognition; Domain 7 (Security Operations) and Domain 8 (Software Development Security) increasingly AI-relevant
- **Value:** Senior role prerequisite at many FS institutions
- **Cost:** ~£600 exam; significant study investment

### CISM (ISACA)
- **Level:** Management
- **Relevance:** Risk management framing; useful for AI governance/risk roles
- **Value:** Well-recognised in FS audit and governance functions

### CompTIA CySA+
- **Level:** Mid
- **Relevance:** Threat intelligence and behavioral analytics
- **Value:** Entry/mid level; less recognised at senior FS roles

### CEH (EC-Council)
- **Level:** Mid
- **Relevance:** Lower in UK market relative to CREST/GIAC credentials
- **Value:** Acceptable but not preferred in UK FS context

---

## Tier 4: Financial Services Specific

### ICA (International Compliance Association) — Financial Crime
- Not a cybersecurity credential, but relevant for FS practitioners working on AI-enabled fraud and AML
- ICA Certificate in Financial Crime Prevention is useful context
- **Relevance:** Cross-functional credibility with financial crime and compliance teams

### FCA/PRA Regulatory Knowledge (Self-Study)
No formal certification, but structured self-study of:
- PRA SS1/23 (AI and ML in financial services)
- FCA DP5/22 (AI and ML discussion paper)
- DORA regulatory technical standards
- NCSC AI security guidance

Reading these primary sources is more valuable than most certifications for FS context.

---

## Non-Certification Learning Paths

### Self-Study — AI Attack Techniques

**Foundational reading:**
- "Adversarial Machine Learning" — Goodfellow et al. (academic foundational text)
- MITRE ATLAS website — work through each technique with examples
- OWASP LLM Top 10 (2025) — full read including mitigation guidance
- IBM ART documentation — practical adversarial examples

**Hands-on practice:**
- Google's "AI Red-Teaming" resources
- Microsoft PyRIT documentation and examples
- NVIDIA Garak — run against a local LLM (Ollama makes this straightforward)
- Hack The Box / TryHackMe — limited AI-specific content but building

**Research tracking:**
- arXiv cs.CR (Cryptography and Security) — AI security papers
- arXiv cs.LG (Machine Learning) — adversarial ML research
- USENIX Security, IEEE S&P, ACM CCS — premier security conference proceedings (many AI-focused)
- Google Project Zero blog — vulnerability research including AI systems

---

### Community and Networking

| Community | Value |
|---|---|
| FS-ISAC | Sector-specific sharing; AI working groups |
| CREST community | UK professional network; CBEST practitioners |
| MITRE ATLAS community | Framework contributors and users |
| r/netsec, r/MachineLearning | Broader community; signal-to-noise varies |
| LinkedIn AI Security groups | Professional networking; job market insight |
| AI Village (DEF CON) | Annual AI security track; cutting-edge research |
| AI Safety Institute (DSIT) | UK government AI security community |

---

## Recommended Certification Sequence by Career Stage

### Early Career (0–3 years in cybersecurity)
1. CompTIA Security+ (if not already held — baseline)
2. SANS FOR578 course (without cert if budget-constrained)
3. Google ML Crash Course (free — build AI literacy)
4. CPTIA when ready (first formal TI credential)
5. ATLAS framework self-study (no cost)
6. Garak/PyRIT hands-on practice (no cost)

### Mid Career (3–7 years)
1. GCTI (GIAC) — primary TI credential investment
2. SANS SEC595 or equivalent AI/ML security training
3. CISSP (if targeting senior roles)
4. FS regulatory self-study (SS1/23, DORA, FCA guidance)
5. Contribute to MISP/OpenCTI community for practical credibility

### Senior / Lead (7+ years)
1. CCTIM (CREST) — UK FS market recognition
2. CISM (if moving toward governance/risk)
3. CBEST involvement (practical > credential at this level)
4. Speaking at conferences (SANS, BSides, AI Village) — builds reputation
5. Publishing threat intelligence (blog, LinkedIn, industry publications)

---

## Budget Planning

| Certification | Approximate Cost (GBP) |
|---|---|
| CPTIA | £600–£1,200 |
| GCTI + FOR578 | £5,000–£7,000 |
| CCTIM | £1,200–£2,000 |
| CISSP | £600–£800 (exam only) |
| CISM | £500–£700 (exam only) |
| Free self-study (ATLAS, Garak, ML courses) | £0 |

**Scottish taxpayer note:** Professional development costs are not directly deductible from income tax for employees, but employer-funded training is exempt from benefit-in-kind tax. Maximise employer CPD budget before self-funding. If operating through a limited company (consulting), training costs are deductible business expenses.

---

*Next: [[07_Intelligence_Cycle_for_AI_Threats]] → Applying the intel cycle to AI-specific threat work.*
