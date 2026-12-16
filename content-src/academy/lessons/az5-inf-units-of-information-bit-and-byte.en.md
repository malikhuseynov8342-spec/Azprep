@title Units of information: bit and byte
@level Grade 5 · Informatics · Information and computers
## intro
Your phone says "Storage: 64 GB", a photo is "3 MB", and a message is just a few hundred bytes. What do these letters mean? Computers store everything — texts, pictures, music, games — as long sequences of only two symbols: **0** and **1**. In this lesson you will learn what a **bit** and a **byte** are, how larger units are formed, and how to compare the sizes of files and devices.
## objectives
- Explain how computers represent information with 0 and 1.
- Define a bit and a byte.
- Name the units KB, MB, GB and TB and convert between them.
- Calculate how many values can be coded with n bits.
- Estimate the size of common files.
## explanation
**1. Binary code.** Inside a computer, information is stored using electrical signals with two states: on/off, high/low. We write them as **1** and **0**. A code that uses only two symbols is called **binary**.

**2. Bit.** A **bit** (from *binary digit*) is the smallest unit of information — one 0 or one 1. One bit can answer one yes/no question.

**3. How many combinations?**
- 1 bit → 2 values (0, 1)
- 2 bits → 4 values (00, 01, 10, 11)
- 3 bits → 8 values
- **n bits → 2ⁿ values**. 8 bits → 2⁸ = **256** values.

**4. Byte.** **1 byte = 8 bits.** With 256 different values, one byte is enough to code one character of a simple alphabet — a letter, digit or sign. For example, in the ASCII code the letter *A* is 01000001.

**5. Bigger units.** In school informatics each next unit is **1024 times** larger (1024 = 2¹⁰):
- 1 kilobyte (KB) = 1024 bytes
- 1 megabyte (MB) = 1024 KB
- 1 gigabyte (GB) = 1024 MB
- 1 terabyte (TB) = 1024 GB

**6. Converting.**
- To a **smaller** unit — **multiply**: 2 KB = 2 × 1024 = 2048 bytes.
- To a **bigger** unit — **divide**: 3072 KB = 3072 ÷ 1024 = 3 MB.
- Bits ↔ bytes: × 8 or ÷ 8: 5 bytes = 40 bits.

**7. Typical sizes.** A page of plain text — about 2–4 KB; a phone photo — 2–5 MB; a song (MP3) — 3–8 MB; a film — 1–4 GB; a laptop disk — 256 GB–1 TB.
## concepts
- Computers use binary code: 0 and 1.
- 1 bit — one binary digit.
- 1 byte = 8 bits = 256 values.
- KB → MB → GB → TB: ×1024 each.
- n bits code 2ⁿ values.
## terms
Bit (bit) :: the smallest unit of information: one binary digit, 0 or 1.
Byte (bayt) :: a group of 8 bits.
Binary code (ikilik kod) :: a way of writing information using only 0 and 1.
Kilobyte (kilobayt) :: 1024 bytes.
Megabyte (meqabayt) :: 1024 kilobytes.
Gigabyte (giqabayt) :: 1024 megabytes.
## definitions
Units of information :: measures of the amount of information stored or transmitted by computers: the smallest is the bit (one binary digit, 0 or 1); 8 bits make a byte, enough to code 256 different values such as one character; larger units are the kilobyte, megabyte, gigabyte and terabyte, each 1024 times larger than the previous one in school informatics; to convert to a smaller unit we multiply, to a larger unit we divide.
## steps
1. Find the starting unit and the target unit.
2. Count the steps on the ladder bit → byte → KB → MB → GB → TB.
3. Going down (to smaller) — multiply (×8 for bytes→bits, ×1024 otherwise).
4. Going up (to bigger) — divide.
5. Check that the answer is reasonable.
## examples
- 3 bytes = 3 × 8 = 24 bits.
- 4 MB = 4 × 1024 = 4096 KB.
- 2048 MB = 2048 ÷ 1024 = 2 GB.
- 4 bits code 2⁴ = 16 values.
- A 64 GB phone holds about 64 × 1024 ÷ 4 ≈ 16 000 photos of 4 MB each.
## applications
Knowing units helps you choose a phone or flash drive, check whether a file can be sent by email, understand internet speed (measured in **bits** per second: 100 Mbit/s) and free up space on your devices. Programmers and engineers use these ideas when designing files, images and networks.
## formulas
$$ 1 byte = 8 bits || byte
$$ 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB || units
$$ N = 2ⁿ || number of values coded by n bits
## diagram
<figure><svg viewBox="0 0 540 250" role="img" aria-label="Ladder of information units: bit, byte (8 bits), kilobyte, megabyte, gigabyte, terabyte, each 1024 times larger, with typical examples" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Units of information</text><rect x="20" y="164" width="72" height="46" rx="7" fill="#a9a294" fill-opacity="0.2" stroke="#a9a294"/><text x="56" y="186" text-anchor="middle" fill="#a9a294" font-weight="bold" font-size="13">bit</text><text x="56" y="202" text-anchor="middle" fill="#e8e2d4" font-size="10">0 or 1</text><text x="99" y="158" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×8</text><rect x="106" y="142" width="72" height="68" rx="7" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="142" y="164" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="13">byte</text><text x="142" y="180" text-anchor="middle" fill="#e8e2d4" font-size="10">one letter</text><text x="185" y="136" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×1024</text><rect x="192" y="120" width="72" height="90" rx="7" fill="#7bbf6a" fill-opacity="0.2" stroke="#7bbf6a"/><text x="228" y="142" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="13">KB</text><text x="228" y="158" text-anchor="middle" fill="#e8e2d4" font-size="10">short text</text><text x="271" y="114" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×1024</text><rect x="278" y="98" width="72" height="112" rx="7" fill="#c8b07e" fill-opacity="0.2" stroke="#c8b07e"/><text x="314" y="120" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="13">MB</text><text x="314" y="136" text-anchor="middle" fill="#e8e2d4" font-size="10">photo, song</text><text x="357" y="92" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×1024</text><rect x="364" y="76" width="72" height="134" rx="7" fill="#ef3340" fill-opacity="0.2" stroke="#ef3340"/><text x="400" y="98" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="13">GB</text><text x="400" y="114" text-anchor="middle" fill="#e8e2d4" font-size="10">film, app</text><text x="443" y="70" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×1024</text><rect x="450" y="54" width="72" height="156" rx="7" fill="#c97fb0" fill-opacity="0.2" stroke="#c97fb0"/><text x="486" y="76" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="13">TB</text><text x="486" y="92" text-anchor="middle" fill="#e8e2d4" font-size="10">big disk</text><text x="270" y="236" text-anchor="middle" fill="#a9a294" font-size="11">bit → byte ×8 · then each step ×1024</text></svg><figcaption>1 byte = 8 bits; each next unit is 1024 times bigger (school convention).</figcaption></figure>
## mistakes
- Thinking 1 byte = 10 bits — it is 8.
- Multiplying when converting to a bigger unit — divide instead.
- Confusing Mbit (megabit) and MB (megabyte): 8 Mbit = 1 MB.
- Thinking 3 bits give 6 values — they give 2³ = 8.
- Forgetting that spaces and punctuation are also characters.
## memorize
- bit — 0 or 1.
- 1 byte = 8 bits.
- ×1024: KB, MB, GB, TB.
- Smaller unit → multiply; bigger → divide.
- n bits → 2ⁿ values.
## connections
This lesson develops Grade 3 **What is information?** and Grade 4 **Files and folders** (file sizes). In maths you used **Powers with natural exponent** — 2ⁿ and 2¹⁰ = 1024 are powers of two. Next comes **Hardware and software**: where bits are stored and processed.
## advanced
**1000 or 1024?** In the international SI system, *kilo* means 1000, so storage manufacturers often write 1 GB = 1 000 000 000 bytes. To avoid confusion, the units **KiB, MiB, GiB** (kibibyte, mebibyte, gibibyte) mean exactly 1024-based values. In school tasks we use 1024 unless told otherwise.

