@title Python: dictionaries and files
@level Grade 10 · Informatics · Computer science
## intro
Imagine a phone book: you look up a **name** and immediately find the **number**, without reading every page. Python has a data structure that works exactly like this — the **dictionary**. And when a program closes, everything in its variables disappears; to keep marks, scores or settings until next time, a program must save them in a **file**. Dictionaries and files together let you write useful programs: a word counter, a class gradebook, a vocabulary trainer or a simple contact list. In this lesson you will learn how to create and change dictionaries, loop through them, count with them, and read and write text files safely.
## objectives
- Create dictionaries and access values by key.
- Add, change and delete dictionary entries and loop through them.
- Use a dictionary to count occurrences.
- Open, read and write text files using different modes.
- Combine files and dictionaries to process data.
## explanation
**1. What is a dictionary?** A **dictionary** (`dict`) stores data as **key–value pairs** inside curly braces: `capitals = {"Azerbaijan": "Baku", "Georgia": "Tbilisi", "Türkiye": "Ankara"}`. Each **key** is followed by a colon and its **value**. Unlike a list, where elements are found by their position (0, 1, 2…), a dictionary finds a value by its **key**: `capitals["Georgia"]` gives `"Tbilisi"`. Keys must be **unique** and **immutable** (strings, numbers, tuples); values can be anything, even lists or other dictionaries. Since Python 3.7 dictionaries keep the order in which items were added. An empty dictionary is `{}`, and `len(d)` gives the number of pairs.

**2. Accessing and changing values.** `d[key]` returns the value, but raises a **KeyError** if the key does not exist. The safer method `d.get(key)` returns `None`, and `d.get(key, 0)` returns a **default** value instead. The operator `in` checks whether a key exists: `if "Iran" in capitals:`. Assigning `d[key] = value` **adds** a new pair or **replaces** the value of an existing key: `capitals["Iran"] = "Tehran"`. To delete a pair use `del d[key]` or `d.pop(key)`, which also returns the removed value. Dictionaries are **mutable**, like lists.

**3. Looping through a dictionary.** A `for` loop over a dictionary goes through its **keys**: `for country in capitals: print(country)`. `d.values()` gives only the values, and `d.items()` gives **pairs**, which can be unpacked into two variables: `for country, city in capitals.items(): print(country, "→", city)`. `d.keys()` returns the keys. To print in alphabetical order, use `sorted(d)`. A list of dictionaries is a common way to store records: `students = [{"name": "Aysel", "mark": 5}, {"name": "Murad", "mark": 4}]`.

**4. Counting with a dictionary.** A classic task is counting how often each item appears. Start with an empty dictionary and, for each item, increase its counter: `counts = {}` then `for w in words: counts[w] = counts.get(w, 0) + 1`. For the words *“the cat and the dog”* the result is `{"the": 2, "cat": 1, "and": 1, "dog": 1}`. To find the most frequent item: `best = max(counts, key=counts.get)`. The same idea counts letters, votes, marks or visits to a website.

**5. Files: opening and writing.** A **text file** stores characters permanently on a disk. The function `open(name, mode)` opens a file; the main **modes** are `"r"` — **read** (the default; error if the file does not exist), `"w"` — **write** (creates the file or **erases** its old content) and `"a"` — **append** (adds to the end). The safest form uses **with**, which **closes the file automatically** even if an error occurs: `with open("marks.txt", "w") as f: f.write("Aysel 5\n")`. The method `write()` accepts only strings, so numbers must be converted with `str()`, and `"\n"` must be added to start a new line. Adding `encoding="utf-8"` ensures letters such as *ə, ş, ğ* are saved correctly.

