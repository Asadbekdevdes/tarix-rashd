// === "XARITADAN TOP" O'YINI ===
// Davlat chegaralari map_data.js faylida (MAP_COUNTRIES). Ikki xil to'plam bor:
//   countries - o'quvchi davlatning o'zini bosadi (kalit - davlatning ISO raqami);
//   points    - o'quvchi xaritadagi nuqtani bosadi: [nom, uzunlik, kenglik, tarixiy ishora].
// Yangi joy qo'shish uchun shu ro'yxatlarga bitta qator qo'shish kifoya.

const MAP_NAMES = {
  "004": "Afg‘oniston", "008": "Albaniya", "012": "Jazoir", "024": "Angola", "031": "Ozarbayjon", "032": "Argentina",
  "036": "Avstraliya", "040": "Avstriya", "050": "Bangladesh", "051": "Armaniston", "056": "Belgiya", "064": "Butan",
  "068": "Boliviya", "070": "Bosniya va Gersegovina", "072": "Botsvana", "076": "Braziliya", "084": "Beliz",
  "096": "Bruney", "100": "Bolgariya", "104": "Myanma", "108": "Burundi", "112": "Belarus", "116": "Kambodja",
  "120": "Kamerun", "124": "Kanada", "140": "Markaziy Afrika Respublikasi", "144": "Shri-Lanka", "148": "Chad",
  "152": "Chili", "156": "Xitoy", "158": "Tayvan", "170": "Kolumbiya", "178": "Kongo Respublikasi",
  "180": "Kongo Demokratik Respublikasi", "188": "Kosta-Rika", "191": "Xorvatiya", "192": "Kuba", "196": "Kipr",
  "203": "Chexiya", "204": "Benin", "208": "Daniya", "214": "Dominikana Respublikasi", "218": "Ekvador",
  "222": "Salvador", "226": "Ekvatorial Gvineya", "231": "Efiopiya", "232": "Eritreya", "233": "Estoniya",
  "246": "Finlandiya", "250": "Fransiya", "262": "Jibuti", "266": "Gabon", "268": "Gruziya", "270": "Gambiya",
  "275": "Falastin", "276": "Germaniya", "288": "Gana", "300": "Gretsiya", "304": "Grenlandiya", "320": "Gvatemala",
  "324": "Gvineya", "328": "Gayana", "332": "Gaiti", "340": "Gonduras", "348": "Vengriya", "352": "Islandiya",
  "356": "Hindiston", "360": "Indoneziya", "364": "Eron", "368": "Iroq", "372": "Irlandiya", "376": "Isroil",
  "380": "Italiya", "384": "Kot-d’Ivuar", "388": "Yamayka", "392": "Yaponiya", "398": "Qozog‘iston", "400": "Iordaniya",
  "404": "Keniya", "408": "Shimoliy Koreya", "410": "Janubiy Koreya", "414": "Quvayt", "417": "Qirg‘iziston",
  "418": "Laos", "422": "Livan", "426": "Lesoto", "428": "Latviya", "430": "Liberiya", "434": "Liviya",
  "440": "Litva", "442": "Lyuksemburg", "450": "Madagaskar", "454": "Malavi", "458": "Malayziya", "466": "Mali",
  "478": "Mavritaniya", "484": "Meksika", "496": "Mongoliya", "498": "Moldova", "499": "Chernogoriya",
  "504": "Marokash", "508": "Mozambik", "512": "Ummon", "516": "Namibiya", "524": "Nepal", "528": "Niderlandiya",
  "554": "Yangi Zelandiya", "558": "Nikaragua", "562": "Niger", "566": "Nigeriya", "578": "Norvegiya",
  "586": "Pokiston", "591": "Panama", "598": "Papua — Yangi Gvineya", "600": "Paragvay", "604": "Peru",
  "608": "Filippin", "616": "Polsha", "620": "Portugaliya", "624": "Gvineya-Bisau", "626": "Sharqiy Timor",
  "634": "Qatar", "642": "Ruminiya", "643": "Rossiya", "646": "Ruanda", "682": "Saudiya Arabistoni", "686": "Senegal",
  "688": "Serbiya", "694": "Syerra-Leone", "703": "Slovakiya", "704": "Vyetnam", "705": "Sloveniya", "706": "Somali",
  "710": "Janubiy Afrika Respublikasi", "716": "Zimbabve", "724": "Ispaniya", "728": "Janubiy Sudan", "729": "Sudan",
  "732": "G‘arbiy Sahroi Kabir", "740": "Surinam", "748": "Esvatini", "752": "Shvetsiya", "756": "Shveysariya",
  "760": "Suriya", "762": "Tojikiston", "764": "Tailand", "768": "Togo", "784": "Birlashgan Arab Amirliklari",
  "788": "Tunis", "792": "Turkiya", "795": "Turkmaniston", "800": "Uganda", "804": "Ukraina",
  "807": "Shimoliy Makedoniya", "818": "Misr", "826": "Buyuk Britaniya", "834": "Tanzaniya",
  "840": "Amerika Qo‘shma Shtatlari", "854": "Burkina-Faso", "858": "Urugvay", "860": "O‘zbekiston",
  "862": "Venesuela", "887": "Yaman", "894": "Zambiya",
};

