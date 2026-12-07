# 📡 Network Analysis Master

> Back to [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]
> Related: [[../04-Forensics/Forensics-Master]] | [[../01-Recon/Recon-Master]]

---

## 🧠 Network Mindset

CTF network challenges involve:
- **PCAP analysis** — read traffic, find flags or credentials
- **Protocol analysis** — decode custom or unusual protocols
- **Network recon** — scanning and enumeration
- **Tunnelling** — data hidden in DNS, ICMP, HTTP headers

---

## Wireshark

### Essential Filters

```
# Protocol filters
http
https / ssl / tls
dns
ftp
smtp
tcp
udp
icmp

# IP filters
ip.addr == 192.168.1.100
ip.src == 10.0.0.1
ip.dst == 10.0.0.2

# Port filters
tcp.port == 80
tcp.dstport == 443
udp.port == 53

# Content filters
http contains "password"
tcp contains "flag"
frame contains "HTB{"

# HTTP specific
http.request.method == "POST"
http.response.code == 200
http.host == "example.com"
http.request.uri contains "login"

# Combine filters
http.request.method == "POST" && http.host == "target.htb"
ip.addr == 192.168.1.1 || ip.addr == 192.168.1.2

# Show only one stream
tcp.stream eq 0
tcp.stream eq 5
```

### Key Wireshark Menus

```
# Follow a stream (see full conversation)
Right-click packet → Follow → TCP Stream
Right-click packet → Follow → HTTP Stream

# Export files
File → Export Objects → HTTP   (download HTTP objects)
File → Export Objects → FTP-DATA

# Statistics
Statistics → Protocol Hierarchy    (see what protocols are in PCAP)
Statistics → Conversations         (top talkers)
Statistics → IO Graph              (traffic over time)
Statistics → HTTP → Requests       (HTTP requests summary)

# Endpoints
Statistics → Endpoints             (unique IPs)

# Find packet
Ctrl+F → String search → "password"
```

---

## tshark (CLI Wireshark)

```bash
# Basic read
tshark -r capture.pcap

# Protocol hierarchy
tshark -r capture.pcap -z io,phs -q

# HTTP requests
tshark -r capture.pcap -Y "http.request" -T fields \
  -e ip.src -e http.request.method -e http.request.full_uri

# POST data
tshark -r capture.pcap -Y "http.request.method == POST" \
  -T fields -e http.request.full_uri -e http.file_data

# Extract credentials
tshark -r capture.pcap -Y "http" -T fields \
  -e http.authorization -e http.file_data | grep -i "pass\|user\|auth"

# DNS queries
tshark -r capture.pcap -Y "dns.flags.response == 0" \
  -T fields -e ip.src -e dns.qry.name

# FTP creds
tshark -r capture.pcap -Y "ftp.request.command == USER \
  or ftp.request.command == PASS" -T fields \
  -e ip.src -e ftp.request.command -e ftp.request.arg

# Extract all strings from stream 0
tshark -r capture.pcap -q -z follow,tcp,ascii,0

# Count packets by protocol
tshark -r capture.pcap -z conv,ip -q

# Export HTTP objects
tshark -r capture.pcap --export-objects http,./exported_http/

# Search entire PCAP for string
tshark -r capture.pcap -T fields -e data.text | grep "HTB"
# or
strings capture.pcap | grep "HTB{"
```

---

## tcpdump

```bash
# Capture traffic
tcpdump -i eth0 -w capture.pcap
tcpdump -i eth0 -w capture.pcap port 80
tcpdump -i eth0 -w capture.pcap host 10.10.10.100

# Read capture
tcpdump -r capture.pcap
tcpdump -r capture.pcap -n    # No name resolution
tcpdump -r capture.pcap -A    # Print ASCII payload
tcpdump -r capture.pcap -X    # Print hex + ASCII payload
tcpdump -r capture.pcap -v    # Verbose

# Filters
tcpdump -r capture.pcap 'tcp port 80'
tcpdump -r capture.pcap 'host 10.10.10.100 and port 443'
tcpdump -r capture.pcap 'tcp[13] & 2 != 0'  # SYN packets

# Extract payload data
tcpdump -r capture.pcap -A -s 0 | grep -A 20 "POST"
```

---

## NetworkMiner (Passive Analysis)

```
Download: https://www.netresec.com/NetworkMiner.exe

# Open PCAP → automatic parsing:
- Hosts tab: all discovered IPs with OS info
- Files tab: all transferred files (auto-extracted!)
- Credentials tab: usernames/passwords found
- Sessions tab: all TCP/UDP sessions
- DNS tab: DNS queries
- Parameters tab: HTTP form data
```

---

## DNS Analysis

