@title Triqonometrik tənliklər
@level 10-cu sinif · Riyaziyyat · Triqonometriya
## intro
Şeytan çarxının kabinəsi müəyyən anlarda tam platforma hündürlüyündə olur — bir dəfə deyil, hər dövrdə təkrar-təkrar. sin x = ½ kimi tənliklər də belədir: triqonometrik funksiyalar dövri olduğundan belə tənliyin **sonsuz sayda** həlli var. Bu dərsdə arcsin, arccos və arctg tərs funksiyalarını, sin x = a, cos x = a və tg x = a tənliklərinin həlləri üçün ümumi düsturları, xüsusi halları və daha mürəkkəb tənlikləri sadə tənliklərə gətirməyin əsas üsullarını öyrənəcəksən.
## objectives
- arcsin a, arccos a və arctg a-nın tərifini vermək və qiymətlər oblastlarını bilmək.
- sin x = a, cos x = a və tg x = a tənliklərini ümumi düsturlarla həll etmək.
- Xüsusi halları (a = 0, 1, −1) yadda saxlamaq.
- Kvadrat tənliyə gətirilən tənlikləri əvəzləmə ilə həll etmək.
- Tənlikləri vuruqlara ayırmaqla, bircins tənlikləri isə cos x-ə bölməklə həll etmək.
## explanation
**1. Tərs funksiyalar.** −1 ≤ a ≤ 1 olduqda **arcsin a** sinusu a-ya bərabər olan **[−π/2; π/2]** aralığındakı bucaqdır; **arccos a** kosinusu a-ya bərabər olan **[0; π]** aralığındakı bucaqdır. İstənilən həqiqi a üçün **arctg a** tangensi a-ya bərabər olan **(−π/2; π/2)** aralığındakı bucaqdır. Nümunələr: arcsin ½ = π/6, arccos(−½) = 2π/3, arctg 1 = π/4. Faydalı xassələr: **arcsin(−a) = −arcsin a**, **arctg(−a) = −arctg a**, lakin **arccos(−a) = π − arccos a**.

**2. sin x = a tənliyi.** a > 1 və ya a < −1 olarsa, **həll yoxdur**, çünki sinus [−1; 1]-dən kənara çıxmır. −1 ≤ a ≤ 1 olarsa, vahid çevrədə y = a düz xətti çevrəni iki nöqtədə kəsir: x₁ = arcsin a və x₂ = π − arcsin a, hər biri hər 2π-dən bir təkrarlanır. Hər iki seriya bir düsturda birləşir: **x = (−1)ᵏ arcsin a + πk, k ∈ Z**. Nümunə: sin x = ½ tənliyi x = (−1)ᵏ π/6 + πk, yəni π/6, 5π/6, 13π/6, … verir.

**3. cos x = a tənliyi.** Həllər yenə yalnız −1 ≤ a ≤ 1 olduqda var. x = a şaquli düz xətti çevrəni x oxuna nəzərən simmetrik iki nöqtədə kəsir: **x = ±arccos a + 2πk, k ∈ Z**. Nümunə: cos x = −½ tənliyi x = ±2π/3 + 2πk verir. cos x = 2 tənliyinin həlli yoxdur.

**4. tg x = a tənliyi və xüsusi hallar.** İstənilən a üçün: **x = arctg a + πk, k ∈ Z** (tangensin dövrü π-dir). Nümunə: tg x = −√3 tənliyi x = −π/3 + πk verir. Xüsusi hallar daha sadə yazılır: **sin x = 0 → x = πk**; **sin x = 1 → x = π/2 + 2πk**; **sin x = −1 → x = −π/2 + 2πk**; **cos x = 0 → x = π/2 + πk**; **cos x = 1 → x = 2πk**; **cos x = −1 → x = π + 2πk**.

