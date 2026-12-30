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
  // O'qituvchi akkaunti: parolni albatta almashtiring
  { login: "ustoz", password: "ustoz2026", name: "O'qituvchi", admin: true },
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

  // Matematika o'quvchilari: subject: "math" bo'lsa faqat matematika ochiladi, yozilmasa tarix.
  // Bitta odam ikkala fanda o'qisa, login bir xil bo'lishi mumkin, lekin parollar har xil bo'lishi shart: fan parolga qarab ochiladi.
  { login: "matematika", password: "math2026", name: "Matematika o‘quvchisi", subject: "math" },
  { login: "islomjon", password: "math123", name: "Muhammadjonov Islomjon", subject: "math" },
];

const SUBJECT_SUBTITLES = {
  history: "Tarix fanidan tayyorlov portali",
  math: "Matematika fanidan tayyorlov portali",
};
const isMathUser = () => currentUser?.subject === "math";

let currentUser = null;

// Qurilmadagi saqlash nomi: bir xil login ikki fanda ishlatilsa ham natijalar aralashmaydi
const storageLogin = () => (currentUser ? currentUser.login + (isMathUser() ? "_math" : "") : "guest");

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
  1: "A", 2: "B", 3: "C", 4: "C", 5: "C", 6: "A", 7: "A", 8: "C",
  9: "A", 10: "D", 11: "D", 12: "B", 13: "D", 14: "A", 15: "B", 16: "A",
  17: "C", 18: "D", 19: "A", 20: "C", 21: "B", 22: "D", 23: "A", 24: "C",
  25: "C", 26: "B", 27: "D", 28: "B", 29: "D", 30: "C", 31: "B", 32: "B",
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
  25: "B", 26: "D", 27: "D", 28: "B", 29: "C", 30: "A", 31: "A", 32: "A",
};

const RASCH_V2_MATCHING_KEYS = {
  33: "A",
  34: "D",
  35: "F",
};

const RASCH_V2_OPEN_KEYS = {
  36: { a: ["xuloku", "huloku"], b: ["xubilay", "yuan"] },
  37: { a: ["yangi granada", "yangi grenada"], b: ["xose san martin", "san martin"] },
  38: { a: ["xorazm"], b: ["choch", "shosh"] },
  39: { a: ["anzyus", "anzus"], b: ["seato"] },
  40: { a: ["qurama", "qurama uyezdi"], b: ["mixail fyodorovich romanov", "mixail romanov"] },
  41: { a: ["sh de goll", "sh. de goll", "sharl de goll", "de goll", "sharl de gol", "de gol"], b: ["i b tito", "i.b.tito", "iosip broz tito", "tito"] },
  42: { a: ["imomqulixon"], b: ["abulfayzxon"] },
  43: { a: ["misr"], b: ["anvar sadat"] },
  44: { a: ["belorussiya", "belarussiya", "belarus"], b: ["florens naytingeyl", "florens naytingel"] },
  45: { a: ["antonio de spinola", "spinola"], b: ["mariu suaresh", "suaresh", "mariu suares", "suares"] },
};

const RASCH_V2_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi dunyo", type: "single", text: "Quyidagilar orasidan nomuvofiqlikka yo‘l qo‘yilgan javobni aniqlang.", options: ["A) Leonid – Sparta davlati podshosi", "B) Demetriy – Afina davlati podshosi", "C) Doro III – Ahamoniylar davlati podshosi", "D) Mitridat I – Parfiya davlati hukmdori"] },
  { id: 2, section: "closed", topic: "Qadimgi Sharq hukmdorlari", type: "single", text: "Quyidagi hukmdorlar va ularga tegishli ma’lumotlar to‘g‘ri ko‘rsatilgan javoblarni aniqlang. 1) Chandragupta; 2) Antiox; 3) Demetriy. a) Mauriya davlatiga asos soldi; b) Mauriya davlati rivojlanishda yuksak taraqqiyotga erishdi; c) Salavkiylar davlatini 20 yildan ortiq boshqardi; d) Kushon davlatini 20 yildan ortiq boshqardi; e) Yunon-Baqtriya davlati eng katta sarhadlarga ega bo‘ldi; f) Yunon-Baqtriya davlatiga asos soldi.", options: ["A) 1-a, 2-c, 3-e", "B) 1-a, 2-d, 3-f", "C) 1-a, 2-c, 3-f", "D) 1-b, 2-c, 3-e"] },
  { id: 3, section: "closed", topic: "O'rta asrlar", type: "single", text: "O‘rta asrlarda: 1) Sharqiy slavyanlar xalqlari – beloruslar; 2) Janubiy slavyanlar xalqlari – bolgarlar; 3) G‘arbiy slavyanlar xalqlari – ? 4) Sharqiy Afrika xalqlari – ? a) polyaklar; b) serblar; c) tigre; d) tuareg; e) barbarlar.", options: ["A) 3 – b, 4 – e", "B) 3 – a, 4 – c", "C) 3 – a, 4 – d", "D) 3 – b, 4 – c"] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyida berilgan ma’lumotlar to‘g‘ri xronologik ketma-ketlikda berilgan javobni aniqlang. 1) Buyuk Britaniya Misr hukumatidan Suvaysh kanalining 45% aksiyasini sotib oldi; 2) Rossiya Xiva xonligini vassal davlatga aylantirdi; 3) Efiopiya—Sudan urush harakatlari boshlandi; 4) F. Lyofler bo‘g‘ma tug‘diruvchi mikrobni topdi; 5) Fransiyada Pensiya to‘g‘risida qonun qabul qilindi; 6) Xitoyning janubida \"Ikkinchi inqilob\" deb nomlangan isyon boshlandi.", options: ["A) 2, 1, 4, 3, 6, 5", "B) 2, 1, 3, 4, 5, 6", "C) 2, 1, 4, 3, 5, 6", "D) 2, 1, 4, 6, 3, 5"] },
  { id: 5, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. I. Duma; II. Eserlar; III. Kadetlar; IV. Delegat. Izohlar: a) Rossiya imperiyasining qonun chiqaruvchi hokimiyati, shahar dumasi – shaharning o‘zini o‘zi boshqarish organi; b) sotsial revolyutsionerlar nomidan olingan bo‘lib, ular sovetlar ichida dehqonlar manfaatini himoya qiluvchi guruh bo‘lgan; c) Rossiyada 1905-yilda tashkil topgan, konstitutsion-demokratik partiya a’zolari; d) biror tashkilot, jamoa tomonidan vakolatli qilib saylab yoki tayinlab yuborilgan vakil; e) hukumatning muhim hujjatni ko‘pchilik e’tiboriga yetkazuvchi bayonoti.", options: ["A) I – a; II – c; III – b; IV – d", "B) I – a; II – b; III – c; IV – d", "C) I – e; II – c; III – b; IV – d", "D) I – e; II – b; III – c; IV – d"] },
  { id: 6, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. I. Konservativ; II. Manifest; III. Muxolifat; IV. Monokultura. Izohlar: a) qarama-qarshi fikrda bo‘lgan, qarshi chiquvchi; b) hukumatning muhim voqea munosabati bilan xalqqa qilgan yozma murojaati, qonun kuchiga teng hujjat; c) vaqtincha, muayyan muddatga tuzilgan hukumat; d) eski tuzum tarafdorlari, islohotlar va o‘zgarishlarga qarshi turuvchilar; e) almashlab ekishga amal qilmagan holda dalada faqat bir xil ekinni muttasil yetishtirish.", options: ["A) I-d, II-b, III-a, IV-e", "B) I-d, II-c, III-b, IV-e", "C) I-d, II-e, III-c, IV-b", "D) I-d, II-c, III-b, IV-a"] },
  { id: 7, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang: AQShning 39-prezidenti. 1976-yili prezidentlik saylovlarida g‘alaba qozonadi. 1963–1967-yillarda Jorjiya shtati senatori, 1971–1975-yillarda Jorjiyaning 76-gubernatori bo‘lgan. 2002-yili Nobel Tinchlik mukofoti bilan taqdirlangan.", options: ["A) R. Nikson", "B) R. Reygen", "C) L. Jonson", "D) J. Karter"] },
  { id: 8, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang: 1897-yili tug‘ilgan. O‘zbeklardan birinchi bo‘lib 1931-yili professor unvoni berildi, 1939-yilda fizika-matematika fanlari doktori ilmiy darajasini oldi. 1943-yil 4-noyabrda tashkil etilgan O‘zbekiston SSR Fanlar akademiyasining ilk prezidenti etib saylangan.", options: ["A) Muxtor Ashrafiy", "B) Jalolxon Azizxonov", "C) O‘rol Tansiqboev", "D) T. Qori Niyoziy"] },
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
  { id: 27, section: "closed", topic: "Qadimgi dunyo madaniyati", type: "single", text: "O‘zaro MUVOFIQLIK SAQLANMAGAN javobni aniqlang. I) Qadimgi Misr; II) Qadimgi Yunoniston; III) Mesopotamiya; IV) Qadimgi Rim. a) Sina; b) Yupiter; c) Demetra; d) Anubis; e) Shamash; f) Femida; g) Fortuna; h) Tot; i) Gefest. 1) marhumlar xudosi; 2) temirchilik xudosi; 3) dengiz xudosi; 4) oy ma’budi; 5) donishmandlik ma’budi; 6) taqdir ilohasi; 7) quyosh xudosi; 8) dehqonchilik ilohasi; 9) bahor va sevgi ilohasi.", options: ["A) I – d-1; II – i-2; III – a-4; IV – g-6", "B) I – d-1; II – i-2; III – e-7; IV – g-6", "C) I – h-5; II – c-8; III – a-4; IV – g-6", "D) I – d-1; II – i-5; III – a-4; IV – b-3"] },
  { id: 28, section: "closed", topic: "O'rta asrlar", type: "single", text: "XI asrning o‘rtalarida huquqshunoslik va falsafa fakultetlaridan iborat universitet ochilgan davlatni aniqlang.", options: ["A) Kiyev Rusi", "B) Vizantiya", "C) Fransiya", "D) Angliya"] },
  { id: 29, section: "closed", topic: "Fan tarixi", type: "single", text: "XII asrda boshqa tillarga tarjima qilingan asarlarni aniqlang. 1) \"Minerologiya\", 2) \"Geodeziya\", 3) \"Al-jabr val-muqobala\", 4) \"Samoviy harakatlar va umumiy ilmi nujum\", 5) \"Al-jome as-sahih\", 6) \"Baxt – saodatga erishuv haqida\", 7) \"Al-qonun fit-tib\".", options: ["A) 2, 5, 7", "B) 3, 4, 5", "C) 3, 4, 7", "D) 1, 4, 5"] },
  { id: 30, section: "closed", topic: "Allomalar", type: "single", text: "Muallif va ularning asarlari to‘g‘ri moslashtirilgan javobni aniqlang. I. Muhammad Husayni Buxoriy; II. Muhammad Hakimxon to‘ra ibn Ma’sumxon to‘ra; III. Ubaydulloh Kahhol. a) \"Muntaxab ut-tavorix\"; b) \"Ko‘z kasalligiga doir asosiy kitob\"; c) \"Oy fazolarining tengligi haqida risola\"; d) \"Davolash bo‘yicha dastur\"; e) \"Majmuayi shoiron\"; f) \"Qibla tomonini topish ma’rifati\".", options: ["A) I – f; II – a; III – b", "B) I – d; II – f; III – a", "C) I – b; II – c; III – e", "D) I – c; II – b; III – a"] },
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
 
// === 3-VARIANT (RASCH MOCK TEST) ===
const RASCH_V3_SHARED_33_35_OPTIONS = [
  'A) "harbiy kommunizm" joriy etildi',
  'B) "30-may harakati" boshlandi',
  'C) "Yangi iqtisodiy siyosat" dasturi e\'lon qilindi',
  'D) "Oq inqilob" sodir bo\'ldi',
  'E) "Ozod ofitserlar" hokimiyatga keldi',
  'F) "Musulmon ligasi" partiyasi tuzildi',
];

const RASCH_V3_CLOSED_KEYS = {
  1: "A", 2: "D", 3: "C", 4: "B", 5: "D", 6: "D", 7: "A", 8: "B",
  9: "A", 10: "D", 11: "B", 12: "D", 13: "D", 14: "A", 15: "A", 16: "B",
  17: "B", 18: "B", 19: "B", 20: "D", 21: "C", 22: "D", 23: "D", 24: "C",
  25: "C", 26: "C", 27: "B", 28: "A", 29: "C", 30: "B", 31: "D", 32: "A",
};

const RASCH_V3_MATCHING_KEYS = {
  33: "F",
  34: "F",
  35: "E",
};

const RASCH_V3_OPEN_KEYS = {
  36: { a: ["genrix I", "Genrix 1"], b: ["Gabsburglar"] },
  37: { a: ["Mirzo Ulugbek", "Ulugbek"], b: ["Tort ulus tarixi"] },
  38: { a: ["Gretsiya", "Yunoniston"], b: ["Italiya"] },
  39: { a: { show: "To'qsobo", keys: ["toqsob", "toqsab"] }, b: ["Jul"] },
  40: { a: ["Shunchji"], b: ["Romanovlar"] },
  41: { a: ["Muravyov"], b: ["Muhammad Rahimxon i", "Muhammad Rahimxon I"] },
  42: { a: ["Shuhrat"], b: ["Turon"] },
  43: { a: ["Kennedi", "Jon Kennedi", "J Kennedi"], b: ["Eyzenxauer", "Duayt Eyzenxauer"] },
  44: { a: ["Buganda"], b: ["Ketchvayo"] },
  45: { a: ["Yaponiya"], b: ["Rizoxon"] },
};

