@title Databases and SQL
@level Grade 11 · Informatics · Computer science and AI
## intro
When you log in to an online shop, check your marks in an electronic diary or book a ticket, a program somewhere sends a request to a **database** — and almost always the request is written in **SQL** (Structured Query Language). SQL was developed in the 1970s on the basis of Edgar Codd’s relational model and became an international standard; today it is used by MySQL, PostgreSQL, SQLite, Oracle, Microsoft SQL Server and thousands of applications. In Grade 9 you learned what tables, records and queries are. In this lesson you will go further: you will repeat the structure of relational databases, write SELECT queries with conditions and sorting, use aggregate functions and grouping, join several tables, change data with INSERT, UPDATE and DELETE, and learn how databases keep data correct and secure.
## objectives
- Describe the structure of a relational database: tables, records, fields and keys.
- Write SELECT queries with WHERE, ORDER BY and logical operators.
- Use aggregate functions with GROUP BY and HAVING.
- Join tables with JOIN using primary and foreign keys.
- Add, change and delete data and explain integrity constraints and SQL injection.
## explanation
**1. Relational databases.** A **relational database** stores data in **tables** (relations). Each **row** is a **record** about one object — one student, one book — and each **column** is a **field** with one type of data, such as *name* or *birth year*. Each table has a **primary key** — a field whose value is unique for every record, such as a student number. Tables are linked by **foreign keys**: a field in one table that refers to the primary key of another. For example, a table *students* has the field *classid*, which refers to *id* in the table *classes*. A **database management system (DBMS)** stores the data, checks it and executes queries. Dividing data into linked tables avoids repeating the same information and makes it easier to keep it correct.

**2. SELECT queries.** The **SELECT** statement retrieves data: `SELECT name, grade FROM students;` returns the names and grades of all students, and `SELECT * FROM students;` returns all fields. **WHERE** filters the records: `SELECT name FROM students WHERE grade = 11;`. Conditions use comparison operators `=, <>, <, >, <=, >=` and logical operators **AND**, **OR**, **NOT**: `WHERE grade = 11 AND mark >= 90`. **LIKE** searches by pattern: `WHERE name LIKE 'A%'` finds names starting with A; **BETWEEN** and **IN** check ranges and lists. **ORDER BY** sorts the result: `ORDER BY mark DESC` from highest to lowest, `ASC` from lowest to highest. **LIMIT** returns only a given number of rows, for example the top three.

**3. Aggregate functions and grouping.** **Aggregate functions** calculate one value from many records: **COUNT** counts records, **SUM** adds values, **AVG** finds the average, **MIN** and **MAX** find the smallest and largest. `SELECT COUNT(*) FROM students WHERE grade = 11;` gives the number of eleventh-graders, and `SELECT AVG(mark) FROM results;` gives the average mark. **GROUP BY** splits records into groups and applies the function to each group: `SELECT grade, AVG(mark) FROM students GROUP BY grade;` gives the average mark for each grade. **HAVING** filters groups after grouping, while WHERE filters records before grouping: `... GROUP BY grade HAVING AVG(mark) > 80;` shows only grades with a high average.

**4. Joining tables.** Because data is stored in several tables, queries often need to **join** them. **JOIN** combines rows from two tables where the values of the linked fields match: `SELECT students.name, classes.teacher FROM students JOIN classes ON students.classid = classes.id;` shows each student with his or her class teacher. This type, also called **INNER JOIN**, returns only rows that have a match in both tables. **LEFT JOIN** returns all rows from the left table, even if there is no match in the right one, filling missing values with **NULL**. To avoid confusion when tables have fields with the same name, the field is written with the table name: `students.name`. Joins make it possible to answer complex questions without storing the same data twice.

**5. Changing data.** SQL can also change the contents of a database. **INSERT** adds a new record: `INSERT INTO students (name, grade) VALUES ('Aysel', 11);`. **UPDATE** changes existing records: `UPDATE students SET grade = 12 WHERE id = 5;`. **DELETE** removes records: `DELETE FROM students WHERE id = 5;`. Be very careful: an UPDATE or DELETE **without WHERE** changes or deletes **all** rows of the table. New tables are created with **CREATE TABLE**, where each field’s name and **data type** are given — `INTEGER`, `TEXT`, `REAL`, `DATE` — for example `CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, year INTEGER);`. Commands that define structure are sometimes called DDL, and commands that work with data DML.

