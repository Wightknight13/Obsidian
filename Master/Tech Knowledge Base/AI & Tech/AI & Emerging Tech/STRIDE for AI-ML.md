Overview

STRIDE is a classic threat‑modelling framework (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege).

For AI/ML, each category maps to new attack surfaces, including:

- Data pipelines
- Model training
- Model inference
- Feature stores
- ML Ops infrastructure
- LLM prompt interfaces
- Third‑party model dependencies

This note adapts STRIDE specifically for AI/ML in financial services, where fraud, AML, credit scoring, and customer‑facing AI systems are high‑value targets.

---

1. STRIDE Categories Adapted for AI/ML

---

🧩 S — Spoofing (Identity & Input Impersonation)

AI/ML‑Specific Threats

- Fake or synthetic data injected into training or inference
- Spoofed user identities to manipulate fraud models
- Impersonation of trusted data sources (e.g., payment networks, KYC providers)
- LLM prompt impersonation (“act as admin”)
- API key theft enabling model misuse

Financial Services Examples

- Fraudsters generating synthetic identities to bypass onboarding models
- Attackers spoofing transaction metadata to evade AML detection

Controls

- Strong authentication for data sources
- Input validation & anomaly detection
- API authentication & rate limiting
- LLM guardrails preventing role‑escalation prompts

---

🧩 T — Tampering (Data, Model, Pipeline Manipulation)

AI/ML‑Specific Threats

- Data poisoning during training
- Feature manipulation at inference
- Model tampering in storage or transit
- Compromised ML pipeline (CI/CD for models)
- Prompt injection altering LLM behaviour

Financial Services Examples

- Attackers poisoning fraud‑detection training data to reduce sensitivity
- Manipulating credit‑scoring inputs to inflate creditworthiness

Controls

- Data integrity checks (hashing, lineage tracking)
- Secure ML pipelines (signed models, RBAC)
- Adversarial training & robustness testing
- Prompt sanitisation & output filtering

---

🧩 R — Repudiation (Lack of Auditability)

AI/ML‑Specific Threats

- No logs of model decisions
- No traceability of training data
- LLM outputs not logged → compliance risk
- Inability to reproduce model behaviour

Financial Services Examples

- Regulators requiring explainability for declined credit decisions
- AML investigations needing audit trails

Controls

- Immutable logging
- Model cards & datasheets
- Versioned datasets & models
- Explainability tooling (SHAP, LIME)

---

🧩 I — Information Disclosure (Data Leakage)

AI/ML‑Specific Threats

- Model inversion attacks
- Membership inference attacks
- LLM leaking sensitive data via prompts
- Training data unintentionally memorised
- Feature store exposure

Financial Services Examples

- Leakage of PII from customer‑service LLMs
- Attackers extracting fraud‑model thresholds

Controls

- Differential privacy
- Output filtering
- Access control on feature stores
- Red‑teaming for data leakage

---

🧩 D — Denial of Service (Model or Pipeline Disruption)

AI/ML‑Specific Threats

- Overloading inference endpoints
- Forcing expensive LLM queries to exhaust resources
- Flooding training pipelines
- Data drift causing model collapse

Financial Services Examples

- Attackers overwhelming fraud‑detection APIs
- LLM chatbots taken offline via prompt loops

Controls

- Rate limiting
- Resource quotas
- Drift monitoring
- Graceful degradation strategies

---

🧩 E — Elevation of Privilege (Gaining Unauthorised Capabilities)

AI/ML‑Specific Threats

- LLM jailbreaks
- Manipulating model parameters
- Privilege escalation via ML Ops platforms
- Abuse of automated decision‑making

Financial Services Examples

- LLM instructed to bypass internal controls
- Attackers modifying fraud‑model thresholds

Controls

- Role‑based access control
- LLM guardrails & policy enforcement
- Segregation of duties in ML Ops
- Human‑in‑the‑loop for high‑risk decisions
- 

## 3. Summary

STRIDE for AI/ML helps you identify traditional threats + ML‑specific attack vectors, especially relevant in financial services where adversaries are motivated and well‑resourced.