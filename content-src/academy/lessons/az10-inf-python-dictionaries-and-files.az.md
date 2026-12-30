@title Python: lüğətlər və fayllar
@level 10-cu sinif · İnformatika · Kompüter elmləri
## intro
Telefon kitabçasını təsəvvür et: **adı** axtarırsan və hər səhifəni oxumadan dərhal **nömrəni** tapırsan. Python-da məhz belə işləyən verilənlər strukturu var — **lüğət**. Proqram bağlandıqda isə onun dəyişənlərindəki hər şey yox olur; qiymətləri, xalları və ya parametrləri növbəti dəfəyə qədər saxlamaq üçün proqram onları **fayla** yazmalıdır. Lüğətlər və fayllar birlikdə faydalı proqramlar yazmağa imkan verir: söz sayğacı, sinif jurnalı, söz öyrənmə proqramı və ya sadə kontakt siyahısı. Bu dərsdə lüğətləri yaratmağı və dəyişməyi, onları dövrdə gəzməyi, onların köməyi ilə saymağı, həmçinin mətn fayllarını təhlükəsiz oxumağı və yazmağı öyrənəcəksən.
## objectives
- Lüğətlər yaratmaq və dəyərləri açara görə almaq.
- Lüğət elementlərini əlavə etmək, dəyişmək, silmək və dövrdə gəzmək.
- Təkrarlanmaları saymaq üçün lüğətdən istifadə etmək.
- Mətn fayllarını müxtəlif rejimlərdə açmaq, oxumaq və yazmaq.
- Verilənləri emal etmək üçün faylları və lüğətləri birləşdirmək.
## explanation
**1. Lüğət nədir?** **Lüğət** (`dict`) verilənləri fiqurlu mötərizələr içində **“açar — dəyər” cütləri** şəklində saxlayır: `capitals = {"Azerbaijan": "Baku", "Georgia": "Tbilisi", "Türkiye": "Ankara"}`. Hər **açardan** sonra iki nöqtə və onun **dəyəri** gəlir. Elementlərin mövqeyə (0, 1, 2…) görə tapıldığı siyahıdan fərqli olaraq, lüğət dəyəri **açara** görə tapır: `capitals["Georgia"]` `"Tbilisi"` verir. Açarlar **unikal** və **dəyişməz** (sətirlər, ədədlər, kortejlər) olmalıdır; dəyərlər isə istənilən şey, hətta siyahılar və ya başqa lüğətlər ola bilər. Python 3.7-dən başlayaraq lüğətlər elementlərin əlavə olunma ardıcıllığını saxlayır. Boş lüğət `{}`-dir, `len(d)` isə cütlərin sayını verir.

**2. Dəyərlərə müraciət və onların dəyişdirilməsi.** `d[key]` dəyəri qaytarır, lakin açar yoxdursa, **KeyError** xətası verir. Daha təhlükəsiz `d.get(key)` metodu `None`, `d.get(key, 0)` isə **susmaya görə dəyər** qaytarır. `in` operatoru açarın olub-olmadığını yoxlayır: `if "Iran" in capitals:`. `d[key] = value` mənimsətməsi yeni cüt **əlavə edir** və ya mövcud açarın dəyərini **əvəz edir**: `capitals["Iran"] = "Tehran"`. Cütü silmək üçün `del d[key]` və ya silinən dəyəri də qaytaran `d.pop(key)` işlət. Lüğətlər də siyahılar kimi **dəyişkəndir**.

**3. Lüğətin dövrdə gəzilməsi.** Lüğət üzrə `for` dövrü onun **açarlarını** gəzir: `for country in capitals: print(country)`. `d.values()` yalnız dəyərləri, `d.items()` isə iki dəyişənə ayrıla bilən **cütləri** verir: `for country, city in capitals.items(): print(country, "→", city)`. `d.keys()` açarları qaytarır. Əlifba sırası ilə çap etmək üçün `sorted(d)` işlət. Lüğətlər siyahısı qeydləri saxlamağın geniş yayılmış üsuludur: `students = [{"name": "Aysel", "mark": 5}, {"name": "Murad", "mark": 4}]`.

