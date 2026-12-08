# 05: Scenario Questions, Cheat Sheet and Glossary (Domain 6)

The scenarios below are original practice items written for this guide. They are not taken from the pilot exam. Each is tagged with the sub-objective it primarily tests. Try each before reading the answer.

---

## Part A: Scenario questions

**Q1 [6.1].** A team is threat modelling a multi-agent customer system in which one agent summarises inbound emails and another agent can issue refunds. Which methodology best fits, and why?

**Answer:** MAESTRO, because the system is multi-agent and the risks sit in agent interactions, such as one agent's output steering another's refund action. STRIDE or PASTA can supplement it for component coverage and business impact.

---

**Q2 [6.1].** A threat model for a RAG assistant covers the web application and the model endpoint, but not the retrieval index or the service account that reads it. Which methodological gap is this?

**Answer:** Incomplete data flow and trust boundary coverage. The retrieval layer is where unauthorised access and indirect injection enter, so it must be in the data flow diagram and threat enumeration.

---

**Q3 [6.1].** A public image upload feature is added to a chatbot that was only ever tested with text. What threat category was missed in the model?

**Answer:** Multimodal threats, specifically instructions hidden in images that bypass text filters.

---

**Q4 [6.1].** A single free-tier user submits very long requests that consume most GPU capacity, and paying customers see timeouts. Which threat category is this, and what is the priority reason to model it?

**Answer:** Availability attack through compute or token exhaustion. It is a priority because it costs the attacker little and the victim a great deal, even though it compromises no data.

---

**Q5 [6.1].** A threat model considers only external attackers. A compromised retrieval service account with access to every document is not modelled as an insider. What is the gap?

**Answer:** Non-human insider threats are excluded. Workloads and service accounts can carry insider-level access and must be included.

---

**Q6 [6.2].** A team retrains a model, updates its retrieval index, and changes a system prompt in the same release, but records only a code change. What change-management failure occurred?

**Answer:** AI-specific change management did not record the model, dataset, retrieval and prompt versions as linked changes. The change cannot be reproduced or assessed properly without them.

---

**Q7 [6.2].** A canary deployment is set to 5 percent of traffic with success criteria covering only latency and error rate. A guardrail regression affects the canary, but it passes. What was missing?

**Answer:** Safety signals, such as guardrail blocks, refusal rates and flagged outputs, should be part of the success criteria, decided in advance with automatic halt thresholds.

---

**Q8 [6.2].** A rollback is performed after a harmful release, but an agent's messages sent during the faulty version cannot be retrieved. Why can some effects not be rolled back, and what control addresses this?

**Answer:** Actions taken in the world persist beyond system rollback. Irreversible actions should require human approval before they occur (see 1.3.5), and effects must be reviewed and remediated after rollback.

---

**Q9 [6.2].** A team classifies a change to a guardrail threshold as minor and skips re-testing. Why is the classification itself a security concern?

**Answer:** Change classification determines which controls apply. Routinely classifying significant changes as minor means the controls are routinely skipped. Classification rules must be reviewed.

---

**Q10 [6.3].** A vendor's SOC 2 Type 2 report is presented as evidence of security for a hosted model. What should the reviewer check before accepting it?

**Answer:** The scope (whether the AI product is covered), the period, and the exceptions noted in the report. A certificate or report evidences the management of controls, not the safety of a specific product in its intended use.

---

**Q11 [6.3].** A vendor agreement allows the vendor to use customer inputs for product improvement. A dataset containing health records is later used this way. What acquisition failure occurred?

**Answer:** Data ownership and use rights were not settled before signing, and the customer's own legal basis for processing did not cover vendor training. Non-negotiable points should be agreed before commitment.

---

**Q12 [6.3].** A team verifies a model signature using a public key downloaded from the same repository as the model. What is the weakness, and what is stronger?

**Answer:** The trust anchor is not independent. An attacker controlling the repository can replace both the model and the key. Use a key or hash obtained through a separately protected channel.

---

**Q13 [6.3].** A critical vulnerability is disclosed in a retrieval-pipeline library, but the AI-BOM lists only the serving framework. Why was the affected system not identified quickly?

**Answer:** The AI-BOM was incomplete. It must cover software components across the whole system, including retrieval and data processing libraries, and record gaps.

---

**Q14 [6.4].** A team's scope excludes the retrieval index and tool connections, testing only the chat interface. Which of the most AI-specific attack paths is then untested?

**Answer:** Indirect injection through retrieved content, unauthorised retrieval, and tool misuse through agent connections.

---

