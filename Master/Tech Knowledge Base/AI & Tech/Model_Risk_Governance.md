# Model Risk Governance — AI in Financial Services

**Tags:** #model-risk #governance #ai #fca #pra #sr11-7 #specialism  
**Status:** Living Document  
**Last Updated:** 2026-05

---

## Why This Matters for a Security Professional

Model risk governance is traditionally the domain of [[quants]], risk managers, and model validation teams. However, as AI/ML models proliferate — and particularly as LLMs and agentic systems enter production — the security professional's threat modelling skills are increasingly essential to model risk work.

The gap in most banks today: **model risk teams understand statistics and regulatory compliance but lack AI security depth; security teams understand attack surfaces but haven't engaged with model risk frameworks.** Bridging this gap is a significant career differentiator.

---

## Foundational Framework: SR 11-7 and Its AI Equivalents

### SR 11-7 (Federal Reserve, 2011)

The US Federal Reserve's Supervisory Guidance on Model Risk Management. Though a US regulatory instrument, [[SR 11-7]] has become the global *de facto* standard for model risk management in financial services. UK banks apply it as best practice regardless of jurisdiction.

**SR 11-7 defines a model as:**
> *"A quantitative method, system, or approach that applies statistical, economic, financial, or mathematical theories, techniques, and assumptions to process input data into quantitative estimates."*

**The three pillars of SR 11-7:**
1. **Model Development, Implementation, and Use** — robust documentation, testing, validation before deployment
2. **Model Validation** — independent review of model purpose, methodology, data, outputs
3. **Governance, Policies, and Controls** — inventory, ownership, ongoing monitoring, change management

---

### How SR 11-7 Applies to AI/LLMs

Traditional SR 11-7 was designed for quantitative models (credit scoring, VaR, pricing). LLMs and agentic systems challenge the framework in several ways:

| SR 11-7 Concept | Traditional Model | LLM / AI Agent |
|---|---|---|
| **Model boundary** | Well-defined inputs and outputs | Context-dependent; outputs vary non-deterministically |
| **Validation** | Back-testing, statistical tests | Evaluation benchmarks, red teaming, adversarial testing |
| **Documentation** | Full mathematical specification | Foundation model = black box; only fine-tuning/prompt is documented |
| **Change management** | Version-controlled code | Model weights updated by vendor; prompt changes have model-level impact |
| **Explainability** | Coefficients, feature importance | Attention mechanisms partially interpretable; outputs often not |
| **Data lineage** | Known training data | Foundation model training data often unknown |

---

### UK Regulatory Framework

#### PRA SS1/23 — Model Risk Management Principles for Banks (2023)

The PRA's model risk management supervisory statement, effective May 2024. This is the primary UK regulatory instrument. It establishes five principles:

| Principle | Description |
|---|---|
| **MRM1** | Model identification and model risk classification |
| **MRM2** | Governance and oversight |
| **MRM3** | Model development, implementation and use |
| **MRM4** | Independent model validation |
| **MRM5** | Model risk mitigants |

**AI/LLM relevance:** SS1/23 explicitly acknowledges that AI/ML models present new challenges and expects firms to adapt their MRM frameworks accordingly. Key implication: **any LLM used in a regulated process or decision-making is likely a model under SS1/23.**

#### FCA Guidance on AI and Machine Learning (FG21/1)

FCA guidance requiring firms to:
- Ensure AI/ML models are explainable (where decisions affect customers)
- Maintain human oversight of AI-assisted decisions
- Test models for bias and fairness
- Apply Consumer Duty expectations to AI-assisted customer interactions

#### Bank of England / FCA Discussion Paper DP5/22

Joint paper on AI and ML in financial services. Identifies key risks:
- Model performance degradation
- Explainability challenges
- Data quality and bias
- Vendor/third-party dependency
- Concentration risk (multiple firms using same foundation models)

---

## Model Lifecycle — AI Risk at Each Stage

