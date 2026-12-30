@title Qeyri-müəyyən inteqral
@level 11-ci sinif · Riyaziyyat · İnteqral
## intro
Uzun, əyri ∫ simvolu — “summa” sözündən uzadılmış S hərfi — XVII əsrdə Qotfrid Leybnis tərəfindən daxil edilib və bu gün riyaziyyatın ən tanınan işarələrindən biridir. Onun köməyi ilə funksiyanın bütün ibtidai funksiyalar ailəsi bir qısa ifadə ilə — **qeyri-müəyyən inteqralla** yazılır. İnteqrallarla işləmək tapmacaya bənzəyir: funksiyaya baxırsan, cədvəldən nümunəni tanıyırsan, sadələşdirirsən, bəzən yeni dəyişən daxil edirsən — sonra isə cavabı diferensiallama ilə yoxlayırsan. Bu dərsdə qeyri-müəyyən inteqralın işarəsini və xassələrini, inteqrallar cədvəlini, inteqralaltı funksiyaların necə sadələşdirildiyini, əvəzetmə üsulunu və nəticələrin necə yoxlandığını öyrənəcəksən.
## objectives
- ∫ f(x) dx = F(x) + C yazılışını oxumaq və yazmaq.
- Qeyri-müəyyən inteqralın xassələrindən istifadə etmək.
- Əsas inteqrallar cədvəlini tətbiq etmək.
- İnteqrallamadan əvvəl inteqralaltı funksiyaları sadələşdirmək.
- Xətti və sadə əvəzetmələrdən istifadə etmək və cavabları diferensiallama ilə yoxlamaq.
## explanation
**1. İşarə.** f funksiyasının bütün ibtidai funksiyalarının çoxluğuna f-dən **qeyri-müəyyən inteqral** deyilir və **∫ f(x) dx = F(x) + C** kimi yazılır, burada F′ = f. f(x) funksiyası **inteqralaltı funksiya**, dx **inteqrallama dəyişənini** göstərir, C isə **inteqrallama sabitidir**. Məsələn, ∫ 2x dx = x² + C və ∫ cos x dx = sin x + C. “Qeyri-müəyyən” sözü xatırladır ki, cavab bir funksiya deyil, bütöv bir ailədir, çünki C istənilən ədəd ola bilər.

**2. Xassələr.** **1)** (∫ f(x) dx)′ = f(x): diferensiallama inteqrallamanı “ləğv edir”. **2)** ∫ F′(x) dx = F(x) + C. **3)** Sabit vuruq xaricə çıxarılır: **∫ k·f(x) dx = k·∫ f(x) dx**. **4)** Cəmin inteqralı inteqralların cəminə bərabərdir: **∫ (f + g) dx = ∫ f dx + ∫ g dx**. 3 və 4 xassələrinə birlikdə **xəttilik** deyilir. Nümunə: ∫ (6x² − 4x + 3) dx = 2x³ − 2x² + 3x + C.

**3. İnteqrallar cədvəli.** **∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C** (n ≠ −1); **∫ dx/x = ln |x| + C**; **∫ eˣ dx = eˣ + C**; ∫ aˣ dx = aˣ/ln a + C; **∫ sin x dx = −cos x + C**; **∫ cos x dx = sin x + C**; ∫ dx/cos²x = tg x + C; ∫ dx/sin²x = −ctg x + C. Xüsusi hallara diqqət et: ∫ dx = x + C və ∫ 0 dx = C. Cədvəlin hər sətrini sağ tərəfi diferensiallamaqla yoxlamaq olar.

**4. Əvvəlcə sadələşdir.** Çox vaxt inteqralaltı funksiya cədvəldə yoxdur, lakin onu cədvəl funksiyalarının cəminə **çevirmək** olar. **Mötərizələri aç:** ∫ (x + 1)² dx = ∫ (x² + 2x + 1) dx = x³/3 + x² + x + C. **Hədbəhəd böl:** ∫ (x² − 1)/x dx = ∫ (x − 1/x) dx = x²/2 − ln |x| + C. **Eyniliklərdən istifadə et:** sin²x = (1 − cos 2x)/2 olduğu üçün ∫ sin²x dx = x/2 − sin 2x/4 + C. **Kökləri qüvvət kimi yaz:** ∫ √x dx = ∫ x^(1/2) dx = (2/3)x√x + C.

