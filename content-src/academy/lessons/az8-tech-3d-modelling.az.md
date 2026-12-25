@title 3D modelləşdirmə
@level 8-ci sinif · Texnologiya · Mühəndisliyin əsasları
## intro
Yeni avtomobil, telefon istehsal edilməzdən və ya bina tikilməzdən əvvəl mühəndislər onu kompüterdə **3D model** kimi yaradırlar. Onu fırlatmaq, içinə baxmaq, hissələrin necə uyğunlaşdığını yoxlamaq və bir neçə kliklə ölçülərini dəyişmək olar. 3D printerlə ekrandakı model bir neçə saata real plastik əşyaya — açarlığa, telefon altlığına və ya robot üçün ehtiyat hissəsinə çevrilə bilər. Bu dərsdə üçölçülü fəzanın necə təsvir olunduğunu, hansı proqramlardan istifadə edildiyini, modellərin sadə fiqur və əməliyyatlardan necə qurulduğunu və modelin 3D çapa necə hazırlandığını öyrənəcəksən.
## objectives
- Üçölçülü fəzanı X, Y və Z oxları ilə təsvir etmək.
- 3D modelləşdirmə (CAD) proqramlarını adlandırmaq.
- Primitivlərdən və eskizlərdən modellər qurmaq.
- Çevirmələrdən və Bul əməliyyatlarından istifadə etmək.
- Modeli 3D çapa hazırlamaq.
## explanation
**1. Üçölçülü fəza.** **3D model** **eni, dərinliyi və hündürlüyü** olan obyektin rəqəmsal təsviridir. Onun vəziyyəti üç oxla təsvir olunur: **X** (sol–sağ), **Y** (irəli–geri) və **Z** (yuxarı–aşağı). Hazırlanacaq əşyalar üçün ölçülər adətən **millimetrlə** göstərilir.

**2. Proqramlar.** Texniki modellər üçün **CAD** (kompüterlə layihələndirmə) proqramlarından istifadə olunur: **Tinkercad** (sadə, brauzerdə, yeni başlayanlar üçün yaxşıdır), **Fusion 360**, **SolidWorks**, **FreeCAD**. **Blender** və oxşar proqramlar animasiya, oyunlar və incəsənət üçün istifadə olunur.

**3. Primitivlər.** Mürəkkəb obyektlər sadə fiqurlardan — **primitivlərdən** qurulur: **kub (paralelepiped), silindr, kürə, konus, piramida, tor**. Hər birinin dəyişdirilə bilən parametrləri var: uzunluq, en, hündürlük, radius.

**4. Çevirmələr.** **Yerdəyişmə** vəziyyəti dəyişir, **fırlatma** obyekti ox ətrafında döndərir, **miqyaslama** onu böyüdür və ya kiçildir (mütənasib və ya bir ox boyunca). **Düzləndirmə** və **şəbəkəyə bağlama** hissələri dəqiq yerləşdirməyə kömək edir; **surətçıxarma** və **güzgü əksi** vaxta qənaət edir.

**5. Əməliyyatlar.** **Sıxışdırıb çıxarma** — yastı **ikiölçülü eskiz** dartılaraq qalınlıq qazanır (ulduz həcmli ulduza çevrilir). **Fırlatma ilə cism** — profil ox ətrafında fırladılır (vaza və ya fincan). **Bul əməliyyatları** fiqurları birləşdirir: **birləşmə** onları birləşdirir, **çıxma** birini digərindən çıxır (**deşik** alınır), **kəsişmə** yalnız ümumi hissəni saxlayır. Tinkercad-da fiquru «deşik» etmək və kəsib çıxarmaq üçün qruplaşdırmaq olar.

