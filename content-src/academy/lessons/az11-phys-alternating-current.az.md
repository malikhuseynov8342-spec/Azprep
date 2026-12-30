@title Dəyişən cərəyan
@level 11-ci sinif · Fizika · Elektromaqnit rəqsləri və dalğaları
## intro
Evinin rozetkalarındakı cərəyan batareyanın cərəyanı kimi sabit deyil. O, gah bir, gah da digər tərəfə axır, saniyədə 100 dəfə istiqamətini dəyişir. Bu, elektrik stansiyalarının generatorlarının hasil etdiyi və vahid enerji sisteminin **50 Hs** tezliklə və **220 V** təsiredici gərginliklə çatdırdığı **dəyişən cərəyandır**. XIX əsrin sonunda sabit cərəyanın tərəfdarı Tomas Edison ilə dəyişən cərəyanı irəli sürən Nikola Tesla və Corc Vestinqauz arasında məşhur “cərəyanlar müharibəsi” olub; dəyişən cərəyan əsasən gərginliyini transformatorlarla asanlıqla dəyişmək mümkün olduğu üçün qalib gəlib. Bu dərsdə dəyişən cərəyanın necə alındığını, riyazi olaraq necə təsvir olunduğunu, təsiredici qiymətlərin nə olduğunu, sarğacların və kondensatorların dəyişən cərəyan dövrələrində necə davrandığını və gücün necə hesablandığını öyrənəcəksən.
## objectives
- Generatorun sinusoidal EHQ-ni necə yaratdığını izah etmək.
- Dəyişən cərəyanı amplitud, period, tezlik və dairəvi tezliklə təsvir etmək.
- Cərəyan şiddətinin və gərginliyin təsiredici qiymətlərini hesablamaq.
- İnduktiv və tutum müqavimətlərini hesablamaq.
- Dəyişən cərəyan dövrəsində gücü hesablamaq.
## explanation
**1. Dəyişən cərəyanın alınması.** Generatorda N sarğılı S sahəli çərçivə bircins B sahəsində sabit ω bucaq sürəti ilə fırlanır. Ondan keçən sel **Φ = B·S·cos ωt** kimi dəyişir və Faradey qanununa görə **e = εmaks·sin ωt** EHQ-si yaranır, burada **amplitud** **εmaks = N·B·S·ω**-dır. Nümunə: N = 100, B = 0,2 Tl, S = 0,05 m², ω = 100π rad/s ≈ 314 rad/s olduqda εmaks = 100·0,2·0,05·314 ≈ **314 V**. Zamandan asılı olaraq sinus və ya kosinus qanunu ilə dəyişən cərəyana **dəyişən cərəyan** deyilir. Elektrik stansiyalarında adətən hərəkətsiz sarğacların (stator) içində maqnit (rotor) fırlanır.

**2. Dəyişən cərəyanın təsviri.** Dəyişən kəmiyyət **amplitudu** (maksimal qiyməti), **T periodu** — bir tam rəqsin vaxtı — və hers ilə ölçülən **ν = 1/T tezliyi** ilə təsvir olunur. **Dairəvi (siklik) tezlik** **ω = 2πν = 2π/T**-dir. Azərbaycan şəbəkəsində, eləcə də Avropanın və Asiyanın böyük hissəsində ν = 50 Hs-dir, buna görə T = 0,02 s və ω = 100π ≈ 314 rad/s; ABŞ-da və bəzi digər ölkələrdə 60 Hs istifadə olunur. Bir period ərzində cərəyan iki dəfə istiqamətini dəyişir, buna görə 50 Hs-də o, saniyədə 100 dəfə istiqamət dəyişir.

