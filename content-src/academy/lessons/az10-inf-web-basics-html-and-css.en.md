@title Web basics: HTML and CSS
@level Grade 10 · Informatics · Computer science
## intro
Every website you visit — a news portal, an online shop, the page of your school — is, at its heart, a set of text files written in two languages: **HTML**, which says *what* is on the page (headings, paragraphs, pictures, links), and **CSS**, which says *how* it looks (colours, fonts, spacing, layout). Your browser downloads these files and turns them into the page you see. Learning HTML and CSS is the first step to creating your own websites, and it also helps you understand how the internet works. In this lesson you will learn how the web delivers pages, the structure of an HTML document, the most important tags, how CSS rules are written and applied, the box model and the basics of responsive design.
## objectives
- Explain how a browser and a server deliver a web page.
- Describe the structure of an HTML document and use the main tags.
- Add links, images and lists to a page with the correct attributes.
- Write CSS rules using selectors, properties and values.
- Explain the box model and the idea of responsive design.
## explanation
**1. How the web works.** The **World Wide Web** was invented in **1989–1991** by **Tim Berners-Lee** at CERN. When you type an address — a **URL** such as *https://www.example.com/about.html* — your **browser** (Chrome, Firefox, Safari, Edge) sends a request to a **web server** using the **HTTP** protocol; the server replies with files: HTML, CSS, images and JavaScript. **HTTPS** is the secure, encrypted version of HTTP, shown by a padlock icon. The browser reads the HTML, applies the CSS and **renders** the page. A URL consists of the **protocol** (https), the **domain name** (www.example.com) and the **path** to a file (/about.html). The three languages of the web have separate jobs: **HTML** for structure, **CSS** for presentation and **JavaScript** for behaviour.

**2. HTML: tags and elements.** **HTML** (HyperText Markup Language) is a **markup language**, not a programming language: it marks parts of a text with **tags** in angle brackets. Most tags come in pairs — an **opening** tag and a **closing** tag with a slash: `<p>This is a paragraph.</p>`. The whole construction is an **element**. Some elements are **empty** and have no closing tag, such as `<br>` (line break) and `<img>`. Elements can be **nested** inside each other, and must be closed in the reverse order: `<p>Visit <b>Baku</b></p>`. Tags can have **attributes** that give extra information, written inside the opening tag as name="value": `<a href="https://azprep.app">`. HTML files are saved with the extension **.html** and can be written in any text editor.

**3. Structure of an HTML document.** Every page starts with `<!DOCTYPE html>`, which tells the browser that it uses **HTML5**. The root element `<html lang="en">` contains two parts. The **head** — `<head>` — holds information *about* the page that is not shown in the window: the `<title>` (shown on the browser tab), `<meta charset="utf-8">` for correct letters, and links to CSS files. The **body** — `<body>` — holds everything visible. Headings go from `<h1>` (most important, normally one per page) to `<h6>`; paragraphs use `<p>`; `<strong>` and `<em>` mark important and emphasised text. HTML5 also has **semantic** elements that describe the meaning of parts of a page: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` and `<footer>`.

**4. Links, images and lists.** A **hyperlink** is made with the `<a>` tag and the **href** attribute: `<a href="contact.html">Contact us</a>`; the text between the tags is what the user clicks. Links can be **absolute** (a full URL) or **relative** (a file on the same site). An **image** uses `<img src="shusha.jpg" alt="Shusha fortress">`: **src** gives the file, and **alt** gives a text description shown if the image does not load and read aloud by screen readers for blind users — it is important for **accessibility**. Lists can be **unordered** `<ul>` (bullets) or **ordered** `<ol>` (numbers), and each item is an `<li>` element. Tables use `<table>`, `<tr>` (row) and `<td>` (cell); forms use `<form>`, `<input>` and `<button>`.

**5. CSS: rules, selectors and properties.** **CSS** (Cascading Style Sheets) describes the appearance of HTML elements. A **CSS rule** consists of a **selector** and a block of **declarations** in curly braces; each declaration is a **property: value** pair ending with a semicolon: `h1 { color: navy; font-size: 32px; }`. Selectors can choose elements by **tag** (`p`), by **class** (`.note` — for many elements with `class="note"`) or by **id** (`#menu` — for one unique element with `id="menu"`). Common properties: `color`, `background-color`, `font-family`, `font-size`, `text-align`, `width`, `margin`, `padding`, `border`. CSS can be written in a separate file connected with `<link rel="stylesheet" href="style.css">` (the best way), inside a `<style>` element, or in a `style` attribute. “Cascading” means that when several rules apply, the more **specific** one or the one written **later** wins.

