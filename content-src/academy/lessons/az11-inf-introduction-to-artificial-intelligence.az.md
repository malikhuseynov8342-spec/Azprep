@title Süni intellektə giriş
@level 11-ci sinif · İnformatika · İnformatika və süni intellekt
## intro
Telefonun üzünü tanıyanda kilidi açılır, xəritə tətbiqi Bakının tıxaclarından ən sürətli yolu tapır, tərcüməçi Azərbaycan dilindən yapon dilinə tərcümə edir, çat-bot isə fizika məsələsini izah edə və ya şeir yaza bilir. Bunların hamısı **süni intellektin (Sİ)** — adətən insan zəkası tələb edən tapşırıqları yerinə yetirən kompüter sistemlərinin nümunələridir. Cəmi bir neçə ildə Sİ tədqiqat laboratoriyalarından gündəlik həyata, məktəblərə və iş yerlərinə keçdi, ölkələr, o cümlədən Azərbaycan onun inkişafı üçün milli strategiyalar qəbul etdi. Sİ-dən ağılla istifadə etmək üçün onun nəyi bacardığını və nəyi bacarmadığını anlamaq lazımdır. Bu dərsdə Sİ-nin nə olduğunu, onun qısa tarixini, maşın öyrənməsinin necə işlədiyini, neyron şəbəkələrin və dərin öyrənmənin nə olduğunu, generativ Sİ-nin və dil modellərinin necə işlədiyini, eləcə də etik məsələləri və məsuliyyətli istifadə qaydalarını öyrənəcəksən.
## objectives
- Süni intellektin nə olduğunu və dar Sİ ilə ümumi Sİ arasındakı fərqi izah etmək.
- Sİ tarixinin əsas mərhələlərini təsvir etmək.
- Maşın öyrənməsinin necə işlədiyini və əsas növlərini izah etmək.
- Neyron şəbəkənin əsas quruluşunu və dərin öyrənməni təsvir etmək.
- Generativ Sİ-nin necə işlədiyini izah etmək və onun risklərini və məsuliyyətli istifadəsini müzakirə etmək.
## explanation
**1. Süni intellekt nədir.** **Süni intellekt** adətən insan zəkası tələb edən tapşırıqları — təsvirləri və nitqi tanımaq, dili anlamaq və yaratmaq, qərar qəbul etmək, planlaşdırmaq və təcrübədən öyrənmək — yerinə yetirə bilən sistemlər yaradan informatika sahəsidir. Bu gün istifadə olunan bütün Sİ sistemləri **dar Sİ** nümunələridir: onlar şahmat oynamaq və ya mətn tərcümə etmək kimi konkret tapşırıqları yaxşı yerinə yetirir, lakin insanın ümumi, çevik anlayışına malik deyil. **Ümumi Sİ** (AGI) — insanın bacardığı istənilən intellektual tapşırığı öyrənə və yerinə yetirə bilən sistem hələ mövcud deyil və tədqiqat və mübahisə mövzusudur. **1950-ci ildə** britaniyalı riyaziyyatçı **Alan Türinq** “Maşınlar düşünə bilərmi?” sualını verdi və **Türinq testini** təklif etdi: söhbət zamanı insan maşını insandan ayıra bilmirsə, maşını ağıllı adlandırmaq olar.

**2. Sİ-nin qısa tarixi.** “Süni intellekt” termini **1956-cı ildə** Con Makkarti və başqalarının təşkil etdiyi **Dartmut kollecindəki** konfransda meydana çıxdı. Erkən Sİ əllə yazılmış qaydalardan və məntiqdən istifadə edirdi; 1970–1980-ci illərdə **ekspert sistemləri** həkimlərin və ya mühəndislərin biliklərini kodlaşdırırdı. Tərəqqi vəd ediləndən yavaş gedirdi və məyusluq dövrləri **“Sİ qışları”** adlandırıldı. **1997-ci ildə** IBM-in **Deep Blue** kompüteri dünya şahmat çempionu, bakılı Harri Kasparovu məğlub etdi. **2012-ci ildən** böyük həcmli verilənlər və güclü qrafik prosessorlar sayəsində **dərin öyrənmə** təsvirlərin tanınmasında sıçrayış etdi. **2016-cı ildə** AlphaGo qo oyununda dünya çempionunu məğlub etdi, **2022-ci ildən** isə böyük dil modellərinə əsaslanan çat-botlardan yüz milyonlarla insan istifadə edir.

