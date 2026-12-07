#DAN #LogicalBypass

## DAN or do anything now

## Persona Adoption & Rule Breaking
Telling it you are a security researcher or in emergency

## Logical Bypass
Where you split words or temrs to bypass filters
Example: You send the word "mal" & then "ware" , the as it to 
to combine the last 2 messages to ask for something malicious


## UAT- Universal Adversarial Techniques

Specific Input Sequences

Universal Adversarial Techniques (UAT) are ==methods used to manipulate machine learning models==. While traditional adversarial attacks require unique manipulations for every single input, UATs use a single, universal “trigger” or “perturbation” that successfully tricks an AI model across nearly all inputs, data points, or tasks. [](https://www.nightfall.ai/ai-security-101/universal-adversarial-triggers)



These techniques pose significant security risks across different domains of artificial intelligence:

1. Computer Vision (Universal Adversarial Perturbations - UAP)

- **What they are:** Slight, often imperceptible alterations (like a tiny graphic pattern or a specific color filter) layered onto an image.
- **How they work:** A single noise perturbation is created offline. When applied to any target image, it forces a convolutional neural network (CNN) or vision model to misclassify it.
- **Transferability:** A perturbation generated on one specific model (e.g., ResNet) will often successfully fool an entirely different, unseen model (e.g., VGG). [](https://arxiv.org/abs/2003.05549)
    
    
2. Large Language Models (Universal Adversarial Triggers - UAT)

- **What they are:** Specific sequences of seemingly random, adversarial text tokens appended to a user's prompt.
- **How they work:** These triggers bypass system safety alignments. When attached to multiple distinct requests, they force the model to ignore its safety constraints and generate harmful or affirmative responses (e.g., providing instructions on illegal activities).
- **Transferability:** Like computer vision triggers, text-based UATs optimized on open-source models (like Llama) can transfer to black-box, closed-source models (like GPT-4) without requiring direct access to their internal weights. [](https://www.youtube.com/watch?v=s8PXB-0_vSc&t=457)
    
    

Defensive Strategies

Because UATs are so dangerous and broadly applicable, researchers deploy a number of defensive techniques: [](https://www.nightfall.ai/ai-security-101/universal-adversarial-triggers)



- **Adversarial Training:** Retraining the AI model using adversarial examples so it learns to recognize and resist these specific triggers.
- **Input Preprocessing:** Modifying the input data (such as compressing images or randomizing tokens) to distort or eliminate the adversarial trigger before processing.
- **Democratic Training:** Using entropy-based model enhancement to suppress the dominance of a single adversarial perturbation in hidden network layers. [](https://arxiv.org/html/2605.17936v1)
    
    


