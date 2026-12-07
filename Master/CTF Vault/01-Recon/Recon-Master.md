# 🔎 Recon & Enumeration Master

> Back to [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]
> Related: [[../02-Web/Web-Master]] | [[../07-Network/Network-Master]] | [[../08-OSINT/OSINT-Master]]

---

## Sub-Pages

- [[Nmap-Cheatsheet]] — Port scanning, service detection, NSE scripts
- [[Gobuster-FFuf-Cheatsheet]] — Directory and parameter fuzzing
- [[WhatWeb-Nikto-Cheatsheet]] — Web fingerprinting

---

## 🧠 Recon Philosophy

Recon is always **first**. Even in CTF web challenges you need to know:
1. What ports are open?
2. What services/versions are running?
3. What directories/endpoints exist?
4. What technology stack is in use?

Never skip recon. A missed endpoint = a missed flag.

---

## ⚡ Rapid Recon Workflow (CTF Speed Mode)

```bash
# Step 1 — Quick top ports (fast)
nmap -sC -sV --top-ports 1000 -T4 TARGET_IP -oN quick_scan.txt

# Step 2 — Full port scan (background)
nmap -p- -T4 TARGET_IP -oN full_scan.txt &

# Step 3 — Web recon (if HTTP found)
gobuster dir -u http://TARGET_IP -w /usr/share/wordlists/dirb/common.txt -x php,html,txt
ffuf -u http://TARGET_IP/FUZZ -w /usr/share/wordlists/dirb/common.txt

# Step 4 — Fingerprint
whatweb http://TARGET_IP
```

---

## nmap

### Core Syntax

```bash
nmap [SCAN TYPE] [OPTIONS] [TARGET]
```

### Essential Flags

| Flag | Meaning |
|---|---|
| `-sC` | Default scripts (safe) |
| `-sV` | Version detection |
| `-sU` | UDP scan |
| `-sS` | SYN/stealth scan (root) |
| `-p-` | All 65535 ports |
| `-p 80,443,8080` | Specific ports |
| `--top-ports 1000` | Most common 1000 |
| `-T4` | Aggressive timing |
| `-oN file.txt` | Output to file |
| `-oA scan` | All formats |
| `-A` | OS detect + version + scripts + traceroute |
| `-Pn` | Skip ping (treat host as up) |

### Real CTF Examples

```bash
# Basic service scan
nmap -sC -sV -T4 10.10.10.100

# Scan all ports then deep-dive on findings
nmap -p- --min-rate=5000 10.10.10.100 -oN allports.txt
nmap -sC -sV -p 22,80,8080,3306 10.10.10.100

# UDP — often forgotten, catches SNMP, DNS, etc.
nmap -sU --top-ports 20 10.10.10.100

# Aggressive scan
nmap -A -T4 10.10.10.100

# Firewall evasion (fragmented packets)
nmap -f -T4 10.10.10.100

# Use NSE script
nmap --script=http-enum 10.10.10.100
nmap --script=vuln 10.10.10.100
nmap --script=smb-vuln* 10.10.10.100

# Scan with output to all formats
nmap -sC -sV -p- -oA full_scan 10.10.10.100
```

### NSE Script Categories

```bash
# List scripts
ls /usr/share/nmap/scripts/ | grep http
ls /usr/share/nmap/scripts/ | grep smb

# Common CTF scripts
nmap --script=http-robots.txt TARGET        # Check robots.txt
nmap --script=http-title TARGET             # Get page titles
nmap --script=banner TARGET                 # Grab service banners
nmap --script=ftp-anon TARGET              # Anonymous FTP login
nmap --script=smb-enum-shares TARGET       # SMB share enum
nmap --script=mysql-empty-password TARGET  # MySQL no-password
nmap --script=ssl-heartbleed TARGET        # Heartbleed check
```

### Reading nmap Output

```
PORT     STATE  SERVICE  VERSION
22/tcp   open   ssh      OpenSSH 7.9p1
80/tcp   open   http     Apache httpd 2.4.38
3306/tcp open   mysql    MySQL 5.7.29
```

Look for:
- Old versions → search `service version CVE`
- Unusual ports → research what runs there
- Default creds → admin/admin, root/root, etc.

---

## gobuster