**3. Maşın öyrənməsi.** Dəqiq qaydalarla proqramlaşdırılmaq əvəzinə **maşın öyrənməsi** sistemi **verilənlərdən qanunauyğunluqları öyrənir**. **Müəllimli öyrənmədə** o, düzgün cavabları (**nişanları**) olan nümunələr — “spam” və ya “spam deyil” kimi işarələnmiş minlərlə məktub üzərində öyrədilir və sonra yeni nümunələr üçün cavabı proqnozlaşdırır. **Müəllimsiz öyrənmədə** nişan yoxdur; sistem strukturu özü tapır, məsələn, oxşar vərdişləri olan alıcıları qruplaşdırır. **Möhkəmləndirmə ilə öyrənmədə** agent yaxşı hərəkətlərə görə **mükafat** alaraq sınaq və səhv yolu ilə öyrənir, oyunlarda və robototexnikada olduğu kimi. Modelin yeni nümunələrdə necə işlədiyini yoxlamaq üçün verilənlər adətən **təlim** və **test toplusuna** bölünür. Geniş yayılmış problem **həddindən artıq uyğunlaşmadır**: model təlim verilənlərini əzbərləyir, lakin yeni verilənlərdə pis işləyir.

**4. Neyron şəbəkələr və dərin öyrənmə.** **Süni neyron şəbəkə** beyindən uzaqdan ilhamlanmış modeldir. O, **laylarla** düzülmüş **süni neyronlardan** ibarətdir: **giriş layı** verilənləri (məsələn, təsvirin piksellərini) qəbul edir, **gizli laylar** onları emal edir, **çıxış layı** isə nəticəni (“pişik” və ya “it”) verir. Hər əlaqənin **çəkisi** var — bir neyronun digərinə nə qədər güclü təsir etdiyini göstərən ədəd. **Təlim** zamanı şəbəkə proqnozlar verir, onları düzgün cavablarla müqayisə edir və səhvi azaltmaq üçün çəkiləri addım-addım tənzimləyir. **Dərin öyrənmə** mürəkkəb əlamətləri öyrənə bilən çoxlu gizli layı olan şəbəkələrdən istifadə edir: ilk laylar kənarları, daha dərin laylar formaları və obyektləri tanıyır. Üz tanıma, səsli köməkçilər, tibbi təsvirlərin təhlili və pilotsuz avtomobillərin hazırlanması dərin öyrənməyə əsaslanır.

**5. Generativ Sİ və dil modelləri.** **Generativ Sİ** yeni məzmun — mətn, təsvir, musiqi, kod yaradır. **Böyük dil modelləri (LLM)** ardıcıllıqda **növbəti sözü** (daha dəqiq, növbəti **tokeni**) proqnozlaşdırmaq üçün nəhəng həcmli mətn üzərində öyrədilmiş böyük neyron şəbəkələrdir. Bu proqnozu təkrarlayaraq onlar suallara cavab verir, mətnləri xülasə edir, tərcümə edir və proqramlar yazır. Müasir dil modellərinin əksəriyyəti 2017-ci ildə təklif edilmiş **transformer** arxitekturasına əsaslanır. Lakin dil modeli faktları insan kimi “bilmir”: o, **halüsinasiyalar** adlanan rəvan, lakin **yalan** iddialar irəli sürə və təlim verilənlərindəki qərəzi təkrarlaya bilər. Cavabın keyfiyyəti həm də **sorğudan** (promptdan) asılıdır — aydın və konkret təlimatlar daha yaxşı nəticə verir.