**6. 3D çap.** Hazır model **STL** faylı kimi ixrac edilir. **Slayser** proqramı onu nazik **laylara** bölür və printer üçün təlimatlar yaradır. **FDM** printer plastik sapı (çox vaxt **PLA**) əridir və əşyanı lay-lay qurur. **Doldurma** daxili hissənin nə qədər sıx olacağını müəyyən edir; **dayaqlar** asılı qalan hissələri saxlayır. Modelin düz əsasının olduğunu, divarlarının çox nazik olmadığını və hissələrin bir-birinə uyğun gəldiyini yoxla.
## concepts
- X, Y, Z oxları; ölçülər millimetrlə.
- CAD proqramları: Tinkercad, Fusion 360; Blender.
- Primitivlər: kub, silindr, kürə, konus.
- Yerdəyişmə, fırlatma, miqyaslama; düzləndirmə, güzgü əksi.
- Sıxışdırma, fırlatma; birləşmə, çıxma, kəsişmə.
- STL, slayser, laylar, PLA, doldurma, dayaqlar.
## terms
3D model (3D model) :: obyektin üç ölçüdə rəqəmsal təsviri.
CAD (CAD) :: kompüterlə layihələndirmə — texniki çertyojlar və modellər yaratmaq üçün proqramlar.
Primitiv (primitive) :: kub, silindr və ya kürə kimi əsas üçölçülü fiqur.
Sıxışdırıb çıxarmaq (extrude) :: ikiölçülü eskizi ox boyunca dartaraq ona qalınlıq vermək.
Bul əməliyyatı (Boolean operation) :: fiqurların birləşmə, çıxma və ya kəsişmə ilə birləşdirilməsi.
STL faylı (STL file) :: çap üçün üçölçülü səthi təsvir edən geniş yayılmış fayl formatı.
## definitions
3D modelləşdirmə :: CAD və ya digər proqramlarla X, Y, Z fəzasında rəqəmsal üçölçülü obyekt yaratmaq; bu zaman primitivlər və eskizlər birləşdirilir, çevirmələr (yerdəyişmə, fırlatma, miqyaslama) və əməliyyatlarla (sıxışdırma, fırlatma, Bul birləşməsi, çıxması və kəsişməsi) dəyişdirilir, sonra model STL faylı kimi ixrac edilə, laylara bölünə və 3D printerdə hazırlana bilər.
## steps
1. İdeyanı ölçülərlə kağızda eskiz et.
2. Proqramı seç.
3. Əsas formaları primitivlərdən və ya eskizlərdən qur.
4. Hissələrin yerini dəyiş, fırlat və miqyasla.
5. Onları Bul əməliyyatları ilə birləşdir.
6. Ölçüləri yoxla, STL ixrac et və slayserdə çapa hazırla.
## examples
- Açarlıq: yastı silindr (40 × 40 × 3 mm), üstündə sıxışdırılmış hərflər, kiçik silindr-deşik.
- Telefon altlığı: bucaq altında birləşdirilmiş iki paralelepiped, yarıq çıxma ilə edilib.
- Fincan: şaquli ox ətrafında fırladılmış profil.
- Robot təkəri: mərkəzində mühərrik valı üçün deşik olan silindr.
- 20% doldurma ilə çap olunan model bütöv modeldən xeyli az plastik sərf edir.
## applications
3D modelləşdirmə mühəndislikdə, memarlıqda, məhsul dizaynında, tibbdə (protezlər), oyunlarda, kinoda, animasiyada, arxeologiyada (bərpa) və məktəb layihələrində istifadə olunur.
## formulas
$$ primitivlər + çevirmələr + Bul əməliyyatları → model || modelin qurulması
$$ model → STL → slayser → laylar → 3D çap || çap ardıcıllığı
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Fəza: üç ox X, Y və Z; en, dərinlik və hündürlük; ölçülər millimetrlə. Proqramlar: Tinkercad, Fusion 360, Blender kimi CAD proqramları. Primitivlər: kub, silindr, kürə, konus. Çevirmələr: yerdəyişmə, fırlatma, miqyaslama. Əməliyyatlar: ikiölçülü eskizin sıxışdırılıb çıxarılması; fırlatma ilə cism; Bul əməliyyatları birləşmə, çıxma və kəsişmə. Nəticə: STL faylının ixracı; slayser layları hazırlayır; 3D printer PLA plastiki ilə çap edir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">3D modelləşdirmə</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Fəza</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">X, Y, Z oxları</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">en, dərinlik, hündürlük</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">millimetr</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Proqramlar</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">CAD</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Tinkercad</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">Fusion 360, Blender</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Primitivlər</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">kub</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">silindr, kürə</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">konus</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Çevirmələr</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yerdəyişmə</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">fırlatma</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">miqyaslama</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Əməliyyatlar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sıxışdırma</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">fırlatma</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">Bul əməliyyatları</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Nəticə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">STL faylı</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">slayser: laylar</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">3D printer, PLA</text></svg><figcaption>3D modelləşdirmədə obyekt X, Y, Z fəzasında primitivlərdən və eskizlərdən qurulur, çevirmələr və Bul əməliyyatları ilə dəyişdirilir, sonra STL kimi ixrac edilir və lay-lay çap olunur.</figcaption></figure>
## mistakes
- Vahidləri unudub modeli 10 dəfə böyük və ya kiçik etmək.
- Hissələri birləşdirmək əvəzinə «havada» qoymaq.
- Çap üçün çox nazik divarlar etmək.
- Asılı hissələri dayaqsız layihələndirmək.
- Deşiyi fiqurla qruplaşdırmamaq, bu zaman heç nə kəsilmir.
## memorize
- X, Y, Z — en, dərinlik, hündürlük.
- Primitivlər — əsas fiqurlar.
- Sıxışdırma — 2D-dən 3D-yə.
- Çıxma — deşik açır.
- STL → slayser → printer.
## connections
Dərs 7-ci sinfin **Texniki çertyoj** və **Layihə işi** mövzularına, həmçinin **Mexanizmlər və dişli çarxlar** və **Robototexnikaya giriş** mövzularına əsaslanır.
## advanced
**Parametrik modelləşdirmə.** Fusion 360 kimi proqramlarda ölçülər parametrdir: bir ədədi dəyiş, bütün model yenilənsin.

