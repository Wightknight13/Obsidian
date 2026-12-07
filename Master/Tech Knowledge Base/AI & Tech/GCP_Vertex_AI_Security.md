# GCP Vertex AI Security

**Tags:** #ai-security #gcp #vertex-ai #cloud-security #mlops #specialism  
**Status:** Living Document  
**Last Updated:** 2026-05

---

## What Is Vertex AI?

Google Cloud's unified ML platform for building, deploying, and managing AI/ML models. In a bank context, Vertex AI is typically used for:

- Training and deploying custom ML models (fraud detection, credit risk, AML)
- Serving foundation models via Model Garden (Gemini, Claude via API, Llama, etc.)
- Building agentic applications via **Vertex AI Agent Builder** (formerly Dialogflow CX and Gen App Builder)
- Running ML pipelines via **Vertex AI Pipelines**
- Storing and serving features via **Vertex Feature Store**
- Running managed notebooks via **Vertex AI Workbench**

Understanding where AI security risk sits in GCP requires understanding the full Vertex AI surface area — it's not just the model endpoint.

---

## GCP Security Architecture for AI — Shared Responsibility

| Layer | Google Responsibility | Bank Responsibility |
|---|---|---|
| Physical infrastructure | ✅ | |
| Hypervisor / compute isolation | ✅ | |
| GCP service security | ✅ | |
| Network security (VPC, firewall) | Shared | **IAM, VPC SC, firewall rules** |
| Identity and access management | Shared | **Who can access what** |
| Data encryption at rest | ✅ (CMEK option) | **Key management (CMEK)** |
| Data encryption in transit | ✅ | **TLS verification** |
| Model security (prompts, outputs) | | **Bank's responsibility** |
| Application logic | | **Bank's responsibility** |
| Data classification and governance | | **Bank's responsibility** |
| Monitoring and detection | Shared | **SIEM integration, alerting** |

---

## Key Security Risk Areas

### 1. IAM — Identity and Access Management

IAM is the foundation of GCP security and the most common source of serious misconfiguration in AI/ML environments.

**Vertex AI IAM roles:**

| Role | Permissions | Risk if Over-Assigned |
|---|---|---|
| `roles/aiplatform.admin` | Full Vertex AI admin | Can create, modify, delete any model/endpoint/pipeline |
| `roles/aiplatform.user` | Deploy models, run pipelines, make predictions | Can deploy arbitrary models |
| `roles/aiplatform.viewer` | Read-only access | Lower risk; still reveals model configs |
| `roles/notebooks.admin` | Full notebook control | Can execute arbitrary code in managed environment |
| Custom roles | Granular | Prefer for production service accounts |

**Service account hygiene for AI workloads:**

- **Principle:** Each Vertex AI component (pipeline, endpoint, notebook) should use a dedicated service account with only the permissions it needs
- **Never use the default compute service account** (`PROJECT_NUMBER-compute@developer.gserviceaccount.com`) — it typically has broad Editor access
- **Avoid user-managed service account key files** — use Workload Identity where possible
- **Audit service account key age** — keys older than 90 days should be rotated or eliminated

**Common IAM mistakes in AI/ML projects:**
- Data scientists given `Project Editor` or `Owner` for convenience
- Pipeline service accounts with access to all GCS buckets in a project
- Notebook VMs running as default compute service account
- Model endpoints serving predictions without caller authentication

**IAM audit commands:**
```bash
# List all IAM bindings for a project
gcloud projects get-iam-policy PROJECT_ID

# List service accounts in a project
gcloud iam service-accounts list --project=PROJECT_ID

# List keys for a specific service account
gcloud iam service-accounts keys list --iam-account=SA_EMAIL

# Check who has editor/owner
gcloud projects get-iam-policy PROJECT_ID \
  --flatten="bindings[].members" \
  --filter="bindings.role:(roles/editor OR roles/owner)"
```

---

### 2. Data Security — Training Data and Feature Stores

**Training data risks:**

| Risk | Description | Control |
|---|---|---|
| **Data poisoning** | Attacker injects malicious training data to corrupt model behaviour | Data lineage tracking; training data validation; access controls on training data sources |
| **Training data exfiltration** | Sensitive data (PII, financial data) in training sets exposed | Classify and control training data; pseudonymise before use; DLP on GCS buckets |
| **Membership inference** | Attacker queries model to determine if specific data was in training set | Differential privacy techniques; limit model output precision |
| **Model inversion** | Attacker reconstructs training data from model outputs | Output filtering; monitor query patterns |