// box: [g'arb, janub, sharq, shimol] graduslarda
const MAP_SETS = {
  shahar: {
    title: "O‘zbekiston va Movarounnahr",
    desc: "Tarixiy shaharlar",
    box: [56, 36.6, 73.6, 45.6],
    points: [
      ["Toshkent", 69.24, 41.3, "1930-yildan O‘zbekiston poytaxti"],
      ["Samarqand", 66.97, 39.65, "Amir Temur saltanatining poytaxti"],
      ["Buxoro", 64.42, 39.77, "Somoniylar davlatining poytaxti"],
      ["Xiva", 60.36, 41.38, "Ichan qal’a joylashgan xonlik poytaxti"],
      ["Qo‘qon", 70.94, 40.53, "Xudoyorxon o‘rdasi joylashgan xonlik poytaxti"],
      ["Andijon", 72.34, 40.78, "Zahiriddin Muhammad Bobur tug‘ilgan shahar"],
      ["Shahrisabz", 66.83, 39.05, "Qadimgi Kesh, Oqsaroy qurilgan shahar"],
      ["Qarshi", 65.79, 38.86, "Qadimgi Naxshab (Nasaf)"],
      ["Termiz", 67.28, 37.22, "Kushonlar davridagi buddaviylik markazi, Amudaryo bo‘yida"],
      ["Nukus", 59.6, 42.46, "Qoraqalpog‘iston Respublikasi poytaxti"],
      ["Jizzax", 67.84, 40.12, "1916-yilgi qo‘zg‘olonning eng yirik markazi"],
      ["Navoiy", 65.38, 40.1, "1958-yilda asos solingan sanoat shahri"],
      ["Mo‘ynoq", 59.02, 43.77, "Orol dengizi qurishi tufayli portini yo‘qotgan shahar"],
      ["Marv", 62.19, 37.66, "Sulton Sanjar davrida Saljuqiylar davlati poytaxti"],
      ["O‘tror", 68.3, 42.85, "Amir Temur 1405-yilda vafot etgan shahar"],
      ["Xo‘jand", 69.62, 40.28, "Temur Malik mo‘g‘ullarga qarshi mudofaa qilgan shahar"],
    ],
  },
  qadimgi: {
    title: "Jahonning tarixiy shaharlari",
    desc: "Qadimgi va o‘rta asrlar poytaxtlari",
    box: [-5, 14, 142, 60],
    points: [
      ["Afina", 23.73, 37.98, "Perikl davrida gullagan yunon polisi"],
      ["Rim", 12.5, 41.9, "Yuliy Sezar va Oktavian Avgust davlatining poytaxti"],
      ["Karfagen", 10.32, 36.85, "Punik urushlarida Rimga raqib bo‘lgan shahar"],
      ["Iskandariya", 29.9, 31.2, "Makedoniyalik Aleksandr Misrda asos solgan shahar"],
      ["Konstantinopol", 28.98, 41.01, "Vizantiya imperiyasining poytaxti"],
      ["Bobil", 44.42, 32.54, "Hammurapi davlatining poytaxti"],
      ["Persepol", 52.89, 29.93, "Ahamoniylarning mashhur saroy shahri"],
      ["Makka", 39.83, 21.42, "Ka’ba joylashgan shahar"],
      ["Samarqand", 66.97, 39.65, "Amir Temur saltanatining poytaxti"],
      ["Moxenjo-Daro", 68.14, 27.33, "Hind vodiysi sivilizatsiyasining qadimgi shahri"],
      ["Dehli", 77.2, 28.6, "1206-yilda tuzilgan sultonlik poytaxti"],
      ["Pataliputra", 85.14, 25.6, "Mauriylar davlatining poytaxti"],
      ["Chan’an", 108.94, 34.34, "Xan va Tan sulolalari poytaxti, hozirgi Sian"],
      ["Pekin", 116.4, 39.9, "Min va Sin sulolalari poytaxti"],
      ["Kioto", 135.77, 35.01, "794-yildan Yaponiya imperatorlari poytaxti"],
      ["Qoraqurum", 102.84, 47.2, "XIII asrda mo‘g‘ullar imperiyasining poytaxti"],
      ["Moskva", 37.62, 55.75, "Ivan III davrida birlashgan Rus davlatining markazi"],
      ["Parij", 2.35, 48.86, "1789-yilda Bastiliya egallangan shahar"],
    ],
  },
  jang: {
    title: "Mashhur janglar",
    desc: "Miloddan avvalgi V asrdan XX asrgacha",
    box: [-10, 31, 48, 58],
    points: [
      ["Marafon jangi", 23.97, 38.15, "Mil. avv. 490-yil, yunonlar va forslar"],
      ["Gavgamela jangi", 43.25, 36.56, "Mil. avv. 331-yil, Makedoniyalik Aleksandr va Doro III"],
      ["Kann jangi", 16.13, 41.3, "Mil. avv. 216-yil, Gannibal va rimliklar"],
      ["Puatye jangi", 0.34, 46.58, "732-yil, Karl Martell va arablar"],
      ["Gastings jangi", 0.49, 50.91, "1066-yil, Vilgelm va Garold"],
      ["Ayn Jolut jangi", 35.36, 32.55, "1260-yil, mamluklar va mo‘g‘ullar"],
      ["Ankara jangi", 32.85, 39.93, "1402-yil, Amir Temur va Boyazid I"],
      ["Gryunvald jangi", 20.1, 53.48, "1410-yil, Polsha–Litva qo‘shini va Tevton ordeni"],
      ["Konstantinopol qamali", 28.98, 41.01, "1453-yil, Sulton Mehmed II"],
      ["Poltava jangi", 34.55, 49.59, "1709-yil, Pyotr I va Karl XII"],
      ["Trafalgar jangi", -6.03, 36.18, "1805-yil, admiral Nelson floti g‘alabasi"],
      ["Austerlits jangi", 16.76, 49.13, "1805-yil, “uch imperator jangi”"],
      ["Borodino jangi", 35.82, 55.53, "1812-yil, Napoleon va Kutuzov"],
      ["Leypsig jangi", 12.37, 51.34, "1813-yil, “xalqlar jangi”"],
      ["Vaterloo jangi", 4.4, 50.68, "1815-yil, Napoleonning so‘nggi jangi"],
      ["Verden jangi", 5.38, 49.16, "1916-yil, fransuzlar va nemislar"],
      ["Stalingrad jangi", 44.5, 48.71, "1942–1943-yillar, Volga bo‘yida"],
      ["Kursk jangi", 36.19, 51.73, "1943-yil, eng yirik tank janglaridan biri"],
    ],
  },
  yevropa: {
    title: "Yevropa davlatlari",
    desc: "Davlatni xaritadan toping",
    box: [-24, 35, 42, 69],
    countries: ["008", "040", "056", "070", "100", "112", "191", "203", "208", "233", "246", "250", "276", "300", "348", "352", "372", "380", "428", "440", "498", "528", "578", "616", "620", "642", "643", "688", "703", "705", "724", "752", "756", "804", "826"],
  },
  osiyo: {
    title: "Osiyo davlatlari",
    desc: "Davlatni xaritadan toping",
    box: [26, -10, 146, 55],
    countries: ["004", "031", "050", "051", "104", "116", "144", "156", "268", "356", "360", "364", "368", "392", "398", "400", "408", "410", "417", "418", "458", "496", "512", "524", "586", "608", "682", "704", "760", "762", "764", "784", "792", "795", "860", "887"],
  },
  sharq: {
    title: "Yaqin va O‘rta Sharq",
    desc: "Davlatni xaritadan toping",
    box: [25, 12, 75, 42],
    countries: ["004", "031", "051", "196", "268", "364", "368", "376", "400", "414", "422", "512", "586", "634", "682", "760", "784", "792", "795", "818", "887"],
  },
  afrika: {
    title: "Afrika davlatlari",
    desc: "Davlatni xaritadan toping",
    box: [-19, -36, 52, 38],
    countries: ["012", "024", "072", "120", "140", "148", "178", "180", "231", "232", "266", "288", "324", "384", "404", "434", "450", "466", "478", "504", "508", "516", "562", "566", "686", "706", "710", "716", "728", "729", "788", "800", "818", "834", "854", "894"],
  },
  amerika: {
    title: "Lotin Amerikasi",
    desc: "Davlatni xaritadan toping",
    box: [-118, -56, -34, 33],
    countries: ["032", "068", "076", "152", "170", "188", "192", "214", "218", "320", "328", "332", "340", "484", "558", "591", "600", "604", "740", "858", "862"],
  },
};

