@title Kvadrat tənliyin köklər düsturu və diskriminant
@level 8-ci sinif · Riyaziyyat · Kvadrat tənliklər
## intro
x² − 5x + 6 = 0 kimi tənliklərə hər yerdə rast gəlinir: atılmış topun trayektoriyasında, sahə məsələlərində, mənfəət hesablamalarında. Onların bəzilərini vuruqları tapmaqla həll etmək olur, çoxunu isə yox. **Köklər düsturu** *istənilən* kvadrat tənliyi həll edir, onun kiçik bir hissəsi — **diskriminant** isə neçə həllin olacağını əvvəlcədən göstərir.
## objectives
- Kvadrat tənliyi ax² + bx + c = 0 standart şəklində tanımaq və a, b, c əmsallarını müəyyən etmək.
- D = b² − 4ac diskriminantını hesablamaq və ona görə həqiqi köklərin sayını təyin etmək.
- Kvadrat tənlikləri köklər düsturu ilə həll etmək.
- Həlləri yerinə yazmaqla yoxlamaq.
## explanation
**Kvadrat tənliyin** standart şəkli ax² + bx + c = 0-dır, burada a ≠ 0. a, b və c ədədləri *əmsallar*, c isə *sərbəst həddir*.

**Diskriminant.** D = b² − 4ac ifadəsinə diskriminant deyilir (latınca *discriminare* — “fərqləndirmək”), çünki o, üç halı fərqləndirir:
- D > 0 — iki müxtəlif həqiqi kök;
- D = 0 — bir həqiqi kök (iki bərabər kök);
- D < 0 — həqiqi kök yoxdur.

**Köklər düsturu.** D ≥ 0 olduqda köklər
$$ x = ( −b ± √D ) / (2a) || D = b² − 4ac
± işarəsi iki kök verir: x₁ = (−b + √D)/(2a) və x₂ = (−b − √D)/(2a).

