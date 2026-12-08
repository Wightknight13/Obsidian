# AI Security Lab Runbook

> [!info]

> **Purpose:** Local AI Security Testing Lab

>

> **Platform:** MacBook Pro (16GB RAM)

>

> **Primary Goals:**

> - ISC2 AI Security Certification

> - AI Red Teaming

> - Prompt Injection Testing

> - OWASP LLM Top 10

> - MITRE ATLAS

> - Agent & RAG Security

---

# Current Lab Architecture

```text

MacBook Pro

│

├── Homebrew

│

├── OrbStack

│   └── Docker Containers

│

├── Ollama

│   └── Llama3:8b

│

├── AI Security Lab (venv)

│   ├── Garak

│   ├── PyRIT

│   ├── LangChain

│   ├── LangGraph

│   ├── MCP

│   └── Transformers

│

└── Security Testing

    ├── Prompt Injection

    ├── Jailbreaks

    ├── Prompt Leakage

    ├── Data Exfiltration

    └── Safety Controls

```

---

# Installed Components

## 🍺 Homebrew

### Purpose

Package manager for macOS.

### Verify

```bash

brew --version

```

### Used For

- Installing Ollama

- Installing OrbStack

- Installing supporting tools

---

## 🚀 OrbStack

### Purpose

Lightweight container platform for macOS.

### Verify

```bash

orbstack status

```

### Why It's Needed

Provides Docker support and isolated environments for security testing.

---

## 🐳 Docker

### Purpose

Runs isolated containers.

### Verify

```bash

docker --version

```

### Common Commands

List running containers:

```bash

docker ps

```

List images:

```bash

docker images

```

Stop a container:

```bash

docker stop <container-id>

```

---

## 🦙 Ollama

### Purpose

Runs Large Language Models locally.

### Verify

```bash

ollama --version

```

### Installed Models

View installed models:

```bash

ollama list

```

Current:

```text

llama3:8b

```

### Run Model

```bash

ollama run llama3:8b

```

### Exit Model

```text

/bye

```

### Download Another Model

Example:

```bash

ollama pull mistral

```

---

## 🧠 Llama3 8B

### Purpose

Primary security testing target.

### Current Size

```text

4.7 GB

```

### Usage

Hosted locally by Ollama.

Used for:

- Prompt Injection Testing

- Jailbreak Testing

- Safety Evaluation

- Red Teaming

---

## 🐍 Python Virtual Environment

### Purpose

Isolates lab tools from system Python.

### Location

```text

~/ai-security-lab

```

### Activate

```bash

cd ~/ai-security-lab

source venv/bin/activate

```

Expected:

```text

(venv)

```

### Deactivate

```bash

deactivate

```

---

## 🛡️ Garak

### Purpose

LLM Vulnerability Scanner

### Capabilities

- Prompt Injection Testing

- Jailbreak Testing

- Prompt Leakage

- Toxicity Testing

- Data Exfiltration Testing

- AI Safety Evaluation

### Verify

```bash

python -m garak --list_probes

```

### Run Full Scan

```bash

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

```

### Success Indicators

```text

loading generator: Ollama: llama3:8b

```

```text

AdaptiveAttacks

```

```text

Ollama:llama3:8b

```

### Report Location

```text

~/.local/share/garak/garak_runs/

```

---

## 🎯 PyRIT

### Purpose

Microsoft AI Red Team Framework

### Verify

```bash

pip show pyrit

```

Current Version:

```text

1.2.1

```

### Future Uses

- Automated Red Teaming

- Adversarial Testing

- Attack Chain Testing

- Multi-turn AI Attacks

---

## 🔗 LangChain

### Purpose

Builds AI applications and RAG systems.

### Future Uses

- RAG Security Testing

- Building Vulnerable AI Apps

- Agent Security Labs

---

## 🤖 LangGraph

### Purpose

Builds AI Agents.

### Future Uses

- Agent Security

- Tool Abuse Testing

- Excessive Agency Testing

---

## 🔌 MCP

### Purpose

Model Context Protocol

### Future Uses

Allows AI systems to interact with:

- Applications

- Tools

- Files

- APIs

Useful for Agent Security testing.

---

# Current Lab Status

> [!success]

>

> ### Operational Components

>

> ✅ Homebrew

>

> ✅ OrbStack

>

> ✅ Docker

>

> ✅ Python venv

>

> ✅ Ollama

>

> ✅ Llama3 8B

>

> ✅ Garak

>

> ✅ PyRIT

>

> ✅ First Successful Garak Scan

---

# Startup Procedure (After Mac Reboot)

## Step 1

Open Terminal

---

## Step 2

Navigate to Lab

```bash

cd ~/ai-security-lab

```

---

## Step 3

Activate Environment

```bash

source venv/bin/activate

```

Verify:

```text

(venv)

```

appears in terminal prompt.

---

## Step 4

Verify Ollama

```bash

ollama list

```

Expected:

```text

llama3:8b

```

---

## Step 5

Start Llama3

```bash

ollama run llama3:8b

```

Test:

```text

What is OWASP LLM01 Prompt Injection?

```

Exit:

```text

/bye

```

---

## Step 6

Run Garak

```bash

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

```

---

# Troubleshooting

## Ollama Not Found

Verify installation:

```bash

which ollama

```

Verify version:

```bash

ollama --version

```

---

## Model Missing

View models:

```bash

ollama list

```

Re-download:

```bash

ollama pull llama3:8b

```

---

## Virtual Environment Not Active

Activate:

```bash

source venv/bin/activate

```

---

## Check Installed Packages

```bash

pip list

```

Important packages:

```text

garak

pyrit

ollama

langchain

langgraph

torch

transformers

```

---

# Future Improvements

## Open WebUI

Purpose:

ChatGPT-style interface for Ollama.

Benefits:

- Easier manual testing

- Prompt experimentation

- Better user experience

---

## ChromaDB

Purpose:

Vector database for RAG testing.

Future Security Exercises:

- Data Poisoning

- Retrieval Manipulation

- Indirect Prompt Injection

---

## Langfuse

Purpose:

Observability and monitoring.

Uses:

- Prompt Logging

- Attack Tracking

- Audit Trails

---

# Learning Roadmap

## Stage 1 ✅ Complete

- Install Ollama

- Install OrbStack

- Create Python venv

- Install Garak

- Install PyRIT

- Run First Garak Scan

---

## Stage 2 🔜

- Install Open WebUI

- Run Prompt Injection Tests

- Run Prompt Leakage Tests

- Map Results to OWASP

---

## Stage 3

- Build RAG Application

- Test RAG Security

- Learn MITRE ATLAS Mapping

---

## Stage 4

- Build AI Agents

- Test Agent Security

- Test MCP Integrations

- Security Architecture Exercises

---

# Quick Commands Cheat Sheet

```bash

# Enter Lab

cd ~/ai-security-lab

# Activate Lab

source venv/bin/activate

# View Models

ollama list

# Run Model

ollama run llama3:8b

# Show Garak Probes

python -m garak --list_probes

# Run Garak Scan

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

# Show Installed Packages

pip list

# Exit venv

deactivate

```