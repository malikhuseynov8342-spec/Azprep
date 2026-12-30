@title Radio və rabitə
@level 11-ci sinif · Fizika · Elektromaqnit rəqsləri və dalğaları
## intro
Dostuna zəng edəndə, onlayn musiqi dinləyəndə və ya telefonda xəritəyə baxanda səsin və məlumatların elektromaqnit dalğaları ilə — mobil rabitə qüllələri, peyklər və optik lifli kabellər vasitəsilə — ötürülür və saniyənin bir hissəsində çatır. Bütün bunlar ilk məftilsiz rabitə olan radiodan böyüyüb. 1895-ci ildə Sankt-Peterburqda Aleksandr Popov və İtaliyada Qulyelmo Markoni bir-birindən asılı olmayaraq radiosiqnalları ötürən və qəbul edən qurğular düzəltdilər, 1901-ci ildə isə Markoni siqnalı Atlantik okeanından keçirdi. Azərbaycan 2013-cü ildə özünün **Azerspace-1** rabitə peykini orbitə çıxardı. Bu dərsdə radionun necə işlədiyini öyrənəcəksən: modulyasiyanı, ötürücünü və qəbuledicini, rezonansla kökləməni, radiodalğaların Yer ətrafında necə yayıldığını, radarın, televiziyanın, peyklərin və mobil şəbəkələrin eyni fizikadan necə istifadə etdiyini.
## objectives
- Radionun nə üçün yüksək tezlikli daşıyıcı dalğadan və modulyasiyadan istifadə etdiyini izah etmək.
- Amplitud və tezlik modulyasiyasını təsvir etmək.
- Ötürücünün və qəbuledicinin əsas hissələrini təsvir etmək.
- Rezonansla kökləməni izah etmək və konturun tezliyini hesablamaq.
- Radiodalğaların necə yayıldığını, radarın və peyklərin necə işlədiyini izah etmək.
## explanation
**1. Daşıyıcı dalğa nə üçün lazımdır.** Səsin tezliyi cəmi 20–20 000 Hs-dir, belə aşağı tezlikli elektromaqnit dalğaları isə çox zəif şüalanır və onlar üçün uzunluğu çox kilometr olan antenalar lazım gələrdi. Buna görə radio antenanın səmərəli şüalandırdığı yüksək tezlikli (təxminən 100 kHs-dən çox QHs-ə qədər) **daşıyıcı dalğadan** istifadə edir və səsi və ya məlumatları onun üzərinə “yükləyir”. Daşıyıcının hansısa parametrinin siqnalla ahəngdar dəyişdirilməsinə **modulyasiya** deyilir. Müxtəlif stansiyalar müxtəlif daşıyıcı tezliklərdən istifadə edir, buna görə bir-birinə mane olmur.

**2. Modulyasiya növləri.** **Amplitud modulyasiyasında (AM)** daşıyıcının amplitudu səs siqnalı ilə birlikdə dəyişir, tezliyi isə sabit qalır; AM uzun, orta və qısa dalğalarda istifadə olunur. **Tezlik modulyasiyasında (TM, FM)** daşıyıcının tezliyi bir qədər dəyişir, amplitudu isə sabit qalır; təxminən 88–108 MHs-də istifadə olunan TM elektrik maneələrinə daha az həssasdır və daha keyfiyyətli səs verir. Müasir rəqəmsal radio, televiziya, Wi-Fi və mobil şəbəkələr amplitudu, tezliyi və fazanı birlikdə dəyişməklə **rəqəmsal** siqnalları (0 və 1 ardıcıllıqlarını) kodlaşdırır.

