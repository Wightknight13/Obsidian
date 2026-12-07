# ffuf (Fuzz Faster U Fool) Reference Guide

`ffuf` is a fast web fuzzer written in Go designed for discovering hidden elements within web applications and servers by substituting a keyword (`FUZZ`) with entries from a wordlist.

---

## 1. Finding Hidden Directories (Directory Busting)

Directory busting identifies hidden folders (e.g., `/admin`, `/backup`, `/config`) on a target server.

### Basic Command
```bash
ffuf -u http://<TARGET_IP>:<PORT>/FUZZ -w /usr/share/wordlists/dirb/common.txt ```

**Options Breakdown**  

- `-u`: Specifies the target URL. The keyword `FUZZ` indicates where the wordlist entries will be injected.  
    
- `-w`: Specifies the absolute path to the wordlist file.  
    

**2. Finding Hidden Files (Extension Fuzzing)**  
Extension fuzzing searches for specific filenames with designated extensions (e.g., `.php`, `.txt`, `.html`, `.bak`) within a directory.  
**Command Syntax**  

```bash
ffuf -u http://<TARGET_IP>:<PORT>/FUZZ -w /usr/share/wordlists/dirb/common.txt -e .php,.txt,.html,.bak
```

  
**Options Breakdown**  

- `-e`: A comma-separated list of file extensions appended to each wordlist entry during execution.  
    

**3. Controlling Output: Filtering and Matching**  
Web servers may return standard responses or custom error pages that skew results. Filtering flags exclude repetitive noise, while matching flags display only relevant discoveries.  
**Filtering Responses (Hide Common Noise)**  

- `-fc`: Filters specific HTTP status codes (e.g., `-fc 404,500`).  
    
- `-fs`: Filters specific response sizes in bytes (e.g., `-fs 245`).

  

```bash
ffuf -u http://<TARGET_IP>:<PORT>/FUZZ -w /usr/share/wordlists/dirb/common.txt -fc 404,500
```

  
**Matching Responses (Explicit Display)**  

- `-mc`: Matches and displays only specified HTTP status codes (e.g., `-mc 200,301,302`).  
    

**4. Fuzzing GET Parameters**  
Parameter fuzzing discovers input parameter names within a query string (e.g., `?page=` or `?file=`) by testing different names against a static test value.  
**Command Syntax**  

```bash
ffuf -u http://<TARGET_IP>:<PORT>/report?FUZZ=test -w /usr/share/wordlists/dirb/common.txt -fs 0
```

  
**5. Subdomain and Virtual Host (vhost) Fuzzing**  
Subdomain/vhost fuzzing targets the `Host` header of an HTTP request rather than the URL path. This allows the identification of routing variations configured on the server.  
**Command Syntax**  

```bash
ffuf -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt -u http://<TARGET_IP>:<PORT>/ -H "Host: FUZZ.target.htb"
```

  
**Handling Catch-All Configurations (Response Size Filtering)**  
Many web servers use a default configuration or a catch-all page for non-existent subdomains, returning the same page size and status code for all invalid entries.  
To identify valid subdomains:  

1. Run the fuzzing command briefly and observe the uniform response size (e.g., `Size: 1452`).  
    
2. Supplement the command with the `-fs` flag to exclude that specific response size from the output:

  

```bash
ffuf -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt -u http://<TARGET_IP>:<PORT>/ -H "Host: FUZZ.target.htb" -fs 1452
```

  
**Optimization Practices**  
**Performance Tuning**  
`ffuf` defaults to 40 concurrent threads. For specific environments, resource constraints, or rate limits, adjust the execution speed:  

- `-t <number>`: Sets the number of concurrent threads (e.g., `-t 10`).  
    
- `-p <seconds>`: Introduces a delay between individual requests (e.g., `-p 0.1`).  
    

**Wordlist Management (SecLists)**  
SecLists provides curated collections for multiple web enumeration scenarios.  
Installation syntax for Debian-based systems:  

```bash
sudo apt install seclists
```

  
Standard directory location: `/usr/share/seclists/Discovery/Web-Content/`