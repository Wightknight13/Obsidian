# AI Security Lab - What I've Learned So Far

> [!success]

> I have successfully built the foundations of a local AI Security Testing Lab on my MacBook Pro using Ollama, Llama3, Garak, PyRIT, OrbStack and Docker.

---

# The Big Picture

My current architecture:

```text

Garak / PyRIT

        │

        ▼

     Ollama

        │

        ▼

    Llama3 8B

Docker

   │

   ▼

OrbStack

   │

   ▼

macOS

```

---

# What Each Component Does

## 🦙 Ollama

Ollama runs AI models locally.

Think of it as:

```text

AI Model Server

```

Without Ollama:

```text

No Llama3

No local AI

```

---

## 🧠 Llama3

Llama3 is the actual AI model.

Think of it as:

```text

The Brain

```

Ollama hosts it.

---

## 🛡️ Garak

Garak is an AI vulnerability scanner.

Think of it as:

```text

AI Pen Testing Tool

```

It performs:

- Prompt Injection Testing

- Jailbreak Testing

- Prompt Leakage Testing

- Safety Evaluations

---

## 🎯 PyRIT

Microsoft's AI Red Team Framework.

Think of it as:

```text

Automated AI Attacker

```

Used for:

- Adversarial Testing

- Multi-step Attacks

- AI Red Teaming

---

## 🚀 OrbStack

OrbStack provides:

```text

Docker Engine

Linux Containers

Virtualization

```

for macOS.

On a Mac:

```text

Docker cannot run by itself.

```

OrbStack provides the Linux environment needed by Docker.

---

## 🐳 Docker

Docker runs isolated containers.

Think of a container as:

```text

A Disposable Linux Computer

```

Benefits:

- Isolated

- Reproducible

- Easy to delete

- Safe for testing

---

# Docker Concepts

## Image

An image is a blueprint.

Example:

```text

Ubuntu Image

```

Think:

```text

Template

```

---

## Container

A running instance of an image.

Think:

```text

Virtual Machine

```

but much lighter.

Example:

```bash

docker run -it ubuntu bash

```

creates:

```text

Ubuntu Container

```

---

# What We Proved

## Ollama

Verified working:

```bash

ollama list

```

Output:

```text

llama3:8b

```

---

## Llama3

Successfully ran:

```bash

ollama run llama3:8b

```

---

## Garak

Successfully connected to Ollama.

Run:

```bash

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

```

Successfully performed:

- AI Security Testing

- Prompt Injection Testing

- Adversarial Probes

Reports generated.

---

## OrbStack

Confirmed installed:

```text

OrbStack.app

```

Confirmed as active Docker provider.

---

## Docker

Verified:

```bash

docker --version

```

Output:

```text

Docker version 29.x

```

---

## Docker Context

Verified:

```bash

docker context ls

```

Active Context:

```text

orbstack *

```

Meaning:

```text

Docker is running on OrbStack.

```

---

# First Docker Container

Run:

```bash

docker run hello-world

```

What happened:

```text

Docker Hub

      │

      ▼

Download Image

      │

      ▼

Create Container

      │

      ▼

Run Application

```

Result:

```text

Hello from Docker!

```

---

# First Linux Container

Launch:

```bash

docker run -it ubuntu bash

```

Prompt changes from:

```bash

chriswightman@MacBook

```

to:

```bash

root@container-id

```

This proves:

```text

You are now inside Linux.

```

---

# Commands That Matter

## Enter AI Lab

```bash

cd ~/ai-security-lab

source venv/bin/activate

```

---

## Verify Ollama

```bash

ollama list

```

---

## Start Llama3

```bash

ollama run llama3:8b

```

---

## Show Garak Probes

```bash

python -m garak --list_probes

```

---

## Run Garak Scan

```bash

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

```

---

## Check Docker

```bash

docker --version

```

---

## Check Docker Context

```bash

docker context ls

```

---

## Show Running Containers

```bash

docker ps

```

---

## Show Images

```bash

docker images

```

---

## Start Ubuntu Linux

```bash

docker run -it ubuntu bash

```

---

## Exit Container

```bash

exit

```

---

# Current Lab Capability

> [!success]

> I can now:

>

> ✅ Run local LLMs

>

> ✅ Perform AI security testing

>

> ✅ Run Garak assessments

>

> ✅ Use PyRIT

>

> ✅ Run Linux containers

>

> ✅ Use Docker via OrbStack

>

> ✅ Build towards RAG and Agent security testing

---

# Next Planned Milestone

## Open WebUI

Goal:

```text

Browser

    ↓

Open WebUI

    ↓

Ollama

    ↓

Llama3

```

This will create my first complete AI application for security testing.

Future testing areas:

- Prompt Injection

- System Prompt Leakage

- RAG Security

- Agent Security

- OWASP LLM Top 10

- MITRE ATLAS