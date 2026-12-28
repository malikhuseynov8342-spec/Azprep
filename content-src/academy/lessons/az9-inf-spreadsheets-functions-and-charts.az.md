@title Elektron cədvəllər: funksiyalar və diaqramlar
@level 9-cu sinif · İnformatika · Verilənlər və proqramlaşdırma
## intro
Sinif rəhbərinin 25 şagird və onların altı fənn üzrə qiymətlərindən ibarət cədvəli var. Ona hər şagirdin orta balını, hər fənn üzrə ən yaxşı nəticəni, hər adın qarşısında «keçdi» və ya «təkrar» qeydini və sinfin il ərzində necə oxuduğunu göstərən şəkli tapmaq lazımdır. Bunu əllə etmək saatlar çəkərdi. Elektron cədvəldə isə **funksiyalar** və **diaqramlar** sayəsində dəqiqələr çəkir. Bu dərsdə nisbi və mütləq istinadlardan, IF daxil olmaqla əsas funksiyalardan, çeşidləmə və filtrdən istifadə etməyi, həmçinin uyğun diaqramı seçib qurmağı öyrənəcəksən.
## objectives
- Nisbi və mütləq xana istinadlarından və diapazonlardan istifadə etmək.
- SUM, AVERAGE, MIN, MAX, COUNT və ROUND funksiyalarını tətbiq etmək.
- IF və COUNTIF ilə şərti düsturlar yazmaq.
- Verilənləri çeşidləmək və filtrləmək.
- Uyğun diaqram növünü seçmək və onu aydın və dürüst etmək.
## explanation
**1. İstinadlar və diapazonlar.** Hər düstur **=** işarəsi ilə başlayır. **Diapazon** iki nöqtə ilə yazılan xanalar blokudur: **B2:B26**. Düsturu köçürəndə **B2** kimi **nisbi istinad** avtomatik dəyişir (B2 → B3 → B4). **$E$1** kimi dollar işarəli **mütləq istinad** dəyişmir — ondan vergi dərəcəsi və ya keçid balı kimi sabit qiymət üçün istifadə et. **Qarışıq istinadlar** ($B2, B$2) yalnız sütunu və ya yalnız sətri sabitləyir.

**2. Əsas funksiyalar.** **Funksiya** adı və mötərizədə arqumentləri olan hazır düsturdur. **=SUM(B2:B26)** diapazonu toplayır; **=AVERAGE(B2:B26)** orta qiyməti tapır; **=MIN(…)** və **=MAX(…)** ən kiçik və ən böyük qiyməti tapır; **=COUNT(…)** rəqəmli xanaları, **=COUNTA(…)** isə boş olmayan xanaları sayır. **=ROUND(AVERAGE(B2:G2),1)** orta qiyməti onda bir dəqiqliklə yuvarlaqlaşdırır. Bəzi dil versiyalarında adlar və ayırıcılar fərqlənir (məsələn, vergül əvəzinə nöqtəli vergül).

**3. IF funksiyası.** **IF** **şərtdən** asılı olaraq iki nəticədən birini seçir: **=IF(H2>=50,"keçdi","təkrar")** — H2-dəki qiymət 50 və ya daha çoxdursa, xanada *keçdi*, əks halda *təkrar* görünür. Şərtlərdə **= < > <= >= <>** (bərabər deyil) operatorları işlənir. **=COUNTIF(H2:H26,">=50")** şərti ödəyən xanaların sayını, **=SUMIF** isə yalnız uyğun xanaların cəmini hesablayır. Üç və daha çox nəticə üçün IF funksiyaları bir-birinin içinə **yerləşdirilə** bilər.

**4. Çeşidləmə və filtr.** **Çeşidləmə** sətirləri sütuna görə sıralayır — **artan** (A → Z, kiçikdən böyüyə) və ya **azalan** (Z → A, böyükdən kiçiyə) qaydada. Sətirlər qarışmasın deyə həmişə **bütün cədvəli** seç. **Filtr** şərti ödəməyən sətirləri gizlədir — məsələn, yalnız orta balı 80-dən yuxarı olan şagirdləri və ya yalnız bir sinfi göstərir. Filtrlənmiş verilənlər silinmir, sadəcə gizlədilir.

