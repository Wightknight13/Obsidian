# NCSC Guidelines for Secure AI System Development

**Source:** UK National Cyber Security Centre (NCSC), co-sealed with CISA and 21+ international agencies (all G7 members) **Published:** 27 November 2023 · **Version:** 1.0 (last reviewed 27 Nov 2023 — still the current version as of August 2026; see note on agentic AI at the end) **Reference:** https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development **PDF:** https://www.ncsc.gov.uk/sites/default/files/documents/Guidelines-for-secure-AI-system-development.pdf

## Overview

These are the first globally-agreed guidelines of their kind for building cyber security into AI systems from the outset, whether built from scratch or on top of third-party tools and services. They're aimed primarily at **providers** of AI systems — organisations hosting models or consuming external APIs — but are written for the full range of stakeholders: data scientists, developers, managers, decision-makers and risk owners.

Core position: security is a **precondition for AI safety** (supporting resilience, privacy, fairness, reliability and predictability), not a secondary concern layered on afterwards. The guidelines follow a **secure by default** approach and align with the NCSC's own secure development and deployment guidance, NIST's Secure Software Development Framework, and CISA's Secure by Design principles. Three cross-cutting priorities run through the whole document:

- taking ownership of security outcomes for customers
- embracing radical transparency and accountability
- building organisational structure and leadership so secure-by-design is a genuine business priority

The guidance is organised around four life cycle stages: **secure design → secure development → secure deployment → secure operation and maintenance.**

---

## 1. Secure design

### Raise staff awareness of threats and risks

System owners and senior leaders should understand AI-specific threats and mitigations. Data scientists and developers stay current on security threats and failure modes to inform risk owners. Users get guidance on AI-specific risks (e.g. via standard InfoSec training), and developers are trained in secure coding and responsible AI practice.

### Model the threats to your system

Apply a holistic threat-modelling process covering impact to the system, users, the organisation and wider society if an AI component is compromised or behaves unexpectedly. This includes AI-specific threats (see MITRE ATLAS) and recognising that sensitive/valuable data makes a system a more attractive target — a risk that grows as AI systems become higher-value targets and as AI itself enables new automated attack techniques.

### Design your system for security as well as functionality and performance

Confirm AI is actually the right approach for the task, then weigh design choices against the threat model alongside functionality, UX, deployment environment, performance, assurance, oversight, and ethical/legal requirements. Specific considerations:

- **Supply chain:** justify the choice to train from scratch vs. use/fine-tune an existing model vs. call an external API; due-diligence external model providers' security posture; due-diligence external libraries (e.g. confirm they don't load untrusted models in ways that expose arbitrary code execution); sandbox/scan third-party models or serialised weights as untrusted code; apply controls (e.g. login/confirmation) before sending data to external APIs; sanitise inputs, including user feedback or continuous-learning data fed back into the model.
- **Development practice:** integrate AI development into existing secure SDLC practice, using languages/environments that reduce known vulnerability classes.
- **Action-taking components:** if AI can trigger real-world actions (editing files, calling external systems), apply appropriate restrictions — including external AI and non-AI fail-safes where needed.
- **User interaction:** give usable outputs without leaking unnecessary detail to a potential attacker; provide guardrails on outputs; secure any external-facing API against attacks on the underlying AI; ship the most secure settings by default; apply least privilege; explain riskier capabilities and require opt-in; communicate prohibited use cases and point to alternatives.

### Consider security benefits and trade-offs when selecting your AI model

Model choice (architecture, configuration, training data, algorithm, hyperparameters) should be threat-model-informed and periodically reassessed. Factors to weigh:

- model complexity/architecture/parameter count (affects data needs and robustness to input variation)
- fitness for purpose and ease of adaptation (e.g. via fine-tuning)
- interpretability/explainability for debugging, audit or regulatory needs — sometimes a simpler, more transparent model beats a larger opaque one
- training data characteristics: size, integrity, quality, sensitivity, age, relevance, diversity
- value of model hardening (e.g. adversarial training), regularisation, privacy-enhancing techniques
- provenance/supply chain of the model, training data, and associated tooling

