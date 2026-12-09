@title Blok proqramlaşdırmada dövrlər
@level 4-cü sinif · İnformatika · Rəqəmsal bacarıqlar
## intro
Təsəvvür et ki, robota kvadrat otağı necə dolaşmağı izah edirsən: *«Get, dön. Get, dön. Get, dön. Get, dön»*. Eyni şeyi dörd dəfə deyirsən. Proqramçılar təkrarı sevmir — onlar **dövrdən** istifadə edir: *«4 dəfə təkrarla: get, dön»*. **Scratch** kimi blok proqramlaşdırma mühitlərində dövrlər başqa blokları əhatə edən rəngli bloklardır. Bu dərsdə dövrün nə olduğunu, *təkrarla*, *həmişə* və *... olana qədər təkrarla* bloklarının necə işlədiyini öyrənəcək və dövrlərlə fiqurlar çəkəcəksən.
## objectives
- Dövrün nə olduğunu və proqramçıların ondan niyə istifadə etdiyini izah etmək.
- *N dəfə təkrarla*, *həmişə* və *... olana qədər təkrarla* bloklarından istifadə etmək.
- Alqoritmdə təkrarlanan hissəni tapıb dövrlə əvəz etmək.
- Dövr vasitəsilə kvadrat, üçbucaq və başqa fiqurlar çəkmək.
- Dövrlü proqramda səhvləri (bagları) tapmaq və düzəltmək.
## explanation
**Dövr nədir?** **Dövr** bir qrup əmri təkrarlayan göstərişdir. Dövrün içindəki əmrlər **dövrün gövdəsi** adlanır. Gövdənin bir dəfə icrası **iterasiyadır** (dövr addımı).

**Dövrlər nə üçün lazımdır?**
- Proqramlar **qısalır**: 9 blok əvəzinə 4 blok.
- Onları **oxumaq** və **dəyişmək asandır**: kvadratın tərəfini dəyişmək üçün dörd yox, bir ədədi dəyişirsən.
- Köçürmə zamanı səhvlər azalır.

**Scratch-da dövr blokları** (narıncı «İdarəetmə» blokları):
- **10 dəfə təkrarla** — gövdəni dəqiq sayda təkrarlayır.
- **həmişə** — qırmızı «Dayan» işarəsini basana qədər təkrar-təkrar icra edir (animasiya və oyunlar üçün).
- **⟨şərt⟩ olana qədər təkrarla** — nə isə doğru olana qədər təkrarlayır, məsələn *kənara toxunana qədər*.

**Kvadrat çəkirik.** Kvadratın 4 bərabər tərəfi və 4 düz bucağı (90°) var. **Qələm** genişlənməsi ilə:
- *yaşıl bayraq klikləndikdə → qələmi endir → 4 dəfə təkrarla { 100 addım hərəkət et, ↻ 90 dərəcə dön }*.

**Başqa fiqurlar.** Sprayt ümumilikdə tam dairə (360°) dönməlidir, ona görə *n* bərabər tərəfli fiqur üçün: **dönmə = 360 ÷ n**.
- Üçbucaq: 3 dəfə təkrarla, 120° dön.
- Altıbucaq: 6 dəfə təkrarla, 60° dön.

**Qanunauyğunluğu tap.** Dövr qurmaq üçün: addımları yaz, təkrarlanan hissəni tap, neçə dəfə təkrarlandığını say, həmin hissəni *təkrarla* blokunun içinə qoy.

