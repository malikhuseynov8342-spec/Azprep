@title Databases: tables and queries
@level Grade 9 · Informatics · Data and programming
## intro
When you log in to the electronic school diary, buy a train ticket from Baku to Ganja or search for a book in the National Library catalogue, a **database** works behind the screen. It stores millions of pieces of data in an organised way and finds the right ones in a fraction of a second. In this lesson you will learn how databases are built from tables, records and fields, why every record needs a key, how tables are linked, and how to ask a database for information with **queries** in SQL.
## objectives
- Explain what a database and a database management system (DBMS) are.
- Describe tables, records, fields and data types.
- Explain primary keys and foreign keys and how tables are related.
- Write simple SQL queries with SELECT, FROM, WHERE and ORDER BY.
- Compare databases with spreadsheets and describe their uses.
## explanation
**1. What is a database?** A **database** is an organised collection of related data stored so that it can be easily searched, updated and analysed. It is managed by a **database management system (DBMS)** — software such as MySQL, PostgreSQL, Microsoft Access, SQLite or Oracle. The DBMS controls who can see or change data, keeps the data consistent and lets many users work at the same time. Most databases are **relational**: data is stored in **tables**.

**2. Tables, records and fields.** A **table** stores data about one kind of thing — for example, *Students*. Each **row** is a **record** (one student); each **column** is a **field** (one property, such as *Name*, *Class* or *BirthDate*). Every field has a **data type**: text, integer, decimal number, date, Boolean (yes/no). Choosing the correct type prevents errors — a mark field should not accept the word “five”.

**3. Primary key.** Every table needs a **primary key** — a field whose value is **unique** for each record and never empty, such as *StudentID*. Names are not good keys because two students can have the same name. The key lets the DBMS find a record instantly and prevents **duplicate** records.

**4. Relationships between tables.** Instead of one huge table, data is split into several tables to avoid repeating information. A table *Marks* can have the fields *StudentID*, *Subject* and *Mark*. Here *StudentID* is a **foreign key** — it refers to the primary key of the *Students* table. One student has many marks: this is a **one-to-many relationship**. Splitting data this way saves space and avoids mistakes: if a student’s class changes, it is updated in one place only.

**5. Queries in SQL.** A **query** is a question to the database. Relational databases use **SQL** (Structured Query Language). The basic form is `SELECT fields FROM table WHERE condition;`. For example, `SELECT Name, Class FROM Students WHERE Class = '9A';` lists the names of students in 9A. `SELECT *` selects all fields. Conditions can use `=, <, >, <=, >=, <>` and combine with `AND`, `OR`. `LIKE 'A%'` finds values starting with A.

**6. Sorting, counting and changing data.** `ORDER BY Mark DESC` sorts the result from highest to lowest (`ASC` — ascending). Functions such as `COUNT(*)`, `AVG(Mark)` and `MAX(Mark)` summarise data: `SELECT AVG(Mark) FROM Marks WHERE Subject = 'Maths';`. Other commands change data: `INSERT` adds records, `UPDATE` changes them and `DELETE` removes them. A DBMS can also show the results as **forms** for data entry and **reports** for printing.
## concepts
- Database = organised related data; managed by a DBMS.
- Table: record = row, field = column; data types.
- Primary key: unique, never empty.
- Foreign key links tables; one-to-many.
- SQL: SELECT … FROM … WHERE … ORDER BY.
- COUNT, AVG, MAX; INSERT, UPDATE, DELETE.
## terms
Database (verilənlər bazası) :: an organised collection of related data.
DBMS (VBİS) :: software that creates and manages databases.
Record (yazı) :: one row of a table describing one object.
Field (sahə) :: one column of a table describing one property.
Primary key (birinci açar) :: a field with a unique value for each record.
Query (sorğu) :: a request to find, sort or change data in a database.
## definitions
Databases: tables and queries :: organised collections of related data managed by a DBMS, in which data is stored in tables of records (rows) and fields (columns) with fixed data types, each record is identified by a unique primary key, tables are linked by foreign keys in relationships such as one-to-many, and information is retrieved and changed with queries written in SQL using commands such as SELECT, FROM, WHERE, ORDER BY, INSERT, UPDATE and DELETE.
## steps
1. Decide what objects you store (students, books, orders).
2. Create a table for each object with fields and data types.
3. Choose a primary key for each table.
4. Link tables with foreign keys.
5. Enter records, checking types and duplicates.
6. Write queries to find, sort and summarise data.
## examples
- `SELECT * FROM Books WHERE Author = 'Nizami';`
- `SELECT Name FROM Students ORDER BY Name ASC;`
- `SELECT COUNT(*) FROM Students WHERE Class = '9B';`
- `SELECT Name, Mark FROM Results WHERE Mark >= 90;`
- `UPDATE Students SET Class = '10A' WHERE StudentID = 17;`
## applications
Databases power school diaries, bank accounts, online shops, airline and railway booking, hospitals’ patient records, social networks and government e-services such as e-gov.az; database specialists and data analysts who write SQL are in high demand.
## formulas
$$ SELECT fields FROM table WHERE condition ORDER BY field; || basic query
$$ one student → many marks || one-to-many relationship
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Database: organised data; DBMS manages it; school, bank, shop. Table: record is a row; field is a column; data types. Primary key: unique ID; no repeats; StudentID. Relationships: foreign key; one to many; link tables. Queries: SELECT fields; FROM table; WHERE condition. Sorting and results: ORDER BY; ASC or DESC; reports and forms." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Databases: tables and queries</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Database</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">organised data</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">DBMS</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">school, bank, shop</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Table</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">record = row</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">field = column</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">data types</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Primary key</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">unique ID</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">no repeats</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">StudentID</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Relationships</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">foreign key</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">one-to-many</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">link tables</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Queries</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">SELECT fields</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">FROM table</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">WHERE condition</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Results</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ORDER BY</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ASC / DESC</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">reports, forms</text></svg><figcaption>A database stores data in related tables of records and fields, each record identified by a primary key, and queries find exactly the data you need.</figcaption></figure>
## mistakes
- Using a name as a primary key (names can repeat).
- Confusing a record (row) with a field (column).
- Forgetting quotation marks around text values in SQL.
- Storing the same information in many tables.
- Running DELETE without WHERE — it removes all records.
## memorize
- Row = record, column = field.
- Primary key — unique.
- Foreign key — link.
- SELECT, FROM, WHERE, ORDER BY.
- DESC = largest first.
## connections
This lesson builds on **Spreadsheets: functions and charts**, **Variables and data types**, **Lists and loops** and **Computer networks basics**.
## advanced
**JOIN.** Data from two tables can be combined: `SELECT Students.Name, Marks.Mark FROM Students JOIN Marks ON Students.StudentID = Marks.StudentID;`

