import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const dependencyRoot =
  "C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1205-35-0_26.1205.35.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules";
const requireBundled = createRequire(path.join(dependencyRoot, "resolver.cjs"));
const { SpreadsheetFile, Workbook } = await import(
  pathToFileURL(requireBundled.resolve("@oai/artifact-tool"))
);

const outputDir = path.resolve(import.meta.dirname);
await fs.mkdir(outputDir, { recursive: true });

const workbook = Workbook.create();
const sheet = workbook.worksheets.add("Checker");
sheet.showGridLines = false;
sheet.getRange("B2:D20").format.font = {
  name: "Helvetica Neue",
  size: 10,
  color: "#1F2937",
};

sheet.getRange("B2:D2").values = [["Week 12 Smart Campus Checker", null, null]];
sheet.getRange("B3").values = [["Checker"]];
sheet.getRange("B5:D5").values = [["Inputs", null, null]];
sheet.getRange("B6:D9").values = [
  ["start", 11.5 / 24, "HH:MM, same day"],
  ["durationMinutes", 60, "Whole number of minutes"],
  ["roomBlocked", "No", "Yes or No"],
  ["now", 9 / 24, "Set to 09:00 for T1–T8"],
];
sheet.getRange("B11:C11").values = [["Result", null]];
sheet.getRange("B12:B14").values = [
  ["isAvailable"],
  ["reasonCode"],
  ["message"],
];
sheet.getRange("B17:D17").values = [["bookings", null, null]];
sheet.getRange("B18:D20").values = [
  ["Booking", "start", "end"],
  ["B1", 10 / 24, 11 / 24],
  ["B2", 14 / 24, 15 / 24],
];

sheet.getRange("C12").formulas = [['=C13="available"']];
sheet.getRange("C13").formulas = [[
  '=IF(COUNT(C6,C7,C9)<>3,"invalid_time",IF(OR(C6<0,C6>=1,C9<0,C9>=1,C7<=0,C7<>INT(C7),C6+C7/1440>1),"invalid_time",IF(C6<=C9,"past_time",IF(C7>120,"too_long",IF(C8="Yes","room_blocked",IF(OR(AND(C6<$D$19,C6+C7/1440>$C$19),AND(C6<$D$20,C6+C7/1440>$C$20)),"overlap","available"))))))',
]];
sheet.getRange("C14").formulas = [[
  '=IF(C13="invalid_time","Enter a whole duration from 1 to 120 minutes and an interval ending by 24:00.",IF(C13="past_time","Choose a start time later than now.",IF(C13="too_long","A booking can last at most 120 minutes.",IF(C13="room_blocked","Room A-101 is blocked.",IF(C13="overlap",IF(AND(C6<$D$19,C6+C7/1440>$C$19),"Overlaps booking B1 10:00-11:00.","Overlaps booking B2 14:00-15:00."),"Room A-101 is available "&TEXT(C6,"hh:mm")&"-"&TEXT(C6+C7/1440,"[h]:mm")&".")))))',
]];

sheet.getRange("C6").format.numberFormat = "hh:mm";
sheet.getRange("C9").format.numberFormat = "hh:mm";
sheet.getRange("C19:D20").format.numberFormat = "hh:mm";
sheet.getRange("C6:C9").format.fill = "#FFF2CC";
sheet.getRange("C8").dataValidation = {
  rule: { type: "list", values: ["No", "Yes"] },
};
sheet.getRange("B2:D2").format = {
  font: { name: "Helvetica Neue", size: 16, bold: true, color: "#233B50" },
  borders: { bottom: { style: "thin", color: "#9BB3C7" } },
};
sheet.getRange("B3:D3").format = {
  font: { name: "Helvetica Neue", size: 10, color: "#526B7D" },
  wrapText: true,
};
for (const range of ["B5:D5", "B11:C11", "B17:D17"]) {
  sheet.getRange(range).format = {
    fill: "#233B50",
    font: { name: "Helvetica Neue", size: 11, bold: true, color: "#FFFFFF" },
  };
}
sheet.getRange("B18:D18").format = {
  fill: "#F2F2F2",
  font: { name: "Helvetica Neue", size: 10, bold: true, color: "#233B50" },
};
sheet.getRange("B6:B9").format = {
  font: { name: "Helvetica Neue", size: 10, color: "#1F2937" },
};
sheet.getRange("C6:C9").format.font = {
  name: "Helvetica Neue",
  size: 10,
  color: "#7F6000",
};
sheet.getRange("B12:B14").format = {
  font: { name: "Helvetica Neue", size: 10, bold: true, color: "#1F2937" },
};
sheet.getRange("C12:C13").format = {
  font: { name: "Helvetica Neue", size: 10, bold: true, color: "#233B50" },
};
sheet.getRange("C14").format = {
  wrapText: true,
  font: { name: "Helvetica Neue", size: 10, color: "#1F2937" },
};
sheet.getRange("B18:D20").format.font = {
  name: "Helvetica Neue",
  size: 10,
  color: "#1F2937",
};
sheet.getRange("A1:A20").format.columnWidth = 2.83;
sheet.getRange("B1:B20").format.columnWidth = 27;
sheet.getRange("C1:C20").format.columnWidth = 21;
sheet.getRange("D1:D20").format.columnWidth = 24;
sheet.getRange("B2:D20").format.verticalAlignment = "center";
sheet.getRange("B2:D20").format.wrapText = true;
sheet.getRange("C14:D14").format.rowHeight = 36;
sheet.getRange("C18:D18").format.horizontalAlignment = "center";
sheet.getRange("C19:D20").format.horizontalAlignment = "right";

