@title Addım-addım təlimatlar
@level 3-cü sinif · İnformatika · İnformasiya və alqoritmlər
## intro
Çayı necə dəmləmək olar? Suyu qaynat, fincana çay paketi qoy, suyu tök, gözlə, paketi çıxar. Addımları qarışdırsan — suyu qaynatmamış töksən — çay alınmaz! Düzgün ardıcıllıqla düzülmüş aydın addımlar siyahısına **alqoritm** deyilir. Kompüterlər və robotlar yalnız alqoritmin dediyini addım-addım edir. Bu dərsdə alqoritmlər tərtib edəcək, damalı sahədə robotu idarə edəcək və səhvləri («baq»ları) tapacaqsan.
## objectives
- Alqoritmin nə olduğunu izah etmək.
- Yaxşı alqoritmin xassələrini adlandırmaq: aydınlıq, ardıcıllıq, sonluluq.
- Gündəlik iş üçün alqoritm tərtib etmək.
- Damalı sahədə robotu əmrlərlə proqramlaşdırmaq.
- Alqoritmdə səhvi tapıb düzəltmək.
## explanation
**Alqoritm.** Alqoritm məqsədə aparan **aydın addımlar ardıcıllığıdır**. Bu söz IX əsr alimi **əl-Xarəzminin** adından gəlir.

**Onu kim yerinə yetirir?** Alqoritmi yerinə yetirən **icraçıdır**: insan, robot, kompüter. Kompüter ona deyiləni **dəqiq** edir — nə artıq, nə əskik.

**Yaxşı alqoritm:**
- **aydın** — hər addım yalnız bir cür başa düşülür («2 qaşıq şəkər qoy», «bir az şəkər qoy» yox);
- **ardıcıl** — addımlar düzgün sıra ilə gedir;
- **sonlu** — onun sonu var, məqsədə çatılır.

**Damalı sahədə robot.** Robotumuz üç əmri başa düşür: **irəli** (bir dama), **sola dön**, **sağa dön** (yerində düz bucaq qədər). Şəkildə robot yuxarı baxır və ulduza belə çatır: irəli, irəli, irəli, sağa dön, irəli, irəli, irəli, sağa dön, irəli.

**Başlanğıc və son.** Alqoritmin başlanğıcı və sonu var. Sxemlərdə (blok-sxemlərdə) onlar oval, addımlar isə düzbucaqlı ilə çəkilir.

**Səhvlər və sazlama.** Alqoritmdəki səhvə **baq** deyilir. Onu tapıb düzəltmək **sazlamadır**. Alqoritmi addım-addım yoxla və harada səhv getdiyinə bax.

