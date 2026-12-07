# 05: Scenario Questions, Cheat Sheet and Glossary (Domain 3)

The scenarios below are original practice items written for this guide. They are not taken from the pilot exam. Each is tagged with the sub-objective it primarily tests. Try each before reading the answer.

---

## Part A: Scenario questions

**Q1 [3.1].** A training dataset has no named owner. Months later, a licence dispute arises about its use for fine-tuning. What governance gap caused this, and what should the owner-role structure look like?

**Answer:** No information owner was assigned, so no one was accountable for permitted use. Each dataset needs an information owner who decides use, a steward who manages it, and a documented controller or processor position.

---

**Q2 [3.1].** A provider stores customer data in an EU region, but its support staff in another country can access it under that country's laws. Which concepts does this illustrate?

**Answer:** Residency is satisfied (data sits in the EU) but sovereignty is not (another jurisdiction's law can compel access). The contract should address legal access, not only physical location.

---

**Q3 [3.1].** Classification tags are present on source documents but absent on the embeddings in the retrieval index, which serves all staff. What is the failure, and how is it fixed?

**Answer:** Tags did not survive chunking and embedding, so the index is not protected by the classification. Fix by propagating tags through the pipeline and enforcing access on tagged data in retrieval.

---

**Q4 [3.1].** A team augments a sparse dataset with synthetic records from a generator trained on the same data, and does not label them. Why is this a problem?

**Answer:** Synthetic records inherit the generator's errors, may leak real records, and can be mistaken for real evidence. Without labelling, the proportion of synthetic data is unknown and the model's confidence may be misread.

---

**Q5 [3.2].** A team pseudonymises a dataset and states that it is anonymous. What is the error?

**Answer:** Pseudonymised data retains re-identification through a key or linkage, so it remains personal data under GDPR. Anonymisation must remove re-identification by any reasonably likely means.

---

**Q6 [3.2].** A health model is trained using strong differential privacy. Overall accuracy is acceptable, but accuracy for a rare patient group is much lower. Which privacy-fairness conflict does this show, and what should governance do?

**Answer:** Privacy controls have an unequal accuracy cost. Privacy and fairness decisions must be made together. Measure performance by group, document the trade-off, and consider whether the privacy parameter or the model design can be adjusted for the affected group.

---

**Q7 [3.2].** A support chatbot logs full conversations, and customers type card numbers into it. Which standard applies, and what is the practical fix?

**Answer:** PCI DSS applies because card data is stored in logs. The fix is to redact or tokenise card data before logging, keep it out of AI components, and reduce the assessed scope.

---

**Q8 [3.2].** A customer requests erasure. The source database and index are cleaned, but the model's weights memorised the data during training. What should the organisation do?

**Answer:** Assess retraining from a clean checkpoint or machine unlearning, verify the removal, and tell the requester honestly what is and is not possible. It must not claim erasure from weights it cannot deliver.

---

**Q9 [3.3].** A dataset is approved and hashed. A pipeline step later rewrites labels during format conversion, and the model trains on unreviewed labels. Which integrity control was missing?

**Answer:** Integrity verification at the point of use, comparing the data used in training against the approved manifest. Approval alone is not enough.

---

**Q10 [3.3].** A small number of labels for a rare class are flipped, and the model's behaviour changes for that class. Why does this matter more than the count of records suggests?

**Answer:** Rare classes have few examples, so a few changed labels can dominate what the model learns for that class. Labels need access control, adjudication, gold-standard checks and monitoring of distribution.

---

**Q11 [3.3].** A model passes standard accuracy tests but behaves abnormally when a particular phrase appears. Name two detection methods and explain why no single method is sufficient.

**Answer:** Trigger search and activation analysis, or data auditing for co-occurring unusual patterns. No single method reliably finds all backdoors, so detection is layered.

---

**Q12 [3.3].** A team overwrites an approved dataset to fix a labelling error and cannot reproduce the model that was audited. What control was missing?

**Answer:** Dataset versioning with immutable snapshots. Corrections should create a new version with its own approval, not edit the approved one.

---

**Q13 [3.3].** A fraud detector is retrained over several cycles on synthetic data from a generator, and gradually misses a pattern the generator never produced. Which phenomenon and which control?

**Answer:** Recursive training and loss of rare patterns, related to model collapse. Controls include retaining a verified human-generated baseline, limiting synthetic proportion, and measuring rare-case performance across generations.

---

**Q14 [3.4].** A team encrypts its vector database at rest and in transit, but the inference host writes decrypted prompts to a shared log in plain text. Which data state has been left unprotected, and what is the fix?

**Answer:** Data in use is decrypted during processing, and the logs are a data-at-rest store that is not protected. Fix by redacting or encrypting logs, restricting access, and applying DLP before logging.

---

**Q15 [3.4].** A DLP rule matches card numbers but not account numbers written in words, and an assistant reads one aloud. What is the limitation, and what would catch it?

**Answer:** Pattern-based DLP cannot detect semantic or written-out content. Semantic filtering on outputs would catch sensitive meaning in prose, and it should be tested and tuned.

---

**Q16 [3.4].** A key that encrypts a training dataset is never rotated and is shared between development and production. What are the two failures?

**Answer:** No rotation, which extends exposure of any compromise, and no environment separation, which means one leaked copy exposes production. Keys should be separated and rotated on schedule and after suspected exposure.

---

**Q17 [3.4].** Why does rotating a key not protect data already encrypted under the old key?

**Answer:** Rotation changes the key used for new encryption. Existing ciphertext remains protected by the old key unless it is re-encrypted under the new one.

---

**Q18 [3.4].** An organisation deletes a training dataset by overwriting files on high-density storage, and the data is later recovered from over-provisioned areas. What sanitisation method would have been more reliable?

**Answer:** Cryptographic erasure if the data was encrypted under a dedicated key, or physical destruction or device-level purge for unencrypted media. Logical overwriting is unreliable on wear-levelled, over-provisioned storage.

---

**Q19 [3.4].** An agent asked about a customer's account can query the whole customer catalogue, because its service account has access for any purpose. What control is missing?

**Answer:** Purpose-based access control. Access should be limited to the declared purpose and enforced by the catalogue or policy engine, not by the model's choices.

---

**Q20 [3.5].** A model is deployed for an internal pilot, then connected to customer channels without a new approval. What governance failure is this?

**Answer:** The approval workflow was tied to the project, not to the model's use. Changes in use should trigger re-entry into the approval workflow at the affected stage.

---

**Q21 [3.5].** A deployment pipeline embeds a database password in the container image, which is in a shared registry. What should have been done?

**Answer:** Credentials should be retrieved at runtime from a secret store, short-lived and scoped, and never embedded in artefacts. The image should be scanned for secrets before it is pushed.

---

**Q22 [3.5].** A model is rolled back, but the retrieval index was rebuilt for the newer embedding model, and the old model now returns wrong answers. What was overlooked?

**Answer:** Rollback compatibility. Model, embeddings and index are a linked set, and rollback must consider the data stores the model depends on, which should be versioned together.

---

**Q23 [3.5].** An AI service monitors only latency and uptime. A group-level error rate doubles over six months and no alert fires. What should have been monitored?

**Answer:** Bias tracking and model drift monitoring, with thresholds, owners and responses. Operational metrics alone do not show whether the model still behaves as approved.

---

**Q24 [3.5].** An incident team asks for full prompt logs for an investigation, and they are kept for years with broad access. What is the better design?

**Answer:** Privacy-preserving audit trails: record references, hashes and categories rather than content, redact sensitive data, pseudonymise identities where possible, minimise retention, and restrict access with its own logging.

---

**Q25 [3.6].** A model API returns full probability distributions to all users with no rate limit. An attacker trains a close copy using a few hundred thousand queries. Which two controls would have made extraction harder?

**Answer:** Limiting output detail, since full distributions leak more per query, and rate limiting or quotas per identity, which slow and detect large-scale querying. Query pattern monitoring and watermarking or fingerprinting help too.

---

**Q26 [3.6].** A team verifies a model hash against a value on the same mirror site as the file, and both were altered. Why did verification fail, and what is stronger?

**Answer:** The attacker controlled both the file and the hash, so the check proved nothing. Stronger verification uses a signature from a trusted key, or a hash obtained through a separately protected channel.

---

**Q27 [3.6].** A company embeds a watermark in its model. A competitor fine-tunes the model and the watermark is no longer detectable. What does this show about watermarking, and what could help?

**Answer:** Watermarks can be removed by modification and provide evidence and deterrence, not prevention. Fingerprinting of behaviour, combined with contractual and legal protection, may offer complementary evidence.

---

**Q28 [3.6].** A primary model is overloaded and the platform falls back to a smaller model that was never approved for the customer-facing use. What is wrong with the degradation design?

**Answer:** Graceful degradation bypassed the approval and safety controls. A fallback must meet the same requirements, or the degraded path must be restricted to low-impact functions.

---

**Q29 [3.7].** A dataset is published under a non-commercial licence and a team uses it in a commercial product. What should have happened first?

**Answer:** A licence assessment before use, recording permitted purposes, with legal review and rejection or a licence agreement if commercial use is not permitted.

---

**Q30 [3.7].** A team verifies a downloaded model against a hash on the same site, and deploys a substituted file. What is the lesson?

**Answer:** Verification must use an independent trust anchor, such as a vendor signature or a hash from a separately protected channel. A hash published with the file it describes is weak evidence.

---

**Q31 [3.7].** A provider deprecates a foundation model without notice, and the product's tuned prompts no longer match the replacement. What supply chain risks were not managed?

**Answer:** Deprecation risk and opaque updates. The organisation needed contractual notice, pinned versions where possible, a tested migration path and re-evaluation procedures.

---

**Q32 [3.7].** A pre-trained model file executes code when loaded. What should happen before it is loaded?

**Answer:** Verify its source and integrity, scan the file, prefer a safe format such as safetensors, and load it only in an isolated environment after approval.

---

## Part B: Cheat sheet by sub-objective

**3.1 Data governance, lineage and accountability**
- Information owner decides use; steward manages; custodian protects; controller determines purpose and means; processor acts on instructions
- Residency is where data sits; sovereignty is whose law governs it
- Tags must survive chunking and embedding
- Sensitive data impact assessments precede processing
- Provenance is origin; lineage is transformation; chain of custody is handling
- Label synthetic data and track its generator
- Lifecycle: collection, validation, transformation, retention, archiving, deletion. Archives remain in scope.

**3.2 Privacy and compliance controls**
- Privacy by design: consent, purpose limitation, lawful basis for each step, minimisation
- Training is a separate purpose
- Pseudonymised data is still personal data; anonymisation is a high bar
- Differential privacy gives a provable bound; epsilon trades privacy for accuracy
- Privacy techniques can make bias invisible or worse
- GDPR: principle-based. HIPAA: PHI under Privacy and Security Rules; Safe Harbor or Expert Determination. PCI DSS: contractual; minimise card data and mask PAN.
- Erasure reaches indexes, logs and backups; weights need retraining or unlearning

**3.3 Training data and datasets**
- Integrity is verified at point of use against an approved manifest
- Poisoning: vet sources, screen statistically, staged ingestion
- Backdoors: trigger search, activation analysis, data auditing. Layered defence.
- Extraction: deduplicate, remove secrets, test for memorisation
- Label integrity: access control, adjudication, gold-standard checks
- Malicious datasets: scan, treat as untrusted code, use safe formats
- Versions are immutable; corrections create new versions
- Recursive training degrades models; limit and label synthetic data

**3.4 Cryptography and data protection**
- DSPM discovers, classifies and monitors data posture, including AI copies
- DLP patterns for structured data; semantic filtering for meaning
- Filter inputs, retrieved content, outputs and tool calls
- Encrypt at rest, in transit and in use (TEEs, enclaves, homomorphic, MPC)
- Envelope encryption; KMS and HSM; BYOK changes key generation
- Rotation does not re-protect old ciphertext
- Purpose-based access: the same role may have different legitimate purposes
- Sanitise: clear, purge, destroy. Cryptographic erase is most reliable on high-density storage.

**3.5 Model lifecycle and governance**
- Named owner, risk classification, approval workflows tied to use
- Model cards are evidence; approved registries are the control
- Deploy only registered, approved, signed artefacts
- Credentials at runtime from a secret store, not in images
- Updates classified by size; provider updates monitored; rollback tested with its dependencies
- Monitor drift, bias and anomalies with thresholds and responses
- Audit trails record references, not content; minimise and restrict

**3.6 Model confidentiality, integrity and availability**
- Protect weights, algorithms, prompts and training recipe
- Extraction: rate limit, restrict output detail, monitor query patterns, watermark or fingerprint
- Hash to detect change; sign to prove origin; version to trace history
- Model watermarking embeds ownership signals; fingerprinting identifies behaviour; content watermarking marks outputs
- Rate limit per identity; quotas for totals; graceful degradation with the same safety controls

**3.7 Data and model supply chain**
- Assess each dataset: source, licence, consent, content, quality, provenance, integrity, residual risk
- Licence says what you may do; provenance says where it came from; integrity says whether it is intact
- Verify with signatures or independently protected hashes, not the same site
- Foundation models bring inherited vulnerabilities, bias, undisclosed data, opaque updates, deprecation, licence limits and serialisation risk
- Plan for concentration risk and for switching providers

---

## Part C: Glossary

**Anonymisation:** processing data so individuals can no longer be identified by any means reasonably likely to be used.

**Backdoor (model):** a hidden behaviour triggered by a specific input pattern.

**BYOK (Bring Your Own Key):** the customer generates key material and imports it into a provider's key service.

**Chain of custody:** a documented record of who has held, accessed, moved or changed a data item.

**Cryptographic erasure:** destroying the encryption key so that encrypted data cannot be recovered.

**Data controller (GDPR):** the party that determines the purposes and means of processing personal data.

**Data processor (GDPR):** the party that processes personal data on the controller's instructions.

**Data steward:** the custodian who manages data quality and day-to-day access on behalf of the owner.

**DLP (Data Loss Prevention):** tools that detect and block or flag sensitive data leaving through specified channels.

**Differential privacy:** a mathematical guarantee that outputs change only slightly whether or not any individual's data is included.

**DSPM (Data Security Posture Management):** continuous discovery, classification and monitoring of data and its access.

**Epsilon (ε):** the parameter in differential privacy that sets the privacy strength; smaller values give stronger protection.

**Extraction (model):** querying a model to build a copy that approximates it.

**Fingerprinting (model):** identifying a model by distinctive behaviour on chosen probe inputs.

**Foundation model:** a large, broadly trained model that can be adapted to many downstream tasks.

**HSM (Hardware Security Module):** tamper-resistant hardware that holds keys and performs cryptographic operations.

**Information owner:** the business executive accountable for a dataset.

**KMS (Key Management Service):** a managed service for creating, storing, rotating and auditing keys.

**Lineage:** the trail of transformations and dependencies linking raw data to derived artefacts and models.

**Masking:** hiding parts of a value, statically or dynamically.

**Model card:** structured documentation describing a model's purpose, performance and limitations.

**Model collapse:** progressive loss of diversity and rare patterns from training on model-generated data.

**Noise injection:** adding random noise to data or outputs to obscure individual values.

**Pseudonymisation:** replacing identifiers with pseudonyms, where re-identification remains possible through a key. Still personal data under GDPR.

**Purpose-based access control:** access granted for a stated purpose and enforced accordingly.

**Residency:** the physical location where data is stored and processed.

**Safe Harbor (HIPAA):** de-identification by removing 18 specified identifiers.

**Sovereignty (data):** the legal authority over data, and which jurisdiction's laws can compel access.

**Synthetic data:** artificially generated data that mimics the properties of real data.

**Tokenisation (privacy):** replacing a sensitive value with a surrogate token, with the mapping held in a secured vault.

**Watermarking (model):** embedding a verifiable ownership signal in a model.

**Watermarking (content):** marking outputs to show they were AI-generated.

---

## Part D: Final reminders

- Domain 3 is about the data and the model as assets. For each control, ask what it protects, from whom, and what it fails to protect against.
- Watch for pairs that are easy to confuse: pseudonymisation and anonymisation, residency and sovereignty, provenance and lineage, hashing and signing, model watermarking and content watermarking, clearing and purging.
- When a question involves deletion, ask where the data still exists: indexes, logs, backups, datasets and weights.
- Check ISC2's program page before the exam, because the pilot may change.
