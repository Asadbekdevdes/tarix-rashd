// Telegram Web App ni tayyorlash
if (window.Telegram && window.Telegram.WebApp) {
  window.Telegram.WebApp.ready();
  window.Telegram.WebApp.expand();
}
const SHARED_33_35_OPTIONS = [
  "A) Vestminster statuti",
  "B) Versal shartnomasi",
  "C) Antikomintern pakti",
  "D) Myunxen kelishuvi",
  "E) \"Daues rejasi\"",
  "F) Brest-Litovsk sulhi",
];

const RASCH_SHARED_33_35_OPTIONS = [
  "A) Panamerika konferensiyasi",
  "B) Lozanna shartnomasi",
  "C) Tehron konferensiyasi",
  "D) Vashington konferensiyasi",
  "E) Yalta konferensiyasi",
  "F) Potsdam konferensiyasi",
];

// 15 ta o'quvchi uchun individual login va parollar (parol: leo123)
const ALLOWED_USERS = [
  { login: "islomjon", password: "leo123", name: "Muhammadjonov Islomjon" },
  { login: "temurmalik", password: "leo123", name: "Sharifjonov Temurmalik" },
  { login: "maxsudjon", password: "leo123", name: "Mahmudjonov Maxsudjon" },
  { login: "shohruh", password: "leo123", name: "Zokirjonov Shohruh" },
  { login: "muhammadali", password: "leo123", name: "Mirzaabdullayev Muhammadali" },
  { login: "doniyor", password: "leo123", name: "Rahimjonov Doniyor" },
  { login: "bahromjon", password: "leo123", name: "Bahromjon" },
  { login: "asadbek", password: "leo123", name: "Asadbek" },
  { login: "nilufar", password: "leo123", name: "Nilufar" },
  { login: "ruxsora", password: "leo123", name: "Abdulxafizova Ruxsora" },
  { login: "dildora", password: "leo123", name: "Naziraliyeva Dildora" },
  { login: "mubina", password: "leo123", name: "Qosimova Mubina" },
  { login: "mushtariy", password: "leo123", name: "Abdulazizova Mushtariy" },
  { login: "muslima", password: "leo123", name: "Artikxajayeva Muslima" },
  { login: "mushtariybonu", password: "leo123", name: "Mirzamahmudova Mushtariy" },
  { login: "luckyboy", password: "leo123", name: "Olimjonov Asadbek" },
];

let currentUser = null;

// Test yo'riqnomasiga mos baholash qoidalari (jami 55 xom ball)
const SCORING_RULES = {
  closedMax: 32,     // 1-32: 1 ball/savol
  matchingMax: 3,    // 33-35: 1 ball/savol
  openMax: 20,       // 36-45: a va b alohida (1 + 1 = 2 ball/savol)
  get totalMax() {
    return this.closedMax + this.matchingMax + this.openMax;
  },
};

const CLOSED_KEYS = {
  1: "A", 2: "B", 3: "D", 4: "C", 5: "C", 6: "A", 7: "A", 8: "C",
  9: "A", 10: "D", 11: "D", 12: "B", 13: "D", 14: "A", 15: "B", 16: "A",
  17: "A", 18: "D", 19: "C", 20: "C", 21: "B", 22: "D", 23: "A", 24: "C",
  25: "C", 26: "B", 27: "D", 28: "B", 29: "D", 30: "C", 31: "B", 32: "B",
  // Attestatsiya namuna kalitlari
  101: "A",
  102: "A",
};

const MATCHING_KEYS = {
  33: "A",
  34: "C",
  35: "E",
};

const OPEN_KEYS = {
  36: { a: ["vratislav ii"], b: ["grigoriy vii"] },
  37: { a: ["bagrationlar"], b: ["aleksandr i"] },
  38: { a: ["parij tinchlik konferensiyasi", "parij konferensiyasi"], b: ["vudro vilson"] },
  39: { a: ["chju yuanchjan"], b: ["yunle", "chju di", "yunle (chju di)"] },
  40: { a: ["mo'g'uliston", "moguliston", "mo‘g‘uliston"], b: ["ilono'tdi darasi", "ilono'tdi", "jizzax yaqinidagi ilono'tdi darasi", "ilono‘tdi darasi (jizzax yaqinida)"] },
  41: { a: ["lindon jonson"], b: ["buyuk jamiyat"] },
  42: { a: ["ernazarbiy", "ernazar maqsutov", "ernazarbiy (ernazar maqsutov)"], b: ["yekaterina ii"] },
  43: { a: ["orenburg-toshkent temir yo'li", "orenburg–toshkent temir yo'li", "orenburg toshkent temir yo'li"], b: ["nikolay ii"] },
  44: { a: ["vladimir"], b: ["avliyo sofiya ibodatxonasi", "ayo sofiya", "avliyo sofiya"] },
  45: { a: ["aleksandriya esxata"], b: ["spitaman"] },
};

// 1-variant.docx tartibiga moslashtirilgan kalitlar (26: Sharof Rashidov, 27: yer-suv islohoti)
const RASCH_CLOSED_KEYS = {
  1: "C", 2: "C", 3: "A", 4: "D", 5: "D", 6: "B", 7: "D", 8: "B",
  9: "D", 10: "C", 11: "B", 12: "C", 13: "A", 14: "A", 15: "B", 16: "B",
  17: "B", 18: "D", 19: "A", 20: "C", 21: "B", 22: "D", 23: "D", 24: "A",
  25: "B", 26: "C", 27: "A", 28: "D", 29: "B", 30: "A", 31: "A", 32: "B",
};

const RASCH_MATCHING_KEYS = {
  33: "A",
  34: "B",
  35: "F",
};

const RASCH_OPEN_KEYS = {
  36: { a: ["genrix v"], b: ["lankasterlar"] },
  37: { a: ["oltin orda"], b: ["oq orda"] },
  38: { a: ["anton dreksler"], b: ["pivo isyoni"] },
  39: { a: ["ma'mun ibn ma'mun", "mamun ibn mamun"], b: ["oltuntosh"] },
  40: { a: ["usmon xoja"], b: ["porso xojayev"] },
  41: { a: ["yazid ii"], b: ["said al-harashiy", "said al harashiy"] },
  42: { a: ["xojand"], b: ["qatvon"] },
  43: { a: ["skobelev"], b: ["n. veryovkin-roxalskiy", "veryovkin-roxalskiy", "n veryovkin roxalskiy"] },
  44: { a: ["mirkomil mirsharopov"], b: ["maykop"] },
  45: { a: ["muqanna"], b: ["hamid olimjon"] },
};

// === 2-VARIANT (RASCH MOCK TEST) ===
const RASCH_V2_SHARED_33_35_OPTIONS = [
  "A) 1989-yili o‘tkazilgan prezidentlik saylovlarida Xristian-demokratik partiyasi (XDP) yetakchisi Patrisio Eyvin g‘olib chiqdi.",
  "B) 1989-yili \"Birdamlik\" harakati vakillari hokimiyatga keldi.",
  "C) 1992-yilgi saylovlarda demokratik lider – Sali Berisha prezident etib saylandi.",
  "D) 1990-yildan bosh vazir lavozimini boshqa bir tajribali siyosatchi – Sulaymon Demirel egalladi.",
  "E) 1975-yili qirol Xuan Karlos I taxtga o‘tirdi va davlat boshlig‘i lavozimini egalladi.",
  "F) 1946-yili Amir Abdulloh I ibn Husayn mamlakat podshohi (maliki) bo‘ldi.",
];

const RASCH_V2_CLOSED_KEYS = {
  1: "B", 2: "A", 3: "B", 4: "C", 5: "B", 6: "A", 7: "D", 8: "D",
  9: "D", 10: "B", 11: "C", 12: "C", 13: "A", 14: "B", 15: "C", 16: "B",
  17: "A", 18: "A", 19: "C", 20: "C", 21: "D", 22: "B", 23: "C", 24: "B",
  25: "B", 26: "D", 27: "C", 28: "B", 29: "C", 30: "A", 31: "B", 32: "C",
};

const RASCH_V2_MATCHING_KEYS = {
  33: "A",
  34: "D",
  35: "F",
};

const RASCH_V2_OPEN_KEYS = {
  36: { a: ["xuloku", "huloku"], b: ["xubilay", "yuan"] },
  37: { a: ["yangi grenada"], b: ["xose san martin", "san martin"] },
  38: { a: ["xorazm"], b: ["choch", "shosh"] },
  39: { a: ["anzyus", "anzus"], b: ["seato"] },
  40: { a: ["qurama", "qurama uyezdi"], b: ["mixail fyodorovich romanov", "mixail romanov"] },
  41: { a: ["sh de goll", "sh. de goll", "sharl de goll", "de goll"], b: ["i b tito", "i.b.tito", "iosip broz tito", "tito"] },
  42: { a: ["imomqulixon"], b: ["abulfayzxon"] },
  43: { a: ["misr"], b: ["anvar sadat"] },
  44: { a: ["belorussiya", "belarus"], b: ["florens naytingeyl"] },
  45: { a: ["antonio de spinola", "spinola"], b: ["mariu suaresh", "suares"] },
};

