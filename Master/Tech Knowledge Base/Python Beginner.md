
**1. Variables (The Boxes)**  
Right now, your code just prints text and forgets it. Variables allow your program to remember things. Think of a variable as a labeled storage box.  

```python
# Storing a name in a variable called 'user_name'user_name = "Alex"# Using that variable laterprint("Hello, " + user_name)
```

  
**2. Data Types (The Labels on the Boxes)**  
Python needs to know what _kind_ of data you are putting inside those boxes, because it treats numbers and text differently. You should learn the big four:  

- **Strings (str):** Text wrapped in quotes, like `"Hello"`.  
    
- **Integers (int):** Whole numbers, like `42` or `-7`.  
    
- **Floats (float):** Decimals, like `3.14`.  
    
- **Booleans (bool):** True or False statements (`True` / `False`).  
    

**3. Input (Talking to your Program)**  
Instead of hardcoding everything, you want to make your program interactive. The `input()` function lets the user type something into the terminal.  

```python
# Ask the user a questionfavorite_food = input("What is your favorite food? ")# Print a responseprint("Mmm, I love " + favorite_food + " too!")
```

  
**4. Conditionals / If-Statements (Making Decisions)**  
This is where code starts to feel like magic. You can tell Python to do one thing if a condition is true, and something completely different if it is false.  

```python
age = 18if age >= 18:    print("You are old enough to vote!")else:    print("You are too young to vote.")
```

  
**Your First Project Challenge: "The Greeter"**  
Don't just read about these; try to build something right now in VS Code!  
Combine everything above into a small script. Write a program that:  

1. Asks for the user's name.  
    
2. Asks for their birth year.  
    
3. Calculates their approximate age (2026 minus their birth year).  
    
4. Uses an `if` statement to print a custom message based on how old they are (e.g., if they are over 20, say "Wow, you're wise!", otherwise say "You're young!").  
    

Validation in coding

It is the difference between a program that works perfectly when people behave, and a program that is bulletproof when people try to break it.  
To do this, we need to introduce Conditionals (`if` and `else` statements). Think of them like a fork in the road. If the user tells the truth, go left; if the user lies, go right.  

**Step 1: The Logical Check**  
If the current year is 2026, a birth year cannot be in the future (like `2030`), and it probably shouldn't be over 120 years ago (like `1800`).  
Let's look at how we can add a gatekeeper to your code:  

```python
# Ask for year of birthbirth_year = input("Enter your year of birth: ")birth_year_num = int(birth_year)

# The Gatekeeper Check

if birth_year_num > 2026:    
print("Hold on a second... you haven't even been born yet!")    

elif birth_year_num < 1900:    

print("Wow, over 126 years old? You might be a vampire.")    

else:    # If they pass the checks, do the normal math    

real_age = 2026 - birth_year_num    

print(f"Well {name}, that makes you {real_age} years old!")
```

  
**What are** `elif` **and** `else`**?**  

- **if**: This is your first check. "Is the year greater than 2026?"  
    
- **elif**: Short for "Else If". If the first check wasn't true, Python checks this next one. "Okay, is the year less than 1900?"  
    
- **else**: This is the safety net. If _none_ of the fake traps were triggered, Python runs this block because the data must be safe.  
    

**Try incorporating this into your script!**  
Open your script in VS Code and try inserting the `if / elif / else` block right after you convert the age into a number. Take extra care with the indentation (the spaces before the code inside the blocks)—Python uses those spaces to know which code belongs to which choice!  
Give it a run and try to break it by typing `2500` or `1200`. Does it catch you?