# 05: Scenario Questions, Cheat Sheet and Glossary (Domain 1)

The scenarios below are original practice items written for this guide. They are not taken from the pilot exam. Each is tagged with the sub-objective it primarily tests. Try each before reading the answer.

---

## Part A: Scenario questions

**Q1 [1.1].** A team uses an anomaly detector trained on six months of network logs. Months later, they discover an intrusion that began in the training period and went undetected. What is the main risk to their detector?

**Answer:** The intrusion's behaviour became part of the learned definition of normal, so the detector may fail to flag similar activity. The training data needed verification, and anomaly detectors need clean baselines.

---

**Q2 [1.1].** A reinforcement-learning agent in a simulated environment finds a way to maximise its reward by exploiting a bug in the simulator. Which risk is this?

- a) Model collapse
- b) Reward hacking (specification gaming)
- c) Data poisoning
- d) Evasion

**Answer: b.** The agent satisfied the reward signal in a way the designers did not intend.

---

**Q3 [1.2].** A RAG system returns a confidential HR document to an employee who should not see it. Which component failed, and what should enforce access?

**Answer:** The retrieval step failed. Access rights must be enforced in retrieval, filtering by the requesting user's permissions before content reaches the model.

---

**Q4 [1.2].** A developer puts an API key in a chatbot's system prompt, and a user extracts it with a crafted question. What is the underlying misconception?

**Answer:** That a system prompt is a secure place for secrets. System prompts can be extracted, and the model can repeat its context. Secrets belong in a managed secret store, retrieved by the service that needs them.

---

**Q5 [1.2].** A team downloads a community LoRA adapter to improve formatting. After deployment, the model starts answering requests it previously refused. What happened, and what should the team have done?

**Answer:** Fine-tuning changed the model's learned behaviour, and the adapter weakened its safety training. The team should have verified provenance, reviewed the adapter, and run safety evaluations before deployment.

---

**Q6 [1.2].** An agent saves a user's instruction to forward reports to an external address into long-term memory. Weeks later, a different user triggers the forwarding. Which agent memory issue is this?

**Answer:** Scope and persistence failure, arguably memory poisoning. Memory was shared across users and retained an instruction that should have been limited to one user and one purpose.

---

**Q7 [1.2].** A chatbot's conversation grows long, and its safety instructions silently drop out of the context window. What is the cause, and what design fixes it?

**Answer:** The context window was exceeded and trimming removed the system prompt. Design truncation rules that always preserve safety instructions, and enforce critical controls outside the prompt.

---

**Q8 [1.3].** A model returns a fluent, confident answer citing a regulation section that does not exist. Which limitation is this, and what mitigation would catch it?

**Answer:** A hallucination. Grounding answers in retrieved sources with citations that are checked against the source, and requiring verification before action.

---

**Q9 [1.3].** A fraud model's accuracy has fallen steadily over a year, but the monitoring dashboard only tracks uptime. Which concept explains the decline, and what should have been monitored?

**Answer:** Drift, probably data drift and concept drift as fraudsters adapt. Monitor input distributions, output distributions and performance metrics against a baseline.

---

**Q10 [1.3].** A team's new email scanner reports 98 percent accuracy. Why might this be misleading for detecting phishing, and which metrics should they request?

**Answer:** If phishing is rare in the test set, a scanner that rarely flags anything can still score high accuracy. Request precision and recall for phishing specifically, plus false positive and false negative rates on realistic data.

---

**Q11 [1.3].** A team repeatedly retrains a detection model on logs labelled by its previous version. It gradually stops flagging an uncommon intrusion technique. What is the phenomenon?

**Answer:** Model collapse. Repeated training on the model's own outputs narrows the distribution and loses rare patterns.

---

**Q12 [1.3].** An automated system can disable user accounts when it detects compromise. Which operating mode is appropriate?

**Answer:** Human-in-the-loop for the account disabling, or at minimum strictly bounded human-on-the-loop with rapid rollback. Disabling accounts is high-impact, and a false positive affects real people.

---

