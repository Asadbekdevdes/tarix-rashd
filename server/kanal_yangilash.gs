// Leo Study: har kungi postlarni o'zi tuzadi va statistikani yig'adi. kanal.gs chaqiradi.
// Testlar platformaning GitHub'dagi savollar bazasidan, faktlar kanal_postlar.gs dan olinadi.

const BAZA_MANZIL = "https://raw.githubusercontent.com/Asadbekdevdes/tarix-rashd/main/";
const REJA_NOMI = "tarix-50"; // o'zgarsa, kanalYoq chiqmagan postlarni yangi reja bilan almashtiradi
const KUNLIK_REJA = { xarita: 4, rasm: 8, sertifikat: 14, attestatsiya: 16, foto: 2, fakt: 6 };
const KUNLIK_SONI = Object.values(KUNLIK_REJA).reduce((a, b) => a + b, 0);
const KUN_BOSHI = 8 * 60; // birinchi post 08:00 da
const ORALIQ = 17;        // daqiqa, oxirgi post 21:53 da
const SARLAVHA = {
  xarita: "🗺 Xaritali savol", rasm: "🖼 Rasmli savol", sertifikat: "🎓 Milliy sertifikat", attestatsiya: "📚 Tarix testi",
};
const TAHLIL_VARAQ = "Tahlil";
const TAHLIL_USTUNLAR = ["Sana", "Obunachilar", "O'zgarish", "Ovozlar", "To'g'ri javob %", "Bo'limlar"];
const STAT_KUN = 16;

function xossaOl(nom) {
  return JSON.parse(PropertiesService.getScriptProperties().getProperty(nom) || "{}");
}

function xossaYoz(nom, qiymat) {
  PropertiesService.getScriptProperties().setProperty(nom, JSON.stringify(qiymat));
}

// ---------- Reja ----------

// Reja almashganda hali chiqmagan eski postlar varaqdan olib tashlanadi, chiqqanlariga tegilmaydi
function rejaniYangila(sheet) {
  if (xossaOl("KANAL_REJA").nom === REJA_NOMI) return;
  const { hammasi } = savollarBazasi(); // baza ochilmasa, eski postlar o'chirilmasdan xato chiqadi
  if (hammasi < 500) throw new Error("Savollar bazasi to'liq o'qilmadi");
  const rows = sheet.getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) {
    if (rows[i][7]) continue;
    let bosh = i;
    while (bosh > 1 && !rows[bosh - 1][7]) bosh--;
    sheet.insertRowAfter(sheet.getMaxRows()); // varaqda kamida bitta bo'sh qator qolishi shart
    sheet.deleteRows(bosh + 1, i - bosh + 1);
    i = bosh;
  }
  xossaYoz("KANAL_KURSOR", {});
  xossaYoz("KANAL_REJA", { nom: REJA_NOMI });
  const now = kanalVaqt(new Date());
  kunTuz(sheet, now.slice(0, 10), now.slice(11));
}

// Bugungi va ertangi postlar doim tayyor turadi
function kunlarniTuz(sheet) {
  const now = kanalVaqt(new Date());
  const bugun = now.slice(0, 10), ertaga = kunQosh(bugun, 1);
  const oxirgi = kanalOxirgiKun(sheet);
  if (oxirgi < bugun) kunTuz(sheet, bugun, now.slice(11));
  if (oxirgi < ertaga) kunTuz(sheet, ertaga, "");
}

