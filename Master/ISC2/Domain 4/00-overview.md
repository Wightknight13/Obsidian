# ISC2 AI Security Certification (Pilot): Domain 4 Study Guide

**Domain 4: Secure AI Architecture, Engineering, and Identity and Access Management (IAM)**
**Weight: 18% of the pilot exam (about 29 of 160 items)**

This guide follows ISC2's own numbering. Each study file corresponds to one sub-objective (4.1 to 4.7), and each section heading uses the official bullet text with its code (for example, 4.5.3 is the third bullet under 4.5). Nothing in the official bullets has been dropped or regrouped.

---

## How the files are organised

| File | Official sub-objective | Bullets covered |
|---|---|---|
| [[4.1-ai-architecture-and-secure-design]] | 4.1 Apply AI Architecture and Secure Design Principles | 5 |
| [[4.2-secure-ai-infrastructure-and-platforms]] | 4.2 Architect Secure AI Infrastructure and Platforms | 5 |
| [[4.3-secure-data-and-model-deployment-pipelines]] | 4.3 Secure Data and Model Deployment Pipelines (MLOps/LLMOps) | 5 |
| [[4.4-ai-guardrails-and-controls]] | 4.4 Design and Implement AI Guardrails and Controls | 4 |
| [[4.5-ai-identification-and-authentication]] | 4.5 Implement AI Identification and Authentication Strategies | 5 |
| [[4.6-ai-authorization-and-access-control]] | 4.6 Design and Enforce AI Authorization and Access Controls | 4 |
| [[4.7-identity-lifecycle-and-auditing]] | 4.7 Manage Identity Lifecycle and Auditing | 4 |
| [[ISC2/Domain 4/05-self-check-and-cheatsheet\|05-self-check-and-cheatsheet]] | All sub-objectives | Scenario questions, cheat sheet, glossary |

**Inside each sub-objective file:**
- **What the outline expects:** the scope of the bullet, in plain terms
- **Detail:** the concepts, mechanisms and worked examples you need
- **Distinctions:** pairs of terms or controls that are easy to confuse
- **Failure modes:** what goes wrong when the control is missing
- **Self-check:** questions to test yourself before moving on

---

## Exam facts

- 160 multiple-choice items, linear format, three hours maximum, English only
- In person at ISC2-authorised Pearson Professional Centers only
- No charge for the pilot
- Pass or fail is released 8 to 12 weeks after the pilot window; no domain-level scores
- Pilot appointments run from mid-December 2026 to 24 January 2027, for selected candidates
- The operational certification may differ from the pilot in name, price, maintenance and item mix
- Official courses are not yet available. ISC2's suggested references are at `isc2.org/certifications/references`.

Do not rely on third-party "pilot question" banks. The scenarios in file 05 are original.

---

## Study order and time

Roughly four weeks, about 8 to 10 hours a week:

1. **Week 1:** 4.1 and 4.2. Architecture and infrastructure give you the trust-boundary vocabulary the rest depends on.
2. **Week 2:** 4.3 and 4.4. Pipelines and guardrails show where controls sit in the system.
3. **Week 3:** 4.5 and 4.6. Identity and authorisation are the densest material. Give them the most time.
4. **Week 4:** 4.7 and then file 05. Lifecycle and audit tie the identity material together, and the scenarios test everything.

For each file, close the document and explain each bullet aloud from memory. Then check the gaps.

---

## Reference standards

These public sources underpin most of the content. Read the sections that match the sub-objective you are on.

- [[NIST AI Framework|NIST AI Risk Management Framework 1.0]] and the Generative AI Profile ([[NIST AI 600-1]])
- [[NIST SP 800-207]], [[Zero Trust Architecture]]
- [[NIST SP 800-63B]], Digital Identity Guidelines: Authentication and Lifecycle Management
- [[OWASP AI Top 10|OWASP Top 10 for LLM Applications (2025)]], in particular LLM06 [[Excessive Agency]] and LLM10 [[Unbounded Consumption]]
- OWASP API Security Top 10 (2023)
- [[MITRE ATLAS]]
- [[OAuth 2.0]] (RFC 6749), [[Token Exchange]] (RFC 8693), [[Mutual TLS|mutual TLS]] for OAuth (RFC 8705), Resource Indicators (RFC 8707), [[JWT-Cheatsheet|JWT]] Profile for OAuth 2.0 Access Tokens (RFC 9068)
- The current [[Model Context Protocol]] authorisation specification
- [[SLSA]] and [[Sigstore]] documentation for artifact provenance and signing
- Your cloud provider's workload identity and [[Confidential Computing|confidential computing]] documentation

---

## Scope note

The outline sets the scope. This guide explains each bullet in depth, but it cannot promise to cover every item the pilot will ask. Where the guide says "typically" or "a common approach", it describes recommended practice rather than a rule that will be tested as absolute. Check the live outline before your exam, because the pilot may change.