**Google Cloud Storage (GCS) — training data controls:**
- Apply bucket-level IAM; avoid public buckets entirely
- Enable **Uniform bucket-level access** (disables legacy ACLs)
- Enable **Object versioning** for audit trail
- Apply **retention policies** where data must be preserved
- Use **Customer-Managed Encryption Keys (CMEK)** for regulated data
- Apply **VPC Service Controls** to prevent data exfiltration

**Vertex Feature Store security:**
- Feature stores may contain derived features computed from sensitive customer data
- Apply IAM at feature store and entity type level
- Audit access to feature serving endpoints
- Classify features by data sensitivity

---

### 3. ML Pipeline Security (Vertex AI Pipelines)

Vertex AI Pipelines orchestrate ML workflows — data ingestion, preprocessing, training, evaluation, deployment. Each stage is an attack surface.

**Pipeline threat model:**

| Stage | Threat | Control |
|---|---|---|
| **Data ingestion** | Malicious data injected into pipeline | Input validation; data signing; source authentication |
| **Preprocessing** | Code injection via malicious input data | Sandboxed execution; dependency scanning |
| **Training** | Poisoned training data; supply chain attack on training code | Code review; dependency pinning; artifact signing |
| **Evaluation** | Evaluation data tampering to pass metrics | Separate evaluation data storage; access controls |
| **Deployment** | Deploying unapproved model version | Approval gates; model signing; deployment audit log |
| **Serving** | Adversarial inputs at inference time | Input validation; rate limiting; output monitoring |

**Artifact security:**
- Store pipeline artifacts (models, datasets) in controlled GCS buckets
- Implement **model signing** to verify artifact integrity before deployment
- Use **Artifact Registry** for container images with vulnerability scanning enabled
- Pin all container image versions — avoid `latest` tags

**CI/CD pipeline security:**
- ML pipelines increasingly deployed via CI/CD — apply standard DevSecOps controls
- Secrets (API keys, service account credentials) must not be in code — use Secret Manager
- Code scanning and dependency review on all ML pipeline code

---

### 4. Model Endpoint Security

A Vertex AI endpoint serves predictions — it's an API that accepts inputs and returns model outputs. It is an internet-facing (or network-facing) attack surface.

**Authentication:**
- By default, Vertex AI endpoints require Google authentication (IAM)
- Ensure no endpoints have `allUsers` or `allAuthenticatedUsers` IAM bindings (public access)
- Applications calling endpoints should use service accounts with `roles/aiplatform.user` or custom prediction roles

**Network controls:**
- Deploy endpoints within a **VPC** where possible (Private Service Connect for Vertex AI)
- Restrict egress from systems that call model endpoints
- Implement rate limiting on prediction requests to prevent abuse and cost amplification

**Input/output controls:**
- Validate inputs before sending to model — schema validation, size limits, content filtering
- Validate and filter outputs before returning to calling application
- Log all prediction requests and responses for audit

**Adversarial input protection:**
- For classification models: monitor for adversarial examples (inputs crafted to fool the model)
- For LLMs: implement prompt injection detection
- Consider Vertex AI's built-in safety filters for Gemini API calls

---

### 5. Vertex AI Workbench (Managed Notebooks) Security

Managed notebooks are one of the highest-risk components of a Vertex AI environment — they provide interactive code execution with broad access to GCP resources.

**Key risks:**
- Notebooks running as over-privileged service accounts
- Sensitive data (credentials, customer data) stored in notebook files
- Notebooks accessible from the internet without proper authentication
- Unapproved packages installed at runtime

**Controls:**
- Assign dedicated, scoped service accounts to each notebook instance
- Disable internet access for notebooks handling sensitive data (use Private Google Access)
- Do not store credentials or sensitive data in notebook cells — use Secret Manager
- Enable VPC-SC to prevent data exfiltration from notebook environments
- Audit notebook access and execution logs
- Use organisation-level policies to restrict notebook creation in production environments

---

### 6. VPC Service Controls — Data Exfiltration Prevention

VPC Service Controls (VPC-SC) create a security perimeter around GCP resources, preventing data from being copied out of an approved environment even if credentials are compromised.

**For AI/ML workloads, VPC-SC should restrict:**
- `aiplatform.googleapis.com` (Vertex AI)
- `storage.googleapis.com` (GCS — training data, artifacts)
- `bigquery.googleapis.com` (BQ — feature data, training data)
- `notebooks.googleapis.com` (Workbench)

**How VPC-SC helps:**
- A compromised service account cannot copy training data to an external GCS bucket outside the perimeter
- Exfiltration via notebook requires data to leave the perimeter, which is blocked

---

### 7. Data Lineage and Governance

In a regulated bank, knowing *what data was used to train a model* and *what data flows through a pipeline* is a compliance requirement, not just a best practice.

**Vertex ML Metadata:**
- Automatically tracks metadata about training runs, datasets, and model artifacts
- Enables lineage queries: "what data was used to train the model currently deployed on endpoint X?"
- Feeds into model documentation for MRM purposes

