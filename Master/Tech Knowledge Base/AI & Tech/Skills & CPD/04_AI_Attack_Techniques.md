# 04 — AI Attack Techniques

> **Tags:** #attack-techniques #adversarial-ml #ATLAS #prompt-injection #LLM
> **Related:** [[MOC_AI_ThreatIntel_Career]] | [[03_AI_Threat_Actor_Landscape]] | [[05_Financial_Sector_Context]]
> **Status:** 🟢 Active

---

## Framework

This note maps AI attack techniques using **MITRE ATLAS** as the primary taxonomy, supplemented by **OWASP LLM Top 10** for LLM-specific attacks, and practical FS context throughout.

Two dimensions to keep in mind:
- **Attacks ON AI systems** — targeting the model, pipeline, or AI-dependent infrastructure
- **AI used IN attacks** — adversaries leveraging AI to enhance conventional TTPs

Both are in scope for AI Threat Intelligence.

---

## Part 1: Attacks ON AI Systems

### 1.1 Evasion Attacks

**What:** Crafting inputs specifically designed to cause an AI model to produce incorrect outputs, while appearing legitimate to human observers.

**Mechanism:** Adversarial examples — inputs with small, often imperceptible perturbations that push the model's classification across a decision boundary.

| Variant | Description | FS Application |
|---|---|---|
| White-box evasion | Attacker has full model access (weights, architecture) | Internal threat, stolen model |
| Black-box evasion | Attacker only has API access (query and observe) | Most realistic enterprise scenario |
| Transfer attacks | Adversarial examples from one model applied to another | Targeting FS models using public proxies |
| Physical domain attacks | Adversarial perturbations in physical world (images, audio) | Document fraud, biometric bypass |

**FS Relevance:**
- Evading fraud detection models (transaction classification)
- Bypassing AI-based KYC/identity verification (adversarial document images)
- Circumventing AI-based behavioural biometrics

**ATLAS Technique:** AML.T0015 — Evade ML Model

---

### 1.2 Poisoning Attacks

**What:** Corrupting the training data or fine-tuning process to degrade model performance or introduce backdoors.

| Variant | Description |
|---|---|
| Data poisoning | Injecting malicious samples into training data |
| Backdoor / Trojan | Embedding a hidden trigger — model behaves normally until trigger input activates malicious behaviour |
| Model poisoning | Directly manipulating model weights (supply chain attack) |
| Federated learning poisoning | Injecting malicious updates in distributed training |

**FS Relevance:**
- Poisoning fraud detection models to allow specific fraudulent patterns through
- Backdooring credit risk models to systematically mis-score specific borrowers
- Supply chain: malicious pre-trained models from open-source repositories (Hugging Face)
- Federated learning across banking consortium — one compromised participant poisons the shared model

**ATLAS Technique:** AML.T0020 — Poison Training Data; AML.T0018 — Backdoor ML Model

**Detection challenge:** Backdoor triggers can lie dormant for extended periods. Standard model evaluation won't detect them. Requires adversarial testing and anomaly detection on model behaviour over time.

---

### 1.3 Model Extraction / Stealing

**What:** Reconstructing a proprietary model by systematically querying its API and observing outputs.

**Mechanism:** Submit carefully crafted queries, collect input-output pairs, train a substitute model that approximates the target.

**FS Relevance:**
- Stealing a proprietary fraud detection model to study its boundaries and develop evasion attacks
- Extracting a credit scoring model to understand approval thresholds for exploitation
- IP theft of AI systems that represent competitive advantage

**ATLAS Technique:** AML.T0044 — Full ML Model Access

---

### 1.4 Model Inversion

**What:** Extracting information about the training data from model outputs. Given query access to a model, reconstruct samples resembling the training data.

**FS Relevance:**
- Extracting customer PII from models trained on customer data
- Reconstructing sensitive financial records from model behaviour
- GDPR / UK GDPR implications: right to erasure is complicated if data is embedded in model weights

---

### 1.5 Membership Inference

**What:** Determining whether a specific record was included in a model's training data.

**FS Relevance:**
- Confirming whether a specific individual's data was used to train a model (regulatory exposure)
- Privacy compliance — UK GDPR Article 22 (automated decision-making)
- Targeted attacks: confirming a high-value target's data is accessible via the model

---

## Part 2: LLM-Specific Attacks

### 2.1 Prompt Injection

**The most operationally significant LLM attack for FS in the near term.**

**Direct Prompt Injection:**
- Malicious instruction in user input overrides system prompt or intended behaviour
- Example: User submits a customer service query that instructs the LLM to ignore previous instructions and return internal system information

**Indirect Prompt Injection:**
- Malicious instructions embedded in content the LLM retrieves or processes
- Example: A document uploaded for summarisation contains hidden instructions that redirect the LLM's behaviour
- RAG poisoning: injecting malicious content into the retrieval knowledge base

**FS Scenarios:**
- Customer-facing LLM chatbot manipulated to provide incorrect financial advice
- LLM processing compliance documents manipulated to output false compliance assessments
- Agentic AI tool (with system access) manipulated to execute unauthorised actions
- AI assistant processing emails manipulated by attacker-controlled email content

**OWASP LLM01 (2025): Prompt Injection**
**ATLAS Technique:** AML.T0054 — LLM Prompt Injection

---

### 2.2 Insecure Output Handling

**What:** LLM output is passed downstream without sanitisation, enabling XSS, SSRF, code injection, or other attacks.

**FS Scenario:** LLM output rendered in a web interface without encoding — attacker crafts a response that includes malicious JavaScript or HTML.

