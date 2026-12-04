const SHEET_ID = "1-nF4ZeeavtgPMZ8oPz-EUTWeobiZAw8xISydoAil2e4";
// This must match guestbookToken in script.js.
const TOKEN = "dhdhdhdhdh";

function setup() {
  const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
  ensureSheet_(spreadsheet, "LoiChuc", ["Thời gian", "Tên khách", "Lời chúc"]);
  ensureRsvpSheet_(spreadsheet, "xacnhannhatrai");
  ensureRsvpSheet_(spreadsheet, "xacnhannhagai");
}

function ensureSheet_(spreadsheet, name, headers) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) sheet = spreadsheet.insertSheet(name);
  if (sheet.getLastRow() === 0) sheet.appendRow(headers);
}

function ensureRsvpSheet_(spreadsheet, name) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) sheet = spreadsheet.insertSheet(name);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Thời gian", "Tên khách", "Số lượng"]);
    return sheet;
  }

  sheet.getRange(1, 1).setValue("Thời gian");
  sheet.getRange(1, 2).setValue("Tên khách");
  const headers = sheet
    .getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 2))
    .getDisplayValues()[0];
  let quantityColumn = headers.findIndex(
    (header) => String(header).trim().toLowerCase() === "số lượng",
  ) + 1;

  // Keep old RSVP responses intact; add the new quantity field in a fresh column.
  if (!quantityColumn) {
    quantityColumn = Math.max(sheet.getLastColumn() + 1, 3);
    sheet.getRange(1, quantityColumn).setValue("Số lượng");
  }
  return sheet;
}

function doPost(event) {
  try {
    const data = JSON.parse(event.postData.contents || "{}");
    if (data.token !== TOKEN) return json_({ ok: false, error: "unauthorized" });

    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const now = new Date();

    if (data.type === "wish") {
      const name = clean_(data.name, 50);
      const message = clean_(data.message, 240);
      if (!name || !message) {
        return json_({ ok: false, error: "missing_fields" });
      }
      spreadsheet.getSheetByName("LoiChuc").appendRow([now, name, message]);
      return json_({ ok: true });
    }

    if (data.type === "rsvp") {
      const name = clean_(data.name, 70);
      if (!name) return json_({ ok: false, error: "missing_name" });
      const quantity = Number(data.quantity);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
        return json_({ ok: false, error: "invalid_quantity" });
      }

      // Missing or unrecognized routes go to the groom's RSVP sheet by default.
      const route = String(data.route || "kd").trim().toLowerCase();
      const sheetName = route === "dh" ? "xacnhannhagai" : "xacnhannhatrai";
      const sheet = ensureRsvpSheet_(spreadsheet, sheetName);
      const headers = sheet
        .getRange(1, 1, 1, sheet.getLastColumn())
        .getDisplayValues()[0];
      const quantityColumn = headers.findIndex(
        (header) => String(header).trim().toLowerCase() === "số lượng",
      );
      const row = Array(sheet.getLastColumn()).fill("");
      row[0] = now;
      row[1] = name;
      row[quantityColumn] = quantity;
      sheet.appendRow(row);
      return json_({ ok: true, route: route === "dh" ? "dh" : "kd" });
    }

    return json_({ ok: false, error: "unknown_type" });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  }
}

function doGet() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.getSheetByName("LoiChuc");
    if (!sheet || sheet.getLastRow() < 2) return json_({ wishes: [] });

    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 3).getValues();
    const wishes = rows
      .filter((row) => row[1] && row[2])
      .reverse()
      .slice(0, 50)
      .map((row) => ({
        name: String(row[1]),
        message: String(row[2]),
        time: Utilities.formatDate(
          new Date(row[0]),
          Session.getScriptTimeZone(),
          "dd/MM/yyyy HH:mm",
        ),
      }));
    return json_({ wishes: wishes });
  } catch (error) {
    return json_({ wishes: [], error: String(error) });
  }
}

function clean_(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
