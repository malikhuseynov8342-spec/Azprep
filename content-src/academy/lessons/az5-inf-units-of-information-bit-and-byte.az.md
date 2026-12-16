@title İnformasiya vahidləri: bit və bayt
@level 5-ci sinif · İnformatika · İnformasiya və kompüterlər
## intro
Telefonun «Yaddaş: 64 GB» yazır, bir foto «3 MB», mesaj isə cəmi bir neçə yüz baytdır. Bu hərflər nə deməkdir? Kompüterlər hər şeyi — mətnləri, şəkilləri, musiqini, oyunları — cəmi iki simvoldan ibarət uzun ardıcıllıqlar şəklində saxlayır: **0** və **1**. Bu dərsdə **bit** və **baytın** nə olduğunu, daha böyük vahidlərin necə yarandığını və faylların və qurğuların həcmini necə müqayisə etməyi öyrənəcəksən.
## objectives
- Kompüterin informasiyanı 0 və 1 ilə necə təsvir etdiyini izah etmək.
- Bit və bayta tərif vermək.
- KB, MB, GB və TB vahidlərini adlandırmaq və bir-birinə çevirmək.
- n bitlə neçə qiymətin kodlaşdırıla biləcəyini hesablamaq.
- Adi faylların həcmini qiymətləndirmək.
## explanation
**1. İkilik kod.** Kompüterin daxilində informasiya iki vəziyyəti olan elektrik siqnalları ilə saxlanılır: açıq/bağlı, yüksək/aşağı. Onları **1** və **0** kimi yazırlar. Yalnız iki simvoldan istifadə edən kod **ikilik kod** adlanır.

**2. Bit.** **Bit** (ingiliscə *binary digit* — ikilik rəqəm) informasiyanın ən kiçik vahididir: bir 0 və ya bir 1. Bir bit bir «hə/yox» sualına cavab verir.

**3. Neçə kombinasiya?**
- 1 bit → 2 qiymət (0, 1)
- 2 bit → 4 qiymət (00, 01, 10, 11)
- 3 bit → 8 qiymət
- **n bit → 2ⁿ qiymət**. 8 bit → 2⁸ = **256** qiymət.

**4. Bayt.** **1 bayt = 8 bit.** Baytda 256 müxtəlif qiymət olduğu üçün o, sadə əlifbanın bir simvolunu — hərfi, rəqəmi və ya işarəni kodlaşdırmağa kifayət edir. Məsələn, ASCII kodunda *A* hərfi 01000001-dir.

**5. Böyük vahidlər.** Məktəb informatikasında hər növbəti vahid **1024 dəfə** böyükdür (1024 = 2¹⁰):
- 1 kilobayt (KB) = 1024 bayt
- 1 meqabayt (MB) = 1024 KB
- 1 giqabayt (GB) = 1024 MB
- 1 terabayt (TB) = 1024 GB

**6. Vahidlərin çevrilməsi.**
- **Kiçik** vahidə — **vur**: 2 KB = 2 × 1024 = 2048 bayt.
- **Böyük** vahidə — **böl**: 3072 KB = 3072 : 1024 = 3 MB.
- Bit ↔ bayt: × 8 və ya : 8: 5 bayt = 40 bit.

