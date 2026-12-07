	# 🔐 Cryptography Master

> Back to [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]
> Related: [[../04-Forensics/Forensics-Master]] | [[../09-Misc/Misc-Master]]

---

## Sub-Pages

- [[Classical-Ciphers]] — Caesar, Vigenère, Substitution, Rail Fence
- [[RSA-Attacks]] — RSA math, weak key exploits, factoring
- [[Hash-Cracking]] — MD5, SHA, bcrypt cracking with hashcat/john
- [[Modern-Crypto]] — AES modes, padding oracle, ECB patterns

---

## 🧠 Crypto Mindset

1. **Identify the cipher first** — what kind of crypto is this?
2. **Check for common mistakes** — reused keys, weak parameters, wrong modes
3. **Don't implement from scratch** — use CyberChef, Python, or sage
4. **Always check encoding first** — Base64, hex, rot13 before assuming crypto

---

## ⚡ Crypto Quick Identification

```
Looks like random letters? → Caesar / ROT / Substitution cipher
Has + and = at end?        → Base64
All 0-9 and a-f, long?     → Hex encoded
Has spaces, non-printable? → Binary / morse code  
Very long number?          → RSA ciphertext (decimal)
Starts with U2F or JBSWY?  → Base32
```

---

## Encoding Detection & Tools

```bash
# CyberChef — "Magic" module auto-detects
# https://gchq.github.io/CyberChef → Operations → Magic

# Base64
echo "SGVsbG8gV29ybGQ=" | base64 -d
python3 -c "import base64; print(base64.b64decode('SGVsbG8gV29ybGQ=').decode())"

# Base32
echo "JBSWY3DPEBLW64TMMQ======" | base32 -d

# Hex
echo "48656c6c6f" | xxd -r -p
python3 -c "print(bytes.fromhex('48656c6c6f').decode())"

# Binary
python3 -c "print(''.join([chr(int(b,2)) for b in '01001000 01100101 01101100 01101100 01101111'.split()]))"

# ROT13
echo "Uryyb" | tr 'A-Za-z' 'N-ZA-Mn-za-m'
```

---

## Classical Ciphers

### Caesar / ROT

```python
# Brute force all 25 shifts
ciphertext = "Khoor Zruog"
for shift in range(26):
    decrypted = ""
    for char in ciphertext:
        if char.isalpha():
            shifted = (ord(char.lower()) - ord('a') - shift) % 26
            decrypted += chr(shifted + ord('a'))
        else:
            decrypted += char
    print(f"ROT{shift}: {decrypted}")
```

```bash
# dcode.fr — fastest for classical ciphers
# https://www.dcode.fr/caesar-cipher

# CyberChef ROT13 (shift 13)
# Operations → ROT13
```

### Vigenère

```python
# Key needed, or crack with Kasiski/IC analysis
# Best tool: dcode.fr/vigenere-cipher (auto crack)
# Or: https://www.guballa.de/vigenere-solver

# Manual decode with known key
def vigenere_decrypt(ct, key):
    result = ""
    key = key.lower()
    j = 0
    for c in ct:
        if c.isalpha():
            shift = ord(key[j % len(key)]) - ord('a')
            result += chr((ord(c.lower()) - ord('a') - shift) % 26 + ord('a'))
            j += 1
        else:
            result += c
    return result

print(vigenere_decrypt("Rijvs Uyvjn", "key"))
```

### Rail Fence

```python
# dcode.fr/rail-fence-cipher
# Manual example (3 rails):
# Hello → H..o..  (rail 1)
#         .e.l.l  (rail 2)
#         ..l...  (rail 3)
# Ciphertext: HoelllRead
```

### Substitution Cipher

```bash
# Use quipquip.com — automated substitution solver
# Or dcode.fr/monoalphabetic-substitution

# Clues: E is most common letter in English
# Letter frequency: ETAOINSHRDLCUMWFGYPBVKJXQZ
```

---

## Hash Cracking

### Identify Hash Type