**Letters in Unicode.** Modern computers use Unicode (often UTF-8): Latin letters take 1 byte, but letters like *ə, ş, ğ* or Cyrillic letters take 2 bytes, and emojis take 4 bytes.
## summary
Computers store information as binary code — sequences of 0 and 1. One binary digit is a bit; 8 bits make a byte, which can code 256 values, enough for one character. Larger units — KB, MB, GB, TB — are each 1024 times bigger in school informatics. To convert to a smaller unit multiply, to a bigger unit divide; n bits can code 2ⁿ different values.
## revision
- Binary code.
- Bit and byte.
- The unit ladder.
- Conversions.
- 2ⁿ rule.
## practice
How many bits are in 6 bytes? :: **48 bits.**
Convert 5 KB to bytes. :: **5 × 1024 = 5120 bytes.**
Convert 4096 MB to GB. :: **4 GB.**
How many values can 5 bits code? :: **2⁵ = 32 values.**
## mcq
1 byte equals… | 10 bits | *8 bits | 1024 bits | 2 bits || Byte.
The smallest unit of information is the… | byte | *bit | kilobyte | megabyte || Bit.
1 MB = ___ KB | 1000 | *1024 | 8 | 100 || MB.
How many values can 3 bits code? | 3 | *8 | 6 | 9 || 2ⁿ.
## written
A flash drive is 8 GB. How many MB is that? Show your working. :: **8 × 1024 = 8192 MB.**
Explain why a byte can code 256 different characters. :: **A byte has 8 bits; each bit has 2 values, so the number of combinations is 2⁸ = 256.**
## assessment
Which is the largest? | 1000 KB | *1 GB | 1000 bytes | 1 MB || Compare.
To convert KB to MB you… | multiply by 1024 | *divide by 1024 | multiply by 8 | add 1024 || Convert.
16 bits = ___ bytes | 8 | *2 | 16 | 128 || Bits to bytes.
Binary code uses… | 0–9 | *only 0 and 1 | letters | 0–7 || Binary.
A typical phone photo is about… | 3 bytes | *3 MB | 3 TB | 3 bits || Sizes.
How many values can 1 byte code? | 8 | *256 | 1024 | 100 || Byte values.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 5.
- International Electrotechnical Commission — IEC 80000-13 (binary prefixes).
- Khan Academy — «Bits and bytes».