const RASCH_V3_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi dunyo", type: "single", text: "Quyidagilar orasidan nomuvofiqlikka yo'l qo'yilgan javobni aniqlang.", options: ["A) Lyu Ban – Sin davlati podshosi", "B) Demetriy – Yunon-baqtriya podshosi", "C) Li Yuan – Tan davlati podshosi", "D) Vima Kadfiz – Kushon davlati podshosi"] },
  { id: 2, section: "closed", topic: "Qadimgi Sharq hukmdorlari", type: "single", text: "Quyidagi hukmdorlar va ularga tegishli ma'lumotlar to'g'ri ko'rsatilgan javoblarni aniqlang. 1) Navuxodonosor II; 2) Nin; 3) Fillip II. a) Turar joy binolari va mudofaa devorlari qurilishida pishgan g'ishtdan foydalanish to'g'risida farmon beradi; b) Baqtriyaga bostirib boradi; c) Xorazmga bostirib boradi; d) Turar joy binolari va mudofaa devorlari qurilishida toshdan foydalanish to'g'risida farmon beradi; e) Yunonistonni bosib olgan Makedoniya podshosi; f) Eronni bosib olgan Makedoniya podshosi.", options: ["A) 1-d, 2-b, 3-f", "B) 1-a, 2-c, 3-e", "C) 1-d, 2-c, 3-f", "D) 1-a, 2-b, 3-e"] },
  { id: 3, section: "closed", topic: "O'rta asrlar", type: "single", text: "O'rta asrlarda... 1) Sharqiy slavyan xalqlari – ukrainlar; 2) G'arbiy slavyan xalqlari – polyaklar; 3) Janubiy slavyan xalqlari – ? 4) G'arbiy Afrika xalqlari – ? a) slovaklar; b) slovenlar; c) fulbe; d) sidamo; e) gal.", options: ["A) 3 – a, 4 – d", "B) 3 – b, 4 – d", "C) 3 – b, 4 – c", "D) 3 – a, 4 – c"] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyida berilgan ma'lumotlar to'g'ri xronologik ketma-ketlikda berilgan javobni aniqlang. 1) Argentina Sotsialistik partiyasi tuzildi; 2) Rossiyadagi barcha sotsial demokratik guruhlar \"Rossiya sotsial-demokratik ishchi partiyasi\" tuzildi; 3) Braziliyada qullarni ozod qilish haqidagi \"Oltin qonun\" nomi bilan mashhur qonun qabul qilindi; 4) V. Grinyar xilma-xil organik moddalarni sintez qilish usulini kashf etdi; 5) Avstriya-Vengriya imperiyasi Bosniya va Gersogovinani bosib oldi; 6) Buyuk Britaniya Bur respublikalariga qarshi urush boshlandi.", options: ["A) 3, 2, 1, 6, 4, 5", "B) 3, 1, 2, 6, 4, 5", "C) 1, 3, 2, 4, 6, 5", "D) 2, 3, 1, 5, 4, 6"] },
  { id: 5, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to'g'ri moslashtirilgan javobni toping. I. Sanksiya; II. Genotsid; III. Konsentratsiya; IV. Aparteid. a) biror narsaning muayyan bir joyda to'planishi; b) irqiy kamsitishning eng ashaddiy ko'rinishi; c) totalitar tipdagi siyosiy diktaturaga asoslangan hokimiyatning siyosiy konsepsiyasi; d) xalqaro jinoyatlarning bir turi: irqi, millati, dini, etnik tarkibiga ko'ra, aholi guruhlarini yoppasiga yoki qisman jismonan qirib yuborishga qaratilgan; e) xalqaro majburiyatlarga yoki xalqaro huquq me'yorlariga rioya qilmagan, ularni buzgan davlatlarga nisbatan bir mamlakat tomonidan qarshi qo'llanadigan (iqtisodiy, moliyaviy yoki harbiy) jazo yoxud ta'sir chorasi.", options: ["A) I-e, II-a, III-b, IV-c", "B) I-e, II-a, III-d, IV-b", "C) I-a, II-b, III-d, IV-e", "D) I-e, II-d, III-a, IV-b"] },
  { id: 6, section: "closed", topic: "Turkiston tarixi", type: "single", text: "O'rta Osiyoning Rossiya imperiyasi tomonidan bosib olinishi to'rt bosqichda amalga oshirildi. TARTIBLASHTIRING. I. Birinchi bosqich; II. Ikkinchi bosqich; III. Uchinchi bosqich; IV. To'rtinchi bosqich. a) 1865–1868-yillar Qo'qon xonligi va Buxoro amirligiga qarshi istilochilik harakatlari amalga oshirildi; b) 1873–1879-yillar davomida Xiva xonligi yerlarining bir qismi va Qo'qon xonligining yerlari to'liq bosib olindi; c) 1880–1885-yillarda turkmanlar bo'ysundirildi; d) 1847–1865-yillarda Rossiya imperiyasi tomonidan Qo'qon xonligining shimoli-g'arbiy viloyatlari va Toshkent shahri istilo qilindi; e) 1885–1889-yillarda turkmanlar bo'ysundirildi.", options: ["A) I-d, II-b, III-a, IV-c", "B) I-d, II-a, III-b, IV-e", "C) I-d, II-b, III-c, IV-e", "D) I-d, II-a, III-b, IV-c"] },
  { id: 7, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang. Ushbu shaxs AQShning 37-prezidenti. 1968-yili bo'lib o'tgan prezidentlik saylovlarida g'alaba qozonadi. U iqtisodiy inqirozni bartaraf etish maqsadida 1971-yili \"yangi iqtisodiy siyosat\"ni e'lon qiladi. 1972-yilda u Pekinga tashrif buyurdi va Xitoy bilan diplomatik aloqalar o'rnatdi.", options: ["A) R. Nikson", "B) R. Reygen", "C) L. Jonson", "D) J. Kennedi"] },
  { id: 8, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang. Ushbu shaxs Turkiston general-gubernatorligi birinchi general-gubernatori. Xalq orasida \"yarim podsho\" nomi bilan mashhur bo'lgan. U 1868-yil 23-iyunda Samarqandda amir Muzaffar bilan Buxoro amirligini Rossiya imperiyasining protektoratiga aylantirgan shartnomani imzolaydi.", options: ["A) M. Chernyayev", "B) K. P. Kaufman", "C) M. Skobelev", "D) N. F. Abramov"] },
  { id: 9, section: "closed", topic: "Afrika tarixi", type: "single", text: "Quyidagi ma'lumotlar qaysi tarixiy davlat haqida? Ushbu davlat XIV asr oxirida paydo bo'ladi. Poytaxti Gao shahri bo'lgan. Niger daryosi havzasida o'z hukmronligini to'liq o'rnatadi. XVI asr oxirida Marokash sultoni bosib oladi.", options: ["A) Songai davlati", "B) Mali davlati", "C) Aksum davlati", "D) Gana davlati"] },
  { id: 10, section: "closed", topic: "O'rta asrlar", type: "single", text: "Tarixiy davlatni aniqlang. Ushbu davlatda viloyat hukmdori voliy, shahar hokimi rais deb yuritilgan. Viloyatda boshqaruv ishlari amid, shaharlarda esa kutvol tomonidan amalga oshirilgan. Abu Rayhon Beruniy, Nosir Xusrav, Gardiziy va Bayhaqiy davlat poytaxtida yashab ijod qilganlar.", options: ["A) Qoraxoniylar davlati", "B) Somoniylar davlati", "C) Qarluqlar davlati", "D) G'aznaviylar davlati"] },
  { id: 11, section: "closed", topic: "Jahon tarixi", type: "single", text: "XX asr boshlarida Meksikada ko'tarilgan dehqonlar harakati rahbari Emiliano Sapata e'lon qilgan agrar dasturga muvofiq keluvchi javoblar: 1) hindulardan tortib olingan yerlarni ularga qaytarib berish; 2) hindularni mamlakatning janubiy hududlariga ko'chirishni to'xtatish; 3) mamlakatda respublika boshqaruv tuzumini o'rnatish; 4) barcha yerlarni musodara qilish; 5) musodara qilingan yerlarni yersiz dehqonlarga bo'lib berish; 6) dehqonlar qaramligini bekor qilgan holda ularga moliyaviy yordam berish.", options: ["A) 1, 2, 3", "B) 1, 4, 5", "C) 2, 4, 5", "D) 2, 5, 6"] },
  { id: 12, section: "closed", topic: "O'rta Osiyo tarixi", type: "single", text: "Quyida berilgan ma'lumotlardan qaysi biri XIX asrning ikkinchi yarmi O'rta Osiyo davlatlari tarixi uchun xos emas?", options: ["A) Rossiya va Xiva xonligi o'rtasida \"Majburiyatlar akti\"ning imzolanishi", "B) Rossiya imperiyasi tomonidan Toshkentning bosib olinishi", "C) Buxoro amirligining Rossiya imperiyasi protektoratiga aylanishi", "D) Jizzax aholisining mardikorlikka qarshi qo'zg'olon ko'tarishi"] },
  { id: 13, section: "closed", topic: "Buxoro amirligi", type: "single", text: "Amir Nasrullo tomonidan o'tkazilgan harbiy islohotga oid ma'lumotlar to'g'ri ko'rsatilgan javobni aniqlang. 1) Sarboz, navkar va to'pchi askarlardan iborat 3 turdagi muntazam qo'shin tuzildi; 2) 4 turdagi muntazam qo'shin tuzildi; 3) Sarbozlar qismi 800 kishidan, to'pchi qismi esa 250 kishidan iborat qilib tuzildi; 4) Qurol-yarog' bilan ta'minlash bir yildan ortiq davom etdi; 5) Sarbozlar 800, navkar 250 kishidan; 6) Qurol-yarog' bilan ta'minlash bir oydan ortiq davom etdi; 7) Buxoro chetida 800 uydan iborat \"Sarbozxona\" qurildi; 8) 600 uydan iborat \"Sarbozxona\" qurildi.", options: ["A) 2, 3, 6, 8", "B) 1, 2, 4, 7", "C) 1, 3, 6, 8", "D) 1, 3, 4, 7"] },
  { id: 14, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Mustaqil O'zbekiston Respublikasi Oliy Kengashining 1992-yil 10-yanvarda qabul qilingan qarori to'g'ri ko'rsatilgan javobni aniqlang.", options: ["A) \"O'zbekiston Respublikasi hududida joylashgan SSSR Ichki ishlar vazirligining harbiy qismlari va o'quv muassasalarini O'zbekiston Respublikasi tasarrufiga olish to'g'risida\"gi qonun", "B) \"O'zbekiston Respublikasi hududida joylashgan harbiy qismlar va harbiy o'quv muassasalari to'g'risida\"gi qonun", "C) \"Milliy xavfsizlik to'g'risida\"gi qonun", "D) \"O'zbekiston Respublikasining mahalliy hokimiyat idoralarini qayta tashkil etish to'g'risida\"gi qonun"] },
  { id: 15, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Mustaqil O'zbekiston tarixiga oid ma'lumotlar to'g'ri muvofiqlashtirilgan javobni aniqlang. 1) 2009-yil; 2) 2012-yil; 3) 2014-yil; 4) 2015-yil. a) Keksalarni e'zozlash yili; b) Sog'lom ona va bola yili; c) Qishloq taraqqiyoti va farovonligi yili; d) Barkamol avlod yili; e) Kichik biznes va xususiy tadbirkorlik yili; g) Mustahkam oila yili; h) Obod turmush yili; i) Sog'lom bola yili.", options: ["A) 1-c; 2-g; 3-i; 4-a", "B) 1-d; 2-e; 3-h; 4-i", "C) 1-c; 2-h; 3-i; 4-a", "D) 1-d; 2-i; 3-g; 4-e"] },
  { id: 16, section: "closed", topic: "Qo'qon xonligi", type: "single", text: "Quyida keltirilgan qaysi hududlar XIX asr o'rtalarida Qo'qon xonligi tarkibiga kirmagan? 1) Chimkent; 2) G'uzor; 3) O'zgan; 4) Sherobod; 5) Turkiston; 6) Chorjo'y.", options: ["A) 3, 5", "B) 2, 4, 6", "C) 1, 5", "D) 1, 3, 5"] },
  { id: 17, section: "closed", topic: "Xarita tahlili", type: "single", text: "Xaritada yulduzcha bilan ko'rsatilgan davlatda (Misr) konstitutsiya qabul qilingan yili...", options: ["A) Rizoxon Eron shohi deb e'lon qilindi", "B) Turkiya Respublika deb e'lon qilindi", "C) Buyuk Britaniya Janubiy Irlandiyaga dominion berishga majbur bo'ldi", "D) Italiya Albaniya ustidan protektoratini o'rnatadi"] },
  { id: 18, section: "closed", topic: "Voqea va natija", type: "single", text: "Tarixiy voqea va uning natijasi o'zaro mos berilgan qatorlarni aniqlang. 1) Doro I Qora dengiz sharqidagi hududni bosib oldi – Yunon–fors urushlari boshlanib ketdi; 2) Kuchli zilzila va suv toshqiniga sabab bo'lgan vulqon otilishi – Minoy sivilizatsiyasi vayron bo'ldi; 3) Yunon–Baqtriya davlati tinimsiz kurash olib bordi – Kuchsizlandi; 4) Dovon davlati hududidan Ipak yo'lining shimoliy tarmog'i o'tgan – Ko'chmanchi qabilalar bilan urushlar bo'lib o'tdi; 5) Sitsiliya masalasi – Rim–Yunon urushini keltirib chiqardi; 6) Antoniy Kleopatraga Rimning sharqiy qismini berdi – Oktavian norozi bo'ldi.", options: ["A) 1, 2, 3", "B) 2, 3, 6", "C) 1, 3, 5", "D) 2, 4, 6"] },
  { id: 19, section: "closed", topic: "Qiyosiy jadval", type: "single", text: "Quyidagi jadvalda berilgan davlat, hukmdor va tadbir (islohot) to'g'ri ko'rsatilgan javob variantini aniqlang. 1) Rossiya – Ivan IV – zemstvolar tuzildi; 2) Hindiston – Avrangzeb – jizya solig'i ikki barobarga oshirildi; 3) Yaponiya – Toyotomi Xidoyosi – Sug'orish tizimi takomillashtirildi; 4) Koreya – Qirol Yongjo – Suv omborlar qurildi, ba'zi bir davlat soliqlari kamaytirildi; 5) Eron – Shoh Abbos – suyurg'ol o'rniga tiyul joriy etildi; 6) Turkiya – Mustafo III – 1768-yili Rossiyaga qarshi urush boshladi.", options: ["A) 1, 2, 4", "B) 1, 4, 6", "C) 2, 4, 5", "D) 1, 2, 6"] },
  { id: 20, section: "closed", topic: "Eyler-Venn", type: "single", text: "Eyler-Venn diagrammasiga (Gana — I, Songai — II, Umumiy — III) mos keladigan javobni toping. 1) Marokash sultoni tomonidan bosib olingan; 2) Niger daryosi havzasida o'z hukmronligini to'liq o'rnatadi; 3) oltin va tuz savdosidan katta foyda olgan; 4) vujudga kelganidan 2 asr o'tgach taraqqiyot cho'qqisiga erishadi; 5) asosiy daromad manbai tranzit savdosi va oltin konlari; 6) viloyatlar noibligiga qarindoshlarini tayinlagan; 7) katta boyligi oltin hisoblangan; 8) viloyatlarni hukmdorning yaqin kishilari boshqargan.", options: ["A) I – 2, 5, 8; II – 3, 4, 7; III – 1", "B) I – 3, 4, 7; II – 2, 5, 6; III – 1", "C) I – 1, 2, 4; II – 3, 5, 8; III – 7", "D) I – 3, 4, 7; II – 2, 5, 8; III – 1"] },
  { id: 21, section: "closed", topic: "Arxeologiya", type: "single", text: "Quyidagilardan Kushon davlati davriga oid xato ko'rsatilgan manzilgoh (yodgorlik) nomi berilgan javobni aniqlang.", options: ["A) Ayritom", "B) Qoratepa", "C) Fayzobod", "D) Fayoztepa"] },
  { id: 22, section: "closed", topic: "Yangi tarix", type: "single", text: "1895-yil Argentinada tashkil etilgan ishchilar partiyasi qanday islohotlar uchun kurash olib bordi? 1) cherkov ta'sirini kamaytirish; 2) diniy ta'limni bekor qilish; 3) ishsizlarni ish bilan ta'minlash; 4) yagona soliq joriy qilish; 5) ijtimoiy sug'urta joriy qilish; 6) namoyishlarga ruxsat berish; 7) bepul ta'lim joriy qilish; 8) kasaba uyushmalarini birlashtirish.", options: ["A) 1, 2, 5, 7", "B) 2, 3, 4, 6", "C) 1, 3, 4, 7", "D) 2, 4, 6, 8"] },
  { id: 23, section: "closed", topic: "Jahon tarixi", type: "single", text: "Suriyada 2011-yil \"Juma inqilobi\" nomini olgan g'alayonlar davrida isyonchilar qanday talablar bilan chiqishgan edi? 1) B. Asad rejimini ag'darish; 2) Iroq va Shom islom davlatini tuzish; 3) Rossiya harbiy-kosmik kuchlarini olib chiqib ketish; 4) Mamlakatda demokratik islohotlar o'tkazish.", options: ["A) 1, 3", "B) 2, 3", "C) 2, 4", "D) 1, 4"] },
  { id: 24, section: "closed", topic: "Xiva xonligi", type: "single", text: "Podsho Rossiyasining Xiva xonligini bosib olish jarayonida harbiy qo'shinlarga rahbarlik qilgan rus zobitlarini aniqlang. 1) I. F. Abramov; 2) K. P. Kaufman; 3) M. D. Skobelev; 4) P. N. Veryovkin.", options: ["A) 1, 2", "B) 1, 3", "C) 2, 4", "D) 2, 3"] },
  { id: 25, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "O'zbekistondagi siyosiy partiyalarni ular tashkil topgan vaqti bilan muvofiqlashtiring. 1) O'zLiDeP; 2) XDP; 3) Milliy tiklanish DP; 4) Adolat SDP. a) 1991-yil noyabr; b) 1995-yil iyun; c) 1995-yil fevral; d) 2003-yil noyabr.", options: ["A) 1-a, 2-d, 3-c, 4-b", "B) 1-d, 2-c, 3-b, 4-a", "C) 1-d, 2-a, 3-b, 4-c", "D) 1-d, 2-a, 3-c, 4-b"] },
  { id: 26, section: "closed", topic: "Qo'qon xonligi", type: "single", text: "1832-yili Xitoyda (Pekin shahrida) imzolangan Qo'qon–Xitoy shartnomasiga ko'ra... 1) Xitoy Sharqiy Turkistonda qo'qonlik savdogarlar faoliyatini taqiqlashni bekor qildi; 2) Qo'qon xonligi o'z chegaralarini kengaytirish huquqiga ega bo'ldi; 3) Xitoy hududi orqali Hindiston bilan savdo qilish huquqi berildi; 4) Qo'qon savdogarlariga boj to'lamasdan savdo qilish huquqi berildi; 5) Tortib olingan mol-mulklar evaziga tovon to'landi; 6) Bojlarni yig'ib olish huquqi Xitoy hukumatiga berildi.", options: ["A) 1, 3, 5", "B) 2, 4, 6", "C) 1, 4, 5", "D) 2, 3, 6"] },
  { id: 27, section: "closed", topic: "Qadimgi dunyo madaniyati", type: "single", text: "O'zaro MUVOFIQLIK SAQLANGAN javobni aniqlang. I) Mesopotamiya; II) Qadimgi Yunoniston; III) Qadimgi Misr; IV) Qadimgi Rim. a) Morfey; b) Ea; c) Artemida; d) Anubis. 1) uyqu xudosi; 2) suv xudosi; 3) ov xudosi; 4) marhumlar va mumiyolanganlar xudosi.", options: ["A) I – b-1; II – c-2; III – a-3; IV – d-4", "B) I – b-2; II – c-3; III – d-4; IV – a-1", "C) I – c-2; II – b-1; III – a-3; IV – d-4", "D) I – b-1; II – d-2; III – a-3; IV – c-4"] },
  { id: 28, section: "closed", topic: "O'rta asrlar", type: "single", text: "Arab xalifaligi davridagi \"Zaytuna\" ilm dargohi qaysi hududda tashkil etilgan?", options: ["A) Tunis", "B) Bag'dod", "C) Marokash", "D) Qohira"] },
  { id: 29, section: "closed", topic: "Turkiston tarixi", type: "single", text: "Quyidagi ma'lumotlardan bir yilda sodir bo'lgan voqealar berilgan javobni aniqlang.", options: ["A) Xiva xoni Asfandiyorxon tomonidan \"Islohotlar loyihasi\" e'lon qilindi – \"Shuhrat\" gazetasi chiqarila boshlandi", "B) \"Taraqqiy\" gazetasi tashkil etildi – \"Osiyo\" gazetasi tashkil etildi", "C) Islomxo'ja minorasi qurildi – Senator Palen Turkiston general-gubernatorligini taftish qildi", "D) Mahmudxo'ja Behbudiy tomonidan islom tarixiga oid asar yozildi – Abdulla Avloniy rahbarligida \"Turon\" teatri tashkil qilindi"] },
  { id: 30, section: "closed", topic: "Allomalar", type: "single", text: "Muallif va ularning asarlari to'g'ri moslashtirilgan javobni aniqlang. I) Hofiz Tanish Buxoriy; II) Abdurahmon Tole; III) Ibn al-Asir. a) \"Abdullanoma\"; b) \"Tarixi Iskandariy\"; c) \"Tarixi Jadidiyi Toshkand\"; d) \"Tarixi Ma'sudiy\"; e) \"Abulfayzxon tarixi\"; f) \"Al-Komil-fit-tarix\".", options: ["A) I – c; II – e; III – f", "B) I – a; II – e; III – f", "C) I – c; II – d; III – e", "D) I – a; II – c; III – f"] },
  { id: 31, section: "closed", topic: "Fan tarixi", type: "single", text: "Shaxslar va ularga tegishli ma'lumotlar to'g'ri moslashtirilgan javobni toping. 1) Virxov; 2) Rentgen; 3) Kox. a) Ko'rinmas nurlar; b) Yorug'likning elektromagnit nazariyasi; c) Diazotlash reaksiyasi; d) Batsilla kashfiyotchisi; e) Moddiy fiziologik jarayonlar; f) Patalogik anatomiya asoslari.", options: ["A) 1-c, 2-a, 3-f", "B) 1-a, 2-f, 3-d", "C) 1-f, 2-c, 3-d", "D) 1-f, 2-a, 3-d"] },
  { id: 32, section: "closed", topic: "Yangi tarix", type: "single", text: "Quyidagilardan Germaniyaning 1870–1918-yillari tarixiga oid to'g'ri ma'lumot berilgan javobni aniqlang.", options: ["A) Germaniyaning agrar davlatdan industrial davlatga aylanishi", "B) GFRning NATOga a'zo bo'lishi", "C) Germaniya Federativ Respublikasining vujudga kelishi", "D) K. Adenauer kanslerligining boshlanishi"] },
  { id: 33, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Berilgan voqealardan qaysi biri eng OLDIN sodir bo'lgan?", options: RASCH_V3_SHARED_33_35_OPTIONS },
  { id: 34, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea Hindiston davlati tarixiga oid?", options: RASCH_V3_SHARED_33_35_OPTIONS },
  { id: 35, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea Afrika davlatlaridan birining tarixiga oid?", options: RASCH_V3_SHARED_33_35_OPTIONS },
  { id: 36, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Muqaddas Rim imperiyasi 962–1806-yillarda mavjud bo'lgan.", labelA: "a) Ushbu imperiya asoschisi otasini ismini yozing:", labelB: "b) Ushbu imperiyada eng uzoq muddat hukmronlik qilgan sulola nomini yozing:" },
  { id: 37, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XV asrda Movorounnahrda islohotlar, ichki va tashqi savdoni rivojlantirishga katta ahamiyat berilgan.", labelA: "a) 1428-yilda fulusiy pullar islohotini amalga oshirgan hukmdorning nomini yozing:", labelB: "b) Ushbu hukmdorning tarix ilmiga oid asari nomini yozing:" },
  { id: 38, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1920-yil Sevr shartnomasiga ko'ra Turkiya hududi bir guruh Yevropa davlatlari o'rtasida bo'lib olinishi ko'zda tutildi.", labelA: "a) Shartnomaga ko'ra Edirna va Izmir qaysi davlatga o'tganini yozing:", labelB: "b) Shartnomaga ko'ra Afyon, Konya va Antaliya qaysi davlatga o'tganini yozing:" },
  { id: 39, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Buxoro amirligida 1756–1920-yillari mang'itlar sulolasi hukmronlik qilgan.", labelA: "a) Qaysi unvon o'sha davr Rossiya harbiy unvonlarida polk sardori mavqeyiga teng bo'lgan?", labelB: "b) Amir Shohmurod urush kelib chiqqanida qo'shin xarajati uchun nima deb ataluvchi yangi soliq joriy etadi?" },
  { id: 40, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1644–1911-yillarda Xitoyda manjurlarning \"Chin\" sulolasi hukmronlik qilgan.", labelA: "a) 1644-yili Pekinga kirib kelgan manjurlarning qaysi hukmdori Xitoy imperatori deb e'lon qilinadi?", labelB: "b) XVII asrning 70-yillarida Xitoy bilan aloqalar o'rnatishga uringan davlatni boshqarayotgan sulola nomini yozing:" },
  { id: 41, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Xiva xonligi XIX asrda tashqi siyosatda ancha faol ishtirok etdi.", labelA: "a) 1819-yili Rossiyadan kim boshchiligidagi elchilar kelganini yozing:", labelB: "b) Ushbu elchilar qaysi Xiva xoni davrida kelganini yozing:" },
  { id: 42, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XX asr boshlarida O'rta Osiyoda matbuot va teatr sohasi rivojlana boshladi.", labelA: "a) 1907-yilda Abdulla Avloniy tomonidan nashr qilingan gazeta nomini yozing:", labelB: "b) 1914-yili boshlarida Abdulla Avloniy tomonidan Toshkentda tashkil etilgan teatr truppasi nomini yozing:" },
  { id: 43, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Ikkinchi jahon urushidan so'ng AQSh tashqi siyosatda SSSRni tiyib turish yo'lini tanladi.", labelA: "a) Qaysi AQSh prezidenti \"Apollon\" kosmik dasturini ilgari surdi?", labelB: "b) Qaysi AQSh prezidenti \"yalpi qasos olish\" doktrinasini e'lon qildi?" },
  { id: 44, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Buyuk Britaniya XIX asr o'rtalarida eng yirik mustamlakachi davlatga aylandi.", labelA: "a) Nil daryosi boshlanish havzalarini ilmiy o'rganish bahonasi bilan yevropaliklar qaysi mamlakatni ochgan?", labelB: "b) 1879-yili inglizlarning 20 ming kishilik qo'shinini yakson qilgan zuluslar hukmdorini yozing:" },
  { id: 45, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XX asr birinchi yarmida Osiyo davlatlarida bir qator muhim o'zgarishlar yuz berdi.", labelA: "a) Qaysi davlat Sharqiy Osiyoda yangi tartib o'rnatish vazifasini e'lon qildi?", labelB: "b) 1921-yili Eronda hokimiyatni ag'darib tashlagan shaxs nomini yozing:" },
];

// === 4-VARIANT (RASCH MOCK TEST) ===
const RASCH_V4_SHARED_33_35_OPTIONS = [
  "A) Eron islom inqilobi",
  "B) Karib inqirozi",
  "C) «Pivo isyoni»",
  "D) Avgust inqirozi",
  "E) Noyabr inqilobi",
  "F) Italiya-Usmonli urushi",
];

const RASCH_V4_CLOSED_KEYS = {
  1: "D", 2: "A", 3: "B", 4: "A", 5: "D", 6: "C", 7: "B", 8: "A",
  9: "D", 10: "A", 11: "C", 12: "D", 13: "A", 14: "A", 15: "C", 16: "C",
  17: "C", 18: "A", 19: "A", 20: "B", 21: "B", 22: "C", 23: "C", 24: "A",
  25: "B", 26: "C", 27: "A", 28: "A", 29: "C", 30: "A", 31: "A", 32: "C",
};

const RASCH_V4_MATCHING_KEYS = {
  33: "E",
  34: "B",
  35: "F",
};

const RASCH_V4_OPEN_KEYS = {
  36: { a: ["shtaufenlar"], b: ["konrad iii", "konrad 3"] },
  37: { a: ["bolgariya"], b: ["ferdinand i", "ferdinand 1"] },
  38: { a: ["yetimxon"], b: ["k p fon kaufman", "kaufman", "k p kaufman"] },
  39: { a: ["ioann grinlo"], b: ["fransuzlar"] },
  40: { a: ["kichik osiyo kermon", "kichik osiyo va kermon"], b: ["nishopur ray marv", "nishopur ray", "nishopur marv", "ray marv"] },
  41: { a: ["m chernyayev", "chernyayev"], b: ["aleksandr iii", "aleksandr 3"] },
  42: { a: ["ubaydullaxon"], b: ["hojimxon"] },
  43: { a: ["aleksandr iii", "aleksandr 3"], b: ["nikolay ii", "nikolay 2"] },
  44: { a: ["milliy ittihod va milliy istiqlol", "milliy ittihod milliy istiqlol"], b: ["moskva"] },
  45: { a: ["zobitona"], b: ["madadi lashkar"] },
};

const RASCH_V4_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi dunyo", type: "single", text: "Makedoniyalik Aleksandrning O‘rta Osiyoga qilgan harbiy yurishi natijasida tashkil topgan davlatni aniqlang.", options: ["A) Qadimgi Xorazm davlati", "B) Kidariylar davlati", "C) Kushonlar podsholigi", "D) Yunon-Baqtriya davlati"] },
  { id: 2, section: "closed", topic: "Qadimgi Sharq hukmdorlari", type: "single", text: "Quyidagi tarixiy shaxslarning faoliyati bilan bog‘liq bo‘lgan ma’lumotlar to‘g‘ri ko‘rsatilgan javobni aniqlang. I. Doro I; II. Kserks I; III. Kir II; IV. Doro III. a) Midiya podshosi Astiagni taxtdan ag‘darib, Ekbatanani egallagan; b) «uchli qalpoqli» saklar ustiga yurish qilib, Skunxani asir olgan; c) Gellespont bo‘g‘ozi ustidan ko‘prik qurdirib, Plateya yaqinida mag‘lubiyatga uchragan; d) Gavgamela jangida yengilib, Bess tomonidan o‘ldirilgan; e) Misrni bosib olgan; f) Spartaga flot qurish uchun moliyaviy yordam ko‘rsatgan.", options: ["A) I-b, II-c, III-a, IV-d", "B) I-a, II-e, III-f, IV-c", "C) I-b, II-e, III-a, IV-c", "D) I-a, II-c, III-f, IV-d"] },
  { id: 3, section: "closed", topic: "O'rta asrlar", type: "single", text: "Arab xalifaligi qaysi davlat tomonidan tugatilgan?", options: ["A) Oltin O‘rda davlati", "B) Xulokuiylar davlati", "C) Xorazmshohlar davlati", "D) Buyuk Saljuqiylar davlati"] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyidagi tarixiy voqealar to‘g‘ri xronologik ketma-ketlikda ko‘rsatilgan javobni toping. 1) Xitoyda Sinxay inqilobining boshlanishi; 2) Rossiyada «Qonli yakshanba» voqeasi; 3) Usmonli davlatida «Yosh turklar» inqilobining g‘alaba qozonishi; 4) Eronda Muhammad Alishohning taxtdan tushirilishi; 5) Xitoyda Tunminxuy tashkilotining tuzilishi; 6) prezident Taftning «dollar diplomatiyasi» siyosatini e’lon qilishi.", options: ["A) 2, 5, 3, 4, 1, 6", "B) 5, 2, 3, 4, 6, 1", "C) 2, 5, 4, 3, 6, 1", "D) 5, 2, 4, 3, 1, 6"] },
  { id: 5, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. I. Dotatsiya; II. Konvertatsiya; III. Maksimalistlar; IV. Agressiya; V. Konsepsiya. a) radikal o‘zgarish va islohotlarni talab etuvchi siyosiy oqim; b) tajovuzkorlikka asoslangan harakat; c) sohani rivojlantirishga qaratilgan keng qamrovli loyiha; d) qaytarmaslik sharti bilan beriladigan pul mablag‘i; e) valyuta kursining rasman pasaytirilishi; f) milliy valyutaning erkin almashtirilishi; g) mo‘tadil islohotlarni talab etuvchi oqim.", options: ["A) I-c, II-f, III-g, IV-b, V-d", "B) I-d, II-e, III-g, IV-a, V-c", "C) I-e, II-f, III-a, IV-b, V-c", "D) I-d, II-f, III-a, IV-b, V-c"] },
  { id: 6, section: "closed", topic: "Atamalar", type: "single", text: "Atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. I. Iyerarxiya; II. Globallashuv; III. Strategiya; IV. Sanksiya; V. Konservatizm. a) amal pillapoyasi bo‘yicha bo‘ysunish tartibi; b) yagona namuna asosida bitta tizimga keltirish; c) jahon mamlakatlarining yaqinlashish jarayoni; d) iqtisodiy makon tuzish maqsadida birlashish; e) muayyan vaziyatda aniq vazifani hal etish usuli; f) uzoqqa mo‘ljallangan ta’sir vositalari, maqsadni istiqbolli belgilash; g) parlamentarizm tarafdorlari; h) xalqaro normalarni buzgan davlatga nisbatan cheklov chorasi; i) an’anaviy qadriyatlar tarafdori bo‘lgan siyosiy oqim.", options: ["A) I-b, II-a, III-f, IV-e, V-g", "B) I-a, II-c, III-d, IV-e, V-i", "C) I-a, II-c, III-f, IV-h, V-i", "D) I-b, II-a, III-d, IV-h, V-g"] },
  { id: 7, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang. U XIX asrning 60-yillarida Belgradda tuzilgan bolgar legioni safida turklarga qarshi kurashga tayyorgarlik ko‘rgan. Xalq orasida «Ozodlik havoriysi» nomi bilan mashhur bo‘lgan.", options: ["A) Lyuben Karavelov", "B) Vasil Levskiy", "C) Xristo Botev", "D) Georgiy Rakovskiy"] },
  { id: 8, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang. U 1937–1950-yillarda O‘zKP MK birinchi kotibi bo‘lgan. Uning tashabbusi bilan 1939-yilda Katta Farg‘ona kanali xalq hashari yo‘li bilan qurilgan.", options: ["A) Usmon Yusupov", "B) Akmal Ikromov", "C) Amin Niyozov", "D) Abdujabbor Abdurahmonov"] },
  { id: 9, section: "closed", topic: "Yangi tarix", type: "single", text: "Tarixiy davlatni aniqlang. 1857–1859-yillarda bu yerda mustamlakachilarga qarshi yirik qo‘zg‘olon bo‘lib o‘tgan. 1877-yilda qirolicha Viktoriya bu mamlakat imperatritsasi deb e’lon qilingan.", options: ["A) Afg‘oniston", "B) Misr", "C) Birma", "D) Hindiston"] },
  { id: 10, section: "closed", topic: "Yangi tarix", type: "single", text: "Tarixiy davlatni aniqlang. XIX asrda qojarlar sulolasi boshqargan. Guliston (1813) va Turkmanchoy (1828) shartnomalari bilan Kavkazdagi yerlaridan ayrilgan. «Bobiylar qo‘zg‘oloni» yuz bergan.", options: ["A) Eron", "B) Xitoy", "C) Afg‘oniston", "D) Usmoniylar imperiyasi"] },
  { id: 11, section: "closed", topic: "Yangi tarix", type: "single", text: "XIX asr oxiri – XX asr boshida Rossiyada kapitalizmning shiddatli rivojlanishiga sabab bo‘lgan omillarni aniqlang. 1) «Marshall rejasi»; 2) chet el kapitali kirib kelishi tufayli og‘ir sanoatning ilgarilashi; 3) chetga kapital chiqarishning ustun bo‘lishi; 4) monopoliyalarning vujudga kelishi; 5) Rossiyaga chetdan kapital kiritishning ustun bo‘lishi.", options: ["A) 2, 3, 4", "B) 1, 3, 5", "C) 2, 4, 5", "D) 1, 2, 5"] },
  { id: 12, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Quyidagilardan qaysi biri O‘zbekiston Respublikasi Vazirlar Mahkamasi tarkibiga kiradi?", options: ["A) O‘zbekiston Respublikasi Oliy sudining Raisi", "B) Toshkent shahar Xalq deputatlari Kengashining raisi", "C) Qoraqalpog‘iston Respublikasi Jo‘qorg‘i Kengesining Raisi", "D) Qoraqalpog‘iston Respublikasi Vazirlar Kengashining Raisi"] },
  { id: 13, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "O‘zbekiston Respublikasi Konstitutsiyasiga ko‘ra, mahalliy davlat hokimiyati va fuqarolarning o‘zini o‘zi boshqarish organlariga oid to‘g‘ri ma’lumotlarni aniqlang. 1) fuqarolar yig‘ini raisi tuman hokimi tomonidan tayinlanadi; 2) Xalq deputatlari Kengashi va hokim majburiy qarorlar qabul qiladi; 3) mahalliy byudjetni qabul qilish hokimning mutlaq vakolati; 4) davlat fuqarolarning o‘zini o‘zi boshqarish organlari faoliyatiga ko‘maklashadi; 5) ular davlat hokimiyati organlari tizimiga kiradi.", options: ["A) 2, 4", "B) 1, 2", "C) 3, 4", "D) 1, 5"] },
  { id: 14, section: "closed", topic: "O'rta asrlar", type: "single", text: "Xitoyda qurilgan Buyuk kanal qaysi daryolarni birlashtirgan?", options: ["A) Xuanxe va Yanszi", "B) Tarim va Xuanxe", "C) Xuanxe va Amur", "D) Yanszi va Mekong"] },
  { id: 15, section: "closed", topic: "O'rta asrlar", type: "single", text: "Uzunligi 12 ming kilometrga yetgan Buyuk Ipak yo‘li qaysi shahar orqali o‘tgan?", options: ["A) Bulg‘or", "B) Taxta", "C) Mashhad", "D) Xanson"] },
  { id: 16, section: "closed", topic: "Turkiston tarixi", type: "single", text: "XIX asr oxiri – XX asr boshida Turkiston o‘lkasida paxta yetishtiriladigan eng muhim viloyatlarni aniqlang. 1) Yettisuv; 2) Farg‘ona; 3) Kaspiyorti; 4) Samarqand; 5) Sirdaryo.", options: ["A) 2, 3, 4", "B) 1, 2, 3", "C) 2, 4, 5", "D) 1, 4, 5"] },
  { id: 17, section: "closed", topic: "Qiyosiy jadval", type: "single", image: "images/v4_q17.png", text: "Jadvalda harflar bilan belgilangan kataklarga quyida berilgan ma’lumotlardan moslarini qo‘yib to‘g‘ri javobni toping. Ma’lumotlar: 1) Qo‘qon xonligining tashkil topishi; 2) XIX asr; 3) XVIII asr; 4) XVII asr; 5) Shanxay hamkorlik tashkilotining tuzilishi; 6) Ivan IV ning podsho unvonini olishi; 7) XVI asr; 8) Abdullaxon II ning pul islohoti; 9) Angliyaning respublika deb e’lon qilinishi; 10) Mahmud Torobiy qo‘zg‘oloni; 11) Yuz yillik urushning boshlanishi; 12) Fransiyada Bastiliyaning olinishi; 13) Varshava shartnomasi tashkilotining tuzilishi; 14) O‘zbekiston SSRning tashkil topishi.", options: ["A) a-12, b-1, c-6, d-7, e-9, f-3, g-14, h-5", "B) a-11, b-1, c-12, d-4, e-6, f-2, g-14, h-13", "C) a-11, b-8, c-6, d-4, e-9, f-2, g-14, h-5", "D) a-12, b-8, c-6, d-4, e-9, f-3, g-1, h-13"] },
  { id: 18, section: "closed", topic: "Temuriylar", type: "single", text: "Amir Temur 1387–1393-yillarda Janubiy Eronni egallab, qaysi sulola hukmronligini tugatgan?", options: ["A) muzaffariylar", "B) jaloyiriylar", "C) sarbadorlar", "D) kartlar"] },
  { id: 19, section: "closed", topic: "Yangi tarix", type: "single", text: "XVI asr oxirida ispan flotini tor-mor etib, dengizdagi hukmronlikni qo‘lga kiritgan va «dengizlar malikasi» deb atala boshlagan davlatni aniqlang.", options: ["A) Angliya", "B) Portugaliya", "C) Fransiya", "D) Niderlandiya"] },
  { id: 20, section: "closed", topic: "Ikkinchi jahon urushi", type: "single", text: "Ikkinchi jahon urushi yillarida Sovet Ittifoqi Qahramoni unvoniga sazovor bo‘lgan o‘zbekistonliklarni toping. 1) Qo‘chqor Turdiyev; 2) Ahmadjon Mamajonov; 3) Samig‘ Abdullayev; 4) Sobir Rahimov; 5) Qudrat Suyunov; 6) Hoshim Ismoilov.", options: ["A) 1, 3, 4", "B) 1, 3, 5", "C) 1, 3, 6", "D) 2, 5, 6"] },
  { id: 21, section: "closed", topic: "Eyler-Venn", type: "single", image: "images/v4_q21.png", text: "Quyida berilgan ma’lumotlarni tahlil qilib, Eyler-Venn diagrammasiga (Saudiya Arabistoni — I, Quvayt — II, umumiy — III) mos keladigan javobni aniqlang. a) 1961-yilda to‘liq mustaqillikka erishgan; b) podshoh Abdulloh davrida Jahon savdo tashkilotiga a’zo bo‘lgan; c) 1960-yilda tuzilgan OPEK tashkilotining asoschilaridan biri bo‘lgan; d) pul birligi – dinor; e) 1971-yilda mustaqillikka erishgan; f) 1990-yillarda mamlakat tarixidagi birinchi konstitutsiya qabul qilingan; g) Janubi-g‘arbiy Osiyoda joylashgan; h) pul birligi – rial; i) 1990-yilda Iroq tomonidan bosib olinib, 1991-yilda xalqaro koalitsiya tomonidan ozod qilingan.", options: ["A) I – c, f, i; II – d, e, g; III – b, h", "B) I – b, f, h; II – a, d, i; III – c, g", "C) I – b, d, e; II – a, f, i; III – c, g", "D) I – c, d, i; II – f, g, h; III – b, c"] },
  { id: 22, section: "closed", topic: "Xarita tahlili", type: "single", image: "images/v4_q22.png", text: "1996-yilda Shanxayda bo‘lib o‘tgan uchrashuvda «Shanxay beshligi» tuzilgan. Xaritada shu birlashmani tashkil etgan davlatlar qaysi raqamlar bilan belgilangan?", options: ["A) 1, 3, 4, 5, 8", "B) 1, 2, 4, 5, 6", "C) 1, 3, 4, 6, 7", "D) 2, 3, 6, 7, 8"] },
  { id: 23, section: "closed", topic: "Madaniyat", type: "single", text: "XVIII asrda portret va peyzaj janrida ijod qilib, Yevropada mashhur bo‘lgan amerikalik rassomlarni aniqlang.", options: ["A) Uinslou Homer va Jeyms Uistler", "B) Jon Konstebl va Uilyam Terner", "C) Benjamin Uest va Jon Kopli", "D) Jan Fransua Mille va Gyustav Kurbe"] },
  { id: 24, section: "closed", topic: "Buxoro xonligi", type: "single", text: "Buxoro xonligida davlat muassasalari, qo‘shin va xon xonadoni xarajatlarini qoplash uchun to‘lanadigan soliq qanday atalgan?", options: ["A) ixrojot", "B) madadi lashkar", "C) zobitona", "D) zakot"] },
  { id: 25, section: "closed", topic: "Xiva xonligi", type: "single", text: "Xiva xoni Muhammad Rahimxon I hukmronligi davrida soliq tizimida o‘tkazilgan islohotga ko‘ra, soliqlarning muntazam undirilishiga ... erishdi. 1) mahalliy hokimlar tomonidan yig‘ilishi tartibi; 2) davlat amaldorlari tomonidan yig‘ilishi tartibi; 3) mahalliy hokimlar tomonidan yig‘ilishiga chek qo‘yish; 4) davlat amaldorlari tomonidan yig‘ilishiga chek qo‘yish.", options: ["A) 1, 4", "B) 2, 3", "C) 3, 4", "D) 1, 2"] },
  { id: 26, section: "closed", topic: "Sovet davri", type: "single", text: "1931-yildan boshlab Bauman (hozirgi Shofirkon) tumanidagi qaysi qishloq sovetlari hududida «quloqlar» posyolkasi barpo qilingan?", options: ["A) Jilvon va Varaxsha", "B) Romitan va Ko‘li Odina", "C) Jilvon va Ko‘li Odina", "D) Varaxsha va Romitan"] },
  { id: 27, section: "closed", topic: "Madaniyat", type: "single", text: "Uchli arkalar, xochsimon tarhli binolar qurish va derazalariga vitraj qo‘yish imkonini bergan me’moriy uslub nima deb atalgan?", options: ["A) gotika uslubi", "B) roman uslubi", "C) barokko uslubi", "D) vizantiya uslubi"] },
  { id: 28, section: "closed", topic: "Allomalar", type: "single", text: "Asarlar va ularning mualliflari to‘g‘ri moslashtirilgan javobni toping. 1) «Ihyou ulumid-din»; 2) «Kitob fitoyi val xurub»; 3) «Ash-Shamoil an-nabaviya»; 4) «Navodir al-usul fi ma’rifat axbor ar-Rasul». a) Hakim Termiziy; b) Imom Buxoriy; c) Imom G‘azzoliy; d) Abu Nasr Forobiy; e) Abu Muin Nasafiy; f) Imom Termiziy.", options: ["A) 1-c, 2-d, 3-f, 4-a", "B) 1-f, 2-b, 3-c, 4-d", "C) 1-f, 2-d, 3-c, 4-a", "D) 1-c, 2-b, 3-f, 4-d"] },
  { id: 29, section: "closed", topic: "Allomalar", type: "single", text: "XVI asrda Muhammad Shayboniyxon davrida yozilgan «Mehmonnomayi Buxoro» asarining muallifi kim?", options: ["A) Muhammad Solih", "B) Hofiz Tanish Buxoriy", "C) Fazlulloh ibn Ro‘zbehon", "D) Kamoliddin Binoiy"] },
  { id: 30, section: "closed", topic: "Allomalar", type: "single", text: "Mualliflar va ularning asarlari to‘g‘ri moslashtirilgan javobni toping. I. Abu Nasr Forobiy; II. Muso al-Xorazmiy; III. Johiz; IV. Abu Rayhon Beruniy. a) «Ihyou ulum id-din»; b) «Kitob ar-ruhoma»; c) «Manoqib al-atrok»; d) «Saydana»; e) «Adab an-nafs»; f) «Asashrat al-Fazila».", options: ["A) I-f, II-b, III-c, IV-d", "B) I-a, II-b, III-c, IV-d", "C) I-f, II-d, III-c, IV-b", "D) I-e, II-b, III-c, IV-d"] },
  { id: 31, section: "closed", topic: "Voqea va natija", type: "single", text: "Tarixiy voqea va uning natijasi o‘zaro NOMUVOFIQ berilgan qatorlarni aniqlang. 1) Qo‘qon-Xitoy shartnomasi (1832) – savdo taqiqlandi; 2) 1905–1907 inqilobi – Davlat Dumasi ta’sis etildi; 3) Taypinlar qo‘zg‘oloni – Sin sulolasi ag‘darildi; 4) Fidel Kastro hokimiyatga kelishi – Karib inqirozi barham topdi; 5) Ikkinchi jahon urushi – BMT tuzildi; 6) Birinchi salib yurishi – Quddus qirolligi tugatildi.", options: ["A) 1, 3, 4, 6", "B) 1, 3, 5, 6", "C) 1, 2, 4, 5", "D) 2, 3, 5, 6"] },
  { id: 32, section: "closed", topic: "Fan tarixi", type: "single", text: "XIX asr oxiri – XX asr boshida fizikadan boshlanib, fanning barcha sohalarini qamrab olgan ilmiy-texnik inqilob avvalo qaysi olimlarning nomi bilan bog‘liq?", options: ["A) Ernest Rezerford va Nils Bor", "B) Vilgelm Rentgen va Anri Bekkerel", "C) Maks Plank va Albert Eynshteyn", "D) Per Kyuri va Mariya Kyuri"] },
  { id: 33, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea natijasida Germaniyada Veymar respublikasi davri boshlangan?", options: RASCH_V4_SHARED_33_35_OPTIONS },
  { id: 34, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea Jon Kennedi va Nikita Xrushchyov nomi bilan bog‘liq?", options: RASCH_V4_SHARED_33_35_OPTIONS },
  { id: 35, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea boshqalariga nisbatan eng avval sodir bo‘lgan?", options: RASCH_V4_SHARED_33_35_OPTIONS },
  { id: 36, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Muqaddas Rim imperiyasi hukmdorlari salib yurishlarida faol ishtirok etgan.", labelA: "a) Salib yurishlarida eng ko‘p hukmdori qatnashgan sulola nomini yozing:", labelB: "b) Ushbu suloladan salib yurishida birinchi bo‘lib qatnashgan hukmdor nomini yozing:" },
  { id: 37, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1913-yil yozida Bolqon yarimorolida Ikkinchi Bolqon urushi boshlandi.", labelA: "a) Ikkinchi Bolqon urushini boshlab bergan davlat nomini yozing:", labelB: "b) Ushbu davlatda chorak asrdan ko‘proq hukmronlik qilgan shaxs nomini yozing:" },
  { id: 38, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1878-yilda Andijonda mustamlakachilarga qarshi qo‘zg‘olon ko‘tarildi.", labelA: "a) Andijondagi qo‘zg‘olonga boshchilik qilgan shaxs nomini yozing:", labelB: "b) Ushbu qo‘zg‘olon ko‘tarilgan paytda Turkiston general-gubernatori bo‘lgan shaxs nomini yozing:" },
  { id: 39, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1402-yilda Anqara jangida Boyazid I tor-mor etilgach, Yevropada Amir Temur nomi keng tanildi.", labelA: "a) Rim papasi va Fransiya qiroli Karl VI ning elchisi nomini yozing:", labelB: "b) Amir Temurning oltin haykalchasini quydirib, «Yevropa xaloskoriga» deb yozgan xalq nomini yozing:" },
  { id: 40, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XII asrda Saljuqiylar davlatining zaiflashuvi uning parchalanishiga olib keldi.", labelA: "a) Saljuqiylar davlatidan birinchi bo‘lib ajralib chiqqan hududlardan ikkitasini yozing:", labelB: "b) Xorazmshoh Takash 1187–1193-yillarda egallagan shaharlardan ikkitasini yozing:" },
  { id: 41, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1865-yilda Orenburg general-gubernatorligi tarkibida Turkiston viloyati tuzildi.", labelA: "a) Turkiston viloyatining harbiy gubernatori etib kim tayinlangan?", labelB: "b) Keyinchalik uni Turkiston general-gubernatori lavozimiga tayinlagan Rossiya imperatorining nomini yozing:" },
  { id: 42, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XVI asrda Buxoro xonligi hukmdorlari Xorazmni bo‘ysundirish uchun yurish qildilar.", labelA: "a) Avaneshxon bilan kurashib, Xorazmni bo‘ysundirgan Buxoro hukmdori kim edi?", labelB: "b) Abdullaxon II 1593-yilda Xivani egallaganida Xiva xonligining hukmdori kim bo‘lgan?" },
  { id: 43, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Turkiston general-gubernatorlari Rossiya imperatorlari tomonidan tayinlangan.", labelA: "a) N. Rozenbaxni (1884–1889) tayinlagan imperator nomini yozing:", labelB: "b) A. Samsonovni (1909–1914) tayinlagan imperator nomini yozing:" },
  { id: 44, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1929–1931-yillarda Munavvarqori Abdurashidxonov boshchiligidagi 87 kishi qamoqqa olinib sud qilindi.", labelA: "a) Ularga qaysi ikki tashkilot a’zolari degan ayb qo‘yilgan?", labelB: "b) Ulardan otishga hukm qilingan 15 nafari qaysi shahar atrofida otib tashlangan?" },
  { id: 45, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Buxoro xonligida asosiy soliq xiroj bo‘lgan.", labelA: "a) Hukmdor uchun yig‘iladigan maxsus soliq qanday nomlangan?", labelB: "b) Harbiy soliq qanday nomlangan?" },
];

