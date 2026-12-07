```mermaid
flowchart LR
    User["User / Client App"] --> AuthN["Zero Trust Gate<br/>(AuthN & AuthZ)"]
    AuthN --> InGuard{"Input Filter<br/>(Injection & Toxicity)"}
    InGuard -- "Blocked" --> Drop["Reject & Log"]
    InGuard -- "Clean" --> Retriever["RAG Retriever<br/>(Metadata ACL Check)"]
    Retriever --> VectorDB[("Enterprise Vector DB")]
    VectorDB --> Context["Grounded Context Window"]
    Context --> LLM["Foundation Model<br/>(Isolated Inference)"]
    LLM --> OutGuard{"Output Filter<br/>(DLP & Hallucination Check)"}
    OutGuard -- "Safe" --> User
```
```mermaid
flowchart TD
    UseCase["New AI Use Case"] --> RiskTier{"Risk Classification<br/>(EU AI Act / NIST AI RMF)"}
    RiskTier -- "Unacceptable Risk" --> Ban["Prohibited<br/>(Do Not Deploy)"]
    RiskTier -- "High Risk<br/>(Biometrics, Credit, Hiring)" --> HITL["Human-in-the-Loop (HITL)<br/>Mandatory Human Approval Before Action"]
    RiskTier -- "Limited / Moderate Risk" --> HOTL["Human-on-the-Loop (HOTL)<br/>Autonomous Execution + Real-Time Monitoring & Override"]
    RiskTier -- "Minimal Risk" --> HOOTL["Human-out-of-the-Loop (HOOTL)<br/>Automated Execution + Periodic Audit"]
    HITL & HOTL & HOOTL --> Registry["AI System Inventory &<br/>Continuous Compliance Audit"]
```
```mermaid
flowchart LR
    RawData[("Raw Data Sources")] --> Lineage["Data Lineage &<br/>Provenance Check"]
    Lineage --> Sanitize["DSPM & PETs<br/>(PII Redaction / Differential Privacy)"]
    Sanitize --> PoisonScan{"Poisoning & Anomaly<br/>Detection"}
    PoisonScan -- "Quarantine" --> Alert["Security Alert"]
    PoisonScan -- "Verified" --> Curated[("Curated Training Set")]
    Curated --> Train["Isolated Training<br/>(Confidential Compute / TEE)"]
    Train --> Serialize["Safe Serialization<br/>(SafeTensors, No Pickle)"]
    Serialize --> Sign["Cryptographic Signing &<br/>Model Registry"]
```
Domain 4
```mermaid
sequenceDiagram
    actor User
    participant Agent as "AI Agent (NHI)"
    participant PEP as "Policy Enforcement Point (PEP)"
    participant Tool as "Downstream Enterprise API"

    User->>Agent: "Summarize my team's HR tickets"
    Agent->>Agent: "LLM plans tool call: get_tickets()"
    Agent->>PEP: "Request tool execution + User Delegated OAuth Token"
    PEP->>PEP: "Verify Agent NHI + Intersect User & Agent Scopes"
    alt "Excessive Privilege (e.g., delete_tickets)"
        PEP-->>Agent: "403 Forbidden (Least Privilege Violation)"
    else "Authorized Read-Only Scope"
        PEP->>Tool: "GET /tickets (Scoped Read-Only)"
        Tool-->>PEP: "Filtered Ticket Data"
        PEP-->>Agent: "Sanitized Tool Output"
        Agent-->>User: "Summary Response"
    end
```
Domain 5
```mermaid
flowchart TD
    Detect["Runtime Detection<br/>(Canary Token Triggered / Spike in Token Spend / Jailbreak Alert)"] --> Triage{"Triage & Scope<br/>(Model vs. RAG vs. Agent)"}
    Triage --> Contain["Immediate Containment<br/>1. Revoke Agent NHI Tokens<br/>2. Isolate Compromised Endpoint<br/>3. Roll Back Poisoned Vector Index"]
    Contain --> Forensics["AI Forensics<br/>Analyze Prompt/Response Logs,<br/>Retrieval Chunks & Tool Call Traces"]
    Forensics --> Eradicate["Eradication & Hardening<br/>Update Input/Output Guardrails,<br/>Purge Tainted Embeddings"]
    Eradicate --> Recover["BC/DR Recovery<br/>Restore Signed Known-Good Model<br/>& Re-validate Guardrails"]
```
Domain 6

```mermaid
flowchart LR
    Design["1. Design & Threat Model<br/>(MITRE ATLAS / OWASP Top 10)"] --> Supply["2. Supply Chain Gate<br/>(Verify AI-BOM & Model Signatures)"]
    Supply --> Build["3. Build & Fine-Tune<br/>(Secure MLOps / LLMOps)"]
    Build --> RedTeam{"4. Adversarial Red Teaming<br/>(Prompt Injection, Evasion, Extraction)"}
    RedTeam -- "Critical Vulnerability" --> Build
    RedTeam -- "Pass Threshold" --> Deploy["5. Production Deployment<br/>(Canary Rollout + Guardrails)"]
    Deploy --> Decom["6. Decommissioning<br/>(Revoke NHIs, Cryptographic Erase<br/>Weights & Vector Stores)"]
```