**5. Diaqramlar.** **Diaqram** rəqəmləri şəkil kimi göstərir. **Sütunlu və ya zolaqlı diaqram** kateqoriyaları müqayisə edir (müxtəlif fənlər üzrə qiymətlər). **Xətti diaqram** **zamanla dəyişməni** göstərir (aylar üzrə temperatur, rüblər üzrə qiymətlər). **Dairəvi diaqram** cəmi 100 % olan **bütövün hissələrini** göstərir (şagirdlərin məktəbə necə gəldiyi) — ondan yalnız bir neçə kateqoriya üçün istifadə et. **Nöqtəli diaqram** iki rəqəmli kəmiyyət arasındakı əlaqəni göstərir (dərs saatları və qiymət).

**6. Aydın diaqram.** Verilənləri başlıqları ilə birlikdə seç, diaqramı daxil et və **başlıq**, **vahidli ox yazıları** və bir neçə sıra varsa **legend** əlavə et. Sütunlu diaqramlarda qiymət oxunu **sıfırdan** başla — əks halda kiçik fərqlər nəhəng görünür və diaqram yanıldıcı olur. Lazımsız 3D effektlərdən qaç və asan fərqlənən rənglər seç. Verilənlər dəyişəndə diaqram avtomatik yenilənir.
## concepts
- = düsturu başladır; B2:B26 kimi diapazonlar.
- Nisbi B2 köçürüləndə dəyişir; mütləq $E$1 dəyişmir.
- SUM, AVERAGE, MIN, MAX, COUNT, ROUND.
- IF(şərt, doğrudursa, yalandırsa); COUNTIF.
- Çeşidləmə sətirləri saxlayır; filtr sətirləri gizlədir.
- Sütunlu — müqayisə; xətti — zaman; dairəvi — hissələr; nöqtəli — əlaqə.
## terms
Funksiya (function) :: SUM kimi adı və arqumentləri olan hazır düstur.
Arqument (argument) :: funksiyanın mötərizəsindəki qiymət və ya diapazon.
Nisbi istinad (relative reference) :: düstur köçürüləndə dəyişən xana ünvanı.
Mütləq istinad (absolute reference) :: $E$1 kimi $ işarələri ilə sabitlənmiş xana ünvanı.
Şərt (condition) :: ya doğru, ya da yalan olan müqayisə.
Diaqram (chart) :: verilənlərin qrafik təsviri.
## definitions
Elektron cədvəllər: funksiyalar və diaqramlar :: nəticələri avtomatik hesablamaq üçün nisbi və mütləq istinadlar və diapazonlarla SUM, AVERAGE, MIN, MAX, COUNT, ROUND və şərti IF və COUNTIF kimi hazır elektron cədvəl funksiyalarından, verilənləri nizamlamaq üçün çeşidləmə və filtrdən, onları başlıq, yazılı oxlar və legendlə əyani təqdim etmək üçün diaqramlardan (sütunlu, xətti, dairəvi və nöqtəli) istifadə.
## steps
1. Verilənləri aydın başlıqlarla daxil et.
2. Birinci sətirdə funksiya ilə düstur yaz.
3. Sabit xana üçün $ qoy və düsturu aşağı köçür.
4. Şərtlər üçün IF düsturları əlavə et.
5. Lazım olarsa cədvəli çeşidlə və ya filtrlə.
6. Verilənləri seç və başlıq və yazılarla uyğun diaqram daxil et.
## examples
- =SUM(B2:G2) — bir şagirdin qiymətlərinin cəmi.
- =AVERAGE(B2:B26) — sinfin bir fənn üzrə orta balı.
- =B2*$E$1 — qiymətin E1-dəki sabit vergi dərəcəsinə hasili.
- =IF(C2>=18,"yetkin","azyaşlı").
- =COUNTIF(D2:D26,"A") — neçə şagird A alıb.
## applications
Funksiya və diaqramlı elektron cədvəllərdən məktəb qiymətləri, ailə büdcəsi, mağaza satışları, idman statistikası, elmi təcrübələr və işgüzar hesabatlar üçün istifadə olunur; Azərbaycanda əhali və ya neft hasilatı kimi statistika özün təhlil edə biləcəyin cədvəllər şəklində dərc olunur.
## formulas
$$ =IF(şərt, doğrudursa, yalandırsa) || =IF(H2>=50,"keçdi","təkrar")
$$ =COUNTIF(diapazon, meyar) || =COUNTIF(H2:H26,">=50")
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. İstinadlar: A1 nisbi; dollar A dollar 1 mütləq; A1-dən A10-a qədər diapazon. Əsas funksiyalar: SUM; AVERAGE; MIN, MAX, COUNT. IF funksiyası: şərti yoxla; doğrudursa qiymət; yalandırsa qiymət. Çeşidləmə və filtr: A-dan Z-yə; böyükdən kiçiyə; yalnız bəzi sətirləri göstər. Diaqramlar: müqayisə üçün sütunlu; zamanla dəyişmə üçün xətti; bütövün hissələri üçün dairəvi. Yaxşı diaqram: başlıq; ox yazıları; legend." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Elektron cədvəllər: funksiyalar və diaqramlar</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">İstinadlar</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">A1: nisbi</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">$A$1: mütləq</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">A1:A10 diapazon</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Funksiyalar</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">=SUM(B2:B9)</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">=AVERAGE(...)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">MIN, MAX, COUNT</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">IF</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">şərt</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">doğrudursa</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">yalandırsa</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Çeşidləmə</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">A → Z</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">böyükdən kiçiyə</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">filtr</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Diaqramlar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sütunlu: müqayisə</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">xətti: zaman</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">dairəvi: hissələr</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Yaxşı diaqram</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">başlıq</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ox yazıları</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">legend</text></svg><figcaption>Elektron cədvəl funksiyaları xana diapazonları üzrə cəmi, orta qiyməti və şərtləri hesablayır, diaqramlar isə rəqəmləri asan müqayisə edilən şəkillərə çevirir.</figcaption></figure>
## mistakes
- Düsturun əvvəlində = işarəsini unutmaq.
- Sabit qiymətli düsturu $ işarələri olmadan köçürmək.
- Yalnız bir sütunu çeşidləyib sətirləri qarışdırmaq.
- Zamanla dəyişmə üçün dairəvi diaqramdan istifadə etmək.
- Sütunlu diaqramın oxunu sıfırdan xeyli yuxarıdan başlamaq.
## memorize
- $ istinadı sabitləyir.
- IF(yoxlama, bəli, xeyr).
- Zaman üçün xətti diaqram.
- 100 %-in hissələri üçün dairəvi diaqram.
- Başlıq, ox yazıları, legend.
## connections
Dərs **Elektron cədvəllər: xanalar və düsturlar**, **Şərtlər: if / else**, **Dəyişənlər və verilənlərin tipləri** və **İnformasiya vahidləri: bit və bayt** mövzularına əsaslanır.
## advanced
**Axtarış funksiyaları.** **VLOOKUP** və ya **XLOOKUP** cədvəldə qiymət tapır: =VLOOKUP(A2,Prices!A:B,2,FALSE) A2-dəki məhsulun qiymətini başqa vərəqdən qaytarır.

