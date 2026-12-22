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
  attestation: { label: "Attestatsiya test", durationSec: 45 * 60, hasTimer: true, rawScale: false },
  topic: { label: "Mavzulashtirilgan test", durationSec: 60 * 60, hasTimer: false, rawScale: false },
  terms: { label: "Asarlar va atamalar test", durationSec: 30 * 60, hasTimer: false, rawScale: false },
  guides: { label: "Qo‘llanmalar", durationSec: 0, hasTimer: false, rawScale: false },
  results: { label: "Natijalarim", durationSec: 0, hasTimer: false, rawScale: false },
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
  guidesView?.classList.add("hidden");
  resultsView?.classList.add("hidden");
  examLayout?.classList.add("hidden");
  topicToolbar?.classList.add("hidden");
  timerBox?.classList.add("hidden");
}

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
  const closedKeyMap = isRasch ? RASCH_CLOSED_KEYS : CLOSED_KEYS;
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

// Dashboard tugmalari
dashboardView?.addEventListener("click", (e) => {
  const card = e.target.closest(".menu-card");
  if (!card) return;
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
