@title Vebin əsasları: HTML və CSS
@level 10-cu sinif · İnformatika · Kompüter elmləri
## intro
Ziyarət etdiyin hər bir sayt — xəbər portalı, onlayn mağaza, məktəbinin səhifəsi — mahiyyətcə iki dildə yazılmış mətn faylları toplusudur: səhifədə *nəyin* olduğunu (başlıqlar, abzaslar, şəkillər, keçidlər) bildirən **HTML** və onun *necə* göründüyünü (rənglər, şriftlər, boşluqlar, yerləşmə) bildirən **CSS**. Brauzerin bu faylları yükləyir və onları gördüyün səhifəyə çevirir. HTML və CSS-i öyrənmək öz saytlarını yaratmağa doğru ilk addımdır, həm də internetin necə işlədiyini anlamağa kömək edir. Bu dərsdə vebin səhifələri necə çatdırdığını, HTML sənədinin quruluşunu, ən vacib teqləri, CSS qaydalarının necə yazılıb tətbiq olunduğunu, blok modelini və adaptiv dizaynın əsaslarını öyrənəcəksən.
## objectives
- Brauzerin və serverin veb-səhifəni necə çatdırdığını izah etmək.
- HTML sənədinin quruluşunu təsvir etmək və əsas teqlərdən istifadə etmək.
- Səhifəyə düzgün atributlarla keçidlər, şəkillər və siyahılar əlavə etmək.
- Selektorlar, xassələr və dəyərlərlə CSS qaydaları yazmaq.
- Blok modelini və adaptiv dizayn ideyasını izah etmək.
## explanation
**1. Veb necə işləyir.** **Ümumdünya hörümçək toru** (World Wide Web) **1989–1991**-ci illərdə CERN-də **Tim Berners-Li** tərəfindən yaradılmışdır. Ünvanı — məsələn *https://www.example.com/about.html* kimi **URL**-i yazdıqda **brauzerin** (Chrome, Firefox, Safari, Edge) **HTTP** protokolu ilə **veb-serverə** sorğu göndərir; server fayllarla cavab verir: HTML, CSS, şəkillər və JavaScript. **HTTPS** HTTP-nin qorunan, şifrələnmiş versiyasıdır və qıfıl nişanı ilə göstərilir. Brauzer HTML-i oxuyur, CSS-i tətbiq edir və səhifəni **təsvir edir** (render). URL **protokoldan** (https), **domen adından** (www.example.com) və fayla gedən **yoldan** (/about.html) ibarətdir. Vebin üç dilinin ayrı vəzifələri var: **HTML** — struktur, **CSS** — tərtibat, **JavaScript** — davranış.

**2. HTML: teqlər və elementlər.** **HTML** (HyperText Markup Language — hipermətn nişanlama dili) proqramlaşdırma dili deyil, **nişanlama dilidir**: o, mətnin hissələrini bucaq mötərizələri içində **teqlərlə** nişanlayır. Teqlərin çoxu cütdür — **açılan** və maili xətli **bağlanan** teq: `<p>This is a paragraph.</p>`. Bütün bu quruluş **element** adlanır. Bəzi elementlər **boşdur** və bağlanan teqi yoxdur, məsələn `<br>` (sətir keçidi) və `<img>`. Elementlər bir-birinin içinə **yerləşdirilə** bilər və onları tərs ardıcıllıqla bağlamaq lazımdır: `<p>Visit <b>Baku</b></p>`. Teqlərin əlavə məlumat verən **atributları** ola bilər, onlar açılan teqin içində name="value" şəklində yazılır: `<a href="https://azprep.app">`. HTML faylları **.html** genişlənməsi ilə saxlanılır və istənilən mətn redaktorunda yazıla bilər.