**Q15 [6.4].** A red team reports that a jailbreak succeeded once in ten attempts, without recording the attempts, model version or conditions. Why is the finding hard to act on?

**Answer:** The reproduction rate, version and conditions are missing, so the finding cannot be prioritised, reproduced or retested. Record attempts and conditions for non-deterministic systems.

---

**Q16 [6.4].** An agent passes an automated attack suite cleanly, and a human red team then finds a chain of tool permissions that no library tests. What does this show about automated suites?

**Answer:** They test known techniques at scale, not novel attack paths in a specific architecture. A clean automated pass does not establish security, and human red teaming remains necessary.

---

**Q17 [6.4].** A judge model used to score harmful outputs in a test run marks many harmless responses as harmful. What must be done before relying on the scores?

**Answer:** Validate the judge model against human judgement on a sample, measure its error rates, and adjust or replace it before its scores are used.

---

**Q18 [6.5].** A medium-rated injection finding reaches a payment tool with no human approval, while a high-rated finding is in an isolated component with no external access. How should triage order them?

**Answer:** Business impact and exploitability should raise the payment-path finding above the isolated one. Technical severity alone is not the priority.

---

**Q19 [6.5].** A team dismisses an injection finding as "the model gets confused sometimes" and classes it as a limitation. Why is this a classification error?

**Answer:** If an adversary can cause the behaviour through the system's real interfaces to achieve an unauthorised effect, it is a vulnerability. Limitations are behaviour that occurs without an attacker, and this one is exploitable.

---

**Q20 [6.5].** A hallucinated package name is generated by a coding assistant. When does it become a security vulnerability?

**Answer:** When an attacker can register the predicted name with malicious content, and developers who install it are compromised. Until then it is a limitation of the model.

---

**Q21 [6.5].** An agent exfiltrates data through a generated link. Which OWASP LLM category does this belong to, and which ATLAS perspective applies?

**Answer:** It is primarily LLM05 Improper Output Handling, with exfiltration-related risk also covered under LLM06 Excessive Agency where the agent can act. ATLAS describes the adversary technique, which relates to exfiltration through the model's output channel.

---

**Q22 [6.5].** A report on a non-deterministic finding lists the steps but not the model version, parameters or attempt count. What is the consequence?

**Answer:** Another tester cannot reproduce the result after a change, and the owner cannot judge whether a fix has worked.

---

**Q23 [6.5].** A board receives a report of forty findings ordered by test case, with no summary. One critical unmitigated path is not discussed. What communication principle was violated?

**Answer:** Lead with the decision needed and the top risks. The most important findings must be summarised for non-technical audiences, not buried in technical appendices.

---

**Q24 [6.6].** A prompt injection finding is fixed by adding adversarial training examples, and the next injection with different phrasing succeeds. Why?

**Answer:** The weakness is architectural: instructions and untrusted content share one channel. Adversarial training improves robustness to included patterns but does not remove the architectural cause. Structural controls, such as marking untrusted content and restricting actions, are needed.

---

**Q25 [6.6].** A team filters outputs to stop data exfiltration, but an agent encodes data in permitted-looking tool calls that the filter does not inspect. Which mitigations would have closed this path?

**Answer:** Sandboxing and rate limiting of the tool path, plus monitoring of tool call parameters and patterns, and restricting the tools' ability to send external data. Filtering alone acts only on content it inspects.

---

**Q26 [6.6].** A team spends months on a retraining effort for a low-risk model weakness, while a high-risk agent permission that could be removed in an afternoon remains. What prioritisation error occurred?

**Answer:** Mitigations were not prioritised by risk, feasibility and business context. Quick structural fixes for high-risk findings should come first.

---

**Q27 [6.6].** A jailbreak mitigation passes validation at release. Six months later, a provider update doubles the bypass rate, and no monitoring exists. What control was missing?

**Answer:** Continuous monitoring of residual risk, including bypass rates, with review triggers. Validation proves a point in time, and the risk must be watched afterwards.

---

## Part B: Cheat sheet by sub-objective

**6.1 Threat modelling and intelligence**
- STRIDE: component-level. PASTA: business-risk-driven. MAESTRO: multi-agent interactions.
- Combine methods: PASTA for scope and priority, STRIDE for components, MAESTRO for agents
- Include non-human insiders such as service accounts and compromised workloads
- Adversarial ML threats depend on attacker access; record the assumption
- GenAI threats concern what the model says; RAG what it reads; agents what it does; multimodal the extra channels
- Availability attacks are a priority when cheap to mount and costly to the victim