**3. Ötürücü.** Radioötürücüdə **yüksək tezlikli rəqslər generatoru** (tranzistorlarla saxlanılan rəqs konturu), səsi elektrik siqnalına çevirən **mikrofon**, siqnalı daşıyıcı ilə birləşdirən **modulyator**, **gücləndirici** və modulyasiya olunmuş dalğaları şüalandıran **antena** var. Ötürücünün gücü millivattlardan (telefon) yüzlərlə kilovata (yayım stansiyası) qədər ola bilər, hündür dirəklər isə dalğaları daha uzağa göndərməyə imkan verir.

**4. Qəbuledici və kökləmə.** Qəbuledici antenaya bir çox stansiyanın dalğaları çatır və onda zəif cərəyanlar yaradır. Sarğac L və dəyişən tutumlu kondensator C-dən ibarət **rəqs konturu** bir stansiyanı **rezonansla** seçir: onun məxsusi tezliyi **ν = 1/(2π√(LC))** stansiyanın tezliyinə bərabər qurulur, buna görə yalnız həmin stansiyanın rəqsləri güclü olur. Sonra **detektor** (demodulyator) modulyasiya olunmuş daşıyıcıdan səs siqnalını ayırır, **gücləndirici** onu gücləndirir, **dinamik** isə yenidən səsə çevirir. Nümunə: L = 0,25 mHn və C = 100 pF olduqda ν = 1/(2π√(2,5·10⁻¹⁴)) ≈ **1 MHs** — orta dalğa stansiyası.

**5. Radiodalğaların yayılması.** **Uzun və orta dalğalar** Yerin səthini **yer dalğaları** kimi əhatə edir və yüzlərlə kilometrə yayılır. **Qısa dalğalar** **ionosferdən** — 60–400 km hündürlükdəki yüklü hissəciklər təbəqələrindən qayıdır və təkrar qayıtma hesabına bütün yer kürəsini dolana bilir. **Ultraqısa dalğalar (UQD)** və desimetrlik dalğalar (TM radio, televiziya, mobil telefonlar, Wi-Fi) ionosferdən keçir və yalnız **düz görünmə** hüdudlarında yayılır, buna görə onlara hündür qüllələr, sıx hücrə şəbəkəsi və ya **peyklər** lazımdır. Ekvatordan təxminən 36 000 km yüksəklikdə **geostasionar orbitdə** olan peyk Yerlə birlikdə fırlanır və səmada hərəkətsiz görünür, buna görə boşqab antenaları ona daimi yönəltmək olar.

