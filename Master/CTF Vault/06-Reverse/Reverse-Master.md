# ⚙️ Reverse Engineering Master

> Back to [[../00-INDEX/CTF-MASTER-INDEX|Master Index]]
> Related: [[../05-Pwn/Pwn-Master]]

---

## Sub-Pages

- [[Ghidra-Guide]] — Ghidra decompiler workflow
- [[GDB-Cheatsheet]] — Dynamic analysis with GDB
- [[Radare2-Cheatsheet]] — r2 quick reference

---

## 🧠 Reverse Mindset

1. **Static first** — `file`, `strings`, `nm`, disassemble
2. **Find the goal** — What checks the flag? What's the "win" condition?
3. **Work backwards** — From the comparison to the input
4. **Dynamic last** — Run in GDB with controlled inputs to see runtime values

---

## ⚡ Reverse Quick Workflow

```bash
# Step 1 — Reconnaissance
file ./binary
strings ./binary | less
strings ./binary | grep -i flag
strings ./binary | grep -i password
strings ./binary | grep -i correct
nm ./binary              # Symbols
objdump -d ./binary | grep "<main>:"

# Step 2 — Open in Ghidra / Radare2
# Look for main() → find the comparison → work backwards

# Step 3 — Dynamic
ltrace ./binary < /dev/null     # Library calls
strace ./binary                 # Syscalls
gdb ./binary
```

---

## strings

```bash
# Default (printable chars, min 4)
strings binary

# Minimum length 8 (reduce noise)
strings -n 8 binary

# Include offsets
strings -t x binary   # Hex offsets
strings -t d binary   # Decimal offsets

# Search for flag
strings binary | grep -i "flag\|HTB\|ctf\|key\|password\|correct"

# Also check for encoded strings
strings binary | grep -E "[A-Za-z0-9+/]{20,}={0,2}$"  # Base64-like
```

---

## file & Identification

```bash
file binary
# ELF 64-bit LSB executable, x86-64
# PE32 executable (Windows)
# Mach-O (macOS)
# Python script
# Java class data
# LLVM bitcode

# Strip status
file ./binary | grep -o "not stripped\|stripped"

# Architecture
file ./binary | grep -oP '\w+ bit'
```

---

## objdump

```bash
# Disassemble all
objdump -d binary | less

# Disassemble specific function
objdump -d binary | grep -A 100 "<main>:"
objdump -d binary | sed -n '/<check_flag>/,/<\/check_flag>/p'

# List sections
objdump -h binary

# Symbol table
objdump -t binary

# Dynamic symbols
objdump -T binary

# Data section (constants, strings)
objdump -s -j .rodata binary

# Intel syntax (more readable)
objdump -d -M intel binary
```

---

## Ghidra

### Setup & Workflow

```
1. File → New Project → Non-Shared Project → name it
2. File → Import File → select binary
3. Double-click to open in CodeBrowser
4. When prompted: YES to "Analyze"
5. Symbol Tree (left) → Functions → main
6. Decompiler panel (right) shows C-like pseudo-code
```

### Key Features

```
# Finding flag comparison
Symbol Tree → Functions → check_password / verify_flag / main
OR
Search → For Strings → "Wrong" or "Correct" → right-click → References → Find uses

# Rename variables
Right-click variable → Rename Variable → L (shortcut)

# Set types
Right-click → Retype Variable → enter type (char*, int, etc.)

# Cross-references (who calls this function?)
Right-click function → References → Find References to

# Search for strings
Search → For Strings
Search → Memory → for specific bytes

# Patching
Right-click instruction → Patch Instruction
Window → Byte Viewer

# Script runner
Window → Script Manager → Python/Java scripts
```

### Common Patterns in Ghidra

```c
// String comparison — the key IS in the binary
if (strcmp(input, "s3cr3t_k3y") == 0) {
    puts("Correct!");
}
// → flag is: HTB{s3cr3t_k3y}

// XOR encoding — work out the algorithm
for (i = 0; i < 16; i++) {
    encoded[i] = input[i] ^ 0x42;
}
if (memcmp(encoded, expected, 16) == 0) {
    // win
}
// → XOR the expected bytes with 0x42

// Arithmetic check
if (input * 0x1337 + 0xdeadbeef == 0xcafebabe) {
    // win
}
// → solve equation: input = (0xcafebabe - 0xdeadbeef) / 0x1337
```

---

## GDB

```bash
# Install pwndbg for better UI
git clone https://github.com/pwndbg/pwndbg && cd pwndbg && ./setup.sh

# Start
gdb ./binary

# Core commands
(gdb) r                     # Run
(gdb) r arg1 arg2           # Run with args
(gdb) r < input.txt         # Run with file input
(gdb) c                     # Continue
(gdb) q                     # Quit

# Breakpoints
(gdb) b main                # Break at function
(gdb) b *0x400123           # Break at address
(gdb) b strcmp              # Break at library call
(gdb) info b                # List breakpoints
(gdb) del 1                 # Delete breakpoint 1

# Stepping
(gdb) ni                    # Next instruction (skip calls)
(gdb) si                    # Step into calls
(gdb) finish                # Run until return

# Registers
(gdb) info registers
(gdb) p $rax                # Print register
(gdb) p/x $rax              # Print as hex
(gdb) set $rax = 0x1        # Set register

# Memory
(gdb) x/20gx $rsp           # 20 quadwords from stack
(gdb) x/20wx $rsp           # 20 words from stack
(gdb) x/40bx 0xADDRESS     # 40 bytes at address
(gdb) x/s 0xADDRESS         # String at address
(gdb) x/i $rip              # Instruction at RIP

# Variables / symbols
(gdb) p system              # Address of system()
(gdb) p &secret             # Address of variable
(gdb) p/s secret            # Print as string

# Disassemble
(gdb) disas main
(gdb) disas 0x400100,+50   # 50 bytes from address

# Watchpoints (break on memory write)
(gdb) watch *(int*)0xADDRESS

# Modify memory
(gdb) set {int}0xADDRESS = 42
(gdb) set {char[10]}0xADDRESS = "AAAAAAAAAA"
```

