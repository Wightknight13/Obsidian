---
tags:
  - threats
---
#Atlas #MITRE

The table below provides high-level descriptions of adversarial attacks and their possible effects on AI-enabled systems. For a comprehensive list we recommend exploring the [ATLAS matrix](https://atlas.mitre.org/matrices/ATLAS).

|Attack|Overview|
|---|---|
|Poisoning Attack|Attacker modifies the training data of an AI system to get a desired outcome at inference time. With influence over training data, an attacker can create backdoors in the model where an input with the specified trigger will result in a particular output.|
|Evasion Attack|Attacker elicits an incorrect response from a model by crafting adversarial inputs. Typically, these inputs are designed to be indistinguishable from normal data. These attacks can be targeted, where the attacker tries to produce a specific classification, or untargeted, where they attempt to produce any incorrect classification.|
|Functional Extraction|Attacker recovers a functionally equivalent model by iteratively querying the model. This allows an attacker to examine the offline copy of the model before further attacking the online model.|
|Inversion Attack|Attacker recovers sensitive information about the training data. This can include full reconstructions of the data, or attributes or properties of the data. This can be a successful attack on its own or can be used to perform other attacks such as Model Evasion.|
|Prompt Injection Attack|Attacker crafts malicious prompts as inputs to a large language model (LLM) that cause the LLM to act in unintended ways. These "prompt injections" are often designed to cause the model to ignore aspects of its original instructions and follow the adversary's instructions instead.|
|Traditional Cyber Attack|Attacker uses well-established Tactics, Techniques, and Procedures (TTPs) from the cyber domain to attain their goal. These attacks may target model artifacts, API keys, data servers, or other foundational aspects of AI compute infrastructure distinct from the model itself.|
![[Pasted image 20260505125954.png]]