```bash
# Directory brute force
gobuster dir -u http://TARGET -w WORDLIST

# With file extensions
gobuster dir -u http://TARGET -w WORDLIST -x php,html,txt,bak,old,zip

# With auth
gobuster dir -u http://TARGET -w WORDLIST -U admin -P password

# Subdomain enumeration
gobuster dns -d target.htb -w /usr/share/wordlists/subdomains.txt

# VHOST fuzzing
gobuster vhost -u http://target.htb -w subdomains.txt

# Real examples
gobuster dir -u http://10.10.10.100 -w /usr/share/wordlists/dirb/big.txt -x php,txt,html -t 50
gobuster dir -u http://10.10.10.100/api -w /usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt
```

### Wordlists (Best for CTF)

```bash
/usr/share/wordlists/dirb/common.txt          # Fast, small
/usr/share/wordlists/dirb/big.txt             # Medium
/usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt  # Best general
/usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt  # SecLists
/usr/share/seclists/Discovery/DNS/subdomains-top1million-20000.txt
```

---

## ffuf (Faster, More Flexible)

```bash
# Directory fuzzing
ffuf -u http://TARGET/FUZZ -w wordlist.txt

# File extension fuzzing
ffuf -u http://TARGET/FUZZ -w wordlist.txt -e .php,.txt,.html,.bak

# Parameter fuzzing (GET)
ffuf -u "http://TARGET/page.php?FUZZ=value" -w wordlist.txt

# Parameter fuzzing (POST)
ffuf -u http://TARGET/login -X POST -d "username=FUZZ&password=test" -w wordlist.txt -H "Content-Type: application/x-www-form-urlencoded"

# Filter by size (remove false positives)
ffuf -u http://TARGET/FUZZ -w wordlist.txt -fs 1234

# Filter by response code
ffuf -u http://TARGET/FUZZ -w wordlist.txt -fc 404,403

# Subdomain fuzzing
ffuf -u http://FUZZ.target.htb -w subdomains.txt -H "Host: FUZZ.target.htb"

# JSON POST body fuzzing
ffuf -u http://TARGET/api -X POST -d '{"username":"FUZZ","password":"test"}' -H "Content-Type: application/json" -w wordlist.txt
```

### Real CTF ffuf Examples

```bash
# Find hidden API endpoints
ffuf -u http://10.10.10.100/api/FUZZ -w /usr/share/seclists/Discovery/Web-Content/api/api-endpoints.txt

# Fuzz numeric IDs (IDOR hunting)
ffuf -u http://10.10.10.100/user?id=FUZZ -w <(seq 1 1000) -fc 404

# VHost discovery
ffuf -u http://10.10.10.100 -H "Host: FUZZ.htb" -w subdomains.txt -fs 0
```

---

## whatweb & nikto

```bash
# whatweb — identify CMS, frameworks, versions
whatweb http://TARGET
whatweb -v http://TARGET          # Verbose
whatweb -a 3 http://TARGET        # Aggressive (more requests)

# nikto — vulnerability scanner
nikto -h http://TARGET
nikto -h http://TARGET -p 8080    # Different port
nikto -h http://TARGET -ssl        # HTTPS
nikto -h http://TARGET -output nikto.txt

# curl — manual header inspection
curl -I http://TARGET             # Headers only
curl -v http://TARGET             # Full verbose
curl -b "cookie=value" http://TARGET  # Send cookie
curl -L http://TARGET             # Follow redirects
```

---

## Common Ports to Know

| Port | Service | CTF Relevance |
|---|---|---|
| 21 | FTP | Anonymous login, files |
| 22 | SSH | Creds from elsewhere, key files |
| 23 | Telnet | Clear-text creds |
| 25 | SMTP | User enum |
| 53 | DNS | Zone transfer, subdomain enum |
| 80/443 | HTTP/S | Web challenges |
| 139/445 | SMB | Share enum, EternalBlue |
| 1433 | MSSQL | SQL injection, xp_cmdshell |
| 3306 | MySQL | SQL injection, creds |
| 3389 | RDP | Brute force |
| 5432 | PostgreSQL | SQL injection |
| 6379 | Redis | Unauthenticated access |
| 8080/8443 | Alt HTTP | Admin panels |
| 27017 | MongoDB | NoSQL injection |

---

## 🔗 Continue to...

- [[../02-Web/Web-Master]] — Exploit what you found
- [[Nmap-Cheatsheet]] — Nmap deep dive
- [[Gobuster-FFuf-Cheatsheet]] — Fuzzing deep dive
- [[../10-Methodology/CTF-Methodology]] — Full CTF workflow