function kunTuz(sheet, kun, soatdan) {
  const vaqtlar = Array.from({ length: KUNLIK_SONI }, (_, i) => {
    const m = KUN_BOSHI + i * ORALIQ;
    return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  }).filter((v) => v > soatdan);
  if (!vaqtlar.length) return;

  // Har bir bo'lim kun davomida bir tekis taqsimlanadi
  const navbat = Object.entries(KUNLIK_REJA)
    .flatMap(([b, soni], j) => Array.from({ length: soni }, (_, i) => [(i + 0.5 + j / 100) / soni, b]))
    .sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, vaqtlar.length);

  const baza = { ...savollarBazasi(), foto: KANAL_FOTOLAR, fakt: KANAL_FAKTLAR.map((matn) => ({ matn })) };
  const kursor = xossaOl("KANAL_KURSOR");
  const ol = (b) => {
    const kalit = b === "foto" || b === "fakt" ? `${b}:${KANAL_TOPLAM}` : b;
    const n = kursor[kalit] || 0;
    if (n >= baza[b].length) return null;
    kursor[kalit] = n + 1;
    return { ...baza[b][n], bolim: b };
  };
  const postlar = navbat.map((b) => {
    // Bo'lim tugasa, o'rniga oddiy test qo'yiladi; hammasi tugasa, testlar boshidan boshlanadi
    let p = ol(b) || ol("attestatsiya") || ol("sertifikat");
    if (!p) {
      kursor.attestatsiya = kursor.sertifikat = 0;
      p = ol("attestatsiya");
    }
    return p;
  });

  const rows = postlar.map((p, i) => [`${kun} ${vaqtlar[i]}`, p.variantlar ? "test" : "post",
    p.variantlar ? `${SARLAVHA[p.bolim]}\n\n${p.matn}` : p.matn, (p.variantlar || []).join("\n"), p.javob || "", ""]);
  const last = sheet.getLastRow();
  sheet.getRange(last + 1, 1, rows.length, 6).setNumberFormat("@").setValues(rows).setVerticalAlignment("top");
  sheet.getRange(last + 1, 12, rows.length, 1).setValues(postlar.map((p) => [p.rasm || ""]));
  sheet.getRange(last + 1, 7, rows.length, 1).insertCheckboxes().check();
  xossaYoz("KANAL_KURSOR", kursor);
}

// ---------- Savollar bazasi ----------

// Tartib savol raqamiga emas, aralash (lekin doim bir xil) kalitga bog'liq: variantlar ketma-ket chiqmaydi
function aralashKalit(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (h ^ (h >>> 13)) >>> 0;
}

function savollarBazasi() {
  const baza = { xarita: [], rasm: [], sertifikat: [], attestatsiya: [] };
  const bor = new Set();
  let hammasi = 0;
  [["cert_variants.js", "sertifikat"], ["att_variants.js", "attestatsiya"]].forEach(([fayl, tur]) => {
    let variant = "", savollar = [];
    UrlFetchApp.fetch(BAZA_MANZIL + fayl).getContentText("UTF-8").split("\n").forEach((qator) => {
      const bosh = qator.match(/^ {2}"?([^":\s]+)"?: \{/);
      const kalit = qator.match(/^\s*closed:\s*(\{.*?\})/);
      if (bosh) {
        variant = bosh[1];
        savollar = [];
      } else if (/^\s*\{"id": \d+/.test(qator)) {
        savollar.push(JSON.parse(qator.trim().replace(/,$/, "")));
      } else if (kalit) {
        const javoblar = JSON.parse(kalit[1]);
        savollar.forEach((q) => {
          const javob = javoblar[q.id];
          // Jadvalli savollar matnda to'liq ko'rinmaydi, shuning uchun olinmaydi
          if (q.type !== "single" || !/^[A-D]$/.test(javob || "") || q.table || q.options.length !== 4) return;
          const variantlar = q.options.map((o) => o.replace(/^[A-D]\)\s*/, "").replace(/\s+/g, " ").trim());
          const iz = q.text + variantlar.join("|") + (q.image || "");
          if (bor.has(iz) || variantlar.some((v) => !v)) return;
          bor.add(iz);
          hammasi++;
          const bolim = !q.image ? tur : /xaritada/i.test(q.text) ? "xarita" : "rasm";
          baza[bolim].push({ matn: q.text.trim(), variantlar, javob, rasm: q.image ? BAZA_MANZIL + q.image : "", k: aralashKalit(`${tur}-${variant}-${q.id}`) });
        });
      }
    });
  });
  Object.values(baza).forEach((b) => b.sort((x, y) => x.k - y.k));
  return { ...baza, hammasi };
}

// ---------- Kundalik ish va statistika ----------

function kanalYangila(sheet) {
  const holat = xossaOl("KANAL_HOLAT");
  if (Date.now() < (holat.keyin || 0)) return;
  try {
    kunlarniTuz(sheet);
    faktlarTugasaEslat(sheet, holat);
  } catch (err) {
    xossaYoz("KANAL_HOLAT", { ...holat, keyin: Date.now() + 3600000 }); // bir soatdan keyin qayta uriniladi
    xatoXabar("Kanal rejasini tuzishda xato\n" + err.message);
  }
}

