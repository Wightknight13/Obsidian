# 🏴 CTF Master Index — HTB Jeopardy 
> **Event Categories (Confirmed):** AI & ML · Binary Exploitation · Blockchain · Cryptography · Enumeration & Recon · Forensics · Privilege Escalation · Reverse Engineering · Web Exploitation

---

## 🗺️ Vault by Confirmed Category

| #   | Category                        | Master File                                    | Key Tools                                        |
| --- | ------------------------------- | ---------------------------------------------- | ------------------------------------------------ |
| 1   | 🤖 Hacking AI & ML              | [[../11-AI-ML/AI-ML-Hacking-Master]]           | Prompt injection, pickle exploit, adversarial ML |
| 2   | 💥 Hacking Binary Exploitation  | [[../05-Pwn/Pwn-Master]]                       | pwntools, gdb, ROPgadget                         |
| 3   | ⛓️ Hacking Blockchain           | [[../12-Blockchain/Blockchain-Hacking-Master]] | cast, web3.py, Foundry, Solidity vulns           |
| 4   | 🔐 Hacking Cryptography         | [[../03-Crypto/Crypto-Master]]                 | RsaCtfTool, hashcat, john, CyberChef             |
| 5   | 🔎 Hacking Enumeration & Recon  | [[../01-Recon/Recon-Master]]                   | nmap, gobuster, ffuf, whatweb                    |
| 6   | 🔬 Hacking Forensics            | [[../04-Forensics/Forensics-Master]]           | binwalk, zsteg, volatility3, Wireshark           |
| 7   | 🔺 Hacking Privilege Escalation | [[../13-PrivEsc/PrivEsc-Master]]               | LinPEAS, GTFOBins, sudo, SUID, cron              |
| 8   | ⚙️ Hacking Reverse Engineering  | [[../06-Reverse/Reverse-Master]]               | Ghidra, gdb, radare2, z3, angr                   |
| 9   | 🌐 Hacking Web Exploitation     | [[../02-Web/Web-Master]]                       | Burp Suite, sqlmap, ffuf, jwt_tool               |

---

## ⚡ [[First 5 Minutes of Any CTF Challenge]]

```bash
# On any file
file *; strings * | grep -iE "HTB\{|flag\{|password|correct"; exiftool *; binwalk *

# On any URL
curl -sIL URL; curl -s URL/robots.txt; gobuster dir -u URL -w common.txt &

# On any nc/binary service
checksec ./binary; strings ./binary | grep -i flag; nc TARGET PORT
```
✅ `file *` Identifies the true file type, regardless of extension. Useful because CTFs often disguise files
✅ `strings * | grep -iE "HTB\{|flag\{|password|correct"` Searches all printable strings inside files and filters for likely flag indicators. You’re looking for:
- HTB{...}
- flag{...}
- passwords
- hints like “correct”, “success”, “key”, etc.
✅ `exiftool *`  Extracts metadata from files (images, docs, audio, etc.). Useful for:
- Hidden comments
- Author names
- GPS coordinates
- Timestamps
✅ `binwalk *`  Scans files for embedded data, compressed archives, or hidden files. Finds:

- ZIPs inside PNGs,  Hidden firmware,  Base64 blobs,  Concatenated files
- Stego containers, ZIP archive found at offset 0x1234

URL
✅ `curl -sIL URL` Fetches HTTP headers only. You learn:

- Server type (Apache, nginx, Werkzeug, etc.), - Redirects, - Cookies, - Security headers
✅ `curl -s URL/robots.txt` Checks for disallowed paths. CTFs often hide:  /admin
 /backup,  /secret,  /flag.txt, Robots.txt is a goldmine.




---

## 🎯 Category Quick-Pick (By What You See)

```
Web URL given               → [[../02-Web/Web-Master]]
Binary / ELF file           → [[../06-Reverse/Reverse-Master]] → [[../05-Pwn/Pwn-Master]]
.sol file / Ethereum node   → [[../12-Blockchain/Blockchain-Hacking-Master]]
LLM / chatbot / AI endpoint → [[../11-AI-ML/AI-ML-Hacking-Master]]
Image / PCAP / memory dump  → [[../04-Forensics/Forensics-Master]]
Ciphertext / RSA params     → [[../03-Crypto/Crypto-Master]]
Low-priv shell              → [[../13-PrivEsc/PrivEsc-Master]]
IP / host / domain given    → [[../01-Recon/Recon-Master]]
Person / company to find    → [[../08-OSINT/OSINT-Master]]
Encoded string / weird lang → [[../09-Misc/Misc-Master]]
```

---

## 🧰 Master Tool List

| Tool | Category | Install |
|---|---|---|
| **nmap** | Recon | `sudo apt install nmap` |
| **gobuster** | Recon | `sudo apt install gobuster` |
| **ffuf** | Recon/Web | `go install github.com/ffuf/ffuf/v2@latest` |
| **Burp Suite** | Web | portswigger.net |
| **sqlmap** | Web | `pip install sqlmap` |
| **jwt_tool** | Web/Crypto | `pip install jwt_tool` |
| **hashcat** | Crypto | `sudo apt install hashcat` |
| **john** | Crypto | `sudo apt install john` |
| **RsaCtfTool** | Crypto | `pip install RsaCtfTool` |
| **CyberChef** | Crypto/Misc | https://gchq.github.io/CyberChef |
| **binwalk** | Forensics | `pip install binwalk` |
| **zsteg** | Forensics | `gem install zsteg` |
| **steghide** | Forensics | `sudo apt install steghide` |
| **stegseek** | Forensics | `apt install stegseek` |
| **exiftool** | Forensics | `sudo apt install libimage-exiftool-perl` |
| **volatility3** | Forensics | `pip install volatility3` |
| **Wireshark/tshark** | Forensics/Net | `sudo apt install wireshark` |
| **pwntools** | Pwn | `pip install pwntools` |
| **Ghidra** | Reverse | ghidra-sre.org |
| **radare2** | Reverse | `sudo apt install radare2` |
| **z3-solver** | Reverse | `pip install z3-solver` |
| **angr** | Reverse | `pip install angr` |
| **LinPEAS** | PrivEsc | github.com/carlospolop/PEASS-ng |
| **GTFOBins** | PrivEsc | https://gtfobins.github.io |
| **cast (Foundry)** | Blockchain | `curl -L foundry.paradigm.xyz \| bash` |
| **web3.py** | Blockchain | `pip install web3` |
| **Sherlock** | OSINT | `pip install sherlock-project` |
| **dcode.fr** | Crypto/Misc | https://www.dcode.fr |

---

## 🏆 HTB Flag Format

```
HTB{s0m3_fl4g_v4lu3_h3r3}
```

---

## 📋 Full Methodology & Competition Workflow

→ [[../10-Methodology/CTF-Methodology]]

---

## 🔗 Supplementary Reference Files

| File | Purpose |
|---|---|
| [[../02-Web/SQLi-Cheatsheet]] | SQL injection manual + sqlmap |
| [[../02-Web/JWT-Cheatsheet]] | JWT decode, crack, forge |
| [[../03-Crypto/RSA-Attacks]] | RSA factoring, wiener, broadcast |
| [[../08-OSINT/Google-Dorks]] | Google dork reference |
| [[../07-Network/Network-Master]] | Wireshark, tshark, tcpdump |
| [[../08-OSINT/OSINT-Master]] | OSINT tools overview |
| [[../09-Misc/Misc-Master]] | Encoding, esoteric languages, QR |

---
*Built for HTB Microsoft Jeopardy CTF — tailored to confirmed category list*