**5. Kvadrat tənliyə gətirmə.** Tənlikdə yalnız bir funksiya varsa, əvəzləmə edilir: 2sin²x − sin x − 1 = 0; t = sin x qəbul edək, onda 2t² − t − 1 = 0, t = 1 və ya t = −½. Deməli, sin x = 1 → x = π/2 + 2πk və ya sin x = −½ → x = (−1)ᵏ⁺¹ π/6 + πk. Həm sin, həm də cos varsa, bir funksiya saxlamaq üçün sin²x = 1 − cos²x-dən istifadə edilir. [−1; 1]-dən kənar t qiymətlərini həmişə at.

**6. Vuruqlara ayırma və bircins tənliklər.** Hər şeyi bir tərəfə keçir və vuruqlara ayır: sin 2x = sin x → 2 sin x cos x − sin x = 0 → sin x (2cos x − 1) = 0, buna görə **sin x = 0** (x = πk) və ya **cos x = ½** (x = ±π/3 + 2πk). **sin x = √3 cos x** kimi tənlik **bircinsdir**: cos x = 0 onu ödəmir, buna görə cos x-ə bölürük: **tg x = √3**, x = π/3 + πk. Sıfır ola biləcək ifadəyə bu halı ayrıca yoxlamadan heç vaxt bölmə.
## concepts
- arcsin a ∈ [−π/2; π/2], arccos a ∈ [0; π], arctg a ∈ (−π/2; π/2).
- sin x = a: x = (−1)ᵏ arcsin a + πk (−1 ≤ a ≤ 1 olduqda).
- cos x = a: x = ±arccos a + 2πk (−1 ≤ a ≤ 1 olduqda).
- tg x = a: x = arctg a + πk (istənilən a üçün).
- 0, 1 və −1 üçün xüsusi hallar.
- Üsullar: əvəzləmə, vuruqlara ayırma, cos x-ə bölmə.
## terms
Arksinus (arcsine) :: sinusu verilmiş ədədə bərabər olan [−π/2; π/2] aralığındakı bucaq.
Arkkosinus (arccosine) :: kosinusu verilmiş ədədə bərabər olan [0; π] aralığındakı bucaq.
Arktangens (arctangent) :: tangensi verilmiş ədədə bərabər olan (−π/2; π/2) aralığındakı bucaq.
Ümumi həll (general solution) :: bütün həlləri verən k parametrli düstur.
Bircins tənlik (homogeneous equation) :: bütün hədlərinin sin x və cos x-ə görə cəmi dərəcəsi eyni olan tənlik.
Əvəzləmə (substitution) :: ifadənin yeni dəyişənlə əvəz olunması.
## definitions
Triqonometrik tənlik :: məchulun triqonometrik funksiya işarəsi altında olduğu tənlik; ən sadələri olan sin x = a, cos x = a (−1 ≤ a ≤ 1 olduqda həll olunur) və tg x = a (istənilən a üçün həll olunur) tənliklərinin ümumi həlləri x = (−1)ᵏ arcsin a + πk, x = ±arccos a + 2πk və x = arctg a + πk, k ∈ Z-dir; daha mürəkkəb tənliklər onlara əvəzləmə, vuruqlara ayırma və ya bölmə ilə gətirilir.
## steps
1. Tənliyi bir funksiyaya gətir və ya vuruqlara ayır.
2. Lazım olarsa t əvəzləməsi et və cəbri tənliyi həll et.
3. [−1; 1]-dən kənar sin və ya cos qiymətlərini at.
4. Hər sadə tənliyin ümumi həllini yaz.
5. Mümkün olduqda xüsusi hal düsturlarından istifadə et.
6. Bir neçə həlli ilkin tənlikdə yoxla.
## examples
- sin x = √2/2: x = (−1)ᵏ π/4 + πk.
- cos x = √3/2: x = ±π/6 + 2πk.
- tg x = 1: x = π/4 + πk.
- cos 2x = 0: 2x = π/2 + πk, x = π/4 + πk/2.
- sin x = 3: həll yoxdur.
## applications
Triqonometrik tənliklər dalğanın və ya rəqsin nə vaxt verilmiş qiymətə çatdığını tapmaq, günəşin doğma və qabarma vaxtlarını hesablamaq üçün, elektrotexnikada dəyişən cərəyan üçün və mexanikada dövri hərəkət üçün istifadə olunur.
## formulas
$$ sin x = a → x = (−1)ᵏ arcsin a + πk || −1 ≤ a ≤ 1, k ∈ Z
$$ cos x = a → x = ±arccos a + 2πk || −1 ≤ a ≤ 1, k ∈ Z
$$ tg x = a → x = arctg a + πk || istənilən a, k ∈ Z
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. sin x bərabərdir a: yalnız mənfi 1-dən 1-ə qədər; x bərabərdir mənfi 1 üstü k arcsin a üstəgəl pi k; k tam ədəd. cos x bərabərdir a: yalnız mənfi 1-dən 1-ə qədər; x bərabərdir üstəgəl çıx arccos a üstəgəl 2 pi k; k tam ədəd. tg x bərabərdir a: istənilən a; x bərabərdir arctg a üstəgəl pi k; k tam ədəd. Xüsusi hallar: sin x sıfır olduqda pi k; cos x sıfır olduqda pi bölü 2 üstəgəl pi k; sin x 1 olduqda pi bölü 2 üstəgəl 2 pi k. Oblastlar: arcsin mənfi pi bölü 2-dən pi bölü 2-yə; arccos 0-dan pi-yə; arctg açıq aralıq. Üsullar: t bərabərdir sin x əvəzləməsi; vuruqlara ayırma; cos x-ə bölmə." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Triqonometrik tənliklər</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">sin x = a</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">−1 ≤ a ≤ 1</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(−1)ᵏ arcsin a + πk</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">k ∈ Z</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">cos x = a</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">−1 ≤ a ≤ 1</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">±arccos a + 2πk</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">k ∈ Z</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">tg x = a</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">istənilən a</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">arctg a + πk</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">k ∈ Z</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Xüsusi</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin x = 0: πk</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos x = 0: π/2 + πk</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sin x = 1: π/2 + 2πk</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Oblastlar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">arcsin: [−π/2; π/2]</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">arccos: [0; π]</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">arctg: (−π/2; π/2)</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Üsullar</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">t = sin x</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">vuruqlara ayır</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">cos x-ə böl</text></svg><figcaption>Hər sadə triqonometrik tənliyin sonsuz sayda həlli var; onlar arcsin, arccos və ya arctg üstəgəl dövrün misilləri ilə yazılır.</figcaption></figure>
## mistakes
- Yalnız bir həll vermək, məsələn, sin x = ½ üçün x = π/6.
- Tangens üçün + πk əvəzinə + 2πk yazmaq.
- Həll olmadığını görmək əvəzinə sin x = 2-ni həll etməyə çalışmaq.
- sin x və ya cos x-ə bölüb həlləri itirmək.
- arccos(−a) = −arccos a olduğunu düşünmək.
## memorize
- arcsin: [−π/2; π/2]; arccos: [0; π].
- sin x = a: (−1)ᵏ arcsin a + πk.
- cos x = a: ±arccos a + 2πk.
- tg x = a: arctg a + πk.
- cos x = 0: π/2 + πk.
## connections
Dərs **Vahid çevrə və triqonometrik funksiyalar**, **Triqonometrik eyniliklər**, **Toplama və ikiqat bucaq düsturları**, **Kvadrat tənliyin köklər düsturu və diskriminant** və **Bucağın radian ölçüsü** mövzularına əsaslanır.
## advanced
**Aralıqda həllər.** Verilmiş aralıqda həlləri tapmaq üçün ümumi düsturda k = 0, ±1, ±2, … qoyulur və aralığa düşənlər saxlanılır; məsələn, [0; 2π]-də sin x = ½ π/6 və 5π/6 verir.

