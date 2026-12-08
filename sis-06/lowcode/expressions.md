# Google Sheets expressions

The workbook in this folder contains these formulas. Its input columns are Task name in B and Due date in C. Result is calculated in D.

`Tasks!D7`, filled through `Tasks!D30`:

```text
=IF(AND(B7="",C7=""),"",IF(TRIM(B7)="","Enter a task name",IF(LEN(TRIM(B7))>120,"Task names must be 120 characters or fewer",IF(COUNT(C7)<>1,"Choose a valid due date",IF(C7<TODAY(),"The due date cannot be in the past",IF(SUMPRODUCT(--EXACT(TRIM($B$7:B7),TRIM(B7)),--($C$7:C7=C7))>1,"That task with this due date already exists","Task added"))))))
```

The formula checks for blank rows, trims the name, enforces the 120-character limit, requires a date value, rejects dates before today, and rejects a repeated exact title/date pair. Duplicate title matching is case-sensitive.

`Accepted Tasks!B4` displays the empty-state message or a short status. Rows `6:29` show accepted rows in the same relative positions as their source rows, leaving rejected entries blank. This avoids dynamic-array functions that may not survive XLSX import:

```text
B6 =IF(Tasks!D7="Task added",Tasks!B7,"")
C6 =IF(Tasks!D7="Task added",Tasks!C7,"")
```

Fill both formulas down through row 29, adjusting the source row by one each time. The status formula in `B4` is:

```text
=IF(COUNTIF(Tasks!D7:D30,"Task added")=0,"No accepted tasks yet","Accepted tasks appear below")
```

`COUNT(C7)<>1` verifies the due-date cell contains a numeric date serial without relying on `ISNUMBER`. The sample due dates use `TODAY()` offsets so the examples keep their intended meaning when opened later. The spreadsheet error path for a failed save cannot be forced reliably in Google Sheets, so Task T8 should be recorded as `NOT RUN` there unless an actual failure is observed. Check formula behavior and date interpretation after importing because Google Sheets locale settings can affect formula separators and date entry.
