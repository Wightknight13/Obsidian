# 🔬 Forensics Master

> Back to [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]
> Related: [[../03-Crypto/Crypto-Master]] | [[../06-Reverse/Reverse-Master]] | [[../07-Network/Network-Master]]

---

## Sub-Pages

- [[Steganography-Cheatsheet]] — Image/audio steg tools
- [[PCAP-Analysis]] — Wireshark, tcpdump, network forensics
- [[Memory-Forensics]] — Volatility3 cheatsheet
- [[Disk-Forensics]] — Autopsy, file carving, deleted files

---

## 🧠 Forensics Mindset

1. **Never modify the original** — work on copies
2. **Run `file` and `strings` first on everything**
3. **Check metadata** — exiftool reveals hidden info
4. **Check file headers** — the extension lies; the magic bytes don't
5. **Steg is most common** — always check images and audio

---

## ⚡ Universal First Commands

```bash
# On any unknown file
file mystery_file
strings mystery_file | less
strings mystery_file | grep -i flag
strings mystery_file | grep -i HTB
xxd mystery_file | head -30
hexdump -C mystery_file | head -30
exiftool mystery_file
binwalk mystery_file
binwalk -e mystery_file   # Extract embedded files
```

---

## File Magic Bytes (Signatures)

| Extension | Magic Bytes (hex) | ASCII |
|---|---|---|
| PNG | `89 50 4E 47` | `.PNG` |
| JPG | `FF D8 FF` | `...` |
| GIF | `47 49 46 38` | `GIF8` |
| PDF | `25 50 44 46` | `%PDF` |
| ZIP | `50 4B 03 04` | `PK..` |
| RAR | `52 61 72 21` | `Rar!` |
| 7z | `37 7A BC AF` | `7z..` |
| ELF | `7F 45 4C 46` | `.ELF` |
| EXE | `4D 5A` | `MZ` |
| MP3 | `FF FB` or `49 44 33` | `ID3` |
| WAV | `52 49 46 46` | `RIFF` |
| DOCX | `50 4B 03 04` | `PK..` (it's a ZIP) |

```bash
# Fix a broken file — check header and patch
xxd mystery.file | head -5
# If it should be PNG but header is wrong:
printf '\x89\x50\x4e\x47\x0d\x0a\x1a\x0a' | dd of=fixed.png bs=1 seek=0 conv=notrunc
```

---

## Steganography

### Images

```bash
# Check for hidden files inside image
binwalk -e image.png
binwalk -e image.jpg

# steghide (JPEG/BMP — may need password)
steghide info image.jpg
steghide extract -sf image.jpg
steghide extract -sf image.jpg -p "password"

# stegseek — brute force steghide
stegseek image.jpg /usr/share/wordlists/rockyou.txt

# zsteg (PNG — checks LSB, planes, etc.)
zsteg image.png
zsteg -a image.png   # All methods
zsteg image.png -b 1 -o lsb -v  # LSB verbose

# stegsolve — Java GUI, check all bit planes
java -jar stegsolve.jar

# LSB manual (Python)
from PIL import Image
img = Image.open("image.png")
pixels = list(img.getdata())
bits = ""
for px in pixels:
    for channel in px[:3]:  # RGB
        bits += str(channel & 1)  # LSB
# Convert bits to text
text = ""
for i in range(0, len(bits)-8, 8):
    byte = bits[i:i+8]
    char = chr(int(byte, 2))
    text += char
print(text)

# outguess
outguess -r image.jpg output.txt

# openstego — GUI tool for image steg
```

### Audio Steganography

```bash
# Audacity — visual inspection
# Look at spectrogram: View → Spectrogram

# mp3stego
mp3stego-decode -X file.mp3 output.txt

# Sonic Visualizer — spectrogram analysis
# File → Open, then Layer → Add Spectrogram

# Morse code in audio → decode manually or use online tools

# DTMF tones (phone keypad sounds)
multimon-ng -t wav -a DTMF file.wav
```

### Text Steganography

```bash
# Zero-width characters (invisible Unicode)
# Copy text to https://330k.github.io/misc_tools/unicode_steganography.html

# Whitespace steganography (SNOW)
# Extra spaces at end of lines encode data
stegsnow -C file.txt

# First letter of each word/line
python3 -c "
with open('text.txt') as f:
    lines = f.readlines()
print(''.join(line[0] for line in lines))
"
```

---

## PCAP Analysis (Network Forensics)

```bash
# Open in Wireshark
wireshark capture.pcap

# Command-line analysis
tcpdump -r capture.pcap
tcpdump -r capture.pcap -n "tcp port 80"

# tshark (CLI Wireshark)
tshark -r capture.pcap
tshark -r capture.pcap -Y "http" -T fields -e http.host -e http.request.uri

# Export HTTP objects (files)
# Wireshark → File → Export Objects → HTTP

# Follow TCP stream
# Right-click packet → Follow → TCP Stream

# Filter HTTP traffic
tshark -r capture.pcap -Y "http.request.method == POST"

# Find credentials in HTTP
tshark -r capture.pcap -Y "http" -T fields -e http.authorization
tshark -r capture.pcap -Y "http.request.method == POST" -T fields -e http.file_data

# Extract files from PCAP
tcpflow -r capture.pcap
foremost -i capture.pcap -o output/

# DNS queries
tshark -r capture.pcap -Y "dns" -T fields -e dns.qry.name

# FTP credentials
tshark -r capture.pcap -Y "ftp.request.command == USER or ftp.request.command == PASS"

# SMB files
tshark -r capture.pcap -Y "smb" --export-objects smb,./extracted/
```

### Wireshark Key Filters

```
http                          # All HTTP
http.request.method == "POST" # POST requests
http contains "password"      # Packets containing "password"
tcp.port == 4444              # Port 4444
ip.addr == 192.168.1.100     # Specific IP
tcp.flags.syn == 1            # SYN packets (connections)
ftp                           # FTP traffic
smtp                          # Email traffic
dns                           # DNS queries
ssl                           # TLS/SSL
frame contains "HTB{"         # Flag format
```

### Extracting Credentials from PCAPs

```bash
# NetworkMiner (GUI) — drag and drop PCAP
# Shows credentials, files, sessions automatically

# dsniff
dsniff -p capture.pcap

# strings approach
strings capture.pcap | grep -i password
strings capture.pcap | grep -i "HTB{"
strings capture.pcap | grep -E "flag\{.*\}"
```

---

## Memory Forensics (Volatility3)

```bash
# Installation
pip install volatility3

# Identify OS/profile
vol -f memory.dmp windows.info
vol -f memory.dmp linux.banner

# Running processes
vol -f memory.dmp windows.pslist
vol -f memory.dmp windows.pstree   # Tree view
vol -f memory.dmp windows.psscan   # Hidden process scan

# Network connections
vol -f memory.dmp windows.netstat
vol -f memory.dmp windows.netscan

# Command history
vol -f memory.dmp windows.cmdline
vol -f memory.dmp windows.consoles  # Command console history

# Registry hives
vol -f memory.dmp windows.registry.hivelist
vol -f memory.dmp windows.registry.printkey --key "SOFTWARE\Microsoft\Windows\CurrentVersion\Run"

# Files in memory
vol -f memory.dmp windows.filescan
vol -f memory.dmp windows.dumpfiles --physaddr 0xADDRESS

# Dump process
vol -f memory.dmp windows.dumpfiles --pid 1234

# Password hashes (NTLM)
vol -f memory.dmp windows.hashdump

# Environment variables
vol -f memory.dmp windows.envars --pid 1234

# Clipboard
vol -f memory.dmp windows.clipboard

# Malfind (detect injected code)
vol -f memory.dmp windows.malfind

# Linux memory
vol -f memory.dmp linux.pslist
vol -f memory.dmp linux.bash   # Bash history in memory
```

---

## Disk Forensics

```bash
# Mount disk image
mkdir /mnt/disk
mount -o loop disk.img /mnt/disk
ls /mnt/disk

# For specific partition
fdisk -l disk.img
mount -o loop,offset=$((512*2048)) disk.img /mnt/disk

# Autopsy — GUI forensics tool
autopsy &

# Recover deleted files
photorec disk.img    # Carves files by type
foremost -i disk.img -o recovered/

# File carving
binwalk -e disk.img  # Extracts embedded files by signature

# Check filesystem metadata
fls -r disk.img     # List all files (including deleted)
icat disk.img INODE_NUMBER > recovered_file  # Extract by inode

# Find strings in raw disk
strings disk.img | grep -i flag
strings disk.img | grep "HTB{"

# Disk mounting with FTK Imager (Windows)
# Or Arsenal Image Mounter
```

---

## PDF Analysis

```bash
# pdfinfo
pdfinfo document.pdf

# Extract text
pdftotext document.pdf output.txt

# Check for hidden layers/objects
pdfid document.pdf
pdf-parser document.pdf

# Extract embedded files
pdfextract document.pdf

# Check JavaScript
pdf-parser.py -s JavaScript document.pdf
```

---

## Archive Cracking

```bash
# ZIP password cracking
zip2john archive.zip > zip.hash
john zip.hash --wordlist=/usr/share/wordlists/rockyou.txt
# or
hashcat -m 17210 zip.hash rockyou.txt

# RAR password
rar2john archive.rar > rar.hash
john rar.hash --wordlist=rockyou.txt

# 7-zip
7z2john archive.7z > 7z.hash
john 7z.hash --wordlist=rockyou.txt

# Check if ZIP has comments (may contain flag)
unzip -z archive.zip
zipinfo archive.zip
```

---

## Common CTF Forensics Patterns

| Situation | Tool |
|---|---|
| Unknown file type | `file`, `xxd`, magic bytes |
| Image with hidden data | `binwalk`, `zsteg`, `steghide` |
| Audio with hidden data | Audacity spectrogram, `multimon-ng` |
| PCAP with credentials | Wireshark → Follow Stream |
| Memory dump | `volatility3` |
| Deleted files on disk | `foremost`, `photorec` |
| Archive with password | `zip2john` + john |
| PDF with hidden content | `pdfid`, `pdf-parser` |
| Hex says one thing, extension says another | Fix magic bytes |

---

## 🔗 Continue to...

- [[Steganography-Cheatsheet]] — Steg tools deep dive
- [[PCAP-Analysis]] — Network forensics detail
- [[Memory-Forensics]] — Volatility3 reference
- [[../03-Crypto/Crypto-Master]] — Decrypt data found in forensics
- [[../07-Network/Network-Master]] — Network analysis
