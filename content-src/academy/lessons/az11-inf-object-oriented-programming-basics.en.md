@title Object-oriented programming basics
@level Grade 11 · Informatics · Computer science and AI
## intro
Imagine writing a school management program. There are hundreds of students, each with a name, a grade and marks; teachers with subjects; classes with timetables. If you keep all of this in separate lists and functions, the program quickly becomes confusing. **Object-oriented programming (OOP)** solves this by grouping data and the actions on that data into **objects** — just as in the real world a student *has* a name and *can* do homework. Most modern languages — Python, Java, C++, C#, JavaScript — support OOP, and large programs such as games, banking systems and mobile apps are built this way. In this lesson you will learn what objects are, how classes and objects are created, what attributes, methods and *self* mean, and the main ideas of OOP: encapsulation, inheritance, polymorphism and abstraction.
## objectives
- Explain the difference between procedural and object-oriented programming.
- Define a class and create objects from it in Python.
- Use attributes, methods, the constructor and self.
- Explain encapsulation and inheritance with examples.
- Explain polymorphism and abstraction and the benefits of OOP.
## explanation
**1. From procedures to objects.** In **procedural programming** a program is a sequence of steps and functions that work with separate data. In **object-oriented programming** a program is a set of **objects** that interact. An object combines **data** — its **attributes** (properties), such as a student’s name and grade — and **behaviour** — its **methods** (functions), such as *greet* or *add mark*. OOP models the real world naturally: a car has a colour and speed and can accelerate and brake. In Python, in fact, everything is an object: a string has methods such as `"baku".upper()`, and a list has `append()`. OOP makes large programs easier to understand, reuse and change.

**2. Classes and objects.** A **class** is a **blueprint** or template that describes what attributes and methods objects of a certain type will have. An **object** is a concrete **instance** of a class. One class can produce many objects, just as one architectural plan can be used to build many houses. In Python a class is defined with the keyword `class`: `class Student:` followed by indented methods. An object is created by calling the class like a function: `s1 = Student("Aysel", 11)` and `s2 = Student("Murad", 10)`. Each object has its own values of the attributes: `s1.name` is "Aysel", while `s2.name` is "Murad". By convention class names start with a capital letter.

**3. Attributes, methods and self.** The special method `__init__` is the **constructor**: it runs automatically when an object is created and sets its initial attributes: `def __init__(self, name, grade):` then `self.name = name` and `self.grade = grade`. The first parameter of every method, **self**, refers to the **object itself** — the particular student for whom the method is called. A method is defined inside the class: `def greet(self): return "Hi, I am " + self.name`. It is called with dot notation: `s1.greet()` returns *"Hi, I am Aysel"*; Python passes `s1` as self automatically. Attributes can be read and changed: `s1.grade = 12`.

**4. Encapsulation.** **Encapsulation** means keeping an object’s data and the methods that work with it together, and **hiding** internal details from the outside. Other parts of the program should change the data only through the object’s methods, which can check that the changes are correct. For example, a `BankAccount` class keeps the balance in an attribute `self._balance` and provides methods `deposit(amount)` and `withdraw(amount)`; *withdraw* refuses if the amount is larger than the balance. In Python, a name starting with one underscore means “internal, do not use from outside”, and two underscores make the name harder to access. Encapsulation protects data from mistakes and makes it possible to change the inside of a class without breaking the rest of the program.

**5. Inheritance.** **Inheritance** lets a new class (**child** or **subclass**) take the attributes and methods of an existing class (**parent** or **superclass**) and add or change some of them. It expresses an **“is a”** relationship: a teacher *is a* person. In Python: `class Teacher(Person):`. The child can call the parent’s constructor with `super().__init__(name)` and add its own attribute, such as `self.subject`. If the child defines a method with the same name as the parent, it **overrides** it. Inheritance avoids repeating code: common features are written once in the parent class, and every child class receives them.