// === 5-VARIANT (RASCH MOCK TEST) ===
const RASCH_V5_SHARED_33_35_OPTIONS = [
  'A) 1989-yili o\'tkazilgan prezidentlik saylovlarida Xristian-demokratik partiyasi (XDP) yetakchisi Patrisio Eyvin g\'olib chiqdi.',
  'B) 1989-yili "Birdamlik" harakati vakillari hokimiyatga keldi.',
  'C) 1992-yilgi saylovlarda demokratik lider – Sali Berisha prezident etib saylandi.',
  'D) 1990-yildan bosh vazir lavozimini boshqa bir tajribali siyosatchi – Sulaymon Demirel egalladi.',
  'E) 1975-yili qirol Xuan Karlos I taxtga o\'tirdi va davlat boshlig\'i lavozimini egalladi.',
  'F) 1946-yili Amir Abdulloh I ibn Husayn mamlakat podshohi (maliki) bo\'ldi.',
];

const RASCH_V5_CLOSED_KEYS = {
  1: "B", 2: "A", 3: "B", 4: "C", 5: "B", 6: "A", 7: "D", 8: "D",
  9: "D", 10: "B", 11: "C", 12: "C", 13: "A", 14: "B", 15: "C", 16: "B",
  17: "A", 18: "A", 19: "C", 20: "C", 21: "D", 22: "B", 23: "C", 24: "B",
  25: "B", 26: "D", 27: "D", 28: "B", 29: "C", 30: "A", 31: "A", 32: "A",
};

const RASCH_V5_MATCHING_KEYS = {
  33: "A",
  34: "D",
  35: "F",
};

const RASCH_V5_OPEN_KEYS = {
  36: { a: ["xuloku", "huloku"], b: ["yuan"] },
  37: { a: ["yangi granada", "yangi grenada"], b: ["xose san martin", "san martin"] },
  38: { a: ["xorazm"], b: ["choch", "shosh"] },
  39: { a: ["anzyus", "anzus"], b: ["sento", "cento"] },
  40: { a: ["qurama"], b: ["mixail pyodorovich romanov", "mixail fyodorovich romanov", "mixail pyodovich romanov", "mixail romanov"] },
  41: { a: ["sharl de gol", "de gol", "sharl de goll", "de goll"], b: ["tito", "iosip broz tito", "b. tito", "bitito"] },
  42: { a: ["imomqulixon"], b: ["abulfayzxon"] },
  43: { a: ["misr"], b: ["anvar sadat"] },
  44: { a: ["belarussiya", "belorussiya", "belarus"], b: ["florens naytingel", "florens naytingeyl"] },
  45: { a: ["spinola", "antonio de spinola"], b: ["mariu suaresh", "suaresh", "mariu suares", "suares"] },
};

const RASCH_V5_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi dunyo", type: "single", text: "Quyidagilar orasidan nomuvofiqlikka yo'l qo'yilgan javobni aniqlang.", options: ["A) Leonid – Sparta davlati podshosi", "B) Demetriy – Afina davlati podshosi", "C) Doro III – Ahamoniylar davlati podshosi", "D) Mitridat I – Parfiya davlati hukmdori"] },
  { id: 2, section: "closed", topic: "Qadimgi Sharq hukmdorlari", type: "single", text: "Quyidagi hukmdorlar va ularga tegishli ma'lumotlar to'g'ri ko'rsatilgan javoblarni aniqlang. 1) Chandragupta; 2) Antiox; 3) Demetriy. a) Mauriya davlatiga asos soldi; b) Mauriya davlati rivojlanishda yuksak taraqqiyotga erishdi; c) Salavkiylar davlatini 20 yildan ortiq boshqardi; d) Kushon davlatini 20 yildan ortiq boshqardi; e) Yunon-Baqtriya davlati eng katta sarhadlarga ega bo'ldi; f) Yunon-Baqtriya davlatiga asos soldi.", options: ["A) 1-a, 2-c, 3-e", "B) 1-a, 2-d, 3-f", "C) 1-a, 2-c, 3-f", "D) 1-b, 2-c, 3-e"] },
  { id: 3, section: "closed", topic: "O'rta asrlar", type: "single", text: "O'rta asrlarda... 1) Sharqiy slavyan xalqlari – beloruslar; 2) Janubiy slavyan xalqlari – bolgarlar; 3) G'arbiy slavyan xalqlari – ? 4) Sharqiy Afrika xalqlari – ? a) polyaklar; b) serblar; c) tigre; d) tuareg; e) barbarlar.", options: ["A) 3 – b, 4 – e", "B) 3 – a, 4 – c", "C) 3 – a, 4 – d", "D) 3 – b, 4 – c"] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyida berilgan ma'lumotlar to'g'ri xronologik ketma-ketlikda berilgan javobni aniqlang. 1) Buyuk Britaniya Misr hukumatidan O'rtayer dengizidan Hind okeaniga chiqishga imkon beruvchi Suvaysh kanalining 45% aksiyasini sotib oldi; 2) Rossiya Xiva xonligini vassal davlatga aylantirdi; 3) Efiopiya – Sudan urush harakatlari boshlandi; 4) F. Lyofler bo'g'ma tug'diruvchi mikrobni topdi; 5) Fransiyada Pensiya to'g'risida qonun qabul qilindi; 6) Xitoyning janubida \"Ikkinchi inqilob\" deb nomlangan isyon boshlandi.", options: ["A) 2, 1, 4, 3, 6, 5", "B) 2, 1, 3, 4, 5, 6", "C) 2, 1, 4, 3, 5, 6", "D) 2, 1, 4, 6, 3, 5"] },
  { id: 5, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to'g'ri moslashtirilgan javobni toping. I. Duma; II. Eserlar; III. Kadetlar; IV. Delegat. a) Rossiya imperiyasining qonun chiqaruvchi hokimiyati, shahar dumasi – shaharning o'zini o'zi boshqarish organi; b) Sotsial revolyutsionerlar nomidan olingan bo'lib, ular sovetlar ichida dehqonlar manfaatini himoya qiluvchi guruh bo'lgan; c) Rossiyada 1905-yilda tashkil topgan, konstitutsion-demokratik partiya deb ataluvchi partiyaning a'zolari; d) Biror tashkilot, jamoa tomonidan vakolatli qilib saylab yoki tayinlab yuborilgan vakil; e) Hukumatning, biror tashkilotning muhim bir hujjatni, qonunni, voqeani ko'pchilik e'tiboriga yetkazuvchi bayonoti.", options: ["A) I – a; II – c; III – b; IV – d", "B) I – a; II – b; III – c; IV – d", "C) I – e; II – c; III – b; IV – d", "D) I – e; II – b; III – c; IV – d"] },
  { id: 6, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to'g'ri moslashtirilgan javobni toping. I. Konservativ; II. Manifest; III. Muxolifat; IV. Monokultura. a) Qarama-qarshi fikrda bo'lgan, qarshi chiquvchi, qarshi; b) Hukumatning muhim voqea munosabati bilan xalqqa qilgan yozma murojaati, qonun kuchiga teng hujjat; c) Vaqtincha, muayyan muddatga tuzilgan hukumat; d) Eski tuzum tarafdorlari, islohotlar va o'zgarishlarga qarshi turuvchilar; e) Almashlab ekishga amal qilmagan holda dalada faqat bir xil ekinni muttasil yetishtirish.", options: ["A) I-d, II-b, III-a, IV-e", "B) I-d, II-c, III-b, IV-e", "C) I-d, II-e, III-c, IV-b", "D) I-d, II-c, III-b, IV-a"] },
  { id: 7, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang. Ushbu shaxs AQShning 39-prezidenti. 1976-yili bo'lib o'tgan prezidentlik saylovlarida g'alaba qozonadi. Bundan avval 1963-yildan 1967-yilgacha Jorjiya shtati senatori bo'lib faoliyat yuritgan va 1971-yildan 1975-yilgacha Jorjiyaning 76-gubernatori lavozimida ishlagan. U 2002-yili Nobel Tinchlik mukofoti bilan taqdirlanadi.", options: ["A) R. Nikson", "B) R. Reygen", "C) L. Jonson", "D) J. Karter"] },
  { id: 8, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang. Ushbu shaxs 1897-yili tug'ilgan. U o'zbeklar orasida O'rta Osiyo Davlat Universitetidagi fizika-matematika fakultetiga birinchilardan bo'lib o'qishga kirdi va 1930-yili o'qishni muvaffaqiyatli tugatdi. 1931-yili professor unvoni, 1939-yilda fizika-matematika fanlari doktori ilmiy darajasi berilgan. 1943-yil 4-noyabrda tashkil etilgan O'zbekiston SSR Fanlar akademiyasining ilk prezidenti etib saylangan.", options: ["A) Muxtor Ashrafiy", "B) Jalolxon Azizxonov", "C) O'rol Tansiqboev", "D) T. Qori-Niyoziy"] },
  { id: 9, section: "closed", topic: "Afrika tarixi", type: "single", text: "Quyidagi ma'lumotlar qaysi tarixiy davlat haqida ekanligini aniqlang. Ushbu davlat G'arbiy Sudanda VIII asrda vujudga kelib, X asrda o'z taraqqiyotining cho'qqisiga erishadi. Davlatning daromad manbalaridan biri savdodan keladigan boj to'lovlari edi. Lekin mamlakatning katta boyligi oltin bo'lgan. Davlat podshosi va zodagonlari oltin va tuz savdosidan katta foyda olgan. Marokash sultoni XI asrning ikkinchi yarmida bosib oladi.", options: ["A) Songai davlati", "B) Mali davlati", "C) Aksum davlati", "D) Gana davlati"] },
  { id: 10, section: "closed", topic: "O'rta asrlar", type: "single", text: "Tarixiy davlatni aniqlang. Ushbu davlat hukmdorlari davrida mamlakatni boshqarishda dastavval ixcham boshqaruv ma'muriyatini tashkil etdilar. U amir dargohi va devonlar (vazirliklar)dan iborat edi. Narshaxiyning yozishicha, davlat boshqaruvi asosan o'nta devon orqali idora etilib, ular orasida vazir devoni bosh boshqaruv mahkamasi hisoblanardi.", options: ["A) Safforiylar davlati", "B) Somoniylar davlati", "C) Tohiriylar davlati", "D) Saljuqiylar davlati"] },
  { id: 11, section: "closed", topic: "Yangi tarix", type: "single", text: "Quyidagilardan XIX asrning so'nggi choragida \"Jahon ustaxonasi\" nomini olgan Buyuk Britaniya iqtisodiy jihatdan orqada qolishiga sabab bo'lgan omillar to'g'ri keltirilgan javobni aniqlang. 1) Kapitalning asosan chetga chiqarilishi; 2) Mayda tovarlar ishlab chiqarishning ko'pligi; 3) Harbiy xarajatlarni ko'paytirilganligi; 4) Yosh rivojlanayotgan davlatlar ingliz tovarlariga katta boj to'lovlari joriy etganligi; 5) Mamlakatda anarxistik, shovinistik kuchlarning keskin faollashuvi; 6) Tashqi iqtisodiyotda Germaniyaga juda ko'plab yon berishlar.", options: ["A) 1, 4, 6", "B) 2, 3, 5", "C) 1, 3, 4", "D) 2, 4, 6"] },
  { id: 12, section: "closed", topic: "O'rta Osiyo tarixi", type: "single", text: "Quyida berilgan ma'lumotlardan qaysi biri XX asrning birinchi yarmi O'rta Osiyo davlatlari tarixi uchun xos?", options: ["A) Vose boshchiligidagi qo'zg'olonning boshlanishi", "B) Buxoro amirligi hududida dastlabki rus qishloqlarining vujudga kelishi", "C) Fayzulla Xo'jayev rahbarligida «Inqilobchi yosh buxoroliklarning Turkistondagi markaziy byurosi»ning tuzilishi", "D) Kaspiyorti temiryo'lining qurilishi"] },
  { id: 13, section: "closed", topic: "Xiva xonligi", type: "single", text: "Xiva xoni Abulg'oziy Bahodirxonning davlatchilikni mustahkamlashga qaratilgan islohotlari to'g'ri ko'rsatilgan javob variantini aniqlang. 1) Ayrim viloyatlarning hokimligiga urug' boshliqlari tayinlash joriy qilindi; 2) bekor qilindi; 3) Amudaryoning quyi oqimida yashovchi aholini to'rtta birlashmaga bo'ldi; 4) yuqori oqimida yashovchi aholini to'rtta birlashmaga bo'ldi; 5) Har bir qabilaviy guruhga inoq tayinlanishi joriy qilindi; 6) bekor qilindi; 7) Urug'larning yuqori tabaqasidan xonga maslahatchilik qiladigan kishilar guruhi ajratib olishi belgilandi; 8) bekor qilindi.", options: ["A) 1, 3, 5, 7", "B) 2, 4, 6, 8", "C) 1, 4, 5, 7", "D) 2, 3, 5, 8"] },
  { id: 14, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Quyidagilardan Mustaqil O'zbekiston Respublikasi tarixida 1991-yil 18-noyabr kuni bo'lib o'tgan voqea to'g'ri ko'rsatilgan javobni aniqlang.", options: ["A) \"O'zbekiston Respublikasining Konstitutsiyasini qabul qilish to'g'risida\"gi qonun qabul qilindi", "B) \"O'zbekiston Respublikasining davlat bayrog'i to'g'risida\"gi qonunni qabul qildi", "C) \"O'zbekistonning davlat ramzlari to'g'risida\" maxsus qaror qabul qildi", "D) Ilk bor O'zbekiston Respublikasi Prezidentligiga muqobillik asosida saylov bo'lib o'tdi"] },
  { id: 15, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Mustaqil O'zbekiston tarixiga oid ma'lumotlar to'g'ri muvofiqlashtirilgan javobni aniqlang. 1) 1995-yil; 2) 1996-yil; 3) 2016-yil; 4) 2017-yil. a) Alisher Navoiy yili; b) Ahmad Yassaviy yili; c) Abu Ali Ibn Sino yili; d) Amir Temur yili; e) Keksalarni e'zozlash yili; f) Sog'lom ona va bola yili; g) Xalq bilan muloqot va inson manfaatlari yili; h) Faol tadbirkorlik, innovatsion g'oyalar va texnologiyalarni qo'llab-quvvatlash yili.", options: ["A) 1-a; 2-b; 3-g; 4-h", "B) 1-c; 2-d; 3-e; 4-h", "C) 1-b; 2-d; 3-f; 4-g", "D) 1-c; 2-d; 3-g; 4-h"] },
  { id: 16, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "O'zbekiston Respublikasi Prezidentining 2016-yil oktabrdagi farmoyishiga muvofiq qaysi hududlarda erkin iqtisodiy zonalar tashkil etiladi? 1) \"Urgut\"; 2) \"Angren\"; 3) \"G'ijduvon\"; 4) \"Chortoq\"; 5) \"Qo'qon\"; 6) \"Hazorasp\".", options: ["A) 1, 2, 3, 4", "B) 1, 3, 5, 6", "C) 1, 2, 4, 5", "D) 1, 3, 4, 6"] },
  { id: 17, section: "closed", topic: "Xarita tahlili", type: "single", image: "images/v5_q17.png", text: "Quyidagi xaritada yulduzcha bilan ko'rsatilgan davlat haqida to'g'ri ma'lumotlarni aniqlang. 1) XVI asr boshida ispanlar ushbu hududga bostirib kirib uning qirg'oq bo'yi hududlarini bosib oladi; 2) 1510-yilda Ispanlar tomonidan bosib olinadi; 3) XVI asrdan boshlab, ispanlar va turklar ushbu hududga qiziqish bildira boshlaydi; 4) XVI asrda yirik yanicharlar korpusi, harbiy kemalar, artilleriya va moliyaviy yordam keladi; 5) 1574-yilda Usmoniylar qo'liga o'tadi; 6) 1551-yilda Usmoniylar qo'liga o'tadi.", options: ["A) 3, 5", "B) 1, 6", "C) 3, 4", "D) 2, 4"] },
  { id: 18, section: "closed", topic: "Voqea va natija", type: "single", text: "Tarixiy voqea va uning natijasi o'zaro mos berilgan qatorlarni aniqlang. 1) 1832-yilda Aleksandr Bryons boshchiligidagi ingliz missiyasi Buxoroga kelishi – Buyuk Britaniyaning Buxoro amirligiga ta'sirining kuchayishi; 2) 1877–1878-yillardagi Rossiya-Turkiya urushi – San-Stefano shartnomasining imzolanishi; 3) Qo'qon xonligi taxtiga Olimxon o'tirishi – \"Qipchoqlar qirg'ini\"ning uyushtirilishi; 4) 1891-yilda Braziliyada Konstitutsiyaning qabul qilinishi – Respublika tuzumining o'rnatilishi; 5) Yaponiyada Mutsixito imperatorlik tojini kiyishi – \"Meydzi islohotlari\"ning boshlanishi; 6) 1917-yil Antanta davlatlari va Ruminiya o'rtasida shartnoma imzolanishi – Ruminiyaning Ikkinchi jahon urushiga kirishi.", options: ["A) 1, 2, 4, 5", "B) 2, 3, 5, 6", "C) 1, 3, 4, 6", "D) 3, 4, 5, 6"] },
  { id: 19, section: "closed", topic: "Qiyosiy jadval", type: "single", text: "Quyidagi jadvalda berilgan davlat, voqea va voqea sodir bo'lgan asr to'g'ri ko'rsatilgan javob variantini aniqlang. 1) Fransiya – Hududining 1/3 qismi inglizlar qo'liga o'tdi – XV; 2) Somoniylar – Harbiy askarlar g'alayoni ko'tarildi – X; 3) Angliya – \"Sharafli inqilob\" sodir bo'ldi – XVIII; 4) Eron – Shoh inglizlar va ruslar yordamida aksiinqilobiy davlat to'ntarishi o'tkazdi – XX; 5) Buxoro xonligi – Mir Arab madrasasi bunyod etildi – XVII; 6) Xiva xonligi – Xorazm maqomlari xalqning daxlsiz mulki deb e'lon qilindi – XIX.", options: ["A) 1, 3, 4", "B) 1, 3, 5", "C) 2, 4, 6", "D) 2, 4, 5"] },
  { id: 20, section: "closed", topic: "Eyler-Venn", type: "single", image: "images/v5_q20.png", text: "Quyidagi ma'lumotlarni tahlil qilib, Eyler-Venn diagrammasiga (Muhammad Rahimxon I — I, Olloqulixon — II, Umumiy — III) mos keladigan javobni toping. a) Yirik zodagonlar va Orolbo'yi o'zbeklari qarshiligi sindiriladi; b) Arabxon va Muhammad Amin inoq madrasalari qaytadan quriladi; c) Xiva shahri atrofi mudofaa devori bilan o'raladi; d) Mamlakatda nisbiy barqarorlik ta'minlanadi; e) Oliy Kengash ta'sis etiladi; f) Turkman va qoraqalpoqlarning qo'zg'olonlari bostiriladi; g) Ichan qal'ada keng ko'lamli bunyodkorlik ishlari amalga oshiriladi; h) Davlat siyosiy jihatdan birlashtiriladi.", options: ["A) I – a, d, e; II – b, c, f; III – h", "B) I – b, d, e; II – a, f, h; III – c", "C) I – a, d, e; II – b, c, f; III – g", "D) I – a, c, e; II – b, d, f; III – h"] },
  { id: 21, section: "closed", topic: "Arxeologiya", type: "single", text: "Quyidagilardan Bronza davriga oid to'g'ri ko'rsatilgan manzilgoh (yodgorlik) nomi berilgan javobni aniqlang.", options: ["A) Zarautsoy", "B) Qoratepa", "C) Fayoztepa", "D) Zamonbobo"] },
  { id: 22, section: "closed", topic: "Yangi tarix", type: "single", text: "Quyidagilardan U. Gladston hukumati davrida amalga oshirilgan islohotlarni toping. 1) tred-yunionlarga o'z huquqlarini sudda himoya qilish huquqi berildi; 2) ish tashlashlar o'tkazilishiga ruxsat etildi; 3) 10 yoshdan kichik bolalarni ishga qabul qilish taqiqlandi; 4) Maktab islohoti o'tkazildi; 5) haftada 54 soatlik ish vaqti belgilandi; 6) Parlamentga saylovlarning yashirin ovoz berish yo'li bilan o'tkazilishi joriy etildi.", options: ["A) 1, 3, 4, 5", "B) 1, 2, 4, 6", "C) 1, 2, 3, 6", "D) 1, 3, 4, 6"] },
  { id: 23, section: "closed", topic: "Jahon tarixi", type: "single", text: "XX asrning ikkinchi yarmi XXI asr boshlarida Janubi-Sharqiy Osiyo mintaqasidagi qaysi davlatlar jadal modernizatsiyalashni amalga oshiradi? 1) Janubiy Koreya; 2) Bruney; 3) Nepal; 4) Tayvan; 5) Singapur; 6) Kambodja; 7) Gonkong.", options: ["A) 2, 3, 5, 6", "B) 1, 2, 4, 7", "C) 1, 4, 5, 7", "D) 2, 3, 4, 6"] },
  { id: 24, section: "closed", topic: "Buxoro xonligi", type: "single", text: "Quyidagilardan ma'lum davrlarda Xorazm (Xiva xonligi)ni o'ziga bo'ysundirgan shayboniy Buxoro hukmdorlarini aniqlang. a) Ubaydullaxon; b) Abdullaxon II; c) Subxonqulixon; d) Ubaydullaxon II.", options: ["A) a, b, c", "B) a, b", "C) a, b, d", "D) a, c"] },
  { id: 25, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Islom Karimovning BMT Bosh Assambleyasidagi ilk ma'ruzasi (a) va Shavkat Mirziyoyevning BMT Bosh Assambleyasidagi ilk ma'ruzasi (b) bo'lib o'tgan yillar to'g'ri ko'rsatilgan javobni aniqlang.", options: ["A) a – 1992-yil dekabr va b – 2016-yil oktyabr", "B) a – 1993-yil sentabr va b – 2017-yil sentabr", "C) a – 1993-yil noyabr va b – 2017-yil dekabr", "D) a – 1992-yil sentabr va b – 2018-yil sentabr"] },
  { id: 26, section: "closed", topic: "Jadidchilik", type: "single", text: "O'rta Osiyoda taraqqiyparvarlar mutaassiblik, loqaydlik, qoloqlikka qarshi kurashda qaysi yo'nalishlarni USTUVOR deb hisoblaganlar? 1) o'lkada yangi usul maktablari tarmog'ini kengaytirish; 2) o'lkani boshqarish yuzasidan islohotlar o'tkazish; 3) qobiliyatli yoshlarni chet elga o'qishga yuborish; 4) mahalliy aholi huquqlarini kengaytirish; 5) turli ma'rifiy jamiyatlar va teatr truppalari tuzish, gazeta va jurnallar chop etish; 6) Davlat Dumasidan o'rin ajratish.", options: ["A) 1, 4, 6", "B) 2, 3, 5", "C) 2, 4, 6", "D) 1, 3, 5"] },
  { id: 27, section: "closed", topic: "Qadimgi dunyo madaniyati", type: "single", text: "O'zaro MUVOFIQLIK SAQLANMAGAN javobni aniqlang. I) Qadimgi Misr; II) Qadimgi Yunoniston; III) Mesopotamiya; IV) Qadimgi Rim. a) Sina; b) Yupiter; c) Demetra; d) Anubis; e) Shamash; f) Femida; g) Fortuna; h) Tot; i) Gefest. 1) marhumlar xudosi; 2) temirchilik xudosi; 3) dengiz xudosi; 4) oy ma'budi; 5) donishmandlik ma'budi; 6) taqdir ilohasi; 7) quyosh xudosi; 8) dehqonchilik ilohasi; 9) bahor va sevgi ilohasi.", options: ["A) I – d-1; II – i-2; III – a-4; IV – g-6", "B) I – d-1; II – i-2; III – e-7; IV – g-6", "C) I – h-5; II – c-8; III – a-4; IV – g-6", "D) I – d-1; II – i-5; III – a-4; IV – b-3"] },
  { id: 28, section: "closed", topic: "O'rta asrlar", type: "single", text: "XI asrning o'rtalarida huquqshunoslik va falsafa fakultetlaridan iborat universitet ochilgan davlat nomi berilgan javobni aniqlang.", options: ["A) Kiyev Rusi", "B) Vizantiya", "C) Fransiya", "D) Angliya"] },
  { id: 29, section: "closed", topic: "Fan tarixi", type: "single", text: "Quyidagilardan XII asrda boshqa tillarga tarjima qilingan asarlar berilgan javobni aniqlang. 1) \"Minerologiya\"; 2) \"Geodeziya\"; 3) \"Al-jabr val-muqobala\"; 4) \"Samoviy harakatlar va umumiy ilmi nujum\"; 5) \"Al-jome as-sahih\"; 6) \"Baxt – saodatga erishuv haqida\"; 7) \"Al-qonun fit-tib\".", options: ["A) 2, 5, 7", "B) 3, 4, 5", "C) 3, 4, 7", "D) 1, 4, 5"] },
  { id: 30, section: "closed", topic: "Allomalar", type: "single", text: "Muallif va ularning asarlari to'g'ri moslashtirilgan javobni aniqlang. I) Muhammad Husayni Buxoriy; II) Muhammad Hakimxon to'ra ibn Ma'sumxon to'ra; III) Ubaydulloh Kahhol. a) \"Muntaxab ut-tavorix\"; b) \"Ko'z kasalligiga doir asosiy kitob\"; c) \"Oy fazolarining tengligi haqida risola\"; d) \"Davolash bo'yicha dastur\"; e) \"Majmuayi shoiron\"; f) \"Qibla tomonini topish ma'rifati\".", options: ["A) I – f; II – a; III – b", "B) I – d; II – f; III – a", "C) I – b; II – c; III – e", "D) I – c; II – b; III – a"] },
  { id: 31, section: "closed", topic: "Fan tarixi", type: "single", text: "Chizmada nomi keltirilgan shaxslar va ularga tegishli ma'lumotlar to'g'ri moslashtirilgan javobni toping. 1) P. N. Yablochkov; 2) K. Eber; 3) U. Kurks. a) bo'g'ma tug'diruvchi mikrobni topdi; b) siyraklashtirilgan havodagi katod nurlarini kashf etdi; c) metall kesish jarayonini ilmiy jihatdan tekshirishga asos soldi; d) ichterlama tug'diruvchi mikrobni topdi; e) yorug'likning elektromagnit nazariyasini isbotladi; f) \"elektr shami\" deb atalgan lampani ixtiro qildi.", options: ["A) 1-f, 2-d, 3-b", "B) 1-e, 2-a, 3-c", "C) 1-b, 2-a, 3-f", "D) 1-c, 2-b, 3-e"] },
  { id: 32, section: "closed", topic: "MDH", type: "single", text: "Quyidagi qaysi davlatlar 1991-yilda Mustaqil Davlatlar Hamdo'stligiga a'zo bo'lib KIRMAGAN? 1) Armaniston; 2) Gruziya; 3) Moldova; 4) Litva; 5) Latviya; 6) Ozarbayjon; 7) Estoniya.", options: ["A) 2, 4, 5, 7", "B) 1, 3, 6, 7", "C) 1, 4, 5, 7", "D) 2, 3, 5, 6"] },
  { id: 33, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Berilgan voqealardan qaysi biri Amerika davlatlaridan birining tarixida sodir bo'lgan?", options: RASCH_V5_SHARED_33_35_OPTIONS },
  { id: 34, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea Turkiya davlati tarixiga oid?", options: RASCH_V5_SHARED_33_35_OPTIONS },
  { id: 35, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Qaysi voqea Osiyo davlatlaridan birining tarixiga oid?", options: RASCH_V5_SHARED_33_35_OPTIONS },
  { id: 36, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Mo'g'ullar davlati XIII asr boshlarida (1206-yili) Chingizxon tomonidan asos solinadi.", labelA: "a) Eronni bo'ysundirib, o'z hukmronligini o'rnatgan mo'g'ul hukmdorini yozing:", labelB: "b) Xitoyda mo'g'ullar tuzgan davlat qanday nomlanganini yozing:" },
  { id: 37, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1810-yili Lotin Amerikasidagi ispan mustamlakalarida ommaviy qo'zg'olonlar boshlandi.", labelA: "a) 1819-yili qaysi davlat Venesuela bilan birlashib, Buyuk Kolumbiya deb nomlanganini yozing:", labelB: "b) Argentinani kimning qo'mondonligidagi inqilobiy qo'shin ozod qilganini yozing:" },
  { id: 38, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Ilk o'rta asrlarda O'rta Osiyo shaharlarida savdo-iqtisodiy hayot rivojlangan.", labelA: "a) Maqdisiy yozishicha qaysi hudud kamonlari Buyuk ipak yo'lida eng mashhur va bebahosi bo'lgan?", labelB: "b) Maqdisiy yozishicha qaysi hudud sopol idishlari eng mashhur va bebahosi bo'lgan?" },
  { id: 39, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Ikkinchi jahon urushidan so'ng \"Sovuq urush\" siyosiy keskinlikni oshiradi.", labelA: "a) 1951-yilda Avstraliya, Yangi Zelandiya va AQSh ishtirokida tuzilgan harbiy-siyosiy blok nomini yozing:", labelB: "b) 1955-yilda Eron, Turkiya, Pokiston va Iroq ishtirokida tuzilgan harbiy-siyosiy blok nomini yozing:" },
  { id: 40, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1886-yili yangi \"Turkiston o'lkasini boshqarish haqidagi NIZOM\" qabul qilinadi.", labelA: "a) Ushbu nizomga ko'ra qaysi uyezd Toshkent uyezdi nomi bilan almashtirilganligini yozing:", labelB: "b) Ushbu \"NIZOM\"ni tasdiqlagan Rossiya imperatori sulolasining birinchi vakilini aniqlang va yozing:" },
  { id: 41, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Fashizmga qarshi kurashda milliy vatanparvarlik kuchlari – general (a)... boshchiligidagi \"Ozod Fransiya\" qarshilik harakati, (b)... boshchiligidagi Yugoslaviyaning ozodlik harakati katta rol o'ynadi.", labelA: "a) Nuqtalar o'rniga mos keluvchi shaxsni yozing:", labelB: "b) Nuqtalar o'rniga mos keluvchi shaxsni yozing:" },
  { id: 42, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1601-yilda Buxoro xonligi tarixida yangi sulola – ashtarxoniylar sulolasi hukmronligi boshlandi.", labelA: "a) Ushbu sulolaning qaysi hukmdori davrida Toshkent qozoqlardan qaytarib olingan?", labelB: "b) Shu sulolaning qaysi hukmdori davrida Eron shohi Nodirshoh Buxoroni vassal davlatga aylantirganini yozing:" },
  { id: 43, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XX asrda ko'plab radikal harakatlar vujudga kela boshladi.", labelA: "a) Qaysi davlatda 1954-yili \"Musulmon birodarlar\" bilan \"Ozodlik tashkiloti\" tarafdorlari o'rtasida qonli to'qnashuvlar yuz bergan?", labelB: "b) Bu davlatda 1970-yili prezidentlikka saylangan shaxs ismini yozing:" },
  { id: 44, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1941–1945-yillarda harbiy xizmatda bo'lgan minglab o'zbekistonliklar turli hududlar mudofaasida ishtirok etadilar.", labelA: "a) 1944-yil yozida qaysi davlatni fashistlardan ozod etilishida Shodi Shoimov, Eson Jo'raboyev jasorat ko'rsatgan?", labelB: "b) O'zbek hamshirasi Rixsixon Mo'minova sazovor bo'lgan Xalqaro Qizil Xoch medali nomini yozing:" },
  { id: 45, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Janubiy Yevropaning uchta mamlakati – Ispaniya, Portugaliya va Gretsiya XX asr boshida o'z qudratini yo'qotdi.", labelA: "a) 1974-yili M. Kaetanu hukumati ag'darilgach muvaqqat prezident bo'lgan shaxs ismini yozing:", labelB: "b) 1986-yili Portugaliyada prezidentlik saylovlarida hokimiyatga kelgan shaxs ismini yozing:" },
];

// === 10-VARIANT ===
const RASCH_V10_SHARED_33_35_OPTIONS = [
  "A) Lyaodun, Tayvan, Penxu orollari Yaponiyaga berildi",
  "B) Rossiya Koreyani Yaponiya ta'sir doirasida deb tan oldi",
  "C) Buyuk Britaniya harbiy kemalari Qora dengizga kirish huquqiga ega bo'ldi",
  "D) Rossiya bilan Bolqon yarimorolidagi o'z manfaatlarini quvvatlovchi bitim imzoladi",
  "E) \"German ittifoqi\" tuzildi (shovinistik tashkilot)",
  "F) Yaponiya Ryukyu orollarini bosib oldi",
];