**3. HTML sənədinin quruluşu.** Hər səhifə brauzerə **HTML5**-dən istifadə olunduğunu bildirən `<!DOCTYPE html>` ilə başlayır. Kök element `<html lang="az">` iki hissədən ibarətdir. **Baş hissə** — `<head>` pəncərədə göstərilməyən, səhifə *haqqında* məlumatı saxlayır: `<title>` (brauzer vərəqində göstərilir), düzgün hərflər üçün `<meta charset="utf-8">` və CSS fayllarına keçidlər. **Gövdə** — `<body>` bütün görünən məzmunu saxlayır. Başlıqlar `<h1>`-dən (ən vacib, adətən səhifədə bir dənə) `<h6>`-ya qədər olur; abzaslar `<p>` ilə verilir; `<strong>` və `<em>` vacib və vurğulanmış mətni ayırır. HTML5-də səhifə hissələrinin mənasını təsvir edən **semantik** elementlər də var: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` və `<footer>`.

**4. Keçidlər, şəkillər və siyahılar.** **Hiperkeçid** `<a>` teqi və **href** atributu ilə yaradılır: `<a href="contact.html">Contact us</a>`; teqlər arasındakı mətn istifadəçinin kliklədiyi hissədir. Keçidlər **mütləq** (tam URL) və ya **nisbi** (eyni saytdakı fayl) ola bilər. **Şəkil** belə verilir: `<img src="shusha.jpg" alt="Shusha fortress">`: **src** faylı, **alt** isə şəkil yüklənmədikdə göstərilən və görmə qabiliyyəti olmayan istifadəçilər üçün ekran oxuyucuları tərəfindən səsləndirilən mətn təsvirini verir — bu, **əlçatanlıq** üçün vacibdir. Siyahılar **nişanlı** `<ul>` və ya **nömrəli** `<ol>` ola bilər, hər bənd isə `<li>` elementidir. Cədvəllərdə `<table>`, `<tr>` (sətir) və `<td>` (xana), formalarda isə `<form>`, `<input>` və `<button>` işlədilir.

**5. CSS: qaydalar, selektorlar və xassələr.** **CSS** (Cascading Style Sheets — kaskad üslub cədvəlləri) HTML elementlərinin görünüşünü təsvir edir. **CSS qaydası** **selektordan** və fiqurlu mötərizələrdəki **elanlar** blokundan ibarətdir; hər elan nöqtəli vergüllə bitən **xassə: dəyər** cütüdür: `h1 { color: navy; font-size: 32px; }`. Selektorlar elementləri **teqə** (`p`), **sinfə** (`.note` — `class="note"` olan çoxlu element üçün) və ya **identifikatora** (`#menu` — `id="menu"` olan yeganə element üçün) görə seçir. Tez-tez işlənən xassələr: `color`, `background-color`, `font-family`, `font-size`, `text-align`, `width`, `margin`, `padding`, `border`. CSS `<link rel="stylesheet" href="style.css">` ilə qoşulan ayrıca faylda (ən yaxşı üsul), `<style>` elementinin içində və ya `style` atributunda yazıla bilər. “Kaskad” o deməkdir ki, bir neçə qayda tətbiq oluna bildikdə daha **spesifik** olan və ya **sonra** yazılan qalib gəlir.

