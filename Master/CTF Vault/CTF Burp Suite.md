# Burp Suite (CTF Edition)

## Why Burp Matters
Burp is your main weapon for:
- Intercepting requests  
- Modifying parameters  
- Replaying attacks  
- Fuzzing inputs  
- Discovering hidden functionality  

---

# 1. Core Tools

## Proxy
Intercept traffic between browser ↔ server.

### Tips
- Turn Intercept OFF when browsing normally  
- Use FoxyProxy for quick switching  

---

## Repeater
Send modified requests repeatedly.

### Use cases
- SQLi payload testing  
- LFI path brute‑forcing  
- Cookie manipulation  
- Header spoofing  

---

## Intruder
Automated fuzzing.

### Common modes
- Sniper – one parameter  
- Cluster Bomb – multiple parameters  
- Pitchfork – parallel lists  

### Example: fuzz `id=`
```
1
2
3
../../../../etc/passwd
```

---

## Decoder
Encode/decode:
- Base64  
- URL encoding  
- Hex  
- HTML entities  

---

## Comparer
Diff responses to spot:
- Boolean SQLi  
- Authentication bypass  
- Parameter changes  

---

# 2. Useful Extensions (BApp Store)
- **ActiveScan++**  
- **JS Link Finder**  
- **Turbo Intruder**  
- **JWT Editor**  

---

# 3. Common Burp Workflows

## A. SQLi Testing
1. Intercept login request  
2. Send to Repeater  
3. Inject `' OR 1=1-- -`  
4. Observe response differences  

---

## B. LFI Testing
1. Identify file parameter  
2. Send to Repeater  
3. Test payloads:
```
../../../../etc/passwd
....//....//etc/passwd
```

---

## C. Cookie Manipulation
1. Capture request  
2. Modify cookie values  
3. Replay  
4. Look for privilege escalation  

---

# 4. Hotkeys
- **Ctrl+R** → Send to Repeater  
- **Ctrl+I** → Send to Intruder  
- **Ctrl+Shift+U** → URL‑encode  

---

# 5. Pitfalls
- Forgetting to disable intercept  
- Not checking hidden POST parameters  
- Missing JSON body fields  
- Ignoring JS‑generated requests  

---

# 6. Practice
- PortSwigger Academy  
- HTB Web challenges  
