@title Alqoritmlər və blok-sxemlər
@level 5-ci sinif · İnformatika · İnformasiya və kompüterlər
## intro
Dolma resepti, dostunun evinə gedən yolun izahı, oyunun qaydaları, telefondakı proqram — bunların hamısı **alqoritmdir**: nəticəyə aparan dəqiq addımlar ardıcıllığı. Bu söz kitabları addım-addım hesablama üsullarını öyrədən IX əsr alimi **əl-Xarəzminin** adından yaranıb. Bu dərsdə alqoritmin nə olduğunu, hansı xassələrə malik olmalı olduğunu, onu **blok-sxem** şəklində necə çəkməyi və üç əsas quruluşu öyrənəcəksən.
## objectives
- Alqoritmə tərif vermək və həyatdan nümunələr göstərmək.
- Alqoritmin xassələrini adlandırmaq.
- Alqoritmlərin yazılış üsullarını adlandırmaq.
- Blok-sxem bloklarından düzgün istifadə etmək.
- Xətti, budaqlanan və dövri alqoritmləri tanımaq.
## explanation
**1. Alqoritm nədir?** **Alqoritm** ilkin verilənlərdən nəticəyə aparan aydın, nizamlı əmrlər ardıcıllığıdır. Onu yerinə yetirən — insan, robot və ya kompüter — **icraçı** adlanır.

**2. Alqoritmin xassələri.**
- **Diskretlik** — ayrı-ayrı addımlara bölünür.
- **Anlaşıqlılıq** — hər addım icraçıya aydındır.
- **Müəyyənlik** — hər addım dəqiqdir; eyni verilənlər həmişə eyni nəticəni verir.
- **Sonluluq** — sonlu sayda addımdan sonra bitir.
- **Nəticəlilik** — lazım olan nəticəyə aparır.

**3. Yazılış üsulları.** Sözlə (nömrəli siyahı), **blok-sxemlə** (şəkil) və ya proqramlaşdırma dilində.

**4. Blok-sxemin blokları.**
- **Oval** — başlanğıc və son.
- **Paraleloqram** — verilənlərin daxil edilməsi və çıxışı.
- **Düzbucaqlı** — əməliyyat (hesablama, əmr).
- **Romb** — iki çıxışı olan şərt: *hə* və *yox*.
- **Oxlar** — addımların ardıcıllığı.

**5. Üç əsas quruluş.**
- **Xətti** — addımlar bir-birinin ardınca gəlir: *dur → yuyun → geyin → səhər yeməyi ye*.
- **Budaqlanan** — növbəti addım şərtdən asılıdır: *Yağış yağırsa, çətir götür; əks halda kepka götür.*
- **Dövri** — addımlar şərt ödənilənə qədər və ya müəyyən sayda təkrarlanır: *10 dəfə təkrarla: tullan.*