### Stage 1: Identification and Classification

**Question:** Is this thing a "model" for MRM purposes?

**AI/LLM classification criteria:**
- Is it used to support or make decisions that affect customers, risk exposures, or financial outcomes?
- Does it generate outputs that influence human or automated actions?
- Is it used in a regulated activity?

If yes to any: likely a model requiring formal MRM treatment.

**Risk tiering for AI models:**

| Tier | Criteria | Examples | MRM Intensity |
|---|---|---|---|
| **High** | Customer-facing decisions, credit/fraud/AML, regulatory reporting | Credit decisioning AI, fraud detection ML | Full SR 11-7 / SS1/23 treatment |
| **Medium** | Internal decision support, process automation with oversight | Summarisation tool for analysts, internal Q&A copilot | Streamlined validation, monitoring |
| **Low** | Productivity tools, no regulated decision impact | Internal HR chatbot, code assistant | Lightweight governance, DLP controls |

---

### Stage 2: Development and Documentation

**Documentation requirements for AI models:**

- **Model purpose and use case** — what decisions does it support?
- **Model description** — foundation model used, fine-tuning approach, prompt engineering
- **Training data** (where applicable) — source, quality, bias assessment
- **Input data** — what data is fed to the model at inference; data quality controls
- **Output specification** — what outputs are produced; how are they used?
- **Assumptions and limitations** — known failure modes, out-of-scope uses
- **Performance metrics** — accuracy, precision/recall, hallucination rate, latency
- **Bias and fairness assessment** — demographic parity, disparate impact testing

**Security-specific documentation:**
- Threat model for the system
- Data classification of inputs and outputs
- Access controls and authentication
- Prompt security review

---

### Stage 3: Validation

Independent model validation is the cornerstone of MRM. For AI/LLMs, validation needs to go beyond statistical testing.

**Validation framework for LLMs:**

#### Conceptual Soundness Review
- Is the model appropriate for the use case?
- Are the limitations understood and documented?
- Is the prompting strategy sound?
- Is the foundation model vendor's safety and alignment approach understood?

#### Performance Testing
- **Accuracy/quality benchmarks** — does the model produce correct, useful outputs on representative test sets?
- **Hallucination testing** — rate and type of fabrications on domain-specific queries
- **Consistency testing** — does the model produce consistent outputs for the same inputs? (important for regulated decisions)
- **Boundary testing** — how does the model behave at the edges of its defined use case?

#### Adversarial / Security Testing (where security meets MRM)
- **Prompt injection testing** — can the model be manipulated via adversarial inputs?
- **Jailbreaking** — can safety controls be bypassed?
- **Data extraction** — can training data or system prompt be extracted?
- **Bias elicitation** — are there inputs that surface harmful biases?

#### Ongoing Monitoring
- Performance degradation over time (model drift equivalent)
- Distribution shift in inputs
- Hallucination rate monitoring
- User feedback and escalation rates

---

### Stage 4: Deployment and Use

**Use controls:**
- Deployment to approved environments only
- User training on model limitations
- Clear disclosure to users that they are interacting with AI
- Human review requirements for high-stakes outputs

**Change management:**
- Changes to prompts should be treated as model changes — subject to review and documentation
- Foundation model updates (vendor-driven) require re-validation
- Changes to connected data sources require impact assessment

---

### Stage 5: Ongoing Monitoring and Review

**Monitoring programme:**
- Regular performance reviews against baseline metrics
- Incident tracking (model errors, adversarial events, unexpected outputs)
- Periodic re-validation against updated test sets
- Annual full review for high-risk models

**Model inventory:**
- Maintain a model inventory including all AI/LLM deployments
- Record: purpose, owner, data connections, risk tier, validation status, next review date
- Flag gaps in validation coverage

---

## Communicating AI Risk to Risk Committees

This is where security professionals often struggle — translating technical findings into governance language.

### Framing Principles

