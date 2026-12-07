copy-paste one-liners you run immediately on whatever asset you're given. Let me make them concrete with your examples.

---

**Given a file called `auth.log`**

bash

```bash
file auth.log
```

Tells you what the file actually _is_ — ASCII text, ELF binary, JPEG, etc. Don't trust the extension.

bash

```bash
strings auth.log | grep -iE "HTB\{|flag\{|password|correct"
```

Dumps all printable strings from the file and filters for common flag formats or interesting keywords. Even on a real log file, sometimes the flag is just... sitting there in plaintext.

bash

```bash
exiftool auth.log
```

Reads metadata — creation time, author, software, GPS data if it's an image. Logs won't have much, but images/PDFs often hide flags here.

bash

```bash
binwalk auth.log
```

Scans for embedded files or hidden data — checks if a PNG is secretly hiding a ZIP inside it (steganography). Again, low yield on a real log, but costs you nothing to run.

**So in practice you'd just paste this and hit enter:**

bash

```bash
file auth.log; strings auth.log | grep -iE "HTB\{|flag\{|password|correct"; exiftool auth.log; binwalk auth.log
```

Four tools, one line, 10 seconds.

---

**Given a URL like `http://xyz.com`**

bash

```bash
curl -sIL http://xyz.com
```

`-I` fetches headers only, `-L` follows redirects, `-s` suppresses noise. You're looking at the server banner (`Apache/2.4.49` = instant CVE lookup), cookies without `HttpOnly`, unusual headers, what it redirects to.

bash

```bash
curl -s http://xyz.com/robots.txt
```

`robots.txt` tells search engines what _not_ to index — which in CTFs is basically a signpost saying "flag this way". Common finds: `/admin`, `/backup`, `/secret`.

bash

```bash
gobuster dir -u http://xyz.com -w /usr/share/wordlists/dirb/common.txt &
```

Brute-forces directory and file names in the background (`&`) while you do other things. Finds `/admin`, `/login`, `/.git`, `/backup.zip` etc. that aren't linked anywhere.

**Combined:**

bash

```bash
curl -sIL http://xyz.com; curl -s http://xyz.com/robots.txt; gobuster dir -u http://xyz.com -w /usr/share/wordlists/dirb/common.txt
```

---

The logic is: **run everything that's fast and non-destructive before you start thinking**. You'd be surprised how often a CTF flag is in `exiftool` output or `robots.txt` and people spend 2 hours overthinking it.

github.com/CommodoreAlex/Digital-Forensics