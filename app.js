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

// 15 ta o'quvchi + admin uchun individual login va parollar (parol: leo123)
const ALLOWED_USERS = [
  { login: "islomjon", password: "leo123", name: "Muhammadjonov Islomjon" },
  { login: "temurmalik", password: "leo123", name: "Sharifjonov Temurmalik" },
  { login: "maxsudjon", password: "leo123", name: "Mahmudjonov Maxsudjon" },
  { login: "shohruh", password: "leo123", name: "Zokirjonov Shohruh" },
  { login: "muhammadali", password: "leo123", name: "Mirzaabdullayev Muhammadali" },
  { login: "doniyor", password: "leo123", name: "Rahimjonov Doniyor" },
  { login: "bahromjon", password: "leo123", name: "Azimjonov Bahromjon" },
  { login: "asadbek", password: "leo123", name: "Xolmirzayev Asadbek" },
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
  closedMax: 32,
  matchingMax: 3,
  openMax: 20,
  get totalMax() {
    return this.closedMax + this.matchingMax + this.openMax;
  },
};

const CLOSED_KEYS = {
  1: "A", 2: "B", 3: "D", 4: "C", 5: "C", 6: "A", 7: "A", 8: "C",
  9: "A", 10: "D", 11: "D", 12: "B", 13: "D", 14: "A", 15: "B", 16: "A",
  17: "A", 18: "D", 19: "C", 20: "C", 21: "B", 22: "D", 23: "A", 24: "C",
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
  40: { a: ["moguliston"], b: ["ilonotdi darasi", "ilonotdi", "jizzax yaqinidagi ilonotdi darasi"] },
  41: { a: ["lindon jonson"], b: ["buyuk jamiyat"] },
  42: { a: ["ernazarbiy", "ernazar maqsutov", "ernazarbiy (ernazar maqsutov)"], b: ["yekaterina ii"] },
  43: { a: ["orenburg-toshkent temir yoli", "orenburg toshkent temir yoli"], b: ["nikolay ii"] },
  44: { a: ["vladimir"], b: ["avliyo sofiya ibodatxonasi", "ayo sofiya", "avliyo sofiya"] },
  45: { a: ["aleksandriya esxata"], b: ["spitaman"] },
};

// 1-variant.docx tartibiga moslashtirilgan kalitlar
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
  39: { a: ["mamun ibn mamun"], b: ["oltuntosh"] },
  40: { a: ["usmon xoja"], b: ["porso xojayev"] },
  41: { a: ["yazid ii"], b: ["said al-harashiy", "said al harashiy"] },
  42: { a: ["xojand"], b: ["qatvon"] },
  43: { a: ["skobelev"], b: ["n. veryovkin-roxalskiy", "veryovkin-roxalskiy", "n veryovkin roxalskiy", "veryovkin roxalskiy"] },
  44: { a: ["mirkomil mirsharopov"], b: ["maykop"] },
  45: { a: ["muqanna"], b: ["hamid olimjon"] },
};

// ATTESTATSIYA 1-VARIANT KALITLARI (1–35)
const ATTESTATION_KEYS = {
  1: "B", 2: "C", 3: "D", 4: "A", 5: "B", 6: "C", 7: "C", 8: "A", 9: "C", 10: "D",
  11: "C", 12: "B", 13: "C", 14: "B", 15: "D", 16: "C", 17: "B", 18: "A", 19: "D", 20: "B",
  21: "D", 22: "B", 23: "A", 24: "A", 25: "C", 26: "A", 27: "D", 28: "B", 29: "C", 30: "B",
  31: "A", 32: "A", 33: "D", 34: "D", 35: "A"
};

// ATTESTATSIYA 2-VARIANT KALITLARI (1–35)
const ATTESTATION_V2_KEYS = {
  1: "D", 2: "B", 3: "C", 4: "C", 5: "A", 6: "C", 7: "A", 8: "B", 9: "D", 10: "A",
  11: "A", 12: "D", 13: "B", 14: "D", 15: "A", 16: "B", 17: "C", 18: "A", 19: "B", 20: "C",
  21: "A", 22: "B", 23: "D", 24: "B", 25: "C", 26: "D", 27: "D", 28: "C", 29: "B", 30: "D",
  31: "B", 32: "A", 33: "C", 34: "C", 35: "A"
};