**3. Təsiredici qiymətlər.** Dəyişən cərəyan daim dəyişdiyindən onu **təsiredici qiymətlərlə** təsvir edirlər: dəyişən cərəyanın təsiredici qiyməti eyni rezistorda eyni vaxtda **eyni miqdarda istilik** ayıran sabit cərəyanın şiddətinə bərabərdir. Sinusoidal cərəyan üçün **I = Imaks/√2** və **U = Umaks/√2**. Rozetkadakı “220 V” təsiredici qiymətdir, buna görə amplitud Umaks = 220·√2 ≈ **311 V**-dur. Dəyişən cərəyan ampermetrləri və voltmetrləri təsiredici qiymətləri göstərir, P = UI və Q = I²Rt düsturları isə onlarla sabit cərəyanda olduğu kimi işləyir.

**4. Dəyişən cərəyan dövrəsində sarğaclar və kondensatorlar.** **Rezistorun** R müqaviməti sabit və dəyişən cərəyan üçün eynidir, ondakı cərəyan və gərginlik isə **fazaca üst-üstə düşür**. **Sarğac** öz-özünə induksiya səbəbindən dəyişən cərəyana sabit cərəyandan daha çox müqavimət göstərir; onun **induktiv müqaviməti** **XL = ωL** tezliklə artır. **Kondensator** sabit cərəyanı buraxmır, lakin dəyişən cərəyan onun dolub-boşalması zamanı dövrə boyunca axır; onun **tutum müqaviməti** **XC = 1/(ωC)** tezliklə azalır. 50 Hs-də nümunə: L = 0,1 Hn XL ≈ **31,4 Om**, C = 100 mkF isə XC ≈ **31,8 Om** verir. Sarğacda cərəyan gərginlikdən dörddə bir period geri qalır, kondensatorda isə dörddə bir period qabaqlayır.

**5. Dəyişən cərəyan dövrəsində güc.** Rezistor üçün orta güc təsiredici qiymətlərlə **P = U·I = I²R**-dir. Dövrədə sarğaclar və ya kondensatorlar varsa, cərəyan və gərginlik φ bucağı qədər sürüşür və orta güc **P = U·I·cos φ** olur; cos φ **güc əmsalı** adlanır. Mühərriklər və transformatorlar cos φ-ni azaldır, buna görə enerji şirkətləri onu artırmaq üçün kondensator batareyaları quraşdırır. Nümunə: R = 44 Om olan qızdırıcı 220 V-da I = 5 A cərəyan və P = **1 100 Vt** güc sərf edir.

