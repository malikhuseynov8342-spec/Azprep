@title Number systems: binary
@level Grade 7 · Informatics · Programming basics
## intro
Photos, music, games, this text — inside a computer everything is stored as long rows of just two digits: **0** and **1**. This is the **binary number system**. Why only two digits? Because the tiny switches in a processor, transistors, have two states: **off** and **on**. In this lesson you will learn how the binary system works, how to convert numbers between binary and decimal, and what bits and bytes are.
## objectives
- Explain what a number system and its base are.
- Explain why computers use the binary system.
- Convert a binary number to decimal.
- Convert a decimal number to binary.
- Explain what a bit and a byte are.
## explanation
**1. Number systems.** In the **decimal** system we use ten digits (0–9) and the places are worth 1, 10, 100, 1000 … — each place is **10 times** the one to its right. The number of digits is the **base**: decimal has base 10. The **binary** system has base **2** and only two digits: 0 and 1.

**2. Why binary?** Electronic circuits work most reliably with two clear states: current flows or not, a transistor is on or off, a disc point is magnetised or not. One binary digit is called a **bit** (binary digit).

**3. Place values.** In binary each place is worth **2 times** the place to its right: … 128, 64, 32, 16, 8, 4, 2, 1. To show which system a number is in we can write the base below: 1011₂ is binary, 1011₁₀ is decimal.

**4. Binary → decimal.** Write the place values above the digits and **add** the values where there is a 1. Example: 1011₂ → places 8, 4, 2, 1 → 8 + 0 + 2 + 1 = **11**. Another: 110010₂ = 32 + 16 + 2 = **50**.

**5. Decimal → binary.** **Divide by 2** again and again and write down the **remainders**; then read the remainders **from bottom to top**. Example: 13 ÷ 2 = 6 r **1**; 6 ÷ 2 = 3 r **0**; 3 ÷ 2 = 1 r **1**; 1 ÷ 2 = 0 r **1** → 13 = **1101₂**. Check: 8 + 4 + 1 = 13.

**6. Bits and bytes.** **8 bits = 1 byte**. One byte can store 2⁸ = **256** different values, from 0 (00000000) to 255 (11111111). Larger units: 1 kilobyte (KB) ≈ 1000 bytes, 1 megabyte (MB) ≈ 1 million bytes, 1 gigabyte (GB) ≈ 1 billion bytes. (Exactly, computers often use 1024 instead of 1000.)
## concepts
- Base: number of digits.
- Binary: base 2, digits 0 and 1.
- Places: 1, 2, 4, 8, 16 …
- Bin → dec: add place values.
- Dec → bin: divide by 2, remainders bottom to top.
- 8 bits = 1 byte = 256 values.
## terms
Number system (say sistemi) :: a way of writing numbers with a set of digits.
Base (əsas) :: the number of digits a number system uses.
Binary (ikilik) :: the number system with base 2.
Bit (bit) :: one binary digit, 0 or 1; the smallest unit of information.
Byte (bayt) :: a group of 8 bits.
Place value (mərtəbə qiyməti) :: the value of a digit because of its position.
## definitions
Binary number system :: a positional number system with base 2 that uses only the digits 0 and 1, where each place is worth twice the place to its right (1, 2, 4, 8, 16 …); computers use it because their circuits have two states; a binary number is converted to decimal by adding the place values of its ones and a decimal number is converted to binary by repeated division by 2, reading the remainders from bottom to top; one binary digit is a bit and 8 bits make a byte.
## steps
1. Decide the direction: binary → decimal or decimal → binary.
2. For bin → dec, write 1, 2, 4, 8 … from right to left.
3. Add the values where the digit is 1.
4. For dec → bin, divide by 2 and write remainders.
5. Stop when the quotient is 0.
6. Read the remainders from bottom to top and check.
## examples
- 101₂ = 4 + 1 = 5.
- 1111₂ = 8 + 4 + 2 + 1 = 15.
- 10000₂ = 16.
- 6 = 110₂.
- 25 = 11001₂ (16 + 8 + 1).
## applications
Binary code is used for every file, image pixel, letter (in codes like ASCII and Unicode) and IP address. Knowing binary helps you understand file sizes, colours on screens and how data travels through the internet.
## formulas
$$ 1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 11 || binary to decimal
$$ 1 byte = 8 bits · 2⁸ = 256 values || byte
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards about the binary number system. Digits: only 0 and 1, base 2. Why: a transistor is off or on. Place values: 8, 4, 2, 1, each place doubles. Binary to decimal: 1011 is 8 plus 2 plus 1, equals 11. Decimal to binary: divide by 2, write remainders from bottom to top, 13 is 1101. Byte: 8 bits, 256 values from 0 to 255." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Binary number system</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Digits</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">only 0 and 1</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">base 2</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">1 digit = 1 bit</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Why</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">transistor</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">off = 0</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">on = 1</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Places</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">… 16 8 4 2 1</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">each place</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">doubles</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Bin → Dec</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1011₂</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">8 + 2 + 1</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">= 11</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Dec → Bin</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">divide by 2</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">remainders ↑</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">13 = 1101₂</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Byte</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">8 bits</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">256 values</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">0 … 255</text></svg><figcaption>The binary system uses only 0 and 1; each place is worth twice the place to its right, so 1011 in binary is 8 + 2 + 1 = 11.</figcaption></figure>
## mistakes
- Reading the remainders from top to bottom (it must be bottom to top).
- Starting the place values from the left (start with 1 on the right).
- Using the digit 2 in a binary number.
- Thinking 10₂ means ten (it means two).
- Confusing bits and bytes (8 bits = 1 byte).
## memorize
- Base 2: digits 0, 1.
- 1, 2, 4, 8, 16, 32, 64, 128.
- Add values of the ones.
- Divide by 2, read remainders upward.
- 1 byte = 8 bits.
## connections
This lesson follows **Loops** and **Variables and data types**. It builds on Grade 5 mathematics **Decimal number system**.
## advanced
**Hexadecimal.** Programmers also use base 16 with digits 0–9 and A–F; one hex digit equals four bits, so FF₁₆ = 11111111₂ = 255.

