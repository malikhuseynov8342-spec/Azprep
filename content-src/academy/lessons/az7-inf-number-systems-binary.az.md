@title Say sistemləri: ikilik
@level 7-ci sinif · İnformatika · Proqramlaşdırmanın əsasları
## intro
Fotolar, musiqi, oyunlar, bu mətn — kompüterin içində hər şey cəmi iki rəqəmdən ibarət uzun sıralar kimi saxlanılır: **0** və **1**. Bu, **ikilik say sistemidir**. Niyə yalnız iki rəqəm? Çünki prosessordakı kiçicik açarların — tranzistorların iki vəziyyəti var: **sönülü** və **yanılı**. Bu dərsdə ikilik sistemin necə işlədiyini, ədədləri ikilik və onluq sistemlər arasında necə çevirməyi, bit və baytın nə olduğunu öyrənəcəksən.
## objectives
- Say sisteminin və onun əsasının nə olduğunu izah etmək.
- Kompüterlərin niyə ikilik sistemdən istifadə etdiyini izah etmək.
- İkilik ədədi onluq ədədə çevirmək.
- Onluq ədədi ikilik ədədə çevirmək.
- Bit və baytın nə olduğunu izah etmək.
## explanation
**1. Say sistemləri.** **Onluq** sistemdə on rəqəmdən (0–9) istifadə edirik, mərtəbələr isə 1, 10, 100, 1000 … qiymətindədir — hər mərtəbə sağdakından **10 dəfə** böyükdür. Rəqəmlərin sayı **əsas** adlanır: onluq sistemin əsası 10-dur. **İkilik** sistemin əsası **2**-dir və yalnız iki rəqəmi var: 0 və 1.

**2. Niyə ikilik?** Elektron sxemlər iki aydın vəziyyətlə ən etibarlı işləyir: cərəyan axır və ya axmır, tranzistor yanılı və ya sönülüdür, disk nöqtəsi maqnitlənib və ya yox. Bir ikilik rəqəm **bit** (binary digit) adlanır.

**3. Mərtəbələr.** İkilik sistemdə hər mərtəbə sağdakından **2 dəfə** böyükdür: … 128, 64, 32, 16, 8, 4, 2, 1. Sistemi göstərmək üçün əsas aşağıda yazılır: 1011₂ ikilik, 1011₁₀ isə onluq ədəddir.

**4. İkilik → onluq.** Rəqəmlərin üzərinə mərtəbə qiymətlərini yaz və 1 olan yerlərdə qiymətləri **topla**. Nümunə: 1011₂ → mərtəbələr 8, 4, 2, 1 → 8 + 0 + 2 + 1 = **11**. Daha biri: 110010₂ = 32 + 16 + 2 = **50**.

**5. Onluq → ikilik.** Təkrar-təkrar **2-yə böl** və **qalıqları** yaz; sonra qalıqları **aşağıdan yuxarı** oxu. Nümunə: 13 ÷ 2 = 6 qalıq **1**; 6 ÷ 2 = 3 qalıq **0**; 3 ÷ 2 = 1 qalıq **1**; 1 ÷ 2 = 0 qalıq **1** → 13 = **1101₂**. Yoxlama: 8 + 4 + 1 = 13.

