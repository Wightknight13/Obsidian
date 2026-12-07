
To use `gobuster` to find hidden directories or files on a website, the standard command uses the `dir` mode.

### The Basic Command

```bash
gobuster dir -u http://<target-url> -w /usr/share/wordlists/dirb/common.txt
```

### Breakdown of the command:

- `dir`: Tells Gobuster to use directory/file brute-forcing mode.
    
- -u http://: The target website you are scanning.
    
- `-w /usr/share/wordlists/...`: The path to the wordlist containing potential directory/file names.
    

### Common Useful Flags

To make your scan more effective, you will often want to add these additional flags:

- -t : Sets the number of threads (speed). The default is 10, but -t 50 is common for faster results.
    
- -x : Used to look for specific file types (e.g., -x php,html,txt).
    
- -o : Saves the output to a text file for later analysis.
    
- `-k`: Skips SSL certificate verification (useful if the site has an invalid or self-signed certificate).
    

**Example of a more advanced command:**

```bash
gobuster dir -u http://10.10.10.10 -w /usr/share/wordlists/dirbuster/directory-list-2.3-small.txt -t 30 -x php,html -o results.txt
```

### Important Note

Always ensure you have explicit permission to scan a website. Running Gobuster against a target you do not own or have authorization to test is unauthorized and often illegal.

If you are using this for a CTF (Capture The Flag) platform like TryHackMe or HackTheBox, ensure your VPN connection is active before running the command. Do you need help verifying your VPN status before you begin your scan?


gobuster vhost -u http://thetoppers.htb -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt --append-domain


Add to host file: ```
```
echo "10.129.227.248 s3.thetoppers.htb" | sudo tee -a /etc/hosts```