**7. Tipik həcmlər.** Sadə mətnin bir səhifəsi — təxminən 2–4 KB; telefon fotosu — 2–5 MB; mahnı (MP3) — 3–8 MB; film — 1–4 GB; noutbuk diski — 256 GB–1 TB.
## concepts
- Kompüter ikilik koddan istifadə edir: 0 və 1.
- 1 bit — bir ikilik rəqəm.
- 1 bayt = 8 bit = 256 qiymət.
- KB → MB → GB → TB: hər dəfə ×1024.
- n bit 2ⁿ qiymət kodlaşdırır.
## terms
Bit :: informasiyanın ən kiçik vahidi: bir ikilik rəqəm, 0 və ya 1.
Bayt :: 8 bitdən ibarət qrup.
İkilik kod :: informasiyanı yalnız 0 və 1 ilə yazma üsulu.
Kilobayt :: 1024 bayt.
Meqabayt :: 1024 kilobayt.
Giqabayt :: 1024 meqabayt.
## definitions
İnformasiya vahidləri :: kompüterlərin saxladığı və ya ötürdüyü informasiyanın miqdarının ölçüləri: ən kiçiyi bitdir (bir ikilik rəqəm, 0 və ya 1); 8 bit baytı təşkil edir və 256 müxtəlif qiyməti, məsələn bir simvolu kodlaşdırmağa kifayət edir; daha böyük vahidlər kilobayt, meqabayt, giqabayt və terabaytdır, məktəb informatikasında hər biri əvvəlkindən 1024 dəfə böyükdür; kiçik vahidə çevirəndə vururlar, böyük vahidə çevirəndə bölürlər.
## steps
1. Başlanğıc və məqsəd vahidini müəyyən et.
2. Pilləkəndə addımları say: bit → bayt → KB → MB → GB → TB.
3. Aşağı (kiçiyə) — vur (bayt → bit üçün ×8, digər hallarda ×1024).
4. Yuxarı (böyüyə) — böl.
5. Cavabın ağlabatan olduğunu yoxla.
## examples
- 3 bayt = 3 × 8 = 24 bit.
- 4 MB = 4 × 1024 = 4096 KB.
- 2048 MB = 2048 : 1024 = 2 GB.
- 4 bit 2⁴ = 16 qiymət kodlaşdırır.
- 64 GB-lıq telefon təxminən 64 × 1024 : 4 ≈ 16 000 dənə 4 MB-lıq foto saxlayır.
## applications
Vahidləri bilmək telefon və ya fləş-kart seçməyə, faylın e-poçtla göndərilə bilib-bilməyəcəyini anlamağa, internet sürətini (saniyədə **bitlə** ölçülür: 100 Mbit/s) başa düşməyə və qurğularda yer boşaltmağa kömək edir. Proqramçılar və mühəndislər fayl, şəkil və şəbəkələri layihələndirərkən bu biliklərdən istifadə edir.
## formulas
$$ 1 bayt = 8 bit || bayt
$$ 1 KB = 1024 bayt; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB || vahidlər
$$ N = 2ⁿ || n bitlə kodlaşdırılan qiymətlərin sayı
## diagram
<figure><svg viewBox="0 0 540 250" role="img" aria-label="İnformasiya vahidlərinin pilləkəni: bit, bayt (8 bit), kilobayt, meqabayt, giqabayt, terabayt — hər biri 1024 dəfə böyük, tipik nümunələrlə" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">İnformasiya vahidləri</text><rect x="20" y="164" width="72" height="46" rx="7" fill="#a9a294" fill-opacity="0.2" stroke="#a9a294"/><text x="56" y="186" text-anchor="middle" fill="#a9a294" font-weight="bold" font-size="13">bit</text><text x="56" y="202" text-anchor="middle" fill="#e8e2d4" font-size="10">0 və ya 1</text><text x="99" y="158" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×8</text><rect x="106" y="142" width="72" height="68" rx="7" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="142" y="164" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="13">bayt</text><text x="142" y="180" text-anchor="middle" fill="#e8e2d4" font-size="10">bir hərf</text><text x="185" y="136" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×1024</text><rect x="192" y="120" width="72" height="90" rx="7" fill="#7bbf6a" fill-opacity="0.2" stroke="#7bbf6a"/><text x="228" y="142" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="13">KB</text><text x="228" y="158" text-anchor="middle" fill="#e8e2d4" font-size="10">qısa mətn</text><text x="271" y="114" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×1024</text><rect x="278" y="98" width="72" height="112" rx="7" fill="#c8b07e" fill-opacity="0.2" stroke="#c8b07e"/><text x="314" y="120" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="13">MB</text><text x="314" y="136" text-anchor="middle" fill="#e8e2d4" font-size="10">foto, mahnı</text><text x="357" y="92" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×1024</text><rect x="364" y="76" width="72" height="134" rx="7" fill="#ef3340" fill-opacity="0.2" stroke="#ef3340"/><text x="400" y="98" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="13">GB</text><text x="400" y="114" text-anchor="middle" fill="#e8e2d4" font-size="10">film</text><text x="443" y="70" text-anchor="middle" fill="#f4efe4" font-size="11" font-weight="bold">×1024</text><rect x="450" y="54" width="72" height="156" rx="7" fill="#c97fb0" fill-opacity="0.2" stroke="#c97fb0"/><text x="486" y="76" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="13">TB</text><text x="486" y="92" text-anchor="middle" fill="#e8e2d4" font-size="10">böyük disk</text><text x="270" y="236" text-anchor="middle" fill="#a9a294" font-size="11">bit → bayt ×8 · sonra hər pillə ×1024</text></svg><figcaption>1 bayt = 8 bit; hər növbəti vahid 1024 dəfə böyükdür (məktəb razılaşması).</figcaption></figure>
## mistakes
- 1 baytın 10 bit olduğunu düşünmək — 8 bitdir.
- Böyük vahidə çevirəndə vurmaq — bölmək lazımdır.
- Mbit (meqabit) ilə MB-ı (meqabayt) qarışdırmaq: 8 Mbit = 1 MB.
- 3 bitin 6 qiymət verdiyini düşünmək — 2³ = 8 qiymət verir.
- Boşluqların və durğu işarələrinin də simvol olduğunu unutmaq.
## memorize
- bit — 0 və ya 1.
- 1 bayt = 8 bit.
- ×1024: KB, MB, GB, TB.
- Kiçik vahidə — vur; böyüyə — böl.
- n bit → 2ⁿ qiymət.
## connections
Dərs **İnformasiya nədir?** (3-cü sinif) və **Fayllar və qovluqlar** (4-cü sinif, fayl həcmi) mövzularını inkişaf etdirir. Riyaziyyatda **Natural üstlü qüvvət** mövzusunu öyrənmisən — 2ⁿ və 2¹⁰ = 1024 ikinin qüvvətləridir. Sonra **Aparat və proqram təminatı** gəlir: bitlər harada saxlanılır və emal olunur.
## advanced
**1000, yoxsa 1024?** Beynəlxalq SI sistemində *kilo* 1000 deməkdir, ona görə yaddaş qurğusu istehsalçıları çox vaxt 1 GB = 1 000 000 000 bayt yazır. Qarışıqlıq olmasın deyə **KiB, MiB, GiB** (kibibayt, mebibayt, gibibayt) vahidləri dəqiq 1024-ün qüvvətlərini bildirir. Məktəb məsələlərində başqa cür deyilməyibsə, 1024 götürürük.