const RASCH_V2_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi dunyo", type: "single", text: "Quyidagilar orasidan nomuvofiqlikka yo‘l qo‘yilgan javobni aniqlang.", options: ["A) Leonid – Sparta davlati podshosi", "B) Demetriy – Afina davlati podshosi", "C) Doro III – Ahamoniylar davlati podshosi", "D) Mitridat I – Parfiya davlati hukmdori"] },
  { id: 2, section: "closed", topic: "Qadimgi Sharq hukmdorlari", type: "single", text: "Quyidagi hukmdorlar va ularga tegishli ma’lumotlar to‘g‘ri ko‘rsatilgan javoblarni aniqlang. 1) Chandragupta; 2) Antiox; 3) Demetriy. a) Mauriya davlatiga asos soldi; b) Mauriya davlati rivojlanishda yuksak taraqqiyotga erishdi; c) Salavkiylar davlatini 20 yildan ortiq boshqardi; d) Kushon davlatini 20 yildan ortiq boshqardi; e) Yunon-Baqtriya davlati eng katta sarhadlarga ega bo‘ldi; f) Yunon-Baqtriya davlatiga asos soldi.", options: ["A) 1-a, 2-c, 3-e", "B) 1-a, 2-d, 3-f", "C) 1-a, 2-c, 3-f", "D) 1-b, 2-c, 3-e"] },
  { id: 3, section: "closed", topic: "O'rta asrlar", type: "single", text: "O‘rta asrlarda: 1) Sharqiy slavyanlar xalqlari – beloruslar; 2) Janubiy slavyanlar xalqlari – bolgarlar; 3) G‘arbiy slavyanlar xalqlari – ? 4) Sharqiy Afrika xalqlari – ? a) polyaklar; b) serblar; c) tigre; d) tuareg; e) barbarlar.", options: ["A) 3 – b, 4 – e", "B) 3 – a, 4 – c", "C) 3 – a, 4 – d", "D) 3 – b, 4 – c"] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyida berilgan ma’lumotlar to‘g‘ri xronologik ketma-ketlikda berilgan javobni aniqlang. 1) Buyuk Britaniya Misr hukumatidan Suvaysh kanalining 45% aksiyasini sotib oldi; 2) Rossiya Xiva xonligini vassal davlatga aylantirdi; 3) Efiopiya—Sudan urush harakatlari boshlandi; 4) F. Lyofler bo‘g‘ma tug‘diruvchi mikrobni topdi; 5) Fransiyada Pensiya to‘g‘risida qonun qabul qilindi; 6) Xitoyning janubida \"Ikkinchi inqilob\" deb nomlangan isyon boshlandi.", options: ["A) 2, 1, 4, 3, 6, 5", "B) 2, 1, 3, 4, 5, 6", "C) 2, 1, 4, 3, 5, 6", "D) 2, 1, 4, 6, 3, 5"] },
  { id: 5, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. I. Duma; II. Eserlar; III. Kadetlar; IV. Delegat. Izohlar: a) Rossiya imperiyasining qonun chiqaruvchi hokimiyati, shahar dumasi – shaharning o‘zini o‘zi boshqarish organi; b) sotsial revolyutsionerlar nomidan olingan bo‘lib, ular sovetlar ichida dehqonlar manfaatini himoya qiluvchi guruh bo‘lgan; c) Rossiyada 1905-yilda tashkil topgan, konstitutsion-demokratik partiya a’zolari; d) biror tashkilot, jamoa tomonidan vakolatli qilib saylab yoki tayinlab yuborilgan vakil; e) hukumatning muhim hujjatni ko‘pchilik e’tiboriga yetkazuvchi bayonoti.", options: ["A) I – a; II – c; III – b; IV – d", "B) I – a; II – b; III – c; IV – d", "C) I – e; II – c; III – b; IV – d", "D) I – e; II – b; III – c; IV – d"] },
  { id: 6, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. I. Konservativ; II. Manifest; III. Muxolifat; IV. Monokultura. Izohlar: a) qarama-qarshi fikrda bo‘lgan, qarshi chiquvchi; b) hukumatning muhim voqea munosabati bilan xalqqa qilgan yozma murojaati, qonun kuchiga teng hujjat; c) vaqtincha, muayyan muddatga tuzilgan hukumat; d) eski tuzum tarafdorlari, islohotlar va o‘zgarishlarga qarshi turuvchilar; e) almashlab ekishga amal qilmagan holda dalada faqat bir xil ekinni muttasil yetishtirish.", options: ["A) I-d, II-b, III-a, IV-e", "B) I-d, II-c, III-b, IV-e", "C) I-d, II-e, III-c, IV-b", "D) I-d, II-c, III-b, IV-a"] },
  { id: 7, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang: AQShning 39-prezidenti. 1976-yili prezidentlik saylovlarida g‘alaba qozonadi. 1963–1967-yillarda Jorjiya shtati senatori, 1971–1975-yillarda Jorjiyaning 76-gubernatori bo‘lgan. 2002-yili Nobel Tinchlik mukofoti bilan taqdirlangan.", options: ["A) R. Nikson", "B) R. Reygen", "C) L. Jonson", "D) J. Karter"] },
  { id: 8, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang: 1897-yili tug‘ilgan. O‘zbeklardan birinchi bo‘lib 1931-yili professor unvoni berildi, 1939-yilda fizika-matematika fanlari doktori ilmiy darajasini oldi. 1943-yil 4-noyabrda tashkil etilgan O‘zbekiston SSR Fanlar akademiyasining ilk prezidenti etib saylangan.", options: ["A) Muxtor Ashrafiy", "B) Jalolxon Azizxonov", "C) Jo‘rol Tansiqboev", "D) T. Qori Niyoziy"] },
  { id: 9, section: "closed", topic: "Afrika tarixi", type: "single", text: "Tarixiy davlatni aniqlang: G‘arbiy Sudanda VIII asrda vujudga kelib, X asrda taraqqiyot cho‘qqisiga erishgan. Podshosi va zodagonlari oltin va tuz savdosidan katta foyda olgan. Marokash sultoni XI asrning ikkinchi yarmida bosib oladi.", options: ["A) Songai davlati", "B) Mali davlati", "C) Aksum davlati", "D) Gana davlati"] },
  { id: 10, section: "closed", topic: "O'rta asrlar", type: "single", text: "Tarixiy davlatni aniqlang: Bu davlat hukmdorlari amir dargohi va devonlar (vazirliklar)dan iborat boshqaruv tashkil etgan. Narshaxiyning yozishicha, davlat boshqaruvi asosan o‘nta devon orqali idora etilib, vazir devoni bosh boshqaruv mahkamasi hisoblangan.", options: ["A) Safforiylar davlati", "B) Somoniylar davlati", "C) Tohiriylar davlati", "D) Saljuqiylar davlati"] },
  { id: 11, section: "closed", topic: "Yangi tarix", type: "single", text: "XIX asrning so‘nggi choragida \"Jahon ustaxonasi\" nomini olgan Buyuk Britaniya iqtisodiy jihatdan orqada qolishiga sabab bo‘lgan omillarni aniqlang. 1) Kapitalning asosan chetga chiqarilishi; 2) Mayda tovarlar ishlab chiqarishning ko‘pligi; 3) Harbiy xarajatlarni ko‘paytirilganligi; 4) Yosh rivojlanayotgan davlatlar ingliz tovarlariga katta boj to‘lovlari joriy etganligi; 5) Mamlakatda anarxistik, shovinistik kuchlarning keskin faollashuvi; 6) Tashqi iqtisodiyotda Germaniyaga juda ko‘plab yon berishlar.", options: ["A) 1, 4, 6", "B) 2, 3, 5", "C) 1, 3, 4", "D) 2, 4, 6"] },
  { id: 12, section: "closed", topic: "O'rta Osiyo tarixi", type: "single", text: "Quyida berilgan ma’lumotlardan qaysi biri XX asrning birinchi yarmi O‘rta Osiyo davlatlari tarixi uchun xos?", options: ["A) Vose boshchiligidagi qo‘zg‘olonning boshlanishi", "B) Buxoro amirligi hududida dastlabki rus qishloqlarining vujudga kelishi", "C) Fayzulla Xo‘jayev rahbarligida «Inqilobchi yosh buxoroliklarning Turkistondagi markaziy byurosi»ning tuzilishi", "D) Kaspiyorti temiryo‘lining qurilishi"] },
  { id: 13, section: "closed", topic: "Xiva xonligi", type: "single", text: "Xiva xoni Abulg‘oziy Bahodirxonning davlatchilikni mustahkamlashga qaratilgan islohotlarini aniqlang. 1) Ayrim viloyatlar hokimligiga urug‘ boshliqlari tayinlash joriy qilindi; 2) bekor qilindi; 3) Amudaryoning quyi oqimida yashovchi aholini to‘rtta birlashmaga bo‘ldi; 4) yuqori oqimida yashovchi aholini to‘rtta birlashmaga bo‘ldi; 5) Har bir qabilaviy guruhga inoq tayinlanishi joriy qilindi; 6) bekor qilindi; 7) Urug‘larning yuqori tabaqasidan xonga maslahatchilik qiladigan kishilar guruhi ajratib olishi belgilandi; 8) bekor qilindi.", options: ["A) 1, 3, 5, 7", "B) 2, 4, 6, 8", "C) 1, 4, 5, 7", "D) 2, 3, 5, 8"] },
  { id: 14, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Mustaqil O‘zbekiston Respublikasi tarixida 1991-yil 18-noyabr kuni bo‘lib o‘tgan voqeani aniqlang.", options: ["A) \"O‘zbekiston Respublikasining Konstitutsiyasini qabul qilish to‘g‘risida\"gi qonun qabul qilindi", "B) \"O‘zbekiston Respublikasining davlat bayrog‘i to‘g‘risida\"gi qonunni qabul qildi", "C) \"O‘zbekistonning davlat ramzlari to‘g‘risida\" maxsus qaror qabul qildi", "D) Ilk bor O‘zbekiston Respublikasi Prezidentligiga muqobillik asosida saylov bo‘lib o‘tdi"] },
  { id: 15, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Mustaqil O‘zbekiston tarixiga oid yillar va ularning nomlanishi to‘g‘ri muvofiqlashtirilgan javobni aniqlang. 1) 1995-yil; 2) 1996-yil; 3) 2016-yil; 4) 2017-yil. a) Alisher Navoiy yili; b) Ahmad Yassaviy yili; c) Abu Ali Ibn Sino yili; d) Amir Temur yili; e) Keksalarni e’zozlash yili; f) Sog‘lom ona va bola yili; g) Xalq bilan muloqot va inson manfaatlari yili; h) Faol tadbirkorlik yili.", options: ["A) 1-a; 2-b; 3-g; 4-h", "B) 1-c; 2-d; 3-e; 4-h", "C) 1-b; 2-d; 3-f; 4-g", "D) 1-c; 2-d; 3-g; 4-h"] },
  { id: 16, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "O‘zbekiston Respublikasi Prezidentining 2016-yil oktabrdagi farmoyishiga muvofiq qaysi hududlarda erkin iqtisodiy zonalar tashkil etiladi? 1) \"Urgut\"; 2) \"Angren\"; 3) \"G‘ijduvon\"; 4) \"Chortoq\"; 5) \"Qo‘qon\"; 6) \"Hazorasp\".", options: ["A) 1, 2, 3, 4", "B) 1, 3, 5, 6", "C) 1, 2, 4, 5", "D) 1, 3, 4, 6"] },
  { id: 17, section: "closed", topic: "Xarita tahlili", type: "single", image: "images/v2_q17.png", text: "Quyidagi xaritada yulduzcha bilan ko‘rsatilgan davlat haqida to‘g‘ri ma’lumotlarni aniqlang. 1) XVI asr boshida ispanlar bostirib kirib qirg‘oq bo‘yi hududlarini bosib oladi; 2) 1510-yilda ispanlar bosib oladi; 3) XVI asrdan boshlab ispanlar va turklar qiziqish bildira boshlaydi; 4) XVI asrda yirik yanicharlar korpusi, harbiy kemalar, artilleriya keladi; 5) 1574-yilda Usmoniylar qo‘liga o‘tadi; 6) 1551-yilda Usmoniylar qo‘liga o‘tadi.", options: ["A) 3, 5", "B) 1, 6", "C) 3, 4", "D) 2, 4"] },
  { id: 18, section: "closed", topic: "Voqea va natija", type: "single", text: "Tarixiy voqea va uning natijasi o‘zaro mos berilgan qatorlarni aniqlang. 1) 1832-yilda A. Bryons missiyasi Buxoroga kelishi – Buyuk Britaniyaning Buxoroga ta’sirining kuchayishi; 2) 1877–1878-yillar Rossiya-Turkiya urushi – San-Stefano shartnomasi; 3) Qo‘qon taxtiga Olimxon o‘tirishi – \"Qipchoqlar qirg‘ini\"; 4) 1891-yilda Braziliyada Konstitutsiya qabul qilinishi – Respublika tuzumi; 5) Mutsixito imperatorlik tojini kiyishi – \"Meydzi islohotlari\"; 6) 1917-yil Antanta va Ruminiya shartnomasi – Ikkinchi jahon urushiga kirishi.", options: ["A) 1, 2, 4, 5", "B) 2, 3, 5, 6", "C) 1, 3, 4, 6", "D) 3, 4, 5, 6"] },
  { id: 19, section: "closed", topic: "Qiyosiy jadval", type: "single", text: "Davlat, voqea va asr to‘g‘ri ko‘rsatilgan qatorlarni aniqlang. 1) Fransiya – Hududining 1/3 qismi inglizlar qo‘liga o‘tdi (XV); 2) Somoniylar – Harbiy askarlar g‘alayoni ko‘tarildi (X); 3) Angliya – \"Sharafli inqilob\" (XVIII); 4) Eron – Shoh aksiinqilobiy to‘ntarish o‘tkazdi (XX); 5) Buxoro – Mir Arab madrasasi bunyod etildi (XVII); 6) Xiva – Xorazm maqomlari daxlsiz mulk deb e’lon qilindi (XIX).", options: ["A) 1, 3, 4", "B) 1, 3, 5", "C) 2, 4, 6", "D) 2, 4, 5"] },
  { id: 20, section: "closed", topic: "Eyler-Venn", type: "single", image: "images/v2_q20.png", text: "Muhammad Rahimxon I (I) va Olloqulixon (II) hamda umumiy jihatlar (III) ga mos Eyler-Venn diagrammasi javobini toping. a) Yirik zodagonlar va Orolbo‘yi o‘zbeklari qarshiligi sindiriladi; b) Arabxon va Muhammad Amin inoq madrasalari qaytadan quriladi; c) Xiva shahri atrofi mudofaa devori bilan o‘raladi; d) Mamlakatda nisbiy barqarorlik ta’minlanadi; e) Oliy Kengash ta’sis etiladi; f) Turkman va qoraqalpoqlarning qo‘zg‘olonlari bostiriladi; g) Ichan qal’ada keng ko‘lamli bunyodkorlik ishlari amalga oshiriladi; h) Davlat siyosiy jihatdan birlashtiriladi.", options: ["A) I – a, d, e; II – b, c, f; III – h", "B) I – b, d, e; II – a, f, h; III – c", "C) I – a, d, e; II – b, c, f; III – g", "D) I – a, c, e; II – b, d, f; III – h"] },
  { id: 21, section: "closed", topic: "Arxeologiya", type: "single", text: "Bronza davriga oid to‘g‘ri ko‘rsatilgan manzilgoh (yodgorlik) nomini aniqlang.", options: ["A) Zarautsoy", "B) Qoratepa", "C) Fayoztepa", "D) Zamonbobo"] },
  { id: 22, section: "closed", topic: "Yangi tarix", type: "single", text: "U. Gladston hukumati davrida amalga oshirilgan islohotlarni toping. 1) tred-yunionlarga o‘z huquqlarini sudda himoya qilish huquqi berildi; 2) ish tashlashlar o‘tkazilishiga ruxsat etildi; 3) 10 yoshdan kichik bolalarni ishga qabul qilish taqiqlandi; 4) Maktab islohoti o‘tkazildi; 5) haftada 54 soatlik ish vaqti belgilandi; 6) Parlamentga saylovlarning yashirin ovoz berish yo‘li bilan o‘tkazilishi joriy etildi.", options: ["A) 1, 3, 4, 5", "B) 1, 2, 4, 6", "C) 1, 2, 3, 6", "D) 1, 3, 4, 6"] },
  { id: 23, section: "closed", topic: "Jahon tarixi", type: "single", text: "XX asrning ikkinchi yarmi – XXI asr boshlarida Janubi-Sharqiy Osiyo mintaqasidagi qaysi davlatlar jadal modernizatsiyalashni amalga oshiradi? 1) Janubiy Koreya; 2) Bruney; 3) Nepal; 4) Tayvan; 5) Singapur; 6) Kambodja; 7) Gonkong.", options: ["A) 2, 3, 5, 6", "B) 1, 2, 4, 7", "C) 1, 4, 5, 7", "D) 2, 3, 4, 6"] },
  { id: 24, section: "closed", topic: "Buxoro xonligi", type: "single", text: "Ma’lum davrlarda Xorazm (Xiva xonligi)ni o‘ziga bo‘ysundirgan shayboniy Buxoro hukmdorlarini aniqlang: a) Ubaydullaxon; b) Abdullaxon II; c) Subxonqulixon; d) Ubaydullaxon II.", options: ["A) a, b, c", "B) a, b", "C) a, b, d", "D) a, c"] },
  { id: 25, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Islom Karimovning BMT Bosh Assambleyasidagi ilk ma’ruzasi (a) va Shavkat Mirziyoyevning BMT Bosh Assambleyasidagi ilk ma’ruzasi (b) bo‘lib o‘tgan yillarni aniqlang.", options: ["A) a – 1992-yil dekabr va b – 2016-yil oktyabr", "B) a – 1993-yil sentabr va b – 2017-yil sentabr", "C) a – 1993-yil noyabr va b – 2017-yil dekabr", "D) a – 1992-yil sentabr va b – 2018-yil sentabr"] },
  { id: 26, section: "closed", topic: "Jadidchilik", type: "single", text: "O‘rta Osiyoda taraqqiyparvarlar mutaassiblik, loqaydlik, qoloqlikka qarshi kurashda qaysi yo‘nalishlarni USTUVOR deb hisoblaganlar? 1) yangi usul maktablari tarmog‘ini kengaytirish; 2) o‘lkani boshqarish yuzasidan islohotlar o‘tkazish; 3) qobiliyatli yoshlarni chet elga o‘qishga yuborish; 4) mahalliy aholi huquqlarini kengaytirish; 5) ma’rifiy jamiyatlar, teatr truppalari tuzish, gazeta-jurnallar chop etish; 6) Davlat Dumasidan o‘rin ajratish.", options: ["A) 1, 4, 6", "B) 2, 3, 5", "C) 2, 4, 6", "D) 1, 3, 5"] },
  { id: 27, section: "closed", topic: "Qadimgi dunyo madaniyati", type: "single", text: "O‘zaro MUVOFIQLIK SAQLANMAGAN javobni aniqlang. I) Qadimgi Misr; II) Qadimgi Yunoniston; III) Mesopotamiya; IV) Qadimgi Rim. a) Sina; b) Yupiter; c) Demetra; d) Anubis; e) Shamash; f) Femida; g) Fortuna; h) Tot; i) Gefest. 1) marhumlar xudosi; 2) temirchilik xudosi; 3) dengiz xudosi; 4) oy ma’budi; 5) donishmandlik ma’budi; 6) taqdir ilohasi; 7) quyosh xudosi; 8) dehqonchilik ilohasi; 9) bahor va sevgi ilohasi.", options: ["A) I – d-1; II – i-2; III – a-4; IV – g-6", "B) I – d-1; II – i-2; III – e-7; IV – g-6", "C) I – f-5; II – d-8; III – i-4; IV – c-6", "D) I – d-1; II – i-5; III – a-4; IV – b-3"] },
  { id: 28, section: "closed", topic: "O'rta asrlar", type: "single", text: "XI asrning o‘rtalarida huquqshunoslik va falsafa fakultetlaridan iborat universitet ochilgan davlatni aniqlang.", options: ["A) Kiyev Rusi", "B) Vizantiya", "C) Fransiya", "D) Angliya"] },
  { id: 29, section: "closed", topic: "Fan tarixi", type: "single", text: "XII asrda boshqa tillarga tarjima qilingan asarlarni aniqlang. 1) \"Minerologiya\", 2) \"Geodeziya\", 3) \"Al-jabr val-muqobala\", 4) \"Samoviy harakatlar va umumiy ilmi nujum\", 5) \"Al-jome as-sahih\", 6) \"Baxt – saodatga erishuv haqida\", 7) \"Al-qonun fit-tib\".", options: ["A) 2, 5, 7", "B) 3, 4, 5", "C) 3, 4, 7", "D) 1, 4, 5"] },
  { id: 30, section: "closed", topic: "Allomalar", type: "single", text: "Muallif va ularning asarlari to‘g‘ri moslashtirilgan javobni aniqlang. 1. Muhammad Husayni Buxoriy; 2. Muhammad Hakimxon to‘ra ibn Ma’sumxon to‘ra; 3. Ubaydulloh Kahhol. a) \"Muntaxab ut-tavorix\"; b) \"Ko‘z kasalligiga doir asosiy kitob\"; c) \"Oy fazolarining tengligi haqida risola\"; d) \"Davolash bo‘yicha dastur\"; e) \"Majmuayi shoiron\"; f) \"Qibla tomonini topish ma’rifati\".", options: ["A) I – f; II – a; III – b", "B) I – d; II – f; III – a", "C) I – b; II – c; III – e", "D) I – c; II – b; III – a"] },
  { id: 31, section: "closed", topic: "Fan tarixi", type: "single", text: "Shaxslar va ularga tegishli ma’lumotlar to‘g‘ri moslashtirilgan javobni toping. 1. P.N. Yablochkov; 2. K. Eber; 3. U. Kurks. a) bo‘g‘ma mikrobini topdi; b) siyraklashtirilgan havodagi katod nurlarini kashf etdi; c) metall kesish jarayonini ilmiy tekshirishga asos soldi; d) ichterlama mikrobini topdi; e) yorug‘likning elektromagnit nazariyasini isbotladi; f) \"elektr shami\" lampasini ixtiro qildi.", options: ["A) 1-f, 2-d, 3-b", "B) 1-e, 2-a, 3-c", "C) 1-b, 2-a, 3-f", "D) 1-c, 2-b, 3-e"] },
  { id: 32, section: "closed", topic: "MDH", type: "single", text: "Quyidagi qaysi davlatlar 1991-yilda Mustaqil Davlatlar Hamdo‘stligiga a’zo bo‘lib KIRMAGAN? 1) Armaniston; 2) Gruziya; 3) Moldova; 4) Litva; 5) Latviya; 6) Ozarbayjon; 7) Estoniya.", options: ["A) 2, 4, 5, 7", "B) 1, 3, 6, 7", "C) 1, 4, 5, 7", "D) 2, 3, 5, 6"] },
  { id: 33, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Berilgan voqealardan qaysi biri Amerika davlatlaridan birining tarixida sodir bo‘lgan?", options: RASCH_V2_SHARED_33_35_OPTIONS },
  { id: 34, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea Turkiya davlati tarixiga oid?", options: RASCH_V2_SHARED_33_35_OPTIONS },
  { id: 35, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea Osiyo davlatlaridan birining tarixiga oid?", options: RASCH_V2_SHARED_33_35_OPTIONS },
  { id: 36, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Mo‘g‘ullar davlati XIII asr boshlarida (1206-yili) Chingizxon tomonidan asos solinadi.", labelA: "a) Eronni bo‘ysundirib, o‘z hukmronligini o‘rnatgan mo‘g‘ul hukmdorini yozing:", labelB: "b) Xitoyda mo‘g‘ullar tuzgan davlat / hukmdorni yozing:" },
  { id: 37, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1810-yili Lotin Amerikasidagi ispan mustamlakalarida ommaviy qo‘zg‘olonlar boshlandi.", labelA: "a) 1819-yili qaysi davlat Venesuela bilan birlashib, Buyuk Kolumbiya deb nomlangan?", labelB: "b) Argentinani kimning qo‘mondonligidagi inqilobiy qo‘shin ozod qilgan?" },
  { id: 38, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Ilk o‘rta asrlarda O‘rta Osiyo shaharlarida savdo-iqtisodiy hayot rivojlangan.", labelA: "a) Maqdisiy yozishicha qaysi hudud kamonlari Buyuk ipak yo‘lida eng mashhur bo‘lgan?", labelB: "b) Maqdisiy yozishicha qaysi hudud sopol idishlari eng mashhur va bebahosi bo‘lgan?" },
  { id: 39, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Ikkinchi jahon urushidan so‘ng \"Sovuq urush\" siyosiy keskinlikni oshiradi.", labelA: "a) 1951-yilda Avstraliya, Yangi Zelandiya va AQSh ishtirokida tuzilgan harbiy-siyosiy blok:", labelB: "b) 1954-yilda AQSh, Buyuk Britaniya, Fransiya va boshqalar ishtirokida tuzilgan blok:" },
  { id: 40, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1886-yili yangi \"Turkiston o‘lkasini boshqarish haqidagi NIZOM\" qabul qilinadi.", labelA: "a) Ushbu nizomga ko‘ra qaysi uyezd Toshkent uyezdi nomi bilan almashtirilgan?", labelB: "b) Ushbu \"NIZOM\"ni tasdiqlagan Rossiya imperatori sulolasining birinchi vakili:" },
  { id: 41, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Fashizmga qarshi kurashda milliy vatanparvarlik kuchlari katta rol o‘ynadi.", labelA: "a) \"Ozod Fransiya\" qarshilik harakatiga boshchilik qilgan general:", labelB: "b) Yugoslaviyaning ozodlik harakatiga boshchilik qilgan shaxs:" },
  { id: 42, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1601-yilda Buxoro xonligi tarixida yangi sulola – ashtarxoniylar sulolasi hukmronligi boshlandi.", labelA: "a) Qaysi hukmdor davrida Toshkent qozoqlardan qaytarib olinadi?", labelB: "b) Qaysi hukmdor davrida Nodirshoh Buxoroni vassal davlatga aylantirgan?" },
  { id: 43, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XX asrda ko‘plab radikal tashkilotlar vujudga kela boshlaydi.", labelA: "a) 1954-yili \"Musulmon birodarlar\" va \"Ozodlik tashkiloti\" to‘qnashuvi yuz bergan davlat:", labelB: "b) Bu davlatda 1970-yili prezidentlikka saylangan shaxs:" },
  { id: 44, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1941–1945-yillarda minglab o‘zbekistonliklar turli hududlar mudofaasida ishtirok etadilar.", labelA: "a) 1944-yilda qaysi davlatni ozod etishda Shodi Shoimov, Eson Jo‘raboyev jasorat ko‘rsatgan?", labelB: "b) Hamshira Rixsixon Mo‘minova sazovor bo‘lgan Xalqaro Qizil Xoch medali:" },
  { id: 45, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Portugaliyada XX asr oxiridagi siyosiy o‘zgarishlar.", labelA: "a) 1974-yili M. Kaetanu hukumati ag‘darilgach muvaqqat prezident bo‘lgan shaxs:", labelB: "b) 1986-yili Portugaliyada prezidentlik saylovlarida hokimiyatga kelgan shaxs:" },];
 

