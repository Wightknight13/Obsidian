# ISC2 AI Security Certification (Pilot): Domain 6 Study Guide

**Domain 6: AI Threats, Testing, and Lifecycle Management**

This guide follows ISC2's own numbering. Each study file corresponds to one sub-objective (6.1 to 6.6), and each section heading uses the official bullet text with its code. For example, 6.4.3 is the third bullet under 6.4, AI red teaming methodologies.

Domain 6 closes the loop. Domain 1 introduced AI threats, Domains 2 to 4 governed and built the defences, and Domain 5 ran and responded to the systems. Domain 6 asks how threats are systematically modelled, how the lifecycle is managed so that security survives change, how the supply chain is secured, how systems are tested by attacking them, how findings are judged and reported, and how mitigations are chosen, validated and kept working.

**Note on the outline:** Domain 6 has six sub-objectives and 27 bullets. There is no 6.7. Earlier domains are confirmed against the same ISC2 page.

**Weight:** the ISC2 page does not state domain weights. Confirm Domain 6's weight against the pilot outline PDF.

---

## How the files are organised

| File | Official sub-objective | Bullets covered |
|---|---|---|
| `6.1-ai-threat-modeling-and-intelligence.md` | 6.1 Conduct AI Threat Modeling and Intelligence | 5 |
| `6.2-secure-ai-development-lifecycle-and-change.md` | 6.2 Manage Secure AI Development Lifecycle (AIDLC) and Change Management | 4 |
| `6.3-secure-ai-supply-chain-procurement-and-provenance.md` | 6.3 Secure AI Supply Chain, Procurement, and Provenance | 4 |
| `6.4-ai-security-testing-and-red-teaming.md` | 6.4 Design and Execute AI Security Testing and Red Teaming | 4 |
| `6.5-evaluating-validating-and-reporting-findings.md` | 6.5 Evaluate, Validate, and Report Assessment Findings | 5 |
| `6.6-mitigations-implementation-and-validation.md` | 6.6 Define, Implement, and Validate Mitigations | 5 |
| `05-self-check-and-cheatsheet.md` | All sub-objectives | Scenario questions, cheat sheet, glossary |

**Inside each sub-objective file:**
- **What the outline expects:** the scope of the sub-objective in plain terms
- **Detail:** the concepts, methods and examples
- **Distinctions:** terms and approaches that are easy to confuse
- **Failure modes:** what goes wrong when the work is skipped or done badly
- **Cross-references:** where the topic is covered in more depth elsewhere
- **Self-check:** questions to test yourself before moving on

---

## Exam facts (from ISC2's FAQ)

- 160 test items in a standard linear format, three hours maximum including breaks and information screens
- Candidates cannot skip an item and return to it later. Plan your pace.
- English only, in person at ISC2-authorised Pearson Professional Centers only. No online delivery and no special accommodations for the pilot.
- No charge for the pilot
- Results come 8 to 12 weeks after the pilot exam period, as a pass or fail only. No scores and no domain-specific performance are released for the pilot.
- Pilot appointments are for selected candidates who completed the volunteer interest form by 4 November 2026. Administration begins mid-December 2026 and appointments run until 24 January 2027.
- Candidates must have four years of paid full-time experience in cybersecurity or AI-related fields, with at least two years in cybersecurity. Only one year may be waived for a relevant degree.
- Name, price, maintenance fees and CPE requirements are not yet set for the operational certification.
- ISC2 advises using the exam outline and its suggested references, at `isc2.org/certifications/references`. No official course is available for the pilot.

Do not rely on third-party "pilot question" banks. The scenarios in file 05 are original.

---

## Study order and time

About a week alongside the rest of the syllabus:

1. **Day 1: 6.1.** Threat modelling and intelligence. This gives the method you will use throughout Domain 6.
2. **Day 2: 6.2.** Lifecycle and change management. Connects to 4.3 and 5.1.5.
3. **Day 3: 6.3.** Supply chain and provenance. Connects to 2.5, 3.7 and 4.3.1.
4. **Days 4 and 5: 6.4.** Testing and red teaming. The most practical part of the domain. Connects to 1.5 and 1.6.3.
5. **Day 6: 6.5.** Judging and reporting findings. Connects to 1.3 for the difference between a vulnerability and a limitation.
6. **Day 7: 6.6.** Mitigations and their validation. Connects to 4.4 and 5.4.
7. **Days 8 to 9: file 05.** Then revisit weak areas.

A good way to consolidate the domain is to threat model one system (for example, a RAG assistant with one write-capable tool), then plan its red team, judge the findings, choose mitigations and state how you would validate them. Working this chain once makes all six sub-objectives connect.

---

## Reference standards

- MITRE ATLAS, for adversary tactics and techniques against AI systems
- OWASP Top 10 for LLM Applications (2025) and OWASP's work on agentic AI
- OWASP Top 10 for LLM Applications, as a classification for findings
- NIST AI Risk Management Framework 1.0 and the Generative AI Profile (NIST AI 600-1)
- NIST SP 800-115, Technical Guide to Information Security Testing and Assessment
- Microsoft's STRIDE and the PASTA methodology, for threat modelling
- The MAESTRO framework for multi-agent environments, as named in ISC2's outline
- Cloud Security Alliance's AI Controls Matrix, where your organisation uses it
- The Common Vulnerability Scoring System (CVSS), for technical severity, with its limits noted in 6.5

---

## Scope note

The outline sets the scope. This guide explains each bullet in depth but cannot promise to cover every item the pilot will ask. Testing and threat modelling are practices as well as bodies of knowledge, so the exam is likely to reward sound judgement about scope, proportionality and evidence. Where the guide describes a method, treat it as one common approach rather than the only correct one.