**6. Dəyişən cərəyandan niyə istifadə olunur.** Dəyişən cərəyanın əsas üstünlüyü ondan ibarətdir ki, onun gərginliyini **transformatorlarla** demək olar ki, itkisiz **artırmaq və azaltmaq** olur, bu da uzaq məsafələrə ötürməni sərfəli edir: enerji yüzlərlə kilovoltda ötürülür və evlərin yaxınlığında 220 V-a qədər azaldılır. Dəyişən cərəyan generatorları və asinxron mühərriklər sadə və etibarlıdır. Sabit cərəyandan hələ də elektronikada, akkumulyatorlarda, elektromobillərdə və bəzi çox uzun sualtı və ya yüksək gərginlikli sabit cərəyan xətlərində istifadə olunur, enerji doldurucuları isə düzləndiricilərin köməyi ilə dəyişən cərəyanı sabit cərəyana çevirir.
## concepts
- Generator: Φ = B·S·cos ωt, e = εmaks·sin ωt, εmaks = NBSω.
- Period T, tezlik ν = 1/T, ω = 2πν.
- Azərbaycan şəbəkəsi: 50 Hs, 220 V təsiredici, amplitud 311 V.
- Təsiredici qiymətlər: I = Imaks/√2, U = Umaks/√2.
- XL = ωL, XC = 1/(ωC).
- P = UI·cos φ; dəyişən cərəyanı transformasiya etmək asandır.
## terms
Dəyişən cərəyan (alternating current) :: qiymətini və istiqamətini adətən sinus qanunu ilə dövri olaraq dəyişən cərəyan.
Amplitud (amplitude) :: dəyişən kəmiyyətin maksimal qiyməti.
Tezlik (frequency) :: saniyədəki rəqslərin sayı, ν = 1/T, herslərlə ölçülür.
Təsiredici qiymət (effective value) :: eyni miqdarda istilik ayıran sabit cərəyanın qiyməti, I = Imaks/√2.
Reaktiv müqavimət (reactance) :: sarğacın (ωL) və ya kondensatorun (1/(ωC)) dəyişən cərəyana müqaviməti.
Güc əmsalı (power factor) :: cos φ, U·I-nin faydalı gücə çevrilən hissəsi.
## definitions
Dəyişən cərəyan :: şiddəti və istiqaməti adətən i = Imaks·sin ωt qanunu ilə dövri olaraq dəyişən elektrik cərəyanı; onu generatorlar elektromaqnit induksiyası hesabına hasil edir və o, amplitud, T periodu, ν = 1/T tezliyi və I = Imaks/√2, U = Umaks/√2 təsiredici qiymətləri ilə təsvir olunur.
## steps
1. Tənliyə görə amplitudu və ω-nı müəyyən et, məsələn u = 311·sin 314t.
2. ν = ω/(2π) və T = 1/ν-ni tap.
3. Amplitudu √2-yə bölərək təsiredici qiymətləri tap.
4. Sarğac və ya kondensator varsa, XL = ωL və ya XC = 1/(ωC)-ni hesabla.
5. I = U/X (və ya U/R) cərəyanını tap.
6. P = U·I·cos φ gücünü tap.
## examples
- N = 100, B = 0,2 Tl, S = 0,05 m², ω = 314: **εmaks ≈ 314 V**.
- ν = 50 Hs: **T = 0,02 s, ω ≈ 314 rad/s**.
- 220 V təsiredici: **amplitud ≈ 311 V**.
- 50 Hs-də L = 0,1 Hn: **XL ≈ 31,4 Om**.
- 220 V-da 44 Om qızdırıcı: **I = 5 A, P = 1 100 Vt**.
## applications
Dəyişən cərəyan vahid enerji sistemi vasitəsilə evləri, məktəbləri və sənayeni qidalandırır, nasosların, liftlərin və zavodların asinxron mühərriklərini hərəkətə gətirir, uzaq məsafələrə ötürmək üçün transformasiya olunur, enerji doldurucularında və elektronikada sabit cərəyana çevrilir, onun tezliyindən isə saatlarda, filtrlərdə və radiosxemlərdə istifadə olunur.
## formulas
$$ e = εmaks·sin ωt || ani EHQ
$$ εmaks = N·B·S·ω || generator EHQ-sinin amplitudu
$$ ω = 2πν = 2π/T || dairəvi tezlik
$$ I = Imaks/√2, U = Umaks/√2 || təsiredici qiymətlər
$$ XL = ωL, XC = 1/(ωC) || reaktiv müqavimətlər
$$ P = U·I·cos φ || dəyişən cərəyanın gücü
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Generator: çərçivə sahədə fırlanır; sel bərabərdir B S kosinus omeqa t; EHQ sinusoidal dəyişir. EHQ: e bərabərdir maksimal EHQ vurulsun sinus omeqa t; maksimal EHQ bərabərdir N B S omeqa; omeqa bərabərdir 2 pi nü. Azərbaycanda şəbəkə: 50 hers; period 0,02 saniyə; 220 volt. Təsiredici qiymətlər: I bərabərdir maksimal I bölü kök 2; U bərabərdir maksimal U bölü kök 2; 220 volt təxminən 311 volt amplitud deməkdir. Müqavimətlər: induktiv X L bərabərdir omeqa L; tutum X C bərabərdir 1 bölü omeqa C; omlarla ölçülür. Güc: rezistor üçün P bərabərdir U I; ümumi halda P bərabərdir U I kosinus fi; yüksək gərginlikdə ötürmə." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Dəyişən cərəyan</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Generator</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">çərçivə B-də fırlanır</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Φ = B·S·cos ωt</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sinusoidal EHQ</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">EHQ</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">e = εmaks·sin ωt</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">εmaks = N·B·S·ω</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">ω = 2πν</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Azərbaycanda şəbəkə</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">50 Hs</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">T = 0,02 s</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">220 V</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Təsiredici qiymətlər</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">I = Imaks/√2</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">U = Umaks/√2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">220 V → amplitud 311 V</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Müqavimətlər</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">XL = ωL</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">XC = 1/(ωC)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">omlarla</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Güc</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P = U·I (rezistor)</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P = U·I·cos φ</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">yüksək gərginlik xətləri</text></svg><figcaption>Maqnit sahəsində fırlanan çərçivə e = εmaks·sin ωt sinusoidal EHQ-si yaradır; Azərbaycanda şəbəkə 220 V təsiredici gərginliklə 50 Hs verir, onun amplitudu təxminən 311 V-dur.</figcaption></figure>
## mistakes
- 220 V-un şəbəkənin maksimal gərginliyi olduğunu düşünmək.
- ν tezliyini ω dairəvi tezliyi ilə qarışdırmaq.
- Kondensatorun dəyişən cərəyanı da sabit cərəyan kimi buraxmadığını düşünmək.
- XL-in tezliklə artdığını, XC-nin isə azaldığını unutmaq.
- P = UI-də təsiredici qiymətlər əvəzinə amplitudları yazmaq.
## memorize
- e = εmaks·sin ωt.
- ω = 2πν.
- Təsiredici = amplitud/√2.
- XL = ωL; XC = 1/(ωC).
- 50 Hs, 220 V.
## connections
Bu dərs **Elektromaqnit induksiyası**, **Öz-özünə induksiya**, **Kondensatorlar**, **Cərəyanın işi və gücü** və **Vahid çevrə və triqonometrik funksiyalar** mövzularına əsaslanır.
## advanced
**İmpedans və rezonans.** Ardıcıl qoşulmuş rezistor, sarğac və kondensator üçün tam müqavimət (impedans) Z = √(R² + (XL − XC)²)-dır və I = U/Z. XL = XC, yəni ω = 1/√(LC) olduqda impedans minimal, cərəyan isə maksimal olur — bu, radioqəbuledicini stansiyaya köklətmək üçün istifadə olunan rezonansdır.