```bash
hash-identifier
# or
hashid 'hash_here'
# or online: https://www.tunnelsup.com/hash-analyzer/

# Common hash lengths:
# MD5    = 32 chars
# SHA1   = 40 chars
# SHA256 = 64 chars
# SHA512 = 128 chars
# bcrypt starts with $2b$ or $2y$
```

### hashcat

```bash
# MD5
hashcat -a 0 -m 0 hash.txt /usr/share/wordlists/rockyou.txt

# SHA1
hashcat -a 0 -m 100 hash.txt /usr/share/wordlists/rockyou.txt

# SHA256
hashcat -a 0 -m 1400 hash.txt /usr/share/wordlists/rockyou.txt

# SHA512
hashcat -a 0 -m 1700 hash.txt /usr/share/wordlists/rockyou.txt

# bcrypt
hashcat -a 0 -m 3200 hash.txt /usr/share/wordlists/rockyou.txt

# NTLM (Windows)
hashcat -a 0 -m 1000 hash.txt /usr/share/wordlists/rockyou.txt

# Rules (better coverage)
hashcat -a 0 -m 0 hash.txt rockyou.txt -r /usr/share/hashcat/rules/best64.rule

# Brute force (mask attack, 6 char lowercase)
hashcat -a 3 -m 0 hash.txt ?l?l?l?l?l?l

# Masks: ?l=lower ?u=upper ?d=digit ?s=special ?a=all
```

### john the Ripper

```bash
# Auto-detect hash type
john hash.txt --wordlist=/usr/share/wordlists/rockyou.txt

# Specific format
john hash.txt --format=md5crypt --wordlist=rockyou.txt
john hash.txt --format=sha512crypt --wordlist=rockyou.txt
john hash.txt --format=bcrypt --wordlist=rockyou.txt

# Show cracked
john hash.txt --show

# Crack SSH key passphrase
ssh2john id_rsa > id_rsa.hash
john id_rsa.hash --wordlist=rockyou.txt

# Crack zip password
zip2john archive.zip > zip.hash
john zip.hash --wordlist=rockyou.txt

# Crack PDF password
pdf2john secret.pdf > pdf.hash
john pdf.hash --wordlist=rockyou.txt
```

### Online Hash Lookup

```
https://crackstation.net   ← Best, has massive DB
https://hashes.com
https://md5decrypt.net
```

---

## RSA Attacks

### RSA Basics

```
n = p * q         (public modulus)
e = public exponent (usually 65537)
d = private exponent (secret)
Encrypt: c = m^e mod n
Decrypt: m = c^d mod n
```

### Attack 1: Factor n (Small/Weak Primes)

```bash
# Online factoring
# https://factordb.com — database of factored numbers
# https://www.alpertron.com.ar/ECM.HTM — ECM factoring

# Python with primefac
pip install primefac
python3 -c "import primefac; print(list(primefac.primefac(n_value)))"

# SageMath
sage: factor(n)
```

### Attack 2: Common Factor Between Two Keys

```python
from math import gcd

n1 = 0xSOME_MODULUS_1
n2 = 0xSOME_MODULUS_2

p = gcd(n1, n2)
if p != 1:
    q1 = n1 // p
    q2 = n2 // p
    print(f"Shared factor: {p}")
```

### Attack 3: Small e (e=3 or e=17)

```python
# If e=3 and m^3 < n, just take cube root
import gmpy2

c = CIPHERTEXT
n = MODULUS
e = 3

# Try cube root
m, exact = gmpy2.iroot(c, e)
print(bytes.fromhex(hex(m)[2:]).decode())
```

### Attack 4: Wiener's Attack (small d)

```python
# Use RsaCtfTool
pip install RsaCtfTool
python3 RsaCtfTool.py --publickey key.pem --attack wiener --uncipher ciphertext.bin
```

### RsaCtfTool (Swiss Army Knife)