// Yirik ko'llar: davlat chegaralari faylida ular yo'q, shuning uchun alohida chiziladi [uzunlik, kenglik]
const MAP_LAKES = [
  // Viktoriya
  [[31.75, -0.3], [31.95, 0.1], [32.3, 0.15], [32.7, 0.25], [33.2, 0.45], [33.7, 0.3], [34.05, 0.2], [34, -0.05], [34.35, -0.2], [34.75, -0.1], [34.75, -0.4], [34.2, -0.45], [34.1, -0.9], [34, -1.2], [33.7, -1.6], [33.6, -2.1], [33, -2.4], [32.9, -2.7], [32.4, -2.5], [31.9, -2.75], [31.75, -2.2], [31.7, -1.5], [31.8, -1]],
  // Tanganika
  [[29.2, -3.4], [29.45, -3.5], [29.65, -4.4], [29.65, -4.9], [29.8, -5.3], [29.75, -6], [30.2, -6.7], [30.55, -7.3], [30.95, -8.2], [31.2, -8.7], [30.8, -8.75], [30.5, -8.2], [30.2, -7.8], [29.6, -6.8], [29.2, -6], [29.4, -5.6], [29.1, -4.8], [29.25, -4.2]],
  // Malavi
  [[33.95, -9.55], [34.3, -9.7], [34.6, -10.5], [34.65, -11.5], [34.9, -12], [34.75, -12.7], [34.85, -13.5], [35.2, -14.2], [35, -14.4], [34.8, -14.1], [34.6, -14.3], [34.3, -13.5], [34.3, -12.7], [34.1, -12.2], [34.3, -11.5], [34.2, -10.5]],
  // Orol dengizi (qurishidan oldingi ko'rinishi)
  [[58.3, 44.3], [58.3, 45.5], [59, 46.2], [60, 46.6], [61.2, 46.6], [61.6, 46.2], [61.1, 45.4], [61.2, 44.6], [60.5, 43.9], [59.6, 43.85], [58.9, 43.85], [58.5, 43.9]],
];