**Use risk language, not technical language:**
- ❌ "The agent is vulnerable to indirect prompt injection via its SharePoint knowledge source"
- ✅ "The agent can be manipulated via documents uploaded to SharePoint, potentially causing it to take unauthorised actions or disclose confidential data — this is a customer data risk and operational risk event"

**Anchor to existing risk taxonomy:**
- Operational risk (model error, agent acting outside intended scope)
- Conduct risk (AI-assisted decisions creating unfair customer outcomes)
- Third-party/outsourcing risk (dependency on Microsoft, Google, or OpenAI)
- Data risk (training data quality, data leakage, GDPR obligations)
- Reputational risk (AI errors visible to customers)

**Use scenarios and impact, not threat descriptions:**

| Technical Finding | Board-Level Framing |
|---|---|
| Prompt injection vulnerability | "An attacker could manipulate our AI agent to take actions on behalf of the bank without authorisation, such as sending external communications or modifying customer records" |
| Overprivileged connector | "Our AI agent has access to customer data far beyond what is needed for its function — this creates GDPR exposure and increases the blast radius of any security incident" |
| Hallucination risk | "The AI may provide incorrect information to customers or analysts, creating Consumer Duty and potential misselling risk if outputs are acted on without verification" |
| No logging | "We cannot reconstruct what the AI did or said in the event of an incident — we have no audit trail for regulatory enquiries" |

---

## Key Risk Metrics for AI/LLM Models

| Metric | Description | Typical Threshold |
|---|---|---|
| Hallucination rate | % of outputs containing fabricated facts | < 2% for regulated use cases |
| Refusal rate | % of appropriate queries refused | Monitor for both too high and too low |
| Adversarial success rate | % of adversarial prompts that bypass controls | 0% target; measure in testing |
| Data leakage incidents | Instances of sensitive data in outputs | 0 target |
| Mean time to detect (MTTD) | Time to detect model misbehaviour | Define SLA per risk tier |
| Validation coverage | % of deployed models with current validation | 100% target for Tier 1 and 2 |

---

## Model Risk Governance Framework — Summary Structure

A complete AI MRM framework for a bank should include:

1. **Policy** — AI model risk policy defining scope, classification, ownership, requirements
2. **Standards** — Technical standards for AI development, testing, documentation, security
3. **Model Inventory** — Centralised register of all AI/ML deployments
4. **Validation Methodology** — How models are independently reviewed, including adversarial testing
5. **Change Management** — Process for prompt changes, model updates, and new data connections
6. **Monitoring Programme** — Ongoing performance, security, and fairness monitoring
7. **Incident Management** — Process for responding to model errors, adversarial events, data incidents
8. **Training** — Model owners, developers, and users understand their responsibilities

---

## Learning Pathway

### Foundational
- [ ] Read SR 11-7 (original Federal Reserve document)
- [ ] Read PRA SS1/23 (Model Risk Management Principles for Banks)
- [ ] Read FCA FG21/1 (AI and ML guidance)
- [ ] Understand the difference between model development, validation, and governance roles in a bank

### Intermediate
- [ ] Apply MRM risk tiering to the AI models deployed in your bank
- [ ] Develop a security input to the model validation methodology (adversarial testing section)
- [ ] Draft a one-page "AI model risk briefing" for a non-technical risk committee
- [ ] Attend or review output from a Model Risk Committee meeting

### Advanced
- [ ] Develop a bank-internal AI model inventory template
- [ ] Create an adversarial testing protocol to feed into formal model validation
- [ ] Engage with model risk team to establish joint AI security/model risk reviews
- [ ] Track regulatory developments — FCA and PRA are actively developing further AI guidance

---

## Related Notes

- [[Agentic AI Threat Modelling]]
- [[Copilot Studio Security]]
- [[GCP Vertex AI Security]]
- [[OWASP LLM Top 10]]
- [[ISO 42001]]
- [[FCA Regulatory Horizon]]
- [[AI Security Architecture MOC]]
