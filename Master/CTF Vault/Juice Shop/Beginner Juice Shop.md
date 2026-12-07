# OWASP Juice Shop — Beginner Walkthrough

## Learn as you hack — every solution explained

> Run Juice Shop at `http://localhost:3000` This guide assumes you're new to web hacking. Every challenge explains _why_ it works, not just _what_ to type.

---

## First — What Even Is Juice Shop?

Juice Shop is a fake online shop built with _deliberate_ security flaws. It's the most popular web hacking practice lab in the world. Every vulnerability you find here maps to real bugs found in real websites.

The challenges are rated 1–6 stars. This guide covers 1–2 star challenges only.

---

## Step 1: Find the Hidden Score Board (★☆☆☆☆)

**Go to:** `http://localhost:3000/#/score-board`

That's it. Just navigate there. You've solved your first challenge.

**Why this is a challenge:** The score board link is hidden from the navigation menu. In real apps, developers sometimes hide admin panels or debug pages by just not linking to them — but they're still accessible if you know the URL. This is called **security through obscurity** and it's not real security.

**Lesson:** Always try guessing URLs directly. Common ones to try on real targets: `/admin`, `/dashboard`, `/debug`, `/test`, `/backup`.

Keep this tab open — it tracks everything you solve.

---

## Step 2: View Another User's Basket (★★☆☆☆)

