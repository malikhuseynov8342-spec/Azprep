@title Törəmənin tərifi
@level 11-ci sinif · Riyaziyyat · Törəmə
## intro
Avtomobilin spidometri bütün səfər boyu orta sürəti deyil, *məhz indi* nə qədər sürətlə getdiyinizi göstərir. Riyaziyyatda “nəyinsə müəyyən bir anda nə qədər sürətlə dəyişdiyini” təsvir edən dəqiq alət var — **törəmə**. Onu XVII əsrdə bir-birindən asılı olmayaraq İsaak Nyuton və Qotfrid Leybnis yaratmışdır və o, riyazi analizin mərkəzi ideyasıdır. Bu dərsdə tərifin haradan yarandığını, ondan necə istifadə edildiyini və nə üçün vacib olduğunu görəcəksiniz.
## objectives
- Törəməni ani dəyişmə sürəti və toxunanın bucaq əmsalı kimi izah etmək.
- Törəmənin limit vasitəsilə tərifini yazmaq.
- Sadə funksiyaların törəmələrini birbaşa tərifə əsasən hesablamaq.
- Törəməni fizikada (sürət) və iqtisadiyyatda (son hədd kəmiyyəti) şərh etmək.
- Funksiyanın törəməsi olmayan nöqtələri tanımaq.
## explanation
**Orta dəyişmə sürəti.** y = f(x) funksiyası üçün arqument x₀-dan x₀ + Δx-ə qədər dəyişəndə funksiya Δy = f(x₀ + Δx) − f(x₀) qədər dəyişir. Δy / Δx nisbətinə **orta dəyişmə sürəti** deyilir. Qrafikdə bu, (x₀, f(x₀)) və (x₀ + Δx, f(x₀ + Δx)) nöqtələrindən keçən **kəsənin** bucaq əmsalıdır.

**Kəsəndən toxunana.** Δx-i getdikcə kiçildək. İkinci nöqtə əyri boyunca birinciyə doğru sürüşür, kəsən isə x₀ nöqtəsində **toxunan** vəziyyətini alana qədər dönür. Toxunanın bucaq əmsalı kəsənlərin bucaq əmsallarının limitidir.

**Tərif.** f funksiyasının x₀ nöqtəsində törəməsi
$$ f′(x₀) = lim_{Δx→0} [ f(x₀ + Δx) − f(x₀) ] / Δx || əgər bu limit varsa və sonludursa
Limit varsa, f funksiyasına x₀ nöqtəsində **diferensiallanan** funksiya deyilir. Bunu hər bir x üçün etsək, yeni funksiya — f′(x) törəməsi alınır. Digər işarələmələr: y′, dy/dx (Leybnis işarələməsi).