const questions = [
  { id: 1, section: "closed", topic: "Qadimgi dunyo", type: "single", text: "Makedoniyalik Aleksandr ahamoniylar shohi Doro III ustidan mil. avv. 331-yilda hal qiluvchi g'alaba qozongan jangni aniqlang.", options: ["A) Gavgamela jangi", "B) Granik jangi", "C) Iss jangi", "D) Marafon jangi"] },
  { id: 2, section: "closed", topic: "Qadimgi Rim", type: "single", text: "Qadimgi Rimga oid to‘g‘ri ma'lumotlarni aniqlang:<br>1) 12 ta mis lavhaga o‘yib yozilgan qonunlar forumga joylashtirilgan;<br>2) plebeylardan iborat qo‘shinlar Muqaddas tog‘ga ketib qolish bilan ogohlantirgan;<br>3) gladiatorlar janglari amfiteatrlarda bo'lib o'tgan;<br>4) patritsiylar 12 jadval qonunlarini qabul qilishga majbur bo‘lgan;<br>5) Rimning markaziy maydoni agora deb atalgan;<br>6) Odeon Rimning eng katta amfiteatri bo‘lgan.", options: ["A) 1, 2, 5, 6", "B) 1, 2, 3, 4", "C) 2, 3, 4, 6", "D) 1, 3, 4, 5"] },
  { id: 3, section: "closed", topic: "Tarixshunoslik", type: "single", text: "Qadimgi tarixchilar va ularning asarlari to‘g‘ri juftlangan javobni aniqlang.", options: ["A) Gerodot - \"Geografiya\"; Strabon - \"Tarix\"; Kvint Kursiy Ruf - \"Makedoniyalik Aleksandr tarixi\"", "B) Gerodot - \"Tarix\"; Strabon - \"Makedoniyalik Aleksandr tarixi\"; Kvint Kursiy Ruf - \"Geografiya\"", "C) Gerodot - \"Tarix\"; Strabon - \"Geografiya\"; Kvint Kursiy Ruf - \"Makedoniyalik Aleksandr tarixi\"", "D) Gerodot - \"Tarix\"; Strabon - \"Geografiya\"; Kvint Kursiy Ruf - \"Rim tarixi\""] },
  { id: 4, section: "closed", topic: "Xronologiya", type: "single", text: "Quyidagi voqealarni xronologik ketma-ketlikda joylashtiring:<br>1) Gavgamela jangi;<br>2) Utrext uniyasi;<br>3) Vladimirning xristianlikni qabul qildirishi;<br>4) Misrda mamluklar davlati;<br>5) Karlovits sulhi;<br>6) Otton I ning imperatorlik toji.", options: ["A) 1, 3, 6, 4, 2, 5", "B) 1, 6, 3, 2, 4, 5", "C) 1, 6, 3, 4, 2, 5", "D) 6, 1, 3, 4, 2, 5"] },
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
  { id: 26, section: "closed", topic: "Eyler-Venn", type: "single", image: "images/q26.png", text: "Quyida berilgan ma'lumotlarni tahlil qilib, Eyler-Venn diagrammasiga mos keladigan javobni toping (I - Shohrux, II - Mirzo Ulug'bek, III - umumiy jihatlar).", options: ["A) I-a, d, h; II-e, g, i; III-b, c, f", "B) I-a, d, h; II-b, e, g; III-c, f, i", "C) I-a, d, h; II-c, f, i; III-b, e, g", "D) I-a, d, f, h; II-b, e, g; III-c, i"] },
  { id: 27, section: "closed", topic: "Adabiyot va musiqa", type: "single", image: "images/q27.png", text: "Quyida berilgan yozuvchi va bastakorlar hamda ularning asarlari to‘g‘ri moslashtirilgan javobni toping.", options: ["A) 1-b, 2-d, 3-c, 4-e", "B) 1-d, 2-c, 3-e, 4-f", "C) 1-b, 2-c, 3-d, 4-e", "D) 1-b, 2-c, 3-d, 4-f"] },
  { id: 28, section: "closed", topic: "Xarita tahlili", type: "single", image: "images/q28.png", text: "1940-yil sentyabrda Yaponiya bilan \"Uchlar pakti\"ni imzolagan Yevropa davlatlari hududini xaritadan ko‘rsating.", options: ["A) 2, 4", "B) 2, 5", "C) 4, 5", "D) 2, 8"] },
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

// 1-variant.docx asosidagi to'liq Rasch / Mock test savollari (jadvallar bilan)
const RASCH_QUESTIONS = [
  { id: 1, section: "closed", topic: "Qadimgi Sharq", type: "single", text: "Hukmdor va u boshqargan davlat o‘zaro nomuvofiq berilgan javobni toping.", options: ["A) Xammurapi – Bobil podshosi", "B) Ashshurbanipal – Ossuriya podshosi", "C) Sargon I – Yangi Bobil podshosi", "D) Ramzes II – Misr fir’avni"] },
  {
    id: 2,
    section: "closed",
    topic: "Qadimgi Sharq hukmdorlari",
    type: "single",
    text: `Quyidagi hukmdorlarning faoliyati bilan bog‘liq ma’lumotlar to‘g‘ri ko‘rsatilgan javobni aniqlang:
    <table class="match-table">
      <tr><th>Hukmdorlar</th><th>Ma’lumotlar</th></tr>
      <tr><td><b>I.</b> Tutmos III</td><td><b>a)</b> tarixda “Misr Napoleoni” deb atalgan</td></tr>
      <tr><td><b>II.</b> Sargon I</td><td><b>b)</b> Akkad va Shumer shaharlarini o‘z hokimiyati ostida birlashtirgan</td></tr>
      <tr><td><b>III.</b> Xammurapi</td><td><b>c)</b> mil. avv. 1792–1750-yillarda hukmronlik qilgan</td></tr>
      <tr><td></td><td><b>d)</b> Falastin, Finikiya va Suriyani bo‘ysundirish yurishlarini davom ettirgan</td></tr>
      <tr><td></td><td><b>e)</b> qonunlari bilan tarixda nom qoldirgan</td></tr>
      <tr><td></td><td><b>f)</b> mil. avv. 2334–2279-yillarda hukmronlik qilgan</td></tr>
    </table>`,
    options: ["A) I – a, d; II – b, f; III – c", "B) I – b, f; II – d; III – c, e", "C) I – a, d; II – b, f; III – c, e", "D) I – a, d; II – b, f; III – e"]
  },
  { id: 3, section: "closed", topic: "Qadimgi Yevropa", type: "single", text: "Franklar, burgundlar kabi german qabilalari qatoriga kiruvchi qabilalarni aniqlang.", options: ["A) Langobardlar, vestgotlar", "B) Xunnlar, vestgotlar", "C) Langobardlar, slavyanlar", "D) Xunnlar, slavyanlar"] },
  {
    id: 4,
    section: "closed",
    topic: "Xronologiya",
    type: "single",
    text: `Quyidagi voqealarning to‘g‘ri xronologik ketma-ketligini aniqlang:<br>
    1) Xitoyda Gomindan partiyasi tuzildi;<br>
    2) Rossiyada birinchi inqilob boshlandi;<br>
    3) Birinchi jahon urushi boshlandi;<br>
    4) Xitoyda Sinxay inqilobi boshlandi;<br>
    5) Xitoyda “Ikkinchi inqilob” bo‘ldi;<br>
    6) Eronda Muhammad Alishoh taxtdan tushirildi.`,
    options: ["A) 6, 2, 4, 1, 5, 3", "B) 2, 6, 1, 4, 5, 3", "C) 2, 4, 6, 1, 5, 3", "D) 2, 6, 4, 1, 5, 3"]
  },
  {
    id: 5,
    section: "closed",
    topic: "Iqtisodiy atamalar",
    type: "single",
    text: `Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping:
    <table class="match-table">
      <tr><th>Atamalar</th><th>Izohlar</th></tr>
      <tr><td><b>I.</b> Iqtisodiy kon’yunktura</td><td><b>a)</b> mahsulot, xizmat yoki kapitalni o‘z mamlakatidan tashqariga chiqarish</td></tr>
      <tr><td><b>II.</b> Subsidiya</td><td><b>b)</b> qimmatli qog‘ozlar, tovarlar, xomashyo, qimmatbaho metallar va valyutalar kabi aktivlarni sotish va sotib olish mumkin bo‘lgan savdo maydonchasi</td></tr>
      <tr><td><b>III.</b> Investitsiya</td><td><b>c)</b> pul harakati, foiz stavkalari, valyuta kursi, ish haqi, ishlab chiqarish va iste’mol dinamikasi bilan tavsiflanuvchi iqtisodiyot holati</td></tr>
      <tr><td><b>IV.</b> Eksport</td><td><b>d)</b> milliy valyutaning amaldagi kurs bo‘yicha boshqa xorijiy valyutalarga erkin va cheklanmagan miqdorda almashtirilishi</td></tr>
      <tr><td><b>V.</b> Konvertatsiya</td><td><b>e)</b> davlat yoki muassasa tomonidan boshqa davlat, muassasa, shaxsga ko‘rsatiladigan moliyaviy yoki moddiy yordam</td></tr>
      <tr><td></td><td><b>f)</b> ma’lum xarajatlarni qoplash uchun qaytarib bermaslik sharti bilan beriladigan pul mablag‘i</td></tr>
      <tr><td></td><td><b>g)</b> iqtisodiyotning biron-bir sohasiga uzoq muddatli kapital kiritish</td></tr>
    </table>`,
    options: ["A) I – c, II – e, III – g, IV – f, V – d", "B) I – c, II – e, III – f, IV – b, V – a", "C) I – b, II – c, III – d, IV – a, V – g", "D) I – c, II – e, III – g, IV – a, V – d"]
  },
  {
    id: 6,
    section: "closed",
    topic: "Siyosiy atamalar",
    type: "single",
    text: `Quyida berilgan atamalar va ularning izohi to‘g‘ri moslashtirilgan javobni toping:
    <table class="match-table">
      <tr><th>Atamalar</th><th>Izohlar</th></tr>
      <tr><td><b>I)</b> Anarxizm</td><td><b>a)</b> urushda ko‘rilgan zararni qoplash uchun yengilgan davlat tomonidan g‘olib davlatga to‘lanadigan tovon</td></tr>
      <tr><td><b>II)</b> Avtarkiya</td><td><b>b)</b> ajralib chiqishga intilish; ittifoqchilardan birining ularning roziligisiz dushman bilan bitim tuzishi</td></tr>
      <tr><td><b>III)</b> Separatizm</td><td><b>c)</b> har qanday hokimiyat va davlat tuzumini rad etuvchi ta’limot</td></tr>
      <tr><td><b>IV)</b> Rezervatsiya</td><td><b>d)</b> xalqaro muammolarni hal qilishda ishtirok etishdan bosh tortish siyosati</td></tr>
      <tr><td><b>V)</b> Segregatsiya</td><td><b>e)</b> aholini majburan irqiy guruhlarga bo‘lish</td></tr>
      <tr><td></td><td><b>f)</b> o‘z-o‘zini ta’minlashga asoslangan, tashqi iqtisodiy aloqalardan uzilgan biqiq xo‘jalik siyosati</td></tr>
      <tr><td></td><td><b>g)</b> tub joy aholisining omon qolgan qismini zo‘rlab joylashtirish uchun ajratilgan hudud</td></tr>
    </table>`,
    options: ["A) I – c, II – d, III – b, IV – f, V – g", "B) I – c, II – f, III – b, IV – g, V – e", "C) I – c, II – f, III – d, IV – g, V – e", "D) I – a, II – f, III – d, IV – c, V – g"]
  },
  { id: 7, section: "closed", topic: "Yangi tarix", type: "single", text: "Tarixiy shaxsni aniqlang. Tokugava sulolasining oxirgi syoguni uning foydasiga hokimiyatdan voz kechdi; uning hukmronligi rasman “Meydzi” – ma’rifatli boshqaruv deb ataldi; shu davrda Yaponiyada modernizatsiya boshlandi.", options: ["A) Tokugava Yosinobu", "B) Komey", "C) Taysyo", "D) Mutsuxito"] },
  { id: 8, section: "closed", topic: "XX asr tarixi", type: "single", text: "Tarixiy shaxsni aniqlang. Bu sarkarda o‘ttiz yildan ortiq hokimiyatda turdi; Potsdam konferensiyasi uning hukumatini fashistik davlatlar yordamida hokimiyatga kelgani uchun qoraladi; shu sababli mamlakati BMTga qabul qilinmay, yakkalanib qoldi.", options: ["A) Antoniu Salazar", "B) Fransisko Franko", "C) Benito Mussolini", "D) Xuan Karlos I"] },
  { id: 9, section: "closed", topic: "O'rta asrlar", type: "single", text: "Tarixiy davlatni aniqlang. Bu davlat hukmdori turkman va qipchoqlarni bo‘ysundirgan, Sirdaryo etaklari va Mang‘ishloq yarimorolini egallagan; uning vorislari Elarslon, Sultonshoh va Takash bu siyosatni davom ettirgan.", options: ["A) Qoraxoniylar davlati", "B) Saljuqiylar davlati", "C) G‘aznaviylar davlati", "D) Xorazmshohlar (Anushteginiylar) davlati"] },
  { id: 10, section: "closed", topic: "Yevropa tarixi", type: "single", text: "Tarixiy davlatni aniqlang. 1834-yilda bu davlat boshchiligida bojxona ittifoqi (Zollverein) tuzildi; 1848-yilda poytaxtida barrikada janglari bo‘ldi; 1849-yilda uning qiroliga Frankfurt parlamenti imperator tojini taklif qildi.", options: ["A) Avstriya", "B) Bavariya", "C) Prussiya", "D) Sardiniya qirolligi"] },
  { id: 11, section: "closed", topic: "Turkiston tarixi", type: "single", text: "1886-yilda tasdiqlangan “Turkiston o‘lkasini idora qilish to‘g‘risidagi nizom” haqida to‘g‘ri hukmni aniqlang.", options: ["A) Zarafshon okrugi Farg‘ona viloyati tarkibiga kiritildi", "B) Turkiston yerlari, o‘rmonlari va yerosti qazilma boyliklari davlat mulki deb e’lon qilindi", "C) Qurama uyezdining nomi Xo‘jand uyezdi deb o‘zgartirildi", "D) nizomni imperator Aleksandr II tasdiqladi"] },
  { id: 12, section: "closed", topic: "Xronologiya", type: "single", text: "XIX asrda sodir bo‘lgan voqeani aniqlang.", options: ["A) Imomqulixon Toshkentni qozoqlardan ozod etdi", "B) Kebekxon pul islohotini o‘tkazdi", "C) Avliyootada Rossiyadan kelgan dehqonlarning birinchi manzilgohi paydo bo‘ldi", "D) Mahmud Torobiy qo‘zg‘oloni bo‘ldi"] },
  { id: 13, section: "closed", topic: "Mustaqil O'zbekiston", type: "single", text: "O‘zbekiston Respublikasi qachon BMTga a’zo bo‘ldi?", options: ["A) 1992-yil 2-martda", "B) 1991-yil 31-avgustda", "C) 1992-yil 8-dekabrda", "D) 2001-yil 15-iyunda"] },
  {
    id: 14,
    section: "closed",
    topic: "Xronologiya",
    type: "single",
    text: `Quyidagi voqealarning xronologik ketma-ketligini aniqlang:<br>
    1) Buxoroda shayboniylar sulolasi faoliyati tugab, hokimiyat ashtarxoniylarga o‘tdi;<br>
    2) Iskandarxon Buxoro xonligi taxtiga o‘tirdi;<br>
    3) Panipat jangidan so‘ng Boburiylar davlati tashkil topdi;<br>
    4) Abdullaxon II vafotidan so‘ng Abdulmo‘minxon taxtga o‘tirdi;<br>
    5) Ivan Grozniy Hojitarxon (Astraxan) xonligini bosib oldi;<br>
    6) Bobur Samarqandni uchinchi marta qo‘lga kiritdi.`,
    options: ["A) 6, 3, 5, 2, 4, 1", "B) 6, 3, 2, 5, 4, 1", "C) 3, 6, 5, 2, 4, 1", "D) 6, 5, 3, 2, 1, 4"]
  },
  { id: 15, section: "closed", topic: "Xalqaro munosabatlar", type: "single", text: "Birinchi jahon urushidan keyin Millatlar Ligasi mandati bilan berilgan hududlar to‘g‘ri juftlangan javobni aniqlang.", options: ["A) Suriya va Livan – Buyuk Britaniya; Iroq – Fransiya", "B) Suriya va Livan – Fransiya; Iroq – Buyuk Britaniya", "C) Livan – Italiya; Iroq – Buyuk Britaniya", "D) Suriya – Fransiya; Iroq – Italiya"] },
  { id: 16, section: "closed", topic: "Madaniyat", type: "single", text: "XVII–XVIII asrlarda Xivada ijod qilgan usta xattotlar to‘g‘ri berilgan javobni aniqlang.", options: ["A) Muhammad Yusuf Roziy, Unsuriy, Farruxiy", "B) Muhammad Yusuf Roziy, Bobojon Sanoiy, Muhammad Rizo Oxund", "C) Bobojon Sanoiy, Hamadoniy, Utbiy", "D) Manuchehriy, Gardiziy, Muhammad Rizo Oxund"] },
  { id: 17, section: "closed", topic: "Turkiston tarixi", type: "single", text: "1868-yilda Urgut aholisining qarshiligini bostirish uchun K. P. Kaufman qo‘shin bilan yuborgan generalni aniqlang.", options: ["A) Chernyayev", "B) Abramov", "C) Romanovskiy", "D) Perovskiy"] },
  { id: 18, section: "closed", topic: "Xonliklar tarixi", type: "single", text: "Sherg‘oziyxon (1715–1727) davrida parokandaligi, ayniqsa, yaqqol namoyon bo‘lgan davlatni aniqlang.", options: ["A) Buxoro xonligi", "B) Qo‘qon xonligi", "C) Qozoq xonligi", "D) Xiva xonligi"] },
  { id: 19, section: "closed", topic: "Qadimgi Rim", type: "single", text: "Qadimgi Rimda savdo-sotiq va yig‘inlar o‘tkazilgan, 12 jadval qonunlari joylashtirilgan markaziy maydon qanday nomlangan?", options: ["A) forum", "B) agora", "C) akropol", "D) kolizey"] },
  {
    id: 20,
    section: "closed",
    topic: "Sanoat inqilobi",
    type: "single",
    text: `Quyida berilgan ixtirochilar va ularning ixtirolari to‘g‘ri moslashtirilgan javobni toping:
    <table class="match-table">
      <tr><th>Ixtirochilar</th><th>Ixtirolar</th></tr>
      <tr><td><b>1)</b> Jon Key</td><td><b>a)</b> 1733-yilda to‘quv dastgohini ixtiro qilgan</td></tr>
      <tr><td><b>2)</b> J. Xargrivs</td><td><b>b)</b> 1765-yilda bir yo‘la 15–18 yigirgich ishlaydigan “Jenni” mexanik urchug‘ini ixtiro qilgan</td></tr>
      <tr><td><b>3)</b> J. Uatt</td><td><b>c)</b> 1785-yilda mexanik to‘quv dastgohini yaratgan</td></tr>
      <tr><td><b>4)</b> R. Arkrayt</td><td><b>d)</b> bug‘ mashinasini yaratgan (1769, takomillashgani 1784)</td></tr>
      <tr><td></td><td><b>e)</b> 1769-yilda suv yigiruv mashinasiga patent olgan, “fabrikalar otasi”</td></tr>
      <tr><td></td><td><b>f)</b> 1767-yilda suv g‘ildiragi bilan harakatga keltiriladigan mashina yaratgan</td></tr>
    </table>`,
    options: ["A) 1 – f, 2 – b, 3 – c, 4 – e", "B) 1 – a, 2 – b, 3 – d, 4 – f", "C) 1 – a, 2 – b, 3 – d, 4 – e", "D) 1 – a, 2 – e, 3 – c, 4 – b"]
  },
  { id: 21, section: "closed", topic: "Yangi tarix", type: "single", text: "1603-yilda qirolicha Yelizaveta I ning o‘limi bilan Angliyada qaysi sulola hukmronligi yakun topgan?", options: ["A) Styuartlar", "B) Tyudorlar", "C) Plantagenetlar", "D) Lankasterlar"] },
  { id: 22, section: "closed", topic: "Buyuk geografik kashfiyotlar", type: "single", text: "1498-yilda Vasko da Gama ekspeditsiyasiga Hindistonning Kalikut portiga yetib kelishda yordam bergan arab dengizchisini aniqlang.", options: ["A) Bartolomeu Diash", "B) Amerigo Vespuchchi", "C) Fernan Magellan", "D) Ahmad ibn Majid"] },
  {
    id: 23,
    section: "closed",
    topic: "Shaxslar va davlatlar",
    type: "single",
    text: `Tarixiy shaxs va uning faoliyati o‘zaro mos berilgan qatorlarni aniqlang:
    <table class="match-table">
      <tr><th>№</th><th>Shaxs</th><th>Faoliyat</th></tr>
      <tr><td><b>1</b></td><td>Alptegin</td><td>G‘azna va Kobul viloyatlarini mustaqil idora etishga intilib, G‘aznaviylar davlatiga asos solgan</td></tr>
      <tr><td><b>2</b></td><td>Xammurapi</td><td>Ossuriya podsholigiga asos solgan</td></tr>
      <tr><td><b>3</b></td><td>Chandragupta I</td><td>guptalar sulolasiga asos solgan</td></tr>
      <tr><td><b>4</b></td><td>Qutbiddin Oybek</td><td>Dehli sultonligiga asos solgan</td></tr>
      <tr><td><b>5</b></td><td>Odoakr</td><td>Vizantiya imperiyasiga asos solgan</td></tr>
      <tr><td><b>6</b></td><td>Navuxodonosor II</td><td>uning davrida Yangi Bobil podsholigi ravnaq cho‘qqisiga erishgan</td></tr>
      <tr><td><b>7</b></td><td>Sarduri I</td><td>Urartu davlatiga asos solgan</td></tr>
    </table>`,
    options: ["A) 1, 2, 3, 4, 6", "B) 1, 3, 5, 6, 7", "C) 2, 3, 4, 6, 7", "D) 1, 3, 4, 6, 7"]
  },
  { id: 24, section: "closed", topic: "Buxoro xonligi", type: "single", text: "Buxoro xonligida yer egaligining qaysi shakli davlatdan yer sotib olish orqali qaror topgan?", options: ["A) Mulki xolis", "B) Suyurg‘ol", "C) Vaqf", "D) Amlok"] },
  { id: 25, section: "closed", topic: "Buxoro xonligi", type: "single", text: "Buxoro xonligida xonning shaxsan o‘ziga tegishli “mulki xos” yerlaridan olingan daromad nimaga sarflangan?", options: ["A) qo‘shinni saqlash va qurol-yarog‘ xarajatlariga", "B) xonning xarajatlariga hamda vaqflarga xayr-ehson uchun", "C) davlat xazinasiga xiroj sifatida", "D) sug‘orish inshootlari qurilishiga"] },
  { id: 26, section: "closed", topic: "Tarixiy shaxs", type: "single", text: "Tarixiy shaxsni aniqlang. Ikkinchi jahon urushi qatnashchisi bo‘lgan bu arbob 1949–1950-yillarda Yozuvchilar uyushmasi raisi bo‘lgan. U “Bo‘rondan kuchli”, “Qudratli to‘lqin”, “G‘oliblar” romanlari muallifi. 1950-yilda Oliy Kengash Rayosati raisi, 1959-yildan umrining oxirigacha O‘zbekiston KP MK birinchi kotibi bo‘lgan. Toshkent metropoliteni uning tashabbusi bilan qurilgan.", options: ["A) Usmon Yusupov", "B) Amin Niyozov", "C) Sharof Rashidov", "D) Inomjon Usmonxo‘jayev"] },
  {
    id: 27,
    section: "closed",
    topic: "Sovet davri",
    type: "single",
    text: `Turkistonda o‘tkazilgan yer-suv islohotining birinchi bosqichi nimalarga qaratilgan edi?<br>
    1) boy-quloq xo‘jaliklarini tugatish va ko‘chmanchi aholini o‘troq holatga o‘tkazishga;<br>
    2) vaqf yerlarini diniy muassasalarga qaytarib berishga;<br>
    3) katta yer egaligini yo‘qotib, yerlarni yersiz va kam yerli dehqonlar, batraklar, chorakorlar o‘rtasida mehnat normalari bo‘yicha taqsimlashga;<br>
    4) dehqon xo‘jaliklarini kolxozlarga birlashtirishga;<br>
    5) Rossiya imperiyasi mustamlakachilik siyosatining ayrim sarqitlarini tugatishga;<br>
    6) diniy yetakchilarning ta’sirini kuchaytirishga.`,
    options: ["A) 1, 3, 5", "B) 1, 2, 3", "C) 3, 4, 5", "D) 1, 5, 6"]
  },
  { id: 28, section: "closed", topic: "Madaniyat", type: "single", text: "BMT binosi peshtoqiga yozilgan “Odam bolalari ibtidoda bir gavhardan bino bo‘lganligi tufayli yaxlit bir vujud kabidirlar...” degan so‘zlar muallifi va asarini aniqlang.", options: ["A) Jaloliddin Rumiy – “Masnaviyi ma’naviy”", "B) Amir Xusrav Dehlaviy – “Xamsa”", "C) Yusuf Xos Hojib – “Qutadg‘u bilig”", "D) Sa’diy Sheroziy – “Guliston”"] },
  {
    id: 29,
    section: "closed",
    topic: "Adabiyot",
    type: "single",
    text: `Quyida berilgan mualliflar va ularning asarlari to‘g‘ri moslashtirilgan javobni toping:
    <table class="match-table">
      <tr><th>Mualliflar</th><th>Asarlar</th></tr>
      <tr><td><b>1)</b> Kibriyo Qahhorova</td><td><b>a)</b> “Olchazor”</td></tr>
      <tr><td><b>2)</b> Piter Abrahams</td><td><b>b)</b> “Bolalik”</td></tr>
      <tr><td><b>3)</b> L. Tolstoy</td><td><b>c)</b> “Chorak asr hamnafas”</td></tr>
      <tr><td><b>4)</b> A. Chexov</td><td><b>d)</b> “Qabrdagi gulchambar”</td></tr>
      <tr><td></td><td><b>e)</b> “Dengiz bo‘risi”</td></tr>
      <tr><td></td><td><b>f)</b> “Oqqush ko‘li”</td></tr>
    </table>`,
    options: ["A) 1 – c, 2 – f, 3 – e, 4 – a", "B) 1 – c, 2 – d, 3 – b, 4 – a", "C) 1 – e, 2 – d, 3 – b, 4 – f", "D) 1 – c, 2 – d, 3 – e, 4 – f"]
  },
  {
    id: 30,
    section: "closed",
    topic: "Allomalar",
    type: "single",
    text: `Quyida berilgan mualliflar va ularning asarlari to‘g‘ri moslashtirilgan javobni toping:
    <table class="match-table">
      <tr><th>Allomalar</th><th>Asarlar</th></tr>
      <tr><td><b>1)</b> Hakim at-Termiziy</td><td><b>a)</b> “Kitob haqiqat al-odamiya”</td></tr>
      <tr><td><b>2)</b> Mahmud Zamaxshariy</td><td><b>b)</b> “Vorislik huquqi ilmi bo‘yicha mashq”</td></tr>
      <tr><td><b>3)</b> Abu Ali ibn Sino</td><td><b>c)</b> “Risolatun fi taqsim al-mavjudot”</td></tr>
      <tr><td><b>4)</b> Abu Nasr Forobiy</td><td><b>d)</b> “Fozil odamlar shahri”</td></tr>
      <tr><td></td><td><b>e)</b> “Saydana”</td></tr>
      <tr><td></td><td><b>f)</b> “Ihyou ulumid-din”</td></tr>
    </table>`,
    options: ["A) 1 – a, 2 – b, 3 – c, 4 – d", "B) 1 – a, 2 – b, 3 – e, 4 – c", "C) 1 – f, 2 – b, 3 – c, 4 – d", "D) 1 – a, 2 – d, 3 – e, 4 – c"]
  },
  {
    id: 31,
    section: "closed",
    topic: "Jahon adabiyoti",
    type: "single",
    text: `Quyida berilgan mualliflar va ularning asarlari to‘g‘ri moslashtirilgan javobni toping:
    <table class="match-table">
      <tr><th>Mualliflar</th><th>Asarlar</th></tr>
      <tr><td><b>1)</b> Jek London</td><td><b>a)</b> “Mayor Barbara”</td></tr>
      <tr><td><b>2)</b> Viktor Gyugo</td><td><b>b)</b> “Don Kixot”</td></tr>
      <tr><td><b>3)</b> Bernard Shou</td><td><b>c)</b> “Kapitan Grant bolalari”</td></tr>
      <tr><td><b>4)</b> Jyul Vern</td><td><b>d)</b> “Dengiz bo‘risi”</td></tr>
      <tr><td></td><td><b>e)</b> “Dahshatli yil”</td></tr>
      <tr><td></td><td><b>f)</b> “Romeo va Julyetta”</td></tr>
    </table>`,
    options: ["A) 1 – d, 2 – e, 3 – a, 4 – c", "B) 1 – d, 2 – e, 3 – c, 4 – b", "C) 1 – e, 2 – a, 3 – b, 4 – c", "D) 1 – d, 2 – e, 3 – a, 4 – b"]
  },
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

// ATTESTATSIYA 1-VARIANT (35 ta to'liq savol)
const ATTESTATION_QUESTIONS = [
  { id: 1, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "O‘zaro moslikni aniqlang.<br>1. Xlodvig<br>2. Karl Martell<br>3. Buyuk Karl<br><br>a) Yetti kun davom etgan Puate jangida arablarning hujumini to‘xtatgan.<br>b) Rim zodagonlarining isyoni davrida papa Lev III ni himoya qilib, imperator deb e’lon qilingan.<br>c) Frank qabilalarini birlashtirib, qirollikka asos solgan va xristianlikni qabul qilgan.<br>d) Fransiyada Kapetinglar sulolasiga asos solgan.<br>e) Angliyada Qizil va Oq gullar urushi davrida taxt uchun kurashgan.", options: ["A) 1-c, 2-b, 3-a", "B) 1-c, 2-a, 3-b", "C) 1-a, 2-c, 3-b", "D) 1-b, 2-a, 3-c"] },
  { id: 2, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Quyidagi asarlardan Muhammad ibn Muso al-Xorazmiyga tegishlilarini aniqlang.<br>1) «Kitob at-tafhim»;<br>2) «Usturlob yordamida azimutni aniqlash haqida kitob»;<br>3) «Yetti iqlimni hisoblash haqida»;<br>4) «Usturlob bilan ishlash haqida kitob»;<br>5) «Saydana»;<br>6) «Hisob al-hind».", options: ["A) 1, 4, 6", "B) 3, 4, 6", "C) 2, 4, 6", "D) 2, 4, 5"] },
  { id: 3, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Quyidagi voqealarni xronologik ketma-ketlikda belgilang.<br>1) Buxoro Xalq Sovet Respublikasi e’lon qilindi;<br>2) Turkiston ASSR tashkil topdi;<br>3) O‘zbekiston SSR tashkil etilganligi to‘g‘risida deklaratsiya imzolandi;<br>4) Xorazm Xalq Sovet Respublikasi tashkil etildi.", options: ["A) 2, 4, 3, 1", "B) 2, 1, 4, 3", "C) 4, 2, 1, 3", "D) 2, 4, 1, 3"] },
  { id: 4, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Miloddan avvalgi 621-yilda Afinada xalq boshqaruvini bekor qilgan, «siyoh qolib qon bilan yozilgan» deb ta’riflangan qonunlarni kim yaratgan?", options: ["A) Drakont", "B) Likurg", "C) Kleysfen", "D) Pisistrat"] },
  { id: 5, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Ispaniyada 1936-1939-yillardagi fuqarolar urushi qanday oqibat bilan yakunlandi?", options: ["A) Hokimiyat monarxiyaga qaytarilib, Ispaniyada konstitutsiyaviy qirollik tiklandi", "B) Falangistlar g‘alaba qozonib, Franko rejimi o‘rnatildi va u mamlakatni yana o‘ttiz yil boshqardi", "C) Respublikachilar g‘alaba qozonib, Germaniya va Italiya qo‘shinlari mamlakatdan chiqarildi", "D) Mamlakat SSSR yordamida sotsialistik respublikaga aylantirildi"] },
  { id: 6, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Ismoil Somoniyning Safforiylar davlatiga barham berishi natijasida qanday o‘zgarish yuz berdi?", options: ["A) Akasi Nasr I mag‘lub etilib, butun Movarounnahr yagona hokimiyat ostida birlashtirildi", "B) Xorazm Somoniylar davlatiga qo‘shib olinib, Urganch yangi poytaxt deb e’lon qilindi", "C) Butun Movarounnahr va Xuroson yagona davlat tarkibida birlashtirilib, Buxoro poytaxtga aylantirildi", "D) Taroz shahri zabt etilib, dashtliklarga qaqshatqich zarba berildi va davlat chegaralari shimolga kengaydi"] },
  { id: 7, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Fransiya prezidenti Jak Shirak hukumati o‘tkazgan islohotlarni aniqlang.<br>1) Ish haftasi 35 soatgacha qisqartirildi;<br>2) Tashqi siyosatda yagona Yevropani vujudga keltirish siyosati davom ettirildi;<br>3) Milliylashtirilgan korxonalar egalariga qaytarila boshlandi;<br>4) Yirik banklar va sanoat guruhlari milliylashtirildi;<br>5) Immigratsiya cheklandi;<br>6) Yirik sarmoyadorlarga solinadigan soliqlar kamaytirildi.", options: ["A) 1, 2, 5, 6", "B) 1, 2, 3, 5", "C) 2, 3, 5, 6", "D) 1, 2, 3, 6"] },
  { id: 8, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Lamansh ostidagi Yevrotunnel ochilgan 1994-yilda Fransiya prezidenti kim edi?", options: ["A) Fransua Mitteran", "B) Valeri Jiskar d’Esten", "C) Jorj Pompidu", "D) Jak Shirak"] },
  { id: 9, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Quyidagilar orasidan nomuvofiqlikka yo‘l qo‘yilgan javobni aniqlang.", options: ["A) Mahmud Chag‘miniy - «Mulaxxas fi-l-hay’a»", "B) Abu Nasr Forobiy - «As-siyosat al-madaniyya»", "C) Nizomulmulk - «Qutadg‘u bilig»", "D) Istaxriy - «Kitob masolik va-l-mamolik»"] },
  { id: 10, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Mirzo Ulug‘bek davrida Samarqandda faoliyat yuritgan olimlar va ularning faoliyatini o‘zaro moslashtiring.<br>1. Ali Qushchi | 2. G‘iyosiddin Jamshid | 3. Muhammad Havofiy | 4. Iso Usturlobiy<br><br>a) 1473-yilda Istanbulga borib, rasadxona qurgan.<br>b) Rasadxonada Sharqdagi eng katta astronomik o‘lchov asbobi - ulkan sekstantni o‘rnatishda yordam bergan.<br>c) Ulug‘bek madrasasining birinchi mudarrisi bo‘lgan.<br>d) Rasadxona uchun astronomik o‘lchov asboblarini yasagan usta.<br>e) Mahmud Chag‘miniyning «Mulaxxas» asariga sharh yozgan.", options: ["A) 1-c, 2-b, 3-a, 4-d", "B) 1-a, 2-d, 3-c, 4-b", "C) 1-b, 2-a, 3-c, 4-d", "D) 1-a, 2-b, 3-c, 4-d"] },
  { id: 11, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Portugaliyada 1974-yilda diktatura tuzumi ag‘darilgach, hokimiyatga kelgan Milliy qutqaruv kengashiga kim boshchilik qildi?", options: ["A) Mariu Suaresh", "B) Antonio Eanish", "C) Antonio de Spinola", "D) Marselu Kaetanu"] },
  {
    id: 12,
    section: "closed",
    topic: "Attestatsiya 1-variant",
    type: "single",
    text: `Quyidagi jadvaldan shaxs va uning faoliyati to‘g‘ri berilgan qatorlarni toping:
    <table class="match-table">
      <tr><th>№</th><th>Shaxs</th><th>Faoliyati</th></tr>
      <tr><td>1</td><td>Spartak</td><td>Kapuyadagi gladiatorlik maktabidan qochib, Vezuviy tog‘idagi qoyaga chiqib olgan frakiyalik qul</td></tr>
      <tr><td>2</td><td>Sezar</td><td>Mil. avv. 71-yilda Spartak qo‘shinini mag‘lub etgan Rim sarkardasi</td></tr>
      <tr><td>3</td><td>Krass</td><td>Galliyadagi zafarli urushdan so‘ng Rubikon daryosidan kechib o‘tgan</td></tr>
      <tr><td>4</td><td>Pompey</td><td>Krass halok bo‘lgach, hokimiyat uchun Sezarning asosiy raqibiga aylangan</td></tr>
      <tr><td>5</td><td>Solon</td><td>Qarzdorlarni qul qilishni bekor qilgan Afina hukmdori</td></tr>
      <tr><td>6</td><td>Perikl</td><td>Mil. avv. 594-yilda Afinada aristokratiya o‘rniga demokratiyani joriy etgan</td></tr>
    </table>`,
    options: ["A) 1, 5, 6", "B) 1, 4, 5", "C) 2, 4, 5", "D) 1, 4, 6"]
  },
  {
    id: 13,
    section: "closed",
    topic: "Attestatsiya 1-variant",
    type: "single",
    text: `Saljuqiylar va g‘aznaviylar davriga oid jadvalni tahlil qilib, sabab va natija to‘g‘ri berilgan qatorlarni aniqlang:
    <table class="match-table">
      <tr><th>№</th><th>SABAB</th><th>NATIJA</th></tr>
      <tr><td>1</td><td>1055-yilda xalifa al-Qoim To‘g‘rulbekni tan olib, uning nomiga xutba o‘qitdi</td><td>Bog‘dod xalifaligi g‘aznaviylarga qaram bo‘lib qoldi</td></tr>
      <tr><td>2</td><td>Muhammad Shayboniyxon Movarounnahrni bosib oldi</td><td>Eron safaviylar davlatiga xavf tug‘ildi</td></tr>
      <tr><td>3</td><td>Salohiddin Ayyubiy 1187-yilda Quddusni egalladi</td><td>Birinchi salib yurishi boshlandi</td></tr>
      <tr><td>4</td><td>1071-yilda Manskert jangida saljuqiylar g‘alaba qozondi</td><td>Kichik Osiyoga turklarning kirib kelishi kuchaydi</td></tr>
      <tr><td>5</td><td>Dandanaqon jangida Ma’sud G‘aznaviy mag‘lubiyatga uchradi</td><td>Xurosonda saljuqiylar hukmronligi o‘rnatilib, To‘g‘rulbek hukmdor deb tan olindi</td></tr>
      <tr><td>6</td><td>1017-yilda Xorazmshoh Ma’mun II saroy fitnasi tufayli o‘ldirildi</td><td>Mahmud G‘aznaviy Xorazmni bosib olib, Oltintoshni noib qildi</td></tr>
    </table>`,
    options: ["A) 1, 2, 4, 6", "B) 1, 4, 5, 6", "C) 2, 4, 5, 6", "D) 1, 2, 5, 6"]
  },
  { id: 14, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Nuqtalar o‘rnida tushirib qoldirilgan shahar nomlarini aniqlang.<br>Chernyayev qo‘shinlari 1864-yilda 1. ______ ni, 1865-yilda 2. ______ ni, general Kaufman esa 1868-yilda 3. ______ ni egalladi.", options: ["A) 1 - Chimkent, 2 - Toshkent, 3 - Buxoro", "B) 1 - Chimkent, 2 - Toshkent, 3 - Samarqand", "C) 1 - Chimkent, 2 - Jizzax, 3 - Samarqand", "D) 1 - Toshkent, 2 - Chimkent, 3 - Samarqand"] },
  { id: 15, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Quyidagi ma’lumotlarni tahlil qilib, Eyler-Venn diagrammasiga mos keladigan javoblarni aniqlang (I - Somoniylar, II - Safforiylar, III - Umumiy).<br>a) Davlat poytaxti Buxoro shahri bo‘lgan;<br>b) Hukmdoriga Bog‘dod xalifasi al-Mu’tazid tomonidan hukmdorlik yorlig‘i yoki farmoni yuborilgan;<br>c) Davlatiga Ismoil Somoniy tomonidan barham berilgan;<br>d) Movarounnahrda hokimiyat Nasr I qo‘liga o‘tgach vujudga kelgan;<br>e) Xuroson hududini o‘z tarkibiga olgan;<br>f) Nasr I davrida Xurosonni boshqargan.", options: ["A) I - a, f; II - c, d; III - b, e", "B) I - d, e; II - c, f; III - a, b", "C) I - a, d; II - e, f; III - b, c", "D) I - a, d; II - c, f; III - b, e"] },
  { id: 16, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Amir Temur davrida viloyat, tuman va shaharlarda moliya ishlarini yurituvchi uchta vazirning vazifalariga KIRMAYDIGAN faoliyatni aniqlang.", options: ["A) Soliqlardan tushgan mablag‘larni navkarlar o‘rtasida taqsimlash", "B) Egasiz mulklarni boshqarish", "C) Sug‘orish inshootlarini qurish va suv taqsimotini nazorat qilish", "D) Xiroj miqdorini belgilash va uni yig‘ish"] },
  { id: 17, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Qadimgi sivilizatsiyalar va ularga oid ma’lumotlarni o‘zaro moslashtiring.<br>1. Misr | 2. Mesopotamiya | 3. Xitoy | 4. Hindiston<br><br>a) Fir’avn Tutmos III davrida Suriya, Falastin va Finikiya bosib olingan.<br>b) Mil. avv. XIII asrda Ramzes II davrida Xettlar bilan Kadesh jangi bo‘lgan.<br>c) Mil. avv. 525-yilda Fors podshosi Kambiz II tomonidan bosib olingan.<br>d) Hukmdor Sargon I tarixda birinchi muntazam qo‘shin tuzgan.<br>e) Podsho Nabuxodonosor II Quddusni bosib olgan, Bobil eng qudratli davlatga aylangan.<br>f) Mil. avv. 612-yilda Bobil va Midiya birlashib, Nineviyani egallagan.<br>g) Hukmdor Sin Shixuandi mamlakatni viloyatlarga bo‘lib boshqargan.<br>h) U-Di hukmronlik qilgan davr Xan davlati tarixida «Oltin davr» hisoblanadi.<br>i) Ashoka hukmronligi davrida Mauriya davlati gullab-yashnagan.<br>j) Tutanxamon taxminan 8-9 yoshida taxtga o‘tirgan.", options: ["A) 1-a,b,j; 2-c,d,e,f; 3-g,h; 4-i", "B) 1-a,b,c,j; 2-d,e,f; 3-g,h; 4-i", "C) 1-a,b,c,j; 2-d,e; 3-f,g,h; 4-i", "D) 1-a,b,c; 2-d,e,f; 3-g,h,j; 4-i"] },
  { id: 18, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "O‘zbekistonda 1993-yil 7-mayda ta’sis etilgan orden qaysi?", options: ["A) «Sog‘lom avlod uchun»", "B) «Mustaqillik»", "C) «El-yurt hurmati»", "D) «Amir Temur»"] },
  { id: 19, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "2025-yil 17-iyunda «Markaziy Osiyo - Xitoy» formatidagi ikkinchi sammit qaysi shaharda bo‘lib o‘tdi?", options: ["A) Dushanbe", "B) Sian", "C) Samarqand", "D) Ostona"] },
  { id: 20, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Amir Temur davrida olingan soliqlarga oid to‘g‘ri ma’lumotlarni belgilang.<br>1) Harbiy yurishlar vaqtida mag‘lub etilgan aholidan «sari shumor» (jizya) solig‘i olingan;<br>2) Mag‘lub etilgan aholidan olinadigan soliq «avorizot» deb atalgan;<br>3) Harbiy safarbarlik e’lon qilingan paytda xazinaga favqulodda «avorizot» solig‘i yig‘ilgan;<br>4) Favqulodda soliq «sari shumor» nomi bilan yig‘ilgan.", options: ["A) 1 va 4", "B) 1 va 3", "C) 2 va 3", "D) 2 va 4"] },
  { id: 21, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Hindiston va Pokiston Shanxay hamkorlik tashkilotiga to‘laqonli a’zo sifatida qaysi sammitda qabul qilingan?", options: ["A) 2016-yil Toshkent sammitida", "B) 2003-yil Moskva sammitida", "C) 2005-yil Ostona sammitida", "D) 2017-yil Ostona sammitida"] },
  { id: 22, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Xiva xoni Muhammad Rahimxon I faoliyati bilan bog‘liq to‘g‘ri ma’lumotlarni belgilang.<br>1) Afg‘onistonda ikkinchi marta hokimiyat tepasiga kelgan Shoh Mahmudga yordam berdi;<br>2) «Majburiyatlar akti» imzolangan paytda Xivada hukmronlik qilgan;<br>3) 1811-yilda qoraqalpoqlarni to‘liq Xiva xonligiga bo‘ysundirdi;<br>4) 5 tanobgacha yer berilgan xo‘jaliklar yiliga 3 tillo soliq to‘lagan.", options: ["A) 2 va 4", "B) 1 va 3", "C) 2 va 3", "D) 1 va 4"] },
  { id: 23, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Yunon-fors urushlari davrida Kserksning flot qoldiqlari bilan Yunonistonni tark etishiga bevosita sabab bo‘lgan voqeani aniqlang.", options: ["A) Yunon shahar-davlatlari birlashgan flotining tor Salamin bo‘g‘ozida forslarni mag‘lub etishi", "B) Miltiad boshchiligidagi yunonlarning Marafon jangida g‘alaba qozonishi", "C) Yunonlar va forslar o‘rtasida Plateya yonida quruqlikda jang bo‘lib o‘tishi", "D) Sparta podshosi Leonid boshchiligidagi yunonlarning Fermopil darasida qahramonlarcha halok bo‘lishi"] },
  { id: 24, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Mirzo Ulug‘bek tomonidan bunyod etilgan inshootlarni aniqlang.<br>1) Sherdor madrasasi; 2) Samarqanddagi madrasa; 3) G‘ijduvondagi madrasa; 4) Buxorodagi madrasa; 5) Gur-i Amir maqbarasi; 6) Bibixonim jome masjidi; 7) Samarqand rasadxonasi.", options: ["A) 2, 3, 4, 7", "B) 1, 2, 4, 7", "C) 3, 4, 6, 7", "D) 2, 4, 5, 7"] },
  { id: 25, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Quyida berilgan tarixiy voqealar to‘g‘ri xronologik ketma-ketlikda joylashtirilgan javobni aniqlang.<br>1) O‘zbekistonda Konstitutsiyaviy referendum o‘tkazildi.<br>2) Shavkat Mirziyoyev Prezident etib saylandi.<br>3) «Harakatlar strategiyasi» e’lon qilindi.<br>4) «Taraqqiyot strategiyasi» qabul qilindi.<br>5) Prezidentning muddatidan oldingi saylovi o‘tkazildi.", options: ["A) 2, 3, 1, 4, 5", "B) 2, 4, 3, 1, 5", "C) 2, 3, 4, 1, 5", "D) 2, 3, 4, 5, 1"] },
  { id: 26, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Anushteginiy Otsizga «Xorazm viloyati va unga qo‘shib olingan hamda olinadigan g‘arbiy, sharqiy chegaralardagi viloyatlarning hukmdori» sifatida tan oluvchi yorliqni qaysi xalifa yuborgan?", options: ["A) Al-Muqtafi", "B) Al-Muqtadir", "C) An-Nosir", "D) Al-Qoim"] },
  { id: 27, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Quyidagi atamalarni izohi bilan to‘g‘ri moslashtiring.<br>1. protektorat | 2. mandat | 3. anshlyus<br><br>a) kuchli davlat himoyasiga o‘tgan, tashqi siyosati va mudofaasi shu davlat qo‘lida bo‘lgan qaram hudud;<br>b) Millatlar Ligasi tomonidan g‘olib davlatga mag‘lub davlat mustamlakalarini boshqarish huquqining berilishi;<br>c) mag‘lub davlatning g‘olib davlatga to‘laydigan tovoni;<br>d) bir davlatning boshqa davlat hududini o‘ziga qo‘shib olishi.", options: ["A) 1-b, 2-a, 3-d", "B) 1-d, 2-b, 3-a", "C) 1-a, 2-d, 3-b", "D) 1-a, 2-b, 3-d"] },
  { id: 28, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Quyida keltirilgan Afrika davlatlari orasidan 1960-yilda mustaqillikka erishganlarini aniqlang.<br>1) Nigeriya; 2) Jazoir; 3) Angola; 4) Kongo (Belgiya Kongosi); 5) Senegal; 6) Gana; 7) Mali.", options: ["A) 1, 3, 5, 7", "B) 1, 4, 5, 7", "C) 1, 2, 4, 7", "D) 3, 4, 5, 7"] },
  { id: 29, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "2024-2026-yillarga Orolni qutqarish xalqaro jamg‘armasi Prezidenti etib kim saylangan?", options: ["A) Emomali Rahmon", "B) Shavkat Mirziyoyev", "C) Qosim-Jomart To‘qayev", "D) Sadir Japarov"] },
  { id: 30, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Quyida berilgan tarixiy voqealar to‘g‘ri xronologik ketma-ketlikda joylashtirilgan javobni aniqlang.<br>1) O‘zbekiston BMTga a’zo bo‘ldi.<br>2) O‘zbekiston Respublikasi Konstitutsiyasi qabul qilindi.<br>3) Milliy valyuta so‘m muomalaga kiritildi.<br>4) O‘zbekistonda birinchi Prezident saylovi o‘tkazildi.<br>5) O‘zbekistonning davlat mustaqilligi e’lon qilindi.", options: ["A) 5, 1, 4, 2, 3", "B) 5, 4, 1, 2, 3", "C) 5, 4, 2, 1, 3", "D) 4, 5, 1, 2, 3"] },
  {
    id: 31,
    section: "closed",
    topic: "Attestatsiya 1-variant",
    type: "single",
    text: `Barcha ma’lumotlarni tahlil qilib, to‘g‘ri va noto‘g‘ri hukmlar uyg‘unligi berilgan javobni aniqlang:
    <table class="match-table">
      <tr><th>t/r</th><th>Ma’lumot</th></tr>
      <tr><td>1</td><td>Rossiya-Yaponiya urushi Portsmut shartnomasi bilan yakunlandi.</td></tr>
      <tr><td>2</td><td>Ikkinchi Bolqon urushi London shartnomasi bilan yakunlandi.</td></tr>
      <tr><td>3</td><td>Antikomintern pakti tuzilgach, Yaponiya 1937-yilda Xitoyga hujum boshladi.</td></tr>
      <tr><td>4</td><td>Birinchi Bolqon urushi Buxarest shartnomasi bilan yakunlandi.</td></tr>
      <tr><td>5</td><td>Fransiya-Xitoy urushi Tyanszin shartnomasi bilan yakunlandi.</td></tr>
      <tr><td>6</td><td>Rossiya-Eron urushi Turkmanchoy shartnomasi bilan yakunlandi.</td></tr>
    </table>`,
    options: ["A) 1-to‘g‘ri, 2-noto‘g‘ri; 3-to‘g‘ri, 4-noto‘g‘ri; 5-to‘g‘ri, 6-to‘g‘ri", "B) 1-to‘g‘ri, 2-to‘g‘ri; 3-to‘g‘ri, 4-noto‘g‘ri; 5-noto‘g‘ri, 6-to‘g‘ri", "C) 1-to‘g‘ri, 2-noto‘g‘ri; 3-noto‘g‘ri, 4-noto‘g‘ri; 5-to‘g‘ri, 6-noto‘g‘ri", "D) 1-noto‘g‘ri, 2-noto‘g‘ri; 3-to‘g‘ri, 4-to‘g‘ri; 5-to‘g‘ri, 6-noto‘g‘ri"]
  },
  { id: 32, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Mamlakatlar va ularga oid ma’lumotlarni o‘zaro moslashtiring.<br>1. Marokash | 2. Tunis | 3. Sudan | 4. Litva<br><br>a) Ikki jahon urushi oralig‘ida milliy ozodlik qahramoni Abdul Karim bo‘lgan.<br>b) Ikki jahon urushi oralig‘ida milliy ozodlik qahramoni Xabib Burg‘iba bo‘lgan.<br>c) 1969-yilda hokimiyat tepasiga Jafar Nimeyri kelgan, poytaxti Xartum.<br>d) Mustaqillikni tiklash uchun «Sayudis» harakati kurash olib borgan.<br>e) Samore Ture asir olinib, Gabonga surgun qilingan.<br>f) Xristo Botev halok bo‘lgan kun mamlakatda xotira kuni sifatida nishonlanadi.", options: ["A) 1-a, 2-b, 3-c, 4-d", "B) 1-a, 2-c, 3-b, 4-d", "C) 1-a, 2-d, 3-c, 4-b", "D) 1-b, 2-a, 3-c, 4-d"] },
  { id: 33, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Suv inshootlari va ularga oid ma’lumotlarni o‘zaro moslashtiring.<br>1) Tuyatortar kanali | 2) Xoja Ka’ab kanali | 3) Qozonariq | 4) Ulug‘nahr arig‘i<br><br>a) Amir Shohmurod davrida Urgut tumanini sug‘organ.<br>b) Abdullaxon II davrida Sangzor daryosidan Jizzax vohasiga suv chiqargan.<br>c) Abdullaxon II davrida Somonjuq dashtini obodonlashtirish uchun qazilgan.<br>d) 1868-1871-yillarda qazilgan, Farg‘ona vodiysidagi eng katta sug‘orish arig‘i.", options: ["A) 1-d, 2-c, 3-a, 4-b", "B) 1-c, 2-b, 3-a, 4-d", "C) 1-b, 2-d, 3-a, 4-c", "D) 1-b, 2-c, 3-a, 4-d"] },
  { id: 34, section: "closed", topic: "Attestatsiya 1-variant", type: "single", image: "images/att_v1_q34.png", text: "Xaritada raqamlar bilan ko‘rsatilgan davlatlarni ular haqidagi ma’lumotlar bilan to‘g‘ri moslashtiring.<br>a) 1982-yilda ingliz qo‘shinlari Folklend orollariga hujum qilishni boshlagan;<br>b) 1933-yil yanvarda natsional-sotsialistik ishchi partiyasi hokimiyatga kelgan;<br>c) 1939-yil 17-sentyabrda hududiga sovet qo‘shinlari kiritilgan;<br>d) 1958-yilda De Goll prezident etib saylangan;", options: ["A) 1-a, 2-c, 3-b, 4-d", "B) 1-a, 2-b, 3-d, 4-c", "C) 1-c, 2-d, 3-b, 4-a", "D) 1-a, 2-d, 3-b, 4-c"] },
  { id: 35, section: "closed", topic: "Attestatsiya 1-variant", type: "single", text: "Turkiston (Qo‘qon) muxtoriyatining 1918-yil fevralda tugatilishi natijasida o‘lkada nima yuz berdi?", options: ["A) Sovet hokimiyatiga qarshi qurolli kurash boshlandi", "B) Madaminbek boshchiligida Farg‘ona muvaqqat hukumati tuzildi", "C) Turkiston ASSR tashkil topib, o‘lka yagona respublikaga aylandi", "D) Buxoro amiri taxtdan voz kechdi"] },
];