const RASCH_V10_CLOSED_KEYS = {
  1: "D", 2: "A", 3: "B", 4: "D", 5: "C", 6: "C", 7: "D", 8: "C",
  9: "D", 10: "A", 11: "D", 12: "D", 13: "B", 14: "A", 15: "C", 16: "A",
  17: "C", 18: "B", 19: "B", 20: "A", 21: "D", 22: "A", 23: "B", 24: "C",
  25: "C", 26: "A", 27: "A", 28: "C", 29: "C", 30: "B", 31: "D", 32: "D",
};

const RASCH_V10_MATCHING_KEYS = {
  33: "D",
  34: "B",
  35: "D",
};

const RASCH_V10_OPEN_KEYS = {
  36: {
    a: { show: "Muhammad Rahimxon II (Feruz), Qo'ng'irotlar sulolasi", keys: ["rahim+qongirot", "rahimxon+qongirot", "muhammadrahim+qongirot", "feruz+qongirot", "rahim+qungirot", "feruz+qungirot"] },
    b: { show: "Aleksandr II, Romanovlar sulolasi", keys: ["aleksandr+2+romanov", "aleksandr+ikkinchi+romanov"] },
  },
  37: {
    a: { show: "Genrix VII Tyudor", keys: ["genri+7", "genri+yettinchi", "genri+tyudor"] },
    b: { show: "Konstitutsiyaviy (parlamentar) monarxiya", keys: ["konstitut+monarx", "parlament+monarx", "konstitut+parlament+monarx", "cheklangan+monarx"] },
  },
  38: {
    a: { show: "Armaniston", keys: ["arman"] },
    b: { show: "Anqara va Samsun", keys: ["anqara+samsun", "ankara+samsun"] },
  },
  39: {
    a: { show: "Georg Fridrix Gendel (Hendel)", keys: ["gendel", "hendel", "xendel"] },
    b: { show: "Bog'i Dilkusho", keys: ["dilkusho"] },
  },
  40: {
    a: ["1/3 qismi", "1/3", "1/3 qism", "1/3 qismini", "1/3 ini", "1/3 i", "uchdan bir", "uchdan biri", "uchdan birini", "uchdan bir qism", "uchdan bir qismi", "uchdan bir qismini", "3 dan 1", "3 dan 1 qismi", "3 dan 1 qismini", "33%", "33 %", "33 foiz", "33 foizi", "33 foizini"],
    b: ["1/4 qismi", "1/4", "1/4 qism", "1/4 qismini", "1/4 i", "to'rtdan bir", "to'rtdan biri", "to'rtdan bir qism", "to'rtdan bir qismi", "chorak", "choragi", "chorak qismi", "4 dan 1", "4 dan 1 qismi", "25%", "25 %", "25 foiz", "25 foizi"],
  },
  41: {
    a: { show: "Junitiro Koidzumi", keys: ["koidzumi", "koizumi", "koidzimi"] },
    b: { show: "Liberal-demokratik partiya", keys: ["liberal+demokrat", "ldp"] },
  },
  42: {
    a: { show: "Hirot", keys: ["hirot", "xirot"] },
    b: { show: "Marv", keys: ["marv"] },
  },
  43: {
    a: { show: "Qo'chqor Turdiyev", keys: ["turdiyev", "turdiev"] },
    b: { show: "Samarqand", keys: ["samarqand"] },
  },
  44: {
    a: { show: "Ibrohim parvonachi", keys: ["ibrohim"] },
    b: { show: "Parvonachi", keys: ["parvonachi"] },
  },
  45: {
    a: { show: "Arab Muhammadxon", keys: ["arab+muhammad", "arabmuhammad"] },
    b: { show: "Sherg'ozixon", keys: ["shergoz", "sher+goz"] },
  },
};

const RASCH_V10_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi dunyo", type: "single", text: "Quyidagilar orasidan nomuvofiqlikka yo'l qo'yilmagan javobni aniqlang.", options: ["A) Imperator Feodosiy – xristianlikni boshqa dinlar bilan teng deb e'lon qilgan Rim hukmdori", "B) Tit Liviy – \"Makedoniyalik Aleksandr tarixi\" asarini yozgan mashhur Rim tarixchisi", "C) Alarix – milodiy 410-yili Rimga bostirib kirgan xunn qabilasi yetakchisi", "D) Gannibal – mil. avv. 216-yili Kann yaqinida Rim armiyasini tor-mor keltirgan Karfagen sarkardasi"] },
  { id: 2, section: "closed", topic: "O'rta asrlar", type: "single", text: "Quyidagi hukmdorlar va ularga tegishli ma'lumotlar to'g'ri ko'rsatilgan javobni aniqlang.\n1) Lyudovik IX; 2) Lyudovik VI; 3) Lyudovik XI.\na) 4-salib yurishi ishtirokchisi;\nb) Bretan va Anju gersogliklarini o'z domeniga qo'shib oldi;\nc) o'zboshimcha baronlarning qal'alarini buzib, ularni bo'ysundirdi;\nd) 8-salib yurishi ishtirokchisi;\ne) \"Yuz yillik urush\"dagi so'nggi sulhni imzoladi;\nf) \"Yerdagi jonli qonun\" nomli maxsus qonunlar to'plamini tuzdirdi.", options: ["A) 1-d; 2-c; 3-b", "B) 1-a; 2-e; 3-f", "C) 1-d; 2-b; 3-e", "D) 1-b; 2-a; 3-d"] },
  { id: 3, section: "closed", topic: "O'rta asrlar", type: "single", text: "O'rta asrlarda...\n1) Xitoyda – Sun sulolasi;\n2) Hindistonda – Lo'diylar sulolasi;\n3) Fransiyada – ?\n4) Germaniyada – ?\na) Kapetinglar sulolasi; b) Safaviylar sulolasi; c) Shtaufenlar sulolasi; d) Styuartlar sulolasi.", options: ["A) 3-c; 4-d", "B) 3-a; 4-c", "C) 3-a; 4-b", "D) 3-d; 4-c"] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyidagi ma'lumotlar to'g'ri xronologik ketma-ketlikda berilgan javobni aniqlang.\n1) Bosniya va Gersegovinada Turkiyaga qarshi qo'zg'olon ko'tarildi;\n2) Avstriya-Vengriya taxt vorisi Frans Ferdinand serbiyalik millatchi G. Prinsip tomonidan o'ldirildi;\n3) Britaniyada uchinchi marta parlament islohoti o'tkazildi;\n4) Rossiya Britaniya va Fransiya o'rtasida tuzilgan harbiy-siyosiy ittifoqqa qo'shildi;\n5) Xitoydagi \"Ixetuan\" harakati qo'zg'olon tusini oldi;\n6) shved olimi S. Arrenius elektrolitik dissotsiatsiya nazariyasini yaratdi;\n7) Avstriya sotsial-demokratik partiyasi tuzildi.", options: ["A) 1, 7, 6, 5, 4, 2, 3", "B) 1, 6, 7, 4, 3, 5, 2", "C) 1, 5, 6, 7, 4, 2, 3", "D) 1, 6, 7, 5, 4, 3, 2"] },
  { id: 5, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to'g'ri moslashtirilgan javobni toping.\nI. Oligarxiya; II. Konsern; III. Sindikat; IV. Trest.\na) monopolistik aksiyadorlar birlashmasi;\nb) bir turdagi mahsulotlar ishlab chiqaradigan korxonalar birlashmasi;\nc) iqtisodiy va siyosiy hukmronlikning bir hovuch ulkan sarmoya egalari qo'lida to'planishi;\nd) manfaatlar umumiyligi asosida uyushgan korxonalarning yirik birlashmasi;\ne) ishlab chiqarish va savdoni o'zlaricha emas, markaziy boshqaruv qarori asosida olib boradigan korxonalar birlashmasi.", options: ["A) I-c; II-a; III-e; IV-d", "B) I-b; II-d; III-e; IV-c", "C) I-c; II-d; III-b; IV-e", "D) I-b; II-e; III-a; IV-d"] },
  { id: 6, section: "closed", topic: "Atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to'g'ri moslashtirilgan javobni toping.\nI. Immigratsiya; II. Migratsiya; III. Urbanizatsiya; IV. Ekspluatatsiya.\na) biror davlatda tub joy aholisining omon qolgan qismini zo'rlab joylashtirish uchun ajratilgan hudud;\nb) mulkdorlarning boshqalar mehnati mahsulini o'zlashtirib olishi;\nc) jamiyat hayotida shaharlar rolining va shahar aholisi salmog'ining ortib borishi;\nd) u yoki bu davlat aholisining bir hududdan boshqa hududga yoki bir mamlakatdan ikkinchi mamlakatga ko'chishi;\ne) bir davlatdan boshqa bir davlatga doimiy yoki uzoq vaqt yashash uchun ko'chib kelish.", options: ["A) I-c; II-e; III-d; IV-b", "B) I-a; II-e; III-b; IV-d", "C) I-e; II-d; III-c; IV-b", "D) I-a; II-e; III-d; IV-b"] },
  { id: 7, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang.\nU Janubiy Amerika xalqlarining eng mashhur qahramoni bo'lib qoldi. Ispan qo'shinlariga qarshi olib borgan muvaffaqiyatli janglari uchun general unvonini va \"Xaloskor\" degan faxriy nomni oldi. Urushdan so'ng Buyuk Kolumbiyaning prezidentiga aylandi. U amalga oshirgan tadbir pomeshchiklarning qarshiligiga duch keldi va 1830-yilda iste'foga chiqdi.", options: ["A) Xose San-Martin", "B) Ipolito Irigoyen", "C) Salvador Alyende", "D) Simon Bolivar"] },
  { id: 8, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang.\nU 1957-yil dekabrdan 1959-yil mart oyigacha O'zbekiston Kompartiyasi Markaziy Komitetining birinchi sekretari lavozimida faoliyat yuritadi. U qisqa muddat mobaynida respublikani boshqargan bo'lsa-da, Markaz rahbariyatiga yoqmaydigan ishlarni amalga oshirdi. Chunonchi, O'zbekistonda kadrlarni mahalliylashtirish jarayoni ommaviy ravishda amalga oshirila boshladi, islom diniga erkinliklar berdi.", options: ["A) Amin Niyozov", "B) Usmon Yusupov", "C) Sobir Kamolov", "D) Nuriddin Muhiddinov"] },
  { id: 9, section: "closed", topic: "Jahon tarixi", type: "single", text: "Ushbu davlat 1932-yili o'z mustaqilligini e'lon qilsa-da, ko'p jihatdan Buyuk Britaniyaga bog'liq bo'lib qolaveradi. 1958-yili generallar – Abdul Karim Qosim va Abdul Salim Aref boshchiligida davlat to'ntarishi uyushtirilib, qirol Feysal, bosh vazir va qirol oilasi a'zolari o'ldirildi. 1968-yilgi navbatdagi davlat to'ntarishidan so'ng real hokimiyat mudofaa vaziri Saddam Husayn qo'liga o'tdi.", options: ["A) Iordaniya", "B) Suriya", "C) Liviya", "D) Iroq"] },
  { id: 10, section: "closed", topic: "O'rta asrlar", type: "single", text: "Tarixiy davlatni aniqlang.\n\"Turk xoqonligi yemirilgach, mazkur davlatning asosini tashkil etgan qabilalarning kattagina qismi Sirdaryo havzasi hamda Orol dengizi bo'yida muqim o'rnashib olganlar. Ular IX asr oxiri va X asr boshida o'z davlatiga asos soladilar. Biroq shimoli-sharqdan qo'zg'algan qipchoqlar tomonidan qaqshatqich zarbaga uchrab, bo'linib ketadi\".", options: ["A) O'g'uzlar davlati", "B) Safforiylar davlati", "C) Qarluqlar davlati", "D) Tohiriylar davlati"] },
  { id: 11, section: "closed", topic: "Buxoro amirligi", type: "single", text: "Buxoroda amir Haydar boshqaruvi bilan bog'liq to'g'ri ma'lumotlarni aniqlang.\n1) Shahrisabz va Miyonqolni amirlik tarkibida saqlab qolish uchun kurash olib bordi;\n2) O'ratepani saqlab qolish uchun Qo'qon xonligiga qarshi kurash olib bordi;\n3) Rossiyaga elchi Ernazarbiyni yubordi;\n4) Xiva qo'shinini Amudaryo bo'yida mag'lubiyatga uchratdi;\n5) urush kelib chiqqanida qo'shinning xarajati uchun jul deb atalgan soliqni joriy qildi.", options: ["A) 1, 3, 5", "B) 2, 3, 5", "C) 2, 3, 4", "D) 1, 2, 4"] },
  { id: 12, section: "closed", topic: "O'rta Osiyo tarixi", type: "single", text: "Quyida berilgan ma'lumotlardan qaysi biri XX asrning birinchi yarmi O'rta Osiyo davlatlari tarixi uchun xos emas?", options: ["A) Toshkentda «Musulmon markaziy sho'rosi»ning tuzilishi", "B) Turkistonda «favqulodda muhofaza holati»ning e'lon qilinishi", "C) Turkistonda paxtaga o'zgarmas davlat narxlari joriy etilishi", "D) Ko'lob bekligidagi qo'zg'olonning Pomir chegara qo'shinlari tomonidan bostirilishi"] },
  { id: 13, section: "closed", topic: "Ikkinchi jahon urushi", type: "single", text: "Frontda tashkil etilgan o'zbek tilidagi gazetalarda faoliyat olib borgan yozuvchi va shoirlar berilgan javobni aniqlang.\n1) Jalolxon Azizxonov; 2) Mirzakalon Ismoiliy; 3) Shuhrat; 4) Adham Rahmat; 5) Nazarmat; 6) Sharof Rashidov; 7) Meli Jo'ra; 8) Ibrohim Rahim; 9) Vali G'ofurov.", options: ["A) 1, 2, 3, 5, 6, 8", "B) 1, 2, 4, 5, 7, 8", "C) 1, 2, 3, 5, 7, 9", "D) 1, 2, 4, 5, 8, 9"] },
  { id: 14, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Mustaqil O'zbekistonda yillarga berilgan nomlar to'g'ri moslashtirilgan javobni aniqlang.\n1) 2006-yil; 2) 2009-yil; 3) 2011-yil; 4) 2014-yil.\na) Obod mahalla yili;\nb) Homiylar va shifokorlar yili;\nc) Ijtimoiy himoya yili;\nd) Qishloq taraqqiyoti va farovonligi yili;\ne) Barkamol avlod yili;\nf) Kichik biznes va xususiy tadbirkorlik yili;\ng) Sog'lom bola yili;\nh) Sog'lom ona va bola yili.", options: ["A) 1-b; 2-d; 3-f; 4-g", "B) 1-b; 2-d; 3-f; 4-h", "C) 1-c; 2-e; 3-g; 4-f", "D) 1-c; 2-e; 3-h; 4-f"] },
  { id: 15, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "Quyidagi ma'lumotlardan qaysilari XATO berilgan?\nI) 2012-yili Immunologiya institutida \"Biotibbiyot\" ilmiy-ta'lim innovatsion markazi ish boshladi;\nII) 2002-yilda yangi tahrirdagi \"O'zbekiston Respublikasining soliq kodeksi\" qabul qilindi;\nIII) O'zbekiston Respublikasi Prezidenti tashabbusi bilan 2004-yilda BMT Xavfsizlik Kengashining terrorizmga qarshi kurash bo'yicha maxsus qo'mitasi ta'sis etildi;\nIV) 1997-yilda O'zbekistonda birinchi bor Badiiy akademiya tashkil etildi.", options: ["A) I va IV", "B) I va II", "C) II va III", "D) III va IV"] },
  { id: 16, section: "closed", topic: "Xronologiya", type: "single", text: "Quyidagi tarixiy voqealar (ma'lumotlar) to'g'ri xronologik ketma-ketlikda ko'rsatilgan javobni toping.\n1) Zevar tomonidan \"Qiz Mengesh bilan aytishuv\" dostoni yaratildi;\n2) Xudoyorxon Toshkentdan chaqirilgan qo'shin bilan qipchoqlar qirg'inini uyushtiradi;\n3) Buxoro amirligining O'rta Osiyo davlatlari – Rossiya savdosidagi ulushi 42% ga yetdi;\n4) Olimxonning o'g'li Murodxon Qo'qon xonligi taxtini egalladi;\n5) Qo'qon xonligi Buxoroga qarshi isyon ko'tarib, mustaqillikni qo'lga kiritdi;\n6) Olloqulixon Ogahiyni mirob lavozimiga tayinladi.", options: ["A) 6, 5, 4, 2, 3, 1", "B) 5, 6, 4, 2, 3, 1", "C) 6, 5, 4, 1, 3, 2", "D) 5, 6, 2, 3, 4, 1"] },
  { id: 17, section: "closed", topic: "Xarita tahlili", type: "single", image: "images/v10_q17.jpg", text: "Quyidagi xaritada Turkiya tomonidan 1551-yilda (a) va 1574-yilda (b) bosib olingan davlatlar qaysi raqamlar bilan to'g'ri ko'rsatilgan?", options: ["A) a-3, b-2", "B) a-4, b-2", "C) a-2, b-3", "D) a-4, b-3"] },
  { id: 18, section: "closed", topic: "Voqea va natija", type: "single", text: "Tarixiy voqea va uning natijasi o'zaro mos berilgan qatorlarni aniqlang.", table: { head: ["№", "Voqea", "Natija"], rows: [
    ["1", "Avstriya-Vengriyaning Birinchi jahon urushida ishtirok etishi", "Avstriya-Vengriya imperiyasining barham topishi"],
    ["2", "Kubada 1959-yilgi inqilob", "S. Alyendening hokimiyatga kelishi"],
    ["3", "Angliya qirolichasi Yelizaveta I vafot etishi", "Styuartlar sulolasining hokimiyatga kelishi"],
    ["4", "Shayboniy Ubaydullaxon taxtga o'tirishi", "Poytaxtning Buxorodan Samarqandga ko'chirilishi"],
    ["5", "Ukraina prezidenti V. Yanukovich Yevroittifoq bilan hamkorlik to'g'risidagi kelishuvni imzolashdan bosh tortishi", "Kiyev va boshqa shaharlarda \"Yevromaydon\" deb nom olgan ommaviy chiqishlar bo'lib o'tishi"],
    ["6", "1924-yilda O'rta Osiyoda milliy-hududiy chegaralanishning o'tkazilishi", "Qozog'iston ASSR va Tojikiston ASSRning tuzilishi"],
  ] }, options: ["A) 2, 3, 4, 6", "B) 1, 3, 5, 6", "C) 1, 3, 4, 5", "D) 1, 2, 3, 6"] },
  { id: 19, section: "closed", topic: "Qiyosiy jadval", type: "single", text: "Quyidagi jadvalda davlat, voqea va voqeaga aloqador hukmdor to'g'ri ko'rsatilgan qatorlarni aniqlang.", table: { head: ["№", "Davlat", "Voqea", "Hukmdor"], rows: [
    ["1", "Buxoro xonligi", "Mamlakat viloyatlari xonning o'g'illari va yaqin qarindoshlariga mulk qilib taqsimlab berilganligi sabab mamlakatda siyosiy tarqoqlik kuchaydi", "Imomqulixon"],
    ["2", "Arab xalifaligi", "Qur'on oyatlari to'planib, yagona kitob holiga keltirildi", "Usmon"],
    ["3", "Yaponiya", "Mamlakat va jamiyat hayotini tartibga solishda u joriy etgan \"100 moddali Farmon\" deb ataluvchi qonunlar to'plami katta ahamiyatga ega bo'ldi", "Tokugava Ieyasu"],
    ["4", "G'aznaviylar davlati", "Mamlakat viloyatlari birin-ketin qo'ldan chiqib, davlat tanazzulga yuz tutdi", "Ma'sud G'aznaviy"],
    ["5", "Vizantiya", "Norvegiyaliklar bilan tinchlik sulhiga binoan Krit oroli ikki qismga bo'lindi", "Yustinian I"],
    ["6", "Rossiya imperiyasi", "Xiva xonligi vassal davlatga aylantirildi", "Aleksandr II"],
  ] }, options: ["A) 1, 3, 5", "B) 2, 4, 6", "C) 4, 5, 6", "D) 1, 2, 3"] },
  { id: 20, section: "closed", topic: "Eyler-Venn", type: "single", image: "images/v10_q20.jpg", text: "Quyidagi ma'lumotlarni tahlil qilib, Eyler-Venn diagrammasiga (Fransiya — I, Germaniya — II, Umumiy — III) mos keladigan javobni toping. Davr: XIX asrning I yarmi – XX asrning I yarmi.\na) Neft qazib chiqarish bo'yicha AQShni ortda qoldirdi;\nb) Jazoirni o'z mustamlakasiga aylantirdi;\nc) Asosiy maqsadi \"noraso irqlarni\" bo'ysundirish bo'lgan totalitar rejim o'rnatildi;\nd) AQSh va Buyuk Britaniya bilan birgalikda Atlantika xartiyasini imzoladi;\nf) Zanzibarni o'zining mustamlakasiga aylantirdi;\ng) Birinchi jahon urushidan so'ng dunyoda kreditorlik pozitsiyasini yo'qotdi;\nh) Myunxen kelishuvini imzoladi;\ni) Mamlakat o'z tarixida birinchi marta imperiya deb e'lon qilindi;\nj) Katolik cherkovi ta'siriga qarshi \"Kulturkampf\" deb atalgan tadbirlar amalga oshirildi.", options: ["A) I – b, g, i; II – c, f, j; III – h", "B) I – a, b, g; II – c, f, j; III – d", "C) I – a, b, h; II – c, f, j; III – d", "D) I – b, d, i; II – a, f, j; III – h"] },
  { id: 21, section: "closed", topic: "O'rta asrlar", type: "single", text: "Arab xalifaligi davridagi \"al-Azhar\" ilm dargohi qaysi hududda tashkil etilgan?", options: ["A) Tunis", "B) Bag'dod", "C) Marokash", "D) Qohira"] },
  { id: 22, section: "closed", topic: "Jahon tarixi", type: "single", text: "XIX asrning ikkinchi yarmi – XX asrning boshlarida Bolgariya tarixiga oid TO'G'RI ma'lumotlar berilgan javobni aniqlang.\n1) 1878-yili konstitutsiya qabul qilindi;\n2) 1891-yili konstitutsiya qabul qilindi;\n3) Siyosiy tuzumiga ko'ra konstitutsiyaviy monarxiya davlati edi;\n4) Siyosiy tuzumiga ko'ra respublika davlati edi;\n5) 1908-yili Avstriya-Vengriya madadiga tayangan holda o'zini Usmonli davlatidan to'la mustaqil deb e'lon qildi;\n6) 1908-yili Rossiya madadiga tayangan holda o'zini Usmonli davlatidan to'la mustaqil deb e'lon qildi.", options: ["A) 1, 3, 5", "B) 2, 4, 6", "C) 1, 3, 6", "D) 2, 3, 6"] },
  { id: 23, section: "closed", topic: "Jahon tarixi", type: "single", text: "1993-yili kuchga kirib, yagona Yevropa fuqaroligini ta'minlagan kelishuv imzolangan (a) va 2016-yil sentabrda Yevropa Ittifoqi rahbarlari yig'ilishi bo'lib o'tgan (b) davlatlar berilgan javobni aniqlang.", options: ["A) a – Belgiya; b – Slovakiya", "B) a – Niderlandiya; b – Slovakiya", "C) a – Belgiya; b – Serbiya", "D) a – Niderlandiya; b – Bolgariya"] },
  { id: 24, section: "closed", topic: "Turkiston o'lkasi", type: "single", text: "Turkiston general-gubernatorligida qabul qilingan qaysi qonunga binoan tartibni buzgan shaxs 50 so'mgacha miqdorda jarima to'lashi yoki 3 oygacha qamoq jazosini o'tashi belgilab qo'yildi?", options: ["A) \"Davlat tartiboti va jamoat osoyishtaligini qo'riqlashga qaratilgan chora-tadbirlar to'g'risidagi\" qonunga muvofiq", "B) \"Harbiy holatda deb e'lon qilingan joylar haqida Qoida\"ga muvofiq", "C) \"Favqulodda muhofaza holati\" to'g'risidagi qonunga muvofiq", "D) \"Turkiston o'lkasini idora qilish to'g'risidagi Nizom\"ga muvofiq"] },
  { id: 25, section: "closed", topic: "Ikkinchi jahon urushi", type: "single", text: "II jahon urushi yillarida O'zbekistonda barpo etilgan GESlarni aniqlang.\n1) Oqqovoq; 2) Yangi Angren; 3) Salor; 4) Qibray; 5) Navoiy.", options: ["A) 2, 3, 5", "B) 1, 2, 5", "C) 1, 3, 4", "D) 2, 4, 5"] },
  { id: 26, section: "closed", topic: "Buxoro amirligi", type: "single", text: "Buxoro amirligi – Rossiya imperiyasi o'rtasidagi elchilik munosabatlari to'g'ri moslashtirilgan javobni aniqlang.\nI) Buxoroga tog'-kon mutaxassislarini yuborishni so'ragan;\nII) Buxoro–Usmoniylar munosabatlariga Rossiya qanday fikrda ekanligiga qiziqqan;\nIII) Eron–Rossiya munosabatlari keskinlasha boshlaganidan foydalanishga harakat qilgan;\nIV) Savdo karvonlarining talanishiga yo'l qo'ymaslik to'g'risida kelishuvga erishgan.", options: ["A) (I) Amir Nasrullo; (II) Amir Doniyolbiy; (III) Amir Shohmurod; (IV) Amir Haydar", "B) (I) Amir Haydar; (II) Amir Nasrullo; (III) Amir Shohmurod; (IV) Amir Doniyolbiy", "C) (I) Amir Haydar; (II) Amir Muzaffar; (III) Amir Shohmurod; (IV) Amir Nasrullo", "D) (I) Amir Nasrullo; (II) Amir Shohmurod; (III) Amir Haydar; (IV) Amir Doniyolbiy"] },
  { id: 27, section: "closed", topic: "Qadimgi dunyo madaniyati", type: "single", text: "O'zaro MUVOFIQLIK SAQLANGAN javobni aniqlang.\nI) Qadimgi Rim; II) Qadimgi Yunoniston; III) Qadimgi Misr; IV) Zardushtiylik.\na) Xatxor; b) Venera; c) Dionis; d) Mitra.\n1) bahor va sevgi ilohasi; 2) uzumchilik xudosi; 3) musiqa, go'zallik va sevgi ilohasi; 4) quyosh va yorug'lik xudosi.", options: ["A) I – b-1; II – c-2; III – a-3; IV – d-4", "B) I – b-2; II – c-1; III – d-3; IV – a-4", "C) I – c-2; II – b-1; III – a-3; IV – d-4", "D) I – b-1; II – d-2; III – a-3; IV – c-4"] },
  { id: 28, section: "closed", topic: "O'rta asrlar", type: "single", text: "Ma'lumki, Yaponiyaning o'rta asr shaharlari budda ibodatxonalari atrofida, aloqa bekati va yo'llar ustida, dengiz bo'yida, qal'alar atrofida vujudga keladi. 1177-yil yong'in natijasida vayron bo'lgan Xeyyan shahri qayta tiklanganidan so'ng qanday nom bilan atalgan?", options: ["A) Nagoya", "B) Osaka", "C) Kioto", "D) Nara"] },
  { id: 29, section: "closed", topic: "Jadid adabiyoti", type: "single", text: "\"Asarda oilaviy va shaxsiy fojialar sababchisiga aylangan serchiqim ba'zi urf-odatlar va an'analar tanqid ostiga olinadi. Pyesada oila boshlig'ining serhasham sunnat to'yi uchun puli yetmay qolganida qarz olishga majbur bo'lganligi va ko'p o'tmay to'lovga layoqatsizligi oqibatida qarzdorning qamoqqa olinishi ko'rsatilgan\". Asar nomi va muallifini aniqlang.", options: ["A) \"Juvonboz\", Abdulla Qodiriy", "B) \"Baxtsiz kuyov\", Abdurauf Fitrat", "C) \"To'y\", Nusratilla Qudratilla o'g'li", "D) \"Zaharli hayot\", Hamza Hakimzoda Niyoziy"] },
  { id: 30, section: "closed", topic: "Jahon adabiyoti", type: "single", text: "Muallif va ularning asarlari to'g'ri moslashtirilgan javobni aniqlang.\n1) V. Gyugo; 2) E. Zolya; 3) A. Chexov.\na) \"Yer markaziga sayohat\"; b) \"Xo'rlanganlar\"; c) \"Tom tog'aning kulbasi\"; d) \"Olchazor bog'\"; e) \"Yigirma yil ichida\"; g) \"Jerminal\".", options: ["A) 1-a, 2-d, 3-c", "B) 1-b, 2-g, 3-d", "C) 1-g, 2-d, 3-c", "D) 1-a, 2-g, 3-d"] },
  { id: 31, section: "closed", topic: "Allomalar", type: "single", text: "Shaxslar va ularga tegishli ma'lumotlar to'g'ri moslashtirilgan javobni toping.\n1) Muhammad Yusuf Munshiy; 2) Fazlulloh ibn Ro'zbexon; 3) Xudoyberdi Avaz Muhammad.\na) \"Dili g'aroyib\" asari muallifi;\nb) \"Sharafnomayi shohiy\" asari muallifi;\nc) \"Tarixi Muqimxoniy\" asari muallifi;\nd) \"Eng go'zal tarix\" asari muallifi;\ne) \"Mehmonnomayi Buxoro\" asari muallifi;\nf) \"Abulfayzxon tarixi\" asari muallifi.", options: ["A) 1-d, 2-e, 3-c", "B) 1-c, 2-f, 3-d", "C) 1-f, 2-b, 3-d", "D) 1-c, 2-e, 3-a"] },
  { id: 32, section: "closed", topic: "Jahon tarixi", type: "single", text: "1919-yil 18-yanvardan 1920-yil 21-yanvargacha bo'lib o'tgan Parij tinchlik konferensiyasida hal qiluvchi rol o'ynagan \"katta uchlik\" davlatlari (hukumat) rahbarlarini aniqlang.\n1) Devid Lloyd Jorj; 2) Nevill Chemberlen; 3) Jorj Klemanso; 4) Eduard Dalad'e; 5) Vudro Vilson; 6) Gerbert Guver.", options: ["A) 1, 4, 6", "B) 2, 4, 6", "C) 2, 3, 4", "D) 1, 3, 5"] },
  { id: 33, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Berilgan voqealardan qaysi biri eng KEYIN sodir bo'lgan?", options: RASCH_V10_SHARED_33_35_OPTIONS },
  { id: 34, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Berilganlardan qaysi biri XX asrning boshlarida imzolangan Yaponiya–Rossiya shartnomasiga oid?", options: RASCH_V10_SHARED_33_35_OPTIONS },
  { id: 35, section: "matching", topic: "Moslashtirish (33–35)", type: "matching", text: "Italiya tarixi bilan bog'liq voqeani aniqlang.", options: RASCH_V10_SHARED_33_35_OPTIONS },
  { id: 36, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1873-yilning avgustida Xiva xoni K. P. Kaufman tomonidan taklif etilgan sulh shartnomasini imzolashga majbur bo'ldi. Ushbu shartnoma Xiva xonligining Rossiya imperiyasi tobeligiga o'tganligini anglatar edi.", labelA: "a) Ushbu shartnomani imzolagan Xiva xoni kim edi? (Qaysi sulola vakili ekanligini ham yozing!)", labelB: "b) Bu davrda Rossiya imperatori kim edi? (Qaysi sulola vakili ekanligini ham yozing!)" },
  { id: 37, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Yuz yillik urush tugagandan so'ng Angliya tarixida \"Qizil va oq gullar\" urushi bo'lib o'tadi.", labelA: "a) Ushbu urush yakunida kim taxtni egallaganligini yozing:", labelB: "b) Ushbu hukmdor sulolasi yakunlangach Angliya taxtiga kelgan sulola hukmronligi yakunlangan davrdan boshlab Angliyada qanday boshqaruv tuzumi qaror topganini yozing:" },
  { id: 38, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Turkiyaning o'z hududidan tashqaridagi yerlari 1919-yili Parij konferensiyasi qaroriga ko'ra Millatlar Ligasining mandati ostiga o'tdi. G'arb davlatlari Turkiyaning hududiga ko'z tika boshladilar. 1920-yilgi Sevr shartnomasiga ko'ra Turkiya hududi bir guruh Yevropa davlatlari o'rtasida bo'lib olinishi ko'zda tutildi.", labelA: "a) Shartnomaga ko'ra Trabzon, Arzrum va Van qaysi davlatga o'tgan edi?", labelB: "b) Ushbu shartnomaga ko'ra Turkiyaning o'zida qolgan hududlarni (ikkita shahar) yozing:" },
  { id: 39, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Amir Temur shaxsiga qiziqish Yevropada XVI asrdan boshlandi. Bugunga qadar Amir Temur va Temuriylar haqida 33 mamlakatda 500 dan ziyod tadqiqotchilarning asarlari chop etilgan.", labelA: "a) 1724-yili \"Temur\" operasini yozgan shaxs nomini yozing:", labelB: "b) 1397-yilda Amir Temurning xotinlaridan biri Tukal xonim sharafiga qurilgan bog' nomini yozing:" },
  { id: 40, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Saudiya Arabistoni 1950-yili Amerikaning \"Aramko\" kompaniyasi bilan neft qazib olish to'g'risida kelishuvga erishgandan so'ng mamlakat boylikning timsoliga aylandi.", labelA: "a) 1990-yilga kelib saudiyaliklar jahon moliya resurslarining qancha qismini o'z qo'llarida to'pladi?", labelB: "b) Jahonda aniqlangan neft zaxiralarining qancha qismi shu yerda joylashgan edi?" },
  { id: 41, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Ikkinchi jahon urushi yakunlangandan beri Yaponiya AQShning mintaqadagi eng yaqin savdo hamkori va strategik sherigi bo'lib kelmoqda.", labelA: "a) Qaysi Yaponiya bosh vaziri Tayvan oroli masalasida ilk bor AQShni ochiq qo'llaganligi sababli Xitoy bilan munosabatlar keskin yomonlashadi?", labelB: "b) Ushbu Yaponiya bosh vaziri qaysi partiya vakili edi?" },
  { id: 42, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "VIII asr oxiri – IX asr boshida xalifalikni larzaga keltirgan og'ir siyosiy vaziyat abbosiylarni Movarounnahr va Xurosonda olib borilayotgan siyosatini o'zgartirishga majbur qildi.", labelA: "a) Ma'mun xalifalik taxtiga o'tirgach Somonxudotning nabirasi Ilyosga qaysi hudud berilgan?", labelB: "b) Bu davrda tashkil topgan Tohiriylar davlatining poytaxti dastlab qaysi shahar bo'lgan?" },
  { id: 43, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1941–1945-yillarda harbiy xizmatda bo'lgan minglab o'zbekistonliklar turli hududlar mudofaasida ishtirok etadi.", labelA: "a) 1941-yil 15-oktabrda Xarkov viloyatidagi Trudolyubovka qishlog'i uchun jangda 47-o'qchi diviziya o'qchisi bo'lgan qaysi o'zbek jangchisi dushmanga qarshi hujum uyushtirishda jasorat ko'rsatgan?", labelB: "b) 1941-yil yozida qaysi shaharda tuzilgan motorlashtirilgan diviziya Yelnya yaqinida jangga kiradi?" },
  { id: 44, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XIX asr davomida Buxoro va Qo'qon xonligi bir necha bor harbiy to'qnashuvlarga kiradi.", labelA: "a) 1842-yili Buxoro amiri Nasrullo Qo'qon xonligini bosib olgach, ushbu hududga noib etib kimni tayinlaydi?", labelB: "b) Ushbu shaxs Buxoro amirligida qaysi lavozimda faoliyat yuritgan edi?" },
  { id: 45, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XVI asrga kelib Xiva xonligida Arabshohiylar (Xiva shayboniylari) hukmronligi o'rnatiladi.", labelA: "a) Qaysi Xiva xonining o'g'illari Habash va Elbars sultonlar toj-u taxt niyatida, ayrim qabila boshliqlariga tayanib, otalariga qarshi isyon ko'taradilar?", labelB: "b) Qaysi Xiva xoni davrida Buxoro xoni Abulfayzxon orolliklarni Xiva xoniga qarshi gijgijlagan edi?" },
];

// Milliy sertifikat, mavzulashtirilgan va atamalar testlari uchun asosiy savollar
const BASE_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi dunyo", type: "single", text: "Makedoniyalik Aleksandr ahamoniylar shohi Doro III ustidan mil. avv. 331-yilda hal qiluvchi g'alaba qozongan jangni aniqlang.", options: ["A) Gavgamela jangi", "B) Granik jangi", "C) Iss jangi", "D) Marafon jangi"] },
  { id: 2, section: "closed", topic: "Qadimgi Rim", type: "single", text: "Qadimgi Rimga oid to‘g‘ri ma'lumotlarni aniqlang: 1) 12 ta mis lavhaga o‘yib yozilgan qonunlar forumga joylashtirilgan; 2) plebeylardan iborat qo‘shinlar Muqaddas tog‘ga ketib qolish bilan ogohlantirgan; 3) gladiatorlar janglari amfiteatrlarda bo'lib o'tgan; 4) patritsiylar 12 jadval qonunlarini qabul qilishga majbur bo‘lgan; 5) Rimning markaziy maydoni agora deb atalgan; 6) Odeon Rimning eng katta amfiteatri bo‘lgan.", options: ["A) 1, 2, 5, 6", "B) 1, 2, 3, 4", "C) 2, 3, 4, 6", "D) 1, 3, 4, 5"] },
  { id: 3, section: "closed", topic: "Tarixshunoslik", type: "single", text: "Qadimgi tarixchilar va ularning asarlari to‘g‘ri juftlangan javobni aniqlang.", options: ["A) Gerodot - \"Geografiya\"; Strabon - \"Tarix\"; Kvint Kursiy Ruf - \"Makedoniyalik Aleksandr tarixi\"", "B) Gerodot - \"Tarix\"; Strabon - \"Makedoniyalik Aleksandr tarixi\"; Kvint Kursiy Ruf - \"Geografiya\"", "C) Gerodot - \"Tarix\"; Strabon - \"Geografiya\"; Kvint Kursiy Ruf - \"Makedoniyalik Aleksandr tarixi\"", "D) Gerodot - \"Tarix\"; Strabon - \"Geografiya\"; Kvint Kursiy Ruf - \"Rim tarixi\""] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyidagi voqealarni xronologik ketma-ketlikda joylashtiring: 1) Gavgamela jangi; 2) Utrext uniyasi; 3) Vladimirning xristianlikni qabul qildirishi; 4) Misrda mamluklar davlati; 5) Karlovits sulhi; 6) Otton I ning imperatorlik toji.", options: ["A) 1, 3, 6, 4, 2, 5", "B) 1, 6, 3, 2, 4, 5", "C) 1, 6, 3, 4, 2, 5", "D) 6, 1, 3, 4, 2, 5"] },
  { id: 5, section: "closed", topic: "Atamalar", type: "single", image: "images/q5.png", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping.", options: ["A) I-a, II-d, III-g, IV-e, V-b", "B) I-c, II-d, III-e, IV-a, V-b", "C) I-c, II-d, III-g, IV-a, V-e", "D) I-c, II-g, III-b, IV-d, V-e"] },
  { id: 6, section: "closed", topic: "O'rta asrlar atamalari", type: "single", image: "images/q6.png", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping.", options: ["A) I-d, II-c, III-e, IV-a, V-f", "B) I-g, II-c, III-b, IV-a, V-e", "C) I-d, II-g, III-e, IV-b, V-f", "D) I-d, II-c, III-b, IV-e, V-g"] },
  { id: 7, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Buyuk polyak astronomi (1473-1543); Yer Quyosh va o‘z o‘qi atrofida aylanadi, degan xulosaga kelgan shaxsni aniqlang.", options: ["A) Nikolay Kopernik", "B) Galileo Galiley", "C) Jordano Bruno", "D) Isaak Nyuton"] },
  { id: 8, section: "closed", topic: "Tarixiy davlat", type: "single", text: "962-yilda Otton I Rimda imperatorlik tojini kiyishi bilan vujudga kelgan davlatni aniqlang.", options: ["A) Vizantiya imperiyasi", "B) Franklar davlati", "C) Muqaddas Rim imperiyasi", "D) Avstriya-Vengriya"] },
  { id: 9, section: "closed", topic: "O'zbekiston tarixi", type: "single", text: "1868-yil 23-iyunda Kaufman bilan amir Muzaffar o‘rtasida shartnoma imzolangan; 1920-yilda BXSR tuzilgan davlatni aniqlang.", options: ["A) Buxoro amirligi", "B) Xiva xonligi", "C) Qo‘qon xonligi", "D) Buxoro xonligi"] },
  { id: 10, section: "closed", topic: "Irrigatsiya", type: "single", text: "Alisher Navoiy tashabbusi bilan Tus viloyatida qurilib, Mashhadga suv keltirilgan inshootni aniqlang.", options: ["A) Sultonband to‘g‘oni", "B) Angor kanali", "C) Yangiariq", "D) Turuqband suv ombori"] },
  { id: 11, section: "closed", topic: "Irrigatsiya", type: "single", text: "Mo'g'ullar vayron etgan, temuriylar davrida tiklanib, Marvni suv bilan ta'minlagan Murg‘ob daryosidagi bosh to‘g‘onni aniqlang.", options: ["A) Turuqband", "B) Angor", "C) Somonjuq", "D) Sultonband"] },
  { id: 12, section: "closed", topic: "Jahon tarixi", type: "single", text: "Hindistonda \"yashil inqilob\" agrar siyosatini amalga oshirgan rahbarni aniqlang.", options: ["A) Javoharlal Neru", "B) Indira Gandi", "C) Mahatma Gandi", "D) Rajiv Gandi"] },
  { id: 13, section: "closed", topic: "Yangi tarix", type: "single", text: "1579-yilda Niderlandiyaning shimoliy viloyatlari imzolagan hujjatni aniqlang.", options: ["A) Karlovits sulhi", "B) Vestfaliya sulhi", "C) Bretinyi sulhi", "D) Utrext uniyasi"] },
  { id: 14, section: "closed", topic: "Madaniyat", type: "single", text: "\"Salomeya\", \"Elektra\", \"Gullar oshig'i\" asarlari muallifi bo‘lgan bastakorni aniqlang.", options: ["A) Rixard Shtraus", "B) Gustav Maler", "C) Lyudvig van Betxoven", "D) Iogann Sebastyan Bax"] },
  { id: 15, section: "closed", topic: "Me'morchilik", type: "single", text: "Gotika uslubidagi inshootlar va mamlakatlar nomuvofiq berilgan javobni aniqlang.", options: ["A) Notr-Dam sobori - Fransiya", "B) Shartr sobori - Angliya", "C) Vestminster abbatligi - Angliya", "D) Milan sobori - Italiya"] },
  { id: 16, section: "closed", topic: "O'zbekiston tarixi", type: "single", text: "\"O‘zbekiston - 2030\" strategiyasi qachon qabul qilingan?", options: ["A) 2023-yilda", "B) 2017-yilda", "C) 2018-yilda", "D) 2020-yilda"] },
  { id: 17, section: "closed", topic: "Diplomatiya", type: "single", text: "1699-yil 26-yanvarda Muqaddas liga va Usmoniylar imperiyasi o‘rtasida imzolangan tinchlik shartnomasini aniqlang.", options: ["A) Utrext uniyasi", "B) Vestfaliya sulhi", "C) Karlovits sulhi", "D) Bretinyi sulhi"] },
  { id: 18, section: "closed", topic: "Vizantiya", type: "single", text: "527-565-yillarda hukmronlik qilgan, Ayo Sofiya qurdirgan imperatorni aniqlang.", options: ["A) Otton I", "B) Karl Buyuk", "C) Vladimir", "D) Yustinian I"] },
  { id: 19, section: "closed", topic: "Madaniyat", type: "single", text: "\"Garri Potter\" haqidagi romanlar muallifini aniqlang.", options: ["A) Joan Rouling", "B) Paulo Koelyo", "C) Bernard Shou", "D) Jek London"] },
  { id: 20, section: "closed", topic: "Sanoat inqilobi", type: "single", image: "images/q20.png", text: "Quyida berilgan ixtirochilar va ularning ixtirolari to‘g‘ri moslashtirilgan javobni toping.", options: ["A) 1-f, 2-b, 3-c, 4-e", "B) 1-a, 2-b, 3-d, 4-f", "C) 1-a, 2-b, 3-d, 4-e", "D) 1-a, 2-e, 3-c, 4-b"] },
  { id: 21, section: "closed", topic: "AQSh tarixi", type: "single", text: "1963-yil 22-noyabrda Dallasda o'ldirilgan AQSh prezidentini aniqlang.", options: ["A) Lindon Jonson", "B) Jon Kennedi", "C) D. Eyzenxauer", "D) G. Trumen"] },
  { id: 22, section: "closed", topic: "Qadimgi Rim", type: "single", text: "Qadimgi Rimda \"Rim tarixi\" asarini yozgan tarixchini aniqlang.", options: ["A) Plutarx", "B) Kvint Kursiy Ruf", "C) Strabon", "D) Tit Liviy"] },
  { id: 23, section: "closed", topic: "Shaxslar va voqealar", type: "single", image: "images/q23.png", text: "Tarixiy shaxs va uning faoliyati o‘zaro mos berilgan qatorlarni aniqlang.", options: ["A) 1, 2, 3, 4, 7", "B) 1, 2, 3, 4, 5", "C) 2, 3, 4, 6, 7", "D) 1, 3, 5, 6, 7"] },
  { id: 24, section: "closed", topic: "Qiyosiy jadval", type: "single", image: "images/q24.png", text: "Jadvaldagi a–k harflariga mos ma'lumotlarni qo‘yib chiqing va to‘g‘ri javobni toping.", options: ["A) a-1, b-9, c-3, d-5, e-4, f-10, g-8, h-11, i-6, j-16, k-12", "B) a-1, b-6, c-3, d-16, e-15, f-9, g-13, h-12, i-10, j-8, k-7", "C) a-1, b-6, c-4, d-5, e-15, f-9, g-8, h-11, i-10, j-14, k-12", "D) a-3, b-6, c-4, d-13, e-7, f-10, g-5, h-2, i-1, j-14, k-11"] },
  { id: 25, section: "closed", topic: "Qadimgi Rim", type: "single", text: "Qadimgi Rimdagi 50 ming tomoshabin sig‘adigan eng katta amfiteatrni aniqlang.", options: ["A) Forum", "B) Panteon", "C) Kolizey", "D) Parfenon"] },
  { id: 26, section: "closed", topic: "Eyler-Venn", type: "single", image: "images/q26_venn.png", text: "Quyida berilgan ma'lumotlarni tahlil qilib, Eyler-Venn diagrammasiga mos keladigan javobni toping (I - Shohrux, II - Mirzo Ulug'bek, III - umumiy jihatlar).\na) siyosiy faoliyati 1397-yilda Xuroson hokimi etib tayinlanishidan boshlangan;\nb) Buxoroning Somonjuq dashtiga suv chiqarib, yangi yerlarni o‘zlashtirgan;\nc) davrida Angor kanali qayta tiklanib, Zarafshon suvining bir qismi Qashqadaryo vohasiga burilgan;\nd) 1444–1445-yillarda Makkaga ka’ba ustiga yopinchiq – ka’bapo‘sh jo‘natgan;\ne) Samarqandda 1417–1420-yillarda madrasa qurdirgan;\nf) Xitoy bilan muntazam ravishda elchilar almashgan;\ng) rasadxonasida 1018 ta qo‘zg‘almas yulduzning o‘rni aniqlangan;\nh) davlatining poytaxti Hirot bo‘lgan;\ni) davrida Murg‘ob daryosidagi Sultonband to‘g‘oni tiklangan.", options: ["A) I-a, d, h; II-e, g, i; III-b, c, f", "B) I-a, d, h; II-b, e, g; III-c, f, i", "C) I-a, d, h; II-c, f, i; III-b, e, g", "D) I-a, d, f, h; II-b, e, g; III-c, i"] },
  { id: 27, section: "closed", topic: "Adabiyot va musiqa", type: "single", image: "images/q28.png", text: "Quyida berilgan yozuvchi va bastakorlar hamda ularning asarlari to‘g‘ri moslashtirilgan javobni toping.", options: ["A) 1-b, 2-d, 3-c, 4-e", "B) 1-d, 2-c, 3-e, 4-f", "C) 1-b, 2-c, 3-d, 4-e", "D) 1-b, 2-c, 3-d, 4-f"] },
  { id: 28, section: "closed", topic: "Xarita tahlili", type: "single", image: "images/q28_xarita.jpg", text: "1940-yil sentyabrda Yaponiya bilan \"Uchlar pakti\"ni imzolagan Yevropa davlatlari hududini xaritadan ko‘rsating.", options: ["A) 2, 4", "B) 2, 5", "C) 4, 5", "D) 2, 8"] },
  { id: 29, section: "closed", topic: "Osiyo tarixi", type: "single", text: "Britaniya Hindistoni o'rnida Hindiston va Pokiston tashkil topganligi qachon e'lon qilindi?", options: ["A) 1949-yil", "B) 1966-yil yanvar", "C) 1948-yil", "D) 1947-yil 15-avgust"] },
  { id: 30, section: "closed", topic: "Xalqaro munosabatlar", type: "single", text: "1966-yil yanvarda Hindiston va Pokiston o‘rtasidagi muzokaralardan so‘ng imzolangan hujjatni aniqlang.", options: ["A) Jeneva kelishuvlari", "B) Yalta kelishuvlari", "C) Toshkent deklaratsiyasi", "D) Olmaota deklaratsiyasi"] },
  { id: 31, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "O'zbekiston Respublikasi BMTga qachon a'zo bo'lgan?", options: ["A) 1991-yil 21-dekabr", "B) 1992-yil 2-mart", "C) 1993-yil sentyabr", "D) 1945-yil 24-oktyabr"] },
  { id: 32, section: "closed", topic: "Xalqaro sanalar", type: "single", text: "Har yili butun dunyoda BMT kuni sifatida nishonlanadigan sana qaysi?", options: ["A) 2-mart", "B) 24-oktyabr", "C) 14-yanvar", "D) 9-may"] },
  { id: 33, section: "matching", topic: "Moslashtirish (33-35)", type: "matching", text: "Buyuk Britaniya bilan uning dominionlari o‘rtasidagi munosabatlarni belgilab bergan 1931-yilgi hujjat qaysi?", options: SHARED_33_35_OPTIONS },
  { id: 34, section: "matching", topic: "Moslashtirish (33-35)", type: "matching", text: "1936-yilda Yaponiya va Germaniya imzolagan, 1937-yilda Italiya qo'shilgan hujjat qaysi?", options: SHARED_33_35_OPTIONS },
  { id: 35, section: "matching", topic: "Moslashtirish (33-35)", type: "matching", text: "1924-yilda amerikalik bankir boshchiligidagi qo'mita ishlab chiqqan, Germaniyaning reparatsiya to‘lovlarini tartibga solgan reja qaysi?", options: SHARED_33_35_OPTIONS },
  { id: 36, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XI asrda Germaniya imperatori Genrix IV Rim papasi bilan keskin kurash olib bordi.", labelA: "a) Papaga qarshi kurashdagi yordami uchun qirollik tojini olgan chex knyazi:", labelB: "b) Genrix IV kurash olib borgan Rim papasi:" },
  { id: 37, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1801-yili Rossiya imperatorining manifestiga binoan Gruziya Rossiya tarkibiga qo‘shib olindi.", labelA: "a) Gruziyada taxtdan mahrum qilingan hukmron sulola:", labelB: "b) Manifestni e'lon qilgan Rossiya imperatori:" },
  { id: 38, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Birinchi jahon urushidan so'ng xalqaro tinchlikni ta'minlash uchun yangi tashkilot tuzildi.", labelA: "a) Millatlar Ligasi qaysi xalqaro konferensiyada tashkil qilingan?", labelB: "b) Uni tuzish tashabbuskori bo‘lgan AQSh prezidenti:" },
  { id: 39, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Temuriylar davrida Xitoyning Min imperiyasi bilan elchilik aloqalari olib borildi.", labelA: "a) 1368-yilda Nankinni egallagan Min sulolasi asoschisi:", labelB: "b) Poytaxtni Pekinga ko‘chirgan imperator:" },
  { id: 40, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Mirzo Ulug'bek otasining rizosi bilan 1425-yilning erta bahorida harbiy yurish boshladi.", labelA: "a) Ulug'bek bu yurishni qaysi hududga qarshi uyushtirgan?", labelB: "b) \"Zafarnoma\" yozdirilgan joy:" },
  { id: 41, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "1963-yilda AQSh prezidenti J. Kennedi o‘ldirilgach, vitse-prezident prezident bo‘ldi.", labelA: "a) 1963-1969-yillarda AQSh prezidenti bo‘lgan shaxs:", labelB: "b) Uning ichki siyosat dasturi nomi:" },
  { id: 42, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XVIII asrning so'nggi choragida Buxoro va Rossiya o‘rtasidagi munosabatlar faollashdi.", labelA: "a) Rossiyaga ikki bor tashrif buyurgan Buxoro elchisi:", labelB: "b) Buxoroda madrasa qurish uchun pul ajratgan Rossiya imperatori:" },
  { id: 43, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "XIX asr oxiri - XX asr boshida Turkistonni Rossiya bilan bog‘lovchi temir yo'llar qurildi.", labelA: "a) 1906-yilda qurib bitkazilgan temir yo'l:", labelB: "b) 1894-1917-yillardagi Rossiya imperatori:" },
  { id: 44, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "X asrda Kiyev Rusida muhim diniy o‘zgarish yuz berdi.", labelA: "a) 988-yilda ruslarni xristian dinini qabul qildirgan knyaz:", labelB: "b) Yaroslav davrida bijanaklar ustidan g‘alaba sharafiga qurilgan ibodatxona:" },
  { id: 45, section: "open", topic: "Yozma topshiriq", type: "open_pair", text: "Makedoniyalik Aleksandr O‘rta Osiyoda bir nechta shahar va qal'alar qurdirgan.", labelA: "a) Sirdaryo bo‘yida, Xo‘jand yaqinida barpo etilgan qal'a:", labelB: "b) Mil. avv. 328-yil kuzida Aleksandr bilan jangda qatnashgan sug‘d sarkardasi:" },
];

