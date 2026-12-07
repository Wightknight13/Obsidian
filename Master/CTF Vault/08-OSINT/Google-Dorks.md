# 🔍 Google Dorks Reference

> Back to [[OSINT-Master]] | [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]

---

## Core Operators

| Operator | Example | Purpose |
|---|---|---|
| `site:` | `site:target.com` | Restrict to site |
| `filetype:` | `filetype:pdf` | File extension |
| `inurl:` | `inurl:admin` | Term in URL |
| `intitle:` | `intitle:"login"` | Term in page title |
| `intext:` | `intext:"password"` | Term in page body |
| `cache:` | `cache:target.com` | Google's cached version |
| `link:` | `link:target.com` | Sites linking to target |
| `"..."` | `"exact phrase"` | Exact phrase match |
| `-` | `-inurl:login` | Exclude term |
| `OR` | `admin OR administrator` | Either term |
| `*` | `admin * password` | Wildcard |

---

## Exposed Sensitive Files

```
# Passwords / credentials
filetype:txt "password" site:target.com
filetype:env "DB_PASSWORD"
filetype:sql "INSERT INTO" "password"
filetype:log "password"
ext:cfg "password"
ext:ini "password"

# Config files
filetype:xml "connectionString"
filetype:properties "password"
filetype:conf "password" OR "passwd"
filetype:yml "password" OR "secret"

# Keys / certificates
filetype:pem
filetype:key "PRIVATE KEY"
ext:ovpn site:target.com

# Database files
filetype:sql site:target.com
filetype:db site:target.com
filetype:sqlite site:target.com
filetype:mdb site:target.com

# Backup files
filetype:bak site:target.com
ext:backup site:target.com
intitle:"index of" ".bak"
```

---

## Exposed Admin Panels

```
intitle:"admin panel" site:target.com
inurl:"/admin/login" site:target.com
inurl:"/wp-admin" site:target.com
inurl:"/administrator" site:target.com
intitle:"phpMyAdmin" inurl:"/pma"
intitle:"cPanel" site:target.com
intitle:"Webmin" inurl:10000
intitle:"Dashboard" inurl:":8080"
```

---

## Directory Listings

```
intitle:"index of" site:target.com
intitle:"index of" "parent directory"
intitle:"index of" ".git"
intitle:"index of" "backup"
intitle:"index of" "config"
intitle:"directory listing" site:target.com
```

---

## Version / Technology Exposure

```
"Powered by WordPress" site:target.com
"Powered by Joomla" site:target.com
"Drupal" site:target.com
"Ruby on Rails" site:target.com
"PHP/5" site:target.com
site:target.com "X-Powered-By: PHP"
```

---

## Code Repository Leaks

```
# GitHub
site:github.com "target.com" "password"
site:github.com "target.com" "api_key"
site:github.com "target.com" "secret"
site:github.com "target.com" filename:.env
site:github.com "target.com" filename:config.py
site:github.com inurl:target "password" OR "secret"

# GitLab / Bitbucket
site:gitlab.com "target.com"
site:bitbucket.org "target.com"
```

---

## Paste Sites

```
site:pastebin.com "target.com"
site:pastebin.com "target@email.com"
site:ghostbin.com "target"
site:paste.ee "target"
```

---

## Login Pages (Target Recon)

```
site:target.com inurl:login
site:target.com intitle:login
site:target.com inurl:signin
site:target.com inurl:auth
```

---

## Camera / IoT

```
inurl:"/view/index.shtml"         # Axis cameras
intitle:"webcamXP 5" inurl:8080
inurl:"/control/userimage.html"   # Canon cameras
intitle:"IP Camera" inurl:"/admin"
```

---

## CTF-Specific Dorks

```
# Find challenges discussed online
"CTF" "HTB" "[challenge name]" writeup
"HackTheBox" "[challenge name]" solution
site:reddit.com "hackthebox" "[challenge name]"

# Find exposed flags (for testing)
"HTB{" site:pastebin.com
"flag{" filetype:txt
```

---

## Automating Dorks

```bash
# googler CLI
pip install googler
googler --count 10 "site:target.com filetype:pdf"

# theHarvester
theHarvester -d target.com -b google -l 100

# dorkScanner / pagodo
git clone https://github.com/opsdisk/pagodo
python3 pagodo.py -d target.com -g dorks.txt
```

---

## 🔗 Back to...

- [[OSINT-Master]] — OSINT overview
- [[../01-Recon/Recon-Master]] — Active recon