// ATTESTATSIYA 2-VARIANT (35 ta to'liq savol, rasmli savollar va jadvallar bilan)
const ATTESTATION_V2_QUESTIONS = [
  {
    id: 1,
    section: "closed",
    topic: "Attestatsiya 2-variant",
    type: "single",
    image: "images/att_v2_q1.png",
    text: "Quyidagi ma’lumotlarni tahlil qilib, Eyler–Venn diagrammasiga mos keladigan javoblarni aniqlang.<br>a) Hukmdorlari Hindiston boburiylari bilan elchi almashgan;<br>b) Hukmdori Imomqulixon 1619-yilda Rossiyaga elchi Odambiyni yuborgan;<br>c) Hukmdori Muhammad Shayboniyxon Xo‘ja Ahmad Yassaviy maqbarasini ta’mirlatgan;<br>d) Hasanxo‘ja Nisoniyning «Muzakkiri ahbob» asari shu sulola hukmdoriga atab yozilgan;<br>e) Hukmdori Subxonqulixon 1688-yilda Xivani Buxoro tasarrufiga olgan;<br>f) Hukmdorlari Usmoniy sultonlari bilan elchilik aloqalari o‘rnatgan.",
    options: ["A) I – b, d; II – c, e; III – a, f", "B) I – a, c; II – b, e; III – d, f", "C) I – c, d; II – a, e; III – b, f", "D) I – c, d; II – b, e; III – a, f"]
  },
  { id: 2, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "2025-yil mart oyida chegara masalasi bo‘yicha kelishuvga erishgan davlatlarni aniqlang.", options: ["A) O‘zbekiston va Afg‘oniston", "B) Qirg‘iziston va Tojikiston", "C) Tojikiston va Turkmaniston", "D) Qozog‘iston va Turkmaniston"] },
  {
    id: 3,
    section: "closed",
    topic: "Attestatsiya 2-variant",
    type: "single",
    image: "images/att_v2_q3.png",
    text: "Xaritada raqamlar bilan ko‘rsatilgan davlatlarni ular haqidagi ma’lumotlar bilan to‘g‘ri moslashtiring.<br>a) 1960-yil oktyabrda mustaqillikka erishgan;<br>b) 1962-yil 18-martdagi Evian bitimiga ko‘ra mustaqilligi tan olingan;<br>c) 1922-yil fevralda Buyuk Britaniya protektoratni bekor qilib, to‘liq mustaqillikni tan olgan;<br>d) 1994-yilda birinchi qora tanli prezident Nelson Mandela saylangan;",
    options: ["A) 1-c, 2-b, 3-d, 4-a", "B) 1-a, 2-b, 3-c, 4-d", "C) 1-c, 2-b, 3-a, 4-d", "D) 1-c, 2-d, 3-a, 4-b"]
  },
  { id: 4, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Quyidagi asarlardan Ahmad Farg‘oniyga tegishlilarini aniqlang.<br>1) «Samoviy harakatlar va umumiy ilmi nujum»;<br>2) «Fozil odamlar shahri»;<br>3) «Yetti iqlimni hisoblash haqida»;<br>4) «Al-qonun fit-tib»;<br>5) «Zij»;<br>6) «Al-Farg‘oniy jadvallari».", options: ["A) 1, 2, 6", "B) 3, 5, 6", "C) 1, 3, 6", "D) 1, 3, 5"] },
  { id: 5, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Qaysi ashtarxoniy hukmdor davrida Qashqadaryodan Qarshi cho‘liga va Qoshqo‘rg‘onda kanal qazilgan?", options: ["A) Imomqulixon", "B) Abdulazizxon", "C) Subxonqulixon", "D) Nodir Muhammad"] },
  { id: 6, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Fors podshosi Doro I faoliyatiga oid to‘g‘ri ma’lumotni aniqlang.", options: ["A) Misrni bosib olib, o‘z davlati tarkibiga qo‘shgan va XXVII sulolaga asos solgan", "B) Yangi Bobil davlatiga barham berib, Opis jangida Nabonidni mag‘lub etgan", "C) Mamlakatni satrapliklarga bo‘lgan, «darik» tangasini zarb ettirgan va «Shoh yo‘li»ga asos solgan", "D) Qonunlarni mamlakatning barcha shaharlaridagi tosh ustunlarga yozdirgan"] },
  { id: 7, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Shayboniylar davrida quyidagi soliqlardan qaysi biri qo‘shin ta’minoti bilan bog‘liq EMAS?", options: ["A) Alaf puli – bedazorlardan undirilgan soliq", "B) To‘gar – qo‘shin ta’minoti uchun undirilgan soliq", "C) Oshlig‘ – askarlar oziq-ovqati va ot-tuyalar yem-xashagi uchun undirilgan soliq", "D) Ixrojot – xon saroyi, boshqaruv tuzilmasi va harbiy kuchlarni ta’minlash uchun yig‘ilgan soliqlar to‘plami"] },
  { id: 8, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Miloddan avvalgi VI asrda Yangi Bobilning Fors davlati tomonidan bosib olinishiga olib kelgan voqeani aniqlang.", options: ["A) Doro I ning Yunonistonga qarshi harbiy yurishlar boshlashi", "B) Kir II ning Opis jangida podsho Nabonid qo‘shinini mag‘lub etishi", "C) Kir II ning Lidiya podshosi Krezni mag‘lub etishi", "D) Nabuxodonosor II ning Quddusni bosib olishi"] },
  { id: 9, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "2025-yil aprel oyida ilk bor Yevropa Ittifoqi va Markaziy Osiyo davlatlari sammiti qaysi shaharda bo‘lib o‘tdi?", options: ["A) Brussel", "B) Toshkent", "C) Ostona", "D) Samarqand"] },
  { id: 10, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Quyida berilgan tarixiy voqealar to‘g‘ri xronologik ketma-ketlikda joylashtirilgan javobni aniqlang.<br>1) ShHT Xartiyasi Sankt-Peterburg sammitida imzolandi.<br>2) «Shanxay beshligi» vujudga keldi.<br>3) Toshkent sammitida savdo-iqtisodiy hamkorlikni rivojlantirishga alohida e’tibor berildi.<br>4) O‘zbekiston «Shanxay forumi»ga to‘la huquqli a’zo bo‘lib, tashkilot ShHT deb ataldi.<br>5) Moskva sammitida ShHT gerbi va bayrog‘i qabul qilindi.", options: ["A) 2, 4, 1, 5, 3", "B) 2, 4, 5, 1, 3", "C) 4, 2, 1, 5, 3", "D) 2, 4, 1, 3, 5"] },
  { id: 11, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Qoraqalpoqlar tomonidan qurilgan shaharlarga oid to‘g‘ri ma’lumotlarni belgilang.<br>1) Qo‘ng‘irot Amudaryoning chap qirg‘og‘ida qurilgan.<br>2) Qo‘ng‘irot Amudaryoning o‘ng qirg‘og‘ida qurilgan;<br>3) Chimboy Amudaryoning o‘ng qirg‘og‘ida qurilgan;<br>4) Chimboy Amudaryoning chap qirg‘og‘ida qurilgan;", options: ["A) 2 va 4", "B) 1 va 3", "C) 1 va 4", "D) 3 va 4"] },
  {
    id: 12,
    section: "closed",
    topic: "Attestatsiya 2-variant",
    type: "single",
    text: `Buxoro Xalq Sovet Respublikasi birinchi hukumatidagi lavozimlar va ularni egallagan shaxslarni o‘zaro moslashtiring:
    <table class="match-table">
      <tr><th>Lavozim</th><th>Shaxs</th></tr>
      <tr><td>1. Adliya noziri</td><td>a) Mukammal Burxonov</td></tr>
      <tr><td>2. Ichki ishlar noziri</td><td>b) Muxtorjon Saidjonov</td></tr>
      <tr><td>3. Savdo va sanoat noziri</td><td>c) Mirzo Muhiddin Mansurov</td></tr>
      <tr><td>4. Davlat nazorati noziri</td><td>d) Najib Husainov</td></tr>
      <tr><td></td><td>e) Qori Yo‘ldosh Po‘latov</td></tr>
      <tr><td></td><td>f) Usmon Xo‘ja</td></tr>
    </table>`,
    options: ["A) 1-a, 2-d, 3-c, 4-b", "B) 1-c, 2-b, 3-a, 4-d", "C) 1-b, 2-a, 3-c, 4-d", "D) 1-a, 2-b, 3-c, 4-d"]
  },
  { id: 13, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Xiva xoni Anushaxon faoliyati bilan bog‘liq to‘g‘ri ma’lumotlarni belgilang.<br>1) Uning davrida Shohobod kanali qurildi;<br>2) Uning davrida Taxta va Mo‘ynoq shaharlari bunyod etildi.<br>3) Uning davrida Chimboy shahri qurildi;<br>4) Buxoro xonligiga yurish qilib, G‘ijduvon, Qarshi, Shahrisabz kabi hududlarni egalladi;", options: ["A) 1 va 3", "B) 1 va 4", "C) 3 va 4", "D) 2 va 4"] },
  { id: 14, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Abdullaxon II o‘tkazgan pul islohoti natijasida tanga zarb etish nisbatan markazlashtirildi. Asosiy zarbxona qaysi shaharda joylashgan edi?", options: ["A) Balx", "B) Toshkent", "C) Samarqand", "D) Buxoro"] },
  { id: 15, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Quyidagi shaharlardan qul savdosidan keladigan foyda bilan bog‘liq holda jadal rivojlangan va gullab yashnaganlarini aniqlang.<br>1) Venetsiya; 2) Nant; 3) Genuya; 4) Florensiya; 5) Amsterdam; 6) Liverpul; 7) Bristol;", options: ["A) 2, 5, 6, 7", "B) 1, 2, 5, 6", "C) 3, 5, 6, 7", "D) 1, 2, 5, 7"] },
  { id: 16, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "1928–1933-yillarga mo‘ljallangan birinchi besh yillik davrida SSSRda nechta yirik sanoat korxonasi qurilgan?", options: ["A) 1000 ta", "B) 1500 ta", "C) 500 ta", "D) 2500 ta"] },
  {
    id: 17,
    section: "closed",
    topic: "Attestatsiya 2-variant",
    type: "single",
    text: `Arab xalifalari va ularning hukmronligi davriga oid ma’lumotlarni o‘zaro moslashtiring:
    <table class="match-table">
      <tr><th>Xalifa</th><th>Ma’lumot</th></tr>
      <tr><td>1. Umar ibn Hattob</td><td>a) Hijriy taqvim joriy etilgan.</td></tr>
      <tr><td>2. Usmon ibn Affon</td><td>b) Hukmronligi davrida Sosoniylar davlati to‘liq bosib olingan.</td></tr>
      <tr><td>3. Abdulmalik ibn Marvon</td><td>c) Umaviylar orasida eng uzoq hukmronlik qilgan.</td></tr>
      <tr><td>4. Hishom</td><td>d) Qutayba ibn Muslimni Xuroson noibi etib tayinlagan.</td></tr>
      <tr><td>5. Al-Mansur</td><td>e) Nasr ibn Sayyorni Xuroson noibi etib tayinlagan.</td></tr>
      <tr><td></td><td>f) Abu Muslim o‘ldirilib, «Oq kiyimlilar» qo‘zg‘oloni boshlangan.</td></tr>
      <tr><td></td><td>g) Ispaniyada xalifalikdan birinchi mustaqil amirlik ajralib chiqqan.</td></tr>
      <tr><td></td><td>h) Talas jangi bo‘lib o‘tgan paytda xalifalikni boshqargan.</td></tr>
      <tr><td></td><td>i) Muqanna boshchiligidagi qo‘zg‘olon bostirilgan davrda xalifalikni boshqargan.</td></tr>
    </table>`,
    options: ["A) 1-a; 2-b; 3-c,d; 4-e,h; 5-f,g", "B) 1-a; 2-b,d; 3-c; 4-e; 5-f,g", "C) 1-a; 2-b; 3-c,d; 4-e; 5-f,g", "D) 1-a; 2-b; 3-c,d; 4-e,f; 5-g,i"]
  },
  { id: 18, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Germaniyaning taslim bo‘lishi to‘g‘risidagi hujjatni SSSR nomidan imzolagan sarkardani aniqlang.", options: ["A) Jukov", "B) Konev", "C) Vasilevskiy", "D) Rokossovskiy"] },
  { id: 19, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "1944-yil mart oyida Bekobodda O‘rta Osiyodagi dastlabki zamonaviy metallurgiya kombinatining birinchi navbati sifatida qaysi korxona ishga tushirildi?", options: ["A) Navoiy kon-metallurgiya kombinati", "B) O‘zbekiston metallurgiya zavodi", "C) Farg‘ona neftni qayta ishlash zavodi", "D) Chirchiq elektrokimyo kombinati"] },
  {
    id: 20,
    section: "closed",
    topic: "Attestatsiya 2-variant",
    type: "single",
    text: `Qo‘qon va Buxoro savdosiga oid mahsulot nomlarini ularga oid ma’lumotlar bilan moslashtiring:
    <table class="match-table">
      <tr><th>Mahsulot</th><th>Ma’lumot</th></tr>
      <tr><td>1) «Ishtarxoniy»</td><td>a) Buxoro bozorlariga Qo‘qon savdogarlari tomonidan keltirilgan Qo‘qon qog‘ozi.</td></tr>
      <tr><td>2) «Abrisham»</td><td>b) Buxoro bozorlariga Qo‘qon orqali olib kelingan Xitoy qog‘ozi.</td></tr>
      <tr><td>3) «Chilla»</td><td>c) Qo‘qon xonligida tayyorlangan, Hindistonda juda mashhur bo‘lgan ipak navi.</td></tr>
      <tr><td>4) «Mardona»</td><td>d) Buxoro amirligida yetishtirilgan, bo‘yoq olinadigan o‘simlik.</td></tr>
      <tr><td></td><td>e) Qo‘qonda to‘qilgan, Xitoyga eksport qilingan ipak mato.</td></tr>
    </table>`,
    options: ["A) 1–d, 2–b, 3–c, 4–a", "B) 1–a, 2–d, 3–c, 4–b", "C) 1–a, 2–b, 3–c, 4–d", "D) 1–b, 2–a, 3–c, 4–d"]
  },
  { id: 21, section: "closed", topic: "Attestatsiya 2-variant", type: "single", image: "images/att_v2_q21.png", text: "Quyidagi voqealarni xronologik ketma-ketlikda belgilang.", options: ["A) 1, 2, 3, 4", "B) 1, 3, 2, 4", "C) 2, 1, 3, 4", "D) 1, 2, 4, 3"] },
  { id: 22, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Shayboniy Abdulmo‘min Eronga qarshi kurashishni taklif qilib xat yuborgan Usmoniy hukmdorni aniqlang.", options: ["A) Boyazid II", "B) Murod III", "C) Sulton Salim", "D) Mahmud II"] },
  { id: 23, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "1918-yilda imzolangan Brest shartnomasi oqibatida qaysi davlatlarning mustaqilligi tan olindi?", options: ["A) Ruminiya va Bolgariya", "B) Polsha va Litva", "C) Latviya va Estoniya", "D) Ukraina va Finlyandiya"] },
  {
    id: 24,
    section: "closed",
    topic: "Attestatsiya 2-variant",
    type: "single",
    text: `Quyidagi jadvaldan shaxs va uning faoliyati to‘g‘ri berilgan qatorlarni toping:
    <table class="match-table">
      <tr><th>№</th><th>Shaxs</th><th>Turkiston muxtoriyatidagi faoliyati</th></tr>
      <tr><td>1</td><td>Hidoyatbek Yurg‘ali Agayev</td><td>Yer va suv boyliklari vaziri bo‘lgan</td></tr>
      <tr><td>2</td><td>Mustafo Cho‘qay</td><td>Moliya vaziri bo‘lgan</td></tr>
      <tr><td>3</td><td>Islom Sulton Shoahmedov</td><td>Tashqi ishlar vaziri bo‘lgan</td></tr>
      <tr><td>4</td><td>Obidjon Mahmudov</td><td>Yer va suv boyliklari vaziri bo‘lgan</td></tr>
      <tr><td>5</td><td>Solomon Gersfeld</td><td>Moliya vaziri bo‘lgan</td></tr>
      <tr><td>6</td><td>Muhammadjon Tinishboyev</td><td>Bosh vazir va ichki ishlar vaziri bo‘lgan</td></tr>
    </table>`,
    options: ["A) 1, 3, 5", "B) 1, 5, 6", "C) 1, 3, 6", "D) 3, 5, 6"]
  },
  { id: 25, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Buxoro amirligi davrida Samarqandda faoliyat yuritgan madrasalarni aniqlang.<br>1) Sherdor; 2) Mir Arab; 3) Shayboniyxon; 4) Xoja Abdulg‘afur; 5) Nodir Devonbegi; 6) Tillakori; 7) Ko‘kaldosh;", options: ["A) 1, 2, 4, 6", "B) 1, 2, 3, 6", "C) 1, 3, 4, 6", "D) 1, 3, 6, 7"] },
  { id: 26, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Nuqtalar o‘rnida tushirib qoldirilgan shahar nomlarini aniqlang.<br>1509-yilda Muhammad Shayboniyxon qozoq sultonlari Jonish sulton, Burunduqxon va Qosim sultonlarga qattiq zarba berib, 1. _________, 2. _________ va 3. _________ shaharlarini qo‘lga kiritdi.", options: ["A) 1 — Sayram, 2 — Yassi, 3 — Savron", "B) 1 — Sig‘noq, 2 — O‘tror, 3 — Savron", "C) 1 — Sig‘noq, 2 — Yassi, 3 — Sayram", "D) 1 — Sig‘noq, 2 — Yassi, 3 — Savron"] },
  { id: 27, section: "closed", topic: "Attestatsiya 2-variant", type: "single", image: "images/att_v2_q27.png", text: "Quyidagi tarixiy voqealar to‘g‘ri xronologik ketma-ketlikda joylashtirilgan javobni aniqlang.", options: ["A) 2, 4, 5, 3, 1", "B) 2, 5, 4, 1, 3", "C) 2, 5, 3, 4, 1", "D) 2, 5, 4, 3, 1"] },
  {
    id: 28,
    section: "closed",
    topic: "Attestatsiya 2-variant",
    type: "single",
    text: `Quyidagi atamalarni izohi bilan to‘g‘ri moslashtiring:
    <table class="match-table">
      <tr><th>Atama</th><th>Izoh</th></tr>
      <tr><td>1. Feodal</td><td>a) xizmat evaziga yer-mulk olgan va o‘z xo‘jayiniga harbiy xizmat ko‘rsatishga majbur bo‘lgan shaxs;</td></tr>
      <tr><td>2. Vassal</td><td>b) vassalga xizmati evaziga berilgan, keyinchalik merosiy mulkka aylangan yer-mulk;</td></tr>
      <tr><td>3. Senyor</td><td>c) yer-mulk va unda yashovchi qaram dehqonlar ustidan hukmronlik qilgan yirik yer egasi;</td></tr>
      <tr><td></td><td>d) shahar hunarmandlarining kasbiy uyushmasi.</td></tr>
    </table>`,
    options: ["A) 1-a, 2-b, 3-c", "B) 1-c, 2-a, 3-b", "C) 1-b, 2-a, 3-c", "D) 1-b, 2-c, 3-a"]
  },
  { id: 29, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Barcha ma’lumotlarni tahlil qilib, to‘g‘ri va noto‘g‘ri hukmlar uyg‘unligi berilgan javobni aniqlang.<br>1. 1224-yilda mo‘g‘ullar Kalka daryosi bo‘yida qipchoqlar va ularga yordamga kelgan ruslarni mag‘lub etdi.<br>2. Jakeriya qo‘zg‘oloni 1381-yilda Fransiyada ko‘tarildi.<br>3. 1455–1485-yillarda Angliyada Qizil va Oq gullar urushi bo‘lib o‘tdi.<br>4. 1260-yilda Ayn Jolut jangida mo‘g‘ullar g‘alaba qozondi.<br>5. 987-yilda Fransiyada Kapetinglar sulolasi taxtga keldi.<br>6. Uott Tayler qo‘zg‘oloni 1358-yilda Angliyada ko‘tarildi.", options: ["A) 1-to‘g‘ri, 2-to‘g‘ri; 3-to‘g‘ri, 4-noto‘g‘ri; 5-noto‘g‘ri, 6-noto‘g‘ri", "B) 1-to‘g‘ri, 2-noto‘g‘ri; 3-to‘g‘ri, 4-noto‘g‘ri; 5-to‘g‘ri, 6-noto‘g‘ri", "C) 1-noto‘g‘ri, 2-noto‘g‘ri; 3-to‘g‘ri, 4-to‘g‘ri; 5-to‘g‘ri, 6-noto‘g‘ri", "D) 1-to‘g‘ri, 2-noto‘g‘ri; 3-noto‘g‘ri, 4-noto‘g‘ri; 5-to‘g‘ri, 6-to‘g‘ri"] },
  { id: 30, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Qo‘qon xoni Muhammad Alixon davrida xonlikka qo‘shib olingan hududlarni aniqlang.<br>1) O‘ratepa; 2) Buxoro; 3) Qorategin; 4) Darvoz; 5) Samarqand; 6) Ko‘lob;", options: ["A) 1, 3, 4, 5", "B) 1, 4, 5, 6", "C) 1, 2, 3, 6", "D) 1, 3, 4, 6"] },
  { id: 31, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Abdullaxon II davrida (1556–1585) Zarafshon daryosida qurilgan suv ayirg‘ichlar qaysi javobda to‘g‘ri ko‘rsatilgan?", options: ["A) Karmana, Mehtar Qosim, Afshona, Jondor", "B) Karmana, Mehtar Qosim, Chahorminor, Jondor", "C) Hovuzixon, Mehtar Qosim, Chahorminor, Jondor", "D) Karmana, Oqchob, Chahorminor, Jondor"] },
  { id: 32, section: "closed", topic: "Attestatsiya 2-variant", type: "single", image: "images/att_v2_q32.png", text: "Temur va temuriylar davriga oid asarlar va ularning mualliflarini o‘zaro moslashtiring.", options: ["A) 1-a, 2-b, 3-c, 4-d", "B) 1-b, 2-a, 3-c, 4-d", "C) 1-a, 2-c, 3-b, 4-d", "D) 1-a, 2-b, 3-d, 4-c"] },
  {
    id: 33,
    section: "closed",
    topic: "Attestatsiya 2-variant",
    type: "single",
    text: `Quyidagi jadvaldan sabab va natija to‘g‘ri berilgan qatorlarni aniqlang:
    <table class="match-table">
      <tr><th>№</th><th>SABAB</th><th>NATIJA</th></tr>
      <tr><td>1</td><td>Ko‘chkunchixon vafot etdi</td><td>Xonlikni qisqa muddat Abdullaxon I boshqardi</td></tr>
      <tr><td>2</td><td>Qozoq xoni Tavakkal Movarounnahrga qo‘shin tortdi</td><td>1599-yilda Pirmuhammad II uni mag‘lub etdi, qozoqlar Dashti Qipchoqqa chekindi</td></tr>
      <tr><td>3</td><td>Muhammad Shayboniyxon Boyazid II bilan shartnoma imzoladi</td><td>Eron safaviylar davlatiga barham berildi</td></tr>
      <tr><td>4</td><td>Abdullaxon I ning qisqa hukmronligi tugadi</td><td>Buxoroda Abdulatifxon, Samarqandda Abdulazizxon qo‘shhokimiyatchilik qila boshladi</td></tr>
      <tr><td>5</td><td>1537–1538-yillarda Ubaydullaxon Xorazmga hujum qildi</td><td>Xiva xonligi Buxoro xonligiga bo‘ysundirilib, Abdulazizxon noib etib tayinlandi</td></tr>
      <tr><td>6</td><td>XVI asr oxirida Buxoro xonligida ichki nizolar kuchaydi</td><td>Eron hukmdori Shoh Abbos Nishopur, Sabzavor va Hirotni egalladi</td></tr>
    </table>`,
    options: ["A) 2, 4, 5, 6", "B) 1, 2, 4, 5", "C) 1, 2, 5, 6", "D) 1, 3, 5, 6"]
  },
  { id: 34, section: "closed", topic: "Attestatsiya 2-variant", type: "single", image: "images/att_v2_q34.png", text: "O‘zaro moslikni aniqlang.", options: ["A) 1-a, 2-c, 3-b", "B) 1-c, 2-b, 3-a", "C) 1-a, 2-b, 3-c", "D) 1-b, 2-a, 3-c"] },
  { id: 35, section: "closed", topic: "Attestatsiya 2-variant", type: "single", text: "Quyidagilar orasidan nomuvofiqlikka yo‘l qo‘yilgan javobni aniqlang.", options: ["A) Alouddin Juvayniy – «Siyrat as-sulton Jaloliddin Manguburni»", "B) Muiniddin Natanziy – «Muntaxab ut-tavorixi Muiniy»", "C) Ibn Battuta – «Sayohatnoma»", "D) Rashiduddin Fazlulloh – «Jome at-tavorix»"] }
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
  attestation: { label: "Attestatsiya test (1-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: false },
  attestation2: { label: "Attestatsiya test (2-variant)", durationSec: 60 * 60, hasTimer: true, rawScale: false },
  topic: { label: "Mavzulashtirilgan test", durationSec: 60 * 60, hasTimer: false, rawScale: false },
  terms: { label: "Asarlar va atamalar test", durationSec: 30 * 60, hasTimer: false, rawScale: false },
  guides: { label: "Qo‘llanmalar", durationSec: 0, hasTimer: false, rawScale: false },
  results: { label: "Natijalarim", durationSec: 0, hasTimer: false, rawScale: false },
};
// Katalog (papka) tuzilmasi — yangi variant/folder qo'shish uchun shu yerga qo'shiladi
const CATALOG_FOLDERS = {
  cert: {
    title: "Milliy sertifikat test",
    subtitle: "Milliy sertifikat variantini tanlang",
    items: [
      { label: "Milliy sertifikat (1-variant)", mode: "cert" },
      { label: "Rasch mock test (2-variant)", mode: "rasch" },
    ],
  },
  attestation: {
    title: "Attestatsiya test",
    subtitle: "Attestatsiya variantini tanlang",
    items: [
      { label: "Attestatsiya (1-variant)", mode: "attestation" },
      { label: "Attestatsiya (2-variant)", mode: "attestation2" },
    ],
  },
  topic: {
    title: "Mavzulashtirilgan test",
    subtitle: "Kerakli mavzuni tanlang",
    dynamicTopics: true,
  },
};

