// Leo Study: Telegram kanalni jadval bo'yicha yuritish (faqat tarix, kuniga 50 ta post).
// natijalar.gs turgan Apps Script loyihasiga alohida fayl qilib qo'shiladi
// (BOT_TOKEN, ADMIN_ID va notify o'sha fayldan olinadi). Bot kanalda admin bo'lishi kerak.
//
// Ishga tushirish: kanalYoq ni bir marta Run qiling. Har kungi postlarni kanal_yangilash.gs tuzadi.
// Biror post chiqmasin desangiz, "Kanal" varag'ida uning "Chiqsin" belgisini olib tashlang.

const KANAL = "@leostars_group"; // kanal manzili

const KANAL_VARAQ = "Kanal";
const KANAL_USTUNLAR = ["Vaqt", "Tur", "Matn", "Variantlar", "Javob", "Izoh", "Chiqsin", "Holat", "Xabar ID", "Ovoz", "To'g'ri %", "Rasm"];
const KANAL_ZONA = "Asia/Tashkent";
const KECHIKISH_SOAT = 6; // bundan ko'p kechikkan post chiqarilmaydi
const OVOZLI_VAQTLAR = ["08:00", "12:15", "16:30", "20:45"]; // qolgan postlar bildirishnomasi ovozsiz

function kanalVaqt(date) {
  return Utilities.formatDate(date, KANAL_ZONA, "yyyy-MM-dd HH:mm");
}

function kunQosh(kun, soni) {
  return new Date(Date.parse(kun + "T00:00:00Z") + soni * 86400000).toISOString().slice(0, 10);
}

// Varaqni ochadi (bo'lmasa yaratadi) va sarlavhalarni yangilaydi
function kanalVaraq() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(KANAL_VARAQ);
  if (!sheet) {
    sheet = book.insertSheet(KANAL_VARAQ);
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(3, 420);
    sheet.setColumnWidth(4, 220);
  }
  sheet.getRange(1, 1, 1, KANAL_USTUNLAR.length).setValues([KANAL_USTUNLAR]).setFontWeight("bold");
  return sheet;
}

// Varaqdagi oxirgi post kuni, post bo'lmasa ""
function kanalOxirgiKun(sheet) {
  return sheet.getDataRange().getValues().slice(1).map((r) => String(r[0]).slice(0, 10))
    .filter((d) => /^\d{4}-\d\d-\d\d$/.test(d)).reduce((a, b) => (a > b ? a : b), "");
}

// Kanalni yoqadi: eski rejadagi chiqmagan postlarni almashtiradi va har 10 daqiqalik tekshiruvni qo'yadi.
function kanalYoq() {
  if (!BOT_TOKEN || !ADMIN_ID) throw new Error("Code.gs ichida BOT_TOKEN va ADMIN_ID ni to'ldiring");
  const lock = LockService.getDocumentLock();
  lock.waitLock(30000);
  try {
    const sheet = kanalVaraq();
    rejaniYangila(sheet);
    kunlarniTuz(sheet);
  } finally {
    lock.releaseLock();
  }
  kanalOchir();
  ScriptApp.newTrigger("kanalYurgiz").timeBased().everyMinutes(10).create();
  notify(`✅ ${KANAL} yoqildi: faqat tarix, kuniga ${KUNLIK_SONI} ta post.`);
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
        xatoXabar(`Kanalga post chiqmadi (${i + 1}-qator)\n${err.message}`);
      }
      return; // bir safarda bitta post
    }
    kanalYangila(sheet); // kanal_yangilash.gs
  } finally {
    lock.releaseLock();
  }
}

function xatoXabar(matn) {
  try {
    notify("⚠️ " + matn.slice(0, 1000));
  } catch (e) {
    console.error(e);
  }
}

function kanalPost(chatId, row) {
  const [vaqt, tur, matn, variantlar, javob, izoh] = row.map(String);
  const rasm = String(row[11] || "");
  const umumiy = { chat_id: chatId, disable_notification: !OVOZLI_VAQTLAR.includes(vaqt.slice(11)) };
  if (tur !== "test") {
    if (!rasm) return telegram("sendMessage", { ...umumiy, text: matn });
    try {
      return rasmYubor(umumiy, rasm, matn);
    } catch (err) {
      console.error(err); // rasm ochilmasa ham faktning o'zi chiqadi
      return telegram("sendMessage", { ...umumiy, text: matn });
    }
  }

  const options = variantlar.split("\n").map((v) => v.trim()).filter(Boolean);
  const correct = "ABCDEFGHIJKL".indexOf(javob.trim().toUpperCase());
  if (javob.trim().length !== 1 || correct < 0 || correct >= options.length) throw new Error("Javob harfi noto'g'ri");

  // Telegram testida savol 300, variant 100 belgidan oshmaydi. Uzunlari oldin alohida xabarda yoziladi.
  const uzun = matn.length > 300 || options.some((o) => o.length > 100);
  const toliq = matn + "\n\n" + options.map((o, i) => `${"ABCDEFGHIJKL"[i]}) ${o}`).join("\n");
  let oldingi = null;
  if (rasm) oldingi = rasmYubor(umumiy, rasm, uzun && toliq.length <= 1024 ? toliq : "");
  if (uzun && (!rasm || toliq.length > 1024)) oldingi = telegram("sendMessage", { ...umumiy, text: toliq });
  return telegram("sendPoll", {
    ...umumiy,
    question: uzun ? "☝️ Yuqoridagi savolga to‘g‘ri javobni tanlang" : matn,
    options: options.map((o, i) => ({ text: uzun ? "ABCDEFGHIJKL"[i] : o })),
    type: "quiz",
    correct_option_ids: [correct],
    ...(izoh ? { explanation: izoh } : {}),
    ...(oldingi ? { reply_parameters: { message_id: oldingi.message_id }, disable_notification: true } : {}),
  });
}

// Avval Telegram rasmni manzildan o'zi oladi, ola olmasa fayl qilib yuboriladi
function rasmYubor(umumiy, manzil, caption) {
  try {
    return telegram("sendPhoto", { ...umumiy, photo: manzil, caption });
  } catch (err) {
    const photo = UrlFetchApp.fetch(manzil).getBlob();
    return telegramJavob(UrlFetchApp.fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
      method: "post",
      payload: { chat_id: umumiy.chat_id, disable_notification: String(umumiy.disable_notification), caption, photo },
      muteHttpExceptions: true,
    }));
  }
}

function telegram(method, body) {
  return telegramJavob(UrlFetchApp.fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(body),
    muteHttpExceptions: true,
  }));
}

function telegramJavob(res) {
  if (res.getResponseCode() !== 200) throw new Error("Telegram: " + res.getContentText());
  return JSON.parse(res.getContentText()).result;
}