**6. Integrity and security.** Databases protect the correctness of data with **constraints**: **PRIMARY KEY** (unique identifier), **NOT NULL** (a value is required), **UNIQUE** (no repeats) and **FOREIGN KEY** (a reference must point to an existing record). **Transactions** group several operations so that either all of them succeed or none do — for example, money must be taken from one account and added to another together. One of the most common attacks on websites is **SQL injection**, in which an attacker types SQL code into a form field to change the meaning of a query. The defence is to never build queries by joining strings with user input, but to use **parameterised queries**, to check input, to give programs only the rights they need and to make regular **backups**.
## concepts
- Relational database: tables, records (rows), fields (columns), primary and foreign keys.
- SELECT … FROM … WHERE … ORDER BY …; operators AND, OR, NOT, LIKE, BETWEEN, IN.
- Aggregate functions COUNT, SUM, AVG, MIN, MAX; GROUP BY and HAVING.
- JOIN … ON combines tables by matching keys; INNER and LEFT JOIN.
- INSERT, UPDATE, DELETE; CREATE TABLE with data types; danger of no WHERE.
- Constraints, transactions, SQL injection and parameterised queries.
## terms
SQL (SQL) :: Structured Query Language, the standard language for working with relational databases.
Primary key (birinci açar) :: a field whose value uniquely identifies each record in a table.
Foreign key (xarici açar) :: a field in one table that refers to the primary key of another table.
Query (sorğu) :: a request to a database to retrieve or change data.
Aggregate function (aqreqat funksiya) :: a function that calculates one value from a set of records, such as COUNT or AVG.
SQL injection (SQL inyeksiyası) :: an attack in which malicious SQL code is inserted into a query through user input.
## definitions
Relational database :: a database in which data is organised into tables of rows and columns, linked to one another by primary and foreign keys, and managed by a database management system that processes queries written in SQL.
## steps
1. Decide which tables contain the data you need.
2. Choose the fields to show after SELECT.
3. Write FROM with the table, and JOIN … ON if several tables are needed.
4. Add WHERE conditions to filter records.
5. Add GROUP BY and aggregate functions if you need totals or averages.
6. Sort with ORDER BY, limit if needed, and check the result.
## examples
- `SELECT name FROM students WHERE grade = 11 ORDER BY name;`
- `SELECT COUNT(*) FROM books WHERE year < 2000;`
- `SELECT grade, MAX(mark) FROM students GROUP BY grade;`
- `SELECT s.name, c.teacher FROM students s JOIN classes c ON s.classid = c.id;`
- `UPDATE students SET grade = 12 WHERE id = 7;`
## applications
SQL is one of the most requested skills in IT: it is used by programmers, data analysts, scientists and managers. Electronic diaries, online banking, airline bookings, hospital records, social networks and government services such as e-government portals all depend on databases. Knowing SQL helps you analyse data for school projects, pass university courses and start a career in software development or data science.
## formulas
$$ SELECT fields FROM table WHERE condition ORDER BY field || basic query
$$ SELECT field, AVG(x) FROM table GROUP BY field HAVING condition || grouping
$$ FROM A JOIN B ON A.key = B.key || joining tables
$$ INSERT INTO … VALUES …; UPDATE … SET … WHERE …; DELETE FROM … WHERE … || changing data
$$ WHERE filters rows; HAVING filters groups || WHERE versus HAVING
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Tables: rows are records; columns are fields; primary key. Select: SELECT from; WHERE condition; ORDER BY. Aggregates: COUNT, SUM, AVG; MIN, MAX; GROUP BY. Join: foreign key; JOIN on; combine tables. Change data: INSERT INTO; UPDATE set; DELETE FROM. Safety: constraints; transactions; parameterised queries." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Databases and SQL</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Tables</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">rows = records</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">columns = fields</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">primary key</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">SELECT</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">SELECT … FROM</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">WHERE condition</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">ORDER BY</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Aggregates</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">COUNT, SUM, AVG</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">MIN, MAX</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">GROUP BY</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">JOIN</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">foreign key</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">JOIN … ON</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">combine tables</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Change data</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">INSERT INTO</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">UPDATE … SET</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">DELETE FROM</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Safety</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">constraints</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">transactions</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">parameterised queries</text></svg><figcaption>A relational database stores data in linked tables, and SQL is the language used to select, group, join, insert, update and delete data while keeping it correct and secure.</figcaption></figure>
## mistakes
- Writing `DELETE FROM students;` when only one student must be removed → **always add WHERE, for example `WHERE id = 5`.**
- Using WHERE with an aggregate function → **use HAVING: `HAVING AVG(mark) > 80`.**
- Forgetting the quotation marks around text values → **write `WHERE name = 'Aysel'`.**
- Joining tables without ON → **specify the matching keys: `ON students.classid = classes.id`.**
- Building a query by adding user input to a string → **use parameterised queries to prevent SQL injection.**
## memorize
- SELECT … FROM … WHERE … ORDER BY.
- COUNT, SUM, AVG, MIN, MAX with GROUP BY.
- JOIN … ON joins tables by keys.
- INSERT, UPDATE, DELETE — always check WHERE.
- Parameterised queries protect against SQL injection.
## connections
This lesson builds on **Databases: tables and queries**, **Spreadsheets: functions and charts**, **Python: dictionaries and files** and **Cybersecurity basics**.
## advanced
**Normalisation.** Database designers follow rules called **normal forms** to avoid repeated data and errors. For example, if a table stores a teacher’s phone number with every student, changing the number requires updating many rows, and a mistake leaves the data inconsistent. Moving teachers into their own table and linking it by a key solves this problem. Normalisation makes databases more reliable, though sometimes large systems deliberately keep some repetition for speed.

