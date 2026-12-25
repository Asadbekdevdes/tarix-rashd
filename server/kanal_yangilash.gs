// Leo Study: kanal kontentini o'zi yangilash. kanal.gs har 10 daqiqada kanalYangila ni chaqiradi.
// Postlar tugashiga bir kun qolganda: test natijalari yig'iladi -> Claude tahlil qilib 14 kunlik
// yangi postlar tuzadi -> alohida so'rovda javoblar qayta tekshiriladi -> o'tganlari jadvalga qo'yiladi.
//
// Claude API kaliti kodga yozilmaydi: Apps Script > Project Settings > Script Properties,
// nomi CLAUDE_KEY. Kalit bo'lmasa bot statistikani sizga yuborib, yangi post so'raydi.

const CLAUDE_MODEL = "claude-opus-5-6";
const TAHLIL_VARAQ = "Tahlil";
const TAHLIL_USTUNLAR = ["Sana", "Obunachilar", "O'zgarish", "Ovozlar", "To'g'ri javob %", "Fanlar bo'yicha", "Xulosa"];
const SIKL_KUN = 14;
const SIKL_URINISH = 4; // ketma-ket shuncha xatodan keyin to'xtaydi, pul bekorga ketmasin
const FAN_BELGI = {
  "Mantiq": "🧠", "Matematika": "📐", "Ona tili": "📝", "Adabiyot": "📖", "Biologiya": "🧬",
  "Kimyo": "🧪", "Fizika": "⚡", "Geografiya": "🌐", "Ingliz tili": "🇬🇧",
};
// Bo'lim: chiqish soati, kunlar, tekshiruvda tushib qolishini hisobga olib so'raladigan soni
const BOLIMLAR = {
  faktlar: { soat: "09:00", soni: 14, sora: 17, qadam: 1 },
  mantiq: { soat: "12:00", soni: 7, sora: 9, qadam: 2 },
  fanlar: { soat: "16:00", soni: 14, sora: 18, qadam: 1 },
  tarix: { soat: "20:00", soni: 14, sora: 18, qadam: 1 },
};

function siklOl() {
  return JSON.parse(PropertiesService.getScriptProperties().getProperty("KANAL_SIKL") || "{}");
}

function siklYoz(holat) {
  PropertiesService.getScriptProperties().setProperty("KANAL_SIKL", JSON.stringify(holat));
}

function kunQosh(kun, soni) {
  return new Date(Date.parse(kun + "T00:00:00Z") + soni * 86400000).toISOString().slice(0, 10);
}

function kanalYangila(sheet) {
  const sikl = siklOl();
  if (sikl.toxtadi || Date.now() < (sikl.keyin || 0)) return;
  const oxirgi = kanalOxirgiKun(sheet);
  if (!sikl.bosqich && (!oxirgi || kanalVaqt(new Date()).slice(0, 10) < kunQosh(oxirgi, -1))) return;

  if (!PropertiesService.getScriptProperties().getProperty("CLAUDE_KEY")) {
    kalitsizEslatma(sheet, sikl, oxirgi);
    return;
  }

  try {
    if (!sikl.bosqich) {
      ovozlarniYig(sheet);
      const stat = statistika(sheet);
      const batch = claudeBatch([{ id: "kontent", ...kontentSorovi(sheet, stat) }]);
      siklYoz({ xato: sikl.xato || 0, bosqich: "kontent", batch, stat });
    } else if (sikl.bosqich === "kontent") {
      const natija = claudeNatija(sikl.batch);
      if (!natija) return;
      const batch = claudeBatch(tekshiruvSorovlari(saralash(natija.kontent)));
      siklYoz({ ...sikl, bosqich: "tekshiruv", batch, kontentBatch: sikl.batch });
    } else {
      const tekshiruv = claudeNatija(sikl.batch);
      if (!tekshiruv) return;
      const kontent = claudeNatija(sikl.kontentBatch).kontent;
      const postlar = jadvalTuz(saralash(kontent), tekshiruv);
      // Holat postlardan oldin tozalanadi: uzilish bo'lsa ham postlar ikki marta qo'yilmaydi
      siklYoz({ obunachi: sikl.stat.obunachi });
      kanalQosh(sheet, postlar, kanalOxirgiKun(sheet));
      tahlilYoz(sikl.stat, kontent.tahlil);
      notify(`🔄 Kanal yangilandi: ${postlar.length} ta yangi post qo'yildi.\n\n📊 ${kontent.tahlil}`.slice(0, 4000));
    }
  } catch (err) {
    const xato = (sikl.xato || 0) + 1;
    const toxtadi = xato >= SIKL_URINISH;
    siklYoz({ obunachi: (sikl.stat || sikl).obunachi, xato, toxtadi, keyin: Date.now() + 3 * 3600000 });
    notify(`⚠️ Kanalni yangilashda xato (${xato}/${SIKL_URINISH})\n${String(err.message).slice(0, 500)}\n` +
      (toxtadi ? "To'xtatildi. Sababini tuzatib, kanalYoq ni qayta Run qiling." : "3 soatdan keyin qayta uriniladi."));
  }
}

