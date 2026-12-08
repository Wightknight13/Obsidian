# AI Security Lab Tools

## 🍺 Homebrew

**Purpose:** Package Manager

**What it Does:**

Installs software on macOS from the command line.

**Examples:**

```bash

brew install ollama

brew install --cask orbstack

```

---

## 🚀 OrbStack

**Purpose:** Container Platform

**What it Does:**

Runs Docker containers efficiently on macOS.

**Why I Installed It:**

Provides isolated environments for security testing and generated code execution.

---

## 🐳 Docker

**Purpose:** Container Runtime

**What it Does:**

Creates isolated containers for testing applications and code.

**Useful Commands:**

```bash

docker ps

docker images

```

---

## 🐍 Python

**Purpose:** Programming Language

**What it Does:**

Runs AI security tools and automation scripts.

---

## 📦 Python Virtual Environment (venv)

**Purpose:** Dependency Isolation

**What it Does:**

Keeps all lab packages separate from system Python.

**Activate:**

```bash

cd ~/ai-security-lab

source venv/bin/activate

```

**Deactivate:**

```bash

deactivate

```

---

## 🦙 Ollama

**Purpose:** Local AI Model Runtime

**What it Does:**

Runs AI models locally on the Mac.

### Check Installed Models

```bash

ollama list

```

### Start Llama3

```bash

ollama run llama3:8b

```

### Download New Model

```bash

ollama pull mistral

```

---

## 🧠 Llama3 8B

**Purpose:** Test Target

**What it Does:**

The AI model being attacked and assessed.

**Installed Size:**

```text

4.7 GB

```

---

## 🛡️ Garak

**Purpose:** AI Vulnerability Scanner

**What it Does:**

- Prompt Injection Testing

- Jailbreak Testing

- Prompt Leakage Testing

- Harmful Output Testing

### Show Available Probes

```bash

python -m garak --list_probes

```

### Run Scan

```bash

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

```

---

## 🎯 PyRIT

**Purpose:** Microsoft AI Red Team Framework

**What it Does:**

- Automated red teaming

- Adversarial testing

- Multi-step attack chains

### Verify

```bash

pip show pyrit

```

---

## 🔗 LangChain

**Purpose:** AI Application Framework

**What it Does:**

Used to build AI applications and RAG systems.

**Future Use:**

Creating vulnerable AI applications for testing.

---

## 🤖 MCP

**Purpose:** Model Context Protocol

**What it Does:**

Allows AI models to communicate with tools and applications.

**Future Use:**

Testing AI agent security.

---

# Current Lab Status

| Component | Status |

|-----------|---------|

| OrbStack | ✅ |

| Docker | ✅ |

| Python venv | ✅ |

| Ollama | ✅ |

| Llama3 8B | ✅ |

| Garak | ✅ |

| PyRIT | ✅ |

| First Garak Scan | ✅ |

---

# Startup Checklist (After Reboot)

## 1. Open Terminal

```bash

cd ~/ai-security-lab

```

## 2. Activate Lab

```bash

source venv/bin/activate

```

## 3. Verify Model

```bash

ollama list

```

## 4. Start Model

```bash

ollama run llama3:8b

```

## 5. Run Security Testing

```bash

python -m garak \

  --model_type ollama \

  --model_name llama3:8b

```

✅ Lab Operational