**6. Bit və bayt.** **8 bit = 1 bayt**. Bir bayt 2⁸ = **256** müxtəlif qiyməti — 0-dan (00000000) 255-ə (11111111) qədər saxlaya bilər. Böyük vahidlər: 1 kilobayt (KB) ≈ 1000 bayt, 1 meqabayt (MB) ≈ 1 milyon bayt, 1 giqabayt (GB) ≈ 1 milyard bayt. (Daha dəqiq desək, kompüterlər çox vaxt 1000 əvəzinə 1024 işlədir.)
## concepts
- Əsas — rəqəmlərin sayı.
- İkilik: əsas 2, rəqəmlər 0 və 1.
- Mərtəbələr: 1, 2, 4, 8, 16 …
- 2 → 10: mərtəbə qiymətlərini topla.
- 10 → 2: 2-yə böl, qalıqları aşağıdan yuxarı oxu.
- 8 bit = 1 bayt = 256 qiymət.
## terms
Say sistemi (number system) :: rəqəmlər toplusu ilə ədədlərin yazılma üsulu.
Əsas (base) :: say sistemində işlədilən rəqəmlərin sayı.
İkilik sistem (binary) :: əsası 2 olan say sistemi.
Bit (bit) :: bir ikilik rəqəm, 0 və ya 1; informasiyanın ən kiçik vahidi.
Bayt (byte) :: 8 bitdən ibarət qrup.
Mərtəbə qiyməti (place value) :: rəqəmin mövqeyinə görə qiyməti.
## definitions
İkilik say sistemi :: yalnız 0 və 1 rəqəmlərindən istifadə edən, hər mərtəbəsi sağdakından iki dəfə böyük olan (1, 2, 4, 8, 16 …) əsası 2 olan mövqeli say sistemi; kompüterlər onun sxemlərinin iki vəziyyəti olduğu üçün ondan istifadə edir; ikilik ədəd vahidlərin mərtəbə qiymətlərini toplamaqla onluğa, onluq ədəd isə qalıqları aşağıdan yuxarı oxumaqla ardıcıl 2-yə bölməklə ikiliyə çevrilir; bir ikilik rəqəm bitdir, 8 bit isə bayt təşkil edir.
## steps
1. İstiqaməti müəyyən et: 2 → 10 və ya 10 → 2.
2. 2 → 10 üçün sağdan sola 1, 2, 4, 8 … yaz.
3. Rəqəmi 1 olan yerlərdə qiymətləri topla.
4. 10 → 2 üçün 2-yə böl və qalıqları yaz.
5. Qismət 0 olduqda dayan.
6. Qalıqları aşağıdan yuxarı oxu və yoxla.
## examples
- 101₂ = 4 + 1 = 5.
- 1111₂ = 8 + 4 + 2 + 1 = 15.
- 10000₂ = 16.
- 6 = 110₂.
- 25 = 11001₂ (16 + 8 + 1).
## applications
İkilik kod hər fayl, şəkil pikseli, hərf (ASCII və Unicode kimi kodlaşdırmalarda) və IP ünvan üçün işlədilir. İkilik sistemi bilmək faylların ölçüsünü, ekrandakı rəngləri və verilənlərin internetlə ötürülməsini anlamağa kömək edir.
## formulas
$$ 1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 11 || ikilikdən onluğa
$$ 1 bayt = 8 bit · 2⁸ = 256 qiymət || bayt
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="İkilik say sistemi haqqında altı kart. Rəqəmlər: yalnız 0 və 1, əsas 2. Niyə: tranzistor sönülü və ya yanılı. Mərtəbələr: 8, 4, 2, 1, hər mərtəbə iki dəfə artır. İkilikdən onluğa: 1011 — 8 üstəgəl 2 üstəgəl 1, bərabərdir 11. Onluqdan ikiliyə: 2-yə böl, qalıqları aşağıdan yuxarı yaz, 13 — 1101. Bayt: 8 bit, 0-dan 255-ə qədər 256 qiymət." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">İkilik say sistemi</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Rəqəmlər</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yalnız 0 və 1</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">əsas 2</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">1 rəqəm = 1 bit</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Niyə</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tranzistor</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sönülü = 0</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">yanılı = 1</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Mərtəbələr</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">… 16 8 4 2 1</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">hər mərtəbə</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">iki dəfə artır</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">2 → 10</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1011₂</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">8 + 2 + 1</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">= 11</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">10 → 2</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2-yə böl</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qalıqlar ↑</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">13 = 1101₂</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Bayt</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">8 bit</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">256 qiymət</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">0 … 255</text></svg><figcaption>İkilik sistemdə yalnız 0 və 1 var; hər mərtəbə sağdakı mərtəbədən iki dəfə böyükdür, buna görə ikilik 1011 — 8 + 2 + 1 = 11-dir.</figcaption></figure>
## mistakes
- Qalıqları yuxarıdan aşağı oxumaq (aşağıdan yuxarı olmalıdır).
- Mərtəbə qiymətlərinə soldan başlamaq (sağda 1-dən başla).
- İkilik ədəddə 2 rəqəmini işlətmək.
- 10₂-nin on demək olduğunu düşünmək (ikidir).
- Bit və baytı qarışdırmaq (8 bit = 1 bayt).
## memorize
- Əsas 2: rəqəmlər 0, 1.
- 1, 2, 4, 8, 16, 32, 64, 128.
- Vahidlərin qiymətlərini topla.
- 2-yə böl, qalıqları yuxarı oxu.
- 1 bayt = 8 bit.
## connections
Dərs **Dövrlər** və **Dəyişənlər və verilənlərin tipləri** mövzularından sonra gəlir. O, 5-ci sinif riyaziyyatının **Onluq say sistemi** mövzusuna əsaslanır.
## advanced
**On altılıq sistem.** Proqramçılar 0–9 rəqəmləri və A–F hərfləri ilə əsası 16 olan sistemdən də istifadə edirlər; bir on altılıq rəqəm dörd bitə bərabərdir, buna görə FF₁₆ = 11111111₂ = 255.