**Şərti formatlama.** Xanalar avtomatik rəng dəyişə bilər — məsələn, 50-dən aşağı qiymətlər qırmızı olur, — bu da qanunauyğunluqları diaqramsız görünən edir.
## summary
Elektron cədvəl funksiyaları nəticələri avtomatik hesablayır. Düsturlar = ilə başlayır, diapazonlar B2:B26 kimi yazılır, nisbi istinadlar düstur köçürüləndə dəyişir, $ işarəli mütləq istinadlar isə sabit qalır. SUM, AVERAGE, MIN, MAX, COUNT və ROUND cəmi, orta qiyməti, ən kiçik və ən böyük qiymətləri, sayı və yuvarlaqlaşdırılmış qiymətləri verir. IF doğru və ya yalan şərtdən asılı olaraq iki nəticədən birini seçir, COUNTIF və SUMIF isə yalnız meyarı ödəyən xanaları sayır və ya toplayır. Çeşidləmə bütöv sətirləri artan və ya azalan qaydada sıralayır, filtr isə uyğun gəlməyən sətirləri gizlədir. Diaqramlar verilənləri şəkilə çevirir: sütunlu diaqramlar kateqoriyaları müqayisə edir, xətti diaqramlar zamanla dəyişməni, dairəvi diaqramlar bütövün hissələrini, nöqtəli diaqramlar isə əlaqələri göstərir. Yaxşı diaqramın başlığı, yazılı oxları və legendi olur və yanıltmır.
## revision
- İstinadlar və diapazonlar.
- Əsas funksiyalar.
- IF funksiyası.
- Çeşidləmə və filtr.
- Diaqramlar.
- Aydın diaqram.
## practice
C2-dən C30-a qədər xanaların orta qiyməti üçün düstur yaz. :: **=AVERAGE(C2:C30)**
B2 = 80 olarsa, =IF(B2>100,"yüksək","normal") nə göstərir? :: **normal**
=B2*$E$1 düsturunda niyə E1 əvəzinə $E$1 yazılır? :: **Düstur başqa sətirlərə köçürüləndə E1 sabit qalsın deyə.**
Bakıda aylar üzrə temperaturu hansı diaqram göstərər? :: **Xətti diaqram (zamanla dəyişmə).**
## mcq
Köçürüləndə hansı istinad dəyişmir? | B2 | *$B$2 | B$ | 2B || Mütləq.
=MAX(A1:A5) … tapır | cəmi | *ən böyük qiyməti | orta qiyməti | xanaların sayını || MAX.
Bütövün hissələri üçün hansı diaqram yaxşıdır? | xətti | *dairəvi | nöqtəli | sütunlu || Diaqramlar.
=COUNTIF(A1:A10,"bəli") … sayır | bütün xanaları | *«bəli»yə bərabər xanaları | boş xanaları | rəqəmləri || COUNTIF.
## written
Cədvəldə qiymətlər B2:B20-də, miqdarlar C2:C20-dədir. D2-də dəyər və ümumi dəyər üçün düsturlar yaz. :: **D2: =B2*C2 (D20-yə qədər köçür); cəmi: =SUM(D2:D20).**
Sütunlu diaqramın necə yanıldıcı ola biləcəyini və bunun qarşısını necə almağı izah et. :: **Qiymət oxu sıfırdan başlamırsa, kiçik fərqlər böyük görünür; sıfırdan başla, oxları yaz, başlıq əlavə et və ədalətli miqyas seç.**
## assessment
Hər düstur … ilə başlayır | # | *= | $ | : || Düsturlar.
B2:B10 … adlanır | funksiya | *diapazon | diaqram | filtr || Diapazonlar.
=ROUND(3.456,1) … verir | 3,4 | *3,5 | 3,46 | 4 || ROUND.
Böyükdən kiçiyə çeşidləmə … | artan qaydadır | *azalan qaydadır | filtrdir | təsadüfidir || Çeşidləmə.
Filtr … | sətirləri silir | *uyğun gəlməyən sətirləri gizlədir | sütunları çeşidləyir | diaqram qurur || Filtr.
Dərs saatları ilə qiymətlər arasındakı əlaqəni ən yaxşı … göstərir | dairəvi diaqram | *nöqtəli diaqram | rəng cədvəli | başlıq || Diaqramlar.
## sources
- Microsoft Support — Excel-də düstur və funksiyalara ümumi baxış (support.microsoft.com).
- Google Workspace — Google Sheets funksiyaları və diaqramları (support.google.com).
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 9-cu sinif.