let currentMode = "dashboard";
let selectedTopic = "ALL";
let activeQuestions = questions;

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
const examLayout = document.getElementById("exam-layout");
const topicToolbar = document.getElementById("topic-toolbar");
const topicSelect = document.getElementById("topic-select");
const exportJsonBtn = document.getElementById("export-json-btn");
const folderView = document.getElementById("folder-view");
const folderTitle = document.getElementById("folder-title");
const folderSubtitle = document.getElementById("folder-subtitle");
const folderGrid = document.getElementById("folder-grid");

function escapeAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[’ʻ`‘ʼ']/g, "")
    .replace(/ö/g, "o")
    .replace(/ğ/g, "g")
    .replace(/[–—−-]/g, "-")
    .replace(/[“”".,;()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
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

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function startTimer() {
  stopTimer();
  if (!timerEl) return;
  timerEl.textContent = formatTimer(remainingSeconds);
  timerInterval = setInterval(() => {
    remainingSeconds--;
    if (remainingSeconds <= 0) {
      remainingSeconds = 0;
      timerEl.textContent = formatTimer(remainingSeconds);
      stopTimer();
      finishTest();
      return;
    }
    timerEl.textContent = formatTimer(remainingSeconds);
  }, 1000);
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
  localStorage.setItem(getResultsStorageKey(), JSON.stringify(list));
}

function populateTopics() {
  if (!topicSelect) return;
  const topics = [...new Set(questions.map((q) => q.topic))];
  topicSelect.innerHTML =
    `<option value="ALL">Barcha mavzular</option>` +
    topics.map((t) => `<option value="${escapeAttr(t)}">${t}</option>`).join("");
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
        <span class="tag">0/1 vektor: ${r.binaryVector.length} ta</span>
      </div>
    `
    )
    .join("");
}