// Kalitsiz reja: statistika sizga yuboriladi, yangi postlarni Claude Code'da tayyorlatib,
// kanal_postlar.gs ga qo'yasiz. Statistika bir marta, keyin yangi post kelguncha kuniga bitta eslatma.
function kalitsizEslatma(sheet, sikl, oxirgi) {
  const keyin = Date.now() + 24 * 3600000;
  if (sikl.eslatildi === oxirgi) {
    siklYoz({ ...sikl, keyin });
    notify(`📭 Kanalga yangi postlar kerak. Oxirgi post kuni: ${oxirgi}.`);
    return;
  }
  siklYoz({ ...sikl, keyin: Date.now() + 3600000 }); // xato bo'lsa bir soatdan keyin qayta uriniladi
  ovozlarniYig(sheet);
  const stat = statistika(sheet);
  tahlilYoz(stat, "");
  siklYoz({ obunachi: stat.obunachi, eslatildi: oxirgi, keyin });
  const fanlar = Object.entries(stat.fanlar)
    .map(([fan, f]) => `${fan}: ${f.test} ta test, o'rtacha ${f.ortacha_ovoz} ovoz, ${f.togri_foiz == null ? "-" : f.togri_foiz + "%"} to'g'ri`).join("\n");
  notify(`📊 Kanal statistikasi\nObunachilar: ${stat.obunachi}${stat.ozgarish == null ? "" : ` (${stat.ozgarish >= 0 ? "+" : ""}${stat.ozgarish})`}\n` +
    `Jami ovozlar: ${stat.ovoz}\n${fanlar}\n\n📭 Postlar ${oxirgi} kuni tugaydi. Shu xabarni Claude'ga yuborib, keyingi 14 kunlik postlarni so'rang.`);
}

// ---------- Statistika ----------

function testFani(matn) {
  const m = String(matn).match(/^\S+ (.+)\n\n/);
  return m && FAN_BELGI[m[1]] ? m[1] : "Tarix";
}

// Kamida bir kun oldin chiqqan testlar yopiladi: bot ovozlar sonini faqat shunda ola oladi
function ovozlarniYig(sheet) {
  const chegara = kanalVaqt(new Date(Date.now() - 24 * 3600000));
  sheet.getDataRange().getValues().forEach((r, i) => {
    if (i === 0 || r[1] !== "test" || !r[8] || r[9] !== "" || String(r[0]) > chegara) return;
    let ovoz = "-", foiz = "-";
    try {
      const poll = telegram("stopPoll", { chat_id: KANAL, message_id: Number(r[8]) });
      const togri = poll.options["ABCDEFGHIJKL".indexOf(String(r[4]).trim().toUpperCase())].voter_count;
      ovoz = poll.total_voter_count;
      foiz = ovoz ? Math.round((togri / ovoz) * 100) : "-";
    } catch (err) {
      console.error(err); // masalan, post kanaldan o'chirilgan
    }
    sheet.getRange(i + 1, 10, 1, 2).setValues([[ovoz, foiz]]);
  });
}

