# ISC2 AI Security Certification (Pilot): Domain 5 Study Guide

**Domain 5: Secure AI Operations and Incident Response (IR)**

This guide follows ISC2's own numbering. Each study file corresponds to one sub-objective (5.1 to 5.7), and each section heading uses the official bullet text with its code. For example, 5.5.3 is the third bullet under 5.5.

Domain 5 covers what happens after an AI system is live. Domains 1 to 4 describe how to build and govern it, and Domain 6 covers testing and threat modelling. Domain 5 asks how the system is run day to day, how its behaviour is observed, how threats and misuse are detected, how vulnerabilities are managed, how incidents are contained, investigated and recovered from, and what is learned afterwards.

**Weight:** the ISC2 page I checked does not state domain weights. Confirm Domain 5's weight against the pilot outline PDF.

---

## How the files are organised

| File | Official sub-objective | Bullets covered |
|---|---|---|
| `5.1-ai-secops-foundations-and-readiness.md` | 5.1 Establish AI SecOps Foundations and Operational Readiness | 5 |
| `5.2-monitoring-logging-and-telemetry.md` | 5.2 Monitor, Log, and Collect AI Security Telemetry | 5 |
| `5.3-runtime-threat-detection.md` | 5.3 Detect Runtime Threats, Misuse, and Compromises | 5 |
| `5.4-vulnerability-and-asset-posture.md` | 5.4 Manage AI Vulnerabilities and Asset Posture | 5 |
| `5.5-ai-incident-response-and-containment.md` | 5.5 Respond to and Contain AI Security Incidents | 5 |
| `5.6-investigation-eradication-and-forensics.md` | 5.6 Investigate, Eradicate, and Perform Forensics on AI Incidents | 5 |
| `5.7-recovery-continuity-and-post-incident-review.md` | 5.7 Execute Recovery, Business Continuity (BC), and Post-Incident Reviews | 5 |
| `05-self-check-and-cheatsheet.md` | All sub-objectives | Scenario questions, cheat sheet, glossary |

**Inside each sub-objective file:**
- **What the outline expects:** the scope of the sub-objective in plain terms
- **Detail:** the concepts, mechanisms and examples
- **Distinctions:** terms and approaches that are easy to confuse
- **Failure modes:** what goes wrong when the control is missing
- **Cross-references:** where the topic is covered in more depth elsewhere
- **Self-check:** questions to test yourself before moving on

---

## Exam facts

- 160 multiple-choice items across six domains, linear format, three hours maximum, English only
- In person at ISC2-authorised Pearson Professional Centers only
- No charge for the pilot
- Pass or fail is released 8 to 12 weeks after the pilot window, with no domain-level scores
- Pilot appointments run from mid-December 2026 to 24 January 2027, for selected candidates who completed the volunteer form by 4 November 2026
- The operational certification may differ from the pilot in name, price, maintenance and item mix
- No official courses yet. ISC2 suggests its references at `isc2.org/certifications/references`.

Do not rely on third-party "pilot question" banks. The scenarios in file 05 are original.

---

## Study order and time

About a week alongside the rest of the syllabus:

1. **Day 1: 5.1.** Operational foundations, roles, release requirements and playbooks. Everything else assumes an operating model exists.
2. **Day 2: 5.2.** Telemetry. You cannot detect or investigate what you did not log.
3. **Day 3: 5.3.** Runtime detection of threats and misuse. Connects to 1.5 and 4.6.
4. **Day 4: 5.4.** Vulnerability and asset management. Connects to 2.3.5 and 6.2.
5. **Day 5: 5.5.** Triage taxonomy, escalation and containment.
6. **Day 6: 5.6.** Investigation, eradication and forensics.
7. **Day 7: 5.7.** Recovery, business continuity and learning. Connects to 4.3.5 and 4.7.
8. **Days 8 to 9: file 05.** Then revisit weak areas.

For incident response, practise tracing a single scenario through all seven files. A scenario such as "a prompt injection causes an agent to send customer data externally" touches almost every sub-objective, and working through it end to end is the best preparation.

---

## Reference standards

- NIST SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management (2025), which maps incident response to the NIST Cybersecurity Framework 2.0 functions
- NIST Cybersecurity Framework 2.0 (Govern, Identify, Protect, Detect, Respond, Recover)
- NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization
- NIST SP 800-92 (log management), or its current successor guidance
- MITRE ATLAS, for AI adversary tactics and techniques used in kill chain reconstruction
- OWASP Top 10 for LLM Applications (2025), for the risk categories used in triage
- Your organisation's own incident response plan, which the exam may assume you can adapt

---

## Scope note

The outline sets the scope. This guide explains each bullet in depth but cannot promise to cover every item the pilot will ask. Incident response is a practice as much as a body of knowledge, so the exam is likely to reward sound judgement about sequencing and priorities. Where the guide suggests an order of actions, treat it as a common approach rather than a fixed rule.