**Düzləndirmə.** Diodlar cərəyanı yalnız bir istiqamətdə buraxır; dörd dioddan ibarət körpü dəyişən cərəyanı döyünən sabit cərəyana çevirir, kondensator isə onu hamarlayır. Belə düzləndirici hər telefon enerji doldurucusunda var.
## summary
Dəyişən cərəyanı çərçivəsi maqnit sahəsində fırlanan generatorlar hasil edir: sel Φ = BS·cos ωt, EHQ isə εmaks = NBSω amplitudu ilə e = εmaks·sin ωt kimi dəyişir. Dəyişən cərəyan amplitud, period, ν = 1/T tezliyi və ω = 2πν dairəvi tezliyi ilə təsvir olunur; Azərbaycan şəbəkəsində 50 Hs istifadə olunur. I = Imaks/√2 və U = Umaks/√2 təsiredici qiymətləri onlara bərabər sabit cərəyanlarla eyni istilik verir, buna görə rozetkadakı 220 V-un amplitudu təxminən 311 V-dur. Sarğacın induktiv müqaviməti XL = ωL, kondensatorun tutum müqaviməti XC = 1/(ωC)-dir, güc isə P = U·I·cos φ-dir. Dəyişən cərəyandan transformatorların onun gərginliyini asanlıqla dəyişməsi və uzaq məsafələrə ötürməni səmərəli etməsi səbəbindən istifadə olunur.
## revision
- Dəyişən cərəyanın alınması.
- Dəyişən cərəyanın təsviri.
- Təsiredici qiymətlər.
- Dəyişən cərəyan dövrəsində sarğaclar və kondensatorlar.
- Dəyişən cərəyan dövrəsində güc.
- Dəyişən cərəyandan niyə istifadə olunur.
## practice
Gərginlik u = 311·sin 314t (V)-dur. Amplitudu, təsiredici qiyməti və tezliyi tap. :: **Umaks = 311 V, U ≈ 220 V, ν = 314/(2·3,14) = 50 Hs.**
Tezliyi 60 Hs olan dəyişən cərəyanın periodunu tap. :: **T = 1/60 ≈ 0,017 s.**
50 Hs-də 0,2 Hn sarğacın induktiv müqavimətini tap. :: **XL = 2·3,14·50·0,2 ≈ 62,8 Om.**
50 Om rezistordan təsiredici qiyməti 2 A olan cərəyan axır. Gücü tap. :: **P = I²R = 4·50 = 200 Vt.**
## mcq
Azərbaycanda elektrik şəbəkəsinin tezliyi… | 60 Hs | *50 Hs | 100 Hs | 220 Hs || Şəbəkə.
Sinusoidal gərginliyin təsiredici qiyməti bərabərdir… | Umaks·√2 | *Umaks/√2 | Umaks/2 | 2·Umaks || Təsiredici qiymətlər.
Kondensatorun müqaviməti… | tezliklə artır | *tezliklə azalır | tezlikdən asılı deyil | ωL-ə bərabərdir || Müqavimət.
220 V şəbəkə gərginliyinin amplitudu təxminən… | 220 V | *311 V | 155 V | 440 V || Amplitud.
## written
Elektrik enerjisini uzaq məsafələrə ötürmək üçün niyə sabit deyil, dəyişən cərəyandan istifadə olunduğunu izah et. :: **Məftillərdə güc itkiləri P = I²R-dir, buna görə cərəyan kiçik olduqda onlar azdır. Eyni gücdə gərginlik yüksək olduqda cərəyan kiçik olur. Transformatorlar dəyişən cərəyanın gərginliyini elektrik stansiyasında yüzlərlə kilovolta qədər artırıb istehlakçıların yanında demək olar ki, itkisiz 220 V-a qədər azalda bilir; sadə sabit cərəyanla bu mümkün deyil, buna görə dəyişən cərəyanın ötürülməsi daha səmərəlidir.**
200 sarğılı, 0,02 m² sahəli generator çərçivəsi 0,1 Tl sahədə saniyədə 50 dövrlə fırlanır. EHQ-nin amplitudunu və təsiredici qiymətini tap. :: **ω = 2π·50 ≈ 314 rad/s; εmaks = 200·0,1·0,02·314 ≈ 125,6 V; ε = 125,6/√2 ≈ 89 V.**
## assessment
Generator nəyin əsasında işləyir? | fotoeffektin | *elektromaqnit induksiyasının | yalnız Amper qüvvəsinin | istilikdən genişlənmənin || Əsaslar.
ν = 50 Hs olarsa, period… | 0,2 s | *0,02 s | 50 s | 0,5 s || Period.
ν = 50 Hs olduqda ω təxminən… | 50 rad/s | *314 rad/s | 100 rad/s | 157 rad/s || Dairəvi tezlik.
XL induktiv müqaviməti bərabərdir… | 1/(ωL) | *ωL | ωC | L/ω || Müqavimət.
Güc əmsalı… | sin φ | *cos φ | tg φ | φ || Güc.
Dəyişən cərəyan “cərəyanlar müharibəsində” əsasən nəyə görə qalib gəldi? | daha təhlükəsiz olduğuna | *gərginliyinin asanlıqla transformasiya olunduğuna | saxlanmasının daha ucuz olduğuna | batareyaların onu verdiyinə || Tarix.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Fizika dərsliyi, 11-ci sinif.
- OpenStax — College Physics 2e, Sections 20.5 and 23.11–23.12: Alternating current; reactance; RLC circuits (openstax.org).
- HyperPhysics — AC circuits (hyperphysics.phy-astr.gsu.edu).
