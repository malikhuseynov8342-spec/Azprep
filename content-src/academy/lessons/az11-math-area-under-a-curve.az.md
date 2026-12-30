@title Əyrixətli trapesiyanın sahəsi
@level 11-ci sinif · Riyaziyyat · İnteqral
## intro
Memarlar əyri damlar və körpülər layihələndirir, mühəndislər çay yatağının en kəsiyini hesablayır, həkimlər isə orqanizmin nə qədər dərman aldığını bilmək üçün qatılıq əyrisi altındakı sahəni ölçürlər. Bütün bu sahələr **əyrilərlə** məhdudlaşır və düzbucaqlı və üçbucaq üçün adi düsturlar işləmir. Məsələni müəyyən inteqral həll edir: belə fiqurun sahəsi inteqraldır. Bu dərsdə əyrixətli trapesiyanın sahəsini necə tapmağı, qrafik Ox oxundan aşağıda olduqda və ya işarəsini dəyişdikdə nə etməyi, iki əyri arasındakı sahəni necə tapmağı və inteqralların fırlanma cisimlərinin həcmlərini necə verdiyini öyrənəcəksən.
## objectives
- Əyrixətli trapesiyanın sahəsini müəyyən inteqralla tapmaq.
- Qrafik Ox oxundan aşağıda olduqda və ya işarəsini dəyişdikdə sahələri tapmaq.
- Qrafiklərin kəsişmə nöqtələrini və iki əyri arasındakı sahəni tapmaq.
- İnteqrallamadan əvvəl fiqurun şəklini çəkmək.
- Fırlanma cisimlərinin sadə həcmlərini hesablamaq.
## explanation
**1. Ox oxundan yuxarıdakı əyri.** [a; b]-də f(x) ≥ 0 və kəsilməzdirsə, y = f(x), Ox oxu və x = a, x = b düz xətləri ilə məhdudlaşan **əyrixətli trapesiyanın** sahəsi **S = ∫ₐᵇ f(x) dx**-dir. Nümunə: [0; 3]-də y = x² altındakı sahə ∫₀³ x² dx = [x³/3]₀³ = **9**-dur. 0-dan π-yə y = sin x-in bir tağı altındakı sahə **2**-dir. Həmişə **şəkildən** başla: o, sərhədləri və hansı funksiyanın yuxarıda olduğunu göstərir.

**2. Ox oxundan aşağıdakı əyri.** [a; b]-də f(x) ≤ 0 olarsa, inteqral **mənfidir**, lakin sahə həmişə müsbətdir, buna görə **S = −∫ₐᵇ f(x) dx**. Nümunə: y = x² − 4 [−2; 2]-də Ox oxundan aşağıdadır; ∫₋₂² (x² − 4) dx = [x³/3 − 4x]₋₂² = (8/3 − 8) − (−8/3 + 8) = −32/3, buna görə sahə **32/3**-dür. Başqa sözlə, sahə f-in **modulunun** inteqralına bərabərdir.

**3. İşarəsini dəyişən əyri.** f [a; b]-də işarəsini dəyişirsə, onun **köklərini** tap, parçanı onlarda böl və müsbət götürülmüş hissələrin sahələrini topla. Nümunə: [0; 2π]-də ∫ sin x dx = 0, çünki müsbət və mənfi tağlar bir-birini ləğv edir. Lakin **sahə** 2 + 2 = **4**-dür. Bu, inteqral (ixtisar oluna bilən) ilə sahə (həmişə toplanan) arasındakı fərqi göstərir.

**4. İki əyri arasındakı sahə.** [a; b]-də f(x) ≥ g(x) olarsa, qrafiklər arasındakı sahə **S = ∫ₐᵇ (f(x) − g(x)) dx**-dir — “**yuxarı çıx aşağı**”-nın inteqralı. Hər iki qrafik qismən Ox oxundan aşağıda olsa belə, düstur işləyir. Adətən a və b sərhədləri f(x) = g(x) tənliyindən tapılan **kəsişmə nöqtələrinin absislərdir**. Nümunə: y = x və y = x² x = x² olan yerdə, yəni x = 0 və x = 1-də kəsişir; [0; 1]-də düz xətt paraboladan yuxarıdadır, buna görə S = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = **1/6**.