**Data protection.** Databases with personal data must be protected with passwords, access rights, encryption and backups; laws on personal data regulate how organisations may store and use information about people.
## summary
A database is an organised collection of related data managed by a database management system, which controls access, keeps data consistent and allows many users at once. In a relational database data is stored in tables: each row is a record and each column is a field with a fixed data type. A primary key gives every record a unique, non-empty identifier, and foreign keys link tables in relationships such as one-to-many, which avoids repeated information. Queries written in SQL retrieve data with SELECT, FROM and WHERE, sort it with ORDER BY and summarise it with functions such as COUNT and AVG, while INSERT, UPDATE and DELETE change the data. Databases run school diaries, banks, online shops and booking systems.
## revision
- What is a database?
- Tables, records and fields.
- Primary key.
- Relationships between tables.
- Queries in SQL.
- Sorting, counting and changing data.
## practice
In a table of books, what is one row called? :: **A record.**
Why is StudentID better than Name as a primary key? :: **It is unique; names can repeat.**
Write a query to show all fields of students in class 9A. :: **`SELECT * FROM Students WHERE Class = '9A';`**
What does ORDER BY Mark DESC do? :: **Sorts the results from the highest mark to the lowest.**
## mcq
A column in a database table is a… | record | *field | key | query || Fields.
A field with a unique value for every record is a… | foreign key | *primary key | query | report || Keys.
Which SQL word sets the condition? | SELECT | *WHERE | FROM | ORDER || WHERE.
Software that manages databases is a… | browser | *DBMS | compiler | spreadsheet || DBMS.
## written
Design two tables for a school library: give fields, a primary key for each and explain the link. :: **Books(BookID primary key, Title, Author, Year); Loans(LoanID primary key, BookID foreign key, StudentID, Date). One book can have many loans — one-to-many.**
Write a query that shows the names and marks of students with marks above 80, highest first. :: **`SELECT Name, Mark FROM Results WHERE Mark > 80 ORDER BY Mark DESC;`**
## assessment
The language used to query relational databases is… | HTML | *SQL | Python | CSS || SQL.
"One customer — many orders" is a … relationship. | one-to-one | *one-to-many | many-to-none | none || Relationships.
A foreign key… | is always a name | *refers to a primary key in another table | sorts data | deletes records || Keys.
`SELECT COUNT(*) FROM Students;` returns… | all names | *the number of students | the first student | an error || COUNT.
Which command adds a new record? | SELECT | *INSERT | DELETE | ORDER BY || Commands.
A Boolean field stores… | long texts | *yes or no values | pictures | dates only || Data types.
## sources
- W3Schools — SQL Tutorial (w3schools.com).
- Khan Academy — Intro to SQL: querying and managing data (khanacademy.org).
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 9.
