@title Python: ilk proqramlar
@level 8-ci sinif · İnformatika · Alqoritmlər və proqramlaşdırma
## intro
YouTube-un tövsiyə sistemi, Instagram-ın serverləri və NASA-nın verilənlər təhlili dünyanın ən populyar proqramlaşdırma dillərindən biri olan **Python**-dan istifadə edir. Onun kodu qısa və oxunaqlıdır, demək olar ki, ingilis dilindəki mətn kimidir. 7-ci sinifdə dəyişənlər, şərtlər və dövrlərlə tanış oldun. İndi **istifadəçi ilə ünsiyyət quran** tam kiçik proqramlar yazacaqsan: verilən soruşacaq, hesablayacaq və nəticəni göstərəcəksən. Bu dərsdə print və input-u, tiplərin çevrilməsini, hesab operatorlarını, şərhləri öyrənəcək və xəta mesajlarını oxumağı bacaracaqsan.
## objectives
- print ilə çıxış vermək.
- input ilə istifadəçinin daxil etdiyini oxumaq.
- int, float və str ilə sətirləri və ədədləri bir-birinə çevirmək.
- //, % və qüvvət daxil olmaqla hesab operatorlarından istifadə etmək.
- Şərhlər yazmaq və tipik xətaları düzəltmək.
## explanation
**1. Çıxış: print.** `print()` ekranda mətni və ya qiymətləri göstərir. Mətn dırnaq içində yazılır: `print("Salam, dünya!")`. Vergüllə bir neçə qiymət çıxarmaq olar: `print("Age:", 14)` *Age: 14* göstərir. **f-sətir** qiymətləri mətnin içinə yerləşdirir: `print(f"Hello, {name}!")`.

**2. Giriş: input.** `input()` istifadəçinin nəsə yazıb Enter düyməsini basmasını gözləyir. İpucu göstərmək olar: `name = input("What is your name? ")`. Vacibdir: istifadəçi ədəd yazsa belə, `input()` **həmişə sətir** (mətn) qaytarır.

**3. Tiplərin çevrilməsi.** Daxil edilənlə hesablama aparmaq üçün onu çevirmək lazımdır: tam ədədlər üçün `age = int(input("Age: "))`, onluq kəsrlər üçün `price = float(input("Price: "))`. `str(15)` ədədi mətnə çevirir. Çevirmə olmadan `"5" + "3"` 8 deyil, `"53"` verir.

**4. Hesab operatorları.** `+` toplama, `-` çıxma, `*` vurma, `/` bölmə (həmişə onluq kəsr verir: `7 / 2` `3.5`-dir), `//` **tam bölmə** (`7 // 2` `3`-dür), `%` **qalıq** (`7 % 2` `1`-dir), `**` **qüvvət** (`2 ** 3` `8`-dir). Python adi əməliyyat ardıcıllığına riayət edir; onu dəyişmək üçün mötərizədən istifadə et.

**5. Şərhlər.** **Şərh** `#` ilə başlayır. Python onu nəzərə almır, o, kodu insanlara izah edir: `# calculate the area`. Yaxşı şərhlər kodun yalnız nə etdiyini deyil, **niyə** etdiyini izah edir.

