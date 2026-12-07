---
tags:
  - threats
  - banking
  - financial-sector
  - intel
created: 2026-04-15
related:
  - "[[Threat Landscape MOC]]"
  - "[[LLM Security Risks]]"
  - "[[AI-Assisted Attacks]]"
---


# 🏦 Financial Sector Threats

> A living reference note covering the primary threat actors, attack vectors,
> and emerging risks targeting financial institutions. Update regularly.

---

## 🎯 Threat Actor Landscape

### Nation-State Actors
- **Lazarus Group (North Korea)** — highly active against banks and crypto platforms; responsible for some of the largest financial cyber heists on record
- **APT28 / APT29 (Russia)** — focused on espionage and disruption; increasingly targeting Western financial infrastructure
- **APT41 (China)** — dual espionage and financially motivated; targets SWIFT systems and trading platforms

### Cybercriminal Organisations
- Ransomware gangs increasingly targeting financial services (LockBit, BlackCat/ALPHV successors)
- Initial Access Brokers (IABs) selling footholds into bank networks on dark web forums
- Organised fraud rings leveraging AI-generated synthetic identities

### Insider Threats
- Privileged insiders remain one of the hardest risks to detect and contain
- Increase in AI-assisted insider exfiltration — harder to fingerprint behaviourally
- Third-party contractor access a persistent blind spot

---

## ⚔️ Primary Attack Vectors

### 1. Phishing & Social Engineering
- AI-generated spear phishing now indistinguishable from legitimate communications
- Deepfake voice calls impersonating executives to authorise transfers (CEO fraud evolved)
- QR code phishing (quishing) bypassing email security gateways

### 2. SWIFT & Payment System Attacks
- Targeting of SWIFT messaging to initiate fraudulent transfers
- Manipulation of payment queues and settlement systems
- Real-time payment rails increasingly targeted due to speed and irreversibility

### 3. Ransomware & Extortion
- Double extortion: encrypt + threaten to leak sensitive customer/financial data
- Ransomware-as-a-Service (RaaS) lowering barrier to entry for attackers
- Increasing use of living-off-the-land (LotL) techniques to evade EDR

### 4. Third-Party & Supply Chain
- Core banking software vendors as entry points
- Cloud provider compromise affecting multiple institutions simultaneously
- Open source dependency poisoning in fintech toolchains

### 5. API Attacks
- Banks exposing APIs for Open Banking create expanded attack surface
- Broken Object Level Authorisation (BOLA) exploits
- API key theft and abuse for data harvesting

### 6. DDoS & Availability Attacks
- Hacktivist groups targeting banks for political reasons
- DDoS used as a smokescreen while actual intrusion occurs
- Application-layer DDoS increasingly difficult to distinguish from legitimate traffic

---

## 🤖 AI-Augmented Threats

- **Synthetic identity fraud** — AI-generated personas with believable credit histories
- **Adversarial ML attacks** — inputs crafted to fool fraud detection models
- **LLM-powered phishing at scale** — hyper-personalised, multi-language, zero grammar errors
- **Deepfake video/audio** — targeting video verification and voice authentication systems
- **Automated vulnerability discovery** — attackers using AI to find exploits faster than defenders can patch

> See also: [[LLM Security Risks]]

---

## 📊 Current Threat Intelligence (Update Regularly)

| Date | Incident / Advisory | Source | Relevance |
|------|-------------------|--------|-----------|
|      |                   |        |           |
|      |                   |        |           |
|      |                   |        |           |

---

## 🏛️ Regulatory & Compliance Pressure Points

- **DORA (Digital Operational Resilience Act)** — EU-wide, applies to UK firms with EU operations; ICT risk management and incident reporting obligations → [[DORA]]
- **FCA Operational Resilience** — impact tolerances, self-assessment, third-party oversight
- **NIS2** — expanded scope, stricter incident reporting timelines → [[NIS2]]
- **PRA Supervisory Statement SS1/21** — operational resilience expectations for banks
- **Basel III / Cyber Risk** — increasing expectation that cyber risk features in capital adequacy thinking

---

## 🛡️ Key Controls for Financial Sector

| Threat | Priority Control |
|--------|----------------|
| Phishing / BEC | MFA everywhere, DMARC/DKIM/SPF, security awareness |
| Ransomware | Immutable backups, network segmentation, EDR |
| Insider threat | PAM, UBA/UEBA, least privilege, DLP |
| API abuse | API gateway, rate limiting, OAuth scoping |
| Third-party risk | Vendor risk assessments, contractual SLAs, continuous monitoring |
| AI-generated fraud | Biometric re-verification, out-of-band confirmation |
| SWIFT fraud | SWIFT CSP compliance, anomaly detection on payment flows |

---

## 📡 Intel Sources to Monitor

- [ ] NCSC Threat Reports — https://www.ncsc.gov.uk
- [ ] FS-ISAC Advisories — https://www.fsisac.com
- [ ] CISA Alerts — https://www.cisa.gov/news-events/cybersecurity-advisories
- [ ] UK Finance Fraud Reports — https://www.ukfinance.org.uk
- [ ] Krebs on Security — https://krebsonsecurity.com
- [ ] The Record (Recorded Future) — https://therecord.media

---

## 📅 Review Log

| Date | What Changed | Updated By |
|------|-------------|------------|
| 2026-04-15 | Initial note created | |
|      |             | |

---

## 🔗 Related Notes
- [[Threat Landscape MOC]]
- [[LLM Security Risks]]
- [[AI-Assisted Attacks]]
- [[Financial Sector Threats]]
- [[DORA]]
- [[NIS2]]
- [[AI Tools for Defenders]]