**5. Həll olunmuş nümunə.** y = 4 − x² və y = x + 2 ilə məhdudlaşan fiqurun sahəsini tapaq. **Kəsişmə nöqtələri:** 4 − x² = x + 2 tənliyindən x² + x − 2 = 0, x = −2 və x = 1. **Yuxarı funksiya:** x = 0-da 4 > 2, deməli, parabola yuxarıdadır. **İnteqral:** S = ∫₋₂¹ (4 − x² − x − 2) dx = ∫₋₂¹ (2 − x − x²) dx = [2x − x²/2 − x³/3]₋₂¹ = 7/6 − (−10/3) = **9/2 = 4,5**. Arximedin klassik nəticəsinə görə parabolik seqmentin sahəsi daxilə çəkilmiş üçbucağın sahəsinin 4/3-ü qədərdir — inteqrallar belə nəticələri asanlıqla təsdiq edir.

**6. Fırlanma cisimlərinin həcmləri.** [a; b]-də y = f(x) altındakı əyrixətli trapesiya Ox oxu ətrafında fırlanarsa, **fırlanma cismi** əmələ gəlir; hər nazik təbəqə radiusu f(x) olan diskdir, buna görə **V = π∫ₐᵇ f²(x) dx**. Konusla yoxlayaq: [0; h]-də y = (r/h)x düz xətti fırlanaraq konus verir və V = π(r²/h²)·h³/3 = **πr²h/3** — tanış düstur. Eyni üsul kürənin həcmini 4πr³/3 və bir çox qabların, linzaların və maşın hissələrinin həcmlərini verir.
## concepts
- f ≥ 0: S = ∫ₐᵇ f(x) dx.
- f ≤ 0: S = −∫ₐᵇ f(x) dx.
- f işarəsini dəyişir: köklərdə böl, müsbət sahələri topla.
- Əyrilər arasında: S = ∫ₐᵇ (yuxarı − aşağı) dx.
- Sərhədlər — kəsişmə nöqtələri: f(x) = g(x).
- Fırlanma cisimləri: V = π∫ f² dx.
## terms
Əyrixətli trapesiya (curvilinear trapezoid) :: y = f(x) ≥ 0, Ox oxu və x = a, x = b düz xətləri ilə məhdudlaşan fiqur.
Əyrilər arasındakı sahə (area between curves) :: parçada iki qrafik arasındakı oblastın sahəsi.
Kəsişmə nöqtəsi (intersection point) :: iki qrafikin ortaq nöqtəsi, f(x) = g(x)-dən tapılır.
Yuxarı funksiya (upper function) :: parçada qrafiki daha yuxarıda olan funksiya.
Fırlanma cismi (solid of revolution) :: müstəvi fiqurun ox ətrafında fırlanmasından əmələ gələn cisim.
Parabolik seqment (parabolic segment) :: parabola ilə vətər arasındakı oblast.
## definitions
Əyrixətli trapesiyanın sahəsi :: kəsilməz mənfi olmayan y = f(x) funksiyasının qrafiki, Ox oxu və x = a, x = b düz xətləri ilə məhdudlaşan fiqurun ∫ₐᵇ f(x) dx-ə bərabər sahəsi; ümumi halda [a; b]-də f(x) ≥ g(x) olduqda iki qrafik arasındakı sahə ∫ₐᵇ (f(x) − g(x)) dx-ə bərabərdir.
## steps
1. Qrafikləri qur və fiquru ştrixlə.
2. Sərhədləri tap: verilmiş düz xətlər və ya kəsişmə nöqtələri.
3. Hansı funksiyanın yuxarı, hansının aşağı olduğunu müəyyən et.
4. S = ∫ₐᵇ (yuxarı − aşağı) dx yaz.
5. Nyuton–Leybnis düsturu ilə hesabla.
6. Sahənin müsbət və ağlabatan olduğunu yoxla.
## examples
- [0; 3]-də y = x²: **S = 9**.
- y = sin x-in bir tağı: **S = 2**.
- y = x² − 4 və Ox oxu: **S = 32/3**.
- y = x və y = x²: **S = 1/6**.
- y = 4 − x² və y = x + 2: **S = 4,5**.
## applications
Əyrilər altındakı sahələrdən qazın gördüyü işi, dərmanın ümumi dozasını (qatılıq əyrisi altındakı sahə), sürət qrafikinə görə yolu, əyri panellər üçün material miqdarını, kanal və bəndlərin en kəsiklərini və güc qrafikinə görə sərf olunan ümumi enerjini hesablamaq üçün istifadə olunur.
## formulas
$$ S = ∫ₐᵇ f(x) dx (f ≥ 0) || Ox oxundan yuxarıdakı əyri
$$ S = −∫ₐᵇ f(x) dx (f ≤ 0) || Ox oxundan aşağıdakı əyri
$$ S = ∫ₐᵇ (f(x) − g(x)) dx (f ≥ g) || iki əyri arasındakı sahə
$$ f(x) = g(x) || kəsişmə nöqtələri
$$ V = π∫ₐᵇ f²(x) dx || fırlanma cisminin həcmi
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Oxdan yuxarıda: sahə a-dan b-yə f-in inteqralına bərabərdir; f 0-dan kiçik deyil; məsələn 0-dan 3-ə x kvadrat 9 verir. Oxdan aşağıda: inteqral mənfidir; sahə mənfi inteqrala bərabərdir; modulu götür. İşarə dəyişməsi: kökləri tap; parçanı böl; sahələri topla. İki əyri arasında: f çıx g-nin inteqralı; f yuxarı əyridir; kəsişmə nöqtələrini tap. Nümunə: y bərabərdir x və y bərabərdir x kvadrat; 0-dan 1-ə; sahə altıda bir. Həcm: Ox oxu ətrafında fırlanma; pi vurulsun f kvadratın inteqralı; konus düsturu." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Əyrixətli trapesiyanın sahəsi</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Oxdan yuxarı</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = ∫ₐᵇ f dx</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f ≥ 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">[0; 3]-də x²: 9</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Oxdan aşağı</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">inteqral < 0</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = −∫ₐᵇ f dx</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">modulu götür</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">İşarə dəyişir</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">kökləri tap</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">[a; b]-ni böl</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sahələri topla</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">İki əyri</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = ∫ (f − g) dx</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f yuxarıda</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">kəsişmə nöqtələri</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Nümunə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = x, y = x²</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0-dan 1-ə</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">S = 1/6</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Həcm</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Ox ətrafında fırlanma</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">V = π∫ f² dx</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">konus: πr²h/3</text></svg><figcaption>Qrafiklərlə məhdudlaşan fiqurun sahəsi müəyyən inteqraldır: Ox oxundan yuxarıdakı əyri üçün f-dən, aşağıdakı üçün −f-dən, iki əyri arasında isə yuxarı və aşağı funksiyaların fərqindən.</figcaption></figure>
## mistakes
- Cavabda mənfi sahə vermək.
- f-in kökü üzərindən bölmədən inteqrallamaq.
- “Aşağı çıx yuxarı” hesablamaq.
- f(x) = g(x)-i həll etmək əvəzinə sərhədləri təxmin etmək.
- Həcm düsturunda π-ni və ya kvadratı unutmaq.
## memorize
- f ≥ 0 üçün S = ∫ₐᵇ f dx.
- Oxdan aşağıda: işarəni dəyiş.
- Əyrilər arasında: yuxarı − aşağı.
- Sərhədlər: kəsişmə nöqtələri.
- V = π∫ f² dx.
## connections
Bu dərs **Müəyyən inteqral və Nyuton–Leybnis düsturu**, **Qeyri-müəyyən inteqral**, **y = ax² funksiyasının qrafiki** və **Kvadrat bərabərsizliklər** mövzularına əsaslanır.
## advanced
**y üzrə inteqrallama.** Bəzən fiquru x = g(y) şəklində təsvir etmək asandır; onda sahə sərhəd nöqtələrinin ordinatları arasında ∫ (sağ − sol) dy-dir.

