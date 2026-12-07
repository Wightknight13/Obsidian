`**dirb** commands specifically focused on finding hidden pages, admin panels, and login screens.



````markdown
# DIRB Reference Guide

`dirb` is a classic web content scanner. It launches a dictionary-based attack against a web server and analyzes the response codes to find hidden directories and files.

---

## 1. Standard Directory Search (The Basics)

Use this for an initial pass to map out the basic directory structure of the target website.

### Command:
```bash
dirb [http://10.129.43.20/](http://10.129.43.20/)
````

### Description:

- Scans the root web directory using `dirb`'s default built-in wordlist (`common.txt`).
    
- It automatically looks for directories and will recursively scan into any subdirectories it discovers.
    

## 2. Searching for Hidden Pages (Specific Extensions)

Web administrators often leave hidden setup scripts, backups, or configuration pages (like `config.php`, `login.html`, or `hidden.txt`).

### Command:

```bash
dirb [http://10.129.43.20/](http://10.129.43.20/) -X .php,.txt,.html,.bak
```

### Description:

- `-X`**-X**: Tells `dirb` to append specific file extensions to every single word in the wordlist.
    
- If the wordlist contains `admin`, it will test `admin.php`, `admin.txt`, `admin.html`, and `admin.bak`. Excellent for finding forgotten backup files.
    

## 3. Targeted Hunting for Login Panels (Custom Wordlists)

The default wordlist is great for general folders, but to find obscure login portals, administrative interfaces, or secret dashboards, you need a larger, targeted wordlist.

### Command:

```bash
dirb [http://10.129.43.20/](http://10.129.43.20/) /usr/share/wordlists/dirb/big.txt
```

### Description:

- Swaps the default wordlist for a much larger one (`big.txt`).
    
- **Kali Tip:** For even better results finding login portals, replace the path with a SecLists wordlist specifically meant for interfaces: `/usr/share/seclists/Discovery/Web-Content/Administration-Web-Interfaces.txt`
    

## 4. Bypassing Noise (Ignoring Specific Status Codes)

Sometimes servers are configured to return a custom `200 OK` page or a `403 Forbidden` error for absolutely everything, which floods your terminal with useless alerts.

### Command:

```bash
dirb [http://10.129.43.20/](http://10.129.43.20/) -N 403
```

### Description:

- `-N`**-N**: Ignores responses that return a specific HTTP status code.
    
- In this example, it completely hides any pages that return `403 Forbidden`, allowing you to only see pages you can actually open (like `200 OK`).
    

## 5. Stealth & Speed Control (Adding Delays)

Aggressive scanning can crash fragile CTF web apps or trigger automated firewalls that block your IP address.

### Command:

```bash
dirb [http://10.129.43.20/](http://10.129.43.20/) -z 100
```

### Description:

- `-z`**-z**: Adds a delay in milliseconds between every single request.
    
- Setting `-z 100` forces `dirb` to pause for 0.1 seconds before sending the next request, making the scan much more stable and slightly stealthier.