**Go to:** Log in first (create an account if you haven't), then add something to your basket.

Your basket URL will look like: `http://localhost:3000/#/basket`

Now open the Network tab in DevTools (F12 → Network), click around your basket, and watch the requests. You'll see a request to:

```
GET /rest/basket/1
```

The `1` is your user ID. Change it to `2`:

```
GET /rest/basket/2
```

Do this in Burp or just visit: `http://localhost:3000/rest/basket/2` directly in your browser.

**Why this works:** The server doesn't check whether _you_ own basket number 2 — it just fetches whatever ID you ask for. This is called **Insecure Direct Object Reference (IDOR)**.

**Lesson:** Any time you see a number in a URL or request (`/user/1`, `/order/42`, `/invoice/7`), try changing it. If the server returns someone else's data, that's IDOR — one of the most common real-world bugs.

---

## Step 3: DOM XSS in the Search Bar (★☆☆☆☆)

**Go to:** The search bar at the top of the page

**Type this in and hit enter:**

```
<iframe src="javascript:alert(`xss`)">
```

A popup should appear saying `xss`.

**What just happened — explained simply:**

Normally the search bar is meant to take text like "apple" and show you apple products. Instead you typed HTML code, and the website put that code directly into the page without checking what it was. The browser then _ran_ it.

This is called **Cross-Site Scripting (XSS)**. The name is confusing — just think of it as "I injected code into the page and the browser ran it."

**Why does this matter?** In a real attack, instead of `alert('xss')` you'd use code that steals the victim's session cookie and sends it to you — which is exactly what the admin-bot challenge you did was about.

**Lesson:** Any place a website reflects your input back onto the page is potentially vulnerable to XSS. Always test with `<script>alert(1)</script>` or the iframe variant above.

---

## Step 4: Log In as Admin Using SQL Injection (★★☆☆☆)

**Go to:** `http://localhost:3000/#/login`

**In the email field, type:**

```
' OR 1=1--
```

**Password:** anything at all (it won't matter)

Click log in. You're now the admin.

**What just happened — explained simply:**

The login form takes your email and password and builds a database query behind the scenes that looks like this:

```sql
SELECT * FROM Users WHERE email = 'YOUR_INPUT' AND password = 'YOUR_PASSWORD'
```

Normally with email `chris@email.com` it becomes:

```sql
SELECT * FROM Users WHERE email = 'chris@email.com' AND password = 'abc123'
```

But when you type `' OR 1=1--` it becomes:

```sql
SELECT * FROM Users WHERE email = '' OR 1=1--' AND password = '...'
```

Breaking that down:

- The `'` closes the email string early
- `OR 1=1` is always true, so every user in the database matches
- `--` is a SQL comment — it makes the database ignore everything after it, including the password check

The database returns the first matching user — which is the admin account.

**Lesson:** Any login form that builds SQL queries from user input without "parameterising" them is vulnerable. This is one of the oldest and most dangerous web vulnerabilities — it can bypass authentication entirely and dump entire databases.

---

## Step 5: Access the Admin Page (★★☆☆☆)

**While logged in as admin (from Step 4):**

Go to: `http://localhost:3000/#/administration`

You'll see a page showing all registered users and all product reviews — information no regular user should see.

**Why this works:** The administration page just checks "are you logged in as admin?" but the only way to _get_ to it was supposed to be a hidden link in the UI. Since you're now logged in as admin via SQLi, you pass the check.

**Lesson:** Access control needs to be enforced on the _server_, not just by hiding links in the UI.

---

## Step 6: View Someone Else's Confidential Document (★☆☆☆☆)

**Go to:** `http://localhost:3000/#/about`

Scroll down. You'll see a link to "terms of use." Click it and look at the URL. It'll be something like:

```
http://localhost:3000/ftp/legal.md
```

Now try browsing the FTP folder directly:

```
http://localhost:3000/ftp/
```

You'll see a directory listing of files. One of them is `acquisitions.md` — a confidential document. Click it and download it.

**Why this works:** The web server is serving an `/ftp/` directory with directory listing enabled, and there's no access control on the files inside. Anyone who knows (or guesses) the path can download them.

**Lesson:** Directory listing should always be disabled on production web servers. Sensitive files should never sit in a publicly accessible folder — even if they're not directly linked.

---

## Step 7: Give Yourself a Zero-Cost Order (★★★☆☆)

This one's slightly more advanced but a good introduction to request tampering.

**Steps:**

1. Log in (any account)
2. Add something to your basket
3. Open Burp Suite and turn on intercept
4. Go to your basket and click checkout
5. Burp will catch the request — look for the quantity or price fields
6. Change the quantity to a negative number e.g. `-100`
7. Forward the request

The negative quantity reduces your total, potentially to zero or below.

**Why this works:** The server trusts whatever quantity value you send. It doesn't validate that quantities must be positive. Client-side validation (if any) is easily bypassed by intercepting the request.

**Lesson:** Never trust data sent from the client. Every input must be validated _server-side_.

---

## Step 8: Post a Review as Another User (★★★☆☆)

**Steps:**

1. Log in and go to any product
2. Open Burp Suite and write a review
3. Intercept the POST request when you submit it
4. Look for your email address in the request body
5. Change it to `admin@juice-sh.op`
6. Forward the request

The review will appear as if the admin wrote it.

**Why this works:** The server accepts the `author` field from the client request instead of reading it from your session. It trusts you to tell it who you are.

**Lesson:** User identity should always come from the server-side session, never from client-supplied input.

---

## Recap — What You've Learned

|Challenge|Vulnerability|One-Line Lesson|
|---|---|---|
|Score board|Security through obscurity|Hidden ≠ protected|
|Basket IDOR|Insecure Direct Object Reference|Change the ID in the URL|
|DOM XSS|Cross-Site Scripting|Input reflected into page without sanitisation|
|Admin SQLi login|SQL Injection|User input injected into database query|
|Admin page access|Broken Access Control|Server must enforce access, not just the UI|
|FTP directory|Sensitive data exposure|Directory listing + no access control|
|Zero-cost order|Input validation failure|Server must validate all client data|
|Fake review author|Broken object-level auth|Identity must come from session, not input|

---

## What to Do Next

Once these feel comfortable:

1. **Try the 3-star challenges** — specifically the stored XSS (product reviews) and the SQL injection that dumps the user table
2. **Start using Burp Suite for everything** — even on these beginner challenges, intercept every request and read what's being sent. That habit is what separates good hackers from great ones
3. **Look up the OWASP Top 10** — every challenge in Juice Shop maps to one of the top 10 most common web vulnerabilities in the real world

---

## Useful Burp Tips for Juice Shop

```
Proxy → Intercept → On
Browse the site
Every request is now visible and editable before it reaches the server
```

- **Repeater** — send the same request multiple times with tweaks (great for SQLi and IDOR)
- **Decoder** — base64/URL decode values you find in requests
- **Inspector** — right-click any request → Send to Repeater

---

_All vulnerabilities here are intentional. Juice Shop is a legal practice environment — never use these techniques on sites you don't own or have permission to test._