function hideAllViews() {
  dashboardView?.classList.add("hidden");
  folderView?.classList.add("hidden");
  guidesView?.classList.add("hidden");
  resultsView?.classList.add("hidden");
  examLayout?.classList.add("hidden");
  topicToolbar?.classList.add("hidden");
  timerBox?.classList.add("hidden");
}

function openFolder(folderKey) {
  const folder = CATALOG_FOLDERS[folderKey];
  if (!folder) return;

  stopTimer();
  hideAllViews();
  folderTitle.textContent = folder.title;
  folderSubtitle.textContent = folder.subtitle;

  let items = folder.items || [];
  if (folder.dynamicTopics) {
    const topics = [...new Set(questions.map((q) => q.topic))];
    items = [
      { label: "Barcha mavzular", mode: "topic", topic: "ALL" },
      ...topics.map((t) => ({ label: t, mode: "topic", topic: t })),
    ];
  }

  folderGrid.innerHTML = items
    .map(
      (item) =>
        `<button type="button" class="menu-card" data-mode="${escapeAttr(item.mode)}" ${
          item.topic ? `data-topic="${escapeAttr(item.topic)}"` : ""
        }>${item.label}</button>`
    )
    .join("");

  folderView?.classList.remove("hidden");
}
function showDashboard() {

function showDashboard() {
  stopTimer();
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
    renderGuides();
    guidesView?.classList.remove("hidden");
    return;
  }

  if (mode === "results") {
    stopTimer();
    renderResults();
    resultsView?.classList.remove("hidden");
    return;
  }

  const config = MODE_CONFIG[mode] || MODE_CONFIG.cert;
  if (modeIndicatorEl) modeIndicatorEl.textContent = config.label;

  if (mode === "attestation") {
    activeQuestions = ATTESTATION_QUESTIONS;
  } else if (mode === "attestation2") {
    activeQuestions = ATTESTATION_V2_QUESTIONS;
  } else if (mode === "topic") {
    topicToolbar?.classList.remove("hidden");
    populateTopics();
    activeQuestions =
      selectedTopic === "ALL"
        ? questions
        : questions.filter((q) => q.topic === selectedTopic);
  } else if (mode === "terms") {
    activeQuestions = questions.filter((q) => TERMS_QUESTION_IDS.includes(q.id));
  } else if (mode === "rasch") {
    activeQuestions = RASCH_QUESTIONS;
  } else {
    activeQuestions = questions;
  }

  currentIndex = 0;
  answers = {};
  flagged = {};
  remainingSeconds = config.durationSec;

  examLayout?.classList.remove("hidden");

  if (config.hasTimer && currentUser) {
    timerBox?.classList.remove("hidden");
    startTimer();
  } else {
    stopTimer();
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
    qText.innerHTML = "Ushbu bo‘lim bo‘yicha savollar topilmadi.";
    optContainer.innerHTML = "";
    mapContainer.innerHTML = "";
    return;
  }

  const q = activeQuestions[currentIndex];
  counterEl.textContent = `${currentIndex + 1} / ${activeQuestions.length}-savol`;
  topicEl.textContent = q.topic;
  progressFill.style.width = `${((currentIndex + 1) / activeQuestions.length) * 100}%`;
  qText.innerHTML = `${q.id}. ${q.text}`;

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
      label.innerHTML = `<input type="radio" name="q_${q.id}" value="${escapeAttr(opt)}" ${answers[q.id] === opt ? "checked" : ""} /> <span>${opt}</span>`;
      label.addEventListener("click", () => {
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
  const isAttestation1 = currentMode === "attestation";
  const isAttestation2 = currentMode === "attestation2";

  const closedKeyMap = isRasch
    ? RASCH_CLOSED_KEYS
    : isAttestation1
    ? ATTESTATION_KEYS
    : isAttestation2
    ? ATTESTATION_V2_KEYS
    : CLOSED_KEYS;

  const matchingKeyMap = isRasch ? RASCH_MATCHING_KEYS : MATCHING_KEYS;
  const openKeyMap = isRasch ? RASCH_OPEN_KEYS : OPEN_KEYS;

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

function finishTest() {
  stopTimer();
  const res = evaluateTest();
  const config = MODE_CONFIG[currentMode] || MODE_CONFIG.cert;
  const maxTotal = config.rawScale ? SCORING_RULES.totalMax : res.maxScore;

  const resultRecord = {
    user: currentUser ? currentUser.login : "guest",
    userName: currentUser ? currentUser.name : "Mehmon",
    mode: currentMode,
    modeLabel: config.label,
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

  // Telegram Web App orqali botga (@leo_msa_bot) natijani yuborish
  if (window.Telegram && window.Telegram.WebApp) {
    try {
      window.Telegram.WebApp.sendData(JSON.stringify(resultRecord));
      setTimeout(() => {
        window.Telegram.WebApp.close();
      }, 1200);
    } catch (err) {
      console.error("Telegram sendData xatoligi:", err);
    }
  }
}

// Asosiy menyu tugmalari (katalog yoki to'g'ridan-to'g'ri bo'lim)
dashboardView?.addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (!card) return;
  if (card.dataset.folder) {
    openFolder(card.dataset.folder);
    return;
  }
  openSection(card.dataset.mode);
});

// Ichki katalog (folder) tugmalari
folderGrid?.addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (!card) return;
  if (card.dataset.topic) {
    selectedTopic = card.dataset.topic;
  }
  openSection(card.dataset.mode);
});