**6. Blok modeli və adaptiv dizayn.** CSS-də hər element dörd qatdan ibarət düzbucaqlı **blokdur**: **məzmun**, **daxili boşluq** (padding — çərçivənin içindəki sahə), **çərçivə** (border) və **xarici boşluq** (margin — çərçivədən kənardakı, bloku digər elementlərdən ayıran sahə). Məsələn, `width: 200px; padding: 10px; border: 2px solid gray;` olan blok eninə 200 + 2 × 10 + 2 × 2 = **224 px** üstəgəl xarici boşluqlar qədər yer tutur. Rənglər adlarla (`red`), on altılıq kodlarla (`#ff0000`) və ya `rgb(255, 0, 0)` kimi yazılır. İnsanlar saytlara telefonlardan, planşetlərdən və kompüterlərdən daxil olduğu üçün səhifələr **adaptiv dizayndan** istifadə etməlidir: faizlə çevik en, viewport meta teqi, **Flexbox** və **Grid** düzülüşləri, kiçik ekranlarda üslubu dəyişən `@media (max-width: 600px) { … }` kimi **media sorğuları**. Səhifəni brauzerin **tərtibatçı alətləri** (F12) ilə yoxlamaq olar.
## concepts
- Brauzer HTTP və ya HTTPS ilə serverdən faylları sorğulayır və səhifəni təsvir edir.
- HTML teqlər, elementlər və atributlarla struktur verir; CSS görünüş verir.
- Səhifənin head (məlumat) və body (görünən məzmun) hissələri var.
- Keçidlər — a href, şəkillər — img src və alt, siyahılar — li ilə ul və ya ol.
- CSS qaydası: selektor { xassə: dəyər; }; selektorlar teqə, .sinfə və ya #id-yə görə.
- Blok modeli: məzmun, padding, border, margin; adaptiv dizayn ekranlara uyğunlaşır.
## terms
Teq (tag) :: HTML sənədinin hissəsini nişanlayan, bucaq mötərizələri içində yazılan nişanlama əmri.
Element (element) :: açılan teq, onun məzmunu və bağlanan teq birlikdə.
Atribut (attribute) :: elementin açılan teqində yazılan əlavə məlumat.
Selektor (selector) :: CSS qaydasının hansı elementlərin tərtib ediləcəyini seçən hissəsi.
Blok modeli (box model) :: hər elementin məzmun, padding, border və margin-dən ibarət blok olması barədə CSS ideyası.
Adaptiv dizayn (responsive design) :: müxtəlif ekran ölçülərinə uyğunlaşan səhifələrin yaradılması.
## definitions
HTML və CSS :: veb-səhifələrin iki əsas dili: HTML (hipermətn nişanlama dili) teqlər və atributlar vasitəsilə sənədin quruluşunu və məzmununu — başlıqları, abzasları, keçidləri, şəkilləri və siyahıları təsvir edir, CSS (kaskad üslub cədvəlləri) isə selektorlardan və “xassə — dəyər” elanlarından ibarət qaydalarla onun görünüşünü və elementlərin yerləşməsini idarə edir.
## steps
1. index.html faylı yarat və doctype, html, head və body əlavə et.
2. head hissəsində title və meta charset yaz.
3. body hissəsinə başlıqlar, abzaslar, keçidlər, şəkillər və siyahılar əlavə et.
4. style.css faylı yarat və onu link teqi ilə qoş.
5. Qaydalar yaz: xassə və dəyərləri olan selektorlar.
6. Səhifəni brauzerdə aç və müxtəlif ölçülü ekranlarda yoxla.
## examples
- `<h1>My school</h1>` — səhifənin əsas başlığı.
- `<a href="https://edu.gov.az">Ministry</a>` — keçid.
- `<img src="logo.png" alt="School logo">` — təsviri olan şəkil.
- `p { color: #333333; line-height: 1.5; }` — bütün abzaslar üçün CSS qaydası.
- `.warning { background-color: yellow; }` — class="warning" olan hər elementi tərtib edir.
## applications
HTML və CSS saytların, onlayn mağazaların və veb-tətbiqlərin, e-poçt göndərişlərinin, elektron kitabların və hətta bir çox mobil və masaüstü tətbiqlərin interfeyslərinin yaradılmasında istifadə olunur; frontend tərtibatçılar və veb-dizaynerlər hər gün onlarla işləyir, onları bilmək isə hər kəsə portfolio, bloq və ya məktəb layihəsi səhifəsi yaratmağa kömək edir.
## formulas
$$ selektor { xassə: dəyər; } || CSS qaydası
$$ tam en = width + 2 × padding + 2 × border + 2 × margin || blok modeli
$$ URL = protokol + domen + yol || veb-ünvan
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Veb: brauzer sorğu göndərir; server səhifələri göndərir; URL və HTTPS. HTML: struktur; teqlər və elementlər; atributlar. Səhifə: head və body; h1-dən h6-ya başlıqlar; p, a, img. Məzmun: ul, ol, li; a href; img src alt. CSS: görünüş; selektor və elanlar; xassə: dəyər. Tərtibat: class və id; blok modeli; adaptiv dizayn." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Vebin əsasları: HTML və CSS</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Veb</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">brauzer ↔ server</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">URL</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">HTTPS</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">HTML</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">struktur</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">teqlər və elementlər</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">atributlar</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Səhifə</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">head və body</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">h1 … h6</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">p, a, img</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Məzmun</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ul, ol, li</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a href</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">img src, alt</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">CSS</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">görünüş</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">selektor { }</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">xassə: dəyər</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Tərtibat</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">class və id</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">blok modeli</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">adaptivlik</text></svg><figcaption>Veb-səhifə ona struktur verən HTML-dən və görünüşünü idarə edən CSS-dən qurulur; brauzer hər ikisini serverdən yükləyir və səhifəni göstərir.</figcaption></figure>
## mistakes
- Bağlanan teqi unutmaq və ya iç-içə teqləri səhv ardıcıllıqla bağlamaq.
- Şəkillərin alt atributunu buraxmaq.
- Bir neçə h1 başlığı işlətmək və ya başlıqları yalnız ölçüsünə görə seçmək.
- CSS elanları arasında nöqtəli vergülü və ya sinif selektorundan əvvəl nöqtəni unutmaq.
- Eyni id-ni bir neçə elementə vermək — id unikal olmalıdır.
## memorize
- HTML — struktur; CSS — görünüş; JavaScript — davranış.
- head — məlumat; body — görünən məzmun.
- a href, img src alt, ul ol li.
- selektor { xassə: dəyər; }
- məzmun → padding → border → margin.
## connections
Bu dərs **Kompüter şəbəkələrinin əsasları**, **İnternetdə təhlükəsizlik**, **Aparat və proqram təminatı**, **Fayllar və qovluqlar** və **Təqdimatlar** mövzularına əsaslanır.
## advanced
**Spesifiklik.** Qaydalar toqquşduqda id selektoru sinif selektorundan, sinif isə teq selektorundan güclüdür; daxili (inline) üslublar hamısından güclüdür.

