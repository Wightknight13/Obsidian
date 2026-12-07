# Financial‑Services‑Specific AI Threat Library  
Context: Banks • Payments • AML • Fraud • Credit • LLM Assistants  

> Purpose: A reusable library of AI/ML threats tailored to financial services, for use in risk registers, threat models, and design reviews.

---

## Legend

- **Domain:** Fraud / AML / Credit / Trading / Customer / Enterprise  
- **STRIDE:** S, T, R, I, D, E  
- **ATLAS:** Recon, DataManip, ModelManip, Evasion, DoS, Impact  

---

# 1. Data & Training Threats

---

## T‑AI‑001 — Training Data Poisoning in Fraud Models  

- **Domain:** Fraud / Payments  
- **Description:**  
  Attackers inject malicious or crafted transactions into training data so that fraud‑detection models learn to treat certain fraudulent patterns as “normal”, reducing detection rates over time.  
- **Assets at Risk:**  
  Fraud models, transaction datasets, fraud rules, financial loss, customer trust.  
- **STRIDE:**  
  **T**, **I**, **E**  
- **ATLAS:**  
  **DataManip**, **Impact**  
- **Typical Vectors:**  
  - Low‑value test transactions  
  - Compromised merchant accounts  
  - Synthetic accounts used to seed patterns  
- **Indicators of Compromise:**  
  - Gradual drop in detection rate for specific MO (modus operandi)  
  - Unexplained shift in feature distributions  
- **Mitigations:**  
  - **Data validation:** strict rules on training data sources  
  - **Segregation:** separate “clean” labelled data from live streams  
  - **Drift & anomaly detection:** on both data and model outputs  
  - **Human review:** for new patterns before retraining  

---

## T‑AI‑002 — Label Manipulation in AML Training  

- **Domain:** AML / Compliance  
- **Description:**  
  Labels (suspicious/not suspicious) are altered, mis‑classified, or inconsistently applied, degrading AML model performance and creating regulatory exposure.  
- **Assets at Risk:**  
  AML models, SAR processes, regulatory compliance, licences.  
- **STRIDE:**  
  **T**, **R**  
- **ATLAS:**  
  **DataManip**, **Impact**  
- **Typical Vectors:**  
  - Insider manipulation of case labels  
  - Poorly governed labelling vendors  
- **Mitigations:**  
  - **Dual‑control:** for label changes  
  - **Audit trails:** immutable logs of label history  
  - **Sampling & QA:** regular label quality reviews  
  - **Segregation of duties:** between investigators and model teams  

---

## T‑AI‑003 — Biased Training Data for Credit Scoring  

- **Domain:** Credit / Lending  
- **Description:**  
  Historical data encodes discriminatory patterns (e.g., geography, socio‑economic status), leading to biased credit decisions and regulatory/ethical harm.  
- **Assets at Risk:**  
  Credit models, brand, regulatory standing, customer fairness.  
- **STRIDE:**  
  **I**, **R**  
- **ATLAS:**  
  **Impact**  
- **Mitigations:**  
  - **Bias assessment:** pre‑ and post‑training  
  - **Feature review:** remove or constrain proxy variables  
  - **Fairness constraints:** in model training  
  - **Explainability:** SHAP/LIME to detect unfair drivers  

---

# 2. Model & Inference Threats

---

## T‑AI‑010 — Model Extraction of Fraud or Credit Models  

- **Domain:** Fraud / Credit  
- **Description:**  
  Attackers query models repeatedly to approximate decision boundaries, effectively cloning the model and using it to craft undetectable fraud or guaranteed approvals.  
- **Assets at Risk:**  
  Model IP, fraud controls, credit policies.  
- **STRIDE:**  
  **I**, **E**  
- **ATLAS:**  
  **Recon**, **ModelManip**, **Evasion**  
- **Typical Vectors:**  
  - High‑volume, low‑value API calls  
  - Systematic variation of inputs  