**6. Radar, televiziya və mobil şəbəkələr.** **Radar** (radiolokator) qısa impulslar göndərir və onların əks-sədasını qəbul edir; obyektə qədər məsafə **s = c·t/2**-dir, burada t göndərmə ilə qəbul arasındakı vaxtdır. Nümunə: t = 0,2 ms olduqda s = 3·10⁸·2·10⁻⁴/2 = **30 km**. Radarlar təyyarələri və gəmiləri idarə edir, tufanları izləyir və avtomobillərin sürətini ölçür. **Televiziya** təsvir və səs ötürür; **mobil şəbəkələr** ərazini hər birinin öz baza stansiyası olan hücrələrə bölür və hərəkət etdikcə zəngini hücrədən hücrəyə ötürür. Peyk naviqasiyası (GPS, QLONASS, Galileo) bir neçə peykdən gələn siqnalların yolda keçirdiyi vaxta görə yerini müəyyən edir.
## concepts
- Yüksək tezlikli daşıyıcı dalğa; modulyasiya siqnalı onun üzərinə yükləyir.
- AM: amplitud dəyişir; TM: tezlik dəyişir; rəqəmsal: 0 və 1.
- Ötürücü: generator, mikrofon, modulyator, gücləndirici, antena.
- Qəbuledici: antena, rəqs konturu, detektor, gücləndirici, dinamik.
- Rezonansla kökləmə: ν = 1/(2π√(LC)).
- Yer dalğaları, ionosfer, düz görünmə; radar s = ct/2; geostasionar peyklər.
## terms
Daşıyıcı dalğa (carrier wave) :: siqnalı ötürmək üçün parametrləri dəyişdirilən yüksək tezlikli dalğa.
Modulyasiya (modulation) :: daşıyıcı dalğanın amplitudunun, tezliyinin və ya fazasının siqnalla ahəngdar dəyişdirilməsi.
Detektəetmə (detection) :: modulyasiya olunmuş daşıyıcı dalğadan aşağı tezlikli siqnalın ayrılması.
Rezonans (resonance) :: mənbənin tezliyi məxsusi tezliklə üst-üstə düşəndə rəqslərin kəskin artması.
İonosfer (ionosphere) :: qısa radiodalğaları qaytaran, yüklü hissəciklər olan atmosferin yuxarı təbəqələri.
Radiolokator (radar) :: radioimpulslar göndərərək və onların əks-sədasını qəbul edərək obyektləri aşkar edən qurğu.
## definitions
Radiorabitə :: məlumatın elektromaqnit dalğaları ilə ötürülməsi; bu zaman ötürücü yüksək tezlikli daşıyıcı dalğanı siqnalla modulyasiya edib antena vasitəsilə şüalandırır, qəbuledici isə stansiyanı ν = 1/(2π√(LC)) tezliyində rezonansla seçir, siqnalı detektə edir və səsləndirir.
## steps
1. Daşıyıcı tezliyi və ya dalğa uzunluğunu müəyyən et (λ = c/ν).
2. Diapazonu və yayılma üsulunu müəyyən et.
3. Kökləmə üçün ν = 1/(2π√(LC))-dən istifadə et və L və ya C-ni tap.
4. Radar üçün s = c·t/2-dən istifadə et.
5. Siqnalın gecikməsi üçün t = s/c-dən istifadə et.
6. Vahidləri yoxla: kHs, MHs, mks, km.
## examples
- TM stansiyası 100 MHs: **λ = 3 m**.
- L = 0,25 mHn, C = 100 pF: **ν ≈ 1 MHs**.
- Radarın əks-sədası 0,2 ms-dən sonra: **s = 30 km**.
- Geostasionar peykə qədər və geri siqnal: **≈ 0,24 s**.
- Qısa dalğalar digər qitələrə **ionosferdən qayıtma** hesabına çatır.
## applications
Radiorabitədən yayımda, televiziyada, mobil telefonlarda və Wi-Fi-da, Azerspace-1 kimi peyklər vasitəsilə peyk internetində və televiziyasında, peyk naviqasiyasında, hava hərəkətinin idarə edilməsində və meteoradarlarda, polisin sürət radarlarında, qəza və hərbi radiorabitədə, kosmik zondlarda, pultlarda, RFID nişanlarında və təmassız ödəniş kartlarında istifadə olunur.
## formulas
$$ λ = c/ν || stansiyanın dalğa uzunluğu
$$ ν = 1/(2π√(LC)) || kökləmə tezliyi
$$ s = c·t/2 || radar məsafəsi
$$ t = s/c || siqnalın yolda keçirdiyi vaxt
$$ c = 3·10⁸ m/s || radiodalğaların sürəti
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Tarix: Popov və Markoni, 1895; Markoni 1901-ci ildə Atlantikanı keçdi; məftilsiz teleqraf. Modulyasiya: yüksək tezlikli daşıyıcı dalğa; AM-də amplitud dəyişir; TM-də tezlik dəyişir. Ötürücü: rəqslər generatoru; mikrofonlu modulyator; antena. Qəbuledici: antena; rezonansla kökləmə, nü bərabərdir 1 bölü 2 pi kök L C; detektor, gücləndirici, dinamik. Yayılma: yer dalğaları; ionosfer vasitəsilə fəza dalğaları; UQD üçün düz görünmə. Radar və peyklər: məsafə bərabərdir c t bölü 2; 36 000 kilometrdə geostasionar orbit; Azerspace-1, 2013." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Radio və rabitə</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Tarix</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Popov, Markoni, 1895</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Atlantika, 1901</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">məftilsiz teleqraf</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Modulyasiya</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yüksək tezlikli daşıyıcı</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">AM: amplitud</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">TM: tezlik</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Ötürücü</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">rəqs generatoru</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">modulyator, mikrofon</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">antena</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Qəbuledici</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">antena</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">kökləmə: ν = 1/(2π√(LC))</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">detektor, dinamik</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Yayılma</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yer dalğaları</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ionosfer: qayıtma</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">UQD: düz görünmə</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Radar, peyklər</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s = c·t/2</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">geostasionar 36 000 km</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">Azerspace-1, 2013</text></svg><figcaption>Radio siqnalı yüksək tezlikli daşıyıcı dalğanı modulyasiya etməklə ötürür; qəbuledici stansiyanı rezonansla seçir və siqnalı detektə edir, peyklər və radarlar isə həmin dalğalardan rabitə və yer təyini üçün istifadə edir.</figcaption></figure>
## mistakes
- Ötürücüdən səs dalğalarının özlərinin yayıldığını düşünmək.
- AM-i (amplitud) TM ilə (tezlik) qarışdırmaq.
- Radar düsturunda 2-yə bölməyi unutmaq.
- Bütün radiodalğaların ionosferdən qayıtdığını düşünmək.
- Böyük tutumun daha yüksək tezliyə köklədiyini düşünmək.
## memorize
- Daşıyıcı + modulyasiya.
- AM: amplitud; TM: tezlik.
- ν = 1/(2π√(LC)).
- Radar: s = ct/2.
- Geostasionar: 36 000 km.
## connections
Bu dərs **Elektromaqnit dalğaları**, **Dəyişən cərəyan**, **Səs** və **Kondensatorlar** mövzularına əsaslanır.
## advanced
**Tezlik zolağı və məlumat.** Modulyasiya olunmuş siqnal daşıyıcı ətrafında tezlik zolağı tutur; saniyədə məlumat nə qədər çox olarsa (keyfiyyətli musiqi, video), zolaq bir o qədər geniş olmalıdır. Buna görə axın videosu üçün 2,4 və 5 QHs kimi yüksək tezliklərdən istifadə olunur, radiotezliklər isə beynəlxalq razılaşmalarla bölüşdürülən məhdud resursdur.