**6. Nümunə (budaqlanma).** Ədədin cütlüyünü yoxlamaq: *n*-i daxil et; *n*-in 2-yə bölünməsindən qalıq (*n mod 2* kimi yazılır) 0-dırsa, «cüt», əks halda «tək» çıxar.
## concepts
- Alqoritm = nəticəyə aparan dəqiq, nizamlı addımlar.
- Xassələr: diskretlik, anlaşıqlılıq, müəyyənlik, sonluluq, nəticəlilik.
- Sözlə, blok-sxemlə, proqramla.
- Oval, paraleloqram, düzbucaqlı, romb, oxlar.
- Xətti, budaqlanan, dövri.
## terms
Alqoritm :: nəticəyə aparan dəqiq, nizamlı addımlar ardıcıllığı.
İcraçı :: alqoritmi yerinə yetirən: insan, robot və ya kompüter.
Blok-sxem :: standart fiqurlar və oxlardan ibarət alqoritm təsviri.
Şərt :: növbəti addımı müəyyən edən «hə» və ya «yox» cavablı sual.
Budaqlanma :: yolun şərtdən asılı olduğu quruluş.
Dövr :: addımların təkrarlandığı quruluş.
## definitions
Alqoritm və blok-sxem :: alqoritm icraçının nəticə almaq üçün yerinə yetirdiyi aydın, sonlu, nizamlı əmrlər ardıcıllığıdır; o, diskretlik, anlaşıqlılıq, müəyyənlik, sonluluq və nəticəlilik xassələrinə malik olmalıdır; onu sözlə, proqramla və ya blok-sxemlə yazırlar — burada ovallar başlanğıc və sonu, paraleloqramlar daxiletmə və çıxışı, düzbucaqlılar əməliyyatları, romblar şərtləri, oxlar isə ardıcıllığı göstərir; alqoritmlər üç quruluşdan — xətti, budaqlanan və dövri quruluşlardan qurulur.
## steps
1. Məsələni və lazım olan nəticəni ifadə et.
2. İlkin verilənləri müəyyən et.
3. Həlli sadə addımlara böl.
4. Harada şərt və ya təkrar lazım olduğunu qərarlaşdır.
5. Blok-sxemi düzgün fiqurlarla çək.
6. Onu nümunə üzərində addım-addım yoxla.
## examples
- Xətti: suyu qaynat → çaydana çay qoy → su tök → 5 dəqiqə gözlə.
- Budaqlanma: yaşıl işıq yanırsa, keç; əks halda gözlə.
- Dövr: çirkli boşqab qalana qədər boşqab yu.
- Hesablama: a, b-ni daxil et → s = a + b → s-i çıxar.
- Robot: 4 dəfə təkrarla: 10 addım irəli, 90° sağa dön — kvadrat.
## applications
Alqoritmlər hər yerdədir: naviqatorlar marşrut tapır, axtarış sistemləri nəticələri sıralayır, oyunlar personajları idarə edir, paltaryuyan maşınlar proqramları icra edir, həkimlər müalicə protokollarına əməl edir. Alqoritmik düşünmək bacarığı həm riyaziyyatda, həm həyatda məsələləri addım-addım həll etməyə kömək edir.
## formulas
$$ daxiletmə → addımlar → çıxış || alqoritm
$$ oval · paraleloqram · düzbucaqlı · romb · ox || bloklar
$$ xətti + budaqlanma + dövr || əsas quruluşlar
## diagram
<figure><svg viewBox="0 0 540 330" role="img" aria-label="Ədədin cüt olub-olmadığını yoxlayan alqoritmin blok-sxemi: başlanğıc, n-in daxil edilməsi, «n-in 2-yə bölünməsindən qalıq 0-dırmı?» şərti, «cüt» və ya «tək» çıxışı, son; blokların izahı" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#a9a294"/></marker></defs><text x="270" y="20" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Blok-sxem: ədəd cütdürmü?</text><rect x="120" y="32" width="100" height="28" rx="14" fill="#7bbf6a" fill-opacity="0.2" stroke="#7bbf6a"/><text x="170" y="51" text-anchor="middle" fill="#f4efe4">Başlanğıc</text><line x1="170" y1="60" x2="170" y2="76" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><polygon points="120,78 230,78 220,108 110,108" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="170" y="98" text-anchor="middle" fill="#f4efe4">n-i daxil et</text><line x1="170" y1="108" x2="170" y2="124" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><polygon points="170,126 250,158 170,190 90,158" fill="#c8b07e" fill-opacity="0.2" stroke="#c8b07e"/><text x="170" y="162" text-anchor="middle" fill="#f4efe4" font-size="11.5">n mod 2 = 0?</text><line x1="90" y1="158" x2="60" y2="158" stroke="#a9a294" stroke-width="1.6"/><line x1="60" y1="158" x2="60" y2="206" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><text x="74" y="150" text-anchor="middle" fill="#7bbf6a" font-size="11">hə</text><line x1="250" y1="158" x2="280" y2="158" stroke="#a9a294" stroke-width="1.6"/><line x1="280" y1="158" x2="280" y2="206" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><text x="266" y="150" text-anchor="middle" fill="#ef3340" font-size="11">yox</text><polygon points="10,208 115,208 105,236 0,236" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="58" y="227" text-anchor="middle" fill="#f4efe4" font-size="11.5">Çıxış «cüt»</text><line x1="60" y1="236" x2="60" y2="262" stroke="#a9a294" stroke-width="1.6"/><polygon points="230,208 335,208 325,236 220,236" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="278" y="227" text-anchor="middle" fill="#f4efe4" font-size="11.5">Çıxış «tək»</text><line x1="280" y1="236" x2="280" y2="262" stroke="#a9a294" stroke-width="1.6"/><line x1="60" y1="262" x2="280" y2="262" stroke="#a9a294" stroke-width="1.6"/><line x1="170" y1="262" x2="170" y2="280" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><rect x="120" y="282" width="100" height="28" rx="14" fill="#ef3340" fill-opacity="0.2" stroke="#ef3340"/><text x="170" y="301" text-anchor="middle" fill="#f4efe4">Son</text><rect x="352" y="36" width="172" height="250" rx="9" fill="#1a2430" stroke="#a9a294"/><text x="438" y="58" text-anchor="middle" fill="#f4efe4" font-weight="bold">Bloklar</text><rect x="366" y="72" width="40" height="20" rx="10" fill="none" stroke="#7bbf6a"/><text x="416" y="87" fill="#e8e2d4" font-size="11">başlanğıc / son</text><polygon points="370,112 406,112 400,132 364,132" fill="none" stroke="#5dade2"/><text x="416" y="127" fill="#e8e2d4" font-size="11">daxiletmə / çıxış</text><rect x="366" y="152" width="40" height="20" fill="none" stroke="#c97fb0"/><text x="416" y="167" fill="#e8e2d4" font-size="11">əməliyyat</text><polygon points="386,190 408,202 386,214 364,202" fill="none" stroke="#c8b07e"/><text x="416" y="207" fill="#e8e2d4" font-size="11">şərt</text><line x1="366" y1="244" x2="404" y2="244" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><text x="416" y="248" fill="#e8e2d4" font-size="11">istiqamət</text></svg><figcaption>Budaqlanan alqoritm blok-sxem şəklində; hər fiqurun öz mənası var.</figcaption></figure>
## mistakes
- «Lazım olduğu kimi et» kimi qeyri-müəyyən addımlar yazmaq.
- Sonu unutmaq — alqoritm sonlu olmalıdır.
- Şərti düzbucaqlı ilə təsvir etmək — şərt üçün romb lazımdır.
- Rombun bir çıxışını oxsuz qoymaq.
- Daxiletmə/çıxışı (paraleloqram) əməliyyatla (düzbucaqlı) qarışdırmaq.
## memorize
- Alqoritm — əl-Xarəzminin adından.
- Beş xassə: diskretlik, anlaşıqlılıq, müəyyənlik, sonluluq, nəticəlilik.
- Oval — başlanğıc/son; romb — şərt.
- Xətti, budaqlanma, dövr.
- Addım-addım izləyərək yoxla.
## connections
Dərs **Addım-addım təlimatlar** (3-cü sinif) və **Blok proqramlaşdırmada dövrlər** (4-cü sinif) mövzularını inkişaf etdirir. O, bölməni **İnformasiya vahidləri: bit və bayt**, **Aparat və proqram təminatı** və **Mətn redaktorunun əsasları** mövzuları ilə birlikdə tamamlayır. Riyaziyyatda **Qüvvətlərlə əməllərin ardıcıllığı** da alqoritmdir.
## advanced
**Əl-Xarəzmi.** Məhəmməd ibn Musa əl-Xarəzmi (t. 780–850) Bağdaddakı «Hikmət evi»ndə çalışıb. Onun hind-ərəb rəqəmləri ilə hesablama haqqında kitabı latın dilinə tərcümə olunub; *Algoritmi* adı «alqoritm» sözünü, *əl-cəbr* kitabı isə «cəbr» sözünü yaradıb.