**Baqlar.** Proqramdakı səhv **baqdır**; onu tapıb düzəltmək **sazlamadır** (debugging). Dövrlərdə tez-tez rast gəlinən səhvlər: təkrarların sayı yanlışdır, içəridə olmalı blok dövrdən kənardadır, bucaq yanlışdır.
## concepts
- Dövr bir qrup əmri təkrarlayır.
- Dövrün gövdəsi; iterasiya.
- N dəfə təkrarla, həmişə, ... olana qədər təkrarla.
- Fiqurlar: n dəfə təkrarla, 360 ÷ n dön.
- Dövrlərin sazlanması.
## terms
Dövr :: bir qrup əmri təkrarlayan proqram göstərişi.
Dövrün gövdəsi :: dövrün içində olan və təkrarlanan əmrlər.
İterasiya :: dövr gövdəsinin bir dəfə icrası.
Sprayt :: Scratch səhnəsində hərəkət edən personaj və ya obyekt.
Baq :: proqramdakı səhv; sazlama onu tapıb düzəltməkdir.
## definitions
Blok proqramlaşdırmada dövr :: başqa blokları əhatə edib onları təkrarlayan idarəetmə bloku (məsələn, N dəfə təkrarla, həmişə və ya ... olana qədər təkrarla); o, proqramı qısa, aydın və asan dəyişdirilən edir; məsələn, 4 dəfə × (100 addım hərəkət et, 90° dön) kvadrat çəkir.
## steps
1. Alqoritmi addım-addım yaz.
2. Təkrarlanan addımları tap.
3. Onların neçə dəfə təkrarlandığını say.
4. Təkrarlanan blokları *təkrarla* blokunun içinə qoy və sayı yaz.
5. Proqramı işə sal, nəticəni yoxla və lazım olsa sazla.
## examples
- Kvadrat: 4 dəfə × (100 addım, 90° dön).
- Üçbucaq: 3 dəfə × (100 addım, 120° dön).
- Pişik ekranda gəzir: həmişə × (10 addım, növbəti kostyum, 0,1 saniyə gözlə).
- Top düşür: yerə toxunana qədər təkrarla × (y-i −5 dəyiş).
- 5 dəfə əl çalmaq: 5 dəfə × («əl çalma» səsini çal).
## applications
Dövrlər hər yerdədir: paltaryuyan maşın fırlanmaları, svetofor rənglərini, musiqi proqramı pleylisti təkrarlayır, oyun isə *həmişə* dövründə düymələri təkrar-təkrar yoxlayır. Hər proqramlaşdırma dilində — Python, JavaScript, C++ — dövrlər ən vacib ideyalardandır.
## formulas
$$ N dəfə təkrarla × (gövdə) || dövr
$$ dönmə = 360° ÷ tərəflərin sayı || düzgün fiqurlar
$$ 4 × (hərəkət et, 90° dön) = kvadrat || nümunə
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Kvadratın çəkilməsi: dövrsüz 9 blok lazımdır; «4 dəfə təkrarla» dövrü ilə 4 blok; nəticə 4 bərabər tərəfli kvadratdır" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10.5"><text x="98" y="20" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Dövrsüz</text><rect x="16" y="30" width="164" height="20" rx="4" fill="#7bbf6a" fill-opacity="0.22" stroke="#7bbf6a"/><text x="23" y="44" fill="#f4efe4" font-size="10.5">yaşıl bayraq klikləndikdə</text><rect x="16" y="54" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="68" fill="#f4efe4" font-size="10.5">100 addım hərəkət et</text><rect x="16" y="76" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="90" fill="#f4efe4" font-size="10.5">↻ 90 dərəcə dön</text><rect x="16" y="98" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="112" fill="#f4efe4" font-size="10.5">100 addım hərəkət et</text><rect x="16" y="120" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="134" fill="#f4efe4" font-size="10.5">↻ 90 dərəcə dön</text><rect x="16" y="142" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="156" fill="#f4efe4" font-size="10.5">100 addım hərəkət et</text><rect x="16" y="164" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="178" fill="#f4efe4" font-size="10.5">↻ 90 dərəcə dön</text><rect x="16" y="186" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="200" fill="#f4efe4" font-size="10.5">100 addım hərəkət et</text><rect x="16" y="208" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="222" fill="#f4efe4" font-size="10.5">↻ 90 dərəcə dön</text><text x="98" y="244" text-anchor="middle" fill="#a9a294" font-size="11">9 blok</text><text x="276" y="20" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Dövr ilə</text><rect x="194" y="30" width="164" height="20" rx="4" fill="#7bbf6a" fill-opacity="0.22" stroke="#7bbf6a"/><text x="201" y="44" fill="#f4efe4" font-size="10.5">yaşıl bayraq klikləndikdə</text><path d="M194 54 h164 v22 h-146 v48 h146 v16 h-164 z" fill="#c8b07e" fill-opacity="0.22" stroke="#c8b07e"/><text x="201" y="69" fill="#f4efe4" font-size="10.5" font-weight="bold">4 dəfə təkrarla</text><rect x="212" y="80" width="146" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="219" y="94" fill="#f4efe4" font-size="10.5">100 addım hərəkət et</text><rect x="212" y="102" width="146" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="219" y="116" fill="#f4efe4" font-size="10.5">↻ 90 dərəcə dön</text><text x="276" y="160" text-anchor="middle" fill="#a9a294" font-size="11">4 blok</text><text x="276" y="196" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="11.5">dövrün gövdəsi</text><text x="276" y="212" text-anchor="middle" fill="#e8e2d4" font-size="10.5">təkrarlanan bloklar</text><text x="455" y="20" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="12">Nəticə</text><line x1="405" y1="80" x2="505" y2="80" stroke="#5dade2" stroke-width="3"/><circle cx="455.0" cy="80.0" r="9" fill="#1a2430" stroke="#c8b07e"/><text x="455.0" y="84.0" text-anchor="middle" fill="#c8b07e" font-size="10" font-weight="bold">1</text><line x1="505" y1="80" x2="505" y2="180" stroke="#5dade2" stroke-width="3"/><circle cx="505.0" cy="130.0" r="9" fill="#1a2430" stroke="#c8b07e"/><text x="505.0" y="134.0" text-anchor="middle" fill="#c8b07e" font-size="10" font-weight="bold">2</text><line x1="505" y1="180" x2="405" y2="180" stroke="#5dade2" stroke-width="3"/><circle cx="455.0" cy="180.0" r="9" fill="#1a2430" stroke="#c8b07e"/><text x="455.0" y="184.0" text-anchor="middle" fill="#c8b07e" font-size="10" font-weight="bold">3</text><line x1="405" y1="180" x2="405" y2="80" stroke="#5dade2" stroke-width="3"/><circle cx="405.0" cy="130.0" r="9" fill="#1a2430" stroke="#c8b07e"/><text x="405.0" y="134.0" text-anchor="middle" fill="#c8b07e" font-size="10" font-weight="bold">4</text><circle cx="405" cy="80" r="5" fill="#7bbf6a"/><text x="455" y="210" text-anchor="middle" fill="#e8e2d4" font-size="11">kvadrat: 4 tərəf × 90°</text><rect x="16" y="258" width="508" height="34" rx="8" fill="#1a2430" stroke="#6f6a60"/><text x="270" y="280" text-anchor="middle" fill="#e8e2d4" font-size="11.5">Üçbucaq: 3 dəfə × (100 addım, 120° dön) · Altıbucaq: 6 dəfə × 60°</text></svg><figcaption>Dövr içindəki blokları təkrarlayır: 4 dəfə × (hərəkət et, 90° dön) kvadrat çəkir.</figcaption></figure>
## mistakes
- *Dön* blokunu dövrdən kənarda qoymaq — sprayt bir uzun xətt çəkir.
- Təkrarların sayı yanlışdır: 90° dönmə ilə *3 dəfə təkrarla* üçbucaq yox, kvadratın üç tərəfini verir.
- Hərəkət dayanmalı olduğu halda *həmişə* işlətmək.
- *Qələmi endir* blokunu unutmaq — heç nə çəkilmir.
- Üçbucaq üçün 60° dönmək — xarici dönmə 120°-dir.
## memorize
- Dövr əmrləri təkrarlayır.
- N dəfə təkrarla · həmişə · ... olana qədər təkrarla.
- Gövdə — içəridəki bloklar; iterasiya — bir icra.
- n tərəfli fiqur: n dəfə təkrarla, 360 ÷ n dön.
- Baq → sazlama.
## connections
Dərs 3-cü sinfin **Addım-addım təlimatlar** (alqoritmlər) mövzusuna əsaslanır. O, **Bucaqların növləri** dərsindəki riyaziyyatdan (düz bucaq 90°) və vurmadan istifadə edir: 4 dəfə × 100 addım = 400 addım.
## advanced
**İç-içə dövrlər** — dövrün içində dövr. *6 dəfə × (4 dəfə × (50 addım, 90° dön), 60° dön)* bir nöqtə ətrafında döndərilmiş 6 kvadrat — gül naxışı çəkir.

