# 05: Scenario Questions, Cheat Sheet and Glossary (Domain 2)

The scenarios below are original practice items written for this guide. They are not taken from the pilot exam. Each is tagged with the sub-objective it primarily tests. Try each before reading the answer.

---

## Part A: Scenario questions

**Q1 [2.1].** A bank sells a credit-scoring model to customers in several EU countries. Which regulatory categories should its governance team consider first, and why?

**Answer:** The EU AI Act, because credit scoring of natural persons is a listed high-risk use. GDPR also applies to the personal data processed, including automated decision rules under Article 22. The bank's role may be provider, and it must map each obligation to that role.

---

**Q2 [2.1].** An organisation says it follows the NIST AI RMF, but no one can say which AI systems it runs or what risk tier each has. What is the missing governance foundation?

**Answer:** A centralised AI use-case inventory. Without it, the framework cannot be applied to real systems.

---

**Q3 [2.1].** Which statement best distinguishes ISO/IEC 42001 from the NIST AI RMF?

- a) ISO/IEC 42001 is voluntary guidance; NIST is a certifiable standard
- b) ISO/IEC 42001 specifies a certifiable management system; NIST AI RMF is a voluntary framework of functions
- c) Both are binding law in the EU
- d) NIST covers only data protection

**Answer: b.**

---

**Q4 [2.2].** A hiring model removes gender from its inputs, and its overall accuracy is equal across genders. A reviewer still finds a gap in selection rates. What explains this, and what should the team do?

**Answer:** Other features act as proxies for gender, and the fairness definition used (selection rate or equal opportunity) is not met. The team should measure outcomes by group, identify proxy features, apply appropriate mitigation, and document the chosen fairness definition and the trade-off.

---

**Q5 [2.2].** A fraud model must be explainable to customers but explaining its exact logic would help criminals evade it. How should governance balance these?

**Answer:** Explain the principal reasons for a particular decision in terms the customer can understand and challenge, without disclosing the detailed rules. Document what is disclosed publicly and what is shared with regulators and auditors. Name the trade-off and record the decision.

---

**Q6 [2.3].** A chatbot is tiered as low risk because it only answers questions. Later it is connected to a tool that can change customer addresses. What should happen?

**Answer:** It should be re-tiered. A new tool with write access changes the blast radius and autonomy, which are reassessment triggers (2.3.5 and 2.3.3).

---

**Q7 [2.3].** A team has a high-tier system with one residual risk that the engineering lead accepts. Why is this inadequate?

**Answer:** Residual risk acceptance must be proportionate to tier. High-tier risk needs a senior executive who understands the consequences, recorded in an auditable way, because the engineer is not accountable for customer harm or regulatory breach.

---

**Q8 [2.3].** A public-sector agency wants to deploy a system that influences benefit eligibility decisions for residents. Which assessments are relevant, and which of these is most specific to rights and freedoms?

**Answer:** An algorithmic impact assessment and a DPIA. Where the AI Act applies to certain deployers of high-risk systems, a fundamental rights impact assessment is required, and this is the one most specific to rights and freedoms.

---

**Q9 [2.4].** A model infers a customer's health condition from purchase patterns. The company never collected health data. Is this a privacy issue?

**Answer:** Yes. The inference is personal data, and often special category data, created by the processing. It needs a lawful basis, must appear in the DPIA, and may need to be restricted or deleted.

---

**Q10 [2.4].** A research team scrapes public forum posts for a language model, reasoning they were public. Which governance failure has occurred?

**Answer:** Assuming public availability removes the need for a lawful basis. Posts remain personal data. The team also processed special category data without a basis and did not check terms or purpose compatibility.

---

**Q11 [2.4].** A customer requests deletion of their data. The team deletes the primary database record and reports completion. What is missing?

**Answer:** Deletion from indexes, embeddings, logs, backups, conversation stores and any fine-tuning datasets, within a defined time. If trained weights memorised the data, the organisation must say so and assess retraining or unlearning rather than promise full erasure.

---

**Q12 [2.4].** A training dataset is licensed for research use only, and a team wants to use it for a commercial product. What is the governance response?

**Answer:** Stop, record the licence restriction, and obtain legal review before any commercial use. Do not proceed on the assumption that the data is publicly available.

---

**Q13 [2.5].** A procurement team approves a hosted model because the provider holds an ISO/IEC 27001 certificate. What is the gap?

**Answer:** The certificate may not cover the AI product or its data flows. Governance should request the audit scope, AI-specific evidence, data-use terms, model change notice and sub-processor information.

---

**Q14 [2.5].** A provider takes three weeks to notify a breach affecting customer data in training sets. What contractual gap caused this, and what should be fixed?

**Answer:** The notification clause was vague ("promptly") and did not define an incident affecting AI-specific assets or a deadline. Specify definitions, a hard notification time, required content and cooperation duties, aligned with the customer's own regulatory deadlines.

---

**Q15 [2.5].** A vulnerability is disclosed in an inference library. The organisation cannot determine which of its services use it. Which governance artefact was missing?

**Answer:** An SBOM or AI-BOM that records software and AI components per system.

---

