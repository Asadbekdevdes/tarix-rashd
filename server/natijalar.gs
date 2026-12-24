// Leo Study: natijalarni Google jadvalga yig'ish va o'qituvchiga Telegram xabar yuborish.
// Bu kod Google Apps Script ichiga joylanadi (jadval > Kengaytmalar > Apps Script).
//
// DIQQAT: token va kalitni faqat Google'dagi nusxaga yozing.
// Bu fayl GitHub'da ochiq turadi, shuning uchun bu yerda ular bo'sh qolishi kerak.

const BOT_TOKEN = "";   // BotFather bergan token
const ADMIN_ID = "";    // xabar keladigan Telegram ID
const TEACHER_KEY = ""; // o'zingiz o'ylab topgan kalit (kamida 8 belgi), ustoz profilida so'raladi

const SHEET_NAME = "Natijalar";
const HEADERS = ["submittedAt", "user", "userName", "mode", "modeLabel", "rawTotal", "reason", "binaryVector"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    return reply(data.action === "list" ? listResults(data) : saveResult(data));
  } catch (err) {
    return reply({ ok: false, error: "server" });
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
  return sheet;
}

// Jadvalda formula bo'lib ketmasligi uchun boshidagi belgilar olib tashlanadi
function clean(value, max) {
  return String(value == null ? "" : value).replace(/[\r\n\t]+/g, " ").replace(/^[=+\-@\s]+/, "").slice(0, max);
}

function saveResult(r) {
  const vector = String(r.binaryVector || "");
  if (!/^[01]{55}$/.test(vector) || !/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(r.submittedAt) || !/^[\w.-]{1,40}$/.test(r.user)) {
    return { ok: false, error: "invalid" };
  }
  const raw = vector.split("1").length - 1;
  const row = [r.submittedAt, r.user, clean(r.userName, 80), clean(r.mode, 20), clean(r.modeLabel, 80), String(raw), clean(r.reason, 20), vector];

  // 10 o'quvchi bir vaqtda yuborsa ham qatorlar ustma-ust tushmaydi
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const sheet = getSheet();
    const last = sheet.getLastRow();
    // Internet uzilib qayta yuborilgan natija ikkinchi marta yozilmaydi
    const exists = last > 1 && sheet.getRange(2, 1, last - 1, 4).getValues()
      .some((x) => x[0] === row[0] && x[1] === row[1] && x[3] === row[3]);
    if (exists) return { ok: true };
    sheet.getRange(last + 1, 1, 1, row.length).setNumberFormat("@").setValues([row]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  const why = { timeout: "\n⏰ Vaqt tugagan", left_platform: "\n⚠️ Testdan chiqib ketgan" }[r.reason] || "";
  try {
    notify(`📥 Yangi natija\n${row[2] || row[1]} (${row[1]})\n${row[4]}\nTo'g'ri javob: ${raw}/55${why}`);
  } catch (err) {
    console.error(err); // xabar ketmasa ham natija jadvalda saqlangan
  }
  return { ok: true };
}

function listResults(data) {
  if (TEACHER_KEY.length < 8 || data.key !== TEACHER_KEY) {
    Utilities.sleep(1000);
    return { ok: false, error: "key" };
  }
  const values = getSheet().getDataRange().getValues().slice(1);
  return { ok: true, results: values.map((row) => Object.fromEntries(HEADERS.map((h, i) => [h, String(row[i])]))) };
}

function notify(text) {
  if (!BOT_TOKEN || !ADMIN_ID) return;
  const res = UrlFetchApp.fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "post",
    payload: { chat_id: ADMIN_ID, text },
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) throw new Error("Telegram: " + res.getContentText());
}

// Birinchi marta shu funksiyani "Run" qiling: ruxsat so'raydi va Telegram'ga sinov xabari keladi
function sinov() {
  if (!BOT_TOKEN || !ADMIN_ID || TEACHER_KEY.length < 8) throw new Error("BOT_TOKEN, ADMIN_ID va kamida 8 belgili TEACHER_KEY ni to'ldiring");
  getSheet();
  notify("✅ Leo Study: xabarlar ishlayapti");
}
