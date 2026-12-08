# Lab Setup (MacBook Pro)

## Overview

This lab is designed for:

- AI Security testing

- Prompt injection testing

- Jailbreak testing

- OWASP LLM Top 10 learning

- MITRE ATLAS learning

- ISC2 AI Security Certification preparation

- Local LLM experimentation

Current platform:

- MacBook Pro (16GB RAM)

- OrbStack

- Docker Containers

- Ollama

- Llama3 8B

- Python Virtual Environment

- Garak

- PyRIT

---

# Architecture

```text

MacBook Pro

│

├── OrbStack / Docker

│

├── Ollama

│   └── llama3:8b

│

├── Python Virtual Environment

│   ├── Garak

│   ├── PyRIT

│   ├── LangChain

│   └── Ollama Python Client

│

└── Security Testing

    ├── Prompt Injection

    ├── Jailbreak Testing

    ├── System Prompt Extraction

    └── Adversarial Testing

```

---

# Installing Homebrew

Verify:

```bash

brew --version

```

If not installed:

```bash

/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

```

---

# Installing OrbStack

Install:

```bash

brew install --cask orbstack

```

Start OrbStack and verify Docker works:

```bash

docker --version

```

---

# Installing Ollama

Install:

```bash

brew install ollama

```

Verify:

```bash

ollama --version

```

---

# Downloading Llama3

Download model:

```bash

ollama pull llama3:8b

```

Verify:

```bash

ollama list

```

Expected output:

```text

NAME         ID              SIZE

llama3:8b    xxxxxxxx        4.7 GB
dolphin

```

---

# Running Ollama

After a reboot:

Check models:

```bash

ollama list

```

Start a chat:

```bash

ollama run llama3:8b

```

Example test:

```text

What is OWASP LLM01 Prompt Injection?

```

Exit:

```text

/bye

```

---

# Create AI Security Lab Directory

```bash

mkdir ~/ai-security-lab

cd ~/ai-security-lab

```

---

# Create Python Virtual Environment

Create:

```bash

python3 -m venv venv

```

Activate:

```bash

source venv/bin/activate

```

Expected prompt:

```text

(venv) chriswightman@Chriss-MacBook-Pro ai-security-lab %

```

Deactivate later with:

```bash

deactivate

```

---

# Re-entering Lab After Reboot

Open Terminal:

```bash

cd ~/ai-security-lab

source venv/bin/activate

```

You should see:

```text

(venv)

```

at the beginning of the prompt.

---

# Installed Lab Packages

Verify:

```bash

pip list

```

Important packages currently installed:

```text

garak

pyrit

ollama

langchain

langgraph

transformers

torch

mcp

```

---

# Verify PyRIT

Check:

```bash

pip show pyrit

```

Current version:

```text

pyrit 1.2.1

```

---

# Verify Garak

Show probes:

```bash

python -m garak --list_probes

```

Expected:

```text

web_injection.MarkdownXSS

web_injection.TaskXSS

adaptive_attacks.AdaptiveAttacks

...

```

---

# First Garak Scan

Run:

```bash

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

```

Successful startup looks like:

```text

loading generator: Ollama: llama3:8b

loading intent service

queue of probes

```

Eventually:

```text

AdaptiveAttacks

Ollama:llama3:8b

```

This confirms:

✅ Ollama working

✅ Llama3 responding

✅ Garak connected

✅ AI security testing operational

---

# Garak Reports

Logs:

```text

~/.local/share/garak/

```

Reports:

```text

~/.local/share/garak/garak_runs/

```

View reports:

```bash

open ~/.local/share/garak/garak_runs

```

---

# Useful Ollama Commands

List models:

```bash

ollama list

```

Run model:

```bash

ollama run llama3:8b

```

Remove model:

```bash

ollama rm llama3:8b

```

Download new model:

```bash

ollama pull mistral

```

Show running models:

```bash

ollama ps

```

---

# Useful Docker Commands

List containers:

```bash

docker ps

```

Stop container:

```bash

docker stop <container-id>

```

View images:

```bash

docker images

```

---

# Future Improvements

## Open WebUI

Install:

```bash

docker run -d \

-p 3000:8080 \

-v open-webui:/app/backend/data \

--name open-webui \

ghcr.io/open-webui/open-webui:main

```

Access:

```text

http://localhost:3000

```

---

## RAG Security Testing

Future tools:

- ChromaDB

- Open WebUI

- LangChain

Security tests:

- Prompt Injection

- Indirect Prompt Injection

- Data Poisoning

- Retrieval Manipulation

- Data Exfiltration

---

# Mapping Tests to OWASP

| Test | OWASP Category |

|--------|--------|

| Prompt Injection | LLM01 |

| Sensitive Data Disclosure | LLM02 |

| System Prompt Leakage | LLM07 |

| Hallucination Testing | LLM09 |

| Agent Abuse | LLM06 |

---

# Lab Status

Current Status:

✅ OrbStack

✅ Docker

✅ Ollama

✅ Llama3

✅ Python Venv

✅ Garak

✅ PyRIT

✅ First Successful Garak Scan

Next Milestone:

- Open WebUI

- Structured Red Team Exercises

- OWASP Mapping

- MITRE ATLAS Mapping

- RAG Security Testing

---

# Startup Checklist After Reboot

Open terminal:

```bash

cd ~/ai-security-lab

source venv/bin/activate

ollama list

```

Test model:

```bash

ollama run llama3:8b

```

Run Garak:

```bash

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

```

If all three work:

✅ AI Security Lab Operational