**4. Lüğətlə saymaq.** Klassik tapşırıq hər elementin neçə dəfə rast gəldiyini saymaqdır. Boş lüğətdən başla və hər element üçün onun sayğacını artır: `counts = {}`, sonra `for w in words: counts[w] = counts.get(w, 0) + 1`. *“the cat and the dog”* sözləri üçün nəticə `{"the": 2, "cat": 1, "and": 1, "dog": 1}` olur. Ən çox rast gələn elementi tapmaq üçün: `best = max(counts, key=counts.get)`. Eyni ideya hərfləri, səsləri, qiymətləri və ya sayta daxilolmaları saymaq üçün də yararlıdır.

**5. Fayllar: açmaq və yazmaq.** **Mətn faylı** simvolları diskdə daimi saxlayır. `open(name, mode)` funksiyası faylı açır; əsas **rejimlər**: `"r"` — **oxuma** (susmaya görə; fayl yoxdursa, xəta), `"w"` — **yazma** (faylı yaradır və ya köhnə məzmununu **silir**) və `"a"` — **əlavə etmə** (sona əlavə edir). Ən təhlükəsiz forma **with** işlədir, o, xəta baş versə belə **faylı avtomatik bağlayır**: `with open("marks.txt", "w") as f: f.write("Aysel 5\n")`. `write()` metodu yalnız sətir qəbul edir, buna görə ədədləri `str()` ilə çevirmək, yeni sətir üçün isə `"\n"` əlavə etmək lazımdır. `encoding="utf-8"` parametri *ə, ş, ğ* kimi hərflərin düzgün saxlanmasını təmin edir.