// 1-variant.docx asosidagi to'liq Rasch / Mock test savollari
const RASCH_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi Sharq", type: "single", text: "Hukmdor va u boshqargan davlat o‘zaro nomuvofiq berilgan javobni toping.", options: ["A) Xammurapi – Bobil podshosi", "B) Ashshurbanipal – Ossuriya podshosi", "C) Sargon I – Yangi Bobil podshosi", "D) Ramzes II – Misr fir’avni"] },
  { id: 2, section: "closed", topic: "Qadimgi Sharq hukmdorlari", type: "single", text: "Quyidagi hukmdorlarning faoliyati bilan bog‘liq ma’lumotlar to‘g‘ri ko‘rsatilgan javobni aniqlang. I. Tutmos III; II. Sargon I; III. Xammurapi. a) tarixda “Misr Napoleoni” deb atalgan; b) Akkad va Shumer shaharlarini o‘z hokimiyati ostida birlashtirgan; c) mil. avv. 1792–1750-yillarda hukmronlik qilgan; d) Falastin, Finikiya va Suriyani bo‘ysundirish yurishlarini davom ettirgan; e) qonunlari bilan tarixda nom qoldirgan; f) mil. avv. 2334–2279-yillarda hukmronlik qilgan.", options: ["A) I – a, d; II – b, f; III – c", "B) I – b, f; II – d; III – c, e", "C) I – a, d; II – b, f; III – c, e", "D) I – a, d; II – b, f; III – e"] },
  { id: 3, section: "closed", topic: "Qadimgi Yevropa", type: "single", text: "Franklar, burgundlar kabi german qabilalari qatoriga kiruvchi qabilalarni aniqlang.", options: ["A) Langobardlar, vestgotlar", "B) Xunnlar, vestgotlar", "C) Langobardlar, slavyanlar", "D) Xunnlar, slavyanlar"] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyidagi voqealarning to‘g‘ri xronologik ketma-ketligini aniqlang. 1) Xitoyda Gomindan partiyasi tuzildi; 2) Rossiyada birinchi inqilob boshlandi; 3) Birinchi jahon urushi boshlandi; 4) Xitoyda Sinxay inqilobi boshlandi; 5) Xitoyda “Ikkinchi inqilob” bo‘ldi; 6) Eronda Muhammad Alishoh taxtdan tushirildi.", options: ["A) 6, 2, 4, 1, 5, 3", "B) 2, 6, 1, 4, 5, 3", "C) 2, 4, 6, 1, 5, 3", "D) 2, 6, 4, 1, 5, 3"] },
  { id: 5, section: "closed", topic: "Iqtisodiy atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. 1. Iqtisodiy kon’yunktura; 2. Subsidiya; 3. Investitsiya; 4. Eksport; 5. Konvertatsiya. Izohlar: a) mahsulot, xizmat yoki kapitalni o‘z mamlakatidan tashqariga chiqarish; b) qimmatli qog‘ozlar, tovarlar, xomashyo, qimmatbaho metallar va valyutalar kabi aktivlarni sotish va sotib olish mumkin bo‘lgan savdo maydonchasi; c) pul harakati, foiz stavkalari, valyuta kursi, ish haqi, ishlab chiqarish va iste’mol dinamikasi bilan tavsiflanuvchi iqtisodiyot holati; d) milliy valyutaning amaldagi kurs bo‘yicha boshqa xorijiy valyutalarga erkin va cheklanmagan miqdorda almashtirilishi; e) davlat yoki muassasa tomonidan boshqa davlat, muassasa, shaxsga ko‘rsatiladigan moliyaviy yoki moddiy yordam; f) ma’lum xarajatlarni qoplash uchun qaytarib bermaslik sharti bilan beriladigan pul mablag‘i; g) iqtisodiyotning biron-bir sohasiga uzoq muddatli kapital kiritish.", options: ["A) I – c, II – e, III – g, IV – f, V – d", "B) I – c, II – e, III – f, IV – b, V – a", "C) I – b, II – c, III – d, IV – a, V – g", "D) I – c, II – e, III – g, IV – a, V – d"] },
  { id: 6, section: "closed", topic: "Siyosiy atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. I) Anarxizm; II) Avtarkiya; III) Separatizm; IV) Rezervatsiya; V) Segregatsiya. Izohlar: a) urushda ko‘rilgan zararni qoplash uchun yengilgan davlat tomonidan g‘olib davlatga to‘lanadigan tovon; b) ajralib chiqishga intilish; ittifoqchilardan birining ularning roziligisiz dushman bilan bitim tuzishi; c) har qanday hokimiyat va davlat tuzumini rad etuvchi ta’limot; d) xalqaro muammolarni hal qilishda ishtirok etishdan bosh tortish siyosati; e) aholini majburan irqiy guruhlarga bo‘lish; f) o‘z-o‘zini ta’minlashga asoslangan, tashqi iqtisodiy aloqalardan uzilgan biqiq xo‘jalik siyosati; g) tub joy aholisining omon qolgan qismini zo‘rlab joylashtirish uchun ajratilgan hudud.", options: ["A) I – c, II – d, III – b, IV – f, V – g", "B) I – c, II – f, III – b, IV – g, V – e", "C) I – c, II – f, III – d, IV – g, V – e", "D) I – a, II – f, III – d, IV – c, V – g"] },
  { id: 7, section: "closed", topic: "Yangi tarix", type: "single", text: "Tarixiy shaxsni aniqlang. Tokugava sulolasining oxirgi syoguni uning foydasiga hokimiyatdan voz kechdi; uning hukmronligi rasman “Meydzi” – ma’rifatli boshqaruv deb ataldi; shu davrda Yaponiyada modernizatsiya boshlandi.", options: ["A) Tokugava Yosinobu", "B) Komey", "C) Taysyo", "D) Mutsuxito"] },
  { id: 8, section: "closed", topic: "XX asr tarixi", type: "single", text: "Tarixiy shaxsni aniqlang. Bu sarkarda o‘ttiz yildan ortiq hokimiyatda turdi; Potsdam konferensiyasi uning hukumatini fashistik davlatlar yordamida hokimiyatga kelgani uchun qoraladi; shu sababli mamlakati BMTga qabul qilinmay, yakkalanib qoldi.", options: ["A) Antoniu Salazar", "B) Fransisko Franko", "C) Benito Mussolini", "D) Xuan Karlos I"] },
  { id: 9, section: "closed", topic: "O'rta asrlar", type: "single", text: "Tarixiy davlatni aniqlang. Bu davlat hukmdori turkman va qipchoqlarni bo‘ysundirgan, Sirdaryo etaklari va Mang‘ishloq yarimorolini egallagan; uning vorislari Elarslon, Sultonshoh va Takash bu siyosatni davom ettirgan.", options: ["A) Qoraxoniylar davlati", "B) Saljuqiylar davlati", "C) G‘aznaviylar davlati", "D) Xorazmshohlar (Anushteginiylar) davlati"] },
  { id: 10, section: "closed", topic: "Yevropa tarixi", type: "single", text: "Tarixiy davlatni aniqlang. 1834-yilda bu davlat boshchiligida bojxona ittifoqi (Zollverein) tuzildi; 1848-yilda poytaxtida barrikada janglari bo‘ldi; 1849-yilda uning qiroliga Frankfurt parlamenti imperator tojini taklif qildi.", options: ["A) Avstriya", "B) Bavariya", "C) Prussiya", "D) Sardiniya qirolligi"] },
  { id: 11, section: "closed", topic: "Turkiston tarixi", type: "single", text: "1886-yilda tasdiqlangan “Turkiston o‘lkasini idora qilish to‘g‘risidagi nizom” haqida to‘g‘ri hukmni aniqlang.", options: ["A) Zarafshon okrugi Farg‘ona viloyati tarkibiga kiritildi", "B) Turkiston yerlari, o‘rmonlari va yerosti qazilma boyliklari davlat mulki deb e’lon qilindi", "C) Qurama uyezdining nomi Xo‘jand uyezdi deb o‘zgartirildi", "D) nizomni imperator Aleksandr II tasdiqladi"] },
  { id: 12, section: "closed", topic: "Xronologiya", type: "single", text: "XIX asrda sodir bo‘lgan voqeani aniqlang.", options: ["A) Imomqulixon Toshkentni qozoqlardan ozod etdi", "B) Kebekxon pul islohotini o‘tkazdi", "C) Avliyootada Rossiyadan kelgan dehqonlarning birinchi manzilgohi paydo bo‘ldi", "D) Mahmud Torobiy qo‘zg‘oloni bo‘ldi"] },
  { id: 13, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "O‘zbekiston Respublikasi qachon BMTga a’zo bo‘ldi?", options: ["A) 1992-yil 2-martda", "B) 1991-yil 31-avgustda", "C) 1992-yil 8-dekabrda", "D) 2001-yil 15-iyunda"] },
  { id: 14, section: "closed", topic: "Xronologiya", type: "single", text: "Quyidagi voqealarning xronologik ketma-ketligini aniqlang. 1) Buxoroda shayboniylar sulolasi faoliyati tugab, hokimiyat ashtarxoniylarga o‘tdi; 2) Iskandarxon Buxoro xonligi taxtiga o‘tirdi; 3) Panipat jangidan so‘ng Boburiylar davlati tashkil topdi; 4) Abdullaxon II vafotidan so‘ng Abdulmo‘minxon taxtga o‘tirdi; 5) Ivan Grozniy Hojitarxon (Astraxan) xonligini bosib oldi; 6) Bobur Samarqandni uchinchi marta qo‘lga kiritdi.", options: ["A) 6, 3, 5, 2, 4, 1", "B) 6, 3, 2, 5, 4, 1", "C) 3, 6, 5, 2, 4, 1", "D) 6, 5, 3, 2, 1, 4"] },
  { id: 15, section: "closed", topic: "Xalqaro munosabatlar", type: "single", text: "Birinchi jahon urushidan keyin Millatlar Ligasi mandati bilan berilgan hududlar to‘g‘ri juftlangan javobni aniqlang.", options: ["A) Suriya va Livan – Buyuk Britaniya; Iroq – Fransiya", "B) Suriya va Livan – Fransiya; Iroq – Buyuk Britaniya", "C) Livan – Italiya; Iroq – Buyuk Britaniya", "D) Suriya – Fransiya; Iroq – Italiya"] },
  { id: 16, section: "closed", topic: "Madaniyat", type: "single", text: "XVII–XVIII asrlarda Xivada ijod qilgan usta xattotlar to‘g‘ri berilgan javobni aniqlang.", options: ["A) Muhammad Yusuf Roziy, Unsuriy, Farruxiy", "B) Muhammad Yusuf Roziy, Bobojon Sanoiy, Muhammad Rizo Oxund", "C) Bobojon Sanoiy, Hamadoniy, Utbiy", "D) Manuchehriy, Gardiziy, Muhammad Rizo Oxund"] },
  { id: 17, section: "closed", topic: "Turkiston tarixi", type: "single", text: "1868-yilda Urgut aholisining qarshiligini bostirish uchun K. P. Kaufman qo‘shin bilan yuborgan generalni aniqlang.", options: ["A) Chernyayev", "B) Abramov", "C) Romanovskiy", "D) Perovskiy"] },
  { id: 18, section: "closed", topic: "Xonliklar tarixi", type: "single", text: "Sherg‘oziyxon (1715–1727) davrida parokandaligi, ayniqsa, yaqqol namoyon bo‘lgan davlatni aniqlang.", options: ["A) Buxoro xonligi", "B) Qo‘qon xonligi", "C) Qozoq xonligi", "D) Xiva xonligi"] },
  { id: 19, section: "closed", topic: "Qadimgi Rim", type: "single", text: "Qadimgi Rimda savdo-sotiq va yig‘inlar o‘tkazilgan, 12 jadval qonunlari joylashtirilgan markaziy maydon qanday nomlangan?", options: ["A) forum", "B) agora", "C) akropol", "D) kolizey"] },
  { id: 20, section: "closed", topic: "Sanoat inqilobi", type: "single", text: "Quyida berilgan ixtirochilar va ularning ixtirolari to‘g‘ri moslashtirilgan javobni toping. 1) Jon Key; 2) J. Xargrivs; 3) J. Uatt; 4) R. Arkrayt. Ixtirolar: a) 1733-yilda to‘quv dastgohini ixtiro qilgan; b) 1765-yilda bir yo‘la 15–18 yigirgich ishlaydigan “Jenni” mexanik urchug‘ini ixtiro qilgan; c) 1785-yilda mexanik to‘quv dastgohini yaratgan; d) bug‘ mashinasini yaratgan (1769, takomillashgani 1784); e) 1769-yilda suv yigiruv mashinasiga patent olgan, “fabrikalar otasi”; f) 1767-yilda suv g‘ildiragi bilan harakatga keltiriladigan mashina yaratgan.", options: ["A) 1 – f, 2 – b, 3 – c, 4 – e", "B) 1 – a, 2 – b, 3 – d, 4 – f", "C) 1 – a, 2 – b, 3 – d, 4 – e", "D) 1 – a, 2 – e, 3 – c, 4 – b"] },
  { id: 21, section: "closed", topic: "Yangi tarix", type: "single", text: "1603-yilda qirolicha Yelizaveta I ning o‘limi bilan Angliyada qaysi sulola hukmronligi yakun topgan?", options: ["A) Styuartlar", "B) Tyudorlar", "C) Plantagenetlar", "D) Lankasterlar"] },
  { id: 22, section: "closed", topic: "Buyuk geografik kashfiyotlar", type: "single", text: "1498-yilda Vasko da Gama ekspeditsiyasiga Hindistonning Kalikut portiga yetib kelishda yordam bergan arab dengizchisini aniqlang.", options: ["A) Bartolomeu Diash", "B) Amerigo Vespuchchi", "C) Fernan Magellan", "D) Ahmad ibn Majid"] },
  { id: 23, section: "closed", topic: "Shaxslar va davlatlar", type: "single", text: "Tarixiy shaxs va uning faoliyati o‘zaro mos berilgan qatorlarni aniqlang. 1) Alptegin – G‘azna va Kobul viloyatlarini mustaqil idora etishga intilib, G‘aznaviylar davlatiga asos solgan; 2) Xammurapi – Ossuriya podsholigiga asos solgan; 3) Chandragupta I – guptalar sulolasiga asos solgan; 4) Qutbiddin Oybek – Dehli sultonligiga asos solgan; 5) Odoakr – Vizantiya imperiyasiga asos solgan; 6) Navuxodonosor II – uning davrida Yangi Bobil podsholigi ravnaq cho‘qqisiga erishgan; 7) Sarduri I – Urartu davlatiga asos solgan.", options: ["A) 1, 2, 3, 4, 6", "B) 1, 3, 5, 6, 7", "C) 2, 3, 4, 6, 7", "D) 1, 3, 4, 6, 7"] },
  { id: 24, section: "closed", topic: "Buxoro xonligi", type: "single", text: "Buxoro xonligida yer egaligining qaysi shakli davlatdan yer sotib olish orqali qaror topgan?", options: ["A) Mulki xolis", "B) Suyurg‘ol", "C) Vaqf", "D) Amlok"] },
  { id: 25, section: "closed", topic: "Buxoro xonligi", type: "single", text: "Buxoro xonligida xonning shaxsan o‘ziga tegishli “mulki xos” yerlaridan olingan daromad nimaga sarflangan?", options: ["A) qo‘shinni saqlash va qurol-yarog‘ xarajatlariga", "B) xonning xarajatlariga hamda vaqflarga xayr-ehson uchun", "C) davlat xazinasiga xiroj sifatida", "D) sug‘orish inshootlari qurilishiga"] },
  { id: 26, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang. Ikkinchi jahon urushi qatnashchisi bo‘lgan bu arbob 1949–1950-yillarda Yozuvchilar uyushmasi raisi bo‘lgan. U “Bo‘rondan kuchli”, “Qudratli to‘lqin”, “G‘oliblar” romanlari muallifi. 1950-yilda Oliy Kengash Rayosati raisi, 1959-yildan umrining oxirigacha O‘zbekiston KP MK birinchi kotibi bo‘lgan. Toshkent metropoliteni uning tashabbusi bilan qurilgan.", options: ["A) Usmon Yusupov", "B) Amin Niyozov", "C) Sharof Rashidov", "D) Inomjon Usmonxo‘jayev"] },
  { id: 27, section: "closed", topic: "Sovet davri", type: "single", text: "Turkistonda o‘tkazilgan yer-suv islohotining birinchi bosqichi nimalarga qaratilgan edi? 1) boy-quloq xo‘jaliklarini tugatish va ko‘chmanchi aholini o‘troq holatga o‘tkazishga; 2) vaqf yerlarini diniy muassasalarga qaytarib berishga; 3) katta yer egaligini yo‘qotib, yerlarni yersiz va kam yerli dehqonlar, batraklar, chorakorlar o‘rtasida mehnat normalari bo‘yicha taqsimlashga; 4) dehqon xo‘jaliklarini kolxozlarga birlashtirishga; 5) Rossiya imperiyasi mustamlakachilik siyosatining ayrim sarqitlarini tugatishga; 6) diniy yetakchilarning ta’sirini kuchaytirishga.", options: ["A) 1, 3, 5", "B) 1, 2, 3", "C) 3, 4, 5", "D) 1, 5, 6"] },
  { id: 28, section: "closed", topic: "Madaniyat", type: "single", text: "BMT binosi peshtoqiga yozilgan “Odam bolalari ibtidoda bir gavhardan bino bo‘lganligi tufayli yaxlit bir vujud kabidirlar...” degan so‘zlar muallifi va asarini aniqlang.", options: ["A) Jaloliddin Rumiy – “Masnaviyi ma’naviy”", "B) Amir Xusrav Dehlaviy – “Xamsa”", "C) Yusuf Xos Hojib – “Qutadg‘u bilig”", "D) Sa’diy Sheroziy – “Guliston”"] },
  { id: 29, section: "closed", topic: "Adabiyot", type: "single", text: "Quyida berilgan mualliflar va ularning asarlari to‘g‘ri moslashtirilgan javobni toping. 1) Kibriyo Qahhorova; 2) Piter Abrahams; 3) L. Tolstoy; 4) A. Chexov. Asarlar: a) “Olchazor”; b) “Bolalik”; c) “Chorak asr hamnafas”; d) “Qabrdagi gulchambar”; e) “Dengiz bo‘risi”; f) “Oqqush ko‘li”.", options: ["A) 1 – c, 2 – f, 3 – e, 4 – a", "B) 1 – c, 2 – d, 3 – b, 4 – a", "C) 1 – e, 2 – d, 3 – b, 4 – f", "D) 1 – c, 2 – d, 3 – e, 4 – f"] },
  { id: 30, section: "closed", topic: "Allomalar", type: "single", text: "Quyida berilgan mualliflar va ularning asarlari to‘g‘ri moslashtirilgan javobni toping. 1) Hakim at-Termiziy; 2) Mahmud Zamaxshariy; 3) Abu Ali ibn Sino; 4) Abu Nasr Forobiy. Asarlar: a) “Kitob haqiqat al-odamiya”; b) “Vorislik huquqi ilmi bo‘yicha mashq”; c) “Risolatun fi taqsim al-mavjudot”; d) “Fozil odamlar shahri”; e) “Saydana”; f) “Ihyou ulumid-din”.", options: ["A) 1 – a, 2 – b, 3 – c, 4 – d", "B) 1 – a, 2 – b, 3 – e, 4 – c", "C) 1 – f, 2 – b, 3 – c, 4 – d", "D) 1 – a, 2 – d, 3 – e, 4 – c"] },
  { id: 31, section: "closed", topic: "Jahon adabiyoti", type: "single", text: "Quyida berilgan mualliflar va ularning asarlari to‘g‘ri moslashtirilgan javobni toping. 1) Jek London; 2) Viktor Gyugo; 3) Bernard Shou; 4) Jyul Vern. Asarlar: a) “Mayor Barbara”; b) “Don Kixot”; c) “Kapitan Grant bolalari”; d) “Dengiz bo‘risi”; e) “Dahshatli yil”; f) “Romeo va Julyetta”.", options: ["A) 1 – d, 2 – e, 3 – a, 4 – c", "B) 1 – d, 2 – e, 3 – c, 4 – b", "C) 1 – e, 2 – a, 3 – b, 4 – c", "D) 1 – d, 2 – e, 3 – a, 4 – b"] },
  { id: 32, section: "closed", topic: "Fan tarixi", type: "single", text: "I. Nyutondan boshlangan mexanikaga asoslangan dunyoqarash inqirozga yuz tutdi. Bunga … kashf etilishi katta turtki bo‘ldi. Nuqtalar o‘rniga mos javobni toping.", options: ["A) bug‘ mashinasi va telegraf", "B) elektron va radioaktivlik", "C) gravitatsiya va optika qonunlari", "D) qon aylanish va hujayra"] },
  { id: 33, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea natijasida “Amerika respublikalari xalqaro ittifoqi” tuzilgan?", options: RASCH_SHARED_33_35_OPTIONS },
  { id: 34, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi shartnoma bilan Turkiyaning urushdan keyingi chegaralari belgilanib, mustaqilligi tan olindi?", options: RASCH_SHARED_33_35_OPTIONS },
  { id: 35, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Berilgan voqealardan eng keyin sodir bo‘lganini aniqlang.", options: RASCH_SHARED_33_35_OPTIONS },
  { id: 36, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1337–1453-yillarda Angliya va Fransiya o‘rtasida Yuz yillik urush bo‘ldi.", labelA: "a) 1415-yildagi Azenkur jangida g‘olib bo‘lgan Angliya qirolini yozing.", labelB: "b) U qaysi sulola vakili edi?" },
  { id: 37, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Jo‘ji ulusi ikki mustaqil davlatdan – o‘ng qanot va chap qanotdan iborat bo‘lgan.", labelA: "a) Xorazmning shimoliy qismi, Shimoliy Kavkaz, Bulg‘or yerlari, G‘arbiy Sibir va Qrim kirgan davlatni yozing.", labelB: "b) Sirdaryoning quyi oqimidan Sibirdagi Tuman degan joygacha bo‘lgan yerlar kirgan davlatni yozing." },
  { id: 38, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Birinchi jahon urushidan so‘ng Germaniyada natsistlar harakati vujudga keldi.", labelA: "a) 1919-yilda Germaniya natsional-sotsialistik ishchi partiyasiga asos solgan shaxsni yozing.", labelB: "b) 1923-yil noyabrda Myunxenda natsistlar ko‘targan isyon tarixga qanday nom bilan kirgan?" },
  { id: 39, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XI asr boshida Xorazm Ma’muniylari G‘aznaviylar bilan to‘qnashdi.", labelA: "a) 1017-yilda suiqasd qilinganidan so‘ng Mahmud G‘aznaviy Xorazmga yurish qilishiga sabab bo‘lgan Xorazmshohni yozing.", labelB: "b) Mahmud G‘aznaviy Xorazmga kimni noib qilib tayinladi?" },
  { id: 40, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1920-yilda Buxoro Xalq Sovet Respublikasi (BXSR) tuzildi.", labelA: "a) Butunbuxoro Markaziy Ijroiya Qo‘mitasining birinchi raisini yozing.", labelB: "b) 1922–1924-yillarda bu lavozimni egallagan shaxsni yozing." },
  { id: 41, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "720-yilda Sug‘d ixshidi G‘urak va Panjikent hokimi Devashtich boshchiligida arablarga qarshi kurash bo‘ldi.", labelA: "a) Bu davrda hukmronlik qilgan xalifani yozing.", labelB: "b) Qo‘zg‘olonni bostirgan Xuroson noibini yozing." },
  { id: 42, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XII asrda Qoraxitoylar Movarounnahrga hujum qila boshladi.", labelA: "a) 1137-yilda Qoraxitoylar eloqxon Mahmudga qaqshatqich zarba bergan shaharni yozing.", labelB: "b) Saljuqiylar qoraxoniylar bilan birgalikda Qoraxitoylarga qarshi kurashib, mag‘lubiyatga uchragan jang qanday nomlangan?" },
  { id: 43, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1919–1920-yillarda Farg‘ona vodiysida istiqlolchilik harakati cho‘qqiga chiqdi.", labelA: "a) 1920-yil 6-martda Madaminbek bilan sovet qo‘mondonligi o‘rtasidagi yarash bitimi qaysi shaharda imzolangan?", labelB: "b) Bitimni sovet tomonidan imzolagan 2-Turkiston o‘qchi diviziyasi boshlig‘ini yozing." },
  { id: 44, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1930-yillarda O‘zbekistonda ommaviy qatag‘onlar avj oldi.", labelA: "a) 19-tog‘li otliq o‘zbek diviziyasi komandiri bo‘lgan shaxsni yozing.", labelB: "b) U 1937-yil 28-oktyabrda qayerda qamoqqa olingan?" },
  { id: 45, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "VIII asrning ikkinchi yarmida Movarounnahrda xalifalikka qarshi katta qo‘zg‘olon ko‘tarildi.", labelA: "a) “Oq kiyimlilar” qo‘zg‘oloniga boshchilik qilgan shaxsni yozing.", labelB: "b) “Muqanna” dramasini yozgan o‘zbek shoirini yozing." },
];