**Q16 [2.5].** A company uses a hosted AI assistant and assumes the provider secures everything. Which responsibilities usually remain with the customer?

**Answer:** Identities and access, data classification, configuration, usage policy, the data supplied to the assistant, connectors and integrations, monitoring of use, and legal accountability for outputs.

---

**Q17 [2.6].** An approval process requires a human to approve each AI recommendation, but reviewers approve nearly all within seconds. What is the problem?

**Answer:** Nominal oversight with automation bias. The review does not change outcomes, so the control is ineffective and gives false assurance. Reviewers need information, competence, time and freedom to disagree, and their decisions should be measured.

---

**Q18 [2.6].** During a weekend incident, the only person authorised to suspend an AI system is unreachable. What governance design failure is this?

**Answer:** Intervention and stop authority were not defined with backups, or were held by someone whose incentives conflicted with stopping the system. Authority should sit outside delivery pressure and include deputies who can act immediately.

---

**Q19 [2.6].** The organisation blocks AI websites, and staff begin using personal devices for the same tools. What is the better response to shadow AI?

**Answer:** Provide an approved alternative, detect and triage by risk, bring legitimate use into governance, educate staff, and keep records for the inventory. Blocking alone pushes use out of sight.

---

**Q20 [2.6].** A regulator asks why a high-risk system was approved. The organisation can find the approval email but not the risk assessment or conditions. Which governance artefacts were missing?

**Answer:** Decision logs and governance documentation linking the approval to its evidence, the risk assessment, the model card and the conditions attached.

---

**Q21 [2.6].** A marketing team publishes a realistic video of a real executive, generated by AI and not disclosed. Which governance control was missing, and which regulatory direction applies?

**Answer:** Deepfake and synthetic content labelling. The EU AI Act includes disclosure obligations for certain deepfakes. Internal policy should require labelling and review of realistic depictions of real people.

---

**Q22 [2.6].** An internal audit finds that a bias test was never run for a protected group, and the finding is closed by updating the documentation. What is wrong with the closure?

**Answer:** The finding was closed on paper rather than by remediation. Closure requires the test to be run, results reviewed and the control to operate. Findings should be verified before closure.

---

**Q23 [2.7].** A company rolls out one generic AI course to all staff. Developers find it too basic and approvers find it irrelevant. What is the design error?

**Answer:** Training was not role-based. It should have been awareness for everyone, with separate depth for developers, security staff, approvers and others, tested and tied to their real tasks.

---

**Q24 [2.7].** A training programme reports 100 percent completion, but a survey shows staff would not report AI concerns. What does this reveal?

**Answer:** Completion is an activity metric, not an effectiveness or culture metric. The programme has not created a risk-aware culture, and staff fear reporting. Measure behaviour, escalation quality and psychological safety, not just completion.

---

**Q25 [2.7].** Why is an AI operator defined more broadly than a data scientist, and why does that matter for training?

**Answer:** Because AI affects many roles, including those who use outputs, approve decisions and are affected by them. If training covers only data scientists, most people who make AI-influenced decisions have no preparation.

---

## Part B: Cheat sheet by sub-objective

**2.1 Governance, frameworks and policies**
- EU AI Act: risk tiers (unacceptable, high, limited, minimal) plus GPAI obligations
- NIST AI RMF: Govern, Map, Measure, Manage. Voluntary.
- ISO/IEC 42001: certifiable AI management system. ISO/IEC 23894: risk guidance.
- GDPR: lawfulness, minimisation, Article 22 automated decisions, Article 35 DPIA
- AI governance adds to IT governance: learned behaviour, drift, normative outputs, deeper supply chain
- Policy states the requirement; standard makes it measurable; procedure says how
- Central inventory is the foundation for everything else
- Assign named owners; separate builder from approver

**2.2 Responsible AI and ethics**
- Fairness, reliability, safety, privacy, inclusiveness, transparency. Principles conflict; document the trade-off.
- Bias comes from history, representation, measurement, labelling, aggregation, deployment and feedback loops
- Removing protected attributes does not remove proxies
- Fairness definitions (demographic parity, equal opportunity, equalised odds, calibration) cannot all hold together in most settings
- Transparency informs people that and how AI is used; explainability says why a decision was reached
- Systemic impacts include labour, information ecosystems, concentration and energy and water use

**2.3 Risk management and assessments**
- Process loop: context, identify, analyse, evaluate, treat, monitor
- Map risks to components and decisions; quantify with evidence and state uncertainty
- AIA, DPIA, FRIA and security assessment are different tools
- Blast radius and autonomy drive tier more than model type
- Tier by the higher of human impact or complexity; regulatory high-risk is at least Tier 2
- Treatments: avoid, reduce, transfer, accept. Compliance responsibility rarely transfers.
- Accept high-tier residual risk at executive level, recorded
- Reassess on model updates, drift, new tools, disclosures, incidents, use changes and law changes