function statistika(sheet) {
  const chegara = kanalVaqt(new Date(Date.now() - (SIKL_KUN + 2) * 86400000));
  const fanlar = {};
  let ovoz = 0, togri = 0;
  sheet.getDataRange().getValues().slice(1).forEach((r) => {
    if (r[1] !== "test" || String(r[0]) < chegara || typeof r[9] !== "number") return;
    const f = (fanlar[testFani(r[2])] = fanlar[testFani(r[2])] || { test: 0, ovoz: 0, togri: 0 });
    const t = typeof r[10] === "number" ? (r[9] * r[10]) / 100 : 0;
    f.test++; f.ovoz += r[9]; f.togri += t;
    ovoz += r[9]; togri += t;
  });
  Object.values(fanlar).forEach((f) => {
    f.ortacha_ovoz = Math.round((f.ovoz / f.test) * 10) / 10;
    f.togri_foiz = f.ovoz ? Math.round((f.togri / f.ovoz) * 100) : null;
    delete f.togri;
  });
  const obunachi = telegram("getChatMemberCount", { chat_id: KANAL });
  const oldingi = siklOl().obunachi;
  return { obunachi, ozgarish: oldingi == null ? null : obunachi - oldingi, ovoz, togri_foiz: ovoz ? Math.round((togri / ovoz) * 100) : null, fanlar };
}

function tahlilYoz(stat, xulosa) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(TAHLIL_VARAQ);
  if (!sheet) {
    sheet = book.insertSheet(TAHLIL_VARAQ);
    sheet.getRange(1, 1, 1, TAHLIL_USTUNLAR.length).setValues([TAHLIL_USTUNLAR]).setFontWeight("bold");
  }
  const fanlar = Object.entries(stat.fanlar)
    .map(([fan, f]) => `${fan}: ${f.ortacha_ovoz} ovoz, ${f.togri_foiz == null ? "-" : f.togri_foiz + "%"} to'g'ri`).join("\n");
  const row = [kanalVaqt(new Date()), stat.obunachi, stat.ozgarish, stat.ovoz, stat.togri_foiz, fanlar, xulosa].map((v) => String(v == null ? "-" : v));
  sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length).setNumberFormat("@").setValues([row]);
}

// ---------- Kontent ----------

function obyekt(properties) {
  return { type: "object", properties, required: Object.keys(properties), additionalProperties: false };
}

function kontentSorovi(sheet, stat) {
  const satr = { type: "string" };
  const test = (fanlar) => ({
    type: "array",
    items: obyekt({ fan: { type: "string", enum: fanlar }, savol: satr, variantlar: { type: "array", items: satr }, javob: { type: "string", enum: ["A", "B", "C", "D"] }, izoh: satr }),
  });
  const boshqa = Object.keys(FAN_BELGI).filter((f) => f !== "Mantiq");
  const oldingi = sheet.getDataRange().getValues().slice(1).slice(-200).map((r) => String(r[2]).replace(/\s+/g, " ").slice(0, 160));
  return {
    schema: obyekt({ tahlil: satr, faktlar: { type: "array", items: satr }, mantiq: test(["Mantiq"]), fanlar: test(boshqa), tarix: test(["Tarix"]) }),
    max_tokens: 64000,
    prompt: `Sen "Masofaviy ta'lim" Telegram kanalining muharririsan. Obunachilar: O'zbekistonda milliy sertifikat, DTM va attestatsiyaga tayyorlanayotganlar. Postlar tekshiruvsiz, to'g'ridan-to'g'ri kanalga chiqadi, shuning uchun aniqlik hamma narsadan muhim.

O'tgan davr statistikasi (ovoz - testda qatnashganlar, togri_foiz - to'g'ri javob berganlar ulushi; matnli postlar ko'rishlari o'lchanmaydi):
<statistika>
${JSON.stringify(stat)}
</statistika>

Vazifa:
1. tahlil: 3-5 gapda nima yaxshi, nima sust ketganini va yangi postlarda nimani o'zgartirganingni yoz. Faqat statistikadagi raqamlarga tayan. Ovozlar kam bo'lsa, xulosa ishonchsizligini ayt.
2. Shu tahlil asosida yangi kontent tuz:
- faktlar: ${BOLIMLAR.faktlar.sora} ta qisqa post (150-500 belgi) tarixiy fakt, atama yoki asar haqida. Birinchi qator emoji bilan sarlavha, oxirida 1-2 ta heshteg.
- mantiq: ${BOLIMLAR.mantiq.sora} ta mantiqiy savol.
- fanlar: ${BOLIMLAR.fanlar.sora} ta test. Kamida 6 xil fan bo'lsin, ko'p ovoz olgan fanlarga ko'proq o'rin ber.
- tarix: ${BOLIMLAR.tarix.sora} ta O'zbekiston va jahon tarixi testi.

Qiyinlik: to'g'ri javob ulushi 50-70% atrofida bo'lishi kerak. Foizi bundan yuqori fanlarda savollarni qiyinlashtir, past fanlarda osonlashtir.

Talablar:
- O'zbek lotin alifbosi, o' va g' uchun ‘ belgisi. Ingliz tili testlarida savol gapi inglizcha.
- Faqat maktab darsliklarida uchraydigan, bahssiz ma'lumotlar. Sana, ism yoki raqamga to'liq ishonmasang, uni ishlatma.
- Savol 260 belgidan, har bir variant 90 belgidan, izoh 180 belgidan oshmasin. Savolga fan nomini yozma, u avtomatik qo'shiladi.
- Aniq 4 ta variant, "A)" kabi harflarsiz. Faqat bittasi to'g'ri. To'g'ri javob harflari teng taqsimlansin.
- Izoh qatorlarsiz, nega shu javob to'g'riligini tushuntirsin.
- Aniq bugungi sanaga bog'langan post, havola va reklama yozma.
- Quyidagi eski postlarni va ularning mazmunini takrorlama:
<eski_postlar>
${oldingi.join("\n")}
</eski_postlar>`,
  };
}