### GDB Scripting (Automate Analysis)

```python
# Run with: gdb -x script.py ./binary
import gdb

gdb.execute("b strcmp")
gdb.execute("r")

# When stopped at strcmp:
# Read arguments
rdi = gdb.parse_and_eval("$rdi")
rsi = gdb.parse_and_eval("$rsi")
print(f"strcmp arg1: {gdb.execute('x/s $rdi', to_string=True)}")
print(f"strcmp arg2: {gdb.execute('x/s $rsi', to_string=True)}")
```

---

## Radare2

```bash
# Open binary
r2 ./binary
r2 -d ./binary   # Debug mode
r2 -A ./binary   # Auto-analyze

# Analysis
[0x00400080]> aaa         # Analyze all
[0x00400080]> afl         # List functions
[0x00400080]> pdf @ main  # Disassemble main
[0x00400080]> s main      # Seek to main
[0x00400080]> VV          # Visual graph mode
[0x00400080]> V!          # Panel mode

# Search
[0x00400080]> iz           # Strings in data section
[0x00400080]> izz          # Strings everywhere
[0x00400080]> /i strcmp    # Search for instruction
[0x00400080]> / flag       # Search string in memory

# Debug mode
[0x00400080]> dc           # Continue
[0x00400080]> ds           # Step
[0x00400080]> db 0xADDR    # Breakpoint
[0x00400080]> dr            # Show registers
[0x00400080]> px 32 @ rsp  # Hex dump at rsp

# Print
[0x00400080]> p8 16 @ 0xADDRESS   # 16 bytes as hex
[0x00400080]> ps @ 0xADDRESS       # String at address
[0x00400080]> pxw 32 @ rsp         # Words at rsp

# Write/Patch
[0x00400080]> wa nop               # Write NOP
[0x00400080]> wx 9090 @ 0xADDRESS # Write bytes (hex)

# Exit
[0x00400080]> q
```

---

## Common Reversing Patterns

### Checking a Hardcoded String

```bash
# Binary has: strcmp(input, "MyS3cr3tP4ss")
# → strings binary | grep -v standard_strings
# → The comparison string IS the flag
strings ./binary | grep -v "^.\{1,3\}$" | grep -v ".so\|GLIBC\|gcc"
```

### XOR Encoded Flag

```python
# If binary XORs your input before comparing:
expected = [0x3e, 0x24, 0x27, 0x35, 0x38, 0x21]  # from binary
key = 0x42  # found in binary

flag = bytes([e ^ key for e in expected])
print(flag.decode())
```

### Math-Based Check

```python
# Binary checks: (input - 0x1234) * 0x5678 == 0xdeadbeef
# Solve: input = (0xdeadbeef // 0x5678) + 0x1234

from z3 import *
x = BitVec('x', 64)
s = Solver()
s.add((x - 0x1234) * 0x5678 == 0xdeadbeef)
if s.check() == sat:
    print(s.model()[x])
```

---

## Z3 Solver (Symbolic Execution)

```python
# Use when the check is complex math
from z3 import *

# Create variables
a, b, c = Ints('a b c')
# or
x = BitVec('x', 32)  # 32-bit integer

# Add constraints
s = Solver()
s.add(a + b == 10)
s.add(a * 2 == b)
s.add(a > 0)

# Solve
if s.check() == sat:
    m = s.model()
    print(f"a={m[a]}, b={m[b]}")

# CTF example — reverse a hash-like function
flag = [BitVec(f'f{i}', 8) for i in range(20)]
s = Solver()
for c in flag:
    s.add(c >= 0x20, c <= 0x7e)  # Printable ASCII

# Add constraints from binary analysis
s.add(flag[0] + flag[1] == 0x9b)
s.add(flag[0] * flag[1] == 0x2610)
# ...

if s.check() == sat:
    m = s.model()
    result = bytes([m[f].as_long() for f in flag])
    print(result.decode())
```

---

## angr (Automated Symbolic Execution)

```python
import angr

proj = angr.Project('./binary', auto_load_libs=False)

# Find paths that reach "win" address, avoid "fail" address
win_addr = 0x400ABC
fail_addr = 0x400DEF

state = proj.factory.entry_state()
simgr = proj.factory.simulation_manager(state)
simgr.explore(find=win_addr, avoid=fail_addr)

if simgr.found:
    solution_state = simgr.found[0]
    print(solution_state.posix.dumps(0))  # stdin that reaches win
```

---

## Deobfuscation

```bash
# Python bytecode (.pyc)
pip install uncompyle6
uncompyle6 binary.pyc > source.py

# Java .class
javap -c Binary.class   # Bytecode
# Or: jadx-gui for decompiled Java

# .NET / C#
ilspy Binary.exe    # ILSpy (Windows/Mono)
dotnet-reflect      # Or dotPeek

# Lua bytecode
luadec binary.luac

# Go binary
# Ghidra with Go plugin, or IDA
```

---

## 🔗 Continue to...

- [[Ghidra-Guide]] — Ghidra deep dive
- [[GDB-Cheatsheet]] — GDB reference
- [[../05-Pwn/Pwn-Master]] — Exploit what you reversed
- [[../10-Methodology/CTF-Methodology]] — Workflow