**6. The box model and responsive design.** In CSS every element is a rectangular **box** made of four layers: the **content**, the **padding** (space inside the border), the **border** and the **margin** (space outside the border, separating it from other elements). For example, a box with `width: 200px; padding: 10px; border: 2px solid gray;` takes 200 + 2 × 10 + 2 × 2 = **224 px** of width plus its margins. Colours can be written as names (`red`), hex codes (`#ff0000`) or `rgb(255, 0, 0)`. Because people visit sites from phones, tablets and computers, pages should use **responsive design**: flexible widths in percentages, the viewport meta tag, **Flexbox** and **Grid** layouts, and **media queries** such as `@media (max-width: 600px) { … }` that change the style on small screens. You can test your page with the browser’s **developer tools** (F12).
## concepts
- The browser requests files from a server over HTTP or HTTPS and renders the page.
- HTML gives structure with tags, elements and attributes; CSS gives appearance.
- A page has a head (information) and a body (visible content).
- Links use a href, images use img src and alt, lists use ul or ol with li.
- A CSS rule: selector { property: value; }; selectors by tag, .class or #id.
- Box model: content, padding, border, margin; responsive design adapts to screens.
## terms
Tag (teq) :: a markup command in angle brackets that marks part of an HTML document.
Element (element) :: an opening tag, its content and the closing tag together.
Attribute (atribut) :: extra information about an element written inside its opening tag.
Selector (selektor) :: the part of a CSS rule that chooses which elements to style.
Box model (blok modeli) :: the CSS idea that each element is a box of content, padding, border and margin.
Responsive design (adaptiv dizayn) :: designing pages so that they adapt to different screen sizes.
## definitions
HTML and CSS :: the two core languages of web pages: HTML (HyperText Markup Language) uses tags and attributes to describe the structure and content of a document — headings, paragraphs, links, images and lists — while CSS (Cascading Style Sheets) uses rules made of selectors and property–value declarations to control its appearance and layout.
## steps
1. Create a file index.html and add the doctype, html, head and body.
2. Write the title and meta charset in the head.
3. Add headings, paragraphs, links, images and lists in the body.
4. Create a file style.css and connect it with a link tag.
5. Write rules: selectors with properties and values.
6. Open the page in a browser and check it on different screen sizes.
## examples
- `<h1>My school</h1>` — the main heading of the page.
- `<a href="https://edu.gov.az">Ministry</a>` — a link.
- `<img src="logo.png" alt="School logo">` — an image with a description.
- `p { color: #333333; line-height: 1.5; }` — a CSS rule for all paragraphs.
- `.warning { background-color: yellow; }` — styles every element with class="warning".
## applications
HTML and CSS are used to build websites, online stores and web applications, email newsletters, e-books and even the interfaces of many mobile and desktop apps; front-end developers and web designers work with them every day, and knowing them helps anyone create a portfolio, a blog or a school project page.
## formulas
$$ selector { property: value; } || CSS rule
$$ total width = width + 2 × padding + 2 × border + 2 × margin || box model
$$ URL = protocol + domain + path || web address
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Web: browser requests; server sends pages; URL and HTTPS. HTML: structure; tags and elements; attributes. Page: head and body; headings h1 to h6; p, a, img. Lists and links: ul, ol, li; a href; img src alt. CSS: appearance; selector and declarations; property: value. Layout: class and id; box model; responsive design." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Web basics: HTML and CSS</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">The web</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">browser ↔ server</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">URL</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">HTTPS</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">HTML</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">structure</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tags & elements</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">attributes</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Page</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">head & body</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">h1 … h6</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">p, a, img</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Content</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ul, ol, li</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a href</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">img src, alt</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">CSS</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">appearance</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">selector { }</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">property: value</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Layout</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">class & id</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">box model</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">responsive</text></svg><figcaption>A web page is built from HTML, which gives it structure, and CSS, which controls how it looks; the browser downloads both from a server and displays the page.</figcaption></figure>
## mistakes
- Forgetting the closing tag or closing nested tags in the wrong order.
- Leaving out the alt attribute of images.
- Using several h1 headings or choosing headings only for their size.
- Forgetting the semicolon between CSS declarations or the dot before a class selector.
- Using the same id for several elements — an id must be unique.
## memorize
- HTML — structure; CSS — appearance; JavaScript — behaviour.
- head — information; body — visible content.
- a href, img src alt, ul ol li.
- selector { property: value; }
- content → padding → border → margin.
## connections
This lesson builds on **Computer networks basics**, **Internet safety**, **Hardware and software**, **Files and folders** and **Presentations**.
## advanced
**Specificity.** When rules conflict, an id selector beats a class selector, and a class beats a tag selector; inline styles beat all of them.