**Python.** `bin(13)` gives `'0b1101'` and `int("1101", 2)` gives 13 — you can check your answers with Python.
## summary
A number system writes numbers with a set of digits; their number is the base. Computers use the binary system with base 2 and only the digits 0 and 1, because their circuits have two states, off and on. In binary each place is worth twice the place to its right: 1, 2, 4, 8, 16 and so on. To convert binary to decimal, add the place values of the ones (1011₂ = 8 + 2 + 1 = 11). To convert decimal to binary, divide by 2 repeatedly and read the remainders from bottom to top (13 = 1101₂). One binary digit is a bit, and 8 bits make a byte, which can store 256 values.
## revision
- Number systems.
- Why binary.
- Place values.
- Binary to decimal.
- Decimal to binary.
- Bits and bytes.
## practice
Convert 1001₂ to decimal. :: **8 + 1 = 9.**
Convert 10 to binary. :: **1010₂ (8 + 2).**
What is 11111111₂ in decimal? :: **255.**
How many bits are in 3 bytes? :: **24 bits.**
## mcq
The base of the binary system is… | 10 | *2 | 8 | 16 || Two digits.
110₂ equals… | 110 | *6 | 3 | 12 || 4 + 2.
1 byte equals… | 2 bits | *8 bits | 10 bits | 1000 bits || Group.
Which number cannot be binary? | 1010 | *1201 | 111 | 1000 || Digit 2.
## written
Explain why computers use the binary system. :: **Electronic circuits work most reliably with two clear states — current on or off, a transistor on or off — and these two states can stand for the digits 1 and 0.**
Convert 37 to binary and check your answer. :: **37 ÷ 2 = 18 r1; 18 ÷ 2 = 9 r0; 9 ÷ 2 = 4 r1; 4 ÷ 2 = 2 r0; 2 ÷ 2 = 1 r0; 1 ÷ 2 = 0 r1 → 100101₂. Check: 32 + 4 + 1 = 37.**
## assessment
One binary digit is called a… | byte | *bit | base | kilobyte || Smallest.
The place values in binary are… | 1, 10, 100 | *1, 2, 4, 8 | 1, 3, 9 | 2, 4, 6 || Doubling.
10000₂ equals… | 10000 | *16 | 32 | 8 || Fifth place.
To convert decimal to binary we divide by… | 10 | *2 | 8 | 16 || Base.
The largest number in one byte is… | 256 | *255 | 128 | 1024 || 11111111.
1011₂ + 1₂ in decimal is… | 11 | *12 | 10 | 1012 || 11 + 1.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 7.
- BBC Bitesize — Binary and data representation.
- Python Software Foundation — Built-in functions: bin() and int().
