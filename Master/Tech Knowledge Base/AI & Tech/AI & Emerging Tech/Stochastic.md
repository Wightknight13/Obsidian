	**Stochastic vs. Deterministic**  

- **Deterministic Systems:** In traditional software, if you provide Input A, you will _always_ get Output B. It is predictable and follows fixed logic gates.  
    
- **Stochastic Systems:** LLMs are "probabilistic." They don't look up an answer in a database; they predict the next word (token) based on a statistical distribution. Even with the same prompt, the model might roll the metaphorical dice and choose the second or third most likely word instead of the first.  
    

**The Role of "Temperature"**  
The Temperature parameter is the "chaos dial" for an AI. It adjusts the probability distribution of the next token.  

- **Low Temperature (**‭‬ **to** ‭‬**): The** model becomes more **deterministic**. It almost always picks the most likely word. This is best for factual tasks, coding, or data extraction where consistency is key.  
    
- **High Temperature (**‭‬ **to** ‭‬‭‬**): The** model becomes more **stochasti**c. It takes "risks" by choosing less likely words. This increases creativity, poetic flair, and variety, but also increases the risk of "hallucinations" (making things up).  
    

**Visualizing the Choice**  
Imagine the AI is completing the sentence: _"The cat sat on the..."_  

- **Mat** (80% probability)  
    
- **Rug** (15% probability)  
    
- **Pizza** (5% probability)  
    

At Temperature 0, it will say "Mat" 100% of the time. At Temperature 1.0, it might occasionally say "Rug" or even "Pizza," leading to more "interesting" results.  
**Why be Stochastic at all?**  
If we want AI to be accurate, why not make it 100% deterministic?  

1. **Human-like Variety:** If an AI always gave the exact same response, it would feel robotic and repetitive.  
    
2. **Creative Problem Solving:** Sometimes the "most likely" answer isn't the best one. Randomness allows the model to explore different linguistic paths that might lead to a more elegant solution.  
    
3. **Avoiding Loops:** Deterministic models can sometimes get stuck in "infinite loops," repeating the same sentence over and over. A little bit of randomness breaks that cycle.  
    

**Glossary Summary: Stochasticity**  
**Stochasticity:** The quality of being randomly determined. In LLMs, this refers to the model's reliance on probability distributions to generate text. This means outputs are not fixed and can vary between sessions even when the prompt remains identical, governed largely by the **Temperature** setting.  i.e. why your AI might give you a slightly different version of a joke or a poem every time you ask for one.