**Şərtli dövrlər.** Dövr «şərt doğru olduqca» (*while*) və ya müəyyən sayda (*for / n dəfə təkrarla*) icra oluna bilər. Şərti heç vaxt yalan olmayan dövr **sonsuz dövrdür** — tez-tez rast gəlinən səhv.
## summary
Alqoritm icraçının nəticə almaq üçün yerinə yetirdiyi dəqiq, nizamlı addımlar ardıcıllığıdır. O, diskretlik, anlaşıqlılıq, müəyyənlik, sonluluq və nəticəlilik xassələrinə malik olmalıdır. Alqoritmlər sözlə, proqramla və ya oval (başlanğıc/son), paraleloqram (daxiletmə/çıxış), düzbucaqlı (əməliyyat), romb (şərt) və oxlardan ibarət blok-sxemlə yazılır. Bütün alqoritmlər üç quruluşdan qurulur: xətti, budaqlanan və dövri.
## revision
- Tərif və icraçı.
- Beş xassə.
- Yazılış üsulları.
- Blok-sxem blokları.
- Üç quruluş.
## practice
Şərt hansı fiqurla göstərilir? :: **Romb ilə.**
«Soyuqdursa, gödəkçə geyin» hansı quruluşdur? :: **Budaqlanma.**
Alqoritm niyə sonlu olmalıdır? :: **Əks halda heç vaxt bitməz və nəticə verməz.**
«Alqoritm» sözü haradan yaranıb? :: **Alim əl-Xarəzminin adından.**
## mcq
Blok-sxemin başlanğıcı və sonu … göstərilir. | romb ilə | *oval ilə | düzbucaqlı ilə | paraleloqram ilə || Oval.
Daxiletmə və çıxış üçün … işlədilir. | düzbucaqlı | *paraleloqram | dairə | romb || Paraleloqram.
«5 dəfə təkrarla: əl çal» … | xətti alqoritmdir | *dövrdür | budaqlanmadır | blok-sxem blokudur || Dövr.
Həmişə bitən alqoritm … xassəsinə malikdir. | anlaşıqlılıq | *sonluluq | diskretlik | yalnız nəticəlilik || Sonluluq.
## written
Buterbrod hazırlamaq üçün xətti alqoritm (4–5 addım) yaz. :: **Məsələn: 1) iki dilim çörək götür; 2) birinə yağ çək; 3) üstünə pendir və pomidor qoy; 4) ikinci dilimlə ört; 5) son.**
a və b ədədlərindən böyüyünü çıxaran blok-sxemi sözlə təsvir et. :: **Başlanğıc → a, b-ni daxil et → «a > b?» şərti → hə: a-nı çıxar; yox: b-ni çıxar → son.**
## assessment
Alqoritmi kim yerinə yetirir? | blok-sxem | *icraçı | ox | şərt || İcraçı.
Blok-sxemdə rombun … | bir çıxışı var | *iki çıxışı var: hə və yox | çıxışı yoxdur | dörd çıxışı var || Romb.
Hansı alqoritm budaqlanandır? | Dişlərini fırçala, sonra üzünü yu. | *Avtobus gecikirsə, piyada get. | 3 dəfə əl çal. | 1, 2, 3-cü səhifələri oxu. || Budaqlanma.
Hansı alqoritmin xassəsi DEYİL? | sonluluq | *gözəllik | anlaşıqlılıq | müəyyənlik || Xassələr.
«s = a + b» əməliyyatı … yazılır. | paraleloqrama | *düzbucaqlıya | ovala | romba || Düzbucaqlı.
Heç vaxt dayanmayan dövr … adlanır. | xətti | *sonsuz | budaqlanan | sonlu || Sonsuz.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 5-ci sinif.
- ISO 5807 — Information processing: documentation symbols for flowcharts.
- Encyclopaedia Britannica — «al-Khwārizmī».
