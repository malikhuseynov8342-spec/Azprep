@title Optimallaşdırma məsələləri
@level 11-ci sinif · Riyaziyyat · Törəmənin tətbiqləri
## intro
Fermerin 40 metr hasarı var: ən böyük sahəni əhatə etmək üçün onu necə qurmalıdır? Zavod banka istehsal edir: verilmiş həcmdə hansı forma ən az metal tələb edir? Şirkət məhsul satır: ən çox qazanmaq üçün neçə ədəd istehsal etməlidir? Bunların hamısı **optimallaşdırma məsələləridir** — verilmiş şərtlərdə hansısa kəmiyyətin **ən yaxşı** qiymətinin axtarılması. Törəmə onları aydın üsula çevirir: funksiyanı qur, böhran nöqtələrini tap və ən yaxşı qiyməti seç. Bu dərsdə optimallaşdırma məsələlərinin addım-addım həll planını öyrənəcək və onu həndəsəyə, qablaşdırmaya və iqtisadiyyata tətbiq edəcəksən.
## objectives
- Real vəziyyəti bir dəyişənli funksiyaya çevirmək.
- Şərtə görə funksiyanın təyin oblastını müəyyən etmək.
- Törəmə ilə ən böyük və ya ən kiçik qiyməti tapmaq.
- Aralığın uclarını yoxlamaq və cavabı izah etmək.
- Sahə, həcm, material və mənfəət haqqında tipik məsələləri həll etmək.
## explanation
**1. Optimallaşdırma nədir?** **Optimallaşdırmaq** — seçə biləcəyimiz şeydən asılı olan kəmiyyətin — sahənin, həcmin, qiymətin, vaxtın, mənfəətin — mümkün olan ən böyük (maksimum) və ya ən kiçik (minimum) qiymətini tapmaq deməkdir. Əsas çətinlik adətən analizdə deyil, **modelləşdirmədədir**: kəmiyyəti **bir dəyişənin** funksiyası kimi ifadə etmək lazımdır. İki naməlum varsa, onları **şərt** (verilmiş perimetr, həcm və ya büdcə) əlaqələndirir və birini aradan qaldırmağa imkan verir.

**2. Addım-addım plan.** **1)** Şərti diqqətlə oxu və şəkil çək. **2)** x **dəyişənini** seç və onun nə demək olduğunu yaz. **3)** Optimallaşdırılan kəmiyyəti digər naməlumları aradan qaldırmaq üçün şərtdən istifadə edərək **f(x) funksiyası** kimi ifadə et. **4)** Məsələnin mənasına görə **təyin oblastını** tap (uzunluqlar müsbətdir, ölçülər məhduddur). **5)** f′(x)-i, **böhran nöqtələrini** tap və f-in onlardakı və oblastın uclarındakı qiymətlərini müqayisə et. **6)** **Suala sözlə və ölçü vahidləri ilə cavab ver** və cavabın ağlabatan olduğunu yoxla.

**3. Hasar məsələsi.** Perimetri **40 m** olan düzbucaqlının tərəfləri x və 20 − x-dir (çünki 2x + 2y = 40). Onun sahəsi **S(x) = x(20 − x) = 20x − x²**, 0 < x < 20. S′(x) = 20 − 2x = 0 tənliyindən **x = 10** alınır və S′ işarəsini + -dan − -yə dəyişir, deməli, bu, maksimumdur. Tərəflər 10 m və 10 m-dir: ən yaxşı düzbucaqlı sahəsi **100 m²** olan **kvadratdır**. Ümumiyyətlə, verilmiş perimetrli düzbucaqlılar arasında ən böyük sahə kvadratındır.

**4. Açıq qutu.** **30 sm × 30 sm** ölçülü kvadrat vərəqin künclərindən tərəfi x olan bərabər kvadratlar kəsilir və kənarları qatlanır. Həcm **V(x) = x(30 − 2x)²**, 0 < x < 15. Onda V′(x) = (30 − 2x)² − 4x(30 − 2x) = (30 − 2x)(30 − 6x). Oblastın daxilində V′ = 0 yalnız **x = 5**-də olur və orada işarə + -dan − -yə dəyişir. Deməli, ən böyük həcm V(5) = 5 · 20² = **2000 sm³**-dir. Analiz olmadan yalnız qiymətləri sınayaraq təxmin etmək olardı.