**Unicode-da hərflər.** Müasir kompüterlər Unicode-dan (çox vaxt UTF-8) istifadə edir: latın hərfləri 1 bayt, *ə, ş, ğ* hərfləri və ya kiril hərfləri isə 2 bayt, emojilər 4 bayt tutur.
## summary
Kompüterlər informasiyanı ikilik kodda — 0 və 1 ardıcıllıqlarında saxlayır. Bir ikilik rəqəm bitdir; 8 bit 256 qiyməti — bir simvol üçün kifayət qədər — kodlaşdıran baytı təşkil edir. Daha böyük vahidlər — KB, MB, GB, TB — məktəb informatikasında hər biri 1024 dəfə böyükdür. Kiçik vahidə çevirəndə vurur, böyüyə çevirəndə bölürük; n bitlə 2ⁿ müxtəlif qiymət kodlaşdırmaq olar.
## revision
- İkilik kod.
- Bit və bayt.
- Vahidlər pilləkəni.
- Çevirmə.
- 2ⁿ qaydası.
## practice
6 baytda neçə bit var? :: **48 bit.**
5 KB-ı bayta çevir. :: **5 × 1024 = 5120 bayt.**
4096 MB-ı GB-a çevir. :: **4 GB.**
5 bitlə neçə qiymət kodlaşdırmaq olar? :: **2⁵ = 32 qiymət.**
## mcq
1 bayt … bərabərdir. | 10 bitə | *8 bitə | 1024 bitə | 2 bitə || Bayt.
İnformasiyanın ən kiçik vahidi … | baytdır | *bitdir | kilobaytdır | meqabaytdır || Bit.
1 MB = ___ KB | 1000 | *1024 | 8 | 100 || MB.
3 bitlə neçə qiymət kodlaşdırmaq olar? | 3 | *8 | 6 | 9 || 2ⁿ.
## written
Fləş-kartın həcmi 8 GB-dır. Bu, neçə MB-dır? Həllini göstər. :: **8 × 1024 = 8192 MB.**
Baytla niyə 256 müxtəlif simvol kodlaşdırmaq olduğunu izah et. :: **Baytda 8 bit var; hər bitin 2 qiyməti var, deməli kombinasiyaların sayı 2⁸ = 256-dır.**
## assessment
Hansı ən böyükdür? | 1000 KB | *1 GB | 1000 bayt | 1 MB || Müqayisə.
KB-ı MB-a çevirmək üçün … | 1024-ə vurmaq lazımdır | *1024-ə bölmək lazımdır | 8-ə vurmaq lazımdır | 1024 əlavə etmək lazımdır || Çevirmə.
16 bit = ___ bayt | 8 | *2 | 16 | 128 || Bitdən bayta.
İkilik kod … istifadə edir. | 0–9 rəqəmlərindən | *yalnız 0 və 1-dən | hərflərdən | 0–7 rəqəmlərindən || İkilik.
Tipik telefon fotosu təxminən … | 3 baytdır | *3 MB-dır | 3 TB-dır | 3 bitdir || Həcmlər.
1 bayt neçə qiymət kodlaşdırır? | 8 | *256 | 1024 | 100 || Bayt qiymətləri.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 5-ci sinif.
- International Electrotechnical Commission — IEC 80000-13 (ikilik prefikslər).
- Khan Academy — «Bits and bytes».