**6. Faylların oxunması və verilənlərin emalı.** `f.read()` bütün faylı bir sətir kimi qaytarır; `f.readlines()` sətirlər siyahısını; ən sadə üsul isə dövrdür: `for line in f:` hər dəfə bir sətir oxuyur. Hər sətir `"\n"` ilə bitir, buna görə onu silmək üçün `line.strip()`, sətri hissələrə bölmək üçün isə `line.split()` işlət. Misal — qiymətləri lüğətə oxumaq: `with open("marks.txt", encoding="utf-8") as f:`, sonra `for line in f: name, mark = line.split()` və `marks[name] = int(mark)`. Fayldan oxunan mətn həmişə **sətirdir** və hesablamalar üçün `int` və ya `float` tipinə çevrilməlidir. Fayl olmaya bilərsə, `try` / `except FileNotFoundError` proqramın qəzaya uğramasının qarşısını alır. **CSV** faylları cədvəlləri vergüllə ayrılmış dəyərlər sətirləri kimi saxlayır və eyni qaydada emal olunur.
## concepts
- Lüğət “açar — dəyər” cütlərini saxlayır; dəyərlər mövqeyə görə deyil, açara görə tapılır.
- Açarlar unikal və dəyişməzdir; `d.get(key, default)` KeyError-dan qaçmağa imkan verir.
- `d[key] = value` əlavə edir və ya dəyişir; `del` və `pop` silir.
- Dövrlər: `for k in d`, `d.values()`, `d.items()`.
- Fayllar: "r", "w", "a" rejimləri; `with` faylı avtomatik bağlayır.
- Fayldan oxunan verilənlər mətndir: təmizlə, böl və çevir.
## terms
Lüğət (dictionary) :: “açar — dəyər” cütlərini saxlayan Python verilənlər strukturu.
Açar (key) :: lüğətdə dəyəri tapmaq üçün istifadə olunan unikal nişan.
Dəyər (value) :: açarla əlaqəli verilən.
Fayl rejimi (file mode) :: faylın açılma üsulu: oxuma, yazma və ya əlavə etmə.
Əlavə etmək (append) :: verilənləri silmədən faylın sonuna əlavə etmək.
Kodlaşdırma (encoding) :: simvolları baytlara çevirmə qaydası, məsələn UTF-8.
## definitions
Lüğət :: fiqurlu mötərizələrdə yazılan, “açar — dəyər” cütlərindən ibarət dəyişkən Python kolleksiyası; burada hər unikal və dəyişməz açar öz dəyərini saxlamaq və sürətlə almaq üçün istifadə olunur; lüğətlər axtarış, sayma və qeydlərin saxlanması üçün işlədilir və çox vaxt fayllardan oxunan verilənlərlə doldurulur.
## steps
1. Faylı `with open(name, mode, encoding="utf-8") as f` ilə aç.
2. Onu `for line in f` ilə sətir-sətir oxu.
3. Hər sətri `strip()` və `split()` ilə təmizlə və böl.
4. Ədədləri `int()` və ya `float()` ilə çevir.
5. Verilənləri lüğətdə saxla və ya say.
6. Nəticələri "w" və ya "a" rejimində yaz, ədədləri sətrə çevirərək.
## examples
- `ages = {"Aysel": 16, "Murad": 15}`; `ages["Aysel"]` → **16**.
- `ages.get("Leyla", 0)` → **0** (xətasız).
- `for name, age in ages.items(): print(name, age)`.
- `with open("log.txt", "a") as f: f.write("Start\n")` sona sətir əlavə edir.
- `"Aysel 5\n".strip().split()` → **["Aysel", "5"]**.
## applications
Lüğətlər və fayllar demək olar ki, hər real proqramda istifadə olunur: tətbiqlərin parametrləri və tərcümələri “açar — dəyər” cütləri kimi saxlanılır, veb-saytlar verilənləri Python lüğətlərinə bənzəyən JSON formatında mübadilə edir, məktəb sistemləri jurnalları fayllarda saxlayır, verilənlər mütəxəssisləri isə məlumatı saymaq və təhlil etmək üçün böyük CSV fayllarını oxuyur.
## formulas
$$ d[key] = value || cütü əlavə etmək və ya dəyişmək
$$ counts[x] = counts.get(x, 0) + 1 || sayma şablonu
$$ with open(name, mode) as f || "r" oxuma, "w" yazma, "a" əlavə etmə
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Lüğət: açar dəyər cütləri; fiqurlu mötərizələr; açarlar unikaldır. Müraciət: d[key]; d.get(key, default); key in d. Dəyişmə: d[key] = value; del d[key]; pop. Dövrlər: for k in d; d.items(); d.values(). Fayllar: open(name, mode); r, w, a rejimləri; with faylı bağlayır. Oxuma: read(); for line in f; strip və split." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Python: lüğətlər və fayllar</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Lüğət</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">açar → dəyər</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">{ } mötərizə</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">unikal açarlar</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Müraciət</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d[key]</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d.get(key, 0)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">key in d</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Dəyişmə</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d[key] = value</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">del d[key]</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">d.pop(key)</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Dövrlər</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">for k in d</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d.items()</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">d.values()</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Fayllar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">open(name, mode)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">"r" / "w" / "a"</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">with … as f</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Oxuma</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f.read()</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">for line in f</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">strip(), split()</text></svg><figcaption>Lüğət sürətli axtarış üçün “açar — dəyər” cütlərini saxlayır, fayllar isə proqrama verilənləri saxlamağa və iş bitdikdən sonra yenidən oxumağa imkan verir.</figcaption></figure>
## mistakes
- Olmayan açara `d[key]` ilə müraciət edib KeyError almaq — `get` və ya `in` yoxlamasından istifadə et.
- Mövcud faylı "w" rejimində açıb təsadüfən məzmununu silmək.
- `write()` metodunun sətir tələb etdiyini və yeni sətri avtomatik əlavə etmədiyini unutmaq.
- Fayldan oxunan mətnlə onu ədədə çevirmədən hesablama aparmaq.
- Siyahını lüğət açarı kimi işlətmək — açarlar dəyişməz olmalıdır.
## memorize
- `{key: value}` — lüğət.
- `get(key, default)` — təhlükəsiz müraciət.
- `items()` — açar və dəyər birlikdə.
- "r", "w", "a" — oxuma, yazma, əlavə etmə.
- `with` faylı bağlayır.
## connections
Bu dərs **Python: sətirlər və siyahılar**, **Siyahılar və dövrlər**, **Funksiyalar**, **Dəyişənlər və verilənlərin tipləri** və **Verilənlər bazası: cədvəllər və sorğular** mövzularına əsaslanır.
## advanced
**JSON.** `json` modulu lüğəti `json.dump(d, f)` ilə fayla yazır və `json.load(f)` ilə yükləyir, ədədləri və iç-içə strukturları saxlayır.

