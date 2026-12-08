# Low-code implementation: Google Sheets

I prepared `task_due_date_checker.xlsx` as an importable spreadsheet, following the Week 12 workflow. It has been imported into a free Google Sheets account. The workbook has `Tasks` for entering test cases and viewing each decision, plus `Accepted Tasks` for accepted entries. The latter uses simple row formulas and leaves rejected rows blank, avoiding dynamic array formulas. To recreate the sheet, use **File → Import → Upload** and import the workbook as a new spreadsheet.

The student checked the imported formulas and sample results; a screenshot of the actual Google Sheets workbook is in `../evidence/lowcode-demo.png`. The Google Drive connector is disabled in this workspace, so the import and capture were done manually in the student's free Google account. The sample dates use `TODAY()` offsets. The formulas are also listed in `expressions.md`.