**Təkrar.** Addımlar təkrarlanırsa, **3 dəfə təkrarla: irəli** yazmaq olar — bu, **dövrdür**.
## concepts
- Alqoritm = məqsədə aparan ardıcıl aydın addımlar.
- İcraçı = onu yerinə yetirən.
- Aydın, ardıcıl, sonlu.
- Əmrlər: irəli, sola dön, sağa dön.
- Baq → sazlama.
## terms
Alqoritm :: məqsədə aparan aydın addımlar ardıcıllığı.
İcraçı :: alqoritmi yerinə yetirən insan və ya maşın.
Əmr :: icraçının başa düşdüyü bir göstəriş.
Baq (səhv) :: alqoritmdə və ya proqramda səhv.
Dövr :: bir qrup addımın bir neçə dəfə təkrarlanması.
## definitions
Alqoritm :: icraçının (insan, robot və ya kompüter) məqsədə çatmaq üçün yerinə yetirdiyi sonlu, aydın və ardıcıl addımlar silsiləsidir; addımlar qarışıq və ya qeyri-aydın olsa, məqsədə çatılmır.
## steps
1. Məqsədi müəyyən et: nə edilməlidir?
2. Tapşırığı kiçik addımlara böl.
3. Addımları düzgün sıraya düz.
4. Hər addımı aydın et (yalnız bir məna).
5. Yoxla: onu robot kimi dəqiq yerinə yetir və səhvləri düzəlt.
## examples
- **Dişləri fırçalamaq:** fırçanı götür → pastanı sıx → 2 dəqiqə fırçala → ağzını yaxala → fırçanı yu.
- **Yolu keçmək:** keçiddə dayan → sola bax → sağa bax → yol boşdursa, keç.
- **Toxum əkmək:** dibçəyə torpaq tök → çuxur aç → toxumu qoy → üstünü ört → sula.
- **Robot:** irəli, irəli, sola dön, irəli — robot 2 dama yuxarı gedir, dönür və 1 dama sola gedir.
- **Baq:** «Ayaqqabını gey → corabı gey» — səhv ardıcıllıq!
## applications
Alqoritmlər hər yerdədir: reseptlər, oyuncaq yığmaq üçün təlimatlar, paltaryuyan maşının proqramları, svetoforlar, oyunlar, evə yol tapan xəritələr. Proqramçılar kompüter, telefon və robotların nə edəcəyini bilməsi üçün alqoritmlər yazır.
## formulas
$$ məqsəd → addımlar → ardıcıllıq → yoxlama || alqoritmin tərtibi
$$ aydın + ardıcıl + sonlu || yaxşı alqoritm
$$ 3 dəfə təkrarla: irəli = irəli, irəli, irəli || dövr
## diagram
<figure><svg viewBox="0 0 540 282" role="img" aria-label="5-ə 5 damalı sahədə robot proqramı yerinə yetirir: üç dəfə irəli, sağa dön, üç dəfə irəli, sağa dön, irəli — və ulduza çatır" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><defs><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#7bbf6a"/></marker></defs><path d="M30 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M74 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M118 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M162 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M206 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M250 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 30 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 74 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 118 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 162 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 206 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 250 H250" stroke="#a9a294" stroke-opacity="0.35"/><rect x="120" y="164" width="40" height="40" fill="#a9a294" fill-opacity="0.4"/><rect x="120" y="120" width="40" height="40" fill="#a9a294" fill-opacity="0.4"/><path d="M52.0 228.0 L52.0 184.0 L52.0 140.0 L52.0 96.0 L96.0 96.0 L140.0 96.0 L184.0 96.0 L184.0 140.0" fill="none" stroke="#7bbf6a" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#aa)"/><rect x="38.0" y="214.0" width="28" height="28" rx="6" fill="#5dade2"/><circle cx="46.0" cy="224.0" r="3" fill="#121212"/><circle cx="58.0" cy="224.0" r="3" fill="#121212"/><path d="M52.0 214.0 V206.0" stroke="#5dade2" stroke-width="2"/><path d="M46.0 234.0 H58.0" stroke="#121212" stroke-width="2"/><path d="M184.0 125.0 L188.0 135.0 L199.0 135.0 L190.0 142.0 L194.0 153.0 L184.0 146.0 L174.0 153.0 L178.0 142.0 L169.0 135.0 L180.0 135.0 Z" fill="#c8b07e"/><text x="300" y="44" fill="#c8b07e" font-size="13" font-weight="bold">Proqram</text><text x="300" y="68" fill="#a9a294" font-size="12">1.</text><text x="322" y="68" fill="#f4efe4" font-size="12.5">irəli</text><text x="300" y="88" fill="#a9a294" font-size="12">2.</text><text x="322" y="88" fill="#f4efe4" font-size="12.5">irəli</text><text x="300" y="108" fill="#a9a294" font-size="12">3.</text><text x="322" y="108" fill="#f4efe4" font-size="12.5">irəli</text><text x="300" y="128" fill="#a9a294" font-size="12">4.</text><text x="322" y="128" fill="#f4efe4" font-size="12.5">sağa dön</text><text x="300" y="148" fill="#a9a294" font-size="12">5.</text><text x="322" y="148" fill="#f4efe4" font-size="12.5">irəli</text><text x="300" y="168" fill="#a9a294" font-size="12">6.</text><text x="322" y="168" fill="#f4efe4" font-size="12.5">irəli</text><text x="300" y="188" fill="#a9a294" font-size="12">7.</text><text x="322" y="188" fill="#f4efe4" font-size="12.5">irəli</text><text x="300" y="208" fill="#a9a294" font-size="12">8.</text><text x="322" y="208" fill="#f4efe4" font-size="12.5">sağa dön</text><text x="300" y="228" fill="#a9a294" font-size="12">9.</text><text x="322" y="228" fill="#f4efe4" font-size="12.5">irəli</text><text x="270" y="274" text-anchor="middle" fill="#a9a294" font-size="12">Robot əvvəlcə yuxarı baxır və hər əmri dəqiq yerinə yetirir.</text></svg><figcaption>Robot üçün alqoritm.</figcaption></figure>
## mistakes
- Addımları səhv sıra ilə yazmaq: suyu qaynatmadan tökmək.
- Qeyri-aydın addımlar: «ora get», «bir az» — robot başa düşməz.
- Addımı buraxmaq: hərəkətdən əvvəl dönməyi unutmaq.
- Robotun sağını və solunu qarışdırmaq — robot hara baxırsa, ona görə dön.
- Sonu olmamaq: alqoritm heç dayanmır.
## memorize
- Alqoritm = ardıcıl aydın addımlar.
- İcraçı dəqiq yerinə yetirir.
- Aydın, ardıcıl, sonlu.
- Baq → sazlama.
## connections
Dərs **İnformasiya nədir?** mövzusuna əsaslanır — alqoritm informasiyanı necə emal etməyi deyir. Növbəti mövzu — **Qrafik redaktorda rəsm**. Dərs **Düz bucaq** (robot 90° dönür), riyaziyyatdakı **Əməllərin ardıcıllığı** (sıra vacibdir) və ingilis dilindəki **Yer bildirən önlüklər** mövzuları ilə bağlıdır.
## advanced
**Budaqlanma.** Bəzi alqoritmlər seçim edir: *yağış yağırsa, çətir götür; əks halda kepka götür.*