**Əlçatanlıq.** Yaxşı səhifələr semantik elementlərdən, alternativ mətndən, kifayət qədər rəng kontrastından və başlıqların məntiqi ardıcıllığından istifadə edir ki, ekran oxuyucularından istifadə edənlər də daxil olmaqla hər kəs onlardan yararlana bilsin; bu qaydaları beynəlxalq WCAG tövsiyələri təsvir edir.
## summary
Brauzer HTTP və ya HTTPS ilə serverdən veb-səhifə sorğulayır, HTML, CSS və digər faylları alır və onları təsvir edir. HTML məzmunu teqlər, elementlər və atributlarla strukturlaşdıran nişanlama dilidir; hər sənəddə title kimi məlumatları saxlayan head və görünən məzmunu saxlayan body var. Başlıqlar, abzaslar, href ilə keçidlər, src və alt ilə şəkillər, siyahılar və semantik elementlər səhifəni təşkil edir. CSS onun görünüşünü selektordan və xassə-dəyər elanlarından ibarət qaydalarla idarə edir, elementləri teqə, sinfə və ya id-yə görə seçir və onu ayrıca üslub faylında saxlamaq daha yaxşıdır. Hər element məzmun, padding, border və margin-dən ibarət blokdur, çevik en, Flexbox, Grid və media sorğuları ilə adaptiv dizayn isə səhifələrin istənilən ekranda işləməsini təmin edir.
## revision
- Veb necə işləyir.
- HTML: teqlər və elementlər.
- HTML sənədinin quruluşu.
- Keçidlər, şəkillər və siyahılar.
- CSS: qaydalar, selektorlar və xassələr.
- Blok modeli və adaptiv dizayn.
## practice
Hansı teq hiperkeçid yaradır və hansı atribut onun ünvanını verir? :: **href atributu ilə a teqi.**
Bütün h2 başlıqlarını yaşıl edən CSS qaydası yaz. :: **h2 { color: green; }**
width 100px, padding 5px və border 1px olan blokun (margin olmadan) tam eni nə qədərdir? :: **112 px (100 + 10 + 2).**
alt atributu nə üçün vacibdir? :: **Şəkil yüklənmədikdə və ekran oxuyucuları üçün onu təsvir edir — bu, əlçatanlıqdır.**
## mcq
HTML əsasən səhifənin nəyinə cavabdehdir? | rənglərinə | *quruluşuna | davranışına | sürətinə || Rollar.
Hansı selektor class="box" olan elementləri seçir? | #box | *.box | box | (box) || Selektorlar.
Səhifənin görünən məzmunu nəyin içində yerləşir? | head | *body | title | meta || Quruluş.
Blok modelinin hansı hissəsi çərçivədən kənardadır? | padding | *margin | məzmun | width || Blok modeli.
## written
Vərəq başlığı, başlıq, abzas və keçidi olan kiçik HTML səhifəsi yaz və onun hissələrini izah et. :: **`<!DOCTYPE html>`, `<html>`, `<head><title>My page</title></head>`, `<body><h1>Hello</h1><p>About me.</p><a href="https://azprep.app">AzPrep</a></body></html>` — head vərəqdə göstərilən title-ı saxlayır; body başlığı, abzası və kliklənən keçidi saxlayır.**
CSS-də sinif ilə id arasındakı fərqi izah et. :: **Sinif (.name kimi yazılır) eyni cür tərtib etmək üçün çoxlu elementə verilə bilər; id (#name kimi yazılır) unikal olmalıdır və səhifədə yalnız bir elementi bildirir; id selektorları sinif selektorlarından daha spesifikdir.**
## assessment
Ümumdünya hörümçək torunu kim yaradıb? | Bill Qeyts | *Tim Berners-Li | Stiv Cobs | Alan Türinq || Tarix.
HTTP-nin qorunan versiyası… | FTP | *HTTPS | HTML | URL || Protokollar.
Hansı element nömrəli siyahı yaradır? | ul | *ol | li | dl || Siyahılar.
`color: red;` ifadəsində “color” sözü… | selektordur | *xassədir | dəyərdir | teqdir || CSS.
CSS faylını qoşmağın ən yaxşı üsulu… | style atributu | *head-də link elementi | şərh | img teqi || CSS.
Media sorğuları nə üçün istifadə olunur? | şəkil əlavə etmək | *adaptiv dizayn | keçid yaratmaq | verilənləri şifrələmək || Adaptiv dizayn.
## sources
- MDN Web Docs (Mozilla) — Learn web development: HTML and CSS basics (developer.mozilla.org).
- W3C — HTML və CSS standartları (w3.org).
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 10-cu sinif.