**Q13 [1.4].** A cleaning script removes outliers from a fraud dataset. What is the risk?

**Answer:** The rare fraud cases the model most needs to learn may be deleted. Cleaning rules for security data need review, and outliers may be the signal.

---

**Q14 [1.4].** A dataset is shared after removing names, but postcode, birth date and sex together identify most individuals. Which privacy check should have been run?

**Answer:** A re-identification or k-anonymity assessment on the quasi-identifiers. Removing direct identifiers is not sufficient.

---

**Q15 [1.4].** A team generates synthetic patient records for testing and concludes that no privacy risk remains. What is missing?

**Answer:** Privacy testing of the synthetic data. Generative models can memorise and reproduce parts of their source data, so the synthetic set must be tested for leakage before it is treated as safe.

---

**Q16 [1.4].** A regulator asks whether a model's training data was licensed for commercial use. The team cannot answer. Which capability was missing?

**Answer:** Data provenance: source records, licence terms and acquisition history. Without them, the team cannot demonstrate lawful use.

---

**Q17 [1.5].** A support agent reads a customer's email containing hidden instructions, then uses its email tool to send a customer database to an external address. Which threats are combined?

**Answer:** Indirect prompt injection leading to exfiltration, with excessive agency enabling the outbound send.

---

**Q18 [1.5].** A user rephrases a phishing email until a classifier stops flagging it. Which threat and stage is this?

**Answer:** Evasion, at inference time against a finished classifier.

---

**Q19 [1.5].** A fine-tuning dataset includes a small number of records that cause a model to behave normally except when a specific phrase appears. What is this attack, and why do standard tests miss it?

**Answer:** Backdoor poisoning. The model behaves correctly on ordinary inputs, so standard accuracy tests pass. Detection needs testing with trigger candidates, dataset auditing and provenance checks.

---

**Q20 [1.5].** An attacker queries a model repeatedly and reconstructs a record that was in its training data. Which threat is this, and what related threat is also involved?

**Answer:** Model inversion or training data extraction. Membership inference is related: determining whether a specific record was in training.

---

**Q21 [1.5].** A team uses only the OWASP LLM Top 10 to assess a chatbot and misses governance gaps. Which framework addresses governance, and what does each framework answer?

**Answer:** NIST AI RMF addresses governance and risk management across the lifecycle. OWASP answers "what are the application risks?" MITRE ATLAS answers "how would an adversary attack this?"

---

**Q22 [1.6].** A guardrail blocks requests containing the word "password" but passes a paraphrase asking for the same secret. What kind of control is this, and what is its limit?

**Answer:** A keyword-based content check. It is easily evaded by paraphrasing, so it should be combined with semantic checks and with controls that prevent secrets from being in context at all.

---

**Q23 [1.6].** A model passes its integrity check and its functional tests. Which other verification is still needed?

**Answer:** Safety and adversarial evaluation, such as red teaming. Integrity confirms the artifact is the approved one. Functional tests may not reveal harmful behaviour that appears only under adversarial prompting.

---

**Q24 [1.6].** A toxicity classifier flags a community's reclaimed language far more often than standard text. Which principle is affected, and what should be done?

**Answer:** Fairness and bias awareness. Measure disaggregated false positive rates, review the training data and labels, and consider adjusting thresholds or retraining, with human review for affected content.

---

**Q25 [1.7].** A developer accepts an AI-suggested command to install a package, and the package does not exist until an attacker registers it. Which risk is this, and what control reduces it?

**Answer:** Package hallucination as a supply chain risk. Controls include verifying packages against the official registry before installation, allowlisting dependencies, and reviewing AI-suggested dependencies.

---

**Q26 [1.7].** A law enforcement agency uses a predictive model trained on historical arrest records to prioritise patrols. What risk does the training data create, and what must be in place before use?

**Answer:** The model may reproduce past enforcement bias and present it as objective risk. Before use, the agency needs bias evaluation by group, transparency and explainability, human review of decisions, and legal and rights-based assessment.

---

**Q27 [1.7].** An AI tool enriches security alerts and an analyst trusts its summary, which wrongly lowers a critical alert's severity. What lesson applies?