const MapGame = (() => {
  const ROUND = 10;        // bir o'yindagi savollar soni
  const TAP_RADIUS = 30;   // nuqtaga shuncha piksel yaqin bosilsa hisoblanadi
  const MAX_ZOOM = 10;
  const NS = "http://www.w3.org/2000/svg";
  const $ = (id) => document.getElementById(id);

  let setKey = null;
  let questions = [];
  let index = 0;
  let score = 0;
  let missed = [];
  let answered = false;
  let home = null;   // to'plamning boshlang'ich ko'rinishi
  let view = null;   // hozirgi ko'rinish {x, y, w, h}
  const pointers = new Map();
  let gesture = null;

  const merc = (lat) => -Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * (180 / Math.PI);

  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const bestKey = () => `leo_map_best_${currentUser ? currentUser.login : "guest"}`;

  function loadBest() {
    try {
      return JSON.parse(localStorage.getItem(bestKey()) || "{}") || {};
    } catch {
      return {};
    }
  }

  function saveBest(key, value) {
    const best = loadBest();
    if ((best[key] ?? -1) >= value) return;
    best[key] = value;
    try {
      localStorage.setItem(bestKey(), JSON.stringify(best));
    } catch (err) {
      console.error("O'yin natijasini saqlab bo'lmadi:", err);
    }
  }

  // --- Xaritani chizish ---
  function countryPath(rings) {
    return rings.map((r) => {
      let x = 0, y = 0, d = "";
      for (let i = 0; i < r.length; i += 2) {
        x += r[i];
        y += r[i + 1];
        d += `${i ? "L" : "M"}${(x / 50).toFixed(2)} ${merc(Math.min(84, y / 50)).toFixed(2)}`;
      }
      return `${d}Z`;
    }).join("");
  }

  let landReady = false;
  function drawLand() {
    if (landReady) return;
    $("map-land").innerHTML = Object.entries(MAP_COUNTRIES)
      .map(([id, rings]) => `<path data-id="${id}" d="${countryPath(rings)}"/>`)
      .join("");
    $("map-lakes").innerHTML = MAP_LAKES
      .map((lake) => `<path d="M${lake.map(([x, y]) => `${x} ${merc(y).toFixed(2)}`).join("L")}Z"/>`)
      .join("");
    landReady = true;
  }

  function drawPoints(set) {
    $("map-points").innerHTML = (set.points || [])
      .map((p, i) => {
        const y = merc(p[2]).toFixed(3);
        return `<circle data-point="${i}" cx="${p[1]}" cy="${y}"/><text x="${p[1]}" data-y="${y}">${i + 1}</text>`;
      })
      .join("");
  }

  // Bitta ekran pikseli xaritada qancha birlik ekani
  const unit = () => {
    const box = $("map-svg").getBoundingClientRect();
    return box.width ? Math.max(view.w / box.width, view.h / box.height) : view.w / 360;
  };

  function applyView() {
    view.w = Math.min(home.w, Math.max(home.w / MAX_ZOOM, view.w));
    view.h = (view.w * home.h) / home.w;
    view.x = Math.min(home.x + home.w - view.w, Math.max(home.x, view.x));
    view.y = Math.min(home.y + home.h - view.h, Math.max(home.y, view.y));
    $("map-svg").setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    // Nuqta va yozuvlar yaqinlashtirilganda ham ekranda bir xil o'lchamda turadi
    const u = unit();
    $("map-points").querySelectorAll("circle").forEach((c) => c.setAttribute("r", 8 * u));
    $("map-points").querySelectorAll("text").forEach((t) => {
      t.setAttribute("font-size", 11 * u);
      t.setAttribute("y", Number(t.dataset.y) + 3.8 * u);
    });
    $("map-labels").querySelectorAll("text").forEach((t) => {
      t.setAttribute("font-size", 14 * u);
      t.setAttribute("stroke-width", 4 * u);
      t.setAttribute("y", Number(t.dataset.y) - 13 * u);
    });
    $("map-zoom-out").disabled = view.w >= home.w * 0.999;
    $("map-zoom-in").disabled = view.w <= (home.w / MAX_ZOOM) * 1.001;
  }

  // (cx, cy) nuqta joyida qolgan holda yaqinlashtiradi yoki uzoqlashtiradi
  function zoomAt(cx, cy, factor) {
    const w = Math.min(home.w, Math.max(home.w / MAX_ZOOM, view.w / factor));
    const k = w / view.w;
    view = { x: cx - (cx - view.x) * k, y: cy - (cy - view.y) * k, w, h: view.h * k };
    applyView();
  }

  function toMap(clientX, clientY) {
    const p = new DOMPoint(clientX, clientY).matrixTransform($("map-svg").getScreenCTM().inverse());
    return [p.x, p.y];
  }

  function addLabel(text, x, y, className) {
    const el = document.createElementNS(NS, "text");
    el.textContent = text;
    el.setAttribute("x", x);
    el.dataset.y = y;
    el.setAttribute("class", className);
    $("map-labels").appendChild(el);
  }

  // Davlatning eng katta bo'lagi o'rtasi (yozuv va ko'rsatish uchun)
  function countryBox(id) {
    const r = MAP_COUNTRIES[id][0];
    let x = 0, y = 0, x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < r.length; i += 2) {
      x += r[i];
      y += r[i + 1];
      x0 = Math.min(x0, x); x1 = Math.max(x1, x);
      y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    const [west, south, east, north] = MAP_SETS[setKey].box.map((v) => v * 50);
    x0 = Math.max(x0, west); x1 = Math.min(x1, east);
    y0 = Math.max(y0, south); y1 = Math.min(y1, north);
    return { x: (x0 + x1) / 100, y: merc((y0 + y1) / 100) };
  }

  // --- O'yin ---
  const show = (name) => ["menu", "play", "end"].forEach((n) => $(`map-${n}`).classList.toggle("hidden", n !== name));

  function openMenu() {
    setKey = null;
    const best = loadBest();
    $("map-menu").innerHTML = Object.entries(MAP_SETS).map(([key, set]) =>
      `<button type="button" class="menu-card variant-btn${best[key] !== undefined ? " done" : ""}" data-set="${key}">
        <span class="menu-title">${set.title}</span>
        <span class="menu-desc">${set.desc}</span>
        <span class="variant-status">${best[key] !== undefined ? `✓ Eng yaxshi: ${best[key]}/${ROUND}` : "O‘ynalmagan"}</span>
      </button>`).join("");
    $("map-title").textContent = "Xaritadan top";
    show("menu");
  }

  function start(key) {
    const set = MAP_SETS[key];
    if (!set) return;
    setKey = key;
    questions = shuffle(set.points ? set.points.map((_, i) => i) : set.countries).slice(0, ROUND);
    index = 0;
    score = 0;
    missed = [];
    drawLand();
    drawPoints(set);
    const [west, south, east, north] = set.box;
    home = { x: west, y: merc(north), w: east - west, h: merc(south) - merc(north) };
    $("map-title").textContent = set.title;
    $("map-svg").style.aspectRatio = `${home.w} / ${home.h}`;
    show("play");
    ask();
    window.scrollTo(0, 0);
  }

  function ask() {
    const set = MAP_SETS[setKey];
    const q = questions[index];
    answered = false;
    $("map-svg").querySelectorAll(".right, .wrong").forEach((el) => el.classList.remove("right", "wrong"));
    $("map-labels").innerHTML = "";
    $("map-counter").textContent = `${index + 1} / ${ROUND}`;
    $("map-score").textContent = `To‘g‘ri: ${score}`;
    $("map-question").textContent = set.points ? set.points[q][0] : MAP_NAMES[q];
    $("map-clue").textContent = set.points ? set.points[q][3] : "";
    $("map-feedback").textContent = set.points ? "Kerakli raqamni bosing." : "Kerakli davlatni bosing. Mayda davlatlar uchun xaritani + bilan kattalashtiring.";
    $("map-feedback").className = "map-feedback";
    $("map-next").disabled = true;
    $("map-next").textContent = index === ROUND - 1 ? "Natija" : "Keyingi →";
    view = { ...home };
    applyView();
  }

  function answer(clientX, clientY, target) {
    if (answered) return;
    const set = MAP_SETS[setKey];
    const q = questions[index];
    const [x, y] = toMap(clientX, clientY);
    let picked;
    if (set.points) {
      const near = set.points
        .map((p, i) => ({ i, d: Math.hypot(p[1] - x, merc(p[2]) - y) }))
        .sort((a, b) => a.d - b.d)[0];
      if (near.d > TAP_RADIUS * unit()) return; // bo'sh joy bosildi
      picked = near.i;
    } else {
      picked = target?.dataset?.id;
      if (!picked) return; // dengiz bosildi
    }

    answered = true;
    const right = picked === q;
    const element = (id) => $("map-svg").querySelector(set.points ? `[data-point="${id}"]` : `[data-id="${id}"]`);
    const place = (id) => (set.points ? { x: set.points[id][1], y: merc(set.points[id][2]) } : countryBox(id));
    const name = (id) => (set.points ? set.points[id][0] : MAP_NAMES[id] || "boshqa hudud");

    const at = place(q);
    element(q).classList.add("right");
    if (right) {
      score++;
    } else {
      element(picked).classList.add("wrong");
      missed.push(name(q));
      // To'g'ri javob ko'rinmay turgan bo'lsa, xarita boshlang'ich holatga qaytadi
      if (at.x < view.x || at.x > view.x + view.w || at.y < view.y || at.y > view.y + view.h) view = { ...home };
    }
    addLabel(name(q), at.x, at.y, "label-right");
    applyView();

    $("map-score").textContent = `To‘g‘ri: ${score}`;
    $("map-feedback").textContent = right ? "✓ To‘g‘ri!" : `✗ Siz bosgan joy: ${name(picked)}. To‘g‘ri javob yashil rangda.`;
    $("map-feedback").className = `map-feedback ${right ? "is-right" : "is-wrong"}`;
    $("map-next").disabled = false;
  }

  function next() {
    if (!answered) return;
    if (++index < questions.length) {
      ask();
      return;
    }
    saveBest(setKey, score);
    $("map-end-score").textContent = `${score} / ${ROUND}`;
    $("map-end-missed").textContent = missed.length ? `Takrorlash kerak: ${missed.join(", ")}.` : "Hammasini to‘g‘ri topdingiz!";
    show("end");
    window.scrollTo(0, 0);
  }

  // --- Barmoq va sichqoncha: bosish - javob, surish - xaritani siljitish, ikki barmoq - kattalashtirish ---
  function bind() {
    const svg = $("map-svg");

    svg.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (!pointers.size) gesture = { moved: false, x: e.clientX, y: e.clientY, target: e.target };
      else gesture.moved = true;
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      svg.setPointerCapture?.(e.pointerId);
    });

    svg.addEventListener("pointermove", (e) => {
      const old = pointers.get(e.pointerId);
      if (!old || !view) return;
      if (pointers.size === 2) {
        const other = [...pointers].find(([id]) => id !== e.pointerId)[1];
        const before = Math.hypot(old[0] - other[0], old[1] - other[1]);
        const after = Math.hypot(e.clientX - other[0], e.clientY - other[1]);
        const [cx, cy] = toMap((e.clientX + other[0]) / 2, (e.clientY + other[1]) / 2);
        if (before > 10 && after > 10) zoomAt(cx, cy, after / before);
      } else if (pointers.size === 1) {
        if (!gesture.moved && Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) < 9) return;
        gesture.moved = true;
        const u = unit();
        view.x -= (e.clientX - old[0]) * u;
        view.y -= (e.clientY - old[1]) * u;
        applyView();
      }
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
    });

    svg.addEventListener("pointerup", (e) => {
      if (!pointers.delete(e.pointerId) || pointers.size) return;
      if (!gesture.moved) answer(gesture.x, gesture.y, gesture.target);
    });
    svg.addEventListener("pointercancel", (e) => {
      pointers.delete(e.pointerId);
      if (gesture) gesture.moved = true;
    });

    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      const [cx, cy] = toMap(e.clientX, e.clientY);
      zoomAt(cx, cy, e.deltaY < 0 ? 1.25 : 0.8);
    }, { passive: false });

    const zoomCenter = (f) => zoomAt(view.x + view.w / 2, view.y + view.h / 2, f);
    $("map-zoom-in").addEventListener("click", () => zoomCenter(1.6));
    $("map-zoom-out").addEventListener("click", () => zoomCenter(1 / 1.6));
    $("map-next").addEventListener("click", next);
    $("map-again").addEventListener("click", () => start(setKey));
    $("map-other").addEventListener("click", openMenu);
    $("map-menu").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-set]");
      if (btn) start(btn.dataset.set);
    });
    // Orqaga: o'yindan to'plamlarga, to'plamlardan bosh menyuga
    $("map-back").addEventListener("click", () => (setKey ? openMenu() : showDashboard()));
    window.addEventListener("resize", () => {
      if (setKey && !$("map-play").classList.contains("hidden")) applyView();
    });
  }

  bind();
  return { openMenu };
})();
