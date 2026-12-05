# Google Sheets checker expressions

The formulas below are stored in the imported workbook on the Checker sheet.

C12 (isAvailable): =C13="available"

C13 (reasonCode):
=IF(COUNT(C6,C7,C9)<>3,"invalid_time",IF(OR(C6<0,C6>=1,C9<0,C9>=1,C7<=0,C7<>INT(C7),C6+C7/1440>1),"invalid_time",IF(C6<=C9,"past_time",IF(C7>120,"too_long",IF(C8="Yes","room_blocked",IF(OR(AND(C6<$D$19,C6+C7/1440>$C$19),AND(C6<$D$20,C6+C7/1440>$C$20)),"overlap","available"))))))

C14 (message):
=IF(C13="invalid_time","Enter a whole duration from 1 to 120 minutes and an interval ending by 24:00.",IF(C13="past_time","Choose a start time later than now.",IF(C13="too_long","A booking can last at most 120 minutes.",IF(C13="room_blocked","Room A-101 is blocked.",IF(C13="overlap",IF(AND(C6<$D$19,C6+C7/1440>$C$19),"Overlaps booking B1 10:00-11:00.","Overlaps booking B2 14:00-15:00."),"Room A-101 is available "&TEXT(C6,"hh:mm")&"-"&TEXT(C6+C7/1440,"[h]:mm")&".")))))