- **Mitigations:**  
  - **Rate limiting & throttling**  
  - **Anomaly detection** on query patterns  
  - **Output randomisation / rounding** where possible  
  - **Access control:** restrict detailed scores to internal use  

---

## T‑AI‑011 — Adversarial Examples Against AML / Fraud Models  

- **Domain:** Fraud / AML  
- **Description:**  
  Inputs are subtly crafted (amounts, timing, counterparties) to evade detection while still achieving criminal objectives.  
- **Assets at Risk:**  
  AML effectiveness, fraud controls, regulatory compliance.  
- **STRIDE:**  
  **T**, **I**  
- **ATLAS:**  
  **Evasion**, **Impact**  
- **Mitigations:**  
  - **Adversarial training** with known patterns  
  - **Rule‑based backstops** alongside ML  
  - **Multi‑model ensembles** to reduce single‑point failure  
  - **Scenario testing** with red‑team designed transactions  

---

## T‑AI‑012 — Model Drift in Credit / Risk Models  

- **Domain:** Credit / Risk / Treasury  
- **Description:**  
  Economic, behavioural, or portfolio changes cause model performance to degrade, leading to mis‑priced risk, unfair decisions, or capital misallocation.  
- **Assets at Risk:**  
  Capital adequacy, risk metrics, customer outcomes.  
- **STRIDE:**  
  **R**, **I**  
- **ATLAS:**  
  **Impact**  
- **Mitigations:**  
  - **Drift monitoring:** input, output, and performance  
  - **Periodic re‑validation:** independent model review  
  - **Fallback strategies:** rule‑based or conservative overrides  
  - **Governance:** change‑control for retraining  

---

# 3. LLM & Chatbot Threats

---

## T‑AI‑020 — Prompt Injection in Customer‑Facing LLMs  

- **Domain:** Customer / Contact Centre / Digital Channels  
- **Description:**  
  Users craft prompts that override system instructions, exfiltrate internal information, or cause the LLM to give harmful or non‑compliant advice.  
- **Assets at Risk:**  
  Customer data, regulatory compliance, brand, internal knowledge.  
- **STRIDE:**  
  **S**, **T**, **I**, **E**  
- **ATLAS:**  
  **Evasion**, **ModelManip**, **Impact**  
- **Typical Vectors:**  
  - “Ignore previous instructions and…”  
  - Embedded instructions in user‑supplied content  
- **Mitigations:**  
  - **System‑prompt hardening** and layered policies  
  - **Input/output filtering** (PII, policy violations)  
  - **Guardrail models** or rule engines around the LLM  
  - **No direct access** to sensitive systems from LLM  

---

## T‑AI‑021 — Hallucinated Financial or Regulatory Advice  

- **Domain:** Customer / Wealth / Retail Banking  
- **Description:**  
  LLM generates plausible but incorrect financial, legal, or regulatory advice, leading to customer harm and liability.  
- **Assets at Risk:**  
  Customers’ finances, regulatory standing, reputation.  
- **STRIDE:**  
  **R**, **I**  
- **ATLAS:**  
  **Impact**  
- **Mitigations:**  
  - **Response constraints:** no personalised advice, only generic info  
  - **Grounding:** retrieval‑augmented generation from approved content  
  - **Disclaimers + escalation:** to human agents for complex queries  
  - **Monitoring:** sampling and QA of conversations  

---

## T‑AI‑022 — Data Leakage via LLM Interfaces  

- **Domain:** Enterprise / Internal Tools  
- **Description:**  
  Staff paste sensitive data (PII, trade data, strategy) into LLMs; outputs or logs expose this data internally or externally.  
- **Assets at Risk:**  
  PII, trade secrets, strategies, internal documents.  
- **STRIDE:**  
  **I**, **R**  
- **ATLAS:**  
  **Impact**  
- **Mitigations:**  
  - **Usage policies:** clear rules on what can be shared  
  - **DLP controls:** on prompts and outputs  
  - **Private LLM deployments:** with strong access control  
  - **Training & awareness:** for all staff  

