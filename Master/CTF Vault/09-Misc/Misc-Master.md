# 🎲 Misc / Esoteric Master

> Back to [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]
> Related: [[../03-Crypto/Crypto-Master]] | [[../04-Forensics/Forensics-Master]]

---

## 🧠 Misc Mindset

Misc is the "everything else" bucket. Common types:
- Encoding/decoding puzzles
- Esoteric programming languages
- QR codes / barcodes
- Game challenges
- Scripting / automation
- Pyjails / sandbox escapes
- Programming challenges

---

## Encoding Reference

### Base Encodings

```python
import base64

# Base64
base64.b64encode(b"Hello World").decode()        # SGVsbG8gV29ybGQ=
base64.b64decode("SGVsbG8gV29ybGQ=").decode()   # Hello World

# Base32
base64.b32encode(b"Hello").decode()             # JBSWY3DP
base64.b32decode("JBSWY3DP").decode()

# Base16 (hex)
base64.b16encode(b"Hi").decode()                # 4869
base64.b16decode("4869").decode()

# URL-safe Base64
base64.urlsafe_b64encode(b"data+with/special").decode()
base64.urlsafe_b64decode("ZGF0YSt3aXRoL3NwZWNpYWw=").decode()

# Base85
base64.b85encode(b"Hello World").decode()
base64.b85decode("NM&qnZy;B1a%^NF").decode()
```

```bash
# CLI
echo "SGVsbG8=" | base64 -d
echo "Hello" | base64
echo "48656c6c6f" | xxd -r -p   # Hex to text
echo -n "Hello" | xxd -p         # Text to hex
```

### CyberChef "Magic"

```
Go to: https://gchq.github.io/CyberChef
Operations panel → Magic → paste your data
It auto-detects and chains decodings!
```

---

## Common Encodings Cheatsheet

| Encoding | Example | Clue |
|---|---|---|
| Base64 | `SGVsbG8=` | Ends in = or ==, chars 0-9 A-Z a-z + / |
| Base32 | `JBSWY3DP` | Uppercase A-Z 2-7, ends in = |
| Base58 | `JxF12Thna` | Like Base64 but no 0, O, I, l |
| Hex | `48656c6c6f` | Only 0-9 a-f, even length |
| Binary | `01001000` | Only 0s and 1s |
| Octal | `110 145 154` | Numbers 0-7 with spaces |
| ROT13 | `Uryyb` | Letters only shifted by 13 |
| Morse | `.... . .-.. .-.. ---` | Dots and dashes |
| Braille | ⠓⠑⠇⠇⠕ | Braille unicode |
| Bacon | `AABBB AABBA...` | A/B sequences |
| Atbash | `Svool` | Mirror alphabet (A↔Z) |
| URL encode | `%48%65%6C%6C%6F` | %XX format |
| HTML entity | `&#72;&#101;&#108;` | &#DDD; format |

---

## Esoteric Languages

### Brainfuck

```
Characters: > < + - . , [ ]
Decode online: https://www.dcode.fr/brainfuck-language

Example:
++++++++++[>+>+++>+++++++>++++++++++<<<<-]>>>++.>+.+++++++..+++.

# Python decoder
def brainfuck(code, inp=''):
    cells, ptr, i, output = [0]*30000, 0, 0, ''
    input_ptr = 0
    while i < len(code):
        c = code[i]
        if c == '>': ptr += 1
        elif c == '<': ptr -= 1
        elif c == '+': cells[ptr] = (cells[ptr]+1) % 256
        elif c == '-': cells[ptr] = (cells[ptr]-1) % 256
        elif c == '.': output += chr(cells[ptr])
        elif c == ',': cells[ptr] = ord(inp[input_ptr]); input_ptr += 1
        elif c == '[' and cells[ptr] == 0:
            depth = 1
            while depth:
                i += 1
                if code[i] == '[': depth += 1
                elif code[i] == ']': depth -= 1
        elif c == ']' and cells[ptr] != 0:
            depth = 1
            while depth:
                i -= 1
                if code[i] == ']': depth += 1
                elif code[i] == '[': depth -= 1
        i += 1
    return output
```

### Malbolge

```
# Incredibly complex esoteric language
# Use online decoder: https://www.dcode.fr/malbolge-language
```

### Piet

```
# Program encoded as coloured pixels
# Decoder: https://www.bertnase.de/npiet/npiet-execute.php
```

### Ook!

```
# Brainfuck variant using "Ook." "Ook?" "Ook!"
# Decoder: https://www.dcode.fr/ook-language
```

### Whitespace

```
# Program in spaces, tabs, newlines (invisible!)
# Decoder: https://vii5ard.github.io/whitespace/
# Show whitespace: cat -A file.ws
```

### COW

```
# Uses "moo" variants
# Decoder: https://www.dcode.fr/cow-language
```

---

## QR Codes & Barcodes