**Dəyişənli dövrlər.** Dəyişən hər iterasiyada dəyişə bilər: *ölçünü 10 et, 5 dəfə × (ölçü qədər hərəkət et, 90° dön, ölçünü 10 artır)* spiral çəkir.
## summary
Dövr bir qrup əmri təkrarlayır. Scratch-da *N dəfə təkrarla* dəqiq sayda, *həmişə* proqram dayanana qədər, *... olana qədər təkrarla* isə şərt doğru olana qədər təkrarlayır. İçəridəki bloklar dövrün gövdəsidir; bir icra iterasiyadır. Dövrlər proqramları qısa və asan dəyişdirilən edir: 4 dəfə × (100 addım, 90° dön) kvadrat çəkir, n bərabər tərəfli istənilən fiqur üçün dönmə 360° ÷ n-dir. Səhvlər baqdır; onları tapıb düzəltmək sazlamadır.
## revision
- Dövr nədir.
- təkrarla, həmişə, ... olana qədər təkrarla.
- Fiqurların çəkilməsi.
- Sazlama.
## practice
Üçbucaq çəkmək üçün dövr neçə dəfə təkrarlanmalıdır? :: **3 dəfə.**
Altıbucaq üçün sprayt neçə dərəcə dönür? :: **360 ÷ 6 = 60 dərəcə.**
Dövrlə yenidən yaz: əl çal, əl çal, əl çal, əl çal, əl çal. :: **5 dəfə təkrarla × (əl çal)**
Daim işləyən oyun üçün hansı dövr ən uyğundur? :: **həmişə**
## mcq
Dövr nə üçün işlədilir? | blokları silmək | *əmrləri təkrarlamaq | yalnız rəngi dəyişmək | proqramı dayandırmaq || Təkrar.
Kvadrat çəkmək üçün təkrarlayırıq… | 3 dəfə | *4 dəfə | 5 dəfə | 6 dəfə || 4 tərəf.
Dövrün içindəki bloklar… | spraytdır | *dövrün gövdəsidir | səhnədir | kostyumdur || Gövdə.
Üçbucaq üçün dönmə… | 60° | *120° | 90° | 180° || 360 ÷ 3.
## written
Tərəfləri 50 addım olan altıbucaq çəkən dövrlü proqram yaz. :: **yaşıl bayraq klikləndikdə → qələmi endir → 6 dəfə təkrarla × (50 addım hərəkət et, 60 dərəcə dön)**
Baqı tap: 4 dəfə təkrarla × (100 addım hərəkət et), 90 dərəcə dön. :: **Dönmə dövrdən kənardadır, ona görə sprayt 400 addımlıq düz xətt çəkir. Dönməni dövrün içinə keçirmək lazımdır.**
## assessment
Hansı blok «Dayan» basılana qədər təkrarlayır? | 10 dəfə təkrarla | *həmişə | 10 addım hərəkət et | 15 dərəcə dön || Həmişə.
Dövr gövdəsinin bir icrası adlanır… | baq | *iterasiya | sprayt | kostyum || İterasiya.
5 dəfə × (20 addım hərəkət et) spraytı aparır… | 20 addım | *100 addım | 25 addım | 5 addım || 5 × 20.
Proqramdakı səhv adlanır… | dövr | *baq | blok | sprayt || Baq.
Dövrlər nə üçün lazımdır? | proqramı uzatmaq üçün | *proqramı qısa və aydın etmək üçün | kompüteri yavaşıtmaq üçün | spraytı silmək üçün || Qısa.
«kənara toxunana qədər təkrarla» nə vaxt dayanır? | bayraq kliklənəndə | *sprayt kənara toxunanda | 10 saniyə keçəndə | rəng dəyişəndə || Qədər.
## sources
- Scratch (MIT Media Lab) — «Başlanğıc» və «Qələm» genişlənməsi.
- Code.org — «Course C/D: Loops».
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 4-cü sinif.