**6. Polymorphism and abstraction.** **Polymorphism** (“many forms”) means that objects of different classes can respond to the **same method call** in their own way. If classes `Circle` and `Rectangle` both have a method `area()`, a program can go through a list of shapes and call `shape.area()` for each one without knowing its exact type; each object calculates its own area. **Abstraction** means showing only the essential features of an object and hiding complex details: to drive a car you use the steering wheel and pedals without knowing how the engine works inside. Together with encapsulation and inheritance, these are often called the **four pillars of OOP**. They make code reusable, easier to test and maintain, and suitable for teamwork on big projects.
## concepts
- OOP groups data (attributes) and behaviour (methods) into objects.
- A class is a blueprint; an object is an instance of a class.
- `__init__` is the constructor; self refers to the current object; methods are called with dot notation.
- Encapsulation: hide data, change it through methods.
- Inheritance: a child class reuses and extends a parent class (“is a”).
- Polymorphism: the same method name, different behaviour; abstraction: hide complexity.
## terms
Object (obyekt) :: a unit of a program that combines data (attributes) and behaviour (methods).
Class (sinif) :: a blueprint that defines the attributes and methods of a type of object.
Instance (nüsxə) :: a concrete object created from a class.
Attribute (atribut) :: a variable that belongs to an object and stores its data.
Method (metod) :: a function defined inside a class that describes the behaviour of its objects.
Constructor (konstruktor) :: a special method that runs when an object is created and sets its initial state; in Python it is `__init__`.
## definitions
Object-oriented programming :: a programming paradigm in which a program is built from objects — instances of classes that combine data and the methods that work with it — and which is based on the principles of encapsulation, inheritance, polymorphism and abstraction.
## steps
1. Identify the things (nouns) in the problem — they become classes.
2. List their properties — they become attributes.
3. List their actions — they become methods.
4. Write the class with a constructor that sets the attributes.
5. Create objects and call their methods.
6. Use inheritance for “is a” relationships and polymorphism for shared method names.
## examples
- `class Car:` with attributes *brand*, *speed* and methods *accelerate()*, *brake()*.
- `c = Car("Toyota")` — creating an object (instance).
- `c.accelerate(20)` — calling a method with dot notation.
- `class ElectricCar(Car):` — inheritance; it adds *battery* and overrides *refuel()*.
- `for s in shapes: print(s.area())` — polymorphism with different shapes.
## applications
OOP is used to build almost all large software: video games (each character, weapon and level is an object), banking and school management systems, graphical interfaces (buttons and windows are objects), mobile apps and web frameworks. Understanding OOP is essential for university courses in computer science, for programming olympiads with larger projects, and for jobs in software development.
## formulas
$$ class = blueprint; object = instance || classes and objects
$$ object = attributes (data) + methods (behaviour) || what an object contains
$$ obj = ClassName(arguments) → the constructor runs || creating an object
$$ class Child(Parent) + super() → reuse of the parent || inheritance
$$ encapsulation + inheritance + polymorphism + abstraction || four pillars of OOP
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Objects: data plus behaviour; attributes; methods. Class: a blueprint; objects are instances; class Student. Self and init: init is the constructor; self means this object; s.greet(). Encapsulation: hide the data; access through methods; underscore balance. Inheritance: class Teacher(Person); reuse code; super(). Polymorphism: same method name; different behaviour; area() of shapes." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Object-oriented programming basics</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Objects</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">data + behaviour</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">attributes</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">methods</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Class</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">blueprint</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">objects = instances</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">class Student</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Constructor</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">__init__</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">self = this object</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">s.greet()</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Encapsulation</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">hide the data</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">access via methods</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">self._balance</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Inheritance</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Teacher(Person)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">reuse code</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">super()</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Polymorphism</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">same method name</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">different behaviour</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">area() of shapes</text></svg><figcaption>Object-oriented programming builds programs from objects created from classes, using four main ideas: encapsulation, inheritance, polymorphism and abstraction.</figcaption></figure>
## mistakes
- Forgetting `self` as the first parameter of a method → **write `def greet(self):`**.
- Writing `name = name` inside `__init__` → **use `self.name = name` so the value is stored in the object.**
- Confusing a class with an object → **the class is the plan, the object is a concrete instance.**
- Using inheritance where there is no “is a” relationship → **a car is not an engine; a car has an engine.**
- Changing an object’s internal data directly from everywhere → **use methods that check the data (encapsulation).**
## memorize
- Class = blueprint; object = instance.
- Attributes = data; methods = behaviour.
- `__init__` is the constructor; self = this object.
- Inheritance: `class Child(Parent):`.
- Four pillars: encapsulation, inheritance, polymorphism, abstraction.
## connections
This lesson builds on **Functions**, **Python: dictionaries and files**, **Python: strings and lists** and **Variables and data types**.
## advanced
**Composition versus inheritance.** Besides “is a” relationships, objects often have **“has a”** relationships: a car *has* an engine, a school *has* classes. This is modelled by **composition** — one object stores other objects as attributes: `self.engine = Engine()`. Many programmers prefer composition to deep chains of inheritance, because it is more flexible and easier to change.