**Buraxılış.** Bir-birinə keçməli olan hissələrə kiçik boşluq lazımdır (çap olunan hissələr üçün təxminən 0,2–0,3 mm).
## summary
3D model eni, dərinliyi və hündürlüyü olan rəqəmsal obyektdir, onun vəziyyətini X, Y və Z oxları müəyyən edir, ölçülər adətən millimetrlə verilir. Texniki modellər üçün Tinkercad və Fusion 360 kimi CAD proqramlarından, animasiya və incəsənət üçün isə Blender-dən istifadə olunur. Modellər primitivlərdən — kub, silindr, kürə, konusdan və ikiölçülü eskizlərdən qurulur. Çevirmələr hissələrin yerini dəyişir, fırladır və miqyaslayır. Sıxışdırma eskizə qalınlıq verir, fırlatma profili döndərir, Bul əməliyyatları isə fiqurları birləşdirir (birləşmə), deşik açır (çıxma) və ya ümumi hissəni saxlayır (kəsişmə). Çap üçün model STL kimi ixrac edilir, laylara bölünür və çox vaxt seçilmiş doldurma və dayaqlarla PLA plastiki ilə çap olunur.
## revision
- Üçölçülü fəza.
- Proqramlar.
- Primitivlər.
- Çevirmələr.
- Əməliyyatlar.
- 3D çap.
## practice
Adətən hansı ox hündürlüyü göstərir? :: **Z oxu.**
Tirdə deşik necə açılır? :: **«Deşik» rejimində silindr (çıxma) qoyub onu tirlə qruplaşdırmaq lazımdır.**
Sıxışdırıb çıxarma nə edir? :: **Yastı ikiölçülü eskizə qalınlıq verərək onu həcmli fiqura çevirir.**
3D çap üçün adətən hansı fayl formatından istifadə olunur? :: **STL.**
## mcq
Fincanı ən asan … ilə etmək olar. | birləşmə | *fırlatma | kəsişmə | miqyaslama || Fırlatma.
İki fiquru birləşdirmək … | çıxmadır | *birləşmədir | kəsişmədir | güzgü əksidir || Bul.
Modeli laylara bölən proqram … | brauzerdir | *slayserdir | renderdir | kompilyatordur || Çap.
Yeni başlayanlar üçün brauzerdə işləyən sadə CAD proqramı … | Excel | *Tinkercad | Word | Photoshop || Proqramlar.
## written
Sadə telefon altlığını necə modelləşdirəcəyini təsvir et. :: **Əsas tir və arxa tir düzəltmək, arxa tiri bucaq altında fırladıb onları birləşmə ilə birləşdirmək; telefon üçün yarığı «deşik» rejimindəki tirlə (çıxma) kəsmək; ölçüləri millimetrlə yoxlamaq və STL ixrac etmək.**
Birləşmə, çıxma və kəsişmə arasındakı fərqi izah et. :: **Birləşmə fiqurları bir fiqura birləşdirir; çıxma bir fiquru digərindən çıxır, deşik və ya kəsik yaradır; kəsişmə yalnız fiqurların üst-üstə düşdüyü həcmi saxlayır.**
## assessment
Üçölçülü fəzada vəziyyət … ilə təsvir olunur. | iki ox | *üç ox X, Y, Z | bir ox | dörd ox || Fəza.
Obyekti böyütmək … adlanır. | fırlatma | *miqyaslama | sıxışdırma | laylama || Çevirmə.
Doldurma … müəyyən edir. | rəngi | *daxili hissənin nə qədər sıx olacağını | faylın adını | ekranın ölçüsünü || Çap.
Asılı qalan hissələrə … lazımdır. | əlavə rəng | *dayaqlar | daha böyük fayl | daha az lay || Dayaqlar.
CAD … deməkdir. | kompüter incəsənəti nümayişi | *kompüterlə layihələndirmə | mərkəzi giriş diski | kodlaşdırılmış animasiya verilənləri || Termin.
Çap üçün geniş yayılmış plastik … | şüşə | *PLA | polad | ağac || Material.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Texnologiya dərsliyi, 8-ci sinif.
- Autodesk Tinkercad — Learning centre.
- Prusa Research — Basics of 3D printing.