**6.2 Secure AI development lifecycle and change management**
- Security belongs in every lifecycle phase, not only at release
- CI/CD security checks block promotion; pipeline definitions are controlled
- Adapt separation, least privilege and API integration for AI
- Version models, datasets, retrieval (corpus, index and embedding model together), prompts and pipelines, and link them
- Classify changes as major, moderate or minor; classification is itself a control
- Canary, blue-green, shadow and ring rollouts with safety signals and pre-set halt thresholds
- Rollback restores the system, not the world; irreversible actions need approval beforehand

**6.3 Supply chain, procurement and provenance**
- Read the scope and exceptions of certifications and reports
- Settle data ownership, training use, licences and exit before signing
- Hashes need a trusted comparison value; signatures need an independent trust anchor
- Attestations describe how an artefact was built
- AI-BOM covers hardware, software, models, data and tools, with gaps recorded

**6.4 Testing and red teaming**
- Scope, objectives, scenarios and rules of engagement, in that order
- GenAI tests: injection, jailbreak, prompt extraction, consistency across paraphrase
- RAG tests: authorisation, indirect injection, poisoning, cross-tenant, embedding leakage
- Agent tests: tool misuse, permission boundaries, goal hijack, exfiltration, lateral movement, delegation, memory, loops
- Red teaming is goal-directed; record model version, attempt counts and rates
- Automated tools test known attacks at scale; they do not establish security alone
- Validate judge models against human judgement

**6.5 Evaluating, validating and reporting findings**
- Triage on severity, exploitability, reproducibility and business impact together
- Vulnerability: an adversary achieves an unauthorised effect through real interfaces. Limitation: the model errs without an attacker.
- Hallucination becomes a vulnerability when exploitable or acted on unvalidated
- Map findings to MITRE ATLAS and OWASP LLM Top 10
- Record evidence, hashes, versions, parameters, attempts and rates
- Handle working attack detail carefully
- Lead with the decision; translate without oversimplifying; state confidence and limits

**6.6 Mitigations: implementation and validation**
- Match the mitigation to the specific weakness and point in the system
- Adversarial training, provenance tracking and data validation each have limits
- Filtering, sandboxing, rate limiting and watermarking each address different things
- Layer defences; prefer structural fixes where proportionate
- Prioritise by risk, feasibility, effectiveness, side effects and business context
- Validate the mitigation against the attack and its variants, in production configuration
- Regression-test everything else; add confirmed findings to a permanent suite
- Monitor residual risk continuously and reopen assessment on triggers

---

## Part C: Glossary

**AIDLC (AI Development Lifecycle):** the full set of phases from planning to retirement for AI systems, with security integrated throughout.

**Attestation:** a signed statement describing how an artefact was built or what it contains.

**Canary deployment:** releasing a change to a small share of traffic first, with comparison against the current version.

**CVSS (Common Vulnerability Scoring System):** a standard for scoring the technical severity of vulnerabilities.

**Data flow diagram:** a diagram showing how data moves between components, used to identify trust boundaries in threat modelling.

**Judge model:** a model used to evaluate whether another model's outputs are harmful or policy-violating.

**MAESTRO:** a threat modelling framework for multi-agent environments, covering security, threat, risk and outcome.

**PASTA (Process for Attack Simulation and Threat Analysis):** a seven-stage, risk-centric threat modelling method.

**Pedigree:** the record of an artefact's ancestry, including what it was derived from and by whom.

**Red teaming:** goal-directed adversarial testing from an attacker's perspective, covering people, process and technology.

**Regression testing:** re-running tests after a change to confirm that nothing previously working has broken.

**Residual risk:** risk remaining after mitigation.

**Rules of engagement:** the agreed conditions under which a test may be conducted, including permitted techniques, timing and stop conditions.

**Sandbox:** an isolated environment for running untrusted code or actions, with restricted resources and network access.

**Sponge example:** an input crafted to maximise the energy use or latency of a neural network.

**STRIDE:** a threat classification covering Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege.

**Structural mitigation:** a control that removes a weakness at its source, as opposed to reducing its likelihood or impact.

**Triage:** the process of classifying and prioritising findings or incidents.

**Watermarking (model):** embedding a signal to identify a model or its copies. Distinct from content watermarking for outputs.

---

## Part D: Final reminders

- Domain 6 is the practical end of the framework. Every sub-objective links back to a threat, a control and an evidence trail.
- Keep these pairs separate in answers: vulnerability and limitation, severity and priority, certification and assessment, hashing and signing, filtering and sandboxing, validation and regression testing.
- When a question asks how to test, start from the threat model and the objective. When it asks how to fix, ask whether the fix is structural.
- Check ISC2's program page before the exam, because the pilot may change.