const ATTESTATION_QUESTIONS = [
  {
    id: 101,
    section: "closed",
    topic: "Pedagogika va metodika",
    type: "single",
    text: "Tarix darsida manba tahlili topshirig‘i o‘quvchida qaysi ko‘nikmani ustuvor rivojlantiradi?",
    options: [
      "A) Dalilni tanqidiy solishtirish va xulosa chiqarish",
      "B) Faqat sanalarni mexanik yodlash",
      "C) Xarita chizig‘ini ko‘chirish",
      "D) Glossariy ko‘chirish",
    ],
  },
  {
    id: 102,
    section: "closed",
    topic: "O'zbekiston tarixi",
    type: "single",
    text: "Amir Temur saltanatida devonbegi lavozimi asosan qaysi sohaga mas’ul bo‘lgan?",
    options: [
      "A) Moliya, soliq va davlat hujjatlari",
      "B) Faqat elchilik protokoli",
      "C) Shaharsozlik nazorati",
      "D) Harbiy razvedka",
    ],
  },
];

const TERMS_QUESTION_IDS = [5, 6, 14, 19, 27];

const GUIDES_DATA = [
  {
    title: "Milliy sertifikat imtihon strukturasi (45 savol / 55 xom ball)",
    desc: "1–32 yopiq testlar, 33–35 moslashtirish va 36–45 a/b yozma topshiriqlarga tayyorgarlik eslatmasi.",
    tag: "Sertifikat",
  },
  {
    title: "Rasch modeli va 0/1 matritsa eksporti",
    desc: "Rasch mock test yakunida hosil bo‘ladigan binaryVector natijalarini JSON orqali yig‘ish tartibi.",
    tag: "Rasch",
  },
  {
    title: "Manba, xarita va Eyler-Venn savollarini tahlil qilish",
    desc: "Tarixiy hujjat, atamalar va qiyosiy jadvallarda chalg‘ituvchi bandlarni ajratish bo‘yicha tavsiyalar.",
    tag: "Metodika",
  },
];

