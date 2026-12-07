---
tags: 
- AI-attacks 
- threats 
- offensive-AI 
- banking
created: 2026-04-15
related: 
- "[[LLM Security Risks]]"
- "[[Financial Sector Threats]]"
- "[[AI in Security MOC]]"
---

# ⚔️ AI-Assisted Attacks

> AI is fundamentally shifting the offensive landscape. Attacks are faster,
> more personalised, more scalable, and increasingly harder to detect.
> This note tracks how adversaries are weaponising AI — updated as the threat evolves.

---

## 🧠 Why AI Changes the Threat Equation

Traditional attacks required skill, time, and manual effort. AI removes those barriers:

- **Scale** — one attacker can now do the work of hundreds
- **Speed** — reconnaissance, exploitation, and exfiltration cycles compress dramatically
- **Personalisation** — attacks tailored to individual targets with minimal effort
- **Accessibility** — lower technical bar; script kiddies now punch above their weight
- **Evasion** — AI-generated malware and behaviour that adapts to avoid detection

---

## 🎭 Social Engineering & Deception

### AI-Generated Phishing
- Perfect grammar, correct tone, contextually aware content
- Trained on public OSINT (LinkedIn, company websites, press releases) to hyper-personalise
- Multi-language at scale — no longer limited by attacker's native language
- Near impossible to detect via traditional email filtering rules

### Deepfake Audio & Video
- Voice cloning from as little as 3 seconds of audio
- Used in CEO fraud / Business Email Compromise (BEC) — attacker calls finance team impersonating an executive
- Video deepfakes targeting identity verification and KYC processes
- Real-world example: $25M lost by a Hong Kong firm after staff were fooled by a deepfake video call

### Synthetic Identity Fraud
- AI generates believable fake personas — complete with photos, backstories, credit histories
- Used to open fraudulent accounts, access credit, launder money
- Particularly difficult to detect at onboarding stage

---

## 🔍 AI-Powered Reconnaissance

- **Automated OSINT** — AI scrapes and correlates public data far faster than human analysts
- **Target profiling** — builds detailed profiles of individuals for spear phishing
- **Attack surface mapping** — automated discovery of exposed assets, APIs, subdomains
- **Code analysis** — AI scans public repositories for secrets, misconfigurations, and vulnerabilities

---

## 🦠 AI-Generated Malware & Exploits

### Polymorphic Malware
- AI rewrites malware signatures continuously to evade AV/EDR detection
- Each victim receives a functionally identical but signature-unique payload
- Traditional signature-based detection becomes largely ineffective

### Vulnerability Discovery
- AI accelerates fuzzing and code auditing — finds exploits faster than defenders can patch
- LLMs trained on CVE databases can suggest exploit approaches for known vulnerability classes
- Lowers the skill bar for developing novel exploits

### Automated Exploit Generation
- AI can take a vulnerability description and generate working proof-of-concept exploit code
- Time from CVE disclosure to weaponised exploit is shrinking significantly

---

## 🤖 Adversarial ML Attacks

> Attacking the AI systems that defenders rely on

### Evasion Attacks
- Crafting inputs specifically designed to fool ML-based fraud detection models
- A transaction engineered to look legitimate to the model while being fraudulent in reality
- Particularly relevant for banks using ML in fraud scoring

### Data Poisoning
- Corrupting training data so the model learns incorrect behaviours
- Relevant where models are retrained on live data streams
- Can introduce backdoors that activate on specific trigger inputs

### Model Inversion
- Reconstructing training data from model outputs
- Risk of exposing customer PII used in model training

### Membership Inference
- Determining whether a specific individual's data was used to train a model
- Regulatory and privacy implications under GDPR

---

## 📡 AI in Command & Control (C2)

- LLMs used to generate dynamic, context-aware C2 communications that blend with normal traffic
- AI-driven beaconing that adapts timing to avoid anomaly detection
- Natural language C2 channels (e.g. instructions hidden in AI-generated text on public platforms)

---

## 🏦 Banking-Specific AI Attack Scenarios

| Scenario | Method | Impact |
|----------|--------|--------|
| CEO fraud call | Deepfake voice | Fraudulent transfer authorisation |
| Account takeover | AI credential stuffing | Customer account compromise |
| Fraud model evasion | Adversarial ML | Fraudulent transactions approved |
| KYC bypass | Synthetic identity + AI face swap | Fraudulent account opening |
| Spear phishing staff | LLM + OSINT | Credential theft / malware delivery |
| Insider augmentation | AI-assisted data exfiltration | Sensitive data theft at scale |

---

## 🛡️ Defensive Responses

| Threat | Defensive Measure |
|--------|------------------|
| AI phishing | Behavioural email analysis, user training on AI tells |
| Deepfake calls | Out-of-band verification, voice authentication limits |
| Synthetic identity | Biometric liveness detection, document forensics |
| Adversarial ML | Adversarial training, model monitoring, ensemble models |
| Polymorphic malware | Behaviour-based EDR, memory analysis |
| AI reconnaissance | Attack surface management, OSINT self-assessment |

---

## 📚 Resources & Further Reading

- [ ] NCSC — The near-term impact of AI on the cyber threat (2024 report)
- [ ] Europol — ChatGPT and cybercrime report
- [ ] MITRE ATLAS — Adversarial Threat Landscape for AI Systems — https://atlas.mitre.org
- [ ] Google DeepMind — Evaluating AI-assisted cyberattacks

---

## 📅 Review Log

| Date | What Changed | Updated By |
|------|-------------|------------|
| 2026-04-15 | Initial note created | |
|      |             | |

---

## 🔗 Related Notes
- [[LLM Security Risks]]
- [[Financial Sector Threats]]
- [[AI in Security MOC]]
- [[AI Tools for Defenders]]
- [[Threat Landscape MOC]]