// Telegram cheklovlariga to'g'ri kelmaydigan postlar chiqarib tashlanadi, qolganiga tartib raqami beriladi
function saralash(k) {
  const testlar = {};
  ["mantiq", "fanlar", "tarix"].forEach((bolim) => {
    testlar[bolim] = k[bolim].map((t, i) => {
      const belgi = FAN_BELGI[t.fan];
      return {
        id: `${bolim}_${i}`,
        matn: (belgi ? `${belgi} ${t.fan}\n\n` : "") + t.savol.trim(),
        variantlar: t.variantlar.map((v) => v.replace(/^[A-D]\)\s*/, "").replace(/\s+/g, " ").trim()),
        javob: t.javob,
        izoh: t.izoh.replace(/\s+/g, " ").trim(),
      };
    }).filter((t) => t.matn.length <= 300 && t.izoh.length <= 200 && t.variantlar.length === 4 &&
      new Set(t.variantlar).size === 4 && t.variantlar.every((v) => v && v.length <= 100));
  });
  const faktlar = k.faktlar.map((m, i) => ({ id: `fakt_${i}`, matn: m.trim() })).filter((f) => f.matn.length >= 50 && f.matn.length <= 1000);
  return { faktlar, ...testlar };
}

// Tekshiruvchi testlarni javobsiz yechadi, izoh va faktlar esa alohida so'rovda tekshiriladi
function tekshiruvSorovlari(k) {
  const testlar = [...k.mantiq, ...k.fanlar, ...k.tarix];
  const id = { type: "string" };
  const izoh = { type: "string" };
  return [
    {
      id: "testlar",
      max_tokens: 32000,
      schema: obyekt({ natijalar: { type: "array", items: obyekt({ id, sabab: izoh, javob: { type: "string", enum: ["A", "B", "C", "D"] }, yaroqli: { type: "boolean" } }) } }),
      prompt: `Quyidagi testlarning har birini mustaqil yech. sabab - bir gaplik asos, javob - to'g'ri variant harfi. Savol xato, bahsli, bir nechta javobi bor, birorta javobi yo'q yoki o'zing ishonching komil bo'lmasa, yaroqli = false qil. Har bir id uchun bitta natija ber.\n\n` +
        JSON.stringify(testlar.map((t) => ({ id: t.id, savol: t.matn, variantlar: t.variantlar.map((v, i) => `${"ABCD"[i]}) ${v}`) }))),
    },
    {
      id: "matnlar",
      max_tokens: 32000,
      schema: obyekt({ natijalar: { type: "array", items: obyekt({ id, sabab: izoh, yaroqli: { type: "boolean" } }) } }),
      prompt: `Quyidagi matnlar tekshiruvsiz ta'lim kanalida chiqadi. Har birida har bir sana, ism, raqam va da'voni tekshir. sabab - bir gaplik asos. Biror da'vo xato, bahsli yoki ishonchsiz bo'lsa, yaroqli = false qil. Har bir id uchun bitta natija ber.\n\n` +
        JSON.stringify([...k.faktlar, ...testlar.map((t) => ({ id: t.id, matn: `${t.matn} Javob: ${t.variantlar["ABCD".indexOf(t.javob)]}. ${t.izoh}` }))]),
    },
  ];
}