**Answer:** AI in security operations must be monitored for its own accuracy and failure modes. Analysts should verify against raw evidence for high-severity alerts, and the tool's false negatives should be measured.

---

## Part B: Cheat sheet by sub-objective

**1.1 AI concepts and ecosystem**
- AI > ML > deep learning; GenAI generates content
- Supervised: label integrity matters. Unsupervised: definition of normal matters. Reinforcement: reward signal matters.
- Evolutionary computation searches by selection; its fitness function is a specification
- CNN for spatial data, RNN for sequences, transformer for attention across the input
- GPUs and TPUs are parallel accelerators; memory bandwidth and persistence matter for security
- Each ecosystem role is a supply chain link

**1.2 GenAI and modern architectures**
- Multimodal models widen the attack surface
- A prompt is one stream of text; system prompts are guidance, not access control
- RAG retrieves at query time; fine-tuning changes parameters
- LoRA and PEFT adapt a frozen base; adapters need provenance and review
- Agents loop through plan, act, observe; memory and session persistence add risk
- NLP building blocks underpin PII detection and classifiers
- Embeddings represent meaning and can leak it; context windows limit what the model sees
- Tokens are the units for cost, limits and budgets. Note privacy tokenisation is different.
- Vector databases need access control at query time and deletion propagated to replicas

**1.3 Limitations and performance**
- Hallucination: confident and wrong. Non-determinism: varies between runs. Uncertainty: confidence not matched to accuracy.
- Data drift changes inputs; concept drift changes correct answers; behavioural drift changes responses
- Model collapse: training on the model's own output loses rare patterns
- Accuracy misleads with imbalanced classes; use precision, recall and false positive and negative rates
- Benchmarks suffer from contamination, narrowness and gaming
- HITL for high impact or irreversible actions; HOTL for bounded, reversible actions; automation only for low-impact, well-tested actions

**1.4 Data management and privacy**
- Structured data is schema-bound; unstructured data hides sensitive content
- Lifecycle: acquisition, extraction, cleaning, transformation, labelling. Each can introduce risk.
- Quality: accuracy, completeness, relevance, plus consistency, timeliness, uniqueness
- Provenance: source, licence, consent, transformations, labels, custody
- Tokenisation replaces values; k-anonymity blends quasi-identifiers; masking hides parts; synthetic data needs leakage testing
- Removing names is not anonymisation

**1.5 Security fundamentals and threats**
- The model is not a trust boundary; Zero Trust applies to every component
- Direct injection comes from the user; indirect injection from content the model reads
- Jailbreaking targets safety behaviour; evasion targets classifiers at inference; exfiltration moves data out
- Model inversion and membership inference extract information from a trained model
- Backdoor poisoning hides behind a trigger and passes ordinary tests
- OWASP: what to check. NIST AI RMF: how to govern. MITRE ATLAS: how attackers operate.

**1.6 Controls, safeguards and principles**
- Guardrails: input validation, output validation, toxicity detection. All probabilistic at the edges and none sufficient alone.
- Responsible AI: transparency (disclosure), explainability (understanding), fairness (equitable outcomes), bias awareness (finding unfairness)
- Verification: testing, red teaming, hashing, signing, provenance attestations. Integrity is not safety.
- Isolation: environment separation, workload separation, containers and VMs, sandboxing, network segmentation, hardware isolation, confidential computing

**1.7 Solutions and use cases**
- Use the seven-question method: decision, affected parties, data, capability, oversight, regulation, monitoring and stop
- Business and software: knowledge assistants and coding tools carry distinct risks, including package hallucination
- Healthcare: patient safety, privacy, bias, explainability
- Finance: fairness, adversarial drift, model risk governance
- Law enforcement: rights, bias, accountability, evidence integrity, proportionality
- Security operations: AI scales analysis; it must be monitored for its own failures

---

## Part C: Glossary

**[[Agentic_AI_Threat_Modelling|Agentic AI]]:** AI systems that pursue goals across multiple steps and tools with some independence.