**2.4 Privacy, protection and IP**
- Regulated data: PII (personal data), PHI (health), financial, export-controlled, children's, employee
- Classification must catch regulated data inside free text
- Copyright, trade secrets and patents differ; training rights are unsettled and jurisdiction-specific
- Inferences and embeddings are personal data where they relate to individuals
- Regulatory contamination: unlawful data can taint models and dependent products
- Deletion must reach indexes, logs, backups and datasets; weights need retraining or unlearning
- Consent must be specific and withdrawable; public data still needs a lawful basis

**2.5 Third-party and supply chain**
- Due diligence on data use, model change, security controls, assurance scope and exit
- Ask for evidence and check audit scope against the AI product purchased
- Contracts: security SLAs, incident notification with hard times, training-use prohibitions
- SBOM covers code; AI-BOM covers code, models, data and lineage
- Shared responsibility: customers keep identities, data, configuration, usage and legal accountability
- Confidential computing and attestation protect data in use from the host and operator

**2.6 Accountability, oversight and auditing**
- HITL and HOTL are only meaningful if the reviewer has information, competence, time and freedom to disagree
- Automation bias makes rubber-stamp review worse than none
- Define approval, intervention, override and stop authorities with backups
- Shadow AI: detect, provide approved alternatives, triage, bring into governance
- Governance artefacts: model cards, system documentation, data sheets, decision logs, exception records with expiry
- Label AI interactions and synthetic content; labelling is assurance, not proof
- Internal audit gives assurance to the organisation; external audit gives assurance to others

**2.7 Education and awareness**
- Assess competence by role and risk; gaps drive priorities
- AI operators include users, approvers and the affected, not just data scientists
- Awareness is broad and shallow; role-based training is deep and tested
- Measure behaviour, results and culture as well as completion
- A risk-aware culture lets people raise AI concerns without fear

---

## Part C: Glossary

**[[Algorithmic Impact Assessment|Algorithmic impact assessment (AIA)]]:** a structured review of an algorithmic system's purpose, design, risks and mitigations.

**[[Automation Bias|Automation bias]]:** tendency to accept a machine's output without adequate scrutiny.

**[[AI-BOM]] (AI Bill of Materials):** an inventory of the models, data, software and hardware an AI system depends on.

**[[Blast Radius|Blast radius]]:** the scope of harm if a system fails or is compromised.

**Chief AI Officer (CAIO):** senior executive accountable for AI strategy and governance.

**[[Regulatory Contamination|Contamination (regulatory)]]:** spread of unlawfully obtained data or non-compliant models into dependent systems.

**Data derivation:** creation of new, often sensitive, information from data about individuals.

**[[DPIA|Data protection impact assessment (DPIA)]]:** an assessment of risks to individuals from high-risk personal data processing, required under [[GDPR]] Article 35.

**[[Decision Log|Decision log]]:** a record of significant decisions about an AI system, with decision-makers and evidence.

**[[AI Glossary#Explainable AI (XAI)|Explainability]]:** the ability to give understandable reasons for a particular output or decision.

**[[Fairness Definitions|Fairness definitions]]:** formal measures of equitable outcomes, such as demographic parity and equal opportunity.

**[[FRIA|Fundamental rights impact assessment (FRIA)]]:** under the [[EU AI Act]], an assessment of effects on fundamental rights before certain high-risk deployments.

**[[GPAI]] (general-purpose AI):** AI models that can be used for many tasks, subject to specific obligations under the EU AI Act.

**[[AI Glossary#Human-in-the-Loop (HITL)|HITL]] / [[Human-on-the-Loop|HOTL]]:** human in the loop / human on the loop.

**[[ISO-IEC-42001-AI-Standard|ISO/IEC 42001]]:** the international standard for an AI management system.

**[[AI Glossary#Model Card|Model card]]:** documentation describing a model's purpose, performance, limitations and intended uses.

**PHI (Protected Health Information):** health information linked to an identifiable person, regulated under [[HIPAA]] in the US.

**PII (Personally Identifiable Information):** information that identifies or can reasonably identify a person. "Personal data" under GDPR.

**Proxy (fairness):** a feature that correlates with a protected characteristic and can produce disparate outcomes without naming it.

**[[Residual Risk|Residual risk]]:** risk remaining after treatment.

**Risk tier:** a classification of a use case by impact and complexity, which sets the level of governance.

**Reassessment trigger:** an event that requires a risk assessment to be reopened.

**[[SBOM]] (Software Bill of Materials):** an inventory of software components and their dependencies.

**[[Shadow AI]]:** use of AI tools or services within an organisation without approval or oversight.

**[[Special Category Data|Special category data]]:** data under GDPR with stricter protection, including health, biometric and religious data.

**[[Trusted Execution Environment|Trusted Execution Environment (TEE)]]:** hardware-isolated environment that protects data and code in use.

**Automated decision-making (GDPR Article 22):** decisions based solely on automated processing with legal or similarly significant effects, which carry specific restrictions and safeguards.

---

## Part D: Final reminders

- Domain 2 is about decisions and records. For each control, ask who decides, on what evidence, and where the decision is recorded.
- A policy, a standard and a procedure are different things. Keep them separate in your answers.
- Watch for "assumed" controls: assumed consent, assumed provider security, assumed human review. Governance means testing those assumptions.
- Check ISC2's program page before the exam, and check the current status of regulations cited here, since timelines change.