**5. Əvəzetmə.** İnteqralaltı funksiyada funksiya və onun törəməsi varsa, yeni dəyişən daxil et. **Xətti hal:** ∫ f(kx + b) dx = F(kx + b)/k + C, məsələn, ∫ cos(3x − 1) dx = sin(3x − 1)/3 + C. **Ümumi ideya:** ∫ 2x(x² + 1)⁵ dx üçün u = x² + 1 qəbul edək; onda du = 2x dx və inteqral ∫ u⁵ du = u⁶/6 + C = **(x² + 1)⁶/6 + C** olur. Faydalı nümunə: **∫ u′/u dx = ln |u| + C**, məsələn, ∫ 2x/(x² + 1) dx = ln(x² + 1) + C.

**6. Yoxlama və inteqralların tətbiqi.** Cavabı həmişə diferensiallama ilə **yoxla**: [(x² + 1)⁶/6]′ = 6(x² + 1)⁵ · 2x / 6 = 2x(x² + 1)⁵ — doğrudur. İnteqrallar ən sadə **diferensial tənlikləri** y′ = f(x) həll edir: həll y = ∫ f(x) dx-dir. Nümunə: bitkinin boy artım sürəti h′(t) = 0,3t + 2 sm/gündür; onda h(t) = 0,15t² + 2t + C və h(0) = 5 sm olarsa, h(t) = 0,15t² + 2t + 5. Törəmələrdən fərqli olaraq hər inteqral düsturlarla tapılmır, lakin yuxarıdakı üsullar bütün məktəb məsələlərini əhatə edir.
## concepts
- ∫ f(x) dx = F(x) + C: bütün ibtidai funksiyalar ailəsi.
- (∫ f dx)′ = f; xəttilik: sabitlər xaricə, cəmlər hədbəhəd.
- Cədvəl: xⁿ, 1/x, eˣ, aˣ, sin x, cos x, 1/cos²x.
- Sadələşdirmə: aç, böl, eyniliklər, köklər qüvvət kimi.
- Əvəzetmə: f(kx + b); u = g(x); ∫ u′/u = ln u.
- Diferensiallama ilə yoxlama; y′ = f(x) ⇒ y = ∫ f dx.
## terms
Qeyri-müəyyən inteqral (indefinite integral) :: funksiyanın bütün ibtidai funksiyalarının çoxluğu, ∫ f(x) dx kimi yazılır.
İnteqralaltı funksiya (integrand) :: inteqral işarəsi altındakı f(x) funksiyası.
İnteqrallama dəyişəni (variable of integration) :: dx ilə göstərilən dəyişən.
Xəttilik (linearity) :: ∫ k·f = k·∫ f və ∫ (f + g) = ∫ f + ∫ g xassələri.
Əvəzetmə (substitution) :: sadələşdirmək üçün inteqralaltı funksiyanın bir hissəsinin yeni dəyişənlə əvəz edilməsi.
Diferensial tənlik (differential equation) :: naməlum funksiyanı və onun törəməsini ehtiva edən tənlik.
## definitions
Qeyri-müəyyən inteqral :: f funksiyasının aralıqdakı bütün ibtidai funksiyalarının çoxluğu; ∫ f(x) dx = F(x) + C kimi yazılır, burada F′(x) = f(x), C isə ixtiyari sabitdir; o, xəttidir və inteqrallar cədvəli, cəbri sadələşdirmə və əvəzetmə ilə hesablanır.
## steps
1. İnteqralaltı funksiyanı cədvəldə axtar.
2. Orada yoxdursa, sadələşdir: mötərizələri aç, böl, eyniliklərdən istifadə et.
3. Cəmə ayır və sabitləri xaricə çıxar.
4. Funksiya və onun törəməsi varsa, u əvəzetməsi et.
5. Hər hissəni inteqralla və C əlavə et.
6. Cavabı diferensiallama ilə yoxla.
## examples
- ∫ (6x² − 4x + 3) dx = **2x³ − 2x² + 3x + C**.
- ∫ (x + 1)² dx = **x³/3 + x² + x + C**.
- ∫ cos(3x − 1) dx = **sin(3x − 1)/3 + C**.
- ∫ 2x(x² + 1)⁵ dx = **(x² + 1)⁶/6 + C**.
- ∫ 2x/(x² + 1) dx = **ln(x² + 1) + C**.
## applications
Qeyri-müəyyən inteqrallardan artım və azalma modellərini həll etmək, sürətinə görə cismin vəziyyətini tapmaq, iqtisadiyyatda son qiymətlərə görə ümumi xərci və gəliri hesablamaq, dərman qatılığının dəyişməsini təsvir etmək və sahə, həcm və iş hesablanarkən ilk addım kimi istifadə olunur.
## formulas
$$ ∫ f(x) dx = F(x) + C, F′ = f || tərif
$$ ∫ k·f dx = k·∫ f dx ;  ∫ (f + g) dx = ∫ f dx + ∫ g dx || xəttilik
$$ ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1) || qüvvətlər
$$ ∫ eˣ dx = eˣ + C ;  ∫ sin x dx = −cos x + C ;  ∫ cos x dx = sin x + C || cədvəl
$$ ∫ f(kx + b) dx = F(kx + b)/k + C || xətti əvəzetmə
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. İşarə: f x dx inteqralı F x üstəgəl C-yə bərabərdir; inteqralaltı funksiya; dx dəyişəni. Xassələr: inteqralın törəməsi f-dir; sabit vuruq xaricə çıxır; cəmin inteqralı. Cədvəl: x üstü n; 1 bölü x ln x verir; e üstü x, sin x, cos x. Əvvəlcə sadələşdir: mötərizələri aç; hədbəhəd böl; eyniliklərdən istifadə et. Əvəzetmə: f kx üstəgəl b; u bərabərdir x kvadrat üstəgəl 1; u ştrix bölü u ln u verir. Yoxlama: cavabı diferensialla; C-ni unutma; funksiyalar ailəsi." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Qeyri-müəyyən inteqral</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">İşarə</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ f(x) dx = F(x) + C</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">inteqralaltı funksiya</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">dx dəyişəni</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Xassələr</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(∫ f dx)′ = f</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ k·f = k·∫ f</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">∫ (f + g) = ∫ f + ∫ g</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Cədvəl</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ xⁿ dx</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ dx/x = ln x</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">eˣ, sin x, cos x</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Sadələşdir</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mötərizələri aç</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">hədbəhəd böl</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">eyniliklər</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Əvəzetmə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(kx + b)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">u = x² + 1</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">∫ u′/u = ln u</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Yoxlama</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">diferensialla</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">C əlavə et</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">ailə</text></svg><figcaption>Qeyri-müəyyən inteqral ∫f(x)dx bütün F(x) + C ibtidai funksiyalarının çoxluğudur; o, cədvəl, sadələşdirmə və əvəzetmə ilə tapılır və həmişə diferensiallama ilə yoxlanılır.</figcaption></figure>
## mistakes
- “+ C”-ni unutmaq.
- ∫ (f·g) dx = ∫ f dx · ∫ g dx yazmaq.
- f(kx + b) üçün k-ya bölməyi unutmaq.
- Əvəzetmədə du-nu unutmaq və ya x-ə qayıtmamaq.
- ∫ dx/x üçün qüvvət qaydasını tətbiq etmək.
## memorize
- ∫ f dx = F + C.
- ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C.
- ∫ dx/x = ln x + C (x > 0).
- ∫ sin = −cos; ∫ cos = sin.
- Yoxlama: diferensialla.
## connections
Bu dərs **İbtidai funksiya**, **Elementar funksiyaların törəmələri**, **Diferensiallama qaydaları** və **Toplama və ikiqat bucaq düsturları** mövzularına əsaslanır.
## advanced
**Hissə-hissə inteqrallama.** Hasil qaydasından ∫ u dv = uv − ∫ v du. Məsələn, ∫ x·eˣ dx: u = x, dv = eˣ dx qəbul edək; onda ∫ x·eˣ dx = x·eˣ − ∫ eˣ dx = eˣ(x − 1) + C. Bu üsul universitet kurslarında öyrənilir.