**Köməkçi bucaq.** a sin x + b cos x = c tənliyini √(a² + b²) sin(x + φ) = c kimi yazmaq olar; onun həlli yalnız c² ≤ a² + b² olduqda var.
## summary
arcsin a sinusu a olan [−π/2; π/2] aralığındakı bucaq, arccos a kosinusu a olan [0; π] aralığındakı bucaq, arctg a isə tangensi a olan (−π/2; π/2) aralığındakı bucaqdır. sin x = a tənliyinin həlli yalnız −1 ≤ a ≤ 1 olduqda var: x = (−1)ᵏ arcsin a + πk; cos x = a da eynilə: x = ±arccos a + 2πk; tg x = a həmişə: x = arctg a + πk, k ∈ Z. sin x = 0 → x = πk və cos x = 0 → x = π/2 + πk kimi xüsusi hallar daha sadə yazılır. Daha mürəkkəb tənliklər sadə tənliklərə əvəzləmə (çox vaxt kvadrat tənlik alınır), vuruqlara ayırma və ya bircins tənliklər üçün cos x = 0-ın həll olmadığını yoxladıqdan sonra cos x-ə bölmə ilə gətirilir.
## revision
- Tərs funksiyalar.
- sin x = a tənliyi.
- cos x = a tənliyi.
- tg x = a tənliyi və xüsusi hallar.
- Kvadrat tənliyə gətirmə.
- Vuruqlara ayırma və bircins tənliklər.
## practice
cos x = 1 tənliyini həll et. :: **x = 2πk, k ∈ Z.**
sin x = −1 tənliyini həll et. :: **x = −π/2 + 2πk.**
tg x = √3/3 tənliyini həll et. :: **x = π/6 + πk.**
arccos(−√2/2)-ni tap. :: **3π/4.**
## mcq
arcsin ½ … bərabərdir | π/3-ə | *π/6-ya | 5π/6-ya | π/4-ə || Arksinus.
cos x = 1,5 tənliyinin … | bir həlli var | *həlli yoxdur | iki həlli var | sonsuz sayda həlli var || Qiymətlər oblastı.
tg x = a tənliyinin ümumi həlli … | arctg a + 2πk | *arctg a + πk | ±arctg a + 2πk | (−1)ᵏ arctg a + πk || Tangens.
cos x = 0 … verir | πk | *π/2 + πk | 2πk | π/2 + 2πk || Xüsusi hal.
## written
2cos²x + cos x − 1 = 0 tənliyini həll et. :: **t = cos x: 2t² + t − 1 = 0, t = ½ və ya t = −1; cos x = ½ → x = ±π/3 + 2πk; cos x = −1 → x = π + 2πk.**
sin x + cos x = 0 tənliyini həll et. :: **cos x = 0 həll deyil (onda sin x = ±1); cos x-ə bölmə tg x = −1 verir, deməli, x = −π/4 + πk.**
## assessment
arccos(−½) … bərabərdir | −π/3-ə | *2π/3-ə | π/3-ə | −2π/3-ə || Arkkosinus.
arctg(−1) … bərabərdir | 3π/4-ə | *−π/4-ə | π/4-ə | −3π/4-ə || Arktangens.
sin x = 0 … verir | 2πk | *πk | π/2 + πk | π + 2πk || Xüsusi hal.
cos x = ½ tənliyinin həlləri … | (−1)ᵏ π/3 + πk | *±π/3 + 2πk | π/3 + πk | ±π/6 + 2πk || Kosinus.
2sin²x − sin x − 1 = 0 tənliyində əvəzləmə … | t = cos x | *t = sin x | t = tg x | t = 2x || Üsul.
[0; 2π]-də sin x = ½ tənliyinin həllərinin sayı … | 1 | *2 | 3 | 4 || Aralıq.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 10-cu sinif.
- OpenStax — Precalculus 2e, Solving Trigonometric Equations (openstax.org).
- Khan Academy — Solving sinusoidal equations (khanacademy.org).