**Sürət.** Lüğətdə açarın axtarılması onun ölçüsündən asılı olmayaraq demək olar ki, eyni vaxt aparır, çünki Python **heş-cədvəldən** istifadə edir; siyahıda axtarış isə o böyüdükcə yavaşlayır.
## summary
Lüğət “açar — dəyər” cütlərini fiqurlu mötərizələrdə saxlayır və dəyərləri mövqeyə görə deyil, unikal və dəyişməz açarlara görə tapır. Dəyərlər kvadrat mötərizələrlə və ya daha təhlükəsiz `get` metodu ilə oxunur, mənimsətmə ilə əlavə olunur və ya dəyişdirilir, `del` və ya `pop` ilə silinir; dövrlər açarları, dəyərləri və ya `items()` ilə cütləri gəzə bilər. Geniş yayılmış şablon təkrarlanmaları sayır: `counts[x] = counts.get(x, 0) + 1`. Fayllar proqram bitdikdən sonra verilənləri saxlayır: `open` oxuma, yazma və əlavə etmə rejimlərindən istifadə edir, `with` təlimatı isə faylı avtomatik bağlayır. Fayldan oxunan mətn hesablamalardan əvvəl təmizlənməli, bölünməli və ədədlərə çevrilməlidir, yazmaq üçün isə açıq yeni sətir işarəli sətirlər lazımdır. Lüğətlər və fayllar birlikdə proqramlara real verilənləri saxlamağa, axtarmağa və təhlil etməyə imkan verir.
## revision
- Lüğət nədir?
- Dəyərlərə müraciət və onların dəyişdirilməsi.
- Lüğətin dövrdə gəzilməsi.
- Lüğətlə saymaq.
- Fayllar: açmaq və yazmaq.
- Faylların oxunması və verilənlərin emalı.
## practice
`d = {"a": 1, "b": 2}` üçün `d.get("c", 0)` nəyə bərabərdir? :: **0**
Faylı açarkən "a" rejimi nə edir? :: **Faylı əlavə etmə üçün açır — silmədən sona əlavə edir.**
`d`-nin hər açarını və dəyərini çap edən kod yaz. :: **for k, v in d.items(): print(k, v)**
`len({"x": 5, "y": 7, "z": 9})` nəyə bərabərdir? :: **3**
## mcq
Hansı mötərizələr lüğət yaradır? | [ ] | *{ } | ( ) | < > || Sintaksis.
Olmayan açar üçün `d["x"]` nəyə səbəb olur? | None | *KeyError | 0 | boş sətir || Müraciət.
Hansı rejim mövcud faylı silir? | "r" | *"w" | "a" | "rb" || Rejimlər.
`d.items()` nə qaytarır? | yalnız açarları | *“açar — dəyər” cütlərini | yalnız dəyərləri | uzunluğu || Dövrlər.
## written
Sözdə hər hərfin neçə dəfə rast gəldiyini sayan proqram yaz. :: **`counts = {}`, sonra `for ch in word: counts[ch] = counts.get(ch, 0) + 1`, sonra `print(counts)` — hər hərf üçün sayğac `get` sayəsində 0-dan başlayır və 1 artır.**
`with open(...)` ifadəsinin `open` və `close`-u özün çağırmaqdan nə üçün daha yaxşı olduğunu izah et. :: **`with` blokun sonunda, hətta xəta baş versə belə, faylı avtomatik bağlayır, buna görə verilənlər düzgün saxlanılır və fayl açıq qalmır; həm də kod daha qısadır.**
## assessment
Lüğət dəyəri nəyə görə tapır? | mövqeyə | *açara | uzunluğa | tipə || Lüğətlər.
`counts.get(x, 0) + 1` nə üçün istifadə olunur? | çeşidləmə | *sayma | silmə | fayl açma || Sayma.
Bunlardan hansı lüğət açarı ola bilər? | siyahı | *sətir | başqa lüğət | çoxluq || Açarlar.
`open` funksiyasının susmaya görə rejimi… | "w" | *"r" | "a" | "b" || Rejimlər.
`for line in f:` hər sətri necə verir? | ədəd kimi | *sonunda yeni sətir işarəsi olan sətir kimi | siyahı kimi | simvolsuz || Oxuma.
`del d["a"]`… | "a" açarını əlavə edir | *"a" açarını və onun dəyərini silir | "a"-nın adını dəyişir | bütün lüğəti təmizləyir || Dəyişmə.
## sources
- Python Software Foundation — The Python Tutorial: Dictionaries; Reading and Writing Files (docs.python.org).
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 10-cu sinif.
- W3Schools — Python Dictionaries and File Handling (w3schools.com).