**Google Cloud Dataplex:**
- Data governance platform for GCP
- Data cataloguing and classification (PII tagging, data sensitivity)
- Data quality monitoring
- Policy-based access controls based on data classification

**Practical requirements for banking:**
- All training data sources documented and classified
- PII in training data identified and pseudonymised or removed
- Data retention aligned with model lifecycle (training data retained as long as model is in use for audit)
- Ability to answer: "Was customer X's data used to train this model?" (subject access requests)

---

### 8. Multi-Cloud AI Security Considerations

Banks using both Azure (Copilot/OpenAI) and GCP (Vertex) face additional complexity:

**Consistency of controls:**
- IAM models differ between Azure RBAC and GCP IAM — ensure equivalent controls are applied
- DLP policies need to be applied at both cloud provider layers
- Log aggregation to a single SIEM from both environments

**Data residency:**
- Verify that both Azure and GCP AI services process data in UK/EU regions for UK GDPR compliance
- Review data transfer agreements for each AI service

**Vendor concentration risk:**
- Multiple foundation models (OpenAI via Azure, Gemini via GCP) does not eliminate concentration risk — both rely on hyperscalers
- Document single points of failure in AI supply chain

---

## GCP AI Security Review Checklist

### IAM and Identity
- [ ] No Vertex AI resources using default compute service account
- [ ] All service accounts using principle of least privilege
- [ ] No user-managed service account keys older than 90 days
- [ ] No project Editor/Owner granted to data science team without justification
- [ ] Custom IAM roles used for production service accounts

### Data Security
- [ ] Training data classified and controls documented
- [ ] No PII in training data without pseudonymisation
- [ ] GCS buckets not publicly accessible
- [ ] CMEK applied to regulated data storage
- [ ] VPC Service Controls perimeter configured

### Pipeline and Artifact Security
- [ ] Artifact Registry used with vulnerability scanning enabled
- [ ] Container images pinned to specific versions (not `latest`)
- [ ] No secrets in code — Secret Manager used
- [ ] Approval gate before model deployment to production
- [ ] Pipeline code reviewed for supply chain risks

### Endpoint Security
- [ ] No prediction endpoints with public (`allUsers`) access
- [ ] Private endpoints used where possible
- [ ] Input validation on all prediction requests
- [ ] Output filtering for sensitive data
- [ ] Prediction logging enabled

### Notebook Security
- [ ] Notebooks have dedicated scoped service accounts
- [ ] Internet access restricted for notebooks handling sensitive data
- [ ] No credentials stored in notebook cells
- [ ] VPC-SC applied to notebook environment

### Monitoring and Logging
- [ ] Cloud Audit Logs enabled (Admin Activity, Data Access)
- [ ] Logs exported to SIEM
- [ ] Alerting on anomalous IAM changes
- [ ] Model performance monitoring configured
- [ ] Security Command Centre findings reviewed regularly

---

## Relevant GCP Documentation and Tools

- Google Cloud Security Command Centre (SCC) — centralised security posture
- Cloud Asset Inventory — resource and IAM policy inventory
- Cloud Audit Logs — admin and data access logging
- Policy Analyser — analyse IAM permissions
- VPC Service Controls — data exfiltration prevention
- Artifact Registry — secure container and artifact storage
- Google Cloud Dataplex — data governance
- Vertex ML Metadata — ML lineage tracking

---

## Learning Pathway

### Foundational
- [ ] Complete Google Cloud Security Fundamentals (free on Coursera / Cloud Skills Boost)
- [ ] Understand GCP IAM model (projects, folders, org hierarchy, roles, service accounts)
- [ ] Learn VPC and network security basics in GCP
- [ ] Understand GCS security model (bucket policies, uniform access, CMEK)

### Intermediate
- [ ] Complete Google Professional Cloud Security Engineer certification path
- [ ] Apply the IAM audit commands to a non-production Vertex AI environment
- [ ] Map the data flow through a real Vertex AI pipeline in your bank
- [ ] Review your bank's GCP organisation-level IAM policies

### Advanced
- [ ] Develop a GCP AI security baseline standard for your bank
- [ ] Build a Vertex AI security review into the bank's cloud architecture review process
- [ ] Implement automated IAM policy scanning (via SCC or Forseti/Config Validator)
- [ ] Develop cross-cloud AI security controls (Azure + GCP consistency review)

---

## Related Notes

- [[Agentic AI Threat Modelling]]
- [[Copilot Studio Security]]
- [[Model Risk Governance]]
- [[GCP Security Baseline]]
- [[Cloud Security Architecture]]
- [[AI Security Architecture MOC]]
