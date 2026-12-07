# 🔐 RSA Attacks Deep Dive

> Back to [[Crypto-Master]] | [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]

---

## RSA Mathematics

```
Key generation:
  1. Choose large primes p and q
  2. n = p * q
  3. φ(n) = (p-1)(q-1)
  4. Choose e coprime to φ(n) — usually 65537
  5. d = e⁻¹ mod φ(n)
  6. Public key: (n, e)
  7. Private key: (n, d)

Encrypt: c = m^e mod n
Decrypt: m = c^d mod n
```

---

## Step 0: Parse the Challenge

```python
# Common CTF formats

# 1. PEM public key file
from Crypto.PublicKey import RSA
key = RSA.import_key(open('public.pem').read())
n, e = key.n, key.e

# 2. Numbers given directly in challenge
n = 1234567890...
e = 65537
c = 9876543210...

# 3. From output.txt
# Parse whatever format given — look for n, e, c, p, q
```

---

## Attack 1: Factor n with FactorDB

```bash
# Online: https://factordb.com
# Paste n → it might already be factored

# Python
pip install factordb-python
from factordb.factordb import FactorDB
f = FactorDB(n)
f.connect()
factors = f.get_factor_list()
print(factors)  # [p, q]
```

---

## Attack 2: Small e (e=3) — Cube Root Attack

```python
import gmpy2

# If e=3 and m^3 < n, ciphertext is just m^3
c = CIPHERTEXT
e = 3

m, exact = gmpy2.iroot(c, e)
if exact:
    print(bytes.fromhex(hex(m)[2:]).decode())
else:
    # Try with broadcast attack if multiple ciphertexts
    pass
```

---

## Attack 3: Broadcast Attack (Same msg, multiple keys, small e)

```python
# If same plaintext encrypted with 3 different (n, e=3) pairs
from gmpy2 import iroot
from functools import reduce

def crt(remainders, moduli):
    N = 1
    for m in moduli: N *= m
    result = 0
    for r, m in zip(remainders, moduli):
        Ni = N // m
        inv = pow(Ni, -1, m)
        result += r * Ni * inv
    return result % N

# Three ciphertexts encrypted with e=3
n1, c1 = ..., ...
n2, c2 = ..., ...
n3, c3 = ..., ...

# CRT to find m^3 mod (n1*n2*n3)
m_cubed = crt([c1, c2, c3], [n1, n2, n3])
m, exact = iroot(m_cubed, 3)
print(bytes.fromhex(hex(m)[2:]).decode())
```

---

## Attack 4: Common Modulus

```python
# Two ciphertexts with SAME n but DIFFERENT e
# c1 = m^e1 mod n
# c2 = m^e2 mod n
# If gcd(e1,e2) = 1, recover m

from math import gcd

def extended_gcd(a, b):
    if a == 0: return b, 0, 1
    g, x, y = extended_gcd(b % a, a)
    return g, y - (b // a) * x, x

n = ...
e1, c1 = ...
e2, c2 = ...

g, s, t = extended_gcd(e1, e2)
assert g == 1  # Must be coprime

if s < 0:
    c1 = pow(c1, -1, n)  # Modular inverse
    s = -s
if t < 0:
    c2 = pow(c2, -1, n)
    t = -t

m = (pow(c1, s, n) * pow(c2, t, n)) % n
print(bytes.fromhex(hex(m)[2:]).decode())
```

---

## Attack 5: Wiener's Attack (Small d)

```python
# If d < n^0.25, Wiener's attack recovers d
# Use continued fractions

from fractions import Fraction

def wiener_attack(e, n):
    def continued_fraction(num, den):
        cf = []
        while den:
            cf.append(num // den)
            num, den = den, num % den
        return cf
    
    def convergents(cf):
        convs = []
        for i in range(len(cf)):
            if i == 0:
                convs.append((cf[0], 1))
            elif i == 1:
                convs.append((cf[0]*cf[1]+1, cf[1]))
            else:
                convs.append((cf[i]*convs[i-1][0]+convs[i-2][0],
                              cf[i]*convs[i-1][1]+convs[i-2][1]))
        return convs
    
    cf = continued_fraction(e, n)
    convs = convergents(cf)
    
    for k, d in convs:
        if k == 0: continue
        if (e*d - 1) % k == 0:
            phi = (e*d - 1) // k
            # Check if phi gives integer roots
            b = n - phi + 1
            discriminant = b*b - 4*n
            if discriminant >= 0:
                sqrt_d = int(discriminant**0.5)
                if sqrt_d*sqrt_d == discriminant:
                    return d
    return None

d = wiener_attack(e, n)
if d:
    m = pow(c, d, n)
    print(bytes.fromhex(hex(m)[2:]).decode())
```

---

## Attack 6: p-1 Smooth (Pollard's p-1)

```python
# If p-1 has only small prime factors, factor n quickly
import math

def pollard_p_minus_1(n, B=100000):
    a = 2
    for j in range(2, B+1):
        a = pow(a, j, n)
        g = math.gcd(a-1, n)
        if 1 < g < n:
            return g
    return None

p = pollard_p_minus_1(n)
if p:
    q = n // p
    phi = (p-1)*(q-1)
    d = pow(e, -1, phi)
    m = pow(c, d, n)
    print(bytes.fromhex(hex(m)[2:]).decode())
```

---

## RsaCtfTool (All-in-One)

```bash
git clone https://github.com/RsaCtfTool/RsaCtfTool
cd RsaCtfTool && pip install -r requirements.txt

# From public key file + ciphertext
python3 RsaCtfTool.py --publickey key.pem --uncipher cipher.bin

# Try all attacks
python3 RsaCtfTool.py --publickey key.pem --uncipher cipher.bin --attack all

# From n and e
python3 RsaCtfTool.py -n 123456789 -e 65537 --uncipher 987654321

# Multiple public keys (common modulus, etc.)
python3 RsaCtfTool.py --publickey key1.pem --publickey key2.pem --attack all

# Output private key
python3 RsaCtfTool.py --publickey key.pem --private

# Specify attacks
python3 RsaCtfTool.py --publickey key.pem --attack factordb wiener smallq
```

---

## Decrypt Once You Have p, q

```python
import gmpy2

# Given p, q, e, c
p = ...
q = ...
e = 65537
c = ...

n = p * q
phi = (p-1) * (q-1)
d = int(gmpy2.invert(e, phi))
m = pow(c, d, n)

# Convert to bytes
m_hex = hex(m)[2:]
if len(m_hex) % 2:
    m_hex = '0' + m_hex
print(bytes.fromhex(m_hex))
print(bytes.fromhex(m_hex).decode('utf-8', errors='replace'))
```

---

## PKCS#1 Padding Considerations

```python
# If plaintext is PKCS1 padded: 0002 [random nonzero bytes] 00 [message]
m_bytes = bytes.fromhex(hex(m)[2:])
if b'\x00' in m_bytes:
    # Find separator 0x00 and take everything after
    idx = m_bytes.index(b'\x00', 2)
    print(m_bytes[idx+1:])
```

---

## 🔗 Back to...

- [[Crypto-Master]] — Crypto overview
- [[Hash-Cracking]] — Hash attacks
- [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]