```bash
# Check DNS in PCAP
tshark -r capture.pcap -Y "dns" -T fields -e dns.qry.name -e dns.a

# DNS exfiltration (data encoded in subdomains)
# Look for unusually long subdomains
tshark -r capture.pcap -Y "dns" -T fields -e dns.qry.name | \
  awk '{print length, $0}' | sort -rn | head -20

# Reconstruct DNS-tunnelled data
# Look for base32/hex encoded subdomains
tshark -r capture.pcap -Y "dns.qry.type == 1" -T fields -e dns.qry.name | \
  grep -oP '^[a-z0-9]+(?=\.)' | tr -d '\n' | base32 -d

# DNS zone transfer
dig axfr @TARGET_DNS_SERVER domain.htb
nmap --script=dns-zone-transfer TARGET
```

---

## ICMP Tunnelling

```bash
# ICMP can carry data in the payload
tshark -r capture.pcap -Y "icmp" -T fields -e data.data

# Decode ICMP payload
tshark -r capture.pcap -Y "icmp.type == 8" \
  -T fields -e data.data | xxd -r -p

# ptunnel, icmptunnel use ICMP for tunnelling
# Look for unusual ICMP data lengths
```

---

## Custom Protocol Analysis

```bash
# Find unknown protocols
tshark -r capture.pcap -z io,phs -q  # Protocol hierarchy

# Read raw TCP stream
tshark -r capture.pcap -q -z follow,tcp,ascii,STREAM_NUMBER

# Dump all raw TCP data from stream
tshark -r capture.pcap -q -z follow,tcp,raw,0 | head -50

# Convert hex dump to bytes
echo "48656c6c6f" | xxd -r -p

# Look at pcap with python
from scapy.all import rdpcap
packets = rdpcap('capture.pcap')
for pkt in packets:
    if pkt.haslayer('Raw'):
        print(pkt['Raw'].load)
```

---

## Scapy (Python Packet Analysis)

```python
from scapy.all import *

# Read PCAP
packets = rdpcap('capture.pcap')

# Filter HTTP
http_pkts = [p for p in packets if p.haslayer('HTTPRequest')]

# Extract payloads
for pkt in packets:
    if pkt.haslayer('TCP') and pkt.haslayer('Raw'):
        payload = pkt['Raw'].load
        if b'HTB{' in payload:
            print(f"FLAG FOUND: {payload}")

# Extract all raw data
for pkt in packets:
    if pkt.haslayer('Raw'):
        print(bytes(pkt['Raw'].load))

# Reconstruct streams
# Use follow_tcp_stream function or group by (src_ip, dst_ip, sport, dport)
streams = {}
for pkt in packets:
    if pkt.haslayer('TCP') and pkt.haslayer('Raw'):
        key = (pkt['IP'].src, pkt['IP'].dst, pkt['TCP'].sport, pkt['TCP'].dport)
        streams.setdefault(key, b'')
        streams[key] += pkt['Raw'].load

for stream_key, data in streams.items():
    if b'flag' in data.lower():
        print(f"Stream {stream_key}: {data}")
```

---

## SSL/TLS Traffic

```bash
# Decrypt TLS with key log file (if available)
# Wireshark → Edit → Preferences → Protocols → TLS → (Pre)-Master-Secret log file

# Decrypt with private key (RSA, no PFS)
# Wireshark → Edit → Preferences → Protocols → TLS → RSA keys list

# If you have the server private key:
ssldump -r capture.pcap -k server.key -d | grep -i flag

# Check if HTTPS traffic can be downgraded
# Look for: SSL stripping, RC4, weak cipher suites
```

---

## File Extraction from PCAPs

```bash
# tcpflow — reconstruct TCP streams to files
tcpflow -r capture.pcap -o ./flows/

# foremost — file carving from pcap
foremost -i capture.pcap -o ./carved/

# Wireshark method
# File → Export Objects → HTTP → Save All
# File → Export Objects → FTP-DATA → Save All
# File → Export Objects → SMB → Save All

# binwalk on extracted streams
for f in flows/*; do binwalk -e "$f"; done
```

---

## Common CTF Network Patterns

| Pattern | What to do |
|---|---|
| HTTP traffic | Follow stream, check POST bodies |
| FTP traffic | Follow → creds + files transferred |
| DNS with long names | DNS exfiltration → decode subdomains |
| ICMP with data | ICMP tunnelling → extract payload |
| Lots of ports | Port scan in PCAP → note open ports |
| Encrypted TLS | Need key file → check challenge files |
| Custom protocol | Group by stream, read pattern manually |
| Image in PCAP | Export objects, check steg |

---

## 🔗 Continue to...

- [[../04-Forensics/Forensics-Master]] — PCAP as forensics challenge
- [[../01-Recon/Recon-Master]] — Active scanning
- [[../10-Methodology/CTF-Methodology]] — Workflow