**Accessibility.** Good pages use semantic elements, alt text, enough colour contrast and logical heading order, so that everyone — including people using screen readers — can use them; international guidelines (WCAG) describe these rules.
## summary
A browser requests a web page from a server over HTTP or HTTPS, receives HTML, CSS and other files and renders them. HTML is a markup language that structures content with tags, elements and attributes; every document has a head with information such as the title and a body with the visible content. Headings, paragraphs, links with href, images with src and alt, lists and semantic elements build the page. CSS controls its appearance through rules made of a selector and declarations of properties and values, choosing elements by tag, class or id, and is best kept in a separate stylesheet. Every element is a box of content, padding, border and margin, and responsive design with flexible widths, Flexbox, Grid and media queries makes pages work on any screen.
## revision
- How the web works.
- HTML: tags and elements.
- Structure of an HTML document.
- Links, images and lists.
- CSS: rules, selectors and properties.
- The box model and responsive design.
## practice
Which tag creates a hyperlink, and which attribute gives its address? :: **The a tag with the href attribute.**
Write a CSS rule that makes all h2 headings green. :: **h2 { color: green; }**
What is the total width of a box with width 100px, padding 5px and border 1px (no margin)? :: **112 px (100 + 10 + 2).**
Why is the alt attribute important? :: **It describes the image if it does not load and for screen readers — accessibility.**
## mcq
HTML is mainly responsible for a page’s… | colours | *structure | behaviour | speed || Roles.
Which selector chooses elements with class="box"? | #box | *.box | box | (box) || Selectors.
The visible content of a page goes inside… | head | *body | title | meta || Structure.
Which part of the box model is outside the border? | padding | *margin | content | width || Box model.
## written
Write a small HTML page with a title, a heading, a paragraph and a link, and explain its parts. :: **`<!DOCTYPE html>`, `<html>`, `<head><title>My page</title></head>`, `<body><h1>Hello</h1><p>About me.</p><a href="https://azprep.app">AzPrep</a></body></html>` — the head holds the title shown on the tab; the body holds the heading, paragraph and clickable link.**
Explain the difference between a class and an id in CSS. :: **A class (written .name) can be given to many elements to style them the same way; an id (written #name) must be unique and identifies only one element on the page; id selectors are more specific than class selectors.**
## assessment
The World Wide Web was invented by… | Bill Gates | *Tim Berners-Lee | Steve Jobs | Alan Turing || History.
The secure version of HTTP is… | FTP | *HTTPS | HTML | URL || Protocols.
Which element is an ordered (numbered) list? | ul | *ol | li | dl || Lists.
In `color: red;` the word “color” is… | a selector | *a property | a value | a tag || CSS.
The best way to connect a CSS file is… | a style attribute | *a link element in the head | a comment | an img tag || CSS.
Media queries are used for… | adding images | *responsive design | creating links | encrypting data || Responsive design.
## sources
- MDN Web Docs (Mozilla) — Learn web development: HTML and CSS basics (developer.mozilla.org).
- W3C — HTML and CSS standards (w3.org).
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 10.
