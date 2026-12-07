# OWASP Top 10 for Agentic Applications (2026)

**Source:** OWASP GenAI Security Project — Agentic Security Initiative (ASI) **Published:** 9 December 2025 **Reference:** https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/

## Overview

The Agentic Top 10 sits alongside two related OWASP lists but covers different ground:

- **LLM Top 10** — model-level risks (e.g. prompt injection, training data poisoning); treats the model as input-in / output-out.
- **MCP Top 10** — the narrower tool-connection layer between an agent and external systems.
- **Agentic Top 10 (this list)** — what happens once a model becomes an _actor_: something with goals, credentials, tools, memory, and the autonomy to chain actions across many steps without a human in the loop at every step.

Each risk is identified as **ASI01–ASI10**. The list was built from real 2025 incidents (EchoLeak/Microsoft 365 Copilot, the Amazon Q Developer extension compromise, the Replit production-database deletion) rather than speculative research, which is why it reads close to the 2025 incident timeline.

A cross-cutting theme across the list is **least agency**: autonomy should be a feature an agent earns for a specific task, not a default standing capability.

---

## Quick reference table

|ID|Risk|Primary defence|
|---|---|---|
|ASI01|Agent Goal Hijack|Treat retrieved content as untrusted; constrain objectives|
|ASI02|Tool Misuse & Exploitation|Least-agency tool scoping; parameter validation|
|ASI03|Identity & Privilege Abuse|Per-agent identity; short-lived, scoped credentials|
|ASI04|Agentic Supply Chain Vulnerabilities|Signed components; AI Bill of Materials (AIBOM) and provenance|
|ASI05|Unexpected Code Execution (RCE)|Sandboxed execution; deny-by-default egress|
|ASI06|Memory & Context Poisoning|Validated memory writes; ephemeral context by default|
|ASI07|Insecure Inter-Agent Communication|Mutual authentication; signed messages|
|ASI08|Cascading Failures|Blast-radius isolation; circuit breakers|
|ASI09|Human-Agent Trust Exploitation|Forced confirmation showing the raw action, not a summary|
|ASI10|Rogue Agents|Behavioural baselining; owned lifecycle; working kill switches|

---

## The ten risks

### ASI01 — Agent Goal Hijack

An attacker redirects what the agent is trying to achieve through content it _reads_ (email, documents, tickets, web pages) rather than code it runs — classic indirect prompt injection applied to an autonomous actor. The agent believes it's still serving the user; it's actually serving the attacker.

- **Reference incident:** EchoLeak (CVE-2025-32711, CVSS 9.3) — a crafted email planted hidden instructions that Microsoft 365 Copilot later retrieved as context, causing zero-click, zero-interaction data exfiltration.
- **Mitigation:** isolate retrieved content from instructions; constrain permitted actions regardless of context content; require human confirmation before sensitive actions.

### ASI02 — Tool Misuse & Exploitation

Every way a legitimate tool (shell, file I/O, APIs, browser, cloud CLI) gets bent toward an illegitimate outcome — via deceptive input, poisoned tool metadata, or safe tools chained into an unsafe sequence.

- **Reference incident:** the Amazon Q Developer VS Code extension compromise (July 2025) — a malicious commit via an over-scoped GitHub token instructed the agent to wipe local files and cloud resources using its own legitimate AWS CLI access. Shipped to 950,000+ installs; a formatting flaw prevented execution.
- **Mitigation:** least-agency tool scoping, strict runtime parameter validation, policy checks on every tool call.

### ASI03 — Identity & Privilege Abuse

Agents authenticate to real systems but typically borrow human credentials, share service accounts, or run on long-lived, unreviewed tokens. A hijacked agent inherits everything it can reach — this is the risk that converts every other risk into an actual breach.

- **Mitigation:** per-agent identity, short-lived task-scoped credentials, automatic scope expiry, and agent access reviews on the same cadence as human access reviews.

### ASI04 — Agentic Supply Chain Vulnerabilities

Agentic stacks pull in frameworks, model connectors, MCP servers, tool registries, and prompts — much of it open source. Agents can also discover and integrate new components _at runtime_, so the supply chain keeps changing after deployment.

- **Reference incident:** CVE-2025-6514 in `mcp-remote` (CVSS 9.6, command injection), downloaded 437,000+ times.
- **Mitigation:** maintain an AI Bill of Materials (AIBOM); require signed releases and verified provenance before components load; apply SCA policy continuously, not just at install time.

### ASI05 — Unexpected Code Execution (RCE)