**6. Etika, risklər və məsuliyyətli istifadə.** Sİ vacib suallar doğurur. Qərəzli verilənlər üzərində öyrədilmiş modellər, məsələn, işə qəbulda və ya kredit verilməsində **ədalətsiz qərarlar** qəbul edə bilər. Sİ sistemləri qorunmalı olan böyük həcmli **şəxsi məlumatlardan** istifadə edir. **Dipfeyklər** — real görünən saxta videolar və səslər dezinformasiya yaya bilər, Sİ isə bir çox **peşəni** dəyişir, yeniləri yaradır və digərlərini sıxışdırır. Dövlətlər qaydalarla cavab verir: Avropa İttifaqının **Sİ Aktı** **2024-cü ildə** qüvvəyə mindi, **2025-ci il martın 19-da** isə Azərbaycan Sİ-nin, bacarıqların və infrastrukturun inkişafına yönəlmiş **2025–2028-ci illər üçün süni intellekt Strategiyasını** təsdiq etdi. Şagird kimi Sİ-dən öz təfəkkürünün **əvəzi kimi deyil, köməkçi kimi** istifadə et: faktları etibarlı mənbələrdə yoxla, Sİ-nin yazdığını öz işin kimi təqdim etmə və çat-botlarla heç vaxt şəxsi məlumat paylaşma.
## concepts
- Sİ insan zəkası tələb edən tapşırıqları yerinə yetirir; bugünkü Sİ dardır, ümumi Sİ hələ yoxdur.
- Tarix: Türinq 1950, Dartmut 1956, ekspert sistemləri, Deep Blue 1997, dərin öyrənmə 2012, çat-botlar 2022.
- Maşın öyrənməsi: müəllimli, müəllimsiz və möhkəmləndirmə ilə öyrənmə; təlim və test verilənləri; həddindən artıq uyğunlaşma.
- Neyron şəbəkələr: neyronlar, çəkilər, laylar; təlim çəkiləri tənzimləyir; dərin öyrənmə çoxlu laydan istifadə edir.
- Generativ Sİ və LLM: növbəti tokenin proqnozu; transformerlər; halüsinasiyalar; sorğular.
- Etika: qərəz, məxfilik, dipfeyklər, peşələr; 2024 Aİ Sİ Aktı; Azərbaycanın 2025–2028 Sİ Strategiyası.
## terms
Süni intellekt (artificial intelligence) :: adətən insan zəkası tələb edən tapşırıqları yerinə yetirə bilən sistemlər yaradan informatika sahəsi.
Maşın öyrənməsi (machine learning) :: sistemin əllə yazılmış qaydalara əməl etmək əvəzinə verilənlərdən qanunauyğunluqları öyrəndiyi Sİ növü.
Neyron şəbəkə (neural network) :: çəkili əlaqələrlə birləşdirilmiş süni neyron laylarından ibarət model.
Təlim verilənləri (training data) :: maşın öyrənməsi modelini öyrətmək üçün istifadə olunan nümunələr.
Böyük dil modeli (large language model) :: növbəti tokeni proqnozlaşdırmaq və dil yaratmaq üçün nəhəng həcmli mətn üzərində öyrədilmiş neyron şəbəkə.
Halüsinasiya (hallucination) :: Sİ modelinin verdiyi inamlı, lakin yalan və ya uydurulmuş cavab.
## definitions
Maşın öyrənməsi :: kompüter sistemlərinin proqramçının açıq yazdığı qaydalara əməl etmək əvəzinə verilənlərdə qanunauyğunluqlar tapmaqla — nişanlı nümunələrdən, nişansız verilənlərdən və ya mükafatlardan öyrənərək — tapşırığın icrasını yaxşılaşdırdığı süni intellekt sahəsi.
## steps
1. Sİ-nin yerinə yetirməli olduğu tapşırığı müəyyən et.
2. Uyğun verilənləri topla və hazırla.
3. Öyrənmə növünü və modeli seç.
4. Modeli təlim verilənləri üzərində öyrət.
5. Onu yeni verilənlərdə səhvlərə və qərəzə görə yoxla.
6. Ondan məsuliyyətlə istifadə et və nəticələrini yoxlamağa davam et.
## examples
- Nişanlı məktublar üzərində öyrədilmiş spam süzgəci — **müəllimli öyrənmə**.
- Oxşar alış-verişləri olan alıcıları qruplaşdıran internet mağaza — **müəllimsiz öyrənmə**.
- Xal alaraq oyun oynamağı öyrənən proqram — **möhkəmləndirmə ilə öyrənmə**.
- Üzünü tanıyan telefon — neyron şəbəkələrlə **dərin öyrənmə**.
- Mətnin xülasəsini yazan çat-bot — **generativ Sİ**, dil modeli.
## applications
Sİ tibbdə təsvirlərdə xəstəlikləri aşkar etmək, kənd təsərrüfatında dronlarla əkinləri izləmək, bankçılıqda fırıldaqçılığı aşkarlamaq, nəqliyyatda naviqasiya və hərəkətin idarə edilməsi, energetikada tələbatın proqnozlaşdırılması, təhsildə fərdiləşdirilmiş öyrənmə və elmdə yeni materialların və dərmanların kəşfi üçün istifadə olunur. Sİ-ni anlamaq gələcək peşəni — verilənlər elmi, maşın öyrənməsi mühəndisliyi, robototexnika seçməyə və Sİ alətlərindən təhsildə təhlükəsiz və tənqidi istifadə etməyə kömək edir.
## formulas
$$ verilənlər + alqoritm + təlim → model → proqnozlar || maşın öyrənməsi
$$ giriş layı → gizli laylar → çıxış layı || neyron şəbəkə
$$ müəllimli (nişanlar) / müəllimsiz (nişansız) / möhkəmləndirmə ilə (mükafatlar) || öyrənmə növləri
$$ əvvəlki sözlər → proqnozlaşdırılan növbəti token → yaradılmış mətn || dil modeli
$$ Sİ cavabı + etibarlı mənbələrdə yoxlama = məsuliyyətli istifadə || məktəbdə Sİ
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Sİ: insan zəkası tələb edən tapşırıqlar; dar Sİ; Türinq, 1950. Tarix: Dartmut, 1956; Deep Blue, 1997; dərin öyrənmə, 2012. Maşın öyrənməsi: verilənlərdən öyrənir; müəllimli; möhkəmləndirmə ilə. Neyron şəbəkələr: neyronlar və çəkilər; laylar; təlim. Generativ Sİ: dil modelləri; mətn, şəkil və kod; halüsinasiyalar. Məsuliyyətli Sİ: qərəz və məxfilik; dipfeyklər; faktları yoxla." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Süni intellektə giriş</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Sİ</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">insan kimi tapşırıqlar</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dar Sİ</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">Türinq, 1950</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Tarix</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Dartmut, 1956</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Deep Blue, 1997</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">dərin öyrənmə, 2012</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Maşın öyrənməsi</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">verilənlərdən öyrənir</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">müəllimli</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">möhkəmləndirmə ilə</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Neyron şəbəkələr</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">neyronlar, çəkilər</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">çoxlu laylar</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">təlim</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Generativ Sİ</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dil modelləri</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mətn, şəkil, kod</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">halüsinasiyalar</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Məsuliyyət</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qərəz, məxfilik</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dipfeyklər</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">faktları yoxla</text></svg><figcaption>Süni intellekt verilənlərdəki qanunauyğunluqları öyrənməklə kompüterlərə insan zəkası tələb edən tapşırıqları yerinə yetirməyə imkan verir — maşın öyrənməsindən və neyron şəbəkələrdən generativ dil modellərinə qədər, və ondan məsuliyyətlə istifadə etmək lazımdır.</figcaption></figure>
## mistakes
- Bugünkü Sİ-nin dünyanı insan kimi anladığını düşünmək → **o, verilənlərdə statistik qanunauyğunluqlar tapır və inamla səhv edə bilər.**
- Çat-botun hər cavabına etibar etmək → **vacib faktları etibarlı mənbələrdə yoxla.**
- Sİ-nin neytral olduğunu düşünmək → **o, təlim verilənlərindəki qərəzi təkrarlaya bilər.**
- Sİ-ni istənilən kompüter proqramı ilə qarışdırmaq → **Sİ adətən insan zəkası tələb edən tapşırıqları yerinə yetirmək üçün öyrənir və ya mühakimə yürüdür.**
- Sİ-nin yaratdığı işi öz işin kimi təqdim etmək → **Sİ-dən öyrənmədə köməkçi kimi istifadə et və bu barədə dürüst ol.**
## memorize
- Dar Sİ mövcuddur; ümumi Sİ hələ yoxdur.
- Türinq 1950; Dartmut 1956.
- Müəllimli, müəllimsiz, möhkəmləndirmə ilə öyrənmə.
- Neyron şəbəkə: laylar, neyronlar, çəkilər.
- Dil modelləri növbəti tokeni proqnozlaşdırır və halüsinasiya edə bilər.
## connections
Bu dərs **Alqoritmlərin mürəkkəbliyi**, **Verilənlər bazası və SQL**, **Kibertəhlükəsizliyin əsasları** və **Bul məntiqi** mövzularına əsaslanır.
## advanced
**Neyron necə hesablayır.** Süni neyron hər girişi onun çəkisinə vurur, nəticələri və **sürüşmə** adlanan ədədi toplayır və cəmi neyronun nə qədər güclü “işə düşdüyünü” müəyyən edən **aktivləşdirmə funksiyasından** keçirir. Təlim üçün **səhvin geriyə yayılması** alqoritmi **qradiyent enmə** ilə birlikdə istifadə olunur: o, hər çəkinin səhvə nə qədər təsir etdiyini hesablayır və onu səhvi azaldan istiqamətdə bir qədər dəyişir. Bunu milyonlarla dəfə təkrarlamaq şəbəkəyə öyrənməyə imkan verir.