```bash
# Read QR code from image
pip install qrtools
python3 -c "import qrtools; qr = qrtools.QR(); qr.decode('qr.png'); print(qr.data)"

# zbar
zbarimg qr.png
zbarimg --raw qr.png   # Just the data

# Online: https://zxing.org/w/decode

# Damaged QR code
# QR codes have error correction (L 7%, M 15%, Q 25%, H 30%)
# Use: https://merri.cx/qrazybox/ → QRazyBox to reconstruct

# Generate QR code
pip install qrcode
python3 -c "import qrcode; qrcode.make('flag here').save('qr.png')"
```

---

## Morse Code

```python
MORSE = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.',
    'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---',
    'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---',
    'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-',
    'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--',
    'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....', '6': '-....',
    '7': '--...', '8': '---..', '9': '----.'
}
REVERSE_MORSE = {v: k for k, v in MORSE.items()}

def decode_morse(text):
    return ' '.join(REVERSE_MORSE.get(word, '?') for word in text.split())

# Online: https://www.dcode.fr/morse-code
# CyberChef: Operations → From Morse Code
```

---

## Python Jail (Pyjail)

```python
# Restricted Python shell — escape to read flag
# Common restrictions: no builtins, no import, no os

# Check what's available
print(dir())
print(globals())
print(__builtins__)

# Classic escapes
__import__('os').system('cat flag.txt')

# When __import__ is blocked
[x for x in ().__class__.__base__.__subclasses__() 
 if x.__name__ == '_wrap_close'][0].__init__.__globals__['system']('cat flag.txt')

# Via subprocess
__builtins__.__dict__['__import__']('subprocess').check_output(['cat', 'flag.txt'])

# String bypass (when keywords are banned)
__builtins__.__dict__['eval']('__im' + 'port__("os").system("cat flag.txt")')

# Hex bypass
exec('\x5f\x5f\x69\x6d\x70\x6f\x72\x74\x5f\x5f\x28\x22\x6f\x73\x22\x29\x2e\x73\x79\x73\x74\x65\x6d\x28\x22\x69\x64\x22\x29')

# Getting builtins from any class
''.__class__.__mro__[-1].__subclasses__()[104].__init__.__globals__['__builtins__']['__import__']('os').system('id')
# (index varies — search for right class)
```

---

## Scripting Challenges

```python
# When you need to solve many challenges fast (automation)
import socket

def solve():
    s = socket.socket()
    s.connect(('TARGET', PORT))
    
    for _ in range(1000):
        data = s.recv(1024).decode()
        # Parse challenge
        # Compute answer
        answer = str(eval(challenge))
        s.send((answer + '\n').encode())
    
    print(s.recv(1024).decode())  # Flag

# For HTTP challenges
import requests
s = requests.Session()
resp = s.get('http://TARGET/challenge')
# Parse, compute, submit
```

---

## Number Systems

```python
# Decimal ↔ Binary ↔ Hex ↔ Octal
n = 255
bin(n)     # '0b11111111'
hex(n)     # '0xff'
oct(n)     # '0o377'

# Convert back
int('11111111', 2)  # From binary → 255
int('ff', 16)       # From hex → 255
int('377', 8)       # From octal → 255

# ASCII
chr(72)    # 'H'
ord('H')   # 72

# Convert string to various
text = "Hello"
''.join(format(ord(c), '08b') for c in text)     # Binary
''.join(format(ord(c), '02x') for c in text)     # Hex
' '.join(str(ord(c)) for c in text)               # Decimal
```

---

## Common Misc Patterns

| Pattern | What it is | Tool |
|---|---|---|
| `+++++++[>+++++++<-]` | Brainfuck | dcode.fr/brainfuck |
| Coloured pixel art | Piet | bertnase.de/npiet |
| Only spaces/tabs | Whitespace | vii5ard.github.io/whitespace |
| `.... . .-.. .-.. ---` | Morse | dcode.fr/morse |
| AABBB AABBA | Bacon cipher | dcode.fr/bacon-cipher |
| Image with dots | Braille / QR | zbarimg, qrazybox |
| Long base64 | Encoded data | CyberChef Magic |
| `Ook. Ook. Ook.` | Ook! | dcode.fr/ook |

---

## CyberChef Quick Links

```
Magic (auto-detect): https://gchq.github.io/CyberChef/#recipe=Magic(3,false,false,'')
From Base64: https://gchq.github.io/CyberChef/#recipe=From_Base64('A-Za-z0-9%2B/%3D',true)
From Hex: https://gchq.github.io/CyberChef/#recipe=From_Hex('Auto')
XOR brute: https://gchq.github.io/CyberChef/#recipe=XOR_Brute_Force(1,100,0,'Standard',false,true,false,'flag')
```

---

## 🔗 Continue to...

- [[../03-Crypto/Crypto-Master]] — Crypto-based encodings
- [[../04-Forensics/Forensics-Master]] — Hidden data in files
- [[../10-Methodology/CTF-Methodology]] — Workflow