**Mənası.** Törəmə f-in x₀ yaxınlığında nə qədər sürətlə dəyişdiyini göstərir: f′(x₀) > 0 olarsa, funksiya orada artır, f′(x₀) < 0 olarsa, azalır, f′(x₀) = 0 olarsa, toxunan üfüqidir.
## concepts
- **Artım**: Δx arqumentin kiçik dəyişməsidir; Δy funksiyanın uyğun dəyişməsidir.
- **Limit**: Δx 0-a istənilən qədər yaxınlaşdıqda (0-a bərabər olmadan) ifadənin yaxınlaşdığı qiymət.
- **Toxunan**: əyriyə bir nöqtədə toxunan və orada əyri ilə eyni istiqamətə malik olan düz xətt.
- **Diferensiallanma** kəsilməzliyə gətirir, lakin kəsilməz funksiya həmişə diferensiallanan olmur.
## terms
Törəmə :: Δx → 0 olduqda Δy / Δx nisbətinin limiti; ani dəyişmə sürəti.
Kəsən :: qrafikin iki nöqtəsindən keçən düz xətt.
Toxunan :: kəsənlərin limit vəziyyəti; onun bucaq əmsalı f′(x₀)-a bərabərdir.
Diferensiallanan funksiya :: nöqtədə və ya aralıqda törəməsi olan funksiya.
Diferensiallama :: törəmənin tapılması.
## definitions
Nöqtədə törəmə :: f′(x₀) = lim (Δx→0) [f(x₀ + Δx) − f(x₀)] / Δx.
Həndəsi mənası :: f′(x₀) — x₀ nöqtəsində toxunanın k bucaq əmsalıdır: k = tg α.
Fiziki mənası :: s(t) koordinatdırsa, v(t) = s′(t) ani sürətdir.
## steps
1. Düsturda x₀ + Δx yazaraq f(x₀ + Δx)-i tapın.
2. Δy = f(x₀ + Δx) − f(x₀) fərqini tapın və sadələşdirin.
3. Δx-ə bölün və sadələşdirin (adətən Δx ixtisar olunur).
4. Δx → 0 götürün və limiti tapın.
5. **Nümunə:** f(x) = x². Onda Δy = (x + Δx)² − x² = 2x·Δx + (Δx)². Δy / Δx = 2x + Δx → 2x. Deməli, (x²)′ = 2x.
## examples
- **Sürət**: topun hündürlüyü h(t) = 20t − 5t² metrdirsə, onun t anındakı şaquli sürəti h′(t) = 20 − 10t m/s-dir. t = 2 s olduqda top ən yüksək nöqtədədir: h′(2) = 0.
- **İqtisadiyyat**: C(q) q ədəd məhsul istehsalının xərcidirsə, C′(q) **son hədd xərcidir** — daha bir məhsul istehsalının təxmini dəyəri.
- **Tibb**: qanda dərman qatılığının törəməsi onun həmin anda artdığını və ya azaldığını göstərir.
- **Xəritələr**: yolun nöqtədəki dikliyi hündürlüyün qət edilən məsafəyə görə törəməsidir.
## applications
Törəmələrin köməyi ilə maksimal mənfəət və minimal xərc tapılır, hamar döngələri olan yollar və attraksionlar layihələndirilir, əhali artımı və xəstəliklərin yayılması modelləşdirilir, robotlar və raketlər idarə olunur, maşın öyrənməsi modelləri öyrədilir (qradiyent enişi törəmə boyunca “aşağı” hərəkət edir).
## formulas
$$ f′(x₀) = lim_{Δx→0} [ f(x₀ + Δx) − f(x₀) ] / Δx || tərif
$$ y − f(x₀) = f′(x₀)·(x − x₀) || x₀ nöqtəsində toxunanın tənliyi
$$ (c)′ = 0 ,  (x)′ = 1 ,  (x²)′ = 2x ,  (x^{n})′ = n·x^{n−1} || ilk nəticələr (tərifə əsasən isbat olunur)
$$ v(t) = s′(t) ,  a(t) = v′(t) || fizika
## diagram
<figure><svg viewBox="0 0 520 300" role="img" aria-label="Kəsənlər toxunana yaxınlaşır"><line x1="40" y1="260" x2="500" y2="260" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="280" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/><path d="M70 250 Q 250 240 330 150 T 470 30" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="230" cy="214" r="5" fill="#c8b07e"/><circle cx="420" cy="62" r="4" fill="#00b5e2"/><circle cx="330" cy="150" r="4" fill="#00b5e2"/><line x1="150" y1="278" x2="470" y2="22" stroke="#00b5e2" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="160" y1="259" x2="380" y2="118" stroke="#00b5e2" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="100" y1="268" x2="400" y2="132" stroke="#c8b07e" stroke-width="3"/><g font-size="14" fill="currentColor"><text x="190" y="236">x₀</text><text x="405" y="92">kəsənlər</text><text x="300" y="190">toxunan</text></g></svg><figcaption>İkinci nöqtə x₀-a yaxınlaşdıqca kəsənlər (qırıq xətlər) toxunana (qızılı xətt) yaxınlaşır. Onun bucaq əmsalı f′(x₀)-dır.</figcaption></figure>
## mistakes
- **Δx = 0-ın çox tez yerinə yazılması.** Δy / Δx nisbəti 0/0 olar. Əvvəlcə sadələşdirin, sonra limitə keçin.
- **f′(x₀)-ın funksiyanın qiyməti olduğunu düşünmək.** Bu, qrafikin hündürlüyü deyil, bucaq əmsalıdır.
- **Hər kəsilməz funksiyanın diferensiallanan olduğunu düşünmək.** f(x) = |x| sıfırda kəsilməzdir, lakin orada sınıq nöqtəsi var, ona görə f′(0) mövcud deyil.
- **f(x₀ + Δx) açılarkən mötərizələrin unudulması**: (x + Δx)² ≠ x² + Δx².
## memorize
- f′(x₀) = lim (Δx→0) Δy / Δx.
- Həndəsi mənası: toxunanın bucaq əmsalı, k = tg α.
- Fiziki mənası: sürət koordinatın törəməsidir.
- (c)′ = 0, (x)′ = 1, (x²)′ = 2x, (xⁿ)′ = n·xⁿ⁻¹.
- Diferensiallanan ⇒ kəsilməz (əksinə deyil).
## connections
Törəmə **limitlərə** və **funksiyalar və qrafiklər** mövzusuna (10-cu sinif) əsaslanır. O, **diferensiallama qaydalarına**, **toxunanın tənliyinə**, **funksiyanın artması və azalmasına**, **ekstremumlara** və **optimallaşdırma məsələlərinə** aparır. Fizikada koordinatı, sürəti və təcili bir-birinə bağlayır (**kinematika**), onun tərs əməli isə **inteqraldır**.
## advanced
Limit vasitəsilə tərif XIX əsrdə Koşi və Veyerştrassın işləri sayəsində yaranmışdır: onlar limitin ε–δ dilində tərifi ilə analizi ciddi əsaslara söykədilər; Nyuton və Leybnis isə “sonsuz kiçik” kəmiyyətlərdən daha intuitiv istifadə edirdilər. Funksiyanın sınıq nöqtəsində (|x| sıfırda), şaquli toxunanda (∛x sıfırda) və ya qırılma nöqtəsində törəməsi olmaya bilər. Hətta heç bir nöqtədə diferensiallanmayan kəsilməz funksiyalar da var — belə funksiyanı 1872-ci ildə Veyerştrass qurmuşdur. Yuxarı kurslarda törəmə çoxdəyişənli funksiyalara ümumiləşdirilir (xüsusi törəmələr və qradiyent) — bu, müasir fizikanın, iqtisadiyyatın və maşın öyrənməsinin dilidir.
## summary
Törəmə ani dəyişməni ölçür. O, Δx → 0 olduqda orta dəyişmə sürətinin Δy / Δx limiti kimi təyin olunur, toxunanın bucaq əmsalına bərabərdir, fizikada isə koordinata görə sürəti verir. Tərifə əsasən hesablama dörd addımdan ibarətdir: yerinə yaz, çıx, böl, limitə keç.
## revision
- Orta sürət: Δy / Δx (kəsən). Ani sürət: Δx → 0 olduqda limit (toxunan).
- Dörd addım: f(x₀ + Δx) → Δy → Δy/Δx → limit.
- f′ > 0 — artır, f′ < 0 — azalır, f′ = 0 — üfüqi toxunan.
- |x| funksiyasının sıfırda törəməsi yoxdur.
## practice
Tərifə əsasən f(x) = 3x + 5 funksiyasının törəməsini tapın. :: Δy = 3(x + Δx) + 5 − (3x + 5) = 3Δx; Δy/Δx = 3 → **f′(x) = 3**.
f(x) = x² üçün f′(2)-ni tapın. :: f′(x) = 2x, deməli **f′(2) = 4**.
Cisim s(t) = t² (metr) qanunu ilə hərəkət edir. t = 3 s anında onun sürəti nə qədərdir? :: v = s′(t) = 2t, deməli v(3) = **6 m/s**.
y = x² funksiyasının x₀ = 1 nöqtəsində toxunanının tənliyini yazın. :: f(1) = 1, f′(1) = 2: y − 1 = 2(x − 1), yəni **y = 2x − 1**.
## mcq
f′(x₀) törəməsinin həndəsi mənası nədir? | Funksiyanın x₀-dakı qiyməti | *x₀ nöqtəsində toxunanın bucaq əmsalı | Qrafikin altındakı sahə | Qrafikin x oxu ilə kəsişmə nöqtəsi || Törəmə kəsənlərin bucaq əmsallarının limitidir, yəni toxunanın bucaq əmsalıdır.
f(x) = x² üçün x nöqtəsində Δy / Δx nəyə bərabərdir? | 2x | x² | *2x + Δx | Δx || (x + Δx)² − x² = 2xΔx + Δx², Δx-ə böləndə 2x + Δx alınır.
Hansı funksiya x = 0 nöqtəsində diferensiallanmır? | x² | 3x | *|x| | x³ || |x| funksiyasının sıfırda sınığı var: soldan (−1) və sağdan (+1) bucaq əmsalları fərqlidir.
s(t) cismin koordinatıdırsa, s′(t) onun: | təcili | *sürəti | kütləsi | qət etdiyi yol || Koordinatın zamana görə törəməsi ani sürətdir.
## written
Tərifə əsasən (x³)′ = 3x² olduğunu isbat edin. :: Δy = (x + Δx)³ − x³ = 3x²Δx + 3x(Δx)² + (Δx)³. Δx-ə bölək: 3x² + 3xΔx + (Δx)². Δx → 0 olduqda son iki toplanan 0-a yaxınlaşır, ona görə limit **3x²**-dir.
Törəmə anlayışından istifadə edərək orta sürətlə ani sürət arasındakı fərqi izah edin. :: Orta sürət zaman aralığında Δs/Δt-dir — koordinat qrafikində kəsənin bucaq əmsalı. Ani sürət Δt → 0 olduqda Δs/Δt-nin limitidir — toxunanın bucaq əmsalı, s′(t). Spidometr ani sürəti göstərir.
## assessment
Törəmə hansı ifadənin limiti kimi təyin olunur? | Δx → 0 olduqda f(x₀ + Δx) | *Δx → 0 olduqda Δy / Δx | Δy → 0 olduqda Δx / Δy | f(x₀)·Δx || Tərifə görə f′(x₀) = lim Δy/Δx, Δx → 0.
f(x) = 5 üçün f′(x) nəyə bərabərdir? | 5 | *0 | 1 | 5x || Sabit dəyişmir, ona görə onun dəyişmə sürəti 0-dır.
f′(x₀) > 0 olarsa, x₀ yaxınlığında funksiya: | azalır | sabitdir | *artır | təyin olunmayıb || Toxunanın müsbət bucaq əmsalı funksiyanın artdığını göstərir.
y = x² funksiyasına x = −3 nöqtəsində çəkilmiş toxunanın bucaq əmsalı: | 9 | 6 | *−6 | −9 || f′(x) = 2x, deməli f′(−3) = −6.
Topun hündürlüyü h(t) = 20t − 5t²-dir. Onun şaquli sürəti nə vaxt sıfır olur? | t = 0 s | t = 1 s | *t = 2 s | t = 4 s || h′(t) = 20 − 10t = 0 tənliyindən t = 2 s alınır.
Hansı fikir doğrudur? | Hər kəsilməz funksiya diferensiallanandır | *Hər diferensiallanan funksiya kəsilməzdir | Törəmə həmişə müsbətdir | f′(x) f-in x-dəki qiymətidir || Diferensiallanma kəsilməzliyə gətirir, lakin əksinə deyil (nümunə: |x|).
## sources
- OpenStax, *Calculus Volume 1*, Rice University, 2016 — 3.1 “Defining the Derivative” bölməsi (onlayn pulsuz).
- J. Stewart, *Calculus: Early Transcendentals*, Cengage — törəmələrə dair fəsil.
- M. Spivak, *Calculus*, Publish or Perish — limit və törəmələrin ciddi şərhi.