**Indexes and NoSQL.** An **index** is like the index of a book: it lets the DBMS find records quickly without reading the whole table, turning an O(n) search into roughly O(log n), but it uses extra memory and slows down inserts. For very large or flexible data, such as social network posts, some companies use **NoSQL** databases that store documents or key–value pairs instead of tables, trading some of the guarantees of relational databases for scalability.
## summary
A relational database stores data in tables of records and fields, linked by primary and foreign keys and managed by a DBMS. SQL is the standard language for working with it. SELECT retrieves data, WHERE filters records with comparison and logical operators, and ORDER BY sorts the result. Aggregate functions such as COUNT, SUM and AVG calculate values, GROUP BY applies them to groups, and HAVING filters groups. JOIN … ON combines related tables by matching keys. INSERT, UPDATE and DELETE change data, and an UPDATE or DELETE without WHERE affects every row. Constraints and transactions keep data correct, while parameterised queries, input checks, limited rights and backups protect databases from attacks such as SQL injection.
## revision
- Relational databases.
- SELECT queries.
- Aggregate functions and grouping.
- Joining tables.
- Changing data.
- Integrity and security.
## practice
Write a query that shows the names of all students in grade 10. :: **`SELECT name FROM students WHERE grade = 10;`**
Write a query that counts all books in the table *books*. :: **`SELECT COUNT(*) FROM books;`**
What is the difference between WHERE and HAVING? :: **WHERE filters individual records before grouping; HAVING filters groups after GROUP BY.**
Write a query that changes the mark of the student with id 3 to 95. :: **`UPDATE students SET mark = 95 WHERE id = 3;`**
## mcq
Which statement retrieves data from a table? | INSERT | *SELECT | UPDATE | DELETE || Queries.
A field that uniquely identifies each record is the… | foreign key | *primary key | index | aggregate || Keys.
Which function finds the average value? | SUM | *AVG | COUNT | MAX || Aggregates.
What happens after `DELETE FROM students;` without WHERE? | nothing happens | *all records are deleted | only the first record is deleted | the table is sorted || Changing data.
## written
Explain why data is usually stored in several linked tables instead of one large table. :: **If all data were kept in one table, the same information — for example the name and phone of a class teacher — would be repeated for every student. This wastes space and causes errors: if the phone changes, many rows must be updated, and missing one makes the data inconsistent. In separate tables each fact is stored once, and the tables are linked by primary and foreign keys, so JOIN can combine them when needed.**
Write a query that shows the average mark for each grade, only for grades where the average is above 80, sorted from highest to lowest, and explain each part. :: **`SELECT grade, AVG(mark) FROM students GROUP BY grade HAVING AVG(mark) > 80 ORDER BY AVG(mark) DESC;` SELECT chooses the grade and the average mark, FROM names the table, GROUP BY forms a group for each grade, HAVING keeps only groups with an average above 80, and ORDER BY … DESC sorts the result from the highest average to the lowest.**
## assessment
In a relational database, a row of a table is called a… | field | *record | key | query || Structure.
Which operator finds names beginning with “M”? | IN | *LIKE | BETWEEN | HAVING || Conditions.
`ORDER BY mark DESC` sorts… | from lowest to highest | *from highest to lowest | alphabetically | randomly || Sorting.
Which keyword combines rows of two tables by matching keys? | GROUP BY | *JOIN | UNION | LIMIT || Joining.
Which constraint means that a field must always have a value? | UNIQUE | *NOT NULL | FOREIGN KEY | DEFAULT || Constraints.
The best protection against SQL injection is… | longer passwords | *parameterised queries | bigger tables | faster servers || Security.
## sources
- Ministry of Science and Education of Azerbaijan — Informatics textbook, Grade 11.
- SQLite — SQL As Understood By SQLite (sqlite.org).
- OWASP Foundation — SQL Injection Prevention Cheat Sheet (owasp.org).