// Bosh menyuga qaytish tugmalari
document.querySelectorAll(".back-home-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    resultModal?.classList.add("hidden");
    showDashboard();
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
    finishTest();
  }
});

flagBtn?.addEventListener("click", () => {
  if (!activeQuestions.length) return;
  const q = activeQuestions[currentIndex];
  flagged[q.id] = !flagged[q.id];
  render();
});

finishBtn?.addEventListener("click", finishTest);

restartBtn?.addEventListener("click", () => {
  const config = MODE_CONFIG[currentMode] || MODE_CONFIG.cert;
  currentIndex = 0;
  answers = {};
  flagged = {};
  remainingSeconds = config.durationSec;
  resultModal?.classList.add("hidden");
  if (config.hasTimer && currentUser) startTimer();
  render();
});

topicSelect?.addEventListener("change", (e) => {
  selectedTopic = e.target.value;
  openSection("topic");
});

exportJsonBtn?.addEventListener("click", () => {
  const payload = {
    user: currentUser,
    exportedAt: new Date().toISOString(),
    results: loadMyResults(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `natijalar_${currentUser?.login || "guest"}.json`;
  a.click();
  URL.revokeObjectURL(url);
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

logoutBtn?.addEventListener("click", () => {
  stopTimer();
  currentUser = null;
  answers = {};
  flagged = {};
  currentIndex = 0;
  if (studentBadge) studentBadge.textContent = "Xush kelibsiz";
  logoutBtn.classList.add("hidden");
  resultModal?.classList.add("hidden");
  hideAllViews();
  loginModal?.classList.remove("hidden");
});
