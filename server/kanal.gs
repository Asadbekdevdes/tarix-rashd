// Leo Study: Telegram kanalni jadval bo'yicha yuritish.
// natijalar.gs turgan Apps Script loyihasiga alohida fayl qilib qo'shiladi
// (BOT_TOKEN, ADMIN_ID va notify o'sha fayldan olinadi). Bot kanalda admin bo'lishi kerak.
//
// Ishga tushirish: kanalYoq ni bir marta Run qiling, postlar tasdiqsiz, vaqti kelganda kanalga chiqadi.
// Biror post chiqmasin desangiz, "Kanal" varag'ida uning "Chiqsin" belgisini olib tashlang.

const KANAL = "@leostars_group";    // kanal manzili
const ALOQA = "@leostars_asadbek";  // login so'rab yoziladigan manzil

const KANAL_VARAQ = "Kanal";
const KANAL_USTUNLAR = ["Vaqt", "Tur", "Matn", "Variantlar", "Javob", "Izoh", "Chiqsin", "Holat", "Xabar ID", "Ovoz", "To'g'ri %"];
const KANAL_ZONA = "Asia/Tashkent";
const KECHIKISH_SOAT = 6; // bundan ko'p kechikkan post chiqarilmaydi

function kanalVaqt(date) {
  return Utilities.formatDate(date, KANAL_ZONA, "yyyy-MM-dd HH:mm");
}

function kanalTekshir() {
  if (!BOT_TOKEN || !ADMIN_ID) throw new Error("natijalar.gs ichida BOT_TOKEN va ADMIN_ID ni to'ldiring");
  if (!/^(@\w{4,}|-100\d+)$/.test(KANAL)) throw new Error('KANAL ni to\'ldiring, masalan "@kanal_nomi"');
  if (!ALOQA) throw new Error("ALOQA ni to'ldiring");
}

// Varaqni yaratadi va kanal_postlar.gs dagi postlarni ertadan boshlab kunlarga qo'yadi.
// Qayta ishga tushirilsa, varaqda bor postlar ikkinchi marta qo'shilmaydi.
function kanalTayyorla() {
  kanalTekshir();
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(KANAL_VARAQ);
  if (!sheet) {
    sheet = book.insertSheet(KANAL_VARAQ);
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(3, 420);
    sheet.setColumnWidth(4, 220);
    sheet.setColumnWidth(6, 260);
  }

  // Eski nusxada har bir post "Tasdiq" belgisini kutardi: o'sha postlar ham endi o'zi chiqadi
  if (sheet.getRange(1, 7).getValue() === "Tasdiq" && sheet.getLastRow() > 1) {
    sheet.getRange(2, 7, sheet.getLastRow() - 1, 1).check();
  }
  sheet.getRange(1, 1, 1, KANAL_USTUNLAR.length).setValues([KANAL_USTUNLAR]).setFontWeight("bold");

  const texts = new Set(sheet.getDataRange().getValues().map((r) => String(r[2])));
  kanalQosh(sheet, KANAL_POSTLAR.filter((p) => !texts.has(aloqaQoy(p.matn))), kanalOxirgiKun(sheet));
}

function aloqaQoy(matn) {
  return matn.replace(/\{ALOQA\}/g, ALOQA);
}

// Varaqdagi oxirgi post kuni, post bo'lmasa ""
function kanalOxirgiKun(sheet) {
  return sheet.getDataRange().getValues().slice(1).map((r) => String(r[0]).slice(0, 10))
    .filter((d) => /^\d{4}-\d\d-\d\d$/.test(d)).reduce((a, b) => (a > b ? a : b), "");
}

