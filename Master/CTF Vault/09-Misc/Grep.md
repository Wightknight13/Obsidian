Absolutely, Chris — here is the **entire thing combined into one clean, ready‑to‑paste** `.md` **file**, formatted exactly the way you’d want it in your Obsidian vault.

---

# **🛠️ Linux Grep & Sed Quick Reference**

_A fast, practical cheat‑sheet for CTFs, pentesting, log triage, and data cleanup._

---

## **🔍 Searching With `grep`**

### **Case‑insensitive search for “password”**

```bash
grep -i "password" filename.txt
```

### **Show 2 lines after the match**

```bash
grep -i "password" -A 2 filename.txt
```

### **Show 2 lines before the match**

```bash
grep -i "password" -B 2 filename.txt
```

### **Show 2 lines before and after**

```bash
grep -i "password" -C 2 filename.txt
```

### **Recursive search in a directory**

```bash
grep -Ri "password" /path/to/dir
```

### **Extract only the matching part (useful for IPs, hashes, emails)**

```bash
grep -oE 'pattern' file.txt
```

---

## **🧹 Fixing IP Address Formatting With `sed`**

### **Replace `-` with `.` in a list of IPs**

```bash
sed 's/-/./g' ips.txt > fixed.txt
```

**In‑place edit:**

```bash
sed -i 's/-/./g' ips.txt
```

---

## **🧽 Removing Quotes From IP Addresses**

If your file contains:

```
"192.168.0.1"
"10.10.10.5"
```

Remove all double quotes:

```bash
sed -i 's/"//g' ips.txt
```

---

## **🔧 Fix Double Dots in IPs (e.g., `192.168..10`)**

```bash
sed -i 's/\.\./\./g' ips.txt
```

---

## **🧩 Remove Everything Before the First Digit**

Useful when lines contain prefixes, labels, or junk:

```bash
sed -i 's/^[^0-9]*//g' ips.txt
```

---

## **🎯 Extract Only Valid IP Addresses From a Messy File**

```bash
grep -oE '([0-9]{1,3}\.){3}[0-9]{1,3}' file.txt
```

---

## **🛠 Bonus: Validate IPs (simple sanity check)**

```bash
grep -E '^([0-9]{1,3}\.){3}[0-9]{1,3}$' ips.txt
```

---

If you want, I can expand this into a **full Linux text‑processing mega‑cheatsheet** (grep, sed, awk, cut, sort, uniq) formatted for Obsidian.