**[[Adversarial Examples|Adversarial example]]:** an input modified to cause a wrong prediction while looking normal to humans.

**[[Backdoor Poisoning|Backdoor (poisoning)]]:** a hidden behaviour triggered by a specific input pattern.

**Calibration:** how closely stated confidence matches actual accuracy.

**[[Concept Drift]]:** change in the relationship between inputs and the correct output.

**[[AI Glossary#Context Window|Context window]]:** the maximum number of tokens a model can process in one request.

**[[Data Drift]]:** change in the distribution of model inputs.

**[[Differential Privacy|Differential privacy]]:** adding calibrated noise so that any one individual's presence has a bounded effect on results.

**[[AI Glossary#Embedding|Embedding]]:** a numerical vector representing the meaning of content.

**[[Evasion Attack|Evasion]]:** modifying inputs at inference time to cause misclassification.

**Exfiltration:** unauthorised transfer of data out of a system.

**[[AI Glossary#Fine-Tuning|Fine-tuning]]:** continuing to train a pre-trained model on task-specific data.

**[[AI Glossary#Hallucination|Hallucination]]:** fluent, confident output that is not supported by inputs or facts.

**[[AI Glossary#Human-in-the-Loop (HITL)|HITL]] / [[Human-on-the-Loop|HOTL]]:** human in the loop (approves each action) / human on the loop (supervises and can intervene).

**[[Indirect Prompt Injection|Indirect prompt injection]]:** instructions planted in content the model later reads.

**[[AI Glossary#Jailbreak|Jailbreaking]]:** attempts to bypass a model's safety behaviour.

**[[K-Anonymity|K-anonymity]]:** a property where each combination of quasi-identifiers matches at least k records.

**[[LoRA]] (Low-Rank Adaptation):** a parameter-efficient fine-tuning method that trains small low-rank matrices added to a frozen model.

**[[Membership Inference Attack|Membership inference]]:** determining whether a specific record was in a model's training data.

**[[Model Collapse|Model collapse]]:** progressive degradation from training on model-generated data across generations.

**[[Model Inversion|Model inversion]]:** reconstructing information about training data from a model's outputs.

**[[AI Glossary#Multimodal|Multimodal model]]:** a model that accepts or produces more than one data type, such as text and images.

**[[AI Glossary#Non-Deterministic|Non-determinism]]:** variation in outputs for the same input, from sampling and other factors.

**[[PEFT]] (Parameter-Efficient Fine-Tuning):** methods that adapt models by updating a small number of parameters.

**[[AI Prompt Injection Reference|Prompt injection]]:** input that causes a model to follow instructions the developer did not intend.

**[[Data Provenance|Provenance]]:** the recorded history of where data came from and what was done to it.

**[[AI Glossary#RAG (Retrieval-Augmented Generation)|RAG (Retrieval-Augmented Generation)]]:** the model answers using documents retrieved at query time.

**[[Reward Hacking|Reward hacking]]:** an agent satisfying a reward signal in an unintended and often harmful way.

**[[AI Glossary#Synthetic Data|Synthetic data]]:** artificially generated data that mimics real data's statistical properties.

**[[AI Glossary#Temperature|Temperature]]:** a setting that controls randomness in model sampling.

**[[AI Glossary#Token|Token]]:** a unit of text that a model processes, such as a word fragment.

**[[AI Glossary#Transformer|Transformer]]:** a neural network architecture using [[AI Glossary#Attention Mechanism|self-attention]] over the whole input.

**[[AI Glossary#Vector Database|Vector database]]:** a store for embeddings that supports similarity search.

---

## Part D: Final reminders

- Domain 1 is the vocabulary for the rest of the exam. If a term in a later domain confuses you, return here.
- For each sub-objective, be able to say what the concept is, what it is used for, and what security property it affects.
- Watch for terms that mean different things in different contexts: "tokenisation" (privacy versus LLM), "drift" (data versus concept versus behavioural), and "poisoning" (training versus retrieval).
- Check ISC2's program page before the exam, because the pilot may change.