**Optik lif.** Şəhərlərarası internet trafikinin böyük hissəsi havada deyil, tam daxili qayıtma sayəsində şüşə liflərdə infraqırmızı işıq şəklində keçir; bir lif saniyədə çoxlu terabit ötürə bilər.
## summary
Radio məlumatı elektromaqnit dalğaları ilə ötürür: aşağı tezlikli səs siqnalları pis şüalandığından onlar modulyasiyanın köməyi ilə yüksək tezlikli daşıyıcı dalğanın üzərinə “yüklənir”. Amplitud modulyasiyasında daşıyıcının amplitudu, tezlik modulyasiyasında isə tezliyi dəyişir, rəqəmsal sistemlər sıfırları və birləri kodlaşdırır. Ötürücü yüksək tezlikli rəqslər generatorundan, mikrofondan, modulyatordan, gücləndiricidən və antenadan ibarətdir; qəbuledici bir stansiyanı ν = 1/(2π√(LC)) olduqda rezonansla seçir, siqnalı detektə edir və dinamikə verir. Uzun və orta dalğalar yer dalğaları kimi yayılır, qısa dalğalar ionosferdən qayıdır, UQD-lər isə düz görünmə, qüllələr və ya peyklər tələb edir. Radar məsafəni s = ct/2 düsturu ilə ölçür, eyni fizika televiziyanın, mobil şəbəkələrin, peyk naviqasiyasının və Azerspace-1 kimi peyklərin əsasında durur.
## revision
- Daşıyıcı dalğa nə üçün lazımdır.
- Modulyasiya növləri.
- Ötürücü.
- Qəbuledici və kökləmə.
- Radiodalğaların yayılması.
- Radar, televiziya və mobil şəbəkələr.
## practice
105 MHs tezlikli TM stansiyasının dalğa uzunluğunu tap. :: **λ = 3·10⁸/1,05·10⁸ ≈ 2,86 m.**
Radarın əks-sədası 50 mks-dən sonra qayıtdı. Obyekt hansı məsafədədir? :: **s = 3·10⁸·5·10⁻⁵/2 = 7 500 m = 7,5 km.**
Qəbuledicini daha yüksək tezliyə köklətmək üçün tutumu necə dəyişmək lazımdır? :: **Azaltmaq lazımdır, çünki ν = 1/(2π√(LC)).**
Hansı dalğalar ionosferdən qayıdaraq digər qitələrə çatır? :: **Qısa dalğalar.**
## mcq
TM-də daşıyıcı dalğanın nəyi dəyişir? | amplitudu | *tezliyi | sürəti | polyarlaşması || Modulyasiya.
Qəbuledici stansiyanı nəyin köməyi ilə seçir? | gücləndirmənin | *rezonansın | detektəetmənin | qayıtmanın || Kökləmə.
Radarla məsafə hansı düsturla tapılır? | s = c·t | *s = c·t/2 | s = 2c·t | s = c/t || Radar.
Geostasionar peyk təxminən hansı hündürlükdədir? | 400 km | *36 000 km | 3 600 km | 384 000 km || Peyklər.
## written
TM radioya və mobil telefonlara niyə çoxlu qüllə və ya peyk lazım olduğunu, qısa dalğalı radionun isə digər qitələrdə eşidildiyini izah et. :: **TM və mobil siqnallar ionosferdən qayıtmadan keçən və yalnız düz görünmə hüdudlarında düzxətli yayılan UQD və desimetrlik dalğalardan istifadə edir, buna görə Yerin əyriliyi onların uzaqlığını məhdudlaşdırır və çoxlu qüllə və ya peyk lazımdır. Qısa dalğalar ionosferdən və yerdən dəfələrlə qayıdır, buna görə Yeri dolana bilir.**
Rəqs konturunun L = 2 mkHn-dir. 100 MHs stansiyanı qəbul etmək üçün hansı tutum lazımdır? :: **C = 1/(4π²ν²L) = 1/(4·9,87·10¹⁶·2·10⁻⁶) ≈ 1,27·10⁻¹² F ≈ 1,3 pF.**
## assessment
Radionu 1895-ci ildə bir-birindən asılı olmayaraq Popov və … ixtira edib. | Edison | *Markoni | Hers | Tesla || Tarix.
Modulyasiya… | siqnalın gücləndirilməsidir | *daşıyıcı dalğanın siqnalla ahəngdar dəyişdirilməsidir | dalğaların qayıtmasıdır | qəbuledicinin köklənməsidir || Modulyasiya.
Qəbuledicinin daşıyıcıdan səsi ayıran hissəsi… | antena | *detektor | modulyator | generator || Qəbuledici.
Qısa dalğalar uzağa yayılır, çünki … qayıdır. | dağlardan | *ionosferdən | okeanlardan | yalnız buludlardan || Yayılma.
Əks-səda 0,2 ms-dən sonra qayıtdı. Obyekt hansı məsafədədir? | 60 km | *30 km | 3 km | 300 km || Radar.
Azərbaycanın ilk rabitə peyki Azerspace-1 hansı ildə orbitə çıxarılıb? | 2008 | *2013 | 2018 | 2020 || Peyklər.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Fizika dərsliyi, 11-ci sinif.
- OpenStax — College Physics 2e, Section 24.4: The electromagnetic spectrum (radio and TV waves) (openstax.org).
- Azercosmos — Azerspace-1 peyki (azercosmos.az).