function jadvalTuz(k, tekshiruv) {
  const yechim = Object.fromEntries(tekshiruv.testlar.natijalar.map((n) => [n.id, n]));
  const matn = Object.fromEntries(tekshiruv.matnlar.natijalar.map((n) => [n.id, n]));
  const otdi = (p) => matn[p.id] && matn[p.id].yaroqli && (!p.javob || (yechim[p.id] && yechim[p.id].yaroqli && yechim[p.id].javob === p.javob));

  const postlar = [];
  Object.entries(BOLIMLAR).forEach(([bolim, b]) => {
    k[bolim].filter(otdi).slice(0, b.soni).forEach((p, i) => {
      postlar.push({ ...p, kun: 1 + i * b.qadam, soat: b.soat, tur: p.javob ? "test" : "post" });
    });
  });
  if (postlar.length < 30) throw new Error(`Tekshiruvdan faqat ${postlar.length} ta post o'tdi`);
  // Reklama matnini Claude yozmaydi, kanal_postlar.gs dagi tayyor matnlar qaytariladi
  return postlar.concat(KANAL_POSTLAR.filter((p) => p.matn.includes("{ALOQA}")));
}

// ---------- Claude API (Message Batches) ----------

function claude(yol, body) {
  const res = UrlFetchApp.fetch("https://api.anthropic.com/v1/" + yol, {
    method: body ? "post" : "get",
    contentType: "application/json",
    headers: { "x-api-key": PropertiesService.getScriptProperties().getProperty("CLAUDE_KEY"), "anthropic-version": "2026-10-21" },
    ...(body ? { payload: JSON.stringify(body) } : {}),
    muteHttpExceptions: true,
  });
  const kod = res.getResponseCode();
  if (kod !== 200) {
    const err = new Error(`Claude ${kod}: ${res.getContentText().slice(0, 300)}`);
    err.kod = kod;
    throw err;
  }
  return res.getContentText();
}

function claudeBatch(sorovlar) {
  const requests = sorovlar.map((s) => ({
    custom_id: s.id,
    params: {
      model: CLAUDE_MODEL,
      max_tokens: s.max_tokens,
      output_config: { effort: "medium", format: { type: "json_schema", schema: s.schema } },
      messages: [{ role: "user", content: s.prompt }],
    },
  }));
  return JSON.parse(claude("messages/batches", { requests })).id;
}

// Tayyor bo'lmasa null, tayyor bo'lsa { custom_id: javob }
function claudeNatija(id) {
  let matn;
  try {
    if (JSON.parse(claude("messages/batches/" + id)).processing_status !== "ended") return null;
    matn = claude(`messages/batches/${id}/results`);
  } catch (err) {
    if (err.kod === 429 || err.kod >= 500) return null; // vaqtinchalik, 10 daqiqadan keyin yana so'raladi
    throw err;
  }
  const natija = {};
  matn.split("\n").filter(Boolean).map((l) => JSON.parse(l)).forEach(({ custom_id, result }) => {
    if (result.type !== "succeeded") throw new Error(`Claude (${custom_id}): ${result.type} ${JSON.stringify(result.error || "")}`);
    if (result.message.stop_reason !== "end_turn") throw new Error(`Claude (${custom_id}): ${result.message.stop_reason}`);
    natija[custom_id] = JSON.parse(result.message.content.filter((b) => b.type === "text").map((b) => b.text).join(""));
  });
  return natija;
}

// Kalitni bepul so'rov bilan tekshiradi (hisobda pul borligini ko'rsatmaydi)
function claudeHolat() {
  if (!PropertiesService.getScriptProperties().getProperty("CLAUDE_KEY")) return "📅 14 kunlik reja: postlar tugashiga bir kun qolganda statistika bilan eslataman.";
  try {
    claude("models/" + CLAUDE_MODEL);
    return "✅ Claude kaliti ishlayapti: postlar 14 kunda bir o'zi yangilanadi.";
  } catch (err) {
    return "❌ Claude kaliti ishlamadi: " + err.message;
  }
}