// Faktlar bir kunga qolganda statistika bir marta yuboriladi. Testlar undan keyin ham chiqaveradi.
function faktlarTugasaEslat(sheet, holat) {
  const chiqqan = xossaOl("KANAL_KURSOR")[`fakt:${KANAL_TOPLAM}`] || 0;
  if (holat.eslatildi === KANAL_TOPLAM || chiqqan < KANAL_FAKTLAR.length) return;
  if (!ovozlarniYig(sheet)) return; // qolgani keyingi safar
  const stat = statistika(sheet, holat.obunachi);
  tahlilYoz(stat);
  xossaYoz("KANAL_HOLAT", { obunachi: stat.obunachi, eslatildi: KANAL_TOPLAM });
  notify(`📊 Kanal statistikasi\nObunachilar: ${stat.obunachi}${stat.ozgarish == null ? "" : ` (${stat.ozgarish >= 0 ? "+" : ""}${stat.ozgarish})`}\n` +
    `Jami ovozlar: ${stat.ovoz}\n${bolimMatni(stat)}\n\n📭 Faktlar tugayapti. Shu xabarni Claude'ga yuborib, yangilarini so'rang. Testlar chiqaveradi.`);
}

// Kamida bir kun oldin chiqqan testlar yopiladi: bot ovozlar sonini faqat shunda ola oladi.
// Apps Script vaqti cheklangani uchun bir safarda 100 tagacha. Hammasi yig'ilgan bo'lsa true.
function ovozlarniYig(sheet) {
  const chegara = kanalVaqt(new Date(Date.now() - 24 * 3600000));
  const qatorlar = sheet.getDataRange().getValues().map((r, i) => [r, i + 1])
    .filter(([r, n]) => n > 1 && r[1] === "test" && r[8] && r[9] === "" && String(r[0]) <= chegara);
  qatorlar.slice(0, 100).forEach(([r, n]) => {
    let ovoz = "-", foiz = "-";
    try {
      const poll = telegram("stopPoll", { chat_id: KANAL, message_id: Number(r[8]) });
      const togri = poll.options["ABCDEFGHIJKL".indexOf(String(r[4]).trim().toUpperCase())].voter_count;
      ovoz = poll.total_voter_count;
      foiz = ovoz ? Math.round((togri / ovoz) * 100) : "-";
    } catch (err) {
      console.error(err); // masalan, post kanaldan o'chirilgan
    }
    sheet.getRange(n, 10, 1, 2).setValues([[ovoz, foiz]]);
  });
  return qatorlar.length <= 100;
}

function statistika(sheet, oldingi) {
  const chegara = kanalVaqt(new Date(Date.now() - STAT_KUN * 86400000));
  const bolimlar = {};
  let ovoz = 0;
  sheet.getDataRange().getValues().slice(1).forEach((r) => {
    if (r[1] !== "test" || String(r[0]) < chegara || typeof r[9] !== "number") return;
    const nom = Object.values(SARLAVHA).find((s) => String(r[2]).startsWith(s)) || "Boshqa";
    const b = (bolimlar[nom] = bolimlar[nom] || { test: 0, ovoz: 0, togri: 0 });
    b.test++;
    b.ovoz += r[9];
    b.togri += typeof r[10] === "number" ? (r[9] * r[10]) / 100 : 0;
    ovoz += r[9];
  });
  const togri = Object.values(bolimlar).reduce((a, b) => a + b.togri, 0);
  const obunachi = telegram("getChatMemberCount", { chat_id: KANAL });
  return { obunachi, ozgarish: oldingi == null ? null : obunachi - oldingi, ovoz, foiz: ovoz ? Math.round((togri / ovoz) * 100) : null, bolimlar };
}

function bolimMatni(stat) {
  return Object.entries(stat.bolimlar).map(([nom, b]) =>
    `${nom}: ${b.test} ta test, o'rtacha ${Math.round((b.ovoz / b.test) * 10) / 10} ovoz, ${b.ovoz ? Math.round((b.togri / b.ovoz) * 100) + "%" : "-"} to'g'ri`).join("\n");
}

function tahlilYoz(stat) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(TAHLIL_VARAQ);
  if (!sheet) {
    sheet = book.insertSheet(TAHLIL_VARAQ);
    sheet.getRange(1, 1, 1, TAHLIL_USTUNLAR.length).setValues([TAHLIL_USTUNLAR]).setFontWeight("bold");
  }
  const row = [kanalVaqt(new Date()), stat.obunachi, stat.ozgarish, stat.ovoz, stat.foiz, bolimMatni(stat)].map((v) => String(v == null ? "-" : v));
  sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length).setNumberFormat("@").setValues([row]);
}