**5. Ən az material sərf olunan banka.** Silindrik banka verilmiş V həcmini tutmalıdır. Onun səthinin sahəsi S = 2πr² + 2πrh-dir, V = πr²h-dən isə h = V/(πr²) alırıq, buna görə **S(r) = 2πr² + 2V/r**, r > 0. Onda S′(r) = 4πr − 2V/r² = 0 tənliyindən r³ = V/(2π), uyğun hündürlük isə **h = 2r** alınır: **hündürlüyü diametrinə bərabər** olan banka ən az metal tələb edir. Real bankalar başqa səbəblərdən — rahat tutmaq, etiketlər, yığma — çox vaxt daha hündür olur və bu, modelin reallıqla müqayisə edilməli olduğunu göstərir.

**6. İqtisadiyyatda mənfəət.** Şirkət q ədəd məhsulu 100 manatdan satır, buna görə gəlir R(q) = 100q-dür; xərc C(q) = q² + 20q + 500-dür. Mənfəət **P(q) = R − C = −q² + 80q − 500**. P′(q) = −2q + 80 = 0 tənliyindən **q = 40** və P(40) = **1100 manat** alınır. Optimumda **son gəlir son xərcə bərabərdir**: R′(q) = C′(q), burada 100 = 2q + 20. Bu qayda iqtisadiyyatın əsas ideyalarından biridir. Hər məsələdə böhran nöqtəsinin həqiqətən maksimum və ya minimum verdiyini və təyin oblastında olduğunu yoxlamağı unutma.
## concepts
- Optimallaşdırma: şərtlər daxilində kəmiyyətin ən böyük və ya ən kiçik qiyməti.
- Modelləşdirmə: bir dəyişən, funksiya və onun təyin oblastı.
- Şərt ikinci naməlumu aradan qaldırmağa imkan verir.
- Namizədlər — böhran nöqtələri və uclar.
- Hasar: kvadrat; qutu: x = 5; banka: h = 2r.
- İqtisadiyyat: R′ = C′ olduqda maksimal mənfəət.
## terms
Optimallaşdırma (optimisation) :: kəmiyyətin ən yaxşı (ən böyük və ya ən kiçik) qiymətinin tapılması.
Məqsəd funksiyası (objective function) :: ən böyük və ya ən kiçik qiyməti axtarılan funksiya.
Məhdudiyyət (constraint) :: naməlumları əlaqələndirən və ya onların qiymətlərini məhdudlaşdıran şərt.
Riyazi model (mathematical model) :: real vəziyyətin düsturlarla təsviri.
Son xərc (marginal cost) :: xərcin törəməsi, daha bir ədədin istehsal dəyəri.
Gəlir (revenue) :: satışdan əldə olunan pul, qiymət vurulsun miqdar.
## definitions
Optimallaşdırma məsələsi :: verilmiş məhdudiyyətlər daxilində seçilən dəyişəndən asılı kəmiyyətin ən böyük və ya ən kiçik qiymətini tapmağı tələb edən məsələ; o, kəmiyyəti aralıqda bir dəyişənin funksiyası kimi ifadə etməklə, törəmə ilə böhran nöqtələrini tapmaqla və bu nöqtələrdəki və uclardakı qiymətləri müqayisə etməklə həll olunur.
## steps
1. Məsələni oxu və şəkil çək.
2. Dəyişən seç və onun mənasını göstər.
3. Məhdudiyyətdən istifadə edərək məqsəd funksiyasını yaz.
4. Dəyişənin təyin oblastını tap.
5. Böhran nöqtələrini tap və ucları da daxil etməklə qiymətləri müqayisə et.
6. Suala sözlə və ölçü vahidləri ilə cavab ver.
## examples
- Perimetri 40 olan düzbucaqlı → 10 × 10 kvadrat, **S = 100**.
- Cəmi 10, hasili ən böyük olan iki ədəd → **5 və 5**.
- 30 × 30 vərəqdən qutu → **x = 5 sm, V = 2000 sm³**.
- Ən az material sərf olunan banka → **h = 2r**.
- Mənfəət P = −q² + 80q − 500 → **q = 40, P = 1100**.
## applications
Optimallaşdırmadan minimal material sərfi ilə qablaşdırma layihələndirmək, çatdırılma üçün ən qısa marşrutları planlaşdırmaq, maksimal mənfəət üçün qiymət təyin etmək, günəş panelinin ən yaxşı bucağını seçmək, təyyarələrin yanacaq sərfini azaltmaq, kötükdən ən möhkəm tiri tapmaq və modelin xətasının minimuma endirildiyi maşın öyrənməsində istifadə olunur.
## formulas
$$ S(x) = x(20 − x) || perimetri 40 olan hasar
$$ V(x) = x(30 − 2x)² || açıq qutu
$$ S(r) = 2πr² + 2V/r || bankanın səthi
$$ P(q) = R(q) − C(q) || mənfəət
$$ R′(q) = C′(q) || maksimal mənfəət şərti
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Model: dəyişən seç; funksiyanı yaz; təyin oblastını tap. Həll: f ştrixi tap; f ştrix 0-a bərabərdir tənliyini həll et; ucları yoxla. Hasar: perimetr 40; sahə x vurulsun 20 çıx x; kvadrat, 100. Qutu: 30-a 30 vərəq; həcm x vurulsun 30 çıx 2x kvadrat; x 5-ə bərabərdir, həcm 2000. Qutu banka: verilmiş həcm; ən az material; hündürlük 2r-ə bərabərdir. Mənfəət: mənfəət gəlir çıx xərcdir; son gəlir son xərcə bərabərdir; maksimal mənfəət." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Optimallaşdırma məsələləri</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Model</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dəyişən seç</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(x)-i yaz</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">oblastı tap</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Həll</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′-i tap</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′ = 0</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">ucları yoxla</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Hasar</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P = 40</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = x(20 − x)</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">kvadrat, S = 100</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Qutu</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">vərəq 30 × 30</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">V = x(30 − 2x)²</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x = 5, V = 2000</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Banka</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">həcm verilib</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ən az material</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">h = 2r</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Mənfəət</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P = R − C</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">R′ = C′</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">maksimal mənfəət</text></svg><figcaption>Optimallaşdırmaq üçün vəziyyət aralıqda təyin olunmuş bir dəyişənli funksiyaya çevrilir, törəmə ilə onun böhran nöqtələri tapılır, uclarla müqayisə edilir və cavab izah olunur.</figcaption></figure>
## mistakes
- Məhdudiyyətdən istifadə etmək əvəzinə iki dəyişən saxlamaq.
- Təyin oblastını unudub mənasız kökü qəbul etmək (qutu üçün x = 15).
- Böhran nöqtəsinin maksimum, yoxsa minimum verdiyini yoxlamamaq.
- Parçanın ucları ilə müqayisəni unutmaq.
- Soruşulan kəmiyyət əvəzinə x-i vermək və ya ölçü vahidlərini unutmaq.
## memorize
- Bir dəyişən → f(x) → təyin oblastı.
- f′ = 0 və uclar.
- Verilmiş perimetrdə ən böyük sahə kvadratındır.
- Ən az materiallı banka: h = 2r.
- Maksimal mənfəət: R′ = C′.
## connections
Bu dərs **Funksiyanın ekstremumları**, **Funksiyanın artması və azalması**, **Diferensiallama qaydaları** və **Kvadrat bərabərsizliklər** mövzularına əsaslanır.
## advanced
**Parçada optimallaşdırma.** Dəyişən məhduddursa, məsələn, 2 ≤ x ≤ 8, daxildə böhran nöqtəsi olsa belə ən yaxşı qiymət ucda ola bilər; həmişə bütün namizədləri müqayisə et.