**∫ simvolu.** Leybnis uzadılmış S-i ona görə seçmişdi ki, müəyyən inteqral çox kiçik f(x)·dx toplananlarının cəminin limitidir; bu əlaqəni növbəti dərsdə Nyuton–Leybnis düsturu izah edir.
## summary
Qeyri-müəyyən inteqral ∫ f(x) dx = F(x) + C f-in bütün ibtidai funksiyalarının çoxluğudur; f inteqralaltı funksiya, dx dəyişəni göstərir, C ixtiyari sabitdir. İnteqral xəttidir: sabitlər xaricə çıxarılır, cəmlər hədbəhəd inteqrallanır. İnteqrallar cədvəli törəmələr cədvəlindən çıxır: ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, ∫ dx/x = ln x + C, ∫ eˣ dx = eˣ + C, ∫ sin x dx = −cos x + C, ∫ cos x dx = sin x + C. Cədvəldə olmayan inteqralaltı funksiyalar mötərizələri açmaqla, bölməklə və ya eyniliklərlə sadələşdirilir, əvəzetmə isə — o cümlədən ∫ f(kx + b) dx = F(kx + b)/k + C xətti qaydası — çətin inteqralları cədvəl inteqrallarına gətirir. Hər cavabı diferensiallama ilə yoxlamaq mümkündür və lazımdır.
## revision
- İşarə.
- Xassələr.
- İnteqrallar cədvəli.
- Əvvəlcə sadələşdir.
- Əvəzetmə.
- Yoxlama və inteqralların tətbiqi.
## practice
∫ (4x³ + 2x − 7) dx tap. :: **x⁴ + x² − 7x + C.**
x > 0 üçün ∫ (2 + 1/x) dx tap. :: **2x + ln x + C.**
∫ e^(5x) dx tap. :: **e^(5x)/5 + C.**
∫ (x − 2)(x + 2) dx tap. :: **∫ (x² − 4) dx = x³/3 − 4x + C.**
## mcq
∫ x⁵ dx nəyə bərabərdir? | 5x⁴ + C | *x⁶/6 + C | x⁶ + C | 6x⁶ + C || Cədvəl.
∫ sin x dx nəyə bərabərdir? | cos x + C | *−cos x + C | sin x + C | −sin x + C || Cədvəl.
∫ 3 dx nəyə bərabərdir? | 0 | *3x + C | 3 + C | x³ + C || Sabit.
∫ (2x + 3)⁴ dx nəyə bərabərdir? | (2x + 3)⁵/5 + C | *(2x + 3)⁵/10 + C | 4(2x + 3)³ + C | (2x + 3)⁵ + C || Əvəzetmə.
## written
∫ (x³ − 2x)/x dx tap və cavabı yoxla. :: **Hədbəhəd bölürük: ∫ (x² − 2) dx = x³/3 − 2x + C. Yoxlama: x ≠ 0 üçün (x³/3 − 2x + C)′ = x² − 2 = (x³ − 2x)/x.**
Əvəzetmə ilə ∫ 3x²(x³ + 4)⁴ dx tap. :: **u = x³ + 4, du = 3x² dx olsun. Onda ∫ u⁴ du = u⁵/5 + C = (x³ + 4)⁵/5 + C.**
## assessment
∫ f(x) dx-də f(x) funksiyası necə adlanır? | ibtidai funksiya | *inteqralaltı funksiya | sabit | diferensial || Terminlər.
(∫ f(x) dx)′ nəyə bərabərdir? | F(x) | *f(x) | f′(x) | C || Xassələr.
x > 0 üçün ∫ dx/x nəyə bərabərdir? | −1/x² + C | *ln x + C | x⁰/0 + C | 1/x + C || Cədvəl.
∫ (f + g) dx nəyə bərabərdir? | ∫ f dx · ∫ g dx | *∫ f dx + ∫ g dx | f + g + C | ∫ f dx − ∫ g dx || Xəttilik.
∫ cos 4x dx nəyə bərabərdir? | 4 sin 4x + C | *sin 4x / 4 + C | −sin 4x / 4 + C | cos 4x / 4 + C || Əvəzetmə.
Qeyri-müəyyən inteqralı yoxlamaq üçün nə etmək lazımdır? | yenidən inteqrallamaq | *cavabı diferensiallamaq | x = 0 yazmaq | limiti tapmaq || Yoxlama.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Sections 4.10 and 5.5: Antiderivatives; substitution (openstax.org).
- Khan Academy — Indefinite integrals and u-substitution (khanacademy.org).