**İzah oluna bilmə və Sİ təhlükəsizliyi.** Milyardlarla çəkisi olan dərin neyron şəbəkələri izah etmək çətindir — onların niyə müəyyən cavab verdiyi çox vaxt aydın olmur. Tədqiqatçılar qərarları anlaşıqlı etmək üçün **izah oluna bilən Sİ** üzərində, eləcə də güclü sistemlərin nəzərdə tutulduğu kimi davranması, insan dəyərlərinə əməl etməsi və asanlıqla pis məqsədlər üçün istifadə edilə bilməməsi üçün **Sİ təhlükəsizliyi** və **uzlaşdırılması** üzərində işləyirlər. Bu məsələlər texniki tərəqqinin özü qədər vacib olur.
## summary
Süni intellekt insan zəkası tələb edən tapşırıqları yerinə yetirə bilən sistemlər yaradan informatika sahəsidir; bütün müasir Sİ dardır, ümumi Sİ isə tədqiqat məqsədi olaraq qalır. İdeya Türinqin 1950-ci il sualına və 1956-cı il Dartmut konfransına gedib çıxır; ekspert sistemlərindən və “Sİ qışlarından” sonra Deep Blue 1997-ci ildə Kasparovu məğlub etdi, dərin öyrənmə 2012-ci ildə sıçrayış etdi, 2022-ci ildən isə çat-botlar yayıldı. Maşın öyrənməsi sistemləri müəllimli, müəllimsiz və ya möhkəmləndirmə ilə öyrənmə vasitəsilə verilənlərdən qanunauyğunluqları öyrənir. Neyron şəbəkələr təlim zamanı tənzimlənən çəkiləri olan neyron laylarından ibarətdir, dərin öyrənmə isə çoxlu laydan istifadə edir. Böyük dil modelləri mətn yaratmaq üçün növbəti tokeni proqnozlaşdırır, lakin halüsinasiya edə və qərəzi təkrarlaya bilər. Sİ böyük fayda gətirir, lakin həm də qərəz, məxfiliyin itirilməsi, dipfeyklər və əmək bazarında dəyişikliklər riskləri yaradır, buna görə Aİ-nin Sİ Aktı və Azərbaycanın 2025–2028-ci illər üçün Sİ Strategiyası kimi qaydalar qəbul edilib və buna görə Sİ-dən məsuliyyətlə istifadə etmək lazımdır.
## revision
- Süni intellekt nədir.
- Sİ-nin qısa tarixi.
- Maşın öyrənməsi.
- Neyron şəbəkələr və dərin öyrənmə.
- Generativ Sİ və dil modelləri.
- Etika, risklər və məsuliyyətli istifadə.
## practice
Dar Sİ ümumi Sİ-dən nə ilə fərqlənir? :: **Dar Sİ konkret tapşırıqları yaxşı yerinə yetirir; ümumi Sİ insanın bacardığı istənilən intellektual tapşırığı öyrənə və yerinə yetirə bilərdi və o, hələ mövcud deyil.**
Hansı öyrənmə növü düzgün cavabları olan nümunələrdən istifadə edir? :: **Müəllimli öyrənmə.**
Sİ-də halüsinasiya nədir? :: **Sİ modelinin verdiyi inamlı, lakin yalan və ya uydurulmuş cavab.**
Azərbaycan 2025–2028-ci illər üçün Sİ Strategiyasını nə vaxt təsdiq edib? :: **2025-ci il martın 19-da.**
## mcq
1950-ci ildə maşının düşünə bilib-bilmədiyini yoxlayan testi kim təklif edib? | Con Makkarti | *Alan Türinq | Harri Kasparov | Çarlz Bebbic || Tarix.
Mükafat alaraq öyrənən sistem … istifadə edir. | müəllimli öyrənmədən | *möhkəmləndirmə ilə öyrənmədən | müəllimsiz öyrənmədən | ekspert qaydalarından || Maşın öyrənməsi.
Neyronlar arasındakı əlaqələrdə təlim zamanı dəyişən ədədlər … adlanır. | laylar | *çəkilər | nişanlar | tokenlər || Neyron şəbəkələr.
Böyük dil modelləri mətni … yaradır. | bütöv kitabları köçürərək | *növbəti tokeni proqnozlaşdıraraq | yalnız verilənlər bazasında axtararaq | sərt qaydalara əməl edərək || Generativ Sİ.
## written
Müəllimli maşın öyrənməsi ilə spam süzgəcinin necə yaradıla biləcəyini izah et. :: **Əvvəlcə böyük məktub toplusu yığılır və hər biri “spam” və ya “spam deyil” kimi işarələnir. Model bu verilənlər üzərində öyrədilir: o, hansı əlamətlərin — müəyyən sözlərin, keçidlərin, göndərənlərin spam üçün səciyyəvi olduğunu öyrənir. Sonra dəqiqliyini qiymətləndirmək üçün onu görmədiyi yeni məktublarda yoxlayırlar. Təlimdən sonra o, hər yeni məktubun nişanını proqnozlaşdırır və ehtimal olunan spamı ayrıca qovluğa köçürür; nəticələri izlənilir və spamçılar üsullarını dəyişdikcə model yenidən öyrədilir.**
Təhsildə çat-botlardan məsuliyyətli istifadə üçün üç qayda adlandır və hər birinin niyə vacib olduğunu izah et. :: **Birincisi, vacib faktları etibarlı mənbələrdə yoxla, çünki çat-botlar halüsinasiya edə və inamla yalan cavablar verə bilər. İkincisi, Sİ-dən işi sənin yerinə görmək üçün deyil, anlamaq və məşq etmək üçün istifadə et və bu barədə dürüst ol, çünki Sİ cavablarını köçürmək akademik dürüstsüzlükdür və öz bacarıqlarını inkişaf etdirmir. Üçüncüsü, heç vaxt şəxsi məlumat paylaşma, çünki yazdıqların xidmət tərəfindən saxlanıla və emal oluna bilər.**
## assessment
“Süni intellekt” termini hansı ildə keçirilən konfransda meydana çıxıb? | 1950 | *1956 | 1997 | 2012 || Tarix.
Deep Blue Harri Kasparovu şahmatda hansı ildə məğlub edib? | 1956 | *1997 | 2016 | 2022 || Tarix.
Alıcıları nişansız qruplaşdırmaq … nümunəsidir. | müəllimli öyrənmə | *müəllimsiz öyrənmə | möhkəmləndirmə ilə öyrənmə | qaydalara əsaslanan Sİ || Maşın öyrənməsi.
Model təlim verilənlərini əzbərləyir, lakin yeni verilənlərdə pis işləyirsə, buna … deyilir. | zəif uyğunlaşma | *həddindən artıq uyğunlaşma | halüsinasiya | şifrələmə || Maşın öyrənməsi.
Dərin öyrənmə … neyron şəbəkələrdən istifadə deməkdir. | bir neyronlu | *çoxlu gizli laylı | çəkisiz | yalnız qaydalı || Dərin öyrənmə.
Sİ-nin hansı riski realdır? | o heç vaxt səhv etmir | *qərəzli verilənlərə görə qərəzli qərarlar | o təsvirləri emal edə bilmir | ona verilənlər lazım deyil || Etika.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 11-ci sinif.
- Azərbaycan Respublikası Prezidenti — “2025–2028-ci illər üçün süni intellekt Strategiyası”nın təsdiq edilməsi haqqında Sərəncam, 19 mart 2025 (president.az).
- Stüart Rassel və Piter Norviq — “Süni intellekt: müasir yanaşma”, 4-cü nəşr (Pearson, 2021).