// 1-variant.docx asosidagi to'liq Rasch / Mock test savollari
const RASCH_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi Sharq", type: "single", text: "Hukmdor va u boshqargan davlat o‘zaro nomuvofiq berilgan javobni toping.", options: ["A) Xammurapi – Bobil podshosi", "B) Ashshurbanipal – Ossuriya podshosi", "C) Sargon I – Yangi Bobil podshosi", "D) Ramzes II – Misr fir’avni"] },
  { id: 2, section: "closed", topic: "Qadimgi Sharq hukmdorlari", type: "single", text: "Quyidagi hukmdorlarning faoliyati bilan bog‘liq ma’lumotlar to‘g‘ri ko‘rsatilgan javobni aniqlang. I. Tutmos III; II. Sargon I; III. Xammurapi. a) tarixda “Misr Napoleoni” deb atalgan; b) Akkad va Shumer shaharlarini o‘z hokimiyati ostida birlashtirgan; c) mil. avv. 1792–1750-yillarda hukmronlik qilgan; d) Falastin, Finikiya va Suriyani bo‘ysundirish yurishlarini davom ettirgan; e) qonunlari bilan tarixda nom qoldirgan; f) mil. avv. 2334–2279-yillarda hukmronlik qilgan.", options: ["A) I – a, d; II – b, f; III – c", "B) I – b, f; II – d; III – c, e", "C) I – a, d; II – b, f; III – c, e", "D) I – a, d; II – b, f; III – e"] },
  { id: 3, section: "closed", topic: "Qadimgi Yevropa", type: "single", text: "Franklar, burgundlar kabi german qabilalari qatoriga kiruvchi qabilalarni aniqlang.", options: ["A) Langobardlar, vestgotlar", "B) Xunnlar, vestgotlar", "C) Langobardlar, slavyanlar", "D) Xunnlar, slavyanlar"] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyidagi voqealarning to‘g‘ri xronologik ketma-ketligini aniqlang. 1) Xitoyda Gomindan partiyasi tuzildi; 2) Rossiyada birinchi inqilob boshlandi; 3) Birinchi jahon urushi boshlandi; 4) Xitoyda Sinxay inqilobi boshlandi; 5) Xitoyda “Ikkinchi inqilob” bo‘ldi; 6) Eronda Muhammad Alishoh taxtdan tushirildi.", options: ["A) 6, 2, 4, 1, 5, 3", "B) 2, 6, 1, 4, 5, 3", "C) 2, 4, 6, 1, 5, 3", "D) 2, 6, 4, 1, 5, 3"] },
  { id: 5, section: "closed", topic: "Iqtisodiy atamalar", type: "single", text: "Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping. I. Iqtisodiy kon’yunktura; II. Subsidiya; III. Investitsiya; IV. Eksport; V. Konvertatsiya. Izohlar: a) mahsulot, xizmat yoki kapitalni o‘z mamlakatidan tashqariga chiqarish; b) qimmatli qog‘ozlar, tovarlar, xomashyo, qimmatbaho metallar va valyutalar kabi aktivlarni sotish va sotib olish mumkin bo‘lgan savdo maydonchasi; c) pul harakati, foiz stavkalari, valyuta kursi, ish haqi, ishlab chiqarish va iste’mol dinamikasi bilan tavsiflanuvchi iqtisodiyot holati; d) milliy valyutaning amaldagi kurs bo‘yicha boshqa xorijiy valyutalarga erkin va cheklanmagan miqdorda almashtirilishi; e) davlat yoki muassasa tomonidan boshqa davlat, muassasa, shaxsga ko‘rsatiladigan moliyaviy yoki moddiy yordam; f) ma’lum xarajatlarni qoplash uchun qaytarib bermaslik sharti bilan beriladigan pul mablag‘i; g) iqtisodiyotning biron-bir sohasiga uzoq muddatli kapital kiritish.", options: ["A) I – c, II – e, III – g, IV – f, V – d", "B) I – c, II – e, III – f, IV – b, V – a", "C) I – b, II – c, III – d, IV – a, V – g", "D) I – c, II – e, III – g, IV – a, V – d"] },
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

// PDF qo'llanmalar. driveId - Google Drive'dagi faylning ID raqami
// (drive.google.com/file/d/ID/view). Bo'sh bo'lsa "Tez orada" deb turadi.
// Drive'da: "Havolasi borlar ko'ra oladi" + yuklab olish, chop etish va nusxalash o'chirilgan.
// textbook: true - "Darsliklar" qismida, qolganlari "Qo'shimcha" qismida chiqadi.
// PDFning o'zini shu repoga qo'ymang: repo ochiq, faylni istalgan odam yuklab oladi.
const HANDBOOKS = [
  { title: "Tarix. Qulay qo‘llanma", textbook: true, tag: "6-sinf", pages: 81, driveId: "" },
  { title: "Jahon tarixi. Qulay qo‘llanma", textbook: true, tag: "7-sinf", pages: 92, driveId: "" },
  { title: "O‘zbekiston tarixi. Qulay qo‘llanma", textbook: true, tag: "7-sinf", pages: 77, driveId: "" },
  { title: "Jahon tarixi. Qulay qo‘llanma", textbook: true, tag: "8-sinf", pages: 96, driveId: "" },
  { title: "O‘zbekiston tarixi. Qulay qo‘llanma", textbook: true, tag: "8-sinf", pages: 88, driveId: "" },
  { title: "Jahon tarixi. Qulay qo‘llanma", textbook: true, tag: "9-sinf", pages: 134, driveId: "" },
  { title: "O‘zbekiston tarixi. Qulay qo‘llanma", textbook: true, tag: "9-sinf", pages: 112, driveId: "" },
  { title: "Ixtirolar va kashfiyotlar", tag: "9-sinf", pages: 3, driveId: "" },
  { title: "Jahon tarixi. Qulay qo‘llanma", textbook: true, tag: "10-sinf", pages: 108, driveId: "" },
  { title: "O‘zbekiston tarixi. Qulay qo‘llanma", textbook: true, tag: "10-sinf", pages: 98, driveId: "" },
  { title: "Inqiloblar va rahbarlar (Jahon tarixi)", tag: "10-sinf", pages: 24, driveId: "" },
  { title: "33–35 bloklar: 36 ta blok va tahlili", tag: "Mavzuli", pages: 25, driveId: "" },
  { title: "Inqiloblar va ularning natijalari", tag: "Mavzuli", pages: 28, driveId: "" },
  { title: "Mansablar jamlanmasi", tag: "Mavzuli", pages: 12, driveId: "" },
  { title: "Muhim shartnomalar", tag: "Mavzuli", pages: 21, driveId: "" },
  { title: "Soliqlar jamlanmasi", tag: "Mavzuli", pages: 6, driveId: "" },
  { title: "Yer egaligi turlari", tag: "Mavzuli", pages: 12, driveId: "" },
  { title: "X–XVI asr urushlari", tag: "Mavzuli", pages: 18, driveId: "" },
  { title: "XIX asr urushlari", tag: "Mavzuli", pages: 36, driveId: "" },
  { title: "Xalqaro tashkilotlar va sammitlar", tag: "Mavzuli", pages: 13, driveId: "" },
  { title: "Qo‘llanma Grant RM", tag: "Umumiy", pages: 57, driveId: "" },
  { title: "Tarixdan qo‘llanma", tag: "Umumiy", pages: 130, driveId: "" },
];

