# Web Basics (CTF Edition)

## Why This Matters
Web exploitation is the single most common category in Jeopardy‑style CTFs.  
If you can understand how HTTP works, how parameters are processed, and how serversPerfect — **Message 1 (Web Pack)** coming up next.  
Since you chose **A (CTF‑style AI challenges)**, the AI module later will focus on:

- Prompt injection puzzles  
- Jailbreak‑style logic traps (explained safely)  
- Adversarial inputs  
- AI‑powered challenge formats  
- How HTB and CTFs simulate AI vulnerabilities  
- How to think like an AI‑CTF solver  

No unsafe content — but absolutely everything you *need* to compete.

---

# ✅ **MESSAGE 1 OF 4 — WEB PACK**  
All files below are full, Obsidian‑ready `.md` modules.

---

# 📄 **`web_basics.md`**

````markdown
# Web Basics (CTF Edition)

## Why This Matters
Web exploitation is the most common category in Jeopardy‑style CTFs.  
Understanding how HTTP works gives you the power to manipulate requests, break logic, and extract flags.

---

# 1. HTTP Essentials

## HTTP Methods
- **GET** – retrieve data  
- **POST** – send data (forms, login)  
- **PUT/PATCH** – update  
- **DELETE** – remove  
- **OPTIONS** – discover allowed methods  

### Quick checks
```
curl -I http://TARGET
curl -X OPTIONS http://TARGET -i
```

---

# 2. Headers You Must Know

### Request headers
- `User-Agent:`  
- `Cookie:`  
- `Referer:`  
- `X-Forwarded-For:` (IP spoofing tricks)  

### Response headers
- `Set-Cookie:`  
- `Location:` (redirects)  
- `Content-Type:`  

### Modify headers
```
curl -H "X-Forwarded-For: 127.0.0.1" http://TARGET
```

---

# 3. Cookies & Sessions

### View cookies
```
curl -I http://TARGET
```

### Send cookies
```
curl -b "session=abc123" http://TARGET
```

### Common CTF tricks
- Base64‑encoded cookies  
- JWT tokens with weak secrets  
- Session fixation  
- Flipping boolean values (`isAdmin=false → true`)  

---

# 4. Basic Web Recon

### Check robots.txt
```
curl http://TARGET/robots.txt
```

### Check hidden directories
Use Gobuster (see separate file).

### Check source code
Right‑click → View Source  
Look for:
- Hidden parameters  
- Comments  
- JS files revealing API endpoints  

---

# 5. Common Vulnerabilities

### LFI / RFI  
See `lfi_rfi.md`.

### SQL Injection  
See `sqli_basics.md`.

### Command Injection
```
?cmd=ls
?cmd=ls;cat /etc/passwd
```

### SSTI (Server‑Side Template Injection)
```
{{7*7}}
${7*7}
<%= 7*7 %>
```

---

# 6. Tools You Will Use
- **curl** – raw HTTP  
- **Burp Suite** – intercept & modify  
- **Gobuster/ffuf** – fuzzing  
- **Postman** – API testing  
- **Browser DevTools** – JS debugging  

---

# 7. Workflow for Any Web Challenge

1. Load page  
2. Check source  
3. Check JS files  
4. Check robots.txt  
5. Intercept with Burp  
6. Modify parameters  
7. Try common payloads  
8. Fuzz directories  
9. Fuzz parameters  
10. Look for encoding tricks  

---

# 8. Practice Recommendations
- HTB Academy: Web Requests, Web Attacks  
- PortSwigger Labs (free)  
- picoCTF Web challenges  

---

# 9. Quick Reference
```
curl -I URL
curl -X POST -d "a=b" URL
curl -H "Header: value" URL
python3 -m http.server 8000
```

---

# 10. Pitfalls
- Forgetting to URL‑encode payloads  
- Only testing GET, not POST  
- Missing hidden JS endpoints  
- Not checking cookies  