**Special methods.** Python classes can define special methods with double underscores to work with built-in operations: `__str__` defines how an object is printed, `__len__` makes `len(obj)` work, and `__add__` defines what `+` means for your objects. For example, a `Vector` class with `__add__` lets you write `v1 + v2`. This is called **operator overloading** and is another form of polymorphism.
## summary
Object-oriented programming organises a program around objects that combine data, called attributes, and behaviour, called methods. A class is a blueprint, and objects are instances created from it; in Python a class is defined with the keyword class, objects are created by calling the class, and the constructor `__init__` sets their initial attributes. The parameter self refers to the object itself, and methods are called with dot notation. Encapsulation keeps data and methods together and hides internal details, so data is changed only through methods. Inheritance lets a child class reuse and extend a parent class in an “is a” relationship, polymorphism lets different objects respond to the same method call in their own way, and abstraction hides complexity. These four pillars make large programs reusable and easier to maintain.
## revision
- From procedures to objects.
- Classes and objects.
- Attributes, methods and self.
- Encapsulation.
- Inheritance.
- Polymorphism and abstraction.
## practice
What is the difference between a class and an object? :: **A class is a blueprint that describes attributes and methods; an object is a concrete instance created from it.**
Which method is the constructor in Python? :: **`__init__`**
Create an object of class *Book* with the title "Ali and Nino". :: **`b = Book("Ali and Nino")`**
How do you show that class *Dog* inherits from class *Animal*? :: **`class Dog(Animal):`**
## mcq
A blueprint that describes objects is called a… | method | *class | attribute | module || Classes.
In Python, self refers to… | the class | *the current object | the parent class | the module || Self.
Hiding an object’s data and changing it only through methods is… | inheritance | *encapsulation | polymorphism | recursion || Encapsulation.
Calling `area()` on a circle and a square and getting different calculations is… | encapsulation | *polymorphism | inheritance | iteration || Polymorphism.
## written
Describe a class *Student* for a school program: name three attributes and two methods and explain how an object is created. :: **For example, the class Student can have the attributes name, grade and marks (a list), and the methods add mark(mark), which appends a mark to the list, and average(), which returns the average mark. The constructor `__init__(self, name, grade)` sets the name and grade and creates an empty list of marks. An object is created by calling the class: s = Student("Leyla", 11).**
Explain with an example how inheritance helps avoid repeating code. :: **If a program has classes Teacher and Pupil, both need a name, a birth date and a method to show the age. Instead of writing these twice, we create a parent class Person with these attributes and methods, and write class Teacher(Person) and class Pupil(Person). The child classes receive everything from Person automatically and add only their own features, such as subject for Teacher and grade for Pupil.**
## assessment
A concrete object created from a class is called a(n)… | attribute | *instance | constructor | parameter || Objects.
Data stored in an object is held in its… | methods | *attributes | classes | loops || Attributes.
Which line creates an object of class *Car*? | class Car: | *c = Car("BMW") | def Car(self): | import Car || Creating objects.
`super().__init__(name)` is used in a child class to… | delete the parent | *call the parent’s constructor | create a loop | import a module || Inheritance.
Which relationship is suitable for inheritance? | a car and its wheel | *a cat and an animal | a school and its pupils | a book and its pages || Inheritance.
Which is NOT one of the four pillars of OOP? | encapsulation | *compilation | polymorphism | abstraction || Pillars.
## sources
- Ministry of Science and Education of Azerbaijan — Informatics textbook, Grade 11.
- Python Software Foundation — The Python Tutorial: Classes (docs.python.org).
- Allen B. Downey — Think Python, 2nd edition, chapters on classes and objects (greenteapress.com).