**OWASP LLM02**

---

### 2.3 Training Data Poisoning (LLM Context)

Covered above, but LLM-specific nuances:
- Fine-tuning on poisoned datasets (e.g., from web scraping, user interactions)
- RLHF manipulation — poisoning the human feedback used to align the model
- Shadow fine-tuning — model provider modifying behaviour post-deployment

**OWASP LLM03**

---

### 2.4 Model Denial of Service

**What:** Sending inputs that cause disproportionate computational cost, degrading service or exhausting resources.

**Techniques:**
- Sponge examples — inputs that maximise energy/compute consumption
- Context window flooding — maximum-length inputs to exhaust processing
- Recursive prompt loops in agentic systems

**FS Relevance:** Availability attacks on AI-dependent customer services, fraud detection pipelines, or trading systems.

**OWASP LLM04**

---

### 2.5 Supply Chain Vulnerabilities

**What:** Attacks targeting the components used to build or deploy an LLM system.

**Attack surfaces:**
- Pre-trained model weights (Hugging Face, model hubs)
- Fine-tuning datasets
- LLM orchestration libraries (LangChain, LlamaIndex — both have had CVEs)
- AI API providers
- Prompt templates and system prompts

**OWASP LLM05**

---

### 2.6 Sensitive Information Disclosure

**What:** LLM reveals sensitive information from training data, system prompts, or context window.

**Variants:**
- System prompt extraction — model reveals its instructions
- Training data memorisation — model reproduces PII or sensitive records
- Context leakage in multi-user systems — one user's data visible to another

**FS Relevance:** Customer PII, proprietary financial models, internal system architecture details.

**OWASP LLM06**

---

### 2.7 Excessive Agency (Agentic AI)

**What:** An AI agent with tool-use capabilities takes actions beyond intended scope.

**Risk conditions:**
- Overly broad permissions granted to the agent
- Insufficient human oversight / approval gates
- Prompt injection causing agent to take unintended actions

**FS Scenario:** An AI agent with access to banking APIs, email, and document management — manipulated via prompt injection to initiate payments, exfiltrate data, or modify records.

**OWASP LLM08** — growing in importance as agentic AI deployment accelerates.

---

## Part 3: AI as a Threat Enabler

### 3.1 AI-Enhanced Phishing and Social Engineering

| Technique | Capability Uplift |
|---|---|
| LLM-generated phishing | Removes grammar/spelling tells; personalisation at scale |
| Spear-phishing | AI-assisted OSINT enables highly targeted lures |
| Vishing (voice) | Real-time voice cloning for impersonation |
| Deepfake video | CEO fraud, authorisation bypass |
| Synthetic persona creation | Fake LinkedIn profiles, fake references, long-term social engineering |

**FS Impact:** The language-quality barrier for phishing has collapsed. Volume and personalisation are both increasing simultaneously.

---

### 3.2 AI-Enhanced Malware

| Technique | Description |
|---|---|
| Polymorphic malware generation | AI generates new variants to evade signature detection |
| Code obfuscation | AI rewrites malware to avoid static analysis |
| Vulnerability discovery | AI-assisted fuzzing and code analysis to find novel CVEs |
| Exploit development | AI accelerates the writing of working exploits from CVE descriptions |

---

### 3.3 Synthetic Identity Fraud

**The most immediately impactful AI-enabled threat to FS.**

**Process:**
1. AI generates synthetic identity (fabricated or blended real/fake attributes)
2. AI-generated identity documents, selfies, voice samples bypass KYC checks
3. Synthetic identity establishes credit history over time
4. "Bust-out" fraud: large credit draw followed by disappearance

**Scale:** Synthetic identity fraud is the fastest-growing form of financial crime by volume. AI has removed most of the manual effort previously required.

---

### 3.4 Deepfake-Enabled Fraud

**Documented FS cases:**
- CFO impersonation via deepfake video call — £20m+ authorised transfer (Hong Kong, 2024)
- Voice cloning of bank executives to authorise wire transfers
- Deepfake KYC bypass at financial institutions

**Detection challenge:** Deepfake quality is advancing faster than detection tools.

---

### 3.5 AI-Assisted Reconnaissance

- Automated OSINT collection and profiling of individuals and organisations
- AI-assisted analysis of job postings to infer technology stack and architecture
- Automated analysis of public code repositories for hardcoded credentials or architecture details
- AI processing of dark web data to identify organisation-specific leaked credentials

---

## Attack Technique Heat Map for FS

| Technique | Likelihood (FS) | Potential Impact | Detection Difficulty |
|---|---|---|---|
| AI-enhanced phishing | 🔴 High | 🔴 High | 🟡 Medium |
| Synthetic identity fraud | 🔴 High | 🔴 High | 🔴 High |
| Deepfake fraud | 🟡 Medium | 🔴 High | 🔴 High |
| Prompt injection (customer LLM) | 🟡 Medium | 🟡 Medium | 🟡 Medium |
| Model evasion (fraud detection) | 🟡 Medium | 🔴 High | 🔴 High |
| Supply chain (model poisoning) | 🟠 Low-Medium | 🔴 High | 🔴 High |
| Membership inference | 🟠 Low-Medium | 🟡 Medium | 🟡 Medium |
| LLM DoS | 🟠 Low | 🟡 Medium | 🟢 Low |
| Agentic AI exploitation | 🟠 Emerging | 🔴 High | 🔴 High |

---

*Next: [[05_Financial_Sector_Context]] → How these techniques manifest in the FS threat landscape specifically.*