**Optikada Ferma prinsipi.** İşıq iki nöqtə arasında ən az vaxt tələb edən yolla gedir; bu prinsipə optimallaşdırmanı tətbiq etməklə sınma qanunu (Snell qanunu) alınır: sin α₁/v₁ = sin α₂/v₂.
## summary
Optimallaşdırma məsələsi verilmiş şərtlərdə kəmiyyətin ən böyük və ya ən kiçik qiymətini tapmağı tələb edir. Əsas addım modelləşdirmədir: bir dəyişən seçmək, məhdudiyyətlə digər naməlumları aradan qaldırmaq, məqsəd funksiyasını yazmaq və təyin oblastını tapmaq. Sonra törəmə ilə böhran nöqtələri tapılır, onlarda və uclarda qiymətlər müqayisə edilir və məsələnin sualına cavab verilir. Tipik nəticələr: verilmiş perimetrli düzbucaqlı kvadrat olduqda ən böyük sahəyə malikdir; 30 × 30 vərəqdən açıq qutu 5 sm-lik kvadratlar kəsildikdə ən böyük həcmə malikdir; hündürlüyü diametrinə bərabər olan banka ən az material tələb edir; son gəlir son xərcə bərabər olduqda mənfəət maksimaldır.
## revision
- Optimallaşdırma nədir?
- Addım-addım plan.
- Hasar məsələsi.
- Açıq qutu.
- Ən az material sərf olunan banka.
- İqtisadiyyatda mənfəət.
## practice
Cəmi 12, hasili ən böyük olan iki müsbət ədəd tap. :: **P(x) = x(12 − x), P′ = 12 − 2x = 0, x = 6: ədədlər 6 və 6, hasil 36.**
Düzbucaqlının sahəsi 64-dür. Perimetri ən kiçik olan tərəfləri tap. :: **P(x) = 2(x + 64/x), P′ = 2(1 − 64/x²) = 0, x = 8: 8 × 8 kvadrat, perimetr 32.**
P(q) = −2q² + 120q − 800 mənfəəti üçün ən yaxşı miqdarı tap. :: **P′ = −4q + 120 = 0, q = 30; P(30) = 1000.**
Topun hündürlüyü h(t) = 20t − 5t²-dir. Ən böyük hündürlüyü tap. :: **h′ = 20 − 10t = 0, t = 2 san; h(2) = 20 m.**
## mcq
Verilmiş perimetrli düzbucaqlılar arasında ən böyük sahə hansınındır? | uzun dar düzbucaqlının | *kvadratın | tərəfləri 1 : 2 nisbətində olanın | istənilən düzbucaqlının || Hasar.
Optimallaşdırma məsələsinin ilk addımı… | törəmə almaq | *dəyişən seçib funksiyanı yazmaq | inteqral tapmaq | cavabı təxmin etmək || Plan.
V = x(30 − 2x)² qutusu üçün təyin oblastı… | x > 0 | *0 < x < 15 | 0 < x < 30 | bütün x || Qutu.
Maksimal mənfəət nə vaxt əldə olunur? | R = C | *R′ = C′ | C′ = 0 | R′ = 0 || Mənfəət.
## written
Divarın yanındakı bağ üç tərəfdən 60 m hasarla əhatə olunur. Mümkün olan ən böyük sahəni tap. :: **x divara perpendikulyar tərəf olsun; ona paralel tərəf 60 − 2x-dir. S(x) = x(60 − 2x), 0 < x < 30. S′ = 60 − 4x = 0, x = 15, buna görə tərəflər 15 m və 30 m, ən böyük sahə isə 450 m²-dir.**
Qutu məsələsində x = 15 böhran nöqtəsinin nə üçün atıldığını izah et. :: **x = 15 olduqda 30 − 2x vuruğu 0-a bərabərdir, qutunun dibi yoxdur və V = 0. Bu, maksimum deyil, təyin oblastının ucudur; (0; 15) daxilindəki mənalı böhran nöqtəsi x = 5-dir.**
## assessment
Ən böyük və ya ən kiçik qiyməti axtarılan funksiya… | məhdudiyyətdir | *məqsəd funksiyasıdır | təyin oblastıdır | törəmədir || Terminlər.
Naməlumları əlaqələndirən şərt… | maksimumdur | *məhdudiyyətdir | dəyişəndir | gəlirdir || Terminlər.
Cəmi 10 olan iki ədədin ən böyük hasili… | 10 | *25 | 20 | 50 || Ədədlər.
30 × 30 vərəqdən ən yaxşı qutunun həcmi… | 1000 sm³ | *2000 sm³ | 2500 sm³ | 4500 sm³ || Qutu.
Ən az material sərf olunan bankada… | h = r | *h = 2r | h = 3r | h = r/2 || Banka.
Böhran nöqtələrini tapdıqdan sonra nəyi də yoxlamaq lazımdır? | inteqralı | *təyin oblastının uclarını | asimptotları | yalnız 0-da limiti || Plan.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Section 4.7: Applied optimisation problems (openstax.org).
- Khan Academy — Optimisation (khanacademy.org).