**Düstur haradan alınır.** O, *tam kvadratın ayrılması* ilə alınır: tənliyi a-ya bölür, c/a-nı sağa keçirir, hər iki tərəfə (b/2a)² əlavə edir və kök alırıq. Buna görə düstur istənilən kvadrat tənlik üçün doğrudur.
## concepts
- **Kök (həll)** — tənliyi doğru bərabərliyə çevirən x qiyməti.
- **Standart şəkil** — bütün hədlər solda, sağda sıfır, dərəcələr azalan sırada.
- y = ax² + bx + c funksiyasının **qrafiki** paraboladır; köklər onun x oxu ilə kəsişmə nöqtələridir. D parabolanın oxu iki dəfə kəsdiyini, ona toxunduğunu və ya ona çatmadığını göstərir.
## terms
Əmsal :: dəyişənin vurulduğu ədəd, məsələn ax² + bx ifadəsində a və b.
Diskriminant :: D = b² − 4ac; həqiqi köklərin sayını müəyyən edir.
Kök :: tənliyin həlli.
Tam kvadratın ayrılması :: ifadəni (x + p)² + q şəklində yazmaq.
## definitions
Kvadrat tənlik :: a ≠ 0 olmaqla ax² + bx + c = 0 şəklində olan tənlik.
Köklər düsturu :: x = (−b ± √(b² − 4ac)) / (2a).
## steps
1. ax² + bx + c = 0 almaq üçün bütün hədləri bir tərəfə keçirin.
2. a, b və c-ni **işarələri ilə** yazın.
3. D = b² − 4ac-ni hesablayın.
4. D < 0 olarsa, “həqiqi kök yoxdur” yazın və dayanın.
5. D ≥ 0 olarsa, x = (−b ± √D)/(2a) düsturunu tətbiq edin.
6. Hər kökü yerinə yazmaqla yoxlayın.
7. **Nümunə:** 2x² − 3x − 2 = 0. a = 2, b = −3, c = −2. D = 9 + 16 = 25. x = (3 ± 5)/4, deməli x₁ = 2, x₂ = −0,5.
## examples
- **Sahə**: düzbucaqlının uzunluğu enindən 3 m çoxdur, sahəsi 40 m²-dir. Onda x(x + 3) = 40, x² + 3x − 40 = 0, D = 9 + 160 = 169, x = (−3 ± 13)/2 → x = 5 (en mənfi ola bilməz). Düzbucaqlı 5 m × 8 m-dir.
- **Topun atılması**: hündürlük h = 20t − 5t². h = 15 m nə vaxt olur? 5t² − 20t + 15 = 0 → t² − 4t + 3 = 0 → t = 1 s və t = 3 s (qalxarkən və enərkən).
- **Biznes**: P = −x² + 12x − 20 mənfəəti x = 2 və x = 10 olduqda sıfırdır — bunlar zərərsizlik nöqtələridir.
## applications
Kvadrat tənliklərdən fizikada (ağırlıq qüvvəsi altında hərəkət), mühəndislikdə (parabola formalı tağların və peyk antenalarının layihələndirilməsi), iqtisadiyyatda (gəlirin maksimallaşdırılması) və kompüter qrafikasında (şüanın əyri səthlə görüşdüyü nöqtənin tapılması) istifadə olunur.
## formulas
$$ ax² + bx + c = 0 ,  a ≠ 0 || standart şəkil
$$ D = b² − 4ac || diskriminant
$$ x₁,₂ = ( −b ± √D ) / (2a) || köklər düsturu
$$ b = 2k olduqda:  x = ( −k ± √(k² − ac) ) / a || cüt b üçün sadələşdirmə
## diagram
<figure><svg viewBox="0 0 540 220" role="img" aria-label="D sıfırdan böyük, sıfıra bərabər və sıfırdan kiçik olduqda üç parabola"><g fill="none" stroke-width="2.5"><line x1="10" y1="150" x2="170" y2="150" stroke="currentColor" stroke-width="1.5"/><path d="M30 40 Q 90 300 150 40" stroke="#c8b07e"/><line x1="190" y1="150" x2="350" y2="150" stroke="currentColor" stroke-width="1.5"/><path d="M210 40 Q 270 260 330 40" stroke="#00b5e2"/><line x1="370" y1="150" x2="530" y2="150" stroke="currentColor" stroke-width="1.5"/><path d="M390 20 Q 450 200 510 20" stroke="#ef3340"/></g><g fill="currentColor" font-size="14"><circle cx="66" cy="150" r="4" fill="#c8b07e"/><circle cx="114" cy="150" r="4" fill="#c8b07e"/><circle cx="270" cy="150" r="4" fill="#00b5e2"/><text x="40" y="190">D &gt; 0: iki kök</text><text x="220" y="190">D = 0: bir kök</text><text x="380" y="190">D &lt; 0: həqiqi kök yoxdur</text></g></svg><figcaption>y = ax² + bx + c parabolası x oxunu iki dəfə kəsir, ona toxunur və ya ona çatmır — diskriminantın proqnozlaşdırdığı kimi.</figcaption></figure>
## mistakes
- **b-nin işarəsini itirmək.** b = −3 olarsa, −b = 3, b² isə 9-dur (−9 deyil).
- **Yalnız √D-ni 2a-ya bölmək.** Bütün surət (−b ± √D) 2a-ya bölünür.
- **Tənliyi əvvəlcə standart şəklə gətirməmək**, məsələn x² = 5x − 6-dan birbaşa istifadə etmək.
- **D < 0 olduqda √D yazmaq.** Bu halda həqiqi kök yoxdur.
- **Mətnli məsələdə kökün mənalı olub-olmadığını yoxlamamaq** (uzunluq mənfi ola bilməz).
## memorize
- D = b² − 4ac.
- D > 0 → 2 kök, D = 0 → 1 kök, D < 0 → kök yoxdur.
- x = (−b ± √D) / (2a).
- Həmişə yerinə yazmaqla yoxlayın.
## connections
Mövzu **kvadrat köklərə** və **qısa vurma düsturlarına** (tam kvadratın ayrılması) əsaslanır. O, **Viyet teoreminə** (x₁ + x₂ = −b/a, x₁·x₂ = c/a), **kvadrat bərabərsizliklərə** və **kvadrat funksiyaya** (9-cu sinif) aparır, fizikada və qəbul imtahanlarında daim istifadə olunur.
## advanced
D < 0 olduqda tənliyin *həqiqi* kökləri yoxdur, lakin i² = −1 olan xəyali vahid i ilə yazılan iki *kompleks* kökü var: x = (−b ± i√(−D))/(2a). Kompleks ədədlər universitetdə öyrənilir və elektrotexnika ilə kvant fizikasında əvəzolunmazdır. Tarixən tam kvadratın ayrılmasına ekvivalent üsullar Babil gil lövhələrində (e.ə. təxminən 1800) rast gəlinir, IX əsrdə isə əl-Xarəzmi həndəsi həlləri sistemli şəkildə təsvir etmişdir — “cəbr” sözü onun kitabının adından gəlir.
## summary
İstənilən ax² + bx + c = 0 kvadrat tənliyi x = (−b ± √D)/(2a) düsturu ilə həll olunur, burada D = b² − 4ac. Diskriminant həqiqi köklərin sayını müəyyən edir: iki, bir və ya heç biri. Tənliyi standart şəklə gətirin, a, b, c-nin işarələrini saxlayın və cavabları yoxlayın.
## revision
- Əvvəlcə standart şəkil.
- a, b, c işarələri ilə.
- D həll edir: >0, =0, <0.
- Düstur: (−b ± √D)/(2a).
- Kökləri yoxlayın; mətnli məsələlərdə mümkün olmayanları atın.
## practice
x² − 5x + 6 = 0 tənliyini həll edin. :: D = 25 − 24 = 1; x = (5 ± 1)/2 → **x₁ = 3, x₂ = 2**.
x² + 4x + 4 = 0 tənliyinin neçə həqiqi kökü var? :: D = 16 − 16 = 0 → **bir kök**, x = −2.
x² + x + 1 = 0 tənliyini həll edin. :: D = 1 − 4 = −3 < 0 → **həqiqi kök yoxdur**.
3x² − 2x − 1 = 0 tənliyini həll edin. :: D = 4 + 12 = 16; x = (2 ± 4)/6 → **x₁ = 1, x₂ = −1/3**.
## mcq
2x² − 7x + 3 = 0 tənliyində b əmsalı: | 7 | *−7 | 2 | 3 || b — x-in əmsalıdır, işarəsi ilə birlikdə: −7.
D < 0 olarsa, tənliyin: | iki kökü var | bir kökü var | *həqiqi kökü yoxdur | sonsuz sayda kökü var || Mənfi diskriminant parabolanın x oxuna çatmadığını göstərir.
x² − 6x + 9 = 0 tənliyinin diskriminantı: | 72 | 18 | *0 | −36 || D = 36 − 36 = 0.
x² − 9 = 0 tənliyinin kökləri: | 9 və −9 | *3 və −3 | yalnız 3 | həqiqi kök yoxdur || x² = 9, deməli x = ±3 (burada b = 0, D = 36).
## written
Ardıcıl iki natural ədədin hasili 132-dir. Onları tapın. :: Ədədlər n və n + 1 olsun: n² + n − 132 = 0. D = 1 + 528 = 529 = 23². n = (−1 ± 23)/2 → n = 11 (mənfi kökü atırıq). Ədədlər **11 və 12**-dir.
k-nın hansı qiymətlərində x² + kx + 9 = 0 tənliyinin yalnız bir kökü var? :: Bir kök D = 0 deməkdir: k² − 36 = 0, deməli **k = 6 və ya k = −6**.
## assessment
Kvadrat tənliyin köklər düsturu: | x = (b ± √D)/(2a) | *x = (−b ± √D)/(2a) | x = (−b ± D)/(2a) | x = −b ± √D/(2a) || Bütün −b ± √D ifadəsi 2a-ya bölünür.
3x² + 2x − 1 = 0 tənliyinin diskriminantı: | −8 | 4 | *16 | 8 || D = 2² − 4·3·(−1) = 4 + 12 = 16.
x² + 2x + 5 = 0 tənliyinin neçə həqiqi kökü var? | iki | bir | *heç biri | üç || D = 4 − 20 = −16 < 0.
x² − 7x + 10 = 0 tənliyinin kökləri: | −2 və −5 | *2 və 5 | 1 və 10 | 7 və 10 || D = 49 − 40 = 9; x = (7 ± 3)/2 → 5 və 2.
Düzbucaqlının uzunluğu enindən 2 m çox, sahəsi 24 m²-dir. Eni: | 6 m | *4 m | 3 m | 2 m || x(x + 2) = 24 → x² + 2x − 24 = 0 → x = 4 (−6 atılır).
Hansı tənliyin yalnız bir həqiqi kökü var? | x² − 4 = 0 | x² + 1 = 0 | *x² − 10x + 25 = 0 | x² − 3x = 0 || D = 100 − 100 = 0, yeganə kök x = 5.
## sources
- OpenStax, *Intermediate Algebra 2e*, Rice University, 2020 — 9-cu fəsil “Quadratic Equations and Functions” (onlayn pulsuz).
- OpenStax, *College Algebra 2e*, Rice University, 2021 — 2.5 “Quadratic Equations” bölməsi.