**Arximedin kvadraturası.** Arximed parabolik seqmentin sahəsini onu sahələri 1 + 1/4 + 1/16 + … = 4/3 həndəsi silsiləsini təşkil edən sonsuz sayda üçbucaqla doldurmaqla tapmışdı — inteqralın əsasında duran limit ideyasının erkən variantı.
## summary
[a; b]-də kəsilməz mənfi olmayan y = f(x) funksiyası altındakı əyrixətli trapesiyanın sahəsi ∫ₐᵇ f(x) dx-dir; məsələn, [0; 3]-də y = x² altındakı sahə 9, y = sin x-in bir tağı altındakı sahə isə 2-dir. Qrafik Ox oxundan aşağıdadırsa, sahə mənfi işarəli inteqrala bərabərdir, f işarəsini dəyişirsə, parça köklərdə bölünür və müsbət sahələr toplanır. f ≥ g olduqda iki əyri arasındakı sahə ∫ₐᵇ (f − g) dx-dir, burada sərhədlər adətən kəsişmə nöqtələrinin absisləridir: y = x və y = x² 1/6, y = 4 − x² və y = x + 2 isə 4,5 sahəni məhdudlaşdırır. Əyrixətli trapesiyanın Ox oxu ətrafında fırlanması həcmi π∫ f² dx olan cisim verir və bu, konusun həcm düsturunu təsdiq edir.
## revision
- Ox oxundan yuxarıdakı əyri.
- Ox oxundan aşağıdakı əyri.
- İşarəsini dəyişən əyri.
- İki əyri arasındakı sahə.
- Həll olunmuş nümunə.
- Fırlanma cisimlərinin həcmləri.
## practice
[1; 2]-də y = 3x² altındakı sahəni tap. :: **[x³]₁² = 8 − 1 = 7.**
y = −x² + 2x və Ox oxu ilə məhdudlaşan sahəni tap. :: **Köklər 0 və 2; S = ∫₀² (2x − x²) dx = 4 − 8/3 = 4/3.**
y = x² və y = 4 arasındakı sahəni tap. :: **Kəsişmə nöqtələri x = ±2; S = ∫₋₂² (4 − x²) dx = 16 − 16/3 = 32/3.**
[0; 1]-də y = eˣ altındakı sahəni tap. :: **e − 1 ≈ 1,72.**
## mcq
[0; 2]-də y = x altındakı sahə… | 4 | *2 | 1 | 8 || Oxdan yuxarı.
[a; b]-də f ≤ 0 olarsa, sahə nəyə bərabərdir? | ∫ₐᵇ f dx | *−∫ₐᵇ f dx | 0 | f(b) − f(a) || Oxdan aşağı.
İki əyri arasındakı sahə nəyin inteqralıdır? | aşağı − yuxarı | *yuxarı − aşağı | yuxarı + aşağı | yuxarı · aşağı || İki əyri.
[0; 2π]-də sin x-in inteqralı 0-dır, sahə isə… | 0 | *4 | 2 | 2π || İşarə dəyişməsi.
## written
y = x² − 2x və y = x ilə məhdudlaşan fiqurun sahəsini tap. :: **Kəsişmə nöqtələri: x² − 2x = x, x(x − 3) = 0, x = 0 və x = 3. [0; 3]-də düz xətt yuxarıdadır: S = ∫₀³ (x − x² + 2x) dx = ∫₀³ (3x − x²) dx = [3x²/2 − x³/3]₀³ = 27/2 − 9 = 9/2 = 4,5.**
∫₀^(2π) sin x dx = 0 olduğu halda [0; 2π]-də y = sin x və Ox oxu arasındakı sahənin nə üçün 4 olduğunu izah et. :: **[0; π]-də sin x ≥ 0 və inteqral 2-dir; [π; 2π]-də sin x ≤ 0 və inteqral −2-dir. İnteqral onları işarələri ilə toplayıb 0 verir, sahə isə hər iki hissəni müsbət götürür: 2 + 2 = 4.**
## assessment
f ≥ 0 olduqda əyrixətli trapesiyanın sahəsi… | f(b) − f(a) | *∫ₐᵇ f(x) dx | f′(b) | (b − a)·f(a) || Tərif.
İki əyri arasındakı sahə üçün inteqrallama sərhədləri adətən… | 0 və 1 | *kəsişmə nöqtələrinin absisləri | Oy oxundakı nöqtələr | təpələr || Sərhədlər.
y = x və y = x² arasındakı sahə… | 1/2 | *1/6 | 1/3 | 1 || Nümunə.
Sahəni taparkən ilk addım… | inteqrallamaq | *şəkil çəkmək | diferensiallamaq | asimptotları tapmaq || Üsul.
Ox ətrafında fırlanma cisminin həcmi… | ∫ f dx | *π∫ f² dx | 2π∫ f dx | π∫ f dx || Həcm.
y = sin x-in bir tağı altındakı sahə… | 1 | *2 | π | 4 || Nümunə.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Sections 6.1–6.2: Areas between curves; volumes by slicing (openstax.org).
- Khan Academy — Area between curves and volumes of revolution (khanacademy.org).