**6. Reading files and processing data.** `f.read()` returns the whole file as one string; `f.readlines()` returns a list of lines; and the simplest way is a loop: `for line in f:` reads one line at a time. Each line ends with `"\n"`, so use `line.strip()` to remove it and `line.split()` to divide it into parts. Example — reading marks into a dictionary: `with open("marks.txt", encoding="utf-8") as f:` then `for line in f: name, mark = line.split()` and `marks[name] = int(mark)`. Text read from a file is always a **string** and must be converted to `int` or `float` for calculations. If the file may be missing, `try` / `except FileNotFoundError` prevents the program from crashing. **CSV** files store tables as lines of comma-separated values and can be processed in the same way.
## concepts
- A dictionary stores key–value pairs; values are found by key, not by position.
- Keys are unique and immutable; `d.get(key, default)` avoids KeyError.
- `d[key] = value` adds or changes; `del` and `pop` delete.
- Loops: `for k in d`, `d.values()`, `d.items()`.
- Files: modes "r", "w", "a"; `with` closes the file automatically.
- Data read from a file is text: strip, split and convert it.
## terms
Dictionary (lüğət) :: a Python data structure that stores key–value pairs.
Key (açar) :: the unique label used to find a value in a dictionary.
Value (dəyər) :: the data associated with a key.
File mode (fayl rejimi) :: the way a file is opened: read, write or append.
Append (əlavə etmək) :: to add data to the end of a file without erasing it.
Encoding (kodlaşdırma) :: the rule for turning characters into bytes, such as UTF-8.
## definitions
Dictionary :: a mutable Python collection of key–value pairs written in curly braces, in which each unique, immutable key is used to store and quickly retrieve its value; dictionaries are used for lookups, counting and storing records, and are often filled with data read from files.
## steps
1. Open the file with `with open(name, mode, encoding="utf-8") as f`.
2. Read it line by line with `for line in f`.
3. Clean and divide each line with `strip()` and `split()`.
4. Convert numbers with `int()` or `float()`.
5. Store or count the data in a dictionary.
6. Write the results with mode "w" or "a", converting numbers to strings.
## examples
- `ages = {"Aysel": 16, "Murad": 15}`; `ages["Aysel"]` → **16**.
- `ages.get("Leyla", 0)` → **0** (no error).
- `for name, age in ages.items(): print(name, age)`.
- `with open("log.txt", "a") as f: f.write("Start\n")` adds a line to the end.
- `"Aysel 5\n".strip().split()` → **["Aysel", "5"]**.
## applications
Dictionaries and files are used in almost every real program: settings and translations of apps are stored as key–value pairs, websites exchange data in JSON format (which looks like Python dictionaries), school systems keep gradebooks in files, and data scientists read large CSV files to count and analyse information.
## formulas
$$ d[key] = value || add or change a pair
$$ counts[x] = counts.get(x, 0) + 1 || counting pattern
$$ with open(name, mode) as f || "r" read, "w" write, "a" append
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Dictionary: key to value pairs; curly braces; keys are unique. Access: d[key]; d.get(key, default); key in d. Change: d[key] = value; del d[key]; pop. Loops: for k in d; d.items(); d.values(). Files: open(name, mode); modes r, w, a; with closes the file. Reading: read(); for line in f; strip and split." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Python: dictionaries and files</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Dictionary</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">key → value</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">{ } braces</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">unique keys</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Access</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d[key]</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d.get(key, 0)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">key in d</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Change</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d[key] = value</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">del d[key]</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">d.pop(key)</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Loops</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">for k in d</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d.items()</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">d.values()</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Files</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">open(name, mode)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">"r" / "w" / "a"</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">with … as f</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Reading</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f.read()</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">for line in f</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">strip(), split()</text></svg><figcaption>A dictionary stores key–value pairs for fast lookup, and files let a program save data and read it again after it finishes.</figcaption></figure>
## mistakes
- Accessing a missing key with `d[key]` and getting KeyError — use `get` or check with `in`.
- Opening an existing file in mode "w" and accidentally erasing its contents.
- Forgetting that `write()` needs a string and does not add a new line automatically.
- Doing arithmetic on text read from a file without converting it to a number.
- Using a list as a dictionary key — keys must be immutable.
## memorize
- `{key: value}` — dictionary.
- `get(key, default)` — safe access.
- `items()` — key and value together.
- "r", "w", "a" — read, write, append.
- `with` closes the file.
## connections
This lesson builds on **Python: strings and lists**, **Lists and loops**, **Functions**, **Variables and data types** and **Databases: tables and queries**.
## advanced
**JSON.** The `json` module saves a dictionary to a file with `json.dump(d, f)` and loads it with `json.load(f)`, keeping numbers and nested structures.

**Speed.** Looking up a key in a dictionary takes almost the same time however large it is, because Python uses a **hash table**; searching a list grows slower as the list gets longer.
## summary
A dictionary stores key–value pairs in curly braces and finds values by their unique, immutable keys rather than by position. Values are read with square brackets or with the safer `get` method, added or changed by assignment and removed with `del` or `pop`; loops can go through keys, values or pairs with `items()`. A common pattern counts occurrences with `counts[x] = counts.get(x, 0) + 1`. Files keep data after a program ends: `open` uses the modes read, write and append, and the `with` statement closes the file automatically. Text read from a file must be stripped, split and converted to numbers before calculations, and writing requires strings with explicit new lines. Together, dictionaries and files let programs store, look up and analyse real data.
## revision
- What is a dictionary?
- Accessing and changing values.
- Looping through a dictionary.
- Counting with a dictionary.
- Files: opening and writing.
- Reading files and processing data.
## practice
For `d = {"a": 1, "b": 2}`, what is `d.get("c", 0)`? :: **0**
What does mode "a" do when opening a file? :: **Opens it for appending — adds to the end without erasing.**
Write code that prints every key and value of `d`. :: **for k, v in d.items(): print(k, v)**
What is `len({"x": 5, "y": 7, "z": 9})`? :: **3**
## mcq
Which brackets create a dictionary? | [ ] | *{ } | ( ) | < > || Syntax.
`d["x"]` for a missing key causes… | None | *KeyError | 0 | an empty string || Access.
Which mode erases an existing file? | "r" | *"w" | "a" | "rb" || Modes.
`d.items()` returns… | only keys | *key–value pairs | only values | the length || Loops.
## written
Write a program that counts how many times each letter appears in a word. :: **`counts = {}` then `for ch in word: counts[ch] = counts.get(ch, 0) + 1` then `print(counts)` — for each letter the counter starts at 0 through `get` and increases by 1.**
Explain why `with open(...)` is better than calling `open` and `close` yourself. :: **`with` closes the file automatically when the block ends, even if an error happens, so data is saved correctly and the file is not left open; the code is also shorter.**
## assessment
A dictionary finds a value by its… | position | *key | length | type || Dictionaries.
`counts.get(x, 0) + 1` is used for… | sorting | *counting | deleting | opening files || Counting.
Which of these can be a dictionary key? | a list | *a string | another dictionary | a set || Keys.
The default file mode of `open` is… | "w" | *"r" | "a" | "b" || Modes.
`for line in f:` gives each line… | as a number | *as a string ending with a new line | as a list | without characters || Reading.
`del d["a"]`… | adds key "a" | *removes key "a" and its value | renames "a" | clears the whole dictionary || Changing.
## sources
- Python Software Foundation — The Python Tutorial: Dictionaries; Reading and Writing Files (docs.python.org).
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 10.
- W3Schools — Python Dictionaries and File Handling (w3schools.com).
