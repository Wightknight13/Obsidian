# ISC2 AI Security Certification (Pilot): Domain 3 Study Guide

**Domain 3: AI Data Management, Privacy, and Model Security**

This guide follows ISC2's own numbering. Each study file corresponds to one sub-objective (3.1 to 3.7), and each section heading uses the official bullet text with its code. For example, 3.3.4 is the fourth bullet under 3.3.

Domain 3 is where data and models meet security. Domain 1 introduced the concepts (1.4 data lifecycle and privacy techniques, 1.5 threats), Domain 2 set the governance rules (2.4 data privacy and IP), and Domain 4 covers the architecture and identity controls around models (4.3 pipelines, 4.5 to 4.7 identity). Domain 3 covers what should happen to the data and the model itself: who owns it, how it is protected, how it is kept intact, and what happens when it is traded, shared or retired.

**Weight:** the ISC2 page I checked does not state domain weights. Confirm Domain 3's weight against the pilot outline PDF.

---

## How the files are organised

| File | Official sub-objective | Bullets covered |
|---|---|---|
| `3.1-data-governance-lineage-and-accountability.md` | 3.1 Establish AI Data Governance, Lineage, and Accountability | 6 |
| `3.2-data-privacy-and-compliance-controls.md` | 3.2 Implement Data Privacy and Compliance Controls | 4 |
| `3.3-secure-training-data-and-datasets.md` | 3.3 Secure AI Training Data and Datasets | 5 |
| `3.4-cryptographic-and-data-protection-solutions.md` | 3.4 Apply Cryptographic and Data Protection Solutions | 6 |
| `3.5-model-lifecycle-and-security-governance.md` | 3.5 Manage AI Model Lifecycle and Security Governance | 6 |
| `3.6-model-confidentiality-integrity-and-availability.md` | 3.6 Ensure Model Confidentiality, Integrity, and Availability | 5 |
| `3.7-data-and-model-supply-chain-risk.md` | 3.7 Assess AI Data and Model Supply Chain Risks | 3 |
| `05-self-check-and-cheatsheet.md` | All sub-objectives | Scenario questions, cheat sheet, glossary |

**Inside each sub-objective file:**
- **What the outline expects:** the scope of the sub-objective in plain terms
- **Detail:** the concepts and mechanisms, with examples
- **Distinctions:** terms and approaches that are easy to confuse
- **Failure modes:** what goes wrong when the control is missing
- **Cross-references:** where the topic is covered in more depth elsewhere, to avoid repetition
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

1. **Day 1: 3.1.** Ownership, classification, lineage and the data lifecycle. Everything else in the domain depends on knowing who owns what.
2. **Day 2: 3.2.** Privacy by design, protection techniques and the regulations named. Connects to 1.4.5 and 2.4.
3. **Day 3: 3.3.** Training data integrity, poisoning, backdoors and dataset versioning. Connects to 1.5.3 and 4.3.
4. **Day 4: 3.4.** Encryption, keys, DSPM, DLP and sanitisation. Connects to 4.5.5.
5. **Day 5: 3.5.** Model lifecycle governance, registries and monitoring. Connects to 2.1, 4.3 and 1.3.
6. **Day 6: 3.6.** Protecting the model itself: weights, extraction, watermarking, signing and availability.
7. **Day 7: 3.7.** Supply chain risk for datasets and pre-trained models. Connects to 2.5 and 6.3.
8. **Days 8 to 9: file 05.** Then revisit weak areas.

---

## Reference standards

- NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization
- NIST SP 800-57, Recommendation for Key Management
- NIST Privacy Framework and NIST SP 800-188 (de-identification of government data)
- Regulation (EU) 2016/679, GDPR, and the UK GDPR where relevant
- HHS guidance on HIPAA de-identification (Safe Harbor and Expert Determination)
- PCI DSS v4.0.1, Payment Card Industry Data Security Standard
- Mitchell et al., "Model Cards for Model Reporting" (2019), and Gebru et al., "Datasheets for Datasets" (2018)
- MITRE ATLAS, for the adversarial techniques referenced in 3.3 and 3.6

---

## Scope note

The outline sets the scope. This guide explains each bullet in depth but cannot promise to cover every item the pilot will ask. Regulatory details, such as the status of specific rules and their enforcement, change over time. Check current position before relying on any detail in practice or an exam.
