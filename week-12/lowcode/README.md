# Low-code build: Google Sheets

The workbook is prepared for Google Sheets using its free personal account plan. Import smart-campus-checker.xlsx as a new Google spreadsheet. The Checker sheet has editable cells for start, durationMinutes, roomBlocked, and now, fixed bookings B1 and B2, and formula-driven outputs for isAvailable, reasonCode, and message.

Use the room-status dropdown in C8. Set the current-time input in C9 to 09:00 for T1–T8. The fixed booking rows are B19:D20 and the checker formulas are in C12:C14. bookings.csv provides the fixed data separately, and expressions.md lists the formulas.

The workbook was checked by recalculating T1–T8 and invalid-input examples before export and after reopening the exported XLSX. It was also imported into Google Sheets; the screenshot in evidence/lowcode-checker.png shows an available result and the fixed bookings. The user then ran T1–T8 in Google Sheets and reported that all decisions matched the contract.

The inputs are cells in the worksheet rather than a separate Google Form. No account, connector, database, or real campus data is used.