**Python.** `bin(13)` `'0b1101'`, `int("1101", 2)` isə 13 verir — cavablarını Python-da yoxlaya bilərsən.
## summary
Say sistemi ədədləri rəqəmlər toplusu ilə yazır; onların sayı əsasdır. Kompüterlər sxemlərinin iki vəziyyəti — sönülü və yanılı olduğu üçün əsası 2 olan və yalnız 0 və 1 rəqəmlərindən ibarət ikilik sistemdən istifadə edir. İkilik sistemdə hər mərtəbə sağdakından iki dəfə böyükdür: 1, 2, 4, 8, 16 və s. İkilik ədədi onluğa çevirmək üçün vahidlərin mərtəbə qiymətlərini topla (1011₂ = 8 + 2 + 1 = 11). Onluq ədədi ikiliyə çevirmək üçün təkrar 2-yə böl və qalıqları aşağıdan yuxarı oxu (13 = 1101₂). Bir ikilik rəqəm bitdir, 8 bit isə 256 qiymət saxlaya bilən bayt təşkil edir.
## revision
- Say sistemləri.
- Niyə ikilik.
- Mərtəbələr.
- İkilikdən onluğa.
- Onluqdan ikiliyə.
- Bit və bayt.
## practice
1001₂ ədədini onluğa çevir. :: **8 + 1 = 9.**
10 ədədini ikiliyə çevir. :: **1010₂ (8 + 2).**
11111111₂ onluqda neçədir? :: **255.**
3 baytda neçə bit var? :: **24 bit.**
## mcq
İkilik sistemin əsası… | 10 | *2 | 8 | 16 || İki rəqəm.
110₂ … bərabərdir. | 110-a | *6-ya | 3-ə | 12-yə || 4 + 2.
1 bayt … bərabərdir. | 2 bitə | *8 bitə | 10 bitə | 1000 bitə || Qrup.
Hansı ədəd ikilik ola bilməz? | 1010 | *1201 | 111 | 1000 || 2 rəqəmi.
## written
Kompüterlərin niyə ikilik sistemdən istifadə etdiyini izah et. :: **Elektron sxemlər iki aydın vəziyyətlə — cərəyan var və ya yox, tranzistor yanılı və ya sönülü — ən etibarlı işləyir və bu iki vəziyyət 1 və 0 rəqəmlərini ifadə edir.**
37 ədədini ikiliyə çevir və cavabını yoxla. :: **37 ÷ 2 = 18 qalıq 1; 18 ÷ 2 = 9 qalıq 0; 9 ÷ 2 = 4 qalıq 1; 4 ÷ 2 = 2 qalıq 0; 2 ÷ 2 = 1 qalıq 0; 1 ÷ 2 = 0 qalıq 1 → 100101₂. Yoxlama: 32 + 4 + 1 = 37.**
## assessment
Bir ikilik rəqəm … adlanır. | bayt | *bit | əsas | kilobayt || Ən kiçik.
İkilik sistemdə mərtəbə qiymətləri… | 1, 10, 100 | *1, 2, 4, 8 | 1, 3, 9 | 2, 4, 6 || İkiqat.
10000₂ … bərabərdir. | 10000-ə | *16-ya | 32-yə | 8-ə || Beşinci mərtəbə.
Onluğu ikiliyə çevirmək üçün … bölürük. | 10-a | *2-yə | 8-ə | 16-ya || Əsas.
Bir baytdakı ən böyük ədəd… | 256 | *255 | 128 | 1024 || 11111111.
1011₂ + 1₂ onluqda… | 11 | *12 | 10 | 1012 || 11 + 1.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 7-ci sinif.
- BBC Bitesize — Binary and data representation.
- Python Software Foundation — Built-in functions: bin() and int().