const MODE_CONFIG = {
  cert: { label: "Milliy sertifikat test", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch: { label: "Rasch mock test", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch2: { label: "Rasch mock test (2-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  attestation: { label: "Attestatsiya test", durationSec: 45 * 60, hasTimer: true, rawScale: false },
  topic: { label: "Mavzulashtirilgan test", durationSec: 60 * 60, hasTimer: false, rawScale: false },
  terms: { label: "Asarlar va atamalar test", durationSec: 30 * 60, hasTimer: false, rawScale: false },
  guides: { label: "Qo‘llanmalar", durationSec: 0, hasTimer: false, rawScale: false },
  results: { label: "Natijalarim", durationSec: 0, hasTimer: false, rawScale: false },
};

let currentMode = "dashboard";
let selectedTopic = "ALL";
// "questions" boshqa faylda (masalan, questions.js) e'lon qilinadi va app.js dan oldin ulanishi kerak
const BASE_QUESTIONS = typeof questions !== "undefined" ? questions : [];
let activeQuestions = BASE_QUESTIONS;

let currentIndex = 0;
let answers = {};
let flagged = {};
let remainingSeconds = MODE_CONFIG.cert.durationSec;
let timerInterval = null;

// DOM elementlar
const timerBox = document.getElementById("timer-box");
const timerEl = document.getElementById("timer");
const counterEl = document.getElementById("question-counter");
const topicEl = document.getElementById("topic-tag");
const modeIndicatorEl = document.getElementById("mode-indicator");
const progressFill = document.getElementById("progress-fill");
const qText = document.getElementById("question-text");
const optContainer = document.getElementById("options-container");
const mapContainer = document.getElementById("question-map");
const flagBtn = document.getElementById("flag-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const finishBtn = document.getElementById("finish-btn");
const resultModal = document.getElementById("result-modal");
const resultSummary = document.getElementById("result-summary");
const restartBtn = document.getElementById("restart-btn");
const modalHomeBtn = document.getElementById("modal-home-btn");

const loginModal = document.getElementById("login-modal");
const loginForm = document.getElementById("login-form");
const loginInput = document.getElementById("login-input");
const passwordInput = document.getElementById("password-input");
const loginError = document.getElementById("login-error");
const studentBadge = document.getElementById("student-name-badge");
const logoutBtn = document.getElementById("logout-btn");

const dashboardView = document.getElementById("dashboard-view");
const guidesView = document.getElementById("guides-view");
const guidesList = document.getElementById("guides-list");
const resultsView = document.getElementById("results-view");
const resultsList = document.getElementById("results-list");
const raschVariantsView = document.getElementById("rasch-variants-view");
const examLayout = document.getElementById("exam-layout");
const topicToolbar = document.getElementById("topic-toolbar");
const topicSelect = document.getElementById("topic-select");
const exportJsonBtn = document.getElementById("export-json-btn");

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/ö/g, "o")
    .replace(/ğ/g, "g")
    .replace(/[‘’ʻʼ`´']/g, "")
    .replace(/[–—−-]/g, "-")
    .replace(/[“”".,;()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function askConfirm(message, onYes) {
  const tg = window.Telegram?.WebApp;
  if (tg?.showConfirm && tg.isVersionAtLeast?.("6.2")) {
    tg.showConfirm(message, (ok) => ok && onYes());
  } else if (window.confirm(message)) {
    onYes();
  }
}

function requestFinish() {
  if (examSubmitted || !activeQuestions.length) return;
  const left = activeQuestions.filter((q) => !isAnswered(q)).length;
  const note = left ? `${left} ta savol javobsiz. ` : "";
  askConfirm(`${note}Testni yakunlaysizmi?`, () => finishTest("manual"));
}

// Test davomida chiqib ketilsa, natija yo'qolmasligi uchun avval yakunlanadi
function leaveExam(action) {
  if (!examActive || examSubmitted) {
    action();
    return;
  }
  askConfirm("Chiqsangiz test yakunlanadi. Davom etasizmi?", () => {
    finishTest("manual");
    action();
  });
}

function extractOptionLetter(value) {
  const match = String(value || "").trim().match(/^([A-F])\)/i);
  return match ? match[1].toUpperCase() : "";
}

function isAnswered(q) {
  const val = answers[q.id];
  if (!val) return false;
  if (q.type === "open_pair") return Boolean(normalizeText(val.a) || normalizeText(val.b));
  return Boolean(normalizeText(val));
}

function formatTimer(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}
// === ANTI-CHEAT VA AVTOMATIK YAKUNLASH ===
let examActive = false;
let examSubmitted = false;
let cheatWarnings = 0;
const MAX_WARNINGS = 0; // 0 = birinchi chiqishdayoq yakunlanadi; 1 = bitta ogohlantirish

function activateExamLock() {
  examActive = true;
  examSubmitted = false;
  cheatWarnings = 0;
  if (window.Telegram?.WebApp?.enableClosingConfirmation) {
    window.Telegram.WebApp.enableClosingConfirmation();
  }
  history.pushState({ examLocked: true }, "", location.href);
  document.body.style.userSelect = "none";
  document.body.style.webkitUserSelect = "none";
}

function deactivateExamLock() {
  examActive = false;
  if (window.Telegram?.WebApp?.disableClosingConfirmation) {
    window.Telegram.WebApp.disableClosingConfirmation();
  }
  document.body.style.userSelect = "";
  document.body.style.webkitUserSelect = "";
}

document.addEventListener("visibilitychange", () => {
  if (!examActive || examSubmitted) return;
  if (document.hidden) {
    cheatWarnings++;
    if (cheatWarnings > MAX_WARNINGS) {
      finishTest("left_platform");
    } else {
      alert(`⚠️ Ogohlantirish (${cheatWarnings}/${MAX_WARNINGS}): Yana chiqsangiz test avtomatik yakunlanadi!`);
    }
  }
});

window.addEventListener("pagehide", () => {
  if (examActive && !examSubmitted) {
    finishTest("left_platform");
  }
});

window.addEventListener("popstate", () => {
  if (examActive && !examSubmitted) {
    history.pushState({ examLocked: true }, "", location.href);
    alert("⚠️ Testni yakunlamaguningizcha orqaga qaytishingiz mumkin emas!");
  }
});

["copy", "cut", "contextmenu"].forEach((evt) => {
  document.addEventListener(evt, (e) => {
    if (examActive) e.preventDefault();
  });
});


function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function startTimer() {
  stopTimer();
  if (!timerEl) return;
  timerEl.textContent = formatTimer(remainingSeconds);
  const deadline = Date.now() + remainingSeconds * 1000;
  timerInterval = setInterval(() => {
    remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    timerEl.textContent = formatTimer(remainingSeconds);
    if (remainingSeconds === 0) {
      stopTimer();
      finishTest("timeout");
    }
  }, 500);
}

function getResultsStorageKey() {
  const loginKey = currentUser ? currentUser.login : "guest";
  return `tarix_rasch_results_${loginKey}`;
}

function loadMyResults() {
  try {
    return JSON.parse(localStorage.getItem(getResultsStorageKey()) || "[]");
  } catch {
    return [];
  }
}

function saveMyResult(record) {
  const list = loadMyResults();
  list.unshift(record);
  try {
    localStorage.setItem(getResultsStorageKey(), JSON.stringify(list));
  } catch (err) {
    console.error("Natijani saqlab bo'lmadi:", err);
  }
}

function populateTopics() {
  if (!topicSelect) return;
  const topics = [...new Set(BASE_QUESTIONS.map((q) => q.topic))];
  topicSelect.innerHTML =
    `<option value="ALL">Barcha mavzular</option>` +
    topics.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join("");
  topicSelect.value = selectedTopic;
}

function renderGuides() {
  if (!guidesList) return;
  guidesList.innerHTML = GUIDES_DATA.map(
    (g) => `
      <article class="guide-item">
        <div>
          <strong>${g.title}</strong>
          <p>${g.desc}</p>
        </div>
        <span class="tag">${g.tag}</span>
      </article>
    `
  ).join("");
}

function renderResults() {
  if (!resultsList) return;
  const list = loadMyResults();
  if (!list.length) {
    resultsList.innerHTML = `<div class="result-item">Hali natijalar saqlanmagan. Testni yakunlagach bu yerda ko‘rinadi.</div>`;
    return;
  }

  resultsList.innerHTML = list
    .map(
      (r) => `
      <div class="result-item">
        <div>
          <strong>${r.modeLabel}</strong> — ${new Date(r.submittedAt).toLocaleString("uz-UZ")}
          <div class="subtitle">Xom ball: ${r.rawTotal}/${r.maxTotal} (Yopiq: ${r.closedScore}, Mos: ${r.matchingScore}, Yozma: ${r.openScore})</div>
        </div>
        <span class="tag">0/1 vektor: ${r.binaryVector?.length ?? 0} ta</span>
      </div>
    `
    )
    .join("");
}

function hideAllViews() {
  dashboardView?.classList.add("hidden");
  guidesView?.classList.add("hidden");
  resultsView?.classList.add("hidden");
  examLayout?.classList.add("hidden");
  topicToolbar?.classList.add("hidden");
  timerBox?.classList.add("hidden");
  raschVariantsView?.classList.add("hidden"); 
}

function showDashboard() {
  stopTimer();
  deactivateExamLock();
  currentMode = "dashboard";
  hideAllViews();
  dashboardView?.classList.remove("hidden");
}

function openSection(mode) {
  if (mode === "dashboard") {
    showDashboard();
    return;
  }

  currentMode = mode;
  hideAllViews();

  if (mode === "guides") {
    stopTimer();
    deactivateExamLock();
    renderGuides();
    guidesView?.classList.remove("hidden");
    return;
  }

  if (mode === "results") {
    stopTimer();
    deactivateExamLock();
    renderResults();
    resultsView?.classList.remove("hidden");
    return;
  }

  if (mode === "rasch-menu") {
    stopTimer();
    deactivateExamLock();
    raschVariantsView?.classList.remove("hidden");
    return;
  }

  const config = MODE_CONFIG[mode] || MODE_CONFIG.cert;
  if (modeIndicatorEl) modeIndicatorEl.textContent = config.label;

  if (mode === "attestation") {
    activeQuestions = ATTESTATION_QUESTIONS;
  } else if (mode === "topic") {
    topicToolbar?.classList.remove("hidden");
    populateTopics();
    activeQuestions =
      selectedTopic === "ALL"
        ? BASE_QUESTIONS
        : BASE_QUESTIONS.filter((q) => q.topic === selectedTopic);
  } else if (mode === "terms") {
    activeQuestions = BASE_QUESTIONS.filter((q) => TERMS_QUESTION_IDS.includes(q.id));
  } else if (mode === "rasch") {
    activeQuestions = RASCH_QUESTIONS;
  } else if (mode === "rasch2") {
    activeQuestions = RASCH_V2_QUESTIONS;
  } else {
    activeQuestions = BASE_QUESTIONS;
  }

  currentIndex = 0;
  answers = {};
  flagged = {};
  examSubmitted = false;
  remainingSeconds = config.durationSec;

  examLayout?.classList.remove("hidden");

  if (config.hasTimer && currentUser) {
    timerBox?.classList.remove("hidden");
    startTimer();
    activateExamLock();
  } else {
    stopTimer();
    deactivateExamLock();
    if (timerEl) timerEl.textContent = "--:--";
  }

  render();
}

function renderMap() {
  if (!mapContainer) return;
  mapContainer.innerHTML = "";
  activeQuestions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = q.id;
    btn.className = "map-btn";
    if (idx === currentIndex) btn.classList.add("current");
    if (isAnswered(q)) btn.classList.add("answered");
    if (flagged[q.id]) btn.classList.add("flagged");
    btn.addEventListener("click", () => {
      currentIndex = idx;
      render();
    });
    mapContainer.appendChild(btn);
  });
}

function render() {
  if (!activeQuestions.length) {
    counterEl.textContent = "0 / 0-savol";
    topicEl.textContent = "Mavzu";
    progressFill.style.width = "0%";
    qText.textContent = "Ushbu bo‘lim bo‘yicha savollar topilmadi.";
    optContainer.innerHTML = "";
    mapContainer.innerHTML = "";
    return;
  }

  const q = activeQuestions[currentIndex];
  counterEl.textContent = `${currentIndex + 1} / ${activeQuestions.length}-savol`;
  topicEl.textContent = q.topic;
  progressFill.style.width = `${((currentIndex + 1) / activeQuestions.length) * 100}%`;
  qText.textContent = `${q.id}. ${q.text}`;

  optContainer.innerHTML = "";

  if (q.image) {
    const img = document.createElement("img");
    img.src = q.image;
    img.alt = `${q.id}-savol rasmi`;
    img.className = "question-image";
    optContainer.appendChild(img);
  }

  if (q.type === "single" || q.type === "matching") {
    q.options.forEach((opt) => {
      const label = document.createElement("label");
      label.className = "option-item" + (answers[q.id] === opt ? " selected" : "");
      label.innerHTML = `<input type="radio" name="q_${q.id}" value="${escapeHtml(opt)}" ${answers[q.id] === opt ? "checked" : ""} /> <span>${escapeHtml(opt)}</span>`;
      label.querySelector("input").addEventListener("change", () => {
        answers[q.id] = opt;
        render();
      });
      optContainer.appendChild(label);
    });
  } else if (q.type === "open_pair") {
    const current = answers[q.id] || { a: "", b: "" };
    const box = document.createElement("div");
    box.className = "pair-box";

    const rowA = document.createElement("div");
    rowA.className = "pair-row";
    rowA.innerHTML = `<label>${q.labelA}</label>`;
    const inputA = document.createElement("input");
    inputA.type = "text";
    inputA.className = "short-input";
    inputA.value = current.a || "";
    inputA.placeholder = "a) javobini yozing...";
    inputA.addEventListener("input", (e) => {
      answers[q.id] = { ...(answers[q.id] || {}), a: e.target.value };
      renderMap();
    });
    rowA.appendChild(inputA);

    const rowB = document.createElement("div");
    rowB.className = "pair-row";
    rowB.innerHTML = `<label>${q.labelB}</label>`;
    const inputB = document.createElement("input");
    inputB.type = "text";
    inputB.className = "short-input";
    inputB.value = current.b || "";
    inputB.placeholder = "b) javobini yozing...";
    inputB.addEventListener("input", (e) => {
      answers[q.id] = { ...(answers[q.id] || {}), b: e.target.value };
      renderMap();
    });
    rowB.appendChild(inputB);

    box.append(rowA, rowB);
    optContainer.appendChild(box);
  }

  flagBtn.classList.toggle("active", Boolean(flagged[q.id]));
  prevBtn.disabled = currentIndex === 0;
  nextBtn.textContent = currentIndex === activeQuestions.length - 1 ? "Yakunlash" : "Keyingi →";
  renderMap();
}

function evaluateTest() {
  let closedScore = 0;
  let matchingScore = 0;
  let openScore = 0;
  let maxScore = 0;
  const binaryVector = [];

  const isRasch = currentMode === "rasch";
  const isRasch2 = currentMode === "rasch2";
  const closedKeyMap = isRasch2 ? RASCH_V2_CLOSED_KEYS : isRasch ? RASCH_CLOSED_KEYS : CLOSED_KEYS;
  const matchingKeyMap = isRasch2 ? RASCH_V2_MATCHING_KEYS : isRasch ? RASCH_MATCHING_KEYS : MATCHING_KEYS;
  const openKeyMap = isRasch2 ? RASCH_V2_OPEN_KEYS : isRasch ? RASCH_OPEN_KEYS : OPEN_KEYS;
  activeQuestions.forEach((q) => {
    if (q.section === "closed") {
      maxScore += 1;
      const isRight = extractOptionLetter(answers[q.id]) === closedKeyMap[q.id];
      if (isRight) closedScore += 1;
      binaryVector.push(isRight ? 1 : 0);
      return;
    }

    if (q.section === "matching") {
      maxScore += 1;
      const isRight = extractOptionLetter(answers[q.id]) === matchingKeyMap[q.id];
      if (isRight) matchingScore += 1;
      binaryVector.push(isRight ? 1 : 0);
      return;
    }

    maxScore += 2;
    const keyPair = openKeyMap[q.id];
    const userPair = answers[q.id] || {};
    const aNorm = normalizeText(userPair.a);
    const bNorm = normalizeText(userPair.b);

    const aRight = Boolean(keyPair && aNorm && keyPair.a.some((k) => normalizeText(k) === aNorm));
    const bRight = Boolean(keyPair && bNorm && keyPair.b.some((k) => normalizeText(k) === bNorm));

    if (aRight) openScore += 1;
    if (bRight) openScore += 1;
    binaryVector.push(aRight ? 1 : 0, bRight ? 1 : 0);
  });

  const rawTotal = closedScore + matchingScore + openScore;
  const percent = maxScore > 0 ? ((rawTotal / maxScore) * 100).toFixed(1) : "0.0";
  return { closedScore, matchingScore, openScore, rawTotal, maxScore, percent, binaryVector };
}

function finishTest(reason = "manual") {
  if (examSubmitted) return;
  examSubmitted = true;
  deactivateExamLock();
  stopTimer();

  const res = evaluateTest();
  const config = MODE_CONFIG[currentMode] || MODE_CONFIG.cert;
  const maxTotal = config.rawScale ? SCORING_RULES.totalMax : res.maxScore;

  const resultRecord = {
    user: currentUser ? currentUser.login : "guest",
    userName: currentUser ? currentUser.name : "Mehmon",
    mode: currentMode,
    modeLabel: config.label,
    reason, // "manual", "timeout" yoki "left_platform"
    submittedAt: new Date().toISOString(),
    closedScore: res.closedScore,
    matchingScore: res.matchingScore,
    openScore: res.openScore,
    rawTotal: res.rawTotal,
    maxTotal,
    binaryVector: res.binaryVector,
  };

  saveMyResult(resultRecord);

  if (config.rawScale) {
    resultSummary.innerHTML =
      `<strong>${config.label}</strong><br>` +
      `Yopiq (1–32): <strong>${res.closedScore}/${SCORING_RULES.closedMax}</strong><br>` +
      `Moslashtirish (33–35): <strong>${res.matchingScore}/${SCORING_RULES.matchingMax}</strong><br>` +
      `Yozma a/b (36–45): <strong>${res.openScore}/${SCORING_RULES.openMax}</strong><br>` +
      `Jami xom ball: <strong>${res.rawTotal}/${SCORING_RULES.totalMax}</strong> (${res.percent}%)<br>` +
      `<small>Rasch 0/1 vektori tayyor (${res.binaryVector.length} ta band) va "Natijalarim"ga saqlandi.</small>`;
  } else {
    resultSummary.innerHTML =
      `<strong>${config.label}</strong> yakunlandi.<br>` +
      `Jami to‘g‘ri ball: <strong>${res.rawTotal}/${res.maxScore}</strong> (${res.percent}%)<br>` +
      `<small>Natija "Natijalarim" bo‘limiga saqlandi.</small>`;
  }

  resultModal?.classList.remove("hidden");

  // Telegram Web App orqali botga natijani yuborish.
  // sendData ilovani darhol yopadi, shuning uchun o'quvchi natijani ko'rishi uchun kutiladi.
  const tg = window.Telegram?.WebApp;
  if (tg && tg.platform !== "unknown" && ["cert", "rasch", "rasch2"].includes(currentMode)) {
    const send = () => {
      try {
        tg.sendData(JSON.stringify(resultRecord));
      } catch (err) {
        console.error("Telegram sendData xatoligi:", err);
      }
    };
    if (reason === "left_platform") send();
    else setTimeout(send, 5000);
  }
}

// Dashboard tugmalari
dashboardView?.addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (!card) return;
  openSection(card.dataset.mode);
});

raschVariantsView?.addEventListener("click", (e) => {
  const btn = e.target.closest(".variant-btn");
  if (!btn) return;
  const variant = btn.dataset.variant;
  if (variant === "1") {
    openSection("rasch");
  } else if (variant === "2") {
    openSection("rasch2");
  } else {
    alert(`${variant}-variant savollari tez kunda qo‘shiladi.`);
  }
});

// Bosh menyuga qaytish tugmalari
document.querySelectorAll(".back-home-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    leaveExam(() => {
      resultModal?.classList.add("hidden");
      showDashboard();
    });
  });
});

modalHomeBtn?.addEventListener("click", () => {
  resultModal?.classList.add("hidden");
  showDashboard();
});

prevBtn?.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    render();
  }
});

nextBtn?.addEventListener("click", () => {
  if (currentIndex < activeQuestions.length - 1) {
    currentIndex++;
    render();
  } else {
    requestFinish();
  }
});

flagBtn?.addEventListener("click", () => {
  if (!activeQuestions.length) return;
  const q = activeQuestions[currentIndex];
  flagged[q.id] = !flagged[q.id];
  render();
});

finishBtn?.addEventListener("click", requestFinish);

restartBtn?.addEventListener("click", () => {
  const config = MODE_CONFIG[currentMode] || MODE_CONFIG.cert;
  currentIndex = 0;
  answers = {};
  flagged = {};
  remainingSeconds = config.durationSec;
  examSubmitted = false;
  resultModal?.classList.add("hidden");
  if (config.hasTimer && currentUser) {
    startTimer();
    activateExamLock();
  }
  render();
});

topicSelect?.addEventListener("change", (e) => {
  selectedTopic = e.target.value;
  openSection("topic");
});

exportJsonBtn?.addEventListener("click", () => {
  const payload = {
    user: currentUser ? { login: currentUser.login, name: currentUser.name } : null,
    exportedAt: new Date().toISOString(),
    results: loadMyResults(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `natijalar_${currentUser?.login || "guest"}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

loginForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const loginVal = loginInput.value.trim().toLowerCase();
  const passVal = passwordInput.value.trim();

  const foundUser = ALLOWED_USERS.find(
    (u) => u.login.toLowerCase() === loginVal && u.password === passVal
  );

  if (!foundUser) {
    loginError?.classList.remove("hidden");
    return;
  }

  loginError?.classList.add("hidden");
  currentUser = foundUser;

  if (studentBadge) {
    studentBadge.textContent = `Xush kelibsiz, ${currentUser.name}`;
  }
  logoutBtn?.classList.remove("hidden");
  loginModal?.classList.add("hidden");
  loginForm.reset();

  showDashboard();
});

function logout() {
  stopTimer();
  deactivateExamLock();
  currentUser = null;
  answers = {};
  flagged = {};
  currentIndex = 0;
  if (studentBadge) studentBadge.textContent = "Xush kelibsiz";
  logoutBtn.classList.add("hidden");
  resultModal?.classList.add("hidden");
  hideAllViews();
  loginModal?.classList.remove("hidden");
}

logoutBtn?.addEventListener("click", () => leaveExam(logout));