// Postlarni varaqdagi oxirgi kundan (yoki bugundan, qaysi biri kech bo'lsa) keyingi kunlarga qo'yadi
function kanalQosh(sheet, postlar, oxirgi) {
  const today = kanalVaqt(new Date()).slice(0, 10);
  const start = oxirgi > today ? oxirgi : today;
  const rows = postlar
    .map((p) => [`${kunQosh(start, p.kun)} ${p.soat}`, p.tur, aloqaQoy(p.matn), (p.variantlar || []).join("\n"), p.javob || "", p.izoh || ""])
    .sort((a, b) => (a[0] < b[0] ? -1 : 1)); // vaqt tartibida
  if (!rows.length) return;
  const last = sheet.getLastRow();
  sheet.getRange(last + 1, 1, rows.length, 6).setNumberFormat("@").setValues(rows).setWrap(true).setVerticalAlignment("top");
  sheet.getRange(last + 1, 7, rows.length, 1).insertCheckboxes().check();
}
// Ixtiyoriy. Chiqmagan postlardan dastlabki 5 tasini faqat sizga (ADMIN_ID) yuboradi.
function kanalKorsat() {
  kanalTekshir();
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(KANAL_VARAQ);
  sheet.getDataRange().getValues().slice(1).filter((r) => !r[7]).slice(0, 5).forEach((r) => {
    kanalPost(ADMIN_ID, r);
    Utilities.sleep(1100);
  });
}

// Kanalni yoqadi: postlarni jadvalga qo'yadi va har 10 daqiqada vaqti kelganini chiqaradi.
function kanalYoq() {
  kanalTayyorla();
  kanalOchir();
  ScriptApp.newTrigger("kanalYurgiz").timeBased().everyMinutes(10).create();
  const { bosqich, batch, kontentBatch, stat, obunachi } = siklOl();
  siklYoz({ bosqich, batch, kontentBatch, stat, obunachi }); // xatolar hisobi noldan boshlanadi
  notify(`✅ ${KANAL} yoqildi.\n${claudeHolat()}`);
}

// Kanalni to'xtatadi.
function kanalOchir() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === "kanalYurgiz")
    .forEach((t) => ScriptApp.deleteTrigger(t));
}

function kanalYurgiz() {
  // O'quvchi natijalari script lock ishlatadi, ularni kuttirmaslik uchun bu yerda document lock
  const lock = LockService.getDocumentLock();
  if (!lock.tryLock(1000)) return;
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(KANAL_VARAQ);
    const now = kanalVaqt(new Date());
    const oldest = kanalVaqt(new Date(Date.now() - KECHIKISH_SOAT * 3600000));
    const rows = sheet.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) {
      const time = String(rows[i][0]);
      if (rows[i][6] !== true || rows[i][7]) continue;
      const holat = sheet.getRange(i + 1, 8);
      if (!/^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(time)) {
        holat.setValue("❌ Vaqt noto'g'ri, namuna: 2027-01-05 09:00");
        continue;
      }
      if (time > now) continue;
      if (time < oldest) {
        holat.setValue("⏰ Kechikdi: vaqtini o'zgartirib, bu katakni tozalang");
        continue;
      }
      // Belgi yuborishdan oldin qo'yiladi: xato bo'lsa ham post ikki marta chiqmaydi
      holat.setValue("⏳ Yuborilmoqda");
      SpreadsheetApp.flush();
      try {
        const xabar = kanalPost(KANAL, rows[i]);
        holat.setValue("✅ Chiqdi " + now);
        sheet.getRange(i + 1, 9).setValue(xabar.message_id);
      } catch (err) {
        holat.setValue("❌ " + err.message);
        try {
          notify(`⚠️ Kanalga post chiqmadi (${i + 1}-qator)\n${err.message}`);
        } catch (e) {
          console.error(e);
        }
      }
      return; // bir safarda bitta post
    }
    kanalYangila(sheet); // kanal_yangilash.gs
  } finally {
    lock.releaseLock();
  }
}

function kanalPost(chatId, row) {
  const [, tur, matn, variantlar, javob, izoh] = row.map(String);
  let method = "sendMessage";
  let body = { chat_id: chatId, text: matn };
  if (tur === "test") {
    const options = variantlar.split("\n").map((v) => v.trim()).filter(Boolean);
    const correct = "ABCDEFGHIJKL".indexOf(javob.trim().toUpperCase());
    if (javob.trim().length !== 1 || correct < 0 || correct >= options.length) throw new Error("Javob harfi noto'g'ri");
    method = "sendPoll";
    body = {
      chat_id: chatId,
      question: matn,
      options: options.map((text) => ({ text })),
      type: "quiz",
      correct_option_ids: [correct],
      explanation: izoh,
    };
  }
  return telegram(method, body);
}

function telegram(method, body) {
  const res = UrlFetchApp.fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(body),
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) throw new Error("Telegram: " + res.getContentText());
  return JSON.parse(res.getContentText()).result;
}