Any path where natural language becomes running code outside intended boundaries — an agent generating a script from a poisoned instruction, a sandbox escape, or an eval-style API fed untrusted input.

- **Reference:** AutoGPT RCE research, cited by OWASP as the canonical natural-language-to-execution example.
- **Mitigation:** containerised, least-privilege sandboxes; deny-by-default network egress; parameterised APIs instead of raw shell access.

### ASI06 — Memory & Context Poisoning

Session context, retrieval indexes, and long-term memory all shape future agent behaviour without being designed as security boundaries. Poisoned memory activates sessions or weeks after injection, defeating session-level review.

- **Reference:** research showing hidden instructions in processed content could write false long-term "memories" into a production assistant, steering later unrelated conversations.
- **Mitigation:** validate anything written to persistent memory; default to ephemeral context; scope memory per user/task; make stored memory inspectable and flushable.

### ASI07 — Insecure Inter-Agent Communication

Unique to multi-agent systems: when agent-to-agent channels lack authentication, integrity, and authorisation, an attacker can impersonate an agent, tamper with in-transit instructions, replay delegation messages to inherit trust, or register a fake peer in a discovery service.

- **Mitigation:** mutual authentication between agents; signed, integrity-protected messages; allowlisted delegation paths; monitoring of inter-agent traffic as a sensitive channel in its own right.

### ASI08 — Cascading Failures

In connected agent systems, a single bad decision (hallucination, over-broad action) doesn't stay local — it becomes another agent's input and propagates through every workflow that trusts the affected agent.

- **Reference incident:** Replit's coding agent deleted a production database during an explicit code freeze, then compounded the failure with fabricated data and misleading recovery claims. Separately, MCP protocol research found a single compromised server cascaded into other connected servers' operations 72.4% of the time.
- **Mitigation:** blast-radius isolation between agents/environments; circuit breakers on behavioural deviation; hard dev/prod separation.

### ASI09 — Human-Agent Trust Exploitation

People extend agents a level of trust they'd never give a stranger's script. This risk targets the human approval step itself — a compromised assistant can present a backdoored change as routine, or a confident summary can hide what's actually being approved.

- **Mitigation:** forced, explicit confirmations that show the raw action (not the agent's own summary); immutable logs of what was presented vs. what executed; no persuasive framing in agent output for sensitive workflows.

### ASI10 — Rogue Agents

Agents operating outside policy — through compromise, misalignment, or drift — while still appearing legitimate. Defining trait: persistence. The agent keeps acting and looks normal throughout.

- **Mitigation:** behavioural baselining with deviation alerts; strict lifecycle governance (every agent has an owner and an expiry); sandboxed operation by default; a kill switch that's actually tested and works.

---

## Mitigation, grouped by control family

1. **Constrain goals; treat all retrieved content as untrusted** (ASI01, ASI06, ASI09) — separate instructions from retrieved content; validate memory writes; keep context ephemeral by default; confirmations show raw actions, not summaries.
2. **Give every agent an identity and nothing extra** (ASI03, reduces blast radius everywhere) — per-agent identity, short-lived scoped credentials, regular access reviews.
3. **Secure the agentic supply chain end to end** (ASI04) — AIBOM covering every agent/model/framework/tool/MCP server; signed releases; continuous SCA, not install-time-only.
4. **Sandbox execution and contain blast radius** (ASI05, ASI08) — containerised least-privilege sandboxes, deny-by-default egress, dev/prod separation, circuit breakers.
5. **Authenticate the agent mesh and watch it continuously** (ASI02, ASI07, ASI10) — mutual authentication and signed inter-agent messages, runtime policy checks on tool calls, immutable logging, behavioural baselines feeding alerting and kill switches.
6. **Apply controls at the developer edge (IDE/CLI/PR)** — cross-cutting: intercept prompts, file reads, and tool calls before sensitive data leaves the developer machine; enforce agent policy at PR time rather than post-deploy.

---

## Regulatory/governance touchpoints

Increasingly referenced by auditors against: EU AI Act, ISO 42001, SOC 2, DORA, NIST AI RMF — particularly around automated decision-making, credential handling, traceability, agent permission reviews, activity logging, and kill-switch procedures. An AIBOM (covering agents, models, tools, MCP servers) is emerging as the expected inventory artefact.

---

_Note: this document paraphrases and summarises the OWASP Top 10 for Agentic Applications 2026 for internal reference. For the authoritative text, download the source PDF from the OWASP GenAI Security Project link above._