**6. Xətalar.** Python sətir nömrəsi ilə xəta mesajı göstərir. **SyntaxError** — kod səhv yazılıb (mötərizə və ya dırnaq buraxılıb). **NameError** — dəyişən yaradılmadan istifadə olunub və ya səhv yazılıb. **TypeError** — uyğun olmayan tiplər qarışdırılıb, məsələn, `"Age: " + 14`. **ValueError** — `int("abc")` çevrilə bilmir. Mesajı oxu, sətri tap, düzəlt və yenidən işə sal.
## concepts
- print çıxış verir; f-sətirlər qiymət yerləşdirir.
- input klaviaturadan mətn oxuyur.
- int, float, str tipləri çevirir.
- Operatorlar: + − * / // % və qüvvət.
- Şərhlər # ilə başlayır.
- SyntaxError, NameError, TypeError, ValueError.
## terms
Proqram (program) :: kompüter üçün əmrlər ardıcıllığı.
Sətir (string) :: dırnaq içində yazılan mətn tipli qiymət.
Tam ədəd (integer) :: kəsr hissəsi olmayan ədəd, int tipi.
Onluq kəsr (float) :: onluq nöqtəsi olan ədəd, float tipi.
Şərh (comment) :: kompüterin nəzərə almadığı kod qeydi.
Sintaksis xətası (syntax error) :: kod yazılışı qaydalarının pozulması nəticəsində yaranan xəta.
## definitions
İlk Python proqramı :: istifadəçidən input ilə verilən alan, mətni int və ya float ilə ədədə çevirən, onu +, −, *, /, //, % və qüvvət kimi hesab operatorları ilə emal edən və nəticəni print ilə göstərən sadə proqram; burada kodu izah etmək üçün şərhlərdən, səhvləri tapıb düzəltmək üçün isə SyntaxError, NameError, TypeError və ValueError kimi xəta mesajlarından istifadə olunur.
## steps
1. Proqramın nə etməli olduğunu müəyyənləşdir.
2. input ilə daxil ediləni oxu.
3. Onu lazımi tipə çevir.
4. Nəticəni hesabla.
5. Onu print ilə göstər.
6. Müxtəlif qiymətlərlə yoxla və xətaları düzəlt.
## examples
- Salamlama: `name = input("Name: ")`, sonra `print(f"Hello, {name}!")`.
- Düzbucaqlının sahəsi: `a = float(input())`, `b = float(input())`, `print("Area:", a * b)`.
- Dəqiqələri saata çevirmək: `m = int(input())`, `print(m // 60, "h", m % 60, "min")` — 135 2 h 15 min verir.
- Cüt və ya tək: `n % 2 == 0` cüt deməkdir.
- 18% ƏDV ilə qiymət: `print(price * 1.18)`.
## applications
Sadə Python proqramları kalkulyatorlar, çeviricilər, viktorinalar, oyunlar, verilənlərin emalı, məktəb layihələri üçün, həmçinin veb-proqramlaşdırmaya, verilənlər elminə və süni intellektə ilk addım kimi istifadə olunur.
## formulas
$$ giriş → çevirmə → hesablama → çıxış || proqramın quruluşu
$$ a == (a // b) × b + a % b || tam bölmə və qalıq
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. print: mətni və ədədləri çıxarır; print("Hello"). input: klaviaturadan mətn oxuyur; həmişə sətir qaytarır. Çevirmə: int() və float() mətni ədədə çevirir; str() ədədi mətnə çevirir. Operatorlar: toplama, çıxma, vurma, bölmə; tam bölmə və qalıq; qüvvət. Şərhlər: diyez işarəsi ilə başlayır; Python onları nəzərə almır; kodu izah edir. Xətalar: yanlış yazılışa görə SyntaxError; naməlum ada görə NameError; tipləri qarışdırmağa görə TypeError." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Python: ilk proqramlar</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">print</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">çıxış</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">print("Hello")</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">mətn və ədədlər</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">input</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">klaviaturadan giriş</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sətir qaytarır</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">name = input()</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Çevirmə</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">int(), float()</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">str()</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">mətn ↔ ədəd</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Operatorlar</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">+ − * /</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">// və %</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">** qüvvət</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Şərhlər</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5"># şərh</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Python nəzərə almır</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">kodu izah edir</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Xətalar</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">SyntaxError</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">NameError</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">TypeError</text></svg><figcaption>İlk Python proqramı input ilə verilənləri oxuyur, int və ya float ilə çevirir, hesab operatorları ilə hesablayır və nəticəni print ilə göstərir; şərhlər kodu izah edir, xəta mesajları isə onu düzəltməyə kömək edir.</figcaption></figure>
## mistakes
- input-un sətir qaytardığını unutmaq: `"5" + "3"` `"53"` verir.
- Dırnaq və ya mötərizəni buraxmaq: `print("Hi)`.
- Mətni və ədədi + ilə toplamaq: vergül və ya f-sətir işlət.
- `print` əvəzinə `Print` yazmaq — Python böyük və kiçik hərfləri fərqləndirir.
- `/` (onluq nəticə) ilə `//` (tam nəticə) qarışdırmaq.
## memorize
- print — çıxış; input — giriş (sətir).
- int(), float(), str() — çevirmə.
- // — tam bölmə; % — qalıq.
- ** — qüvvət.
- # — şərh.
## connections
Dərs 7-ci sinfin **Dəyişənlər və verilənlərin tipləri**, **Şərtlər: if / else** və **Dövrlər** mövzularına əsaslanır. Növbəti: **Siyahılar və dövrlər**.
## advanced
**round.** `round(3.14159, 2)` 3.14 verir — pul və ölçmələr üçün əlverişlidir.

**Çoxlu mənimsətmə.** `a, b = b, a` bir sətirdə iki qiymətin yerini dəyişir.
## summary
Sadə Python proqramı verilənləri oxuyur, emal edir və nəticəni göstərir. print mətni və qiymətləri çıxarır; f-sətirlər qiymətləri mətnin içinə yerləşdirir. input istifadəçinin yazdığını oxuyur və həmişə sətir qaytarır, ona görə onu tam ədədlər üçün int, onluq kəsrlər üçün float ilə çeviririk; str ədədləri mətnə çevirir. Hesab operatorları +, −, *, / (onluq nəticə), // (tam bölmə), % (qalıq) və qüvvətdir. Şərhlər # ilə başlayır və kodu izah edir. SyntaxError, NameError, TypeError və ValueError kimi xəta mesajları səhvin sətrini və növünü göstərir ki, onu düzəldək.
## revision
- Çıxış: print.
- Giriş: input.
- Tiplərin çevrilməsi.
- Hesab operatorları.
- Şərhlər.
- Xətalar.
## practice
`print(17 // 5, 17 % 5)` nə göstərir? :: **3 2**
`input()` hansı tipi qaytarır? :: **Sətir (str).**
`"4" + "4"` niyə `"44"` verir? :: **Çünki hər ikisi sətirdir və + onları birləşdirir; 8 almaq üçün int ilə çevir.**
x-ə onluq kəsr oxuyan sətri yaz. :: **x = float(input())**
## mcq
`2 ** 4` bərabərdir… | 8 | *16 | 6 | 24 || Qüvvət.
`10 / 4` verir… | 2 | *2.5 | 3 | 2 və qalıq 2 || Bölmə.
Python-da şərhlər … ilə başlayır. | // | *# | -- | %% || Şərhlər.
Səhv yazılmış dəyişən … yaradır. | SyntaxError | *NameError | TypeError | ValueError || Xətalar.
## written
İki tam ədəd soruşan və onların cəmini və hasilini çıxaran proqram yaz. :: **a = int(input("First: "))**, **b = int(input("Second: "))**, **print("Sum:", a + b)**, **print("Product:", a * b)**.
Daxil edilənin niyə tez-tez çevrilməli olduğunu izah et. :: **input həmişə mətn qaytarır; hesab əməlləri aparmaq üçün onu int və ya float ilə ədədə çevirmək lazımdır, əks halda + sətirləri birləşdirir, digər operatorlar isə TypeError yaradır.**
## assessment
`print(9 % 4)` göstərir… | 2 | *1 | 2.25 | 0 || Qalıq.
`int("12") + 3` bərabərdir… | 123 | *15 | "15" | xətaya || Çevirmə.
Python hərfləri fərqləndirir, ona görə `Print` … | print ilə eynidir | *xətadır | şərhdir | sətirdir || Adlar.
`print("Hi"` … yaradır. | NameError | *SyntaxError | ValueError | heç bir xəta || Sintaksis.
`int("abc")` … yaradır. | TypeError | *ValueError | NameError | heç bir xəta || Qiymət.
`float(input())` … üçün istifadə olunur. | yalnız mətn | *onluq kəsrlər | şərhlər | siyahılar || Giriş.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 8-ci sinif.
- Python Software Foundation — The Python Tutorial.
- W3Schools — Python Tutorial.
