# 🕵️ OSINT Master

> Back to [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]
> Related: [[../01-Recon/Recon-Master]] | [[../08-OSINT/Google-Dorks]]

---

## Sub-Pages

- [[Google-Dorks]] — Advanced Google search operators
- [[Shodan-Censys]] — Internet-wide scanner searches
- [[Social-Media-OSINT]] — LinkedIn, Twitter, username tools

---

## 🧠 OSINT Mindset

CTF OSINT challenges give you **minimal information** and ask you to find more. Think:
- What can I derive from this photo / name / email / username?
- What public databases index this information?
- What metadata is hidden in this file?

---

## ⚡ OSINT Quick Checklist

```
[ ] Google the full challenge title + "HTB" or "CTF"
[ ] Reverse image search (Google, TinEye, Yandex)
[ ] Check image EXIF data (exiftool)
[ ] Search username across platforms (Sherlock)
[ ] Check email (hunter.io, haveibeenpwned)
[ ] Check domain (whois, subdomains, certificates)
[ ] Check social media profiles
[ ] Look at Wayback Machine for old versions
```

---

## Google Dorking

```
# Site-specific search
site:target.com

# File type
filetype:pdf site:target.com
filetype:xlsx site:target.com
filetype:sql site:target.com

# In URL / title / body
inurl:admin
intitle:"index of"
intext:"password"

# Exposed credentials
site:pastebin.com "target.com"
site:github.com "target.com" password
site:trello.com "target.com"

# Camera / IoT
intitle:"webcam 7" inurl:8080
inurl:"/cgi-bin/guestimage.html"

# Database exposure
intitle:"phpMyAdmin" inurl:"/pma"
intitle:"Welcome to" "Apache Tomcat"

# Document metadata
filetype:pdf inurl:target.com
filetype:docx site:target.com
```

---

## Shodan

```
# Basic search
shodan search "target company"
shodan search hostname:target.com

# Find services
shodan search "Apache 2.4.49" vuln:CVE-2021-41773

# CLI
pip install shodan
shodan init YOUR_API_KEY
shodan host TARGET_IP
shodan search --fields ip_str,port,org "target"

# Filters
org:"Organisation Name"
net:192.168.1.0/24
port:8080
os:"Windows Server 2019"
product:nginx
country:GB
city:London

# CTF specific
shodan search "HTB" http.title:"HTB Challenge"
```

---

## Username OSINT

```bash
# Sherlock — find username across 300+ sites
pip install sherlock-project
sherlock username

# Maigret — more comprehensive
pip install maigret
maigret username

# WhatsMyName
# https://whatsmyname.app

# Social Searcher
# https://www.social-searcher.com
```

---

## Email OSINT

```
# Hunter.io — find emails by domain
https://hunter.io/search/target.com

# Have I Been Pwned
https://haveibeenpwned.com
pip install pwnedpasswords

# Phonebook.cz — email breach data
https://phonebook.cz

# DeHashed — breach database
https://dehashed.com

# Check mail server
nmap -sV -p 25 target.com
dig MX target.com
```

---

## Domain & Certificate OSINT

```bash
# WHOIS
whois target.com
whois TARGET_IP

# DNS records
dig target.com ANY
dig target.com A
dig target.com MX
dig target.com TXT     # Often reveals SPF, DMARC, verification codes
dig target.com NS

# Subdomain enumeration
# Certificate Transparency logs
curl "https://crt.sh/?q=%.target.com&output=json" | jq '.[].name_value' | sort -u

# subfinder
subfinder -d target.com

# amass
amass enum -d target.com

# Wayback Machine
# https://web.archive.org/web/*/target.com/*
waybackurls target.com | grep -i "flag\|secret\|password"

# BuiltWith / Wappalyzer — technology stack
https://builtwith.com/target.com
```

---

## Image OSINT

```bash
# Extract metadata
exiftool image.jpg
exiftool image.jpg | grep -i "GPS\|location\|author\|comment\|software"

# GPS coordinates from EXIF
exiftool image.jpg | grep -i GPS
# Convert DMS to decimal:
# Degrees + Minutes/60 + Seconds/3600

# Reverse image search
# Google Images: images.google.com → upload image
# TinEye: tineye.com
# Yandex: yandex.com/images (best for faces)

# Remove metadata
exiftool -all= image.jpg

# Check for hidden data (steg)
# → See [[../04-Forensics/Steganography-Cheatsheet]]
```

---

## Social Media OSINT

```bash
# Twitter/X
# Advanced search: https://twitter.com/search-advanced
# site:twitter.com "target person"

# LinkedIn
# site:linkedin.com "company name" "job title"

# GitHub
# Look for leaked credentials, internal tools, employee names
site:github.com "target.com"
site:github.com "company_name" filename:.env
site:github.com "company_name" filename:config.py

# GitLab / Bitbucket
site:gitlab.com "target"

# Pastebin
site:pastebin.com "target.com"
```

---

## Geolocation (Image/Location Challenges)

```
# Look for clues in image:
- Street signs (language → country)
- License plates (country/region format)
- Power outlets visible (different by country)
- Building style / architecture
- Vegetation type
- Sun position / shadows
- Text / logos / brands
- Road markings (side of road, line style)

# Tools:
GeoGuessr (practice)
https://www.google.com/maps      ← Street View matching
https://overpass-turbo.eu        ← OpenStreetMap queries
https://geospy.ai                ← AI geolocation

# GPS from photo EXIF
exiftool photo.jpg | grep GPS
# Then: https://www.gps-coordinates.net
```

---

## Breach Data & Paste Sites

```
# Check for leaked data
https://haveibeenpwned.com
https://dehashed.com
https://snusbase.com
https://leakcheck.io

# Pastes
https://pastebin.com
https://ghostbin.com
https://paste.ee

# Search GitHub for leaks
# https://github.com/search?q=targetcompany+password&type=code
```

---

## CTF OSINT Common Patterns

| Challenge type | Tools |
|---|---|
| "Find this person" | Sherlock, OSINT framework, social media |
| "Where was this photo taken?" | EXIF + Google Maps + visual clues |
| "Find info about this domain" | whois, crt.sh, dig, Shodan |
| "Find the flag in public data" | Google dorks, Wayback, GitHub search |
| "Username challenge" | Sherlock, WhatsMyName |
| "Find this person's email" | Hunter.io, LinkedIn |
| "What company runs this IP?" | Shodan, whois, BGP.he.net |

---

## 🔗 Continue to...

- [[Google-Dorks]] — Full Google dork reference
- [[../01-Recon/Recon-Master]] — Active technical recon
- [[../10-Methodology/CTF-Methodology]] — General workflow