const cases = [
  { name: "T1", start: 11.5 / 24, duration: 60, blocked: "No", code: "available" },
  { name: "T2", start: 10.5 / 24, duration: 60, blocked: "No", code: "overlap" },
  { name: "T3", start: 11.5 / 24, duration: 60, blocked: "Yes", code: "room_blocked" },
  { name: "T4", start: 11.5 / 24, duration: 0, blocked: "No", code: "invalid_time" },
  { name: "T5", start: 11.5 / 24, duration: 121, blocked: "No", code: "too_long" },
  { name: "T6", start: 8 / 24, duration: 30, blocked: "No", code: "past_time" },
  { name: "T7", start: 13 / 24, duration: 60, blocked: "No", code: "available" },
  { name: "T8", start: 11.5 / 24, duration: 60, blocked: "No", code: "available" },
  { name: "invalid text duration", start: 11.5 / 24, duration: "abc", blocked: "No", code: "invalid_time" },
  { name: "negative duration", start: 11.5 / 24, duration: -5, blocked: "No", code: "invalid_time" },
  { name: "hostile HTML as duration", start: 11.5 / 24, duration: "<img src=x onerror=alert(1)>", blocked: "No", code: "invalid_time" },
  { name: "invalid text start", start: "abc", duration: 60, blocked: "No", code: "invalid_time" },
];

const observed = [];
const originalInputs = sheet.getRange("C6:C9").values;
const originalBookings = sheet.getRange("B19:D20").values;
for (const test of cases) {
  sheet.getRange("C6:C9").values = [
    [test.start],
    [test.duration],
    [test.blocked],
    [9 / 24],
  ];
  workbook.recalculate();
  const actualCode = sheet.getRange("C13").values[0][0];
  observed.push({ test: test.name, expected: test.code, observed: actualCode });
  if (actualCode !== test.code) {
    throw new Error(test.name + ": expected " + test.code + ", received " + actualCode);
  }
  if (JSON.stringify(sheet.getRange("B19:D20").values) !== JSON.stringify(originalBookings)) {
    throw new Error(test.name + ": fixed bookings were modified");
  }
}
sheet.getRange("C6:C9").values = originalInputs;
workbook.recalculate();

const xlsx = await SpreadsheetFile.exportXlsx(workbook);
const xlsxPath = path.join(outputDir, "smart-campus-checker.xlsx");
await xlsx.save(xlsxPath);

const reopened = await SpreadsheetFile.importXlsx(await fs.readFile(xlsxPath));
const reopenedSheet = reopened.worksheets.getItem("Checker");
const exportedCases = [];
for (const test of cases) {
  reopenedSheet.getRange("C6:C9").values = [
    [test.start],
    [test.duration],
    [test.blocked],
    [9 / 24],
  ];
  reopened.recalculate();
  const actualCode = reopenedSheet.getRange("C13").values[0][0];
  exportedCases.push({ test: test.name, expected: test.code, observed: actualCode });
  if (actualCode !== test.code) {
    throw new Error(test.name + " after export: expected " + test.code + ", received " + actualCode);
  }
}
reopenedSheet.getRange("C6:C9").values = originalInputs;
reopened.recalculate();

const preview = await reopened.render({
  sheetName: "Checker",
  range: "A1:D20",
  scale: 1,
  format: "png",
});
if (!preview) throw new Error("Workbook preview rendering failed");
await fs.unlink(path.join(outputDir, "lowcode-preview.png")).catch(() => {});
await fs.writeFile(
  path.join(outputDir, "bookings.csv"),
  "booking,start,end\nB1,10:00,11:00\nB2,14:00,15:00\n",
);
await fs.writeFile(
  path.join(outputDir, "expressions.md"),
  [
    "# Google Sheets checker expressions",
    "",
    "The formulas below are stored in the imported workbook on the Checker sheet.",
    "",
    "C12 (isAvailable): =C13=\"available\"",
    "",
    "C13 (reasonCode):",
    sheet.getRange("C13").formulas[0][0],
    "",
    "C14 (message):",
    sheet.getRange("C14").formulas[0][0],
    "",
  ].join("\n"),
);
await fs.unlink(path.join(outputDir, "smart-campus-checker.xlsx.inspect.ndjson"));

console.log(JSON.stringify({ observed, exportedCases, outputDir }, null, 2));