```bash
pip install RsaCtfTool

# From public key + ciphertext
python3 RsaCtfTool.py --publickey key.pem --uncipher encrypted.bin

# Multiple attacks
python3 RsaCtfTool.py --publickey key.pem --attack all

# From n and e values
python3 RsaCtfTool.py -n 12345...678 -e 65537 --uncipher 98765...

# Factordb lookup
python3 RsaCtfTool.py --publickey key.pem --attack factordb
```

### Manual RSA Decrypt (Python)

```python
from Crypto.PublicKey import RSA
import gmpy2

# Given p, q, e, c
p = 
q = 
e = 65537
c = 

n = p * q
phi = (p - 1) * (q - 1)
d = int(gmpy2.invert(e, phi))
m = pow(c, d, n)

print(bytes.fromhex(hex(m)[2:]).decode())
```

---

## AES Attacks

### ECB Mode — Pattern Attack

```python
# ECB encrypts identical blocks to identical ciphertext
# Visual attack on images: replace image header, keep ECB body

from PIL import Image
import struct

# For CTF: given ECB-encrypted PNG without header
with open('encrypted.bin', 'rb') as f:
    data = f.read()

# Prepend original PNG header
header = bytes.fromhex('89504e470d0a1a0a0000000d49484452...')
with open('decrypted.png', 'wb') as f:
    f.write(header + data[len(header):])
```

### Padding Oracle Attack

```bash
# padbuster tool
pip install padbuster
padbuster http://TARGET/decrypt ENCRYPTED_VALUE 8 -cookies "session=ENCRYPTED_VALUE"

# Python: PadBuster library
pip install paddingoracle
```

### XOR Cipher (Common in CTF)

```python
# Single byte XOR — brute force
ciphertext = bytes.fromhex("SOME_HEX")
for key in range(256):
    decrypted = bytes([b ^ key for b in ciphertext])
    if all(32 <= c < 127 for c in decrypted):  # Printable ASCII
        print(f"Key {key}: {decrypted.decode()}")

# Multi-byte XOR with known key
key = b"SECRET"
cipher = bytes.fromhex("SOME_HEX")
plain = bytes([cipher[i] ^ key[i % len(key)] for i in range(len(cipher))])
print(plain.decode())

# XOR two known-plaintext ciphertexts to get XOR of plaintexts
# (Two-time pad attack)
c1 = bytes.fromhex("CIPHER1")
c2 = bytes.fromhex("CIPHER2")
xored = bytes([a ^ b for a, b in zip(c1, c2)])
```

---

## Frequency Analysis

```python
from collections import Counter

text = "YOUR_CIPHER_TEXT"
freq = Counter(c.lower() for c in text if c.isalpha())
total = sum(freq.values())
for char, count in sorted(freq.items(), key=lambda x: -x[1])[:10]:
    print(f"{char}: {count/total*100:.1f}%")

# Compare to English: E(12.7%) T(9.1%) A(8.2%) O(7.5%) I(7.0%)
```

---

## CyberChef Quick Recipes

```
# Auto-detect encoding
Operations → Magic → enter data

# Base64 → Hex → UTF8 chain
From Base64 | From Hex | To Text

# ROT brute force  
ROT13 Brute Force

# XOR
XOR → Key → Key encoding: Hex

# AES decrypt
AES Decrypt → Key → Mode → IV

# URL decode
URL Decode

# JWT decode
JWT Decode
```

---

## Common CTF Crypto Patterns

| Pattern | Attack |
|---|---|
| `n` easy to factor | RSA with weak primes → factordb |
| Two RSA ciphertexts, same `n` | Common modulus attack |
| `e = 3` | Small exponent / cube root |
| Same key used twice | Two-time pad XOR |
| ECB mode encryption | Block pattern analysis |
| Simple substitution | Frequency analysis |
| Unknown cipher | Try dcode.fr cipher identifier |
| Password hash | hashcat with rockyou |

---

## 🔗 Continue to...

- [[RSA-Attacks]] — Full RSA attack guide
- [[Hash-Cracking]] — hashcat/john deep dive
- [[../04-Forensics/Forensics-Master]] — Forensics often pairs with crypto
- [[../09-Misc/Misc-Master]] — Encoding challenges