(See also NCSC's _Machine Learning Principles_ for more detail.)

---

## 2. Secure development

### Secure your supply chain

Assess and monitor AI supply-chain security across the system life cycle; hold suppliers to the same standards as your own organisation, and apply existing risk management policy where they can't comply. Source hardware/software components (models, data, libraries, middleware, frameworks, APIs) from verified providers, well-secured and well-documented. Have failover options ready for mission-critical systems. Use resources like NCSC Supply Chain Guidance and frameworks like SLSA (Supply Chain Levels for Software Artifacts) to track attestations.

### Identify, track and protect your assets

Understand the value of AI-related assets — models, data (including user feedback), prompts, software, documentation, logs, and assessments (including known unsafe capabilities/failure modes) — both as investment and as attacker targets. Treat logs as sensitive data. Know where assets live, track/version/authenticate/secure them, and be able to restore to a known-good state after compromise. Have processes to govern what data AI systems can access and how AI-generated content is handled according to its sensitivity (and that of its inputs).

### Document your data, models and prompts

Document the full life cycle of models, datasets, and system/meta-prompts: training data sources (including fine-tuning and feedback data), intended scope and limitations, guardrails, cryptographic hashes/signatures, retention period, review frequency, and known failure modes. Use structures like model cards, data cards, and SBOMs to support transparency and accountability.

### Manage your technical debt

Track and manage technical debt across the AI system life cycle (not inherently bad, but must be managed deliberately). Recognise it's harder to manage in AI contexts than standard software, given rapid development cycles and immature tooling/protocols. Life cycle plans — including decommissioning — should assess and mitigate risk to future similar systems.

---

## 3. Secure deployment

### Secure your infrastructure

Apply standard infrastructure security principles across the whole system life cycle. Access-control APIs, models, data, and their training/processing pipelines in both R&D and production, with appropriate environment segregation for sensitive code/data — this also mitigates standard attacks aimed at stealing or degrading a model.

### Protect your model continuously

Attackers can reconstruct model functionality or training data via direct access (stolen weights) or indirect access (querying via an app/service), or tamper with models/data/prompts to make outputs untrustworthy. Mitigate by applying standard cyber security best practice, controlling the query interface to detect/prevent access, modification or exfiltration attempts, and computing/sharing cryptographic hashes or signatures for model files and datasets as soon as trained (with good key management). For highly sensitive use cases, consider privacy-enhancing technologies such as differential privacy or homomorphic encryption.

### Develop incident management procedures

Assume security incidents will happen: build and regularly reassess incident response, escalation and remediation plans across different scenarios. Keep offline backups of critical resources. Train responders specifically on AI-related incidents. Give customers/users high-quality audit logs and other security information at no extra charge to support their own incident response.

### Release AI responsibly

Only release models/applications/systems after appropriate security evaluation (benchmarking, red-teaming — alongside separate safety/fairness testing), and be transparent with users about known limitations and failure modes.

### Make it easy for users to do the right things

Assess each new setting/configuration against its business benefit vs. the security risk it introduces — ideally the most secure setting is the only option; where configuration is needed, default to broadly secure (secure by default). Apply controls to prevent malicious use/deployment. Give users guidance on appropriate use, including limitations and failure modes, and be clear about which security responsibilities sit with the user vs. the provider, and how/where their data is used, accessed or stored (e.g. retraining, human review).

---

## 4. Secure operation and maintenance

### Monitor your system's behaviour

Measure model/system outputs and performance to detect sudden or gradual behavioural change, enabling identification of intrusions, compromise, or natural data drift.

### Monitor your system's input

Monitor and log inputs (inference requests, queries, prompts) in line with privacy/data protection requirements, to support compliance, audit, investigation and remediation. Consider explicit detection of out-of-distribution or adversarial inputs, including attempts to exploit data-preparation steps (e.g. image cropping/resizing).

### Follow a secure by design approach to updates

Ship automated updates by default via secure, modular update procedures. Treat major updates as new versions given that data/model/prompt changes can shift system behaviour, and testing/evaluation should reflect that. Support users in evaluating and responding to changes (e.g. preview access, versioned APIs).

### Collect and share lessons learned

Participate in information-sharing communities across industry, academia and government. Maintain open internal/external feedback channels on system security, including consent for security researchers to research and report vulnerabilities. Escalate to the wider community where needed (e.g. publishing bulletins with full CVE detail) and remediate quickly.

---

## Note on agentic AI (2026 context)

The NCSC has been actively publishing follow-on guidance specifically on **agentic AI** through 2026, building on this base document rather than replacing it:

- _Thinking carefully before adopting agentic AI_ (blog, 15 May 2026) — urges organisations to "walk before you run" with autonomous systems.
- _Managing the cyber risk of agentic AI_ (blog, 20 Aug 2026) — recommends safeguards, sandboxing and active human oversight to capture the benefits of autonomy while limiting unintended activity.
- _Cyber Shield: the path to an agentic AI future for cyber defence_ (blog, 7 Jul 2026) — on a sovereign, national-scale defensive capability initiative.

These sit alongside (and reference back to) the core Guidelines above rather than superseding them — worth reading together with the [OWASP Top 10 for Agentic Applications](https://claude.ai/chat/owasp-agentic-ai-top-10-2026.md) for anything agent-specific, since the NCSC document predates the current wave of autonomous/tool-using agents.

---

_Note: this document paraphrases and summarises the NCSC Guidelines for Secure AI System Development (v1.0, Nov 2023) for internal reference. For the authoritative text, see the PDF link above._