**Proqramlaşdırma dilləri.** Scratch və ya Python-da kompüterin icra edə biləcəyi alqoritmlər yazılır. Bütün dünyada uşaqlar Scratch kimi blok dillərində proqramlaşdırma öyrənir.
## summary
Alqoritm məqsədə aparan aydın addımlar ardıcıllığıdır; onu yerinə yetirən icraçıdır. Yaxşı alqoritm aydın, ardıcıl və sonlu olur. Damalı sahədəki robot «irəli», «sola dön» və «sağa dön» əmrlərini dəqiq yerinə yetirir, ona görə ardıcıllıq və hər addım vacibdir. Səhvə baq, onun düzəldilməsinə sazlama deyilir. Təkrarlanan addımları dövrlə yazmaq olar: 3 dəfə təkrarla irəli.
## revision
- Alqoritm nədir.
- Yaxşı alqoritmin xassələri.
- Robotun əmrləri.
- Səhvlər və dövrlər.
## practice
Sıraya düz: *yolu keç, sola bax, sağa bax, dayan.* :: **dayan → sola bax → sağa bax → yolu keç**
«Duz əlavə et» addımı aydındırmı? :: **Xeyr** — dəqiq de: «1 çay qaşığı duz əlavə et».
Dövrlə yaz: irəli, irəli, irəli, irəli. :: **4 dəfə təkrarla: irəli**
Səhvi tap: *ayaqqabını gey, corabı gey.* :: **Səhv ardıcıllıq** — əvvəl corab, sonra ayaqqabı.
## mcq
Alqoritm… | robotdur | *məqsədə aparan aydın addımlar ardıcıllığıdır | kompüter oyunudur | rəsmdir || Tərif.
Alqoritmi yerinə yetirən… | yalnız proqramçıdır | *icraçıdır | baqdır | dövrdür || İcraçı.
Hansı addım aydındır? | Bir az şəkər qoy. | Ora get. | *Sağa dön. | Yaxşı et. || Aydınlıq.
Alqoritmdəki səhv … adlanır. | dövr | *baq | əmr | məqsəd || Baq.
## written
Əl yumaq üçün alqoritm (5 addım) tərtib et. :: Məsələn: **1) Suyu aç. 2) Əllərini islat. 3) Sabunla və 20 saniyə ov. 4) Yaxala. 5) Suyu bağla və əllərini qurula.**
Robot yuxarı baxır. 2 dama yuxarı, sonra 1 dama sağa getməsi üçün əmrləri yaz. :: **irəli, irəli, sağa dön, irəli**
## assessment
Yaxşı alqoritm … olmalıdır. | uzun | *aydın, ardıcıl və sonlu | gizli | rəngli || Xassələr.
«Alqoritm» sözü … adından gəlir. | Nyutonun | *əl-Xarəzminin | Pifaqorun | Nizaminin || Tarix.
Robot sağa baxır. *Sola dön* əmrindən sonra o, … baxır. | aşağı | *yuxarı | sola | sağa || Dönmə.
*2 dəfə təkrarla: irəli, sağa dön* … deməkdir. | irəli, irəli, sağa dön | *irəli, sağa dön, irəli, sağa dön | sağa dön, sağa dön | irəli || Dövr.
Səhvləri tapıb düzəltmək… | dövrdür | *sazlamadır | kodlaşdırmadır | rəsmdir || Sazlama.
Hansı alqoritm DEYİL? | resept | yığma təlimatı | marşrut planı | *pişiyin şəkli || Addımlar deyil.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi, ümumi təhsil kurikulumu, İnformatika, 3-cü sinif.
- Britannica — «algorithm»; «al-Khwarizmi».
- Code.org — CS Fundamentals: algorithms, sequencing and debugging.
