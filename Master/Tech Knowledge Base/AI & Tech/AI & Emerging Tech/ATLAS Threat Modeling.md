Overview

[MITRE [[MITRE ATLAS]]](https://atlas.mitre.org) is a knowledge base of real‑world adversarial ML attacks, mapped similarly to MITRE ATT&CK. 

Atlas (Adversarial Threat Landscape for Artificial-Intelligence Systems) is a globally accessible, living knowledge base of adversary tactics and techniques against Al-enabled systems based on real-world attack observations and realistic demonstrations from Al red teams and security groups.

It covers:

- Attack techniques
- Adversary goals
- Real case studies
- Defensive mitigations
- AI‑specific kill chains

For financial services, ATLAS is essential for understanding how attackers can manipulate:

- Fraud detection models
- Credit scoring
- AML systems
- LLM‑based customer support
- Automated decision‑making

---

1. ATLAS Attack Categories (High‑Level)

MITRE ATLAS groups attacks into several broad categories:

---

🎯 1. Reconnaissance

Adversaries gather information about:

- Model type
- Training data
- API behaviour
- Decision boundaries

FS Example:

Testing fraud‑detection thresholds by sending varied transaction patterns.

---

🎯 2. Initial Access

Gaining access to:

- ML pipelines
- Feature stores
- Model endpoints
- Training data sources

FS Example:

Compromising a third‑party KYC data provider.

---

🎯 3. Data Manipulation

Includes:

- Data poisoning
- Label flipping
- Feature manipulation
- Synthetic data injection

FS Example:

Poisoning AML training data to reduce detection of certain transaction patterns.

---

🎯 4. Model Manipulation

Attacks targeting the model itself:

- Model extraction
- Model inversion
- Parameter manipulation
- Adversarial examples

FS Example:

Reverse‑engineering a fraud model to craft undetectable transactions.

---

🎯 5. Evasion

Adversaries craft inputs to avoid detection:

- Adversarial examples
- Input perturbation
- Prompt injection

FS Example:

Fraudsters crafting transaction metadata that avoids AML flags.

---

🎯 6. Denial of Service

Disrupting:

- Inference endpoints
- Training pipelines
- LLM context windows

FS Example:

Overloading a credit‑decision API to cause outages.

---

🎯 7. Impact

Final goals:

- Financial gain
- Data theft
- Model corruption
- Regulatory harm
- Customer exploitation

---

2. ATLAS Defensive Mitigations

🔐 Data Protections

- Data validation
- Provenance tracking
- Differential privacy

🛡 Model Protections

- Adversarial training
- Robustness testing
- Model watermarking

🧱 Pipeline Protections

- Secure ML Ops
- Signed models
- Access control

🧭 Governance Protections

- Model cards
- Audit trails
- Human‑in‑the‑loop