const MODE_CONFIG = {
  cert: { label: "Milliy sertifikat test", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch: { label: "Rasch mock test", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch2: { label: "Rasch mock test (2-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch3: { label: "Rasch mock test (3-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch4: { label: "Rasch mock test (4-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch5: { label: "Rasch mock test (5-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch6: { label: "Rasch mock test (6-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch7: { label: "Rasch mock test (7-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch8: { label: "Rasch mock test (8-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch9: { label: "Rasch mock test (9-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch10: { label: "Rasch mock test (10-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch11: { label: "Rasch mock test (11-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch12: { label: "Rasch mock test (12-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch13: { label: "Rasch mock test (13-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch14: { label: "Rasch mock test (14-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch15: { label: "Rasch mock test (15-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch16: { label: "Rasch mock test (16-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch17: { label: "Rasch mock test (17-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch18: { label: "Rasch mock test (18-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch19: { label: "Rasch mock test (19-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch20: { label: "Rasch mock test (20-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch21: { label: "Rasch mock test (21-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch22: { label: "Rasch mock test (22-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch23: { label: "Rasch mock test (23-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch24: { label: "Rasch mock test (24-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch25: { label: "Rasch mock test (25-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch26: { label: "Rasch mock test (26-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch27: { label: "Rasch mock test (27-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch28: { label: "Rasch mock test (28-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch29: { label: "Rasch mock test (29-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch30: { label: "Rasch mock test (30-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch31: { label: "Rasch mock test (31-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch32: { label: "Rasch mock test (32-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch33: { label: "Rasch mock test (33-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch34: { label: "Rasch mock test (34-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch35: { label: "Rasch mock test (35-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch36: { label: "Rasch mock test (36-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  rasch37: { label: "Rasch mock test (37-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: true },
  mistakes: { label: "Xatolar ustida ishlash", durationSec: 0, hasTimer: false, rawScale: false },
  practice: { label: "Mavzu mashqi", durationSec: 0, hasTimer: false, rawScale: false },
  map: { label: "Xaritadan top", durationSec: 0, hasTimer: false, rawScale: false },
  topic: { label: "Mavzulashtirilgan test", durationSec: 60 * 60, hasTimer: false, rawScale: false },
  terms: { label: "Asarlar va atamalar test", durationSec: 30 * 60, hasTimer: false, rawScale: false },
  guides: { label: "Qo‘llanmalar", durationSec: 0, hasTimer: false, rawScale: false },
  results: { label: "Natijalarim", durationSec: 0, hasTimer: false, rawScale: false },
};

// 16 ta Milliy sertifikat varianti: cert1 ... cert16 (savollar cert_variants.js faylida)
Object.keys(CERT_VARIANTS).forEach((n) => {
  MODE_CONFIG[`cert${n}`] = { label: `Milliy sertifikat test (${n}-variant)`, durationSec: 60 * 60, hasTimer: true, rawScale: true };
});

// 31 ta Attestatsiya varianti: att1 ... att30 va att13b (savollar att_variants.js faylida)
const ATT_KEYS = Object.keys(ATT_VARIANTS).sort((a, b) => parseInt(a, 10) - parseInt(b, 10) || a.localeCompare(b));
ATT_KEYS.forEach((n) => {
  MODE_CONFIG[`att${n}`] = { label: `Attestatsiya test (${ATT_VARIANTS[n].title})`, durationSec: 45 * 60, hasTimer: true, rawScale: false };
});

// Atamalar testi: atama1 ... (savollar terms_test.js faylida)
Object.keys(TERMS_TESTS).forEach((n) => {
  MODE_CONFIG[`atama${n}`] = { label: "Atamalar testi", durationSec: 60 * 60, hasTimer: true, rawScale: true };
});

// Matematika testlari math_variants.js dagi MATH_DATA dan yig'iladi. Rejim nomlari:
// math1 (sertifikat), mathatt1 (attestatsiya), mathtA1 (mavzu), mathg7_1 (sinf).
// Vaqtni o'zgartirish uchun shu yerdagi minutes ni almashtiring.
const MATH_TYPES = {
  cert: { title: "Milliy sertifikat", minutes: 150, size: 45 },
  att: { title: "Attestatsiya", minutes: 90, size: 35 },
  topic: { title: "Mavzulashtirilgan test", minutes: 20, size: 10 },
  grade: { title: "Sinf bo‘yicha test", minutes: 30, size: 15 },
};
const MATH_VARIANTS = {};

function addMathVariant(key, type, name, n, rows) {
  const mode = `math${key}`;
  const test = { title: `${n}-variant`, questions: [], closed: {}, matching: {}, open: {} };
  const openKey = (v) => (Array.isArray(v) ? { num: v[0] / v[1], show: `${v[0]}/${v[1]}`.replace("-", "−") } : { num: v });
  EXPLANATIONS[mode] = {};
  rows.forEach(([code, text, ...rest], i) => {
    const id = i + 1;
    const q = { id, topic: MATH_TOPICS[code], text };
    if (Array.isArray(rest[0])) {
      const [options, right] = rest;
      const isMatching = options.length === 6;
      q.section = isMatching ? "matching" : "closed";
      q.type = isMatching ? "matching" : "single";
      q.options = options.map((opt, j) => `${"ABCDEF"[j]}) ${opt}`);
      test[q.section][id] = "ABCDEF"[right];
    } else {
      const [labelA, labelB, a, b] = rest;
      Object.assign(q, { section: "open", type: "open_pair", labelA, labelB });
      test.open[id] = { a: openKey(a), b: openKey(b) };
    }
    test.questions.push(q);
    EXPLANATIONS[mode][id] = rest[rest.length - 1];
  });
  MATH_VARIANTS[key] = test;
  MODE_CONFIG[mode] = {
    label: `Matematika. ${name} (${n}-variant)`,
    durationSec: MATH_TYPES[type].minutes * 60, hasTimer: true, rawScale: type === "cert",
  };
}

Object.entries(MATH_DATA.cert).forEach(([n, rows]) => addMathVariant(n, "cert", MATH_TYPES.cert.title, n, rows));
Object.entries(MATH_DATA.att).forEach(([n, rows]) => addMathVariant(`att${n}`, "att", MATH_TYPES.att.title, n, rows));
Object.entries(MATH_DATA.topic).forEach(([code, variants]) =>
  Object.entries(variants).forEach(([n, rows]) => addMathVariant(`t${code}${n}`, "topic", MATH_TOPICS[code], n, rows)));
Object.entries(MATH_DATA.grade).forEach(([grade, variants]) =>
  Object.entries(variants).forEach(([n, rows]) => addMathVariant(`g${grade}_${n}`, "grade", `${grade}-sinf`, n, rows)));

// Dekabr imtihonlari tahlili asosidagi ehtimoliy testlar: dek1 ... dek5 (savollar dek_variants.js faylida)
const DEK_VARIANTS = {};
Object.entries(DEK_DATA).forEach(([n, rows]) => {
  const mode = `dek${n}`;
  const test = { questions: [], closed: {}, matching: {}, open: {} };
  EXPLANATIONS[mode] = {};
  rows.forEach(([code, text, ...rest], i) => {
    const id = i + 1;
    const q = { id, topic: TOPIC_NAMES[code], text };
    if (Array.isArray(rest[0])) {
      const [options, right, note, image] = rest;
      const isMatching = options.length === 6;
      q.section = isMatching ? "matching" : "closed";
      q.type = isMatching ? "matching" : "single";
      q.options = options.map((opt, j) => `${"ABCDEF"[j]}) ${opt}`);
      if (image) q.image = image;
      test[q.section][id] = "ABCDEF"[right];
      EXPLANATIONS[mode][id] = note;
    } else {
      const [labelA, labelB, a, b, note] = rest;
      Object.assign(q, { section: "open", type: "open_pair", labelA, labelB });
      test.open[id] = { a, b };
      EXPLANATIONS[mode][id] = note;
    }
    test.questions.push(q);
  });
  DEK_VARIANTS[n] = test;
  MODE_CONFIG[mode] = { label: `Dekabr: ehtimoliy test (${n}-variant)`, durationSec: 60 * 60, hasTimer: true, rawScale: true };
});

// Mavzulashtirilgan testlar: topicuz1, topicjahon1 ... (1-qism, topic_variants.js),
// topicuzb1, topicjahonb1 ... (2-qism) va topicuzc1, topicjahonc1 ... (3-qism, topic_variants2.js)
Object.entries(TOPIC_CATEGORIES).forEach(([key, cat]) => {
  Object.keys(cat.variants).forEach((n) => {
    MODE_CONFIG[`topic${key}${n}`] = { label: `${cat.title} (${n}-variant)`, durationSec: 60 * 60, hasTimer: true, rawScale: true };
  });
});

// Yozma testlar: yozmauz1, yozmajahon1, yozmaaralash1 ... (variantlarini pastdagi buildWrittenTests yig'adi)
const WRITTEN_SIZE = 15; // bitta yozma testdagi savollar soni, har birida a) va b) javob
const WRITTEN_PDF_SIZE = 30; // bitta javobli savollar (written_pdf.js) uchun: javoblar soni bir xil
const WRITTEN_MINUTES = 30;
const WRITTEN_GROUPS = {
  uz: { title: "O‘zbekiston tarixi", codes: "abcdefgh", variants: {} },
  jahon: { title: "Jahon tarixi", codes: "ijklmn", variants: {} },
  aralash: { title: "Aralash savollar", codes: "o-", variants: {} },
  pdf: { title: "Ehtimoliy savollar 2026–2027", codes: "", variants: {} },
};

// Boshqa so'zlar bilan berilgan, lekin a) va b) javobi bir xil savollar ("test-savol raqami").
// Yozma testlarga ularning bittasi olinadi; o'z testida (sertifikat, Rasch, mavzuli) hammasi qoladi.
const WRITTEN_DUPLICATES = new Set(`
  rasch2-36 rasch5-36 rasch3-41 rasch2-44 rasch5-44 rasch2-42 rasch5-42 rasch2-38 rasch5-38
  rasch5-40 rasch15-39 rasch3-37 rasch3-42 rasch17-37 rasch28-42 rasch37-38 rasch33-39 rasch36-45
  rasch23-40 rasch24-38 topicuzc1-42 rasch27-39 rasch-43 rasch25-45 rasch22-36 rasch17-41 cert1-43
  rasch25-37 rasch24-37 rasch17-43 rasch13-43 topicuzb3-42 rasch30-43 rasch14-37 rasch25-43 rasch3-36
  rasch2-43 rasch5-43 rasch3-44 rasch2-39 rasch3-40 rasch2-45 rasch5-45 cert9-40 rasch32-36
  rasch36-40 rasch33-45 rasch21-38 rasch28-36 rasch17-42 rasch30-39 rasch26-43 rasch12-38 topicjahonc5-44
  rasch26-42 rasch21-42 rasch33-36 rasch3-45 atama1-42 rasch2-37 rasch5-37 rasch2-41 rasch5-41
`.trim().split(/\s+/));

function variantOf(mode) {
  const [, writtenKey, writtenN] = String(mode).match(/^yozma([a-z]+)(\d+)$/) || [];
  if (writtenKey) return WRITTEN_GROUPS[writtenKey]?.variants[writtenN];
  const [, topicKey, topicN] = String(mode).match(/^topic([a-z]+)(\d+)$/) || [];
  if (topicKey) return TOPIC_CATEGORIES[topicKey]?.variants[topicN];
  const [, kind, n] = String(mode).match(/^(cert|att|atama|math|dek)(\w+)$/) || [];
  return kind && { cert: CERT_VARIANTS, att: ATT_VARIANTS, atama: TERMS_TESTS, math: MATH_VARIANTS, dek: DEK_VARIANTS }[kind][n];
}

// Shu fayldagi testlar: savollari va javob kalitlari
const BASE_TEST = { questions: BASE_QUESTIONS, closed: CLOSED_KEYS, matching: MATCHING_KEYS, open: OPEN_KEYS };
const RASCH_TESTS = {
  rasch: { questions: RASCH_QUESTIONS, closed: RASCH_CLOSED_KEYS, matching: RASCH_MATCHING_KEYS, open: RASCH_OPEN_KEYS },
  rasch2: { questions: RASCH_V2_QUESTIONS, closed: RASCH_V2_CLOSED_KEYS, matching: RASCH_V2_MATCHING_KEYS, open: RASCH_V2_OPEN_KEYS },
  rasch3: { questions: RASCH_V3_QUESTIONS, closed: RASCH_V3_CLOSED_KEYS, matching: RASCH_V3_MATCHING_KEYS, open: RASCH_V3_OPEN_KEYS },
  rasch4: { questions: RASCH_V4_QUESTIONS, closed: RASCH_V4_CLOSED_KEYS, matching: RASCH_V4_MATCHING_KEYS, open: RASCH_V4_OPEN_KEYS },
  rasch5: { questions: RASCH_V5_QUESTIONS, closed: RASCH_V5_CLOSED_KEYS, matching: RASCH_V5_MATCHING_KEYS, open: RASCH_V5_OPEN_KEYS },
  rasch10: { questions: RASCH_V10_QUESTIONS, closed: RASCH_V10_CLOSED_KEYS, matching: RASCH_V10_MATCHING_KEYS, open: RASCH_V10_OPEN_KEYS },
};

function testOf(mode) {
  return variantOf(mode) || RASCH_TESTS[mode] || RASCH_EXTRA[mode] || BASE_TEST;
}

// Yozma testlar boshqa testlardagi a/b savollardan yig'iladi: avval mavzulashtirilgan, keyin sertifikat va Rasch.
// Natijalar savol raqami bo'yicha saqlanadi, shuning uchun manba testlar tartibi o'zgarsa,
// eski natijalardagi xatolar boshqa savolga to'g'ri kelib qolishi mumkin.
(function buildWrittenTests() {
  const pools = Object.fromEntries(Object.keys(WRITTEN_GROUPS).map((key) => [key, []]));
  const seen = new Set();
  const rank = (mode) => (/^topic(uz|jahon)/.test(mode) ? 0 : mode.startsWith("rasch") ? 2 : 1);

  Object.keys(QUESTION_TOPICS)
    .sort((a, b) => rank(a) - rank(b))
    .forEach((mode) => {
      const test = testOf(mode);
      const [, section] = mode.match(/^topic(uz|jahon)/) || [];
      test.questions.forEach((q, i) => {
        const key = test.open?.[q.id];
        if (q.type !== "open_pair" || !key) return;
        const text = normalizeText(`${q.text}|${q.labelA}|${q.labelB}`);
        if (seen.has(text)) return;
        seen.add(text);
        if (WRITTEN_DUPLICATES.has(`${mode}-${q.id}`)) return;
        const code = QUESTION_TOPICS[mode][i] || "-";
        const group = section || Object.keys(WRITTEN_GROUPS).find((g) => WRITTEN_GROUPS[g].codes.includes(code));
        pools[group].push({ q, key, code, note: EXPLANATIONS[mode]?.[q.id] });
      });
    });

  // Bitta javobli yozma savollar (type: "open"), kaliti a/b siz to'g'ridan-to'g'ri yoziladi
  pools.pdf = WRITTEN_PDF_QUESTIONS.map(([code, text, show, keys]) => ({
    q: { section: "open", topic: "Yozma topshiriq", type: "open", text }, key: { show, keys }, code,
  }));

  Object.entries(pools).forEach(([group, pool]) => {
    const size = group === "pdf" ? WRITTEN_PDF_SIZE : WRITTEN_SIZE;
    for (let start = 0, n = 1; start < pool.length; start += size, n++) {
      const items = pool.slice(start, start + size);
      const mode = `yozma${group}${n}`;
      const byId = (pick) => Object.fromEntries(items.map((item, i) => [i + 1, pick(item)]));
      WRITTEN_GROUPS[group].variants[n] = {
        questions: items.map(({ q }, i) => ({ ...q, id: i + 1 })),
        closed: {},
        matching: {},
        open: byId((item) => item.key),
      };
      EXPLANATIONS[mode] = byId((item) => item.note);
      QUESTION_TOPICS[mode] = items.map((item) => item.code).join("");
      MODE_CONFIG[mode] = {
        label: `Yozma test: ${WRITTEN_GROUPS[group].title} (${n}-variant)`,
        durationSec: WRITTEN_MINUTES * 60, hasTimer: true, rawScale: false,
      };
    }
  });
})();

// Matematika mavzulari A–L kodlari bilan umumiy ro'yxatga qo'shiladi: "Mavzular bo'yicha bilim" va mashq uchun.
// Yozma testlar yig'ilgandan keyin turishi shart, aks holda matematika savollari tarix yozma testlariga tushadi.
Object.assign(TOPIC_NAMES, MATH_TOPICS);
const MATH_CODES = Object.fromEntries(Object.entries(MATH_TOPICS).map(([code, name]) => [name, code]));
Object.entries(MATH_VARIANTS).forEach(([key, { questions }]) => {
  QUESTION_TOPICS[`math${key}`] = questions.map((q) => MATH_CODES[q.topic]).join("");
});

// Ehtimoliy testlar ham shu yerda qo'shiladi: yozma testlar tarkibi va eski natijalar o'zgarmasligi uchun
Object.entries(DEK_DATA).forEach(([n, rows]) => {
  QUESTION_TOPICS[`dek${n}`] = rows.map(([code]) => code).join("");
});

let currentMode = "dashboard";
let selectedTopic = "ALL";
let activeQuestions = BASE_QUESTIONS;

let currentIndex = 0;
let answers = {};
let revealed = {}; // mashqda javobi ko'rsatilgan savollar
let flagged = {};
let remainingSeconds = MODE_CONFIG.cert.durationSec;
let timerInterval = null;
let pendingTelegramData = null;
let telegramSendTimer = null;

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
const imageZoom = document.getElementById("image-zoom");
const imageZoomImg = document.getElementById("image-zoom-img");
const imageZoomClose = document.getElementById("image-zoom-close");
const examNotice = document.getElementById("exam-notice");
const mistakesDesc = document.getElementById("mistakes-desc");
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
const mathView = document.getElementById("math-view");
const mathListView = document.getElementById("math-list-view");
const mathGuidesView = document.getElementById("math-guides-view");
const mathMistakesDesc = document.getElementById("math-mistakes-desc");
const subjectSubtitle = document.getElementById("subject-subtitle");
const guidesView = document.getElementById("guides-view");
const guidesList = document.getElementById("guides-list");
const handbookReader = document.getElementById("handbook-reader");
const handbookTitle = document.getElementById("handbook-title");
const handbookFrame = document.getElementById("handbook-frame");
const handbookMark = document.getElementById("handbook-mark");
const handbookClose = document.getElementById("handbook-close");
const termsView = document.getElementById("terms-view");
const termsSearch = document.getElementById("terms-search");
const termsGrade = document.getElementById("terms-grade");
const termsCount = document.getElementById("terms-count");
const termsBody = document.getElementById("terms-body");
const resultsView = document.getElementById("results-view");
const resultsList = document.getElementById("results-list");
const raschVariantsView = document.getElementById("rasch-variants-view");
const certVariantsView = document.getElementById("cert-variants-view");
const dekView = document.getElementById("dek-view");
const attVariantsView = document.getElementById("att-variants-view");
const topicMenuView = document.getElementById("topic-menu-view");
const topicPartsView = document.getElementById("topic-parts-view");
const topicVariantsView = document.getElementById("topic-variants-view");
const writtenMenuView = document.getElementById("written-menu-view");
const writtenVariantsView = document.getElementById("written-variants-view");
const mapView = document.getElementById("map-view");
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
    .replace(/[“”"«».,;()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ROMAN_NUMERALS = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv", "xv", "xvi"];

// Yozma javobni solishtirish uchun: defis, "va", so'z tartibi va rim/arab raqami farqi hisobga olinmaydi
function answerKey(value) {
  return normalizeText(value)
    .split(/[\s-]+/)
    .filter((word) => word && word !== "va")
    .map((word) => {
      const n = ROMAN_NUMERALS.indexOf(word);
      return n === -1 ? word : String(n + 1);
    })
    .sort()
    .join(" ");
}

// Yozma javob kaliti uch xil bo'ladi: tayyor javoblar ro'yxati, {show, keys} yoki {num} (matematika).
// keys: "a+b" - ikkala o'zak ham bo'lishi shart; "2~a,b,c" - sanalganlardan kamida 2 tasi.
// O'zak so'z boshiga solishtiriladi (qo'shimchalar halal bermasin), son esa to'liq mos kelishi kerak.
// Matematikadagi yozma javobni songa aylantiradi: "7,2", "−3", "7/2", "x = 5", "60°". Son bo'lmasa NaN
function answerNumber(value) {
  const text = String(value || "")
    .toLowerCase()
    .replace(/[–—−]/g, "-")
    .replace(/,/g, ".")
    .replace(/\s+/g, "")
    .replace(/^[a-z]+=/, "");
  const [, top, bottom = "1"] = text.match(/^([-+]?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?[°%]?$/) || [];
  return Number(top) / Number(bottom);
}

function openAnswerMatches(key, value) {
  if (key && "num" in key) return Math.abs(answerNumber(value) - key.num) < 1e-9;
  if (!key || !answerKey(value)) return false;
  if (Array.isArray(key)) return key.some((k) => answerKey(k) === answerKey(value));

  const words = answerKey(value).split(" ").map((w) => w.replace(/^(\d+)[a-z:]+$/, "$1"));
  const has = (stem) => words.some((w) => (/^\d+$/.test(stem) ? w === stem : w.startsWith(stem)));
  // Bir nechta javobni birdaniga yozib "topib olish"ning oldi olinadi
  const parts = String(value)
    .replace(/\([^)]*\)/g, " ")
    .split(/[,;/]|\s(?:yoki|va|hamda)\s/i)
    .filter((p) => p.trim()).length;

  return key.keys.some((k) => {
    const anyOf = k.match(/^(\d)~(.+)$/);
    if (anyOf) return anyOf[2].split(",").filter(has).length >= Number(anyOf[1]);
    const stems = k.split("+");
    return parts <= stems.length && stems.every(has);
  });
}

function openAnswerText(key) {
  if (key && "num" in key) return key.show || String(key.num).replace("-", "−").replace(".", ",");
  return (Array.isArray(key) ? key[0] : key?.show) || "-";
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
  askConfirm("Chiqsangiz test yakunlanadi, to‘g‘ri javoblar ko‘rsatilmaydi. Chiqasizmi?", () => {
    finishTest("left_platform");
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
// === TESTDAN CHIQISH VA UZILGAN TESTNI DAVOM ETTIRISH ===
// Chiqib ketilsa yoki ilova yopilib qolsa, javoblar qurilmada saqlanadi va qaytganda davom etadi.
// Vaqt to'xtamaydi; MAX_LEAVES martadan ko'p chiqilsa test yakunlanadi (0 = birinchi chiqishdayoq).
const MAX_LEAVES = 3;
let examActive = false;
let examSubmitted = false;
let examDeadline = 0;
let leaveCount = 0;
let away = false; // hozir testdan tashqarida

const draftKey = () => `leo_draft_${storageLogin()}`;

function saveDraft() {
  if (!examActive || examSubmitted) return;
  try {
    localStorage.setItem(draftKey(), JSON.stringify({
      mode: currentMode, answers, flagged, index: currentIndex, deadline: examDeadline, leaves: leaveCount, away,
    }));
  } catch (err) {
    console.error("Javoblarni saqlab bo'lmadi:", err);
  }
}

function clearDraft() {
  try {
    localStorage.removeItem(draftKey());
  } catch (err) {
    console.error("Saqlangan testni o'chirib bo'lmadi:", err);
  }
}

function showLeaveNotice() {
  const left = MAX_LEAVES - leaveCount;
  examNotice.textContent = `Test davom etmoqda, javoblaringiz saqlangan. Siz chiqqaningizda ham vaqt o‘tib turdi. ${
    left ? `Yana ${left} marta chiqib qaytishingiz mumkin.` : "Yana chiqsangiz, test yakunlanadi."
  }`;
  examNotice.classList.remove("hidden");
}

// Kirgandan keyin: oxirigacha ishlanmagan test bo'lsa, o'sha joyidan davom etadi
function resumeDraft() {
  let draft = null;
  try {
    draft = JSON.parse(localStorage.getItem(draftKey()));
  } catch {
    clearDraft();
  }
  if (!draft || !MODE_CONFIG[draft.mode]?.hasTimer || !Number.isFinite(draft.deadline)) return;

  flushTelegramResult();
  openSection(draft.mode);
  answers = draft.answers || {};
  flagged = draft.flagged || {};
  currentIndex = Math.min(Math.max(0, draft.index | 0), activeQuestions.length - 1);
  leaveCount = (draft.leaves | 0) + (draft.away ? 0 : 1);
  const seconds = Math.ceil((draft.deadline - Date.now()) / 1000);
  remainingSeconds = Math.min(Math.max(0, seconds), MODE_CONFIG[draft.mode].durationSec);
  render();
  if (seconds <= 0 || leaveCount > MAX_LEAVES) {
    finishTest("left_platform");
    return;
  }
  startTimer();
  saveDraft();
  showLeaveNotice();
}

function activateExamLock() {
  examActive = true;
  examSubmitted = false;
  leaveCount = 0;
  away = false;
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
    away = true;
    leaveCount++;
    if (leaveCount > MAX_LEAVES) finishTest("left_platform");
    else saveDraft();
  } else if (away) {
    if (Date.now() >= examDeadline) {
      finishTest("left_platform");
      return;
    }
    away = false;
    saveDraft();
    showLeaveNotice();
  }
});

window.addEventListener("pagehide", saveDraft);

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
  examDeadline = Date.now() + remainingSeconds * 1000;
  timerInterval = setInterval(() => {
    remainingSeconds = Math.max(0, Math.ceil((examDeadline - Date.now()) / 1000));
    timerEl.textContent = formatTimer(remainingSeconds);
    if (remainingSeconds === 0) {
      stopTimer();
      finishTest(away ? "left_platform" : "timeout");
    }
  }, 500);
}

function getResultsStorageKey() {
  return `tarix_rasch_results_${storageLogin()}`;
}

function loadMyResults() {
  try {
    const list = JSON.parse(localStorage.getItem(getResultsStorageKey()) || "[]");
    return Array.isArray(list) ? list : [];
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

// === XATOLAR USTIDA ISHLASH ===
const PRACTICE_SIZE = 20; // bir martada beriladigan savollar soni
const learnedKey = () => `leo_learned_${storageLogin()}`;

function loadLearned() {
  try {
    return JSON.parse(localStorage.getItem(learnedKey())) || {};
  } catch {
    return {};
  }
}

function saveLearned(questions) {
  const learned = loadLearned();
  const now = new Date().toISOString();
  questions.forEach(({ source }) => {
    learned[`${source.mode}|${source.id}`] = now;
  });
  try {
    localStorage.setItem(learnedKey(), JSON.stringify(learned));
  } catch (err) {
    console.error("Mashq natijasini saqlab bo'lmadi:", err);
  }
}

function practiceQuestion(mode, q) {
  return { ...q, topic: `${MODE_CONFIG[mode].label}, ${q.id}-savol`, source: { mode, id: q.id } };
}

function shuffled(list) {
  const res = [...list];
  for (let i = res.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [res[i], res[j]] = [res[j], res[i]];
  }
  return res;
}

// Turli testlardagi savol raqamlari takrorlanmasligi uchun qaytadan raqamlanadi
const renumbered = (list) => list.map((q, i) => ({ ...q, id: i + 1 }));

// Har testning oxirgi yakunlangan urinishidagi xatolar. Keyin mashqda to'g'ri topilgani chiqib ketadi.
// Testdan chiqib ketilgan urinishda xatolar ro'yxati saqlanmaydi, shuning uchun u hisobga olinmaydi.
function mistakePool() {
  const wrong = new Map();
  loadMyResults().reverse().forEach((r) => {
    if (!Array.isArray(r.mistakes) || !MODE_CONFIG[r.mode]) return;
    // "topic" mashqida har safar boshqa mavzu ishlanishi mumkin, eski xatolari qoladi
    if (r.mode !== "topic") wrong.forEach((w, key) => w.mode === r.mode && wrong.delete(key));
    r.mistakes.forEach((m) => {
      const id = String(m.id).replace(/-[ab]$/, "");
      wrong.set(`${r.mode}|${id}`, { mode: r.mode, id, at: r.submittedAt });
    });
  });
  const learned = loadLearned();
  return [...wrong].flatMap(([key, { mode, id, at }]) => {
    const q = learned[key] > at ? null : testOf(mode).questions.find((item) => String(item.id) === id);
    return q ? [practiceQuestion(mode, q)] : [];
  });
}

// === KUCHSIZ MAVZULAR TAHLILI (question_topics.js) ===
const TOPIC_MIN = 5; // mavzu bo'yicha shundan kam savol ishlangan bo'lsa, foiz ko'rsatilmaydi
let practiceTopic = "";

// Har testning oxirgi yakunlangan urinishi: { mode: natija }
function lastFinished() {
  const last = {};
  loadMyResults().forEach((r) => { // ro'yxat yangidan eskiga saqlanadi
    if (!isLeft(r) && Array.isArray(r.binaryVector) && !last[r.mode]) last[r.mode] = r;
  });
  return last;
}

// Bitta natijani mavzular hisobiga qo'shadi. isLearned(savol) - keyin mashqda to'g'ri topilganmi
function addTopicResult(stats, mode, vector, isLearned = () => false) {
  const codes = QUESTION_TOPICS[mode];
  const { questions } = testOf(mode);
  const size = questions.reduce((n, q) => n + (q.type === "open_pair" ? 2 : 1), 0);
  if (codes?.length !== questions.length || vector.length !== size) return;
  let pos = 0;
  questions.forEach((q, i) => {
    const parts = vector.slice(pos, (pos += q.type === "open_pair" ? 2 : 1));
    if (!TOPIC_NAMES[codes[i]]) return;
    const s = (stats[codes[i]] ||= { right: 0, total: 0 });
    s.total += 1;
    s.right += isLearned(q) ? 1 : parts.reduce((x, y) => x + y, 0) / parts.length;
  });
}

const topicList = (stats) =>
  Object.entries(stats)
    .map(([code, s]) => ({ code, ...s, pct: Math.round((s.right / s.total) * 100) }))
    .sort((x, y) => x.pct - y.pct || y.total - x.total);

const oneDecimal = (n) => Math.round(n * 10) / 10;
const topicBar = (pct) => `<div class="topic-stat-track"><div class="${pct >= 70 ? "good" : pct >= 50 ? "mid" : "weak"}" style="width:${pct}%"></div></div>`;

function topicStats() {
  const stats = {};
  const learned = loadLearned();
  Object.entries(lastFinished()).forEach(([mode, r]) => {
    addTopicResult(stats, mode, r.binaryVector, (q) => learned[`${mode}|${q.id}`] > r.submittedAt);
  });
  return topicList(stats);
}

// O'qituvchi paneli: guruhning mavzular bo'yicha bilimi. Chiqib ketilgan urinishlar hisobga olinmaydi
function teacherTopics(records) {
  const group = {};
  const students = new Map();
  const done = records.filter((r) => !isLeft(r));
  done.forEach((r) => {
    if (!students.has(r.user)) students.set(r.user, { name: r.userName || r.user, stats: {} });
    addTopicResult(group, r.mode, r.binaryVector);
    addTopicResult(students.get(r.user).stats, r.mode, r.binaryVector);
  });
  const topics = topicList(group);
  if (!topics.length) return "";
  const people = [...students.values()]
    .map(({ name, stats }) => ({ name, topics: topicList(stats) }))
    .sort((x, y) => x.name.localeCompare(y.name));

  const topicRows = topics
    .map(({ code, right, total, pct }) => {
      const who = people
        .flatMap((p) => p.topics.filter((t) => t.code === code).map((t) => ({ name: p.name, ...t })))
        .sort((x, y) => x.pct - y.pct || y.total - x.total)
        .map((t) => `<tr><td>${escapeHtml(t.name)}</td><td>${oneDecimal(t.right)}/${t.total}</td><td>${t.pct}%</td></tr>`)
        .join("");
      return `
        <li class="topic-stat">
          <div class="topic-stat-head"><span>${TOPIC_NAMES[code]}</span><strong>${pct}%</strong></div>
          <div class="topic-stat-row">${topicBar(pct)}</div>
          <details><summary>${total} ta javobdan ${oneDecimal(right)} tasi to‘g‘ri. O‘quvchilar</summary>
            <div class="teacher-scroll"><table class="teacher-table"><tr><th>O‘quvchi</th><th>To‘g‘ri</th><th>Foiz</th></tr>${who}</table></div>
          </details>
        </li>`;
    })
    .join("");
  const studentRows = people
    .map((p) => {
      const weak = p.topics.filter((t) => t.total >= 3 && t.pct < 70).slice(0, 3);
      const text = weak.map((t) => `${TOPIC_NAMES[t.code]} – ${oneDecimal(t.right)}/${t.total}`).join("<br>");
      return `<tr><td>${escapeHtml(p.name)}</td><td>${text || "Kuchsiz mavzu ko‘rinmadi"}</td></tr>`;
    })
    .join("");
  return `
    <details class="result-item topic-stats">
      <summary><strong>Mavzular tahlili</strong> (${people.length} ta o‘quvchi, ${done.length} ta natija)</summary>
      <p class="subtitle">Eng kuchsiz mavzu tepada. Testdan chiqib ketilgan natijalar kirmaydi. Savollar mavzularga avtomatik ajratilgan, foizlar taxminiy.</p>
      <ul>${topicRows}</ul>
      <h3>Har o‘quvchining kuchsiz mavzulari</h3>
      <p class="subtitle">Kamida 3 ta savol ishlangan va 70% dan past mavzulardan eng kuchsiz 3 tasi.</p>
      <div class="teacher-scroll"><table class="teacher-table wrap"><tr><th>O‘quvchi</th><th>Kuchsiz mavzular</th></tr>${studentRows}</table></div>
    </details>`;
}

function topicOfQuestion({ source }) {
  return QUESTION_TOPICS[source.mode]?.[testOf(source.mode).questions.findIndex((q) => q.id === source.id)];
}

// Mashq: shu mavzudagi xatolar (ko'pi bilan yarmi), qolgani mavzulashtirilgan va yakunlangan testlardan.
// Hali ishlanmagan sertifikat, Rasch va attestatsiya savollari oldindan ko'rsatilmaydi.
function topicBatch(code) {
  const wrong = shuffled(mistakePool().filter((q) => topicOfQuestion(q) === code));
  const used = new Set(wrong.map((q) => `${q.source.mode}|${q.source.id}`));
  const learned = loadLearned();
  const finished = lastFinished();
  const other = Object.keys(QUESTION_TOPICS)
    // yozma testlar savollari o'z manbasidan olinadi, aks holda bitta savol ikki marta tushishi mumkin
    .filter((mode) => !mode.startsWith("yozma") && (finished[mode] || /^(topic(uz|jahon)|matht)/.test(mode)))
    .flatMap((mode) => testOf(mode).questions
      .filter((q, i) => QUESTION_TOPICS[mode][i] === code && !used.has(`${mode}|${q.id}`) && !learned[`${mode}|${q.id}`])
      .map((q) => practiceQuestion(mode, q)));
  const fresh = shuffled(other).slice(0, PRACTICE_SIZE - Math.min(wrong.length, PRACTICE_SIZE / 2));
  return renumbered(shuffled([...wrong.slice(0, PRACTICE_SIZE - fresh.length), ...fresh]));
}

function renderTopicStats() {
  const all = topicStats();
  const list = all.filter((s) => s.total >= TOPIC_MIN);
  if (!list.length) return "";
  const rows = list
    .map(({ code, right, total, pct }) => `
      <li class="topic-stat">
        <div class="topic-stat-head"><span>${TOPIC_NAMES[code]}</span><strong>${pct}%</strong></div>
        <div class="topic-stat-row">
          ${topicBar(pct)}
          <button type="button" class="btn btn-secondary btn-sm" data-practice="${code}" aria-label="${TOPIC_NAMES[code]}: mashq qilish">Mashq</button>
        </div>
        <span class="topic-stat-note">${total} ta savoldan ${oneDecimal(right)} tasi to‘g‘ri</span>
      </li>`)
    .join("");
  return `
    <section class="result-item topic-stats">
      <h3>Mavzular bo‘yicha bilim</h3>
      <p class="subtitle">Eng kuchsiz mavzu tepada. Har testning oxirgi yakunlangan natijasi olinadi, savollar mavzularga avtomatik ajratilgan.</p>
      <ul>${rows}</ul>
      ${all.length > list.length ? `<p class="topic-stat-note">Yana ${all.length - list.length} ta mavzuda savol hali kam, ko‘proq test ishlang.</p>` : ""}
    </section>`;
}

resultsList?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-practice]");
  if (!btn) return;
  practiceTopic = btn.dataset.practice;
  openSection("practice");
});

// Xatolar va mavzu mashqi: natija saqlanmaydi va o'qituvchiga yuborilmaydi
function finishPractice() {
  const { mistakes } = evaluateTest();
  const wrongIds = new Set(mistakes.map((m) => parseInt(m.id, 10)));
  const right = activeQuestions.filter((q) => !wrongIds.has(q.id));
  saveLearned(right);
  const left = mistakePool().length;
  const isTopic = currentMode === "practice";
  const note = isTopic
    ? `Mavzu: <strong>${TOPIC_NAMES[practiceTopic]}</strong>`
    : left ? `Ro‘yxatda yana <strong>${left} ta</strong> savol qoldi.` : `Ro‘yxatda xato savol qolmadi.`;
  resultSummary.innerHTML =
    `To‘g‘ri topildi: <strong>${right.length}/${activeQuestions.length}</strong><br>${note}` +
    (mistakes.length ? renderMistakesBlock(mistakes, { questions: activeQuestions }) : "");
  restartBtn.textContent = "Davom etish";
  restartBtn.classList.toggle("hidden", !isTopic && !left);
  resultModal?.classList.remove("hidden");
}

function populateTopics() {
  if (!topicSelect) return;
  const topics = [...new Set(BASE_QUESTIONS.map((q) => q.topic))];
  topicSelect.innerHTML =
    `<option value="ALL">Barcha mavzular</option>` +
    topics.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join("");
  topicSelect.value = selectedTopic;
}

// Variantlar tugmasida eng yaxshi natija ko'rsatiladi
const RASCH_VARIANT_MODES = { 1: "rasch", 2: "rasch2", 3: "rasch3", 4: "rasch4", 5: "rasch5", 6: "rasch6", 7: "rasch7", 8: "rasch8", 9: "rasch9", 10: "rasch10", 11: "rasch11", 12: "rasch12", 13: "rasch13", 14: "rasch14", 15: "rasch15", 16: "rasch16", 17: "rasch17", 18: "rasch18", 19: "rasch19", 20: "rasch20", 21: "rasch21", 22: "rasch22", 23: "rasch23", 24: "rasch24", 25: "rasch25", 26: "rasch26", 27: "rasch27", 28: "rasch28", 29: "rasch29", 30: "rasch30", 31: "rasch31", 32: "rasch32", 33: "rasch33", 34: "rasch34", 35: "rasch35", 36: "rasch36", 37: "rasch37" };

function renderVariantStatus(view, modeOf) {
  const best = {};
  const left = new Set();
  loadMyResults().forEach((r) => {
    if (isLeft(r)) {
      left.add(r.mode);
      return;
    }
    if (r.maxTotal > 0) best[r.mode] = Math.max(best[r.mode] ?? 0, Math.round((r.rawTotal / r.maxTotal) * 100));
  });
  view?.querySelectorAll(".variant-btn").forEach((btn) => {
    const mode = modeOf(btn.dataset.variant);
    const pct = best[mode];
    btn.disabled = !mode;
    btn.classList.toggle("done", pct !== undefined);
    btn.querySelector(".variant-status").textContent =
      !mode ? "Tez kunda" : pct === undefined ? (left.has(mode) ? "Chiqib ketilgan, qayta ishlang" : "Ishlanmagan") : `✓ Eng yaxshi: ${pct}%`;
  });
}

// Rasmni kattalashtirish: tor ekranda ham yozuvlar o'qiladigan o'lchamda ochiladi, barmoq bilan suriladi
function openImageZoom(src, alt) {
  imageZoomImg.src = src;
  imageZoomImg.alt = alt;
  imageZoom.classList.remove("hidden");
  imageZoom.querySelector(".image-zoom-scroll").scrollTo(0, 0);
  imageZoomClose.focus();
}

function closeImageZoom() {
  imageZoom.classList.add("hidden");
}

imageZoomClose.addEventListener("click", closeImageZoom);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeImageZoom();
    closeHandbook();
  }
});

function renderGuides() {
  if (!guidesList) return;
  document.getElementById("terms-total").textContent = TERMS_DATA.length;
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
  const cards = (textbook) => HANDBOOKS.map((h, i) => Boolean(h.textbook) !== textbook ? "" : `
      <article class="guide-item">
        <div>
          <strong>${h.title}</strong>
          <p>${h.tag} · ${h.pages} bet</p>
        </div>
        ${h.driveId
          ? `<button type="button" class="btn btn-primary" data-handbook="${i}">O‘qish</button>`
          : `<span class="tag">Tez orada</span>`}
      </article>
    `).join("");
  document.getElementById("textbooks-list").innerHTML = cards(true);
  document.getElementById("handbooks-list").innerHTML = cards(false);
}

// Qo'llanmalar qismlari: "Darsliklar" va "Qo'shimcha"
guidesView?.querySelector(".guides-tabs").addEventListener("click", (e) => {
  const tab = e.target.closest("[data-part]");
  if (!tab) return;
  guidesView.querySelectorAll("[data-part]").forEach((btn) => {
    const active = btn === tab;
    btn.setAttribute("aria-pressed", active);
    btn.classList.toggle("btn-primary", active);
    btn.classList.toggle("btn-secondary", !active);
    document.getElementById(btn.dataset.part).classList.toggle("hidden", !active);
  });
});

// === ATAMALAR LUG'ATI (terms_data.js) ===
const TERMS_INDEX = TERMS_DATA.map(([term, meaning, grades]) => ({
  term, meaning, grades, name: normalizeText(term), text: normalizeText(meaning),
}));

// Avval nomi shu so'zdan boshlanadigan, keyin nomida, oxirida ma'nosida uchraydigan atamalar chiqadi
function renderTerms() {
  const query = normalizeText(termsSearch.value);
  const grade = Number(termsGrade.value);
  const rank = (t) => (t.name.startsWith(query) ? 0 : t.name.includes(query) ? 1 : t.text.includes(query) ? 2 : 3);
  const list = TERMS_INDEX
    .filter((t) => !grade || t.grades.includes(grade))
    .map((t) => ({ t, r: rank(t) }))
    .filter(({ r }) => r < 3)
    .sort((a, b) => a.r - b.r);
  termsCount.textContent = list.length ? `Atamalar soni: ${list.length}` : "Bunday atama topilmadi.";
  termsBody.innerHTML = list
    .map(({ t }) => `<tr><th scope="row">${escapeHtml(t.term)}</th><td>${escapeHtml(t.meaning)}</td></tr>`)
    .join("");
}

termsSearch?.addEventListener("input", renderTerms);
termsGrade?.addEventListener("change", renderTerms);
[guidesView, termsView].forEach((view) => view?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open]");
  if (btn) openSection(btn.dataset.open);
}));

function openHandbook(index) {
  const h = HANDBOOKS[index];
  if (!h || !/^[\w-]{10,}$/.test(h.driveId) || !currentUser) return;
  handbookTitle.textContent = `${h.tag}: ${h.title}`;
  // Ekran suratga olinsa, kimniki ekani ko'rinib turadi
  handbookMark.innerHTML = `<span>${escapeHtml(currentUser.name)} · ${escapeHtml(currentUser.login)}</span>`.repeat(12);
  handbookFrame.src = `https://drive.google.com/file/d/${h.driveId}/preview`;
  handbookReader.classList.remove("hidden");
  document.body.classList.add("reading");
  handbookClose.focus();
}

function closeHandbook() {
  if (!handbookReader || handbookReader.classList.contains("hidden")) return;
  handbookReader.classList.add("hidden");
  document.body.classList.remove("reading");
  handbookFrame.src = "about:blank";
}

guidesView?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-handbook]");
  if (btn) openHandbook(Number(btn.dataset.handbook));
});
handbookClose?.addEventListener("click", closeHandbook);

// Testdan chiqib ketilgan urinish: natija saqlanadi, lekin to'g'ri javoblar ko'rsatilmaydi
// va o'quvchi testni qayta oxirigacha ishlasa, hisobga o'sha keyingi natija olinadi
const isLeft = (r) => r?.reason === "left_platform";

// Hisobga olinadigan urinish (list - eskidan yangiga): birinchi oxirigacha ishlangani,
// bunday urinish bo'lmasa birinchi chiqib ketilgani
function countedAttempt(list) {
  return list.find((r) => !isLeft(r)) || list[0];
}

// === O'QITUVCHI PANELI: RASCH HISOBLASH ===
const RASCH_GRADES = [[70, "A+"], [65, "A"], [60, "B+"], [55, "B"], [50, "C+"], [46, "C"]];
const RASCH_TITLES = { rasch: "1-variant", rasch2: "2-variant", rasch3: "3-variant", rasch4: "4-variant", rasch5: "5-variant", rasch6: "6-variant", rasch7: "7-variant", rasch8: "8-variant", rasch9: "9-variant", rasch10: "10-variant", rasch11: "11-variant", rasch12: "12-variant", rasch13: "13-variant", rasch14: "14-variant", rasch15: "15-variant", rasch16: "16-variant", rasch17: "17-variant", rasch18: "18-variant", rasch19: "19-variant", rasch20: "20-variant", rasch21: "21-variant", rasch22: "22-variant", rasch23: "23-variant", rasch24: "24-variant", rasch25: "25-variant", rasch26: "26-variant", rasch27: "27-variant", rasch28: "28-variant", rasch29: "29-variant", rasch30: "30-variant", rasch31: "31-variant", rasch32: "32-variant", rasch33: "33-variant", rasch34: "34-variant", rasch35: "35-variant", rasch36: "36-variant", rasch37: "37-variant" };
Object.keys(CERT_VARIANTS).forEach((n) => {
  RASCH_TITLES[`cert${n}`] = `Milliy sertifikat ${n}-variant`;
});
Object.entries(TOPIC_CATEGORIES).forEach(([key, cat]) => {
  Object.keys(cat.variants).forEach((n) => {
    RASCH_TITLES[`topic${key}${n}`] = `${cat.title} ${n}-variant`;
  });
});

Object.keys(TERMS_TESTS).forEach((n) => {
  RASCH_TITLES[`atama${n}`] = "Atamalar testi";
});
Object.keys(DEK_VARIANTS).forEach((n) => {
  RASCH_TITLES[`dek${n}`] = `Dekabr ehtimoliy ${n}-variant`;
});
// Matematikadan faqat 55 bandli sertifikat variantlari o'qituvchiga yuboriladi
Object.keys(MATH_DATA.cert).forEach((n) => {
  RASCH_TITLES[`math${n}`] = `Matematika ${n}-variant`;
});

// Savol ballari. Yopiq savollar bir xil ballda, qolganlari guruhdagi qiyinligiga qarab:
// eng oson -> easy, o'rtacha qiyinlikdagi -> middle, eng kam topilgan -> hard, oraliqdagilari mutanosib.
const ITEM_POINTS = { closed: 1.1, easy: 1.2, middle: 2.2, hard: 3.2 };
const CLOSED_COUNT = 32; // 1-32 yopiq; 33-35 (moslashtirish) ham 1.1 ball bo'lsin desangiz, 35 qiling

// 55 ta band nomi: 1..35, 36a, 36b ... 45a, 45b
const ITEM_NAMES = Array.from({ length: 55 }, (_, i) =>
  i < 35 ? String(i + 1) : `${36 + Math.floor((i - 35) / 2)}${(i - 35) % 2 ? "b" : "a"}`
);

function localDay(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// difficulty - Rasch qiyinliklari (logit), found - har bandni topganlar soni
function itemPoints(difficulty, found) {
  // Hech kim topmagan savol shkalani buzmasligi uchun chegaralarni belgilashda qatnashmaydi
  const scale = difficulty.filter((_, i) => i >= CLOSED_COUNT && found[i] > 0);
  const min = Math.min(...scale);
  const max = Math.max(...scale);
  const mean = scale.reduce((a, b) => a + b, 0) / scale.length;
  const { closed, easy, middle, hard } = ITEM_POINTS;
  return difficulty.map((b, i) => {
    if (i < CLOSED_COUNT) return closed;
    if (!found[i]) return hard;
    if (max - min < 1e-6) return middle;
    const p = b <= mean
      ? easy + ((middle - easy) * (b - min)) / (mean - min)
      : middle + ((hard - middle) * (b - mean)) / (max - mean);
    return Math.round(p * 10) / 10;
  });
}

// Yuborilgan matn ichidan barcha JSON ro'yxat/obyektlarni ajratadi (orasida boshqa yozuv bo'lsa ham)
function parseRecords(text, day = "") {
  const found = [];
  let depth = 0, start = 0, inString = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inString) {
      if (c === "\\") i++;
      else if (c === '"') inString = false;
    } else if (c === '"' && depth) {
      inString = true;
    } else if (c === "[" || c === "{") {
      if (!depth++) start = i;
    } else if ((c === "]" || c === "}") && depth) {
      if (!--depth) {
        try {
          found.push(...[JSON.parse(text.slice(start, i + 1))].flat());
        } catch {
          // buzilgan bo'lak o'tkazib yuboriladi
        }
      }
    }
  }
  // sana tanlangan bo'lsa, faqat o'sha kungi natijalar;
  // har o'quvchining har variantdagi bitta urinishi olinadi (countedAttempt)
  const attempts = new Map();
  found
    .flatMap((r) => (Array.isArray(r?.results) ? r.results : [r])) // "JSON yuklab olish" fayli
    .filter((r) => r && RASCH_TITLES[r.mode] && r.binaryVector?.length === 55)
    .map((r) => ({ ...r, binaryVector: [...r.binaryVector].map((v) => (Number(v) === 1 ? 1 : 0)) }))
    .filter((r) => !day || localDay(r.submittedAt) === day)
    .sort((a, b) => String(a.submittedAt).localeCompare(String(b.submittedAt)))
    .forEach((r) => {
      const key = `${r.mode}|${r.user}`;
      attempts.set(key, [...(attempts.get(key) || []), r]);
    });
  return [...attempts.values()].map((list) => {
    const counted = countedAttempt(list);
    // Hisobga olinganidan keyingi yakunlangan urinishlar: ballga kirmaydi, jadvalda izoh bo'lib ko'rinadi
    const later = list.slice(list.indexOf(counted) + 1).filter((r) => !isLeft(r));
    return { ...counted, leftCount: list.filter(isLeft).length, later };
  });
}

// Berilgan ball uchun parametrni topadi (chekka ballar 0.3 ga tuzatiladi)
function solveParam(score, others) {
  const target = Math.min(Math.max(score, 0.3), others.length - 0.3);
  let lo = -15, hi = 15;
  for (let k = 0; k < 60; k++) {
    const mid = (lo + hi) / 2;
    const expected = others.reduce((sum, o) => sum + 1 / (1 + Math.exp(o - mid)), 0);
    if (expected < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function raschEstimate(matrix) {
  let items = [];
  let persons = matrix.map(() => 0);
  const totals = matrix[0].map((_, j) => matrix.reduce((sum, row) => sum + row[j], 0));
  for (let k = 0; k < 100; k++) {
    const opposite = persons.map((p) => -p);
    items = totals.map((t) => -solveParam(t, opposite));
    const mean = items.reduce((a, b) => a + b, 0) / items.length;
    items = items.map((v) => v - mean);
    persons = matrix.map((row) => solveParam(row.reduce((a, b) => a + b, 0), items));
  }
  return { persons, items, totals };
}

function raschTable(records) {
  return Object.entries(RASCH_TITLES).map(([mode, title]) => {
    const group = records.filter((r) => r.mode === mode);
    if (!group.length) return "";
    if (group.length < 2) return `<p>${title}: hisoblash uchun kamida 2 ta natija kerak.</p>`;
    const { persons: theta, items, totals } = raschEstimate(group.map((r) => r.binaryVector));
    const points = itemPoints(items, totals);
    const maxBall = points.reduce((a, b) => a + b, 0);
    const mean = theta.reduce((a, b) => a + b, 0) / theta.length;
    const sd = Math.sqrt(theta.reduce((a, t) => a + (t - mean) ** 2, 0) / theta.length);
    const rows = group
      .map((r, i) => {
        const rasch = Math.round((50 + 10 * (sd > 1e-6 ? (theta[i] - mean) / sd : 0)) * 10) / 10;
        return {
          name: r.userName || r.user,
          note: isLeft(r) ? "testdan chiqib ketgan" : r.leftCount ? `${r.leftCount} marta chiqib ketib, qayta ishlagan` : "",
          later: r.later.map((x) => `${x.binaryVector.reduce((a, b) => a + b, 0)}/55 (${localDay(x.submittedAt)})`).join(", "),
          raw: r.binaryVector.reduce((a, b) => a + b, 0),
          ball: r.binaryVector.reduce((sum, v, k) => sum + v * points[k], 0),
          rasch,
          grade: RASCH_GRADES.find(([limit]) => rasch >= limit)?.[1] || "-",
        };
      })
      .sort((a, b) => b.ball - a.ball)
      .map((x, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(x.name)}${x.note ? `<br><small class="teacher-warning">${x.note}</small>` : ""}${x.later ? `<br><small class="teacher-later">keyin yana ishlagan: ${x.later}</small>` : ""}</td><td>${x.raw}</td><td><strong>${x.ball.toFixed(1)}</strong></td><td>${Math.round((x.ball / maxBall) * 100)}%</td><td>${x.rasch.toFixed(1)}</td><td>${x.grade}</td></tr>`)
      .join("");
    const itemRows = ITEM_NAMES
      .map((name, i) => ({ name, found: totals[i], b: items[i], point: points[i] }))
      .sort((x, y) => y.b - x.b)
      .map((x) => `<tr><td>${x.name}</td><td>${x.found}/${group.length}</td><td>${x.b.toFixed(2)}</td><td>${x.point.toFixed(1)}</td></tr>`)
      .join("");
    const nobody = ITEM_NAMES.filter((_, i) => !totals[i]);
    const days = [...new Set(group.map((r) => localDay(r.submittedAt)))].sort();
    return `<h3>${title} (${group.length} ta o'quvchi)</h3>
      ${days.length > 1 ? `<p class="teacher-warning">Diqqat: natijalar turli kunlarda ishlangan (${days.map(escapeHtml).join(", ")}). Bitta kun kerak bo'lsa, yuqorida sanani tanlang.</p>` : ""}
      <div class="teacher-scroll"><table class="teacher-table">
        <tr><th>№</th><th>O'quvchi</th><th>To'g'ri (55)</th><th>Ball (${maxBall.toFixed(1)})</th><th>Foiz</th><th>Rasch</th><th>Daraja</th></tr>${rows}
      </table></div>
      ${nobody.length ? `<p class="teacher-warning">Hech kim topmagan savollar: ${nobody.join(", ")}. Kalitini tekshirib ko'ring.</p>` : ""}
      <details><summary>Savollar qiyinligi va ballari (qiyinidan osoniga)</summary>
        <div class="teacher-scroll"><table class="teacher-table">
          <tr><th>Savol</th><th>Topganlar</th><th>Qiyinlik (logit)</th><th>Ball</th></tr>${itemRows}
        </table></div>
      </details>`;
  }).join("");
}

const TEACHER_KEY_STORAGE = "leo_teacher_key";

function renderTeacherPanel() {
  const auto = Boolean(RESULTS_URL);
  resultsList.innerHTML = `
    <label>Test kuni (bo'sh bo'lsa, hammasi): <input type="date" class="teacher-date" value="${auto ? localDay(new Date().toISOString()) : ""}" /></label>
    ${auto ? `
      <label>O'qituvchi kaliti: <input type="password" class="teacher-date teacher-key" autocomplete="off" /></label>
      <button type="button" class="btn btn-primary teacher-load">📥 Natijalarni yuklash va hisoblash</button>` : ""}
    <details ${auto ? "" : "open"}>
      <summary>Matn orqali hisoblash</summary>
      <p>O'quvchilar yuborgan matnlarni shu yerga ketma-ket joylang:</p>
      <textarea rows="10" style="width:100%"></textarea>
      <button type="button" class="btn ${auto ? "btn-secondary" : "btn-primary"} teacher-calc">📊 Rasch bo'yicha hisoblash</button>
    </details>
    <div class="teacher-output" aria-live="polite"></div>`;
  const find = (selector) => resultsList.querySelector(selector);
  const output = find(".teacher-output");
  const show = (text) => {
    const records = parseRecords(text, find("input[type=date]").value);
    output.innerHTML = records.length
      ? teacherTopics(records) + raschTable(records) + "<p><small>Har variantda o'quvchining oxirigacha yakunlangan birinchi natijasi hisoblanadi: undan keyin unga to'g'ri javoblar ko'rinadi. Keyingi urinishlari ismi ostida yozilgan. Ball – savollar ballari yig'indisi. Rasch va daraja faqat shu guruh ichida solishtirilgan, taxminiy.</small></p>"
      : "<p>Rasch natijasi topilmadi. Tanlangan sanani tekshiring.</p>";
  };
  find(".teacher-calc").addEventListener("click", () => show(find("textarea").value));
  if (!auto) return;

  const keyInput = find(".teacher-key");
  const loadBtn = find(".teacher-load");
  keyInput.value = localStorage.getItem(TEACHER_KEY_STORAGE) || "";
  loadBtn.addEventListener("click", async () => {
    loadBtn.disabled = true;
    output.textContent = "Yuklanmoqda…";
    try {
      const key = keyInput.value.trim();
      const res = await callResultsServer({ action: "list", key });
      if (res.ok) {
        localStorage.setItem(TEACHER_KEY_STORAGE, key);
        show(JSON.stringify(res.results));
      } else {
        output.textContent = res.error === "key" ? "Kalit noto'g'ri." : "Serverda xato. Birozdan keyin qayta urinib ko'ring.";
      }
    } catch {
      output.textContent = "Ulanib bo'lmadi. Internetni tekshirib, qayta bosing.";
    } finally {
      loadBtn.disabled = false;
    }
  });
}

function buildResultsInfographic(list) {
  const totalTests = list.length;
  const sumRaw = list.reduce((s, r) => s + (r.rawTotal || 0), 0);
  const sumMax = list.reduce((s, r) => s + (r.maxTotal || 0), 0);
  const avgPercent = sumMax > 0 ? Math.round((sumRaw / sumMax) * 100) : 0;

  const bestTest = list.reduce((best, r) => {
    const pct = r.maxTotal > 0 ? (r.rawTotal / r.maxTotal) * 100 : 0;
    return pct > best ? pct : best;
  }, 0);

  // Bo'lim foizi faqat o'sha bo'lim savollari bo'lgan testlar bo'yicha hisoblanadi
  const sectionPct = (scoreField, maxField) => {
    let score = 0, max = 0;
    list.forEach((r) => {
      const limits = r.sectionMax || (MODE_CONFIG[r.mode]?.rawScale ? SCORING_RULES : null);
      if (!limits) return; // eski yozuvda bo'lim hajmi saqlanmagan
      score += r[scoreField] || 0;
      max += limits[maxField];
    });
    return max > 0 ? Math.round((score / max) * 100) : 0;
  };
  const closedPct = sectionPct("closedScore", "closedMax");
  const matchPct = sectionPct("matchingScore", "matchingMax");
  const openPct = sectionPct("openScore", "openMax");

  const bar = (label, pct, color) => `
    <div style="margin-bottom:8px;">
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px;">
        <span>${label}</span>
        <strong>${pct}%</strong>
      </div>
      <div style="width:100%;height:10px;background:var(--track);border-radius:6px;overflow:hidden;">
        <div style="width:${Math.min(100, Math.max(0, pct))}%;height:100%;background:${color};border-radius:6px;"></div>
      </div>
    </div>
  `;

  return `
    <div style="background:var(--surface-2);border:1px solid var(--border-strong);border-radius:12px;padding:14px;margin-bottom:16px;">
      <h3 style="margin:0 0 12px 0;font-size:16px;">Umumiy natijalar infografikasi</h3>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px;text-align:center;">
        <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px;">
          <div style="font-size:20px;font-weight:700;color:var(--primary-text);">${totalTests}</div>
          <div style="font-size:12px;color:var(--muted);">Ishlangan test</div>
        </div>
        <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px;">
          <div style="font-size:20px;font-weight:700;color:var(--good);">${avgPercent}%</div>
          <div style="font-size:12px;color:var(--muted);">O‘rtacha natija</div>
        </div>
        <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px;">
          <div style="font-size:20px;font-weight:700;color:var(--violet);">${Math.round(bestTest)}%</div>
          <div style="font-size:12px;color:var(--muted);">Eng yuqori</div>
        </div>
      </div>
      ${bar("Yopiq testlar (1–32)", closedPct, "#2563eb")}
      ${bar("Moslashtirish (33–35)", matchPct, "#f59e0b")}
      ${bar("Yozma topshiriq (36–45)", openPct, "#16a34a")}
    </div>
  `;
}

// questions - xatolar olingan test savollari (raqami bo'yicha topiladi), mode - izohlar shu testdan olinadi
function renderMistakesBlock(mistakes, { left = false, mode = "", questions = [] } = {}) {
  if (left && !Array.isArray(mistakes)) {
    return `<div style="margin-top:8px;font-size:13px;color:var(--warn-text);">Testdan chiqib ketilgan, shuning uchun to‘g‘ri javoblar ko‘rsatilmaydi. Testni qayta ishlab, oxirigacha yakunlang.</div>`;
  }
  if (!Array.isArray(mistakes)) {
    return `<div style="margin-top:8px;font-size:12px;color:var(--muted);">Ushbu eski urinishda xatolar tafsiloti saqlanmagan.</div>`;
  }
  if (!mistakes.length) {
    return `<div style="margin-top:8px;font-size:13px;color:var(--good);font-weight:600;">Xato yo‘q — barcha savollarga to‘g‘ri javob berilgan!</div>`;
  }
  // Yozma savolning a va b bandlari bitta kartada turadi
  const groups = new Map();
  mistakes.forEach((m) => {
    const id = String(m.id).replace(/-[ab]$/, "");
    groups.set(id, [...(groups.get(id) || []), m]);
  });

  const cards = [...groups]
    .map(([id, items]) => {
      const q = questions.find((item) => String(item.id) === id);
      const source = q?.source || { mode, id };
      const note = EXPLANATIONS[source.mode]?.[source.id];
      // "B" o'rniga variantning to'liq matni ko'rsatiladi
      const full = (answer) => q?.options?.find((opt) => extractOptionLetter(opt) === answer) || answer;
      const answersHtml = items
        .map((m) => {
          const part = String(m.id).match(/-([ab])$/)?.[1];
          return `
            ${part ? `<p class="mistake-part">${escapeHtml(q ? (part === "a" ? q.labelA : q.labelB) : `${part}) band`)}</p>` : ""}
            <p>Sizning javob: <span class="mistake-wrong">${escapeHtml(full(m.userAnswer))}</span></p>
            <p>To‘g‘ri javob: <strong class="mistake-right">${escapeHtml(full(m.correctAnswer))}</strong></p>`;
        })
        .join("");
      return `
        <li class="mistake-card">
          <p class="mistake-head"><strong>${escapeHtml(id)}-savol</strong> <span>${escapeHtml(items[0].section.replace(/ \([ab]\)$/, ""))}</span></p>
          ${q ? `<p class="mistake-text">${escapeHtml(q.text)}</p>` : ""}
          ${q?.image ? `<img class="mistake-image" src="${escapeHtml(q.image)}" alt="${escapeHtml(id)}-savol rasmi" loading="lazy" />` : ""}
          ${answersHtml}
          ${note ? `<p class="mistake-note"><strong>Izoh.</strong> ${escapeHtml(note)}</p>` : ""}
        </li>`;
    })
    .join("");

  return `
    <details class="mistakes">
      <summary>Xato qilingan savollar (${groups.size} ta) — ochish</summary>
      <ul>${cards}</ul>
    </details>
  `;
}

function renderResults() {
  if (!resultsList) return;
  if (currentUser?.admin) {
    renderTeacherPanel();
    return;
  }
  const list = loadMyResults();
  if (!list.length) {
    resultsList.innerHTML = `<div class="result-item">Hali natijalar saqlanmagan. Testni yakunlagach bu yerda ko‘rinadi.</div>`;
    return;
  }

  const infographicHtml = buildResultsInfographic(list);
  const itemsHtml = list
    .map((r) => {
      const pct = r.maxTotal > 0 ? Math.round((r.rawTotal / r.maxTotal) * 100) : 0;
      const barColor = pct >= 70 ? "#16a34a" : pct >= 50 ? "#f59e0b" : "#dc2626";
      return `
        <div class="result-item" style="display:block;margin-bottom:12px;padding:12px;border:1px solid var(--border);border-radius:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${escapeHtml(r.modeLabel)}</strong>
            <span class="tag">${pct}%</span>
          </div>
          <div class="subtitle" style="margin:4px 0;">
            ${new Date(r.submittedAt).toLocaleString("uz-UZ")} — Xom ball: <strong>${r.rawTotal}/${r.maxTotal}</strong>
            (Yopiq: ${r.closedScore}, Mos: ${r.matchingScore}, Yozma: ${r.openScore})
          </div>
          <div style="width:100%;height:7px;background:var(--track);border-radius:4px;overflow:hidden;margin-top:6px;">
            <div style="width:${pct}%;height:100%;background:${barColor};"></div>
          </div>
          ${renderMistakesBlock(r.mistakes, { left: isLeft(r), mode: r.mode, questions: testOf(r.mode).questions })}
        </div>
      `;
    })
    .join("");

  resultsList.innerHTML = renderTopicStats() + infographicHtml + itemsHtml;
  addCopyButton(list);
}

// O'qituvchiga yuborish uchun natijalarni nusxalash
function addCopyButton(list) {
  // Telegram xabari 4096 belgidan oshmasligi uchun faqat hisobga kerakli maydonlar olinadi:
  // har variantning har kungi hisobga olinadigan urinishi (countedAttempt), oxirgi 15 tasi
  const attempts = new Map();
  [...list].reverse().forEach((r) => { // ro'yxat yangidan eskiga saqlanadi
    if (!RASCH_TITLES[r.mode] || !Array.isArray(r.binaryVector)) return;
    const key = `${r.mode}|${localDay(r.submittedAt)}`;
    attempts.set(key, [...(attempts.get(key) || []), r]);
  });
  const compact = [...attempts.values()]
    .map(countedAttempt)
    .sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)))
    .slice(0, 15)
    .map(({ user, userName, mode, submittedAt, reason, binaryVector }) => ({ user, userName, mode, submittedAt, reason, binaryVector: binaryVector.join("") }));
  const text = JSON.stringify(compact);
  if (!compact.length) return;
  const btn = document.createElement("button");
  btn.className = "btn btn-secondary";
  btn.type = "button";
  btn.textContent = "📋 Rasch natijalarini nusxalash";
  const area = document.createElement("textarea");
  area.readOnly = true;
  area.rows = 6;
  area.style.width = "100%";
  area.hidden = true;
  area.value = text;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "✅ Nusxalandi. Endi o'qituvchiga yuboring";
    } catch {
      area.hidden = false;
      area.select();
      btn.textContent = "Quyidagi matnni belgilab, nusxa oling";
    }
  });
  resultsList.prepend(btn, area);
}

function hideAllViews() {
  closeImageZoom();
  closeHandbook();
  document.body.classList.remove("in-exam");
  window.scrollTo(0, 0);
  dashboardView?.classList.add("hidden");
  mathView?.classList.add("hidden");
  mathListView?.classList.add("hidden");
  mathGuidesView?.classList.add("hidden");
  guidesView?.classList.add("hidden");
  termsView?.classList.add("hidden");
  resultsView?.classList.add("hidden");
  examLayout?.classList.add("hidden");
  topicToolbar?.classList.add("hidden");
  timerBox?.classList.add("hidden");
  raschVariantsView?.classList.add("hidden");
  certVariantsView?.classList.add("hidden");
  dekView?.classList.add("hidden");
  attVariantsView?.classList.add("hidden");
  topicMenuView?.classList.add("hidden");
  topicPartsView?.classList.add("hidden");
  topicVariantsView?.classList.add("hidden");
  writtenMenuView?.classList.add("hidden");
  writtenVariantsView?.classList.add("hidden");
  mapView?.classList.add("hidden");
}

function showDashboard() {
  stopTimer();
  deactivateExamLock();
  currentMode = "dashboard";
  hideAllViews();
  const wrongCount = mistakePool().length;
  const mistakesText = wrongCount ? `${wrongCount} ta savol qayta ishlashni kutmoqda` : "Hozircha xato savol yo‘q";
  if (isMathUser()) {
    mathMistakesDesc.textContent = mistakesText;
    mathView.classList.remove("hidden");
    return;
  }
  if (mistakesDesc) mistakesDesc.textContent = mistakesText;
  dashboardView?.classList.remove("hidden");
}

function openSection(mode) {
  // Matematika logini tarix bo'limlarini ocholmaydi
  if (mode === "dashboard" || (isMathUser() && !/^(math.+|mistakes|practice|results)$/.test(mode))) {
    showDashboard();
    return;
  }

  // Oldingi natija hali yuborilmagan bo'lsa, avval yuboriladi: aks holda
  // sendData yangi boshlangan test o'rtasida ilovani yopib qo'yadi
  if (pendingTelegramData) {
    flushTelegramResult();
    setTimeout(() => openSection(mode), 700);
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

  if (mode === "terms-book") {
    stopTimer();
    deactivateExamLock();
    renderTerms();
    termsView?.classList.remove("hidden");
    return;
  }

  if (mode === "results") {
    stopTimer();
    deactivateExamLock();
    renderResults();
    resultsView?.classList.remove("hidden");
    return;
  }

  if (mode === "map") {
    stopTimer();
    deactivateExamLock();
    MapGame.openMenu();
    mapView?.classList.remove("hidden");
    return;
  }

  if (mode === "rasch-menu") {
    stopTimer();
    deactivateExamLock();
    renderVariantStatus(raschVariantsView, (n) => RASCH_VARIANT_MODES[n]);
    raschVariantsView?.classList.remove("hidden");
    return;
  }

  if (mode === "cert-menu") {
    stopTimer();
    deactivateExamLock();
    renderVariantStatus(certVariantsView, (n) => `cert${n}`);
    certVariantsView?.classList.remove("hidden");
    return;
  }

  if (mode === "dek-menu") {
    stopTimer();
    deactivateExamLock();
    renderVariantStatus(dekView, (n) => `dek${n}`);
    dekView?.classList.remove("hidden");
    return;
  }

  if (mode === "att-menu") {
    stopTimer();
    deactivateExamLock();
    renderVariantStatus(attVariantsView, (n) => `att${n}`);
    attVariantsView?.classList.remove("hidden");
    return;
  }

  if (mode === "topic-menu") {
    stopTimer();
    deactivateExamLock();
    topicMenuView?.classList.remove("hidden");
    return;
  }

  const [, partsOf] = mode.match(/^topic-parts-([a-z]+)$/) || [];
  if (partsOf) {
    stopTimer();
    deactivateExamLock();
    renderTopicParts(partsOf);
    topicPartsView?.classList.remove("hidden");
    return;
  }

  const [, category] = mode.match(/^topic-list-([a-z]+)$/) || [];
  if (category) {
    stopTimer();
    deactivateExamLock();
    renderTopicVariants(category);
    topicVariantsView?.classList.remove("hidden");
    return;
  }

  if (mode === "written-menu") {
    stopTimer();
    deactivateExamLock();
    renderWrittenMenu();
    writtenMenuView?.classList.remove("hidden");
    return;
  }

  const [, writtenGroup] = mode.match(/^written-list-([a-z]+)$/) || [];
  if (writtenGroup) {
    stopTimer();
    deactivateExamLock();
    renderWrittenVariants(writtenGroup);
    writtenVariantsView?.classList.remove("hidden");
    return;
  }

  if (mode === "math-guides") {
    stopTimer();
    deactivateExamLock();
    mathGuidesView?.classList.remove("hidden");
    return;
  }

  if (mode.startsWith("math-")) {
    stopTimer();
    deactivateExamLock();
    renderMathList(mode);
    mathListView?.classList.remove("hidden");
    return;
  }

  const config = MODE_CONFIG[mode] || MODE_CONFIG.cert;
  if (modeIndicatorEl) modeIndicatorEl.textContent = config.label;

  if (mode === "topic") {
    topicToolbar?.classList.remove("hidden");
    populateTopics();
    activeQuestions =
      selectedTopic === "ALL"
        ? BASE_QUESTIONS
        : BASE_QUESTIONS.filter((q) => q.topic === selectedTopic);
  } else if (mode === "terms") {
    activeQuestions = BASE_QUESTIONS.filter((q) => TERMS_QUESTION_IDS.includes(q.id));
  } else if (mode === "mistakes") {
    activeQuestions = renumbered(shuffled(mistakePool()).slice(0, PRACTICE_SIZE));
  } else if (mode === "practice") {
    activeQuestions = topicBatch(practiceTopic);
    if (modeIndicatorEl) modeIndicatorEl.textContent = TOPIC_NAMES[practiceTopic];
  } else {
    activeQuestions = testOf(mode).questions;
  }

  currentIndex = 0;
  answers = {};
  revealed = {};
  flagged = {};
  examSubmitted = false;
  remainingSeconds = config.durationSec;

  examNotice?.classList.add("hidden");
  examLayout?.classList.remove("hidden");
  document.body.classList.add("in-exam");

  if (config.hasTimer && currentUser && activeQuestions.length) {
    timerBox?.classList.remove("hidden");
    startTimer();
    activateExamLock();
    saveDraft();
  } else {
    stopTimer();
    deactivateExamLock();
    if (timerEl) timerEl.textContent = "--:--";
  }

  render();
}

// Boshqa savolga o'tilganda sahifa savol boshiga qaytadi
function goToQuestion(idx) {
  currentIndex = idx;
  saveDraft();
  render();
  window.scrollTo(0, 0);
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
      goToQuestion(idx);
    });
    mapContainer.appendChild(btn);
  });
}

function isPracticeMode() {
  return currentMode === "mistakes" || currentMode === "practice";
}

// Mashqda javob berilgach to'g'ri javob va izoh chiqadi. Javob qulflanadi: aks holda
// to'g'risini ko'rib almashtirgan o'quvchining savoli xatolar ro'yxatidan chiqib ketardi.
function revealAnswer(q) {
  revealed[q.id] = true;
  optContainer.querySelectorAll("input").forEach((input) => (input.disabled = true));
  const { mistakes } = evaluateTest([q]);
  const keys = testOf(q.source.mode);
  const rightLetter = (q.section === "closed" ? keys.closed : keys.matching)[q.source.id];

  optContainer.querySelectorAll(".option-item").forEach((el) => {
    const letter = extractOptionLetter(el.querySelector("input").value);
    el.classList.toggle("right", letter === rightLetter);
    el.classList.toggle("wrong", letter !== rightLetter && el.classList.contains("selected"));
  });

  const note = EXPLANATIONS[q.source.mode]?.[q.source.id];
  const rightAnswers = mistakes.map((m) => {
    const part = String(m.id).match(/-([ab])$/)?.[1];
    const text = q.options?.find((opt) => extractOptionLetter(opt) === m.correctAnswer) || m.correctAnswer;
    return `<p>To‘g‘ri javob${part ? ` (${part})` : ""}: <strong class="mistake-right">${escapeHtml(text)}</strong></p>`;
  });
  const box = document.createElement("div");
  box.className = "practice-feedback";
  box.setAttribute("role", "status");
  box.innerHTML = `
    <p class="${mistakes.length ? "mistake-wrong" : "mistake-right"}"><strong>${mistakes.length ? "Xato bor" : "✓ To‘g‘ri"}</strong></p>
    ${rightAnswers.join("")}
    ${note ? `<p class="mistake-note"><strong>Izoh.</strong> ${escapeHtml(note)}</p>` : ""}`;
  optContainer.appendChild(box);
}

function render() {
  finishBtn.disabled = flagBtn.disabled = prevBtn.disabled = nextBtn.disabled = !activeQuestions.length;
  if (!activeQuestions.length) {
    counterEl.textContent = "0 / 0-savol";
    topicEl.textContent = "Mavzu";
    progressFill.style.width = "0%";
    qText.textContent = currentMode === "mistakes"
      ? "Xato savol yo‘q. Testni oxirigacha yakunlasangiz, xato qilgan savollaringiz shu yerda yig‘iladi."
      : "Ushbu bo‘lim bo‘yicha savollar topilmadi.";
    optContainer.innerHTML = "";
    mapContainer.innerHTML = "";
    return;
  }

  const q = activeQuestions[currentIndex];
  counterEl.textContent = `${currentIndex + 1} / ${activeQuestions.length}-savol`;
  topicEl.textContent = q.topic;
  topicEl.classList.toggle("hidden", Boolean(variantOf(currentMode))); // variant nomi tepada bor
  progressFill.style.width = `${((currentIndex + 1) / activeQuestions.length) * 100}%`;
  // Ro'yxatlar va jadval-rasmlar haqiqiy jadvalga aylantiriladi (question_tables.js)
  const view = QuestionTables.forQuestion(q);
  qText.textContent = `${q.id}. ${view.text}`;

  optContainer.innerHTML = "";

  // Rasm va shartdagi jadval tepada, tanlanadigan ma'lumotlar jadvali pastda turadi
  if (view.image) {
    const img = document.createElement("img");
    img.src = view.image;
    img.alt = `${q.id}-savol rasmi`;
    img.className = "question-image";
    img.addEventListener("error", () => {
      const note = document.createElement("p");
      note.className = "image-missing";
      note.textContent = "Bu savolning rasmi yuklanmadi. O‘qituvchiga xabar bering.";
      zoomBtn.replaceWith(note);
    });
    const zoomBtn = document.createElement("button");
    zoomBtn.type = "button";
    zoomBtn.className = "image-btn";
    const hint = document.createElement("span");
    hint.className = "image-hint";
    hint.textContent = "🔍 Kattalashtirish uchun bosing";
    zoomBtn.append(img, hint);
    zoomBtn.addEventListener("click", () => openImageZoom(img.src, img.alt));
    optContainer.appendChild(zoomBtn);
  }

  view.tables.forEach((table) => optContainer.appendChild(QuestionTables.element(table)));

  if (q.type === "single" || q.type === "matching") {
    q.options.forEach((opt) => {
      const label = document.createElement("label");
      label.className = "option-item" + (answers[q.id] === opt ? " selected" : "");
      label.innerHTML = `<input type="radio" name="q_${q.id}" value="${escapeHtml(opt)}" ${answers[q.id] === opt ? "checked" : ""} /> <span>${escapeHtml(opt)}</span>`;
      label.querySelector("input").addEventListener("change", () => {
        answers[q.id] = opt;
        saveDraft();
        optContainer.querySelectorAll(".option-item").forEach((el) => el.classList.toggle("selected", el === label));
        renderMap();
        if (isPracticeMode()) revealAnswer(q);
      });
      optContainer.appendChild(label);
    });
  } else if (q.type === "open_pair") {
    const current = answers[q.id] || { a: "", b: "" };
    const box = document.createElement("div");
    box.className = "pair-box";

    const rowA = document.createElement("div");
    rowA.className = "pair-row";
    rowA.innerHTML = `<label for="open-a">${escapeHtml(q.labelA)}</label>`;
    const inputA = document.createElement("input");
    inputA.type = "text";
    inputA.id = "open-a";
    inputA.autocomplete = "off";
    inputA.className = "short-input";
    inputA.value = current.a || "";
    inputA.placeholder = "a) javobini yozing...";
    inputA.addEventListener("input", (e) => {
      answers[q.id] = { ...(answers[q.id] || {}), a: e.target.value };
      saveDraft();
      renderMap();
    });
    rowA.appendChild(inputA);

    const rowB = document.createElement("div");
    rowB.className = "pair-row";
    rowB.innerHTML = `<label for="open-b">${escapeHtml(q.labelB)}</label>`;
    const inputB = document.createElement("input");
    inputB.type = "text";
    inputB.id = "open-b";
    inputB.autocomplete = "off";
    inputB.className = "short-input";
    inputB.value = current.b || "";
    inputB.placeholder = "b) javobini yozing...";
    inputB.addEventListener("input", (e) => {
      answers[q.id] = { ...(answers[q.id] || {}), b: e.target.value };
      saveDraft();
      renderMap();
    });
    rowB.appendChild(inputB);

    box.append(rowA, rowB);
    optContainer.appendChild(box);
  } else if (q.type === "open") {
    const box = document.createElement("div");
    box.className = "pair-box";
    const input = document.createElement("input");
    input.type = "text";
    input.autocomplete = "off";
    input.className = "short-input";
    input.value = answers[q.id] || "";
    input.placeholder = "Javobni yozing...";
    input.setAttribute("aria-label", "Javob");
    input.addEventListener("input", (e) => {
      answers[q.id] = e.target.value;
      saveDraft();
      renderMap();
    });
    box.appendChild(input);
    optContainer.appendChild(box);
  }

  if (q.section === "open" && isPracticeMode() && !revealed[q.id]) {
    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "btn btn-secondary practice-check";
    checkBtn.textContent = "Tekshirish";
    checkBtn.addEventListener("click", () => {
      checkBtn.remove();
      revealAnswer(q);
    });
    optContainer.appendChild(checkBtn);
  }

  if (revealed[q.id]) revealAnswer(q);

  flagBtn.classList.toggle("active", Boolean(flagged[q.id]));
  prevBtn.disabled = currentIndex === 0;
  nextBtn.textContent = currentIndex === activeQuestions.length - 1 ? "Yakunlash" : "Keyingi →";
  renderMap();
}

function evaluateTest(questions = activeQuestions) {
  let closedScore = 0;
  let matchingScore = 0;
  let openScore = 0;
  let maxScore = 0;
  const sectionMax = { closedMax: 0, matchingMax: 0, openMax: 0 };
  const binaryVector = [];
  const mistakes = [];

  questions.forEach((q) => {
    // Xatolar mashqida har savol o'z testining kaliti bilan tekshiriladi
    const keys = testOf(q.source?.mode || currentMode);
    const keyId = q.source?.id ?? q.id;
    if (q.section === "closed") {
      maxScore += 1;
      sectionMax.closedMax += 1;
      const userLetter = extractOptionLetter(answers[q.id]);
      const rightLetter = keys.closed[keyId];
      const isRight = userLetter === rightLetter;
      if (isRight) {
        closedScore += 1;
      } else {
        mistakes.push({
          id: q.id,
          topic: q.topic,
          section: "Yopiq",
          userAnswer: userLetter || "Javobsiz",
          correctAnswer: rightLetter || "-",
        });
      }
      binaryVector.push(isRight ? 1 : 0);
      return;
    }

    if (q.section === "matching") {
      maxScore += 1;
      sectionMax.matchingMax += 1;
      const userLetter = extractOptionLetter(answers[q.id]);
      const rightLetter = keys.matching[keyId];
      const isRight = userLetter === rightLetter;
      if (isRight) {
        matchingScore += 1;
      } else {
        mistakes.push({
          id: q.id,
          topic: q.topic,
          section: "Moslashtirish",
          userAnswer: userLetter || "Javobsiz",
          correctAnswer: rightLetter || "-",
        });
      }
      binaryVector.push(isRight ? 1 : 0);
      return;
    }

    if (q.type === "open") {
      maxScore += 1;
      sectionMax.openMax += 1;
      const isRight = openAnswerMatches(keys.open[keyId], answers[q.id]);
      if (isRight) {
        openScore += 1;
      } else {
        mistakes.push({
          id: q.id,
          topic: q.topic,
          section: "Yozma",
          userAnswer: answers[q.id] || "Javobsiz",
          correctAnswer: openAnswerText(keys.open[keyId]),
        });
      }
      binaryVector.push(isRight ? 1 : 0);
      return;
    }

    maxScore += 2;
    sectionMax.openMax += 2;
    const keyPair = keys.open[keyId];
    const userPair = answers[q.id] || {};
    const aRight = openAnswerMatches(keyPair?.a, userPair.a);
    const bRight = openAnswerMatches(keyPair?.b, userPair.b);

    if (aRight) {
      openScore += 1;
    } else {
      mistakes.push({
        id: `${q.id}-a`,
        topic: q.topic,
        section: "Yozma (a)",
        userAnswer: userPair.a || "Javobsiz",
        correctAnswer: openAnswerText(keyPair?.a),
      });
    }

    if (bRight) {
      openScore += 1;
    } else {
      mistakes.push({
        id: `${q.id}-b`,
        topic: q.topic,
        section: "Yozma (b)",
        userAnswer: userPair.b || "Javobsiz",
        correctAnswer: openAnswerText(keyPair?.b),
      });
    }

    binaryVector.push(aRight ? 1 : 0, bRight ? 1 : 0);
  });

  const rawTotal = closedScore + matchingScore + openScore;
  const percent = maxScore > 0 ? ((rawTotal / maxScore) * 100).toFixed(1) : "0.0";
  return { closedScore, matchingScore, openScore, rawTotal, maxScore, sectionMax, percent, binaryVector, mistakes };
}

// === NATIJALARNI O'QITUVCHIGA AVTOMATIK YUBORISH ===
// server/natijalar.gs joylangan Google Apps Script manzili (https://script.google.com/macros/s/.../exec).
// Bo'sh bo'lsa, natija avvalgidek Telegram bot orqali yuboriladi.
const RESULTS_URL = "https://script.google.com/macros/s/AKfycby31JTex4hLw3iNceloD3kMMGA_OYbw7DIlrRSasELAnQ4EC5KVkLNnbJW951v6eYoj/exec";
const QUEUE_KEY = "leo_unsent_results";
let queueSending = false;

function loadQueue() {
  try {
    const list = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveQueue(list) {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(list));
  } catch (err) {
    console.error("Navbatni saqlab bo'lmadi:", err);
  }
}

async function callResultsServer(payload, keepalive = false) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 40000);
  try {
    // Content-Type berilmaydi: Apps Script oldindan tekshiruv (CORS preflight) so'rovini qo'llamaydi
    const res = await fetch(RESULTS_URL, { method: "POST", body: JSON.stringify(payload), signal: abort.signal, keepalive });
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function showSendStatus(text) {
  const el = document.getElementById("send-status");
  if (el) el.textContent = text;
}

// Yuborilmagan natijalar telefonda saqlanadi va internet qaytganda o'zi qayta yuboriladi
async function sendQueue(keepalive = false) {
  if (!RESULTS_URL || queueSending || !loadQueue().length) return;
  queueSending = true;
  try {
    let item;
    while ((item = loadQueue()[0])) {
      const res = await callResultsServer(item, keepalive);
      if (!res.ok && res.error !== "invalid") throw new Error(res.error);
      saveQueue(loadQueue().filter((r) => r.submittedAt !== item.submittedAt || r.user !== item.user));
      showSendStatus(res.ok ? "✅ Natija o‘qituvchiga yuborildi" : "⚠️ Natija qabul qilinmadi. O‘qituvchiga ayting.");
    }
  } catch (err) {
    console.warn("Natija hali yuborilmadi:", err);
    showSendStatus("⚠️ Internet yo‘q. Natija saqlandi, internet qaytganda o‘zi yuboriladi – sahifani yopmang.");
  } finally {
    queueSending = false;
  }
}

window.addEventListener("online", () => sendQueue());
setInterval(() => sendQueue(), 15000);
sendQueue();

function finishTest(reason = "manual") {
  if (examSubmitted) return;
  examSubmitted = true;
  closeImageZoom();
  deactivateExamLock();
  stopTimer();

  if (isPracticeMode()) {
    finishPractice();
    return;
  }
  clearDraft();
  restartBtn.textContent = "Qayta ishlash";
  restartBtn.classList.remove("hidden");

  const res = evaluateTest();
  const config = MODE_CONFIG[currentMode] || MODE_CONFIG.cert;
  const maxTotal = config.rawScale ? SCORING_RULES.totalMax : res.maxScore;

  const resultRecord = {
    user: currentUser ? currentUser.login : "guest",
    userName: currentUser ? currentUser.name : "Mehmon",
    mode: currentMode,
    // O'qituvchiga boradigan xabarda ham ko'rinadi
    modeLabel: config.label + (leaveCount && !isLeft({ reason }) ? ` · ${leaveCount} marta chiqib qaytgan` : ""),
    reason, // "manual", "timeout" yoki "left_platform"
    submittedAt: new Date().toISOString(),
    closedScore: res.closedScore,
    matchingScore: res.matchingScore,
    openScore: res.openScore,
    rawTotal: res.rawTotal,
    maxTotal,
    sectionMax: res.sectionMax,
    binaryVector: res.binaryVector,
    mistakes: isLeft({ reason }) ? null : res.mistakes,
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

  if (isLeft(resultRecord)) {
    resultSummary.insertAdjacentHTML("beforeend",
      `<p class="teacher-warning">Siz testdan chiqib ketdingiz. Testni qayta ishlab, oxirigacha yakunlasangiz, o‘sha natija hisobga olinadi.</p>`);
  } else {
    resultSummary.insertAdjacentHTML("beforeend", renderMistakesBlock(res.mistakes, { mode: currentMode, questions: activeQuestions }));
  }

  resultModal?.classList.remove("hidden");

  if (RESULTS_URL && RASCH_TITLES[currentMode]) {
    resultSummary.insertAdjacentHTML("beforeend", `<p id="send-status" role="status">⏳ Natija o‘qituvchiga yuborilmoqda…</p>`);
    const { user, userName, mode, modeLabel, submittedAt } = resultRecord;
    saveQueue([...loadQueue(), { user, userName, mode, modeLabel, submittedAt, reason, binaryVector: res.binaryVector.join("") }]);
    sendQueue(reason === "left_platform");
    return;
  }

  // Telegram Web App orqali botga natijani yuborish.
  // sendData ilovani darhol yopadi, shuning uchun o'quvchi natijani ko'rishi uchun kutiladi.
  const tg = window.Telegram?.WebApp;
  if (tg && tg.platform !== "unknown" && config.rawScale) {
    // sendData 4096 baytdan katta matnni qabul qilmaydi, shuning uchun xatolar ro'yxati yuborilmaydi
    const { mistakes, ...compact } = resultRecord;
    pendingTelegramData = JSON.stringify(compact);
    if (reason === "left_platform") flushTelegramResult();
    else telegramSendTimer = setTimeout(flushTelegramResult, 5000);
  }
}

function flushTelegramResult() {
  clearTimeout(telegramSendTimer);
  const data = pendingTelegramData;
  pendingTelegramData = null;
  if (!data) return;
  try {
    window.Telegram.WebApp.sendData(data);
  } catch (err) {
    console.error("Telegram sendData xatoligi:", err);
  }
}

// === KUN / TUN REJIMI ===
// Boshlang'ich rejim index.html boshida qo'yiladi (tanlangan > Telegram > qurilma sozlamasi)
const themeBtn = document.getElementById("theme-btn");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn?.setAttribute("aria-pressed", String(theme === "dark"));
}

setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
themeBtn?.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("leo_theme", theme);
  } catch (err) {
    console.error("Rejimni saqlab bo'lmadi:", err);
  }
});

// Dashboard tugmalari
dashboardView?.addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (!card) return;
  openSection(card.dataset.mode);
});

// Matematika menyulari: "math-cert" va "math-att" variantlarni, "math-topics" va "math-grades" bo'limlarni,
// "math-topic-A" va "math-grade-7" tanlangan bo'lim variantlarini ko'rsatadi
const mathInfo = (type, count) => `${count} ta variant · ${MATH_TYPES[type].size} savol · ${MATH_TYPES[type].minutes} daqiqa`;

function renderMathList(mode) {
  const [, menu, item] = mode.match(/^math-([a-z]+)(?:-(\w+))?$/);
  const type = { topics: "topic", grades: "grade" }[menu] || menu;
  const grid = mathListView.querySelector(".dashboard-grid");
  const isMenu = menu !== type;
  const names = type === "topic" ? MATH_TOPICS : Object.fromEntries(Object.keys(MATH_DATA.grade).map((g) => [g, `${g}-sinf`]));

  mathListView.dataset.back = item ? `math-${type}s` : "dashboard";
  mathListView.querySelector(".variants-title").textContent = item ? names[item] : MATH_TYPES[type].title;
  grid.classList.toggle("cert-variants-grid", !isMenu);
  if (isMenu) {
    grid.innerHTML = Object.entries(names).map(([key, name]) =>
      `<button type="button" class="menu-card" data-mode="math-${type}-${key}"><span class="menu-text"><span class="menu-title">${name}</span><span class="menu-desc">${mathInfo(type, Object.keys(MATH_DATA[type][key]).length)}</span></span></button>`
    ).join("");
    return;
  }
  const variants = item ? MATH_DATA[type][item] : MATH_DATA[type];
  const prefix = { cert: "math", att: "mathatt", topic: `matht${item}`, grade: `mathg${item}_` }[type];
  grid.innerHTML = Object.keys(variants).map(
    (n) => `<button type="button" class="menu-card variant-btn" data-variant="${n}" data-mode="${prefix}${n}"><span class="menu-title">${n}-variant</span><span class="variant-status"></span></button>`
  ).join("");
  renderVariantStatus(mathListView, (n) => `${prefix}${n}`);
}

// Formulalar qo'llanmasi: har mavzu ochiladigan karta, ichida formulalar jadvali va misol
function renderMathGuides() {
  const formulaTable = ([heading, rows]) =>
    `<h4>${escapeHtml(heading)}</h4><table class="formula-table">${rows.map(([name, formula]) => `<tr><th scope="row">${escapeHtml(name)}</th><td>${escapeHtml(formula)}</td></tr>`).join("")}</table>`;
  const { title, head, rows } = MATH_TRIG_TABLE;
  const trig = `<h4>${title}</h4><table class="formula-table trig-table"><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr>${rows.map(([angle, ...v]) => `<tr><th scope="row">${angle}</th>${v.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  mathGuidesView.querySelector(".guides-list").innerHTML = Object.entries(MATH_GUIDES).map(([code, { grades, parts, example }]) => `
    <details class="formula-card">
      <summary><strong>${MATH_TOPICS[code]}</strong><span>${grades}</span></summary>
      ${parts.map(formulaTable).join("")}
      ${code === "H" ? trig : ""}
      <p class="formula-example"><strong>Misol.</strong> ${escapeHtml(example)}</p>
      <button type="button" class="btn btn-primary" data-mode="math-topic-${code}">Shu mavzudan test</button>
    </details>`).join("");
}

if (mathView) {
  document.getElementById("math-cert-desc").textContent = mathInfo("cert", Object.keys(MATH_DATA.cert).length);
  document.getElementById("math-att-desc").textContent = mathInfo("att", Object.keys(MATH_DATA.att).length);
  document.getElementById("math-topics-desc").textContent = `${Object.keys(MATH_DATA.topic).length} ta mavzu, har birida 10 ta variant`;
  document.getElementById("math-grades-desc").textContent = "5–11-sinflar, har birida 10 ta variant";
  document.getElementById("math-guides-desc").textContent = `${Object.keys(MATH_GUIDES).length} ta mavzu bo‘yicha formulalar`;
  renderMathGuides();
  [mathView, mathListView, mathGuidesView].forEach((view) => view.addEventListener("click", (e) => {
    const target = e.target.closest("[data-mode]");
    if (target) openSection(target.dataset.mode);
    else if (e.target.closest(".back-math-btn")) openSection(mathListView.dataset.back);
  }));
}

// Attestatsiya variantlari tugmalari ro'yxatdan yasaladi
if (attVariantsView) {
  attVariantsView.querySelector(".cert-variants-grid").innerHTML = ATT_KEYS.map(
    (n) => `<button type="button" class="menu-card variant-btn" data-variant="${n}"><span class="menu-title">${ATT_VARIANTS[n].title}</span><span class="variant-status"></span></button>`
  ).join("");
  attVariantsView.addEventListener("click", (e) => {
    const btn = e.target.closest(".variant-btn");
    if (btn) openSection(`att${btn.dataset.variant}`);
  });
}

// Mavzulashtirilgan test: bo'lim (O'zbekiston tarixi / Jahon tarixi), uning 3 ta qismi va variantlari
const TOPIC_PARTS = [
  { suffix: "", title: "1-qism. 6–7–8-sinflar" },
  { suffix: "b", title: "2-qism. 9–10–11-sinflar" },
  { suffix: "c", title: "3-qism. Aralash testlar" },
];

function renderTopicParts(section) {
  topicPartsView.querySelector(".variants-title").textContent = TOPIC_CATEGORIES[section].title;
  topicPartsView.querySelector(".dashboard-grid").innerHTML = TOPIC_PARTS.map(({ suffix, title }) => {
    const count = Object.keys(TOPIC_CATEGORIES[section + suffix].variants).length;
    return `<button type="button" class="menu-card" data-mode="topic-list-${section}${suffix}"><span class="menu-text"><span class="menu-title">${title}</span><span class="menu-desc">${count} ta variant · 45 savol · 60 daqiqa</span></span></button>`;
  }).join("");
}

function renderTopicVariants(category) {
  const { title, parent, variants } = TOPIC_CATEGORIES[category];
  topicVariantsView.dataset.section = parent || category;
  topicVariantsView.querySelector(".variants-title").textContent = parent ? title : `${title}, 6–8-sinflar`;
  topicVariantsView.querySelector(".cert-variants-grid").innerHTML = Object.keys(variants).map(
    (n) => `<button type="button" class="menu-card variant-btn" data-variant="${category}${n}"><span class="menu-title">${n}-variant</span><span class="variant-status"></span></button>`
  ).join("");
  renderVariantStatus(topicVariantsView, (n) => `topic${n}`);
}

topicMenuView?.addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (card) openSection(card.dataset.mode);
});

topicPartsView?.addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (card) openSection(card.dataset.mode);
  else if (e.target.closest(".back-topic-btn")) openSection("topic-menu");
});

topicVariantsView?.addEventListener("click", (e) => {
  const btn = e.target.closest(".variant-btn");
  if (btn) openSection(`topic${btn.dataset.variant}`);
  else if (e.target.closest(".back-topic-btn")) openSection(`topic-parts-${topicVariantsView.dataset.section}`);
});

// Yozma testlar: bo'limlar va tanlangan bo'lim variantlari
function renderWrittenMenu() {
  writtenMenuView.querySelector(".dashboard-grid").innerHTML = Object.entries(WRITTEN_GROUPS).map(([key, { title, variants }]) =>
    `<button type="button" class="menu-card" data-mode="written-list-${key}"><span class="menu-text"><span class="menu-title">${title}</span><span class="menu-desc">${Object.keys(variants).length} ta variant · ${WRITTEN_MINUTES} daqiqa</span></span></button>`
  ).join("");
}

function renderWrittenVariants(group) {
  const { title, variants } = WRITTEN_GROUPS[group];
  writtenVariantsView.querySelector(".variants-title").textContent = `Yozma testlar: ${title}`;
  writtenVariantsView.querySelector(".cert-variants-grid").innerHTML = Object.keys(variants).map(
    (n) => `<button type="button" class="menu-card variant-btn" data-variant="${group}${n}"><span class="menu-title">${n}-variant</span><span class="variant-status"></span></button>`
  ).join("");
  renderVariantStatus(writtenVariantsView, (n) => `yozma${n}`);
}

writtenMenuView?.addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (card) openSection(card.dataset.mode);
});

writtenVariantsView?.addEventListener("click", (e) => {
  const btn = e.target.closest(".variant-btn");
  if (btn) openSection(`yozma${btn.dataset.variant}`);
  else if (e.target.closest(".back-written-btn")) openSection("written-menu");
});

// Dekabr tahlili: tugmalar va diagrammalar dek_variants.js dagi ma'lumotdan yasaladi
if (dekView) {
  const { total, grades, topics, points } = DEK_ANALYSIS;
  const bars = (rows) => {
    const max = Math.max(...rows.map((r) => r.count));
    return rows
      .map(({ name, count, extra }) => `
        <li class="topic-stat">
          <div class="topic-stat-head"><span>${name}</span><strong>${count} ta · ${Math.round((count / total) * 100)}%</strong></div>
          <div class="topic-stat-row"><div class="topic-stat-track"><div class="share" style="width:${(count / max) * 100}%"></div></div></div>
          ${extra ? `<span class="topic-stat-note">${extra}</span>` : ""}
        </li>`)
      .join("");
  };
  dekView.querySelector(".dashboard-grid").innerHTML = Object.keys(DEK_VARIANTS)
    .map((n) => `<button type="button" class="menu-card variant-btn" data-variant="${n}"><span class="menu-title">${n}-variant</span><span class="variant-status"></span></button>`)
    .join("");
  dekView.querySelector("#dek-grades").innerHTML = bars(grades.map(([name, count]) => ({ name, count })));
  dekView.querySelector("#dek-topics").innerHTML = bars(
    topics.map(([code, count, shifts]) => ({ name: TOPIC_NAMES[code], count, extra: `5 ta smenadan ${shifts} tasida uchragan` }))
  );
  dekView.querySelector("#dek-points").innerHTML = points
    .map(([title, text]) => `<li class="topic-stat"><strong>${title}</strong><div class="topic-stat-note">${text}</div></li>`)
    .join("");
  dekView.addEventListener("click", (e) => {
    const btn = e.target.closest(".variant-btn");
    if (btn) openSection(`dek${btn.dataset.variant}`);
  });
}

certVariantsView?.addEventListener("click", (e) => {
  const btn = e.target.closest(".variant-btn");
  if (btn) openSection(`cert${btn.dataset.variant}`);
});

raschVariantsView?.addEventListener("click", (e) => {
  const btn = e.target.closest(".variant-btn");
  if (!btn) return;
  openSection(RASCH_VARIANT_MODES[btn.dataset.variant]);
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
    goToQuestion(currentIndex - 1);
  }
});

nextBtn?.addEventListener("click", () => {
  if (currentIndex < activeQuestions.length - 1) {
    goToQuestion(currentIndex + 1);
  } else {
    requestFinish();
  }
});

flagBtn?.addEventListener("click", () => {
  if (!activeQuestions.length) return;
  const q = activeQuestions[currentIndex];
  flagged[q.id] = !flagged[q.id];
  saveDraft();
  render();
});

finishBtn?.addEventListener("click", requestFinish);

optContainer?.addEventListener("input", saveDraft);
optContainer?.addEventListener("change", saveDraft);

restartBtn?.addEventListener("click", () => {
  resultModal?.classList.add("hidden");
  openSection(currentMode);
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
    studentBadge.textContent = currentUser.name;
  }
  if (subjectSubtitle) subjectSubtitle.textContent = SUBJECT_SUBTITLES[currentUser.subject || "history"];
  logoutBtn?.classList.remove("hidden");
  loginModal?.classList.add("hidden");
  loginForm.reset();

  showDashboard();
  resumeDraft();
});

function logout() {
  stopTimer();
  deactivateExamLock();
  currentUser = null;
  answers = {};
  flagged = {};
  currentIndex = 0;
  if (studentBadge) studentBadge.textContent = "Mehmon";
  if (subjectSubtitle) subjectSubtitle.textContent = "Fanlardan tayyorlov portali";
  logoutBtn.classList.add("hidden");
  resultModal?.classList.add("hidden");
  hideAllViews();
  loginModal?.classList.remove("hidden");
}

logoutBtn?.addEventListener("click", () => leaveExam(logout));