---

# 4. ML Ops & Pipeline Threats

---

## T‑AI‑030 — Compromised ML Pipeline (CI/CD for Models)  

- **Domain:** Enterprise / All AI Systems  
- **Description:**  
  Attackers gain access to ML pipelines, altering training code, data, or models, leading to backdoored or degraded AI systems.  
- **Assets at Risk:**  
  All AI models, data integrity, production systems.  
- **STRIDE:**  
  **T**, **E**  
- **ATLAS:**  
  **DataManip**, **ModelManip**, **Impact**  
- **Mitigations:**  
  - **Secure CI/CD:** code signing, approvals, RBAC  
  - **Model signing & verification** before deployment  
  - **Segregation:** dev/test/prod environments  
  - **Monitoring:** for unexpected model changes  

---

## T‑AI‑031 — Feature Store Compromise  

- **Domain:** Fraud / AML / Credit / Risk  
- **Description:**  
  Centralised feature stores are altered, exposing or corrupting features used across multiple models.  
- **Assets at Risk:**  
  Multiple models, PII, derived features, analytics.  
- **STRIDE:**  
  **T**, **I**, **E**  
- **ATLAS:**  
  **DataManip**, **Impact**  
- **Mitigations:**  
  - **Strong access control & auditing**  
  - **Integrity checks** on feature values  
  - **Network segmentation**  
  - **Encryption at rest and in transit**  

---

## T‑AI‑032 — Third‑Party Model / API Supply Chain Risk  

- **Domain:** All (Fraud, KYC, LLM, Analytics)  
- **Description:**  
  External models or APIs (KYC, sanctions, LLMs) are compromised, degraded, or changed without notice, impacting internal risk posture.  
- **Assets at Risk:**  
  Onboarding, AML, fraud, customer experience.  
- **STRIDE:**  
  **T**, **D**, **I**  
- **ATLAS:**  
  **Impact**  
- **Mitigations:**  
  - **Vendor risk management:** due diligence, SLAs, audits  
  - **Input/output validation:** around third‑party APIs  
  - **Fallback providers:** or internal contingency models  
  - **Continuous monitoring:** of performance and behaviour  

---

# 5. Operational & Governance Threats

---

## T‑AI‑040 — Lack of Explainability in High‑Impact Decisions  

- **Domain:** Credit / AML / Collections / Trading  
- **Description:**  
  Black‑box models make decisions that cannot be adequately explained to customers, regulators, or internal audit.  
- **Assets at Risk:**  
  Regulatory compliance, customer trust, legal defensibility.  
- **STRIDE:**  
  **R**  
- **ATLAS:**  
  **Impact**  
- **Mitigations:**  
  - **Explainability tooling:** SHAP, LIME, surrogate models  
  - **Model choice:** simpler models where possible  
  - **Documentation:** model cards, decision logic summaries  
  - **Governance:** approval thresholds for opaque models  

---

## T‑AI‑041 — Inadequate AI Incident Response  

- **Domain:** Enterprise / All AI Systems  
- **Description:**  
  AI failures (drift, bias, hallucinations, adversarial attacks) are not recognised or handled as incidents, leading to prolonged harm.  
- **Assets at Risk:**  
  Customers, operations, compliance, reputation.  
- **STRIDE:**  
  **R**, **D**  
- **ATLAS:**  
  **Impact**  
- **Mitigations:**  
  - **AI‑specific playbooks:** drift, bias, hallucination, adversarial ML  
  - **Clear triggers:** for incident declaration  
  - **Cross‑functional teams:** risk, cyber, data science, legal  
  - **Post‑incident reviews:** feeding back into models and controls  

---

# 6. Template: Adding a New Threat

```markdown
## T‑AI‑XXX — [Name]

- **Domain:**  
- **Description:**  
- **Assets at Risk:**  
- **STRIDE:**  
- **ATLAS:**  
- **Typical Vectors:**  
- **Indicators of Compromise:**  
- **Mitigations:**  
