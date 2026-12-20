# Render log

Written by the workflows (`pipeline/log_run.py`). Minutes are wall-clock per job, rounded up like GitHub bills them.
Private repos get 2,000 free Linux minutes per month; the workflows warn at 1,500.

| Date (UTC) | Workflow | Episode | Job | Minutes | Month total | Result |
|---|---|---|---|---|---|---|
| 2026-11-13 20:41 | render-stills | _pipeline-test  | stills | 2 | 2 | running (run 43503657910) |
| 2026-11-13 21:03 | health-check | - | drive | 1 | 3 | success (run 43506564892) |
| 2026-11-13 21:03 | health-check | - | voice-voicestudio | 5 | 8 | failure (run 43506564892) |
| 2026-11-13 21:03 | health-check | - | voice-kokoro | 2 | 10 | failure (run 43506564892) |
| 2026-11-13 21:03 | health-check | - | render | 1 | 11 | skipped (run 43506564892) |
| 2026-11-13 21:03 | health-check | - | audio-mix | 1 | 12 | skipped (run 43506564892) |
| 2026-11-13 21:03 | health-check | - | report | 1 | 13 | running (run 43506564892) |
| 2026-11-13 21:11 | render-final | _pipeline-test | voice-and-mix | 4 | 17 | success (run 43503657275) |
| 2026-11-13 21:11 | render-final | _pipeline-test | render (1131-1505) | 27 | 44 | success (run 43503657275) |
| 2026-11-13 21:11 | render-final | _pipeline-test | render (0-376) | 28 | 72 | success (run 43503657275) |
| 2026-11-13 21:11 | render-final | _pipeline-test | render (377-753) | 20 | 92 | success (run 43503657275) |
| 2026-11-13 21:11 | render-final | _pipeline-test | render (754-1130) | 20 | 112 | success (run 43503657275) |
| 2026-11-13 21:11 | render-final | _pipeline-test | assemble | 1 | 113 | success (run 43503657275) |
| 2026-11-13 21:11 | render-final | _pipeline-test | log | 1 | 114 | success (run 43503657275) |
| 2026-11-13 21:17 | health-check | - | drive | 1 | 115 | success (run 43508222258) |
| 2026-11-13 21:17 | health-check | - | voice-kokoro | 6 | 121 | success (run 43508222258) |
| 2026-11-13 21:17 | health-check | - | voice-voicestudio | 5 | 126 | failure (run 43508222258) |
| 2026-11-13 21:17 | health-check | - | render | 1 | 127 | skipped (run 43508222258) |
| 2026-11-13 21:17 | health-check | - | audio-mix | 2 | 129 | success (run 43508222258) |
| 2026-11-13 21:17 | health-check | - | report | 1 | 130 | running (run 43508222258) |
| 2026-11-14 13:47 | health-check | - | drive | 1 | 131 | cancelled (run 43601452804) |
| 2026-11-14 13:47 | health-check | - | voice-voicestudio | 1 | 132 | cancelled (run 43601452804) |
| 2026-11-14 13:47 | health-check | - | voice-kokoro | 1 | 133 | cancelled (run 43601452804) |
| 2026-11-14 13:47 | health-check | - | render | 1 | 134 | cancelled (run 43601452804) |
| 2026-11-14 13:47 | health-check | - | audio-mix | 1 | 135 | cancelled (run 43601452804) |
| 2026-11-14 13:47 | health-check | - | report | 1 | 136 | running (run 43601452804) |
| 2026-11-14 13:49 | render-stills | ant-kitchen  | stills | 3 | 139 | running (run 43601452778) |
| 2026-11-14 15:36 | render-final | ant-kitchen | voice-and-mix | 3 | 142 | success (run 43601452782) |
| 2026-11-14 15:36 | render-final | ant-kitchen | render (0-315) | 53 | 195 | success (run 43601452782) |
| 2026-11-14 15:36 | render-final | ant-kitchen | render (632-947) | 89 | 284 | success (run 43601452782) |
| 2026-11-14 15:36 | render-final | ant-kitchen | render (1580-1894) | 95 | 379 | success (run 43601452782) |
| 2026-11-14 15:36 | render-final | ant-kitchen | render (1264-1579) | 48 | 427 | success (run 43601452782) |
| 2026-11-14 15:36 | render-final | ant-kitchen | render (316-631) | 103 | 530 | success (run 43601452782) |
| 2026-11-14 15:36 | render-final | ant-kitchen | render (948-1263) | 106 | 636 | success (run 43601452782) |
| 2026-11-14 15:36 | render-final | ant-kitchen | assemble | 2 | 638 | success (run 43601452782) |
| 2026-11-14 15:36 | render-final | ant-kitchen | log | 1 | 639 | success (run 43601452782) |
| 2026-11-14 18:45 | render-final | goalkeeper-still | voice-and-mix | 5 | 644 | success (run 43623117897) |
| 2026-11-14 18:45 | render-final | goalkeeper-still | render (1002-2002) | 52 | 696 | success (run 43623117897) |
| 2026-11-14 18:45 | render-final | goalkeeper-still | render (0-1001) | 39 | 735 | success (run 43623117897) |
| 2026-11-14 18:45 | render-final | goalkeeper-still | assemble | 2 | 737 | success (run 43623117897) |
| 2026-11-14 18:45 | render-final | goalkeeper-still | log | 1 | 738 | success (run 43623117897) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | voice-and-mix | 4 | 742 | success (run 43629337758) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | render (1336-1669) | 16 | 758 | success (run 43629337758) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | render (334-667) | 18 | 776 | success (run 43629337758) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | render (1670-2002) | 23 | 799 | success (run 43629337758) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | render (0-333) | 12 | 811 | success (run 43629337758) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | render (668-1001) | 23 | 834 | success (run 43629337758) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | render (1002-1335) | 12 | 846 | success (run 43629337758) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | assemble | 2 | 848 | success (run 43629337758) |
| 2026-11-14 19:24 | render-final | goalkeeper-still | log | 1 | 849 | success (run 43629337758) |
| 2026-11-14 19:56 | remix-audio | goalkeeper-still | remix | 3 | 852 | running (run 43634619138) |
| 2026-11-14 21:14 | render-final | slow-queue | voice-and-mix | 3 | 855 | success (run 43639471014) |
| 2026-11-14 21:14 | render-final | slow-queue | render (706-1058) | 17 | 872 | success (run 43639471014) |
| 2026-11-14 21:14 | render-final | slow-queue | render (1412-1764) | 14 | 886 | success (run 43639471014) |
| 2026-11-14 21:14 | render-final | slow-queue | render (353-705) | 20 | 906 | success (run 43639471014) |
| 2026-11-14 21:14 | render-final | slow-queue | render (1059-1411) | 18 | 924 | success (run 43639471014) |
| 2026-11-14 21:14 | render-final | slow-queue | render (1765-2112) | 19 | 943 | success (run 43639471014) |
| 2026-11-14 21:14 | render-final | slow-queue | render (0-352) | 21 | 964 | success (run 43639471014) |
| 2026-11-14 21:14 | render-final | slow-queue | assemble | 2 | 966 | success (run 43639471014) |
| 2026-11-14 21:14 | render-final | slow-queue | log | 1 | 967 | success (run 43639471014) |
| 2026-11-14 22:49 | render-final | slow-queue | voice-and-mix | 3 | 970 | success (run 43647779284) |
| 2026-11-14 22:49 | render-final | slow-queue | render (706-1058) | 9 | 979 | success (run 43647779284) |
| 2026-11-14 22:49 | render-final | slow-queue | render (353-705) | 12 | 991 | success (run 43647779284) |
| 2026-11-14 22:49 | render-final | slow-queue | render (1412-1764) | 12 | 1003 | success (run 43647779284) |
| 2026-11-14 22:49 | render-final | slow-queue | render (1765-2112) | 11 | 1014 | success (run 43647779284) |
| 2026-11-14 22:49 | render-final | slow-queue | render (1059-1411) | 23 | 1037 | success (run 43647779284) |
| 2026-11-14 22:49 | render-final | slow-queue | render (0-352) | 22 | 1059 | success (run 43647779284) |
| 2026-11-14 22:49 | render-final | slow-queue | assemble | 2 | 1061 | success (run 43647779284) |
| 2026-11-14 22:49 | render-final | slow-queue | log | 1 | 1062 | success (run 43647779284) |
| 2026-11-14 23:22 | render-final | coin-flip | voice-and-mix | 4 | 1066 | success (run 43650658138) |
| 2026-11-14 23:22 | render-final | coin-flip | render (1083-1443) | 16 | 1082 | success (run 43650658138) |
| 2026-11-14 23:22 | render-final | coin-flip | render (1805-2160) | 20 | 1102 | success (run 43650658138) |
| 2026-11-14 23:22 | render-final | coin-flip | render (0-360) | 21 | 1123 | success (run 43650658138) |
| 2026-11-14 23:22 | render-final | coin-flip | render (361-721) | 10 | 1133 | success (run 43650658138) |
| 2026-11-14 23:22 | render-final | coin-flip | render (1444-1804) | 16 | 1149 | success (run 43650658138) |
| 2026-11-14 23:22 | render-final | coin-flip | render (722-1082) | 18 | 1167 | success (run 43650658138) |
| 2026-11-14 23:22 | render-final | coin-flip | assemble | 3 | 1170 | success (run 43650658138) |
| 2026-11-14 23:22 | render-final | coin-flip | log | 1 | 1171 | success (run 43650658138) |
| 2026-11-15 10:55 | render-final | lift-button | voice-and-mix | 3 | 1174 | success (run 43704527048) |
| 2026-11-15 10:55 | render-final | lift-button | render (1615-1934) | 20 | 1194 | success (run 43704527048) |
| 2026-11-15 10:55 | render-final | lift-button | render (0-322) | 12 | 1206 | success (run 43704527048) |
| 2026-11-15 10:55 | render-final | lift-button | render (969-1291) | 12 | 1218 | success (run 43704527048) |
| 2026-11-15 10:55 | render-final | lift-button | render (323-645) | 16 | 1234 | success (run 43704527048) |
| 2026-11-15 10:55 | render-final | lift-button | render (646-968) | 16 | 1250 | success (run 43704527048) |
| 2026-11-15 10:55 | render-final | lift-button | render (1292-1614) | 15 | 1265 | success (run 43704527048) |
| 2026-11-15 10:55 | render-final | lift-button | assemble | 2 | 1267 | success (run 43704527048) |
| 2026-11-15 10:55 | render-final | lift-button | log | 1 | 1268 | success (run 43704527048) |
| 2026-11-15 16:34 | render-final | tickle | voice-and-mix | 3 | 1271 | success (run 43733594780) |
| 2026-11-15 16:34 | render-final | tickle | render (1396-1744) | 19 | 1290 | success (run 43733594780) |
| 2026-11-15 16:34 | render-final | tickle | render (1745-2092) | 22 | 1312 | success (run 43733594780) |
| 2026-11-15 16:34 | render-final | tickle | render (1047-1395) | 12 | 1324 | success (run 43733594780) |
| 2026-11-15 16:34 | render-final | tickle | render (698-1046) | 23 | 1347 | success (run 43733594780) |
| 2026-11-15 16:34 | render-final | tickle | render (0-348) | 20 | 1367 | success (run 43733594780) |
| 2026-11-15 16:34 | render-final | tickle | render (349-697) | 16 | 1383 | success (run 43733594780) |
| 2026-11-15 16:34 | render-final | tickle | assemble | 3 | 1386 | success (run 43733594780) |
| 2026-11-15 16:34 | render-final | tickle | log | 1 | 1387 | success (run 43733594780) |
| 2026-11-15 18:22 | render-final | toast | voice-and-mix | 3 | 1390 | success (run 43745676065) |
| 2026-11-15 18:22 | render-final | toast | render (1360-2039) | 3 | 1393 | success (run 43745676065) |
| 2026-11-15 18:22 | render-final | toast | render (680-1359) | 2 | 1395 | success (run 43745676065) |
| 2026-11-15 18:22 | render-final | toast | render (0-679) | 3 | 1398 | success (run 43745676065) |
| 2026-11-15 18:22 | render-final | toast | assemble | 2 | 1400 | success (run 43745676065) |
| 2026-11-15 18:22 | render-final | toast | log | 1 | 1401 | success (run 43745676065) |
| 2026-11-15 22:50 | render-final | pole | voice-and-mix | 3 | 1404 | success (run 43770792582) |
| 2026-11-15 22:50 | render-final | pole | render (654-1307) | 2 | 1406 | success (run 43770792582) |
| 2026-11-15 22:50 | render-final | pole | render (0-653) | 3 | 1409 | success (run 43770792582) |
| 2026-11-15 22:50 | render-final | pole | render (1308-1960) | 3 | 1412 | success (run 43770792582) |
| 2026-11-15 22:50 | render-final | pole | assemble | 2 | 1414 | success (run 43770792582) |
| 2026-11-15 22:50 | render-final | pole | log | 1 | 1415 | success (run 43770792582) |
| 2026-11-16 06:15 | render-final | silent | voice-and-mix | 3 | 1418 | success (run 43814738293) |
| 2026-11-16 06:15 | render-final | silent | render (642-1283) | 3 | 1421 | success (run 43814738293) |
| 2026-11-16 06:15 | render-final | silent | render (1284-1923) | 3 | 1424 | success (run 43814738293) |
| 2026-11-16 06:15 | render-final | silent | render (0-641) | 3 | 1427 | success (run 43814738293) |
| 2026-11-16 06:15 | render-final | silent | assemble | 2 | 1429 | success (run 43814738293) |
| 2026-11-16 06:15 | render-final | silent | log | 1 | 1430 | success (run 43814738293) |
| 2026-11-16 21:11 | render-final | first-offer | voice-and-mix | 4 | 1434 | success (run 43956041968) |
| 2026-11-16 21:11 | render-final | first-offer | render (0-678) | 4 | 1438 | success (run 43956041968) |
| 2026-11-16 21:11 | render-final | first-offer | render (679-1357) | 3 | 1441 | success (run 43956041968) |
| 2026-11-16 21:11 | render-final | first-offer | render (1358-2035) | 3 | 1444 | success (run 43956041968) |
| 2026-11-16 21:11 | render-final | first-offer | assemble | 2 | 1446 | success (run 43956041968) |
| 2026-11-16 21:11 | render-final | first-offer | log | 1 | 1447 | success (run 43956041968) |
| 2026-11-17 05:08 | render-final | winner | voice-and-mix | 4 | 1451 | success (run 44020846226) |
| 2026-11-17 05:08 | render-final | winner | render (0-693) | 4 | 1455 | success (run 44020846226) |
| 2026-11-17 05:08 | render-final | winner | render (1388-2079) | 3 | 1458 | success (run 44020846226) |
| 2026-11-17 05:08 | render-final | winner | render (694-1387) | 2 | 1460 | success (run 44020846226) |
| 2026-11-17 05:08 | render-final | winner | assemble | 3 | 1463 | success (run 44020846226) |
| 2026-11-17 05:08 | render-final | winner | log | 1 | 1464 | success (run 44020846226) |
| 2026-11-20 12:13 | render-final | gta-army | voice-and-mix | 4 | 1468 | success (run 44732930535) |
| 2026-11-20 12:13 | render-final | gta-army | render (709-1417) | 3 | 1471 | success (run 44732930535) |
| 2026-11-20 12:13 | render-final | gta-army | render (1418-2126) | 3 | 1474 | success (run 44732930535) |
| 2026-11-20 12:13 | render-final | gta-army | render (0-708) | 3 | 1477 | success (run 44732930535) |
| 2026-11-20 12:13 | render-final | gta-army | assemble | 2 | 1479 | success (run 44732930535) |
| 2026-11-20 12:13 | render-final | gta-army | log | 1 | 1480 | success (run 44732930535) |
| 2026-11-20 | local stills | gta-ufo | 17 stills + 6 re-check (scale 0.3) | - | - | built (cheap mode, 1 builder): camp/road/lab/darkroom drawn in story.tsx; not committed |
| 2026-11-20 13:52 | render-final | gta-ufo | voice-and-mix | 3 | 1483 | success (run 44743393121) |
| 2026-11-20 13:52 | render-final | gta-ufo | render (1446-2168) | 3 | 1486 | success (run 44743393121) |
| 2026-11-20 13:52 | render-final | gta-ufo | render (0-722) | 18 | 1504 | success (run 44743393121) |
| 2026-11-20 13:52 | render-final | gta-ufo | render (723-1445) | 3 | 1507 | success (run 44743393121) |
| 2026-11-20 13:52 | render-final | gta-ufo | assemble | 13 | 1520 | success (run 44743393121) |
| 2026-11-20 13:52 | render-final | gta-ufo | log | 1 | 1521 | success (run 44743393121) |
| 2026-11-20 14:17 | render-final | gta-redlight | voice-and-mix | 3 | 1524 | success (run 44750546862) |
| 2026-11-20 14:17 | render-final | gta-redlight | render (731-1461) | 4 | 1528 | success (run 44750546862) |
| 2026-11-20 14:17 | render-final | gta-redlight | render (1462-2190) | 2 | 1530 | success (run 44750546862) |
| 2026-11-20 14:17 | render-final | gta-redlight | render (0-730) | 4 | 1534 | success (run 44750546862) |
| 2026-11-20 14:17 | render-final | gta-redlight | assemble | 3 | 1537 | success (run 44750546862) |
| 2026-11-20 14:17 | render-final | gta-redlight | log | 1 | 1538 | success (run 44750546862) |
| 2026-11-20 20:13 | render-final | gta-radio | voice-and-mix | 3 | 1541 | success (run 44808334770) |
| 2026-11-20 20:13 | render-final | gta-radio | render (0-731) | 3 | 1544 | success (run 44808334770) |
| 2026-11-20 20:13 | render-final | gta-radio | render (1464-2195) | 3 | 1547 | success (run 44808334770) |
| 2026-11-20 20:13 | render-final | gta-radio | render (732-1463) | 3 | 1550 | success (run 44808334770) |
| 2026-11-20 20:13 | render-final | gta-radio | assemble | 2 | 1552 | success (run 44808334770) |
| 2026-11-20 20:13 | render-final | gta-radio | log | 1 | 1553 | success (run 44808334770) |
| 2026-11-21 | local stills | wi-gta-nosleep | 17 stills @0.4 (Golden Neon kit, 2 fix rounds) | - | - | ~1.3 s/still incl. overhead; tsc ok; voice bm_george pending in CI |
| 2026-11-21 10:06 | render-final | wi-gta-nosleep | voice-and-mix | 3 | 1556 | success (run 44892202134) |
| 2026-11-21 10:06 | render-final | wi-gta-nosleep | render (0-888) | 3 | 1559 | success (run 44892202134) |
| 2026-11-21 10:06 | render-final | wi-gta-nosleep | render (1778-2664) | 3 | 1562 | success (run 44892202134) |
| 2026-11-21 10:06 | render-final | wi-gta-nosleep | render (889-1777) | 2 | 1564 | success (run 44892202134) |
| 2026-11-21 10:06 | render-final | wi-gta-nosleep | assemble | 2 | 1566 | success (run 44892202134) |
| 2026-11-21 10:06 | render-final | wi-gta-nosleep | log | 1 | 1567 | success (run 44892202134) |
| 2026-11-21 | local stills | wi-gta-leonida | 20 stills @0.4 (fixed Golden Neon kit, 1 fix round) | - | - | ~1.4 s/still; tsc ok; contact sheet scratchpad wi2/r2/sheet.jpg; voice bm_george pending in CI |
| 2026-11-21 10:39 | render-final | wi-gta-leonida | voice-and-mix | 3 | 1570 | success (run 44894907117) |
| 2026-11-21 10:39 | render-final | wi-gta-leonida | render (0-713) | 2 | 1572 | success (run 44894907117) |
| 2026-11-21 10:39 | render-final | wi-gta-leonida | render (714-1427) | 2 | 1574 | success (run 44894907117) |
| 2026-11-21 10:39 | render-final | wi-gta-leonida | render (1428-2140) | 2 | 1576 | success (run 44894907117) |
| 2026-11-21 10:39 | render-final | wi-gta-leonida | assemble | 2 | 1578 | success (run 44894907117) |
| 2026-11-21 10:39 | render-final | wi-gta-leonida | log | 1 | 1579 | success (run 44894907117) |
| 2026-11-21 13:33 | health-check | - | voice-kokoro | 5 | 1584 | success (run 44908447024) |
| 2026-11-21 13:33 | health-check | - | render | 13 | 1597 | success (run 44908447024) |
| 2026-11-21 13:33 | health-check | - | voice-voicestudio | 5 | 1602 | failure (run 44908447024) |
| 2026-11-21 13:33 | health-check | - | drive | 1 | 1603 | success (run 44908447024) |
| 2026-11-21 13:33 | health-check | - | audio-mix | 1 | 1604 | success (run 44908447024) |
| 2026-11-21 13:33 | health-check | - | report | 1 | 1605 | running (run 44908447024) |

## 2026-11-21 wi-gta-nosleep REMAKE in Stick3D + Golden Neon (stills only, local, not pushed/published)
- story.tsx rewritten: one persistent ThreeCanvas (pack puppets/rooms, @remotion/three, gl swangle) + What-If SVG HUD on top;
  16 cue-driven shots (hook sting at frame 0, choice cards once, counter 0->17->24->36->60, 264 H record, DAY 30 glitch,
  microsleep blackouts, 14 H asleep, speedrun loop, question card). Dip-through-black place changes, HUD hidden in dips.
- Reused from the pack / Stick3DTest: REMY3D look (+ series beanie), NEON3D floor/wall colours, Lights, Grade, Shaft, Dust,
  Person/Billboard puppets, Floor/WallDoor/SideWall/Shelf/Lamp/Monitor/Cabinet/Rug, Cam (Catmull-Rom + FOV kicks/impacts),
  Taxi, Barrier, Curtain, SpotCone. New: library/stick3d/neon.tsx (Halo, FloorPool, NeonBar, HeroLight, Motes, Panel,
  NeonSign, NeonClock, NightWindow, NeonPoster); puppet.ts: beanie/pom, flattop hair, collar, moods tired/sleep/sick/dizzy,
  lids/bags/nod. Stills (rough 2.85 w/s timing) checked; contact sheet library/previews/whatif/wi-gta-nosleep-stick3d.png.
- ~2 s per half-scale still locally (swangle). Real timing comes from words.json at render time (all beats cue-driven).
| 2026-11-21 13:49 | render-stills | wi-gta-nosleep  | stills | 2 | 1607 | running (run 44910624186) |
| 2026-11-21 13:59 | render-stills | wi-gta-nosleep  | stills | 1 | 1608 | running (run 44911562601) |
- 2026-11-21 (later): What If #1 now uses 12 Blender props (library/models, built by workflow blender-models) via
  library/stick3d/glb.tsx, and a per-scene lighting rig (key + fill + gold rim + hero pool + motivated practicals:
  lamp/TV/neon/window, cyan game light on the road, footlights on stage, gold calendar/blocks, coral stations).
| 2026-11-21 14:08 | render-stills | wi-gta-nosleep  | stills | 2 | 1610 | running (run 44912243381) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | voice-and-mix | 27 | 1637 | success (run 44912499914) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | render (0-484) | 16 | 1653 | success (run 44912499914) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | render (1940-2424) | 17 | 1670 | success (run 44912499914) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | render (485-969) | 9 | 1679 | success (run 44912499914) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | render (970-1454) | 11 | 1690 | success (run 44912499914) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | render (1455-1939) | 12 | 1702 | success (run 44912499914) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | render (2425-2905) | 16 | 1718 | success (run 44912499914) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | assemble | 3 | 1721 | success (run 44912499914) |
| 2026-11-21 14:55 | render-final | wi-gta-nosleep | log | 1 | 1722 | success (run 44912499914) |
| 2026-11-21 16:01 | remix-audio | wi-gta-nosleep | remix | 3 | 1725 | running (run 44922080023) |
| 2026-11-21 16:03 | health-check | - | render | 13 | 1738 | success (run 44921323863) |
| 2026-11-21 16:03 | health-check | - | voice-voicestudio | 6 | 1744 | failure (run 44921323863) |
| 2026-11-21 16:03 | health-check | - | drive | 1 | 1745 | success (run 44921323863) |
| 2026-11-21 16:03 | health-check | - | voice-kokoro | 3 | 1748 | success (run 44921323863) |
| 2026-11-21 16:03 | health-check | - | audio-mix | 1 | 1749 | success (run 44921323863) |
| 2026-11-21 16:03 | health-check | - | report | 1 | 1750 | running (run 44921323863) |
| 2026-11-21 16:10 | remix-audio | wi-gta-nosleep | remix | 2 | 1752 | running (run 44922935325) |
| 2026-11-21 16:23 | render-stills | wi-gta-nosleep  | stills | 3 | 1755 | running (run 44924099317) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | voice-and-mix | 4 | 1759 | success (run 44924099314) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | render (0-534) | 4 | 1763 | cancelled (run 44924099314) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | render (2140-2674) | 4 | 1767 | cancelled (run 44924099314) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | render (1605-2139) | 4 | 1771 | cancelled (run 44924099314) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | render (535-1069) | 4 | 1775 | cancelled (run 44924099314) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | render (2675-3207) | 4 | 1779 | cancelled (run 44924099314) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | render (1070-1604) | 4 | 1783 | cancelled (run 44924099314) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | log | 1 | 1784 | cancelled (run 44924099314) |
| 2026-11-21 16:28 | render-final | wi-gta-nosleep | assemble | 1 | 1785 | cancelled (run 44924099314) |
- 2026-11-21 What If 1 picture redo (owner: lighting, shadows, camera through cuts): walls/floors now LIT (Surface `lit`
  Lambert + `gain` 3.2 for the dark linear canvas output) with brighter navy/wood/carpet colours; rig = ambient 0.85 +
  sky/ground bounce 1.0 + warm key (shadow-casting, PCF soft 1024) + gold rim + hero pool + practicals; bed light toned
  down. Shadows: drop shadow of every standing puppet (silhouette on the floor away from the key) + pack contact blobs +
  blobs under Blender props (Glb `blob`); shadow maps on, but under swangle they barely show -> the drop/blob shadows
  carry the look. Camera: piecewise-linear moves (no ease to a stop), the whole film trucks LEFT + pushes in, whip-pan
  carry-over (8 f) out of and into every place change. Stills ~2.8 s avg (max 3.3) vs ~1.9 s before.
| 2026-11-21 16:54 | render-stills | wi-gta-nosleep  | stills | 3 | 1788 | running (run 44926962631) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | voice-and-mix | 3 | 1791 | success (run 44927000990) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | render (535-1069) | 16 | 1807 | success (run 44927000990) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | render (1070-1604) | 21 | 1828 | success (run 44927000990) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | render (1605-2139) | 22 | 1850 | success (run 44927000990) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | render (2675-3206) | 22 | 1872 | success (run 44927000990) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | render (0-534) | 20 | 1892 | success (run 44927000990) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | render (2140-2674) | 12 | 1904 | success (run 44927000990) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | assemble | 3 | 1907 | success (run 44927000990) |
| 2026-11-21 17:20 | render-final | wi-gta-nosleep | log | 1 | 1908 | success (run 44927000990) |
| 2026-11-21 18:30 | health-check | - | voice-kokoro | 4 | 1912 | success (run 44934711776) |
| 2026-11-21 18:30 | health-check | - | render | 14 | 1926 | success (run 44934711776) |
| 2026-11-21 18:30 | health-check | - | drive | 1 | 1927 | success (run 44934711776) |
| 2026-11-21 18:30 | health-check | - | voice-voicestudio | 4 | 1931 | failure (run 44934711776) |
| 2026-11-21 18:30 | health-check | - | audio-mix | 2 | 1933 | success (run 44934711776) |
| 2026-11-21 18:30 | health-check | - | report | 1 | 1934 | running (run 44934711776) |
| 2026-11-21 18:35 | render-stills | wi-gta-nosleep  | stills | 3 | 1937 | running (run 44936135336) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | voice-and-mix | 3 | 1940 | success (run 44936176684) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | render (0-273) | 17 | 1957 | success (run 44936176684) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | render (822-1095) | 6 | 1963 | success (run 44936176684) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | render (548-821) | 14 | 1977 | success (run 44936176684) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | render (1096-1369) | 14 | 1991 | success (run 44936176684) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | render (274-547) | 13 | 2004 | success (run 44936176684) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | render (1370-1643) | 9 | 2013 | success (run 44936176684) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | assemble | 2 | 2015 | success (run 44936176684) |
| 2026-11-21 18:54 | render-final | wi-gta-nosleep | log | 1 | 2016 | success (run 44936176684) |

2026-11-21 wi-gta-leonida REMAKE in Stick3D (builder agent): story.tsx rewritten like What If 1 (REMY3D + beanie, lit toon sets, drop/blob shadows,
linear camera + gentle whip at place changes), 15 shots / 9 places (home, Miami street, wishlist dioramas, golf pond, Florida map diorama,
beach sky, house in storm, game/real split, sunset beach). New Blender props: suitcase, palm_tree, beach_umbrella, sports_car, golf_flag,
alligator, flat_tv (+ library/stick3d/leonida.tsx). 19 local stills (half scale, swangle, rough timing) checked: no caption words on screen
(slogan shown before it is spoken, fades when said), figures above the caption band, sets lit. Contact sheet:
library/previews/whatif/wi-gta-leonida-stick3d.png. Note: three's ExtrudeGeometry drops the caps of the Florida outline -> separate ShapeGeometry cap.
| 2026-11-21 18:57 | render-stills | wi-gta-leonida  | stills | 3 | 2019 | running (run 44938171741) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | voice-and-mix | 4 | 2023 | success (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (1400-1679) | 3 | 2026 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (560-839) | 3 | 2029 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (0-279) | 3 | 2032 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (1120-1399) | 3 | 2035 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (280-559) | 3 | 2038 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (840-1119) | 3 | 2041 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | log | 1 | 2042 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | assemble | 1 | 2043 | cancelled (run 44938267008) |
- 2026-11-21 What If 1 re-edit (owner: "no cuts, one sequence"): 23 SHOTS (each script line = 1-2 shots, own framing +
  short in-shot move), hard cuts on line changes, 5 transitions via @remotion/transitions 4.0.290 (slide into study,
  fade into 1964, wipe into DAY 30, fade into Randy's bedroom, slide into the ask; 10 f each, outgoing shot extended so
  cues stay on the voice). Sub-shots share the parent scene clock (HUD/counter continue across the cut). Stills ~3.1 s.
| 2026-11-21 19:03 | render-final | wi-gta-leonida | voice-and-mix | 4 | 2047 | success (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (1400-1679) | 3 | 2050 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (560-839) | 3 | 2053 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (0-279) | 3 | 2056 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (1120-1399) | 3 | 2059 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (280-559) | 3 | 2062 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | render (840-1119) | 3 | 2065 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | log | 1 | 2066 | cancelled (run 44938267008) |
| 2026-11-21 19:03 | render-final | wi-gta-leonida | assemble | 1 | 2067 | cancelled (run 44938267008) |
| 2026-11-21 19:12 | health-check | - | voice-voicestudio | 5 | 2072 | failure (run 44938853872) |
| 2026-11-21 19:12 | health-check | - | render | 9 | 2081 | cancelled (run 44938853872) |
| 2026-11-21 19:12 | health-check | - | drive | 1 | 2082 | success (run 44938853872) |
| 2026-11-21 19:12 | health-check | - | voice-kokoro | 5 | 2087 | success (run 44938853872) |
| 2026-11-21 19:12 | health-check | - | audio-mix | 2 | 2089 | success (run 44938853872) |
| 2026-11-21 19:12 | health-check | - | report | 1 | 2090 | running (run 44938853872) |
| 2026-11-21 19:14 | render-stills | wi-gta-nosleep  | stills | 4 | 2094 | running (run 44939600514) |
2026-11-21 wi-gta-leonida RE-EDIT (real shots + cuts): 26 shots (14 lines -> 1-2 shots each: wide / medium / insert, own short
camera move per shot), hard cuts on line changes, 5 x 10-frame @remotion/transitions (slide miami, wipe gators, fade tv,
slide rules, fade ask), sub-shots share the parent HUD clock. Couch drawn without its coral pillow. 29 local stills checked;
contact sheet rebuilt (library/previews/whatif/wi-gta-leonida-stick3d.png).
| 2026-11-21 19:23 | render-stills | wi-gta-leonida  | stills | 3 | 2097 | running (run 44940457257) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | voice-and-mix | 4 | 2101 | success (run 44939643924) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | render (0-340) | 19 | 2120 | success (run 44939643924) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | render (341-681) | 17 | 2137 | success (run 44939643924) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | render (1364-1704) | 18 | 2155 | success (run 44939643924) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | render (1705-2044) | 13 | 2168 | success (run 44939643924) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | render (682-1022) | 13 | 2181 | success (run 44939643924) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | render (1023-1363) | 10 | 2191 | success (run 44939643924) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | assemble | 2 | 2193 | success (run 44939643924) |
| 2026-11-21 19:35 | render-final | wi-gta-nosleep | log | 1 | 2194 | success (run 44939643924) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | voice-and-mix | 3 | 2197 | success (run 44947593679) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | render (1730-2075) | 8 | 2205 | success (run 44947593679) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | render (692-1037) | 12 | 2217 | success (run 44947593679) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | render (346-691) | 22 | 2239 | success (run 44947593679) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | render (0-345) | 19 | 2258 | success (run 44947593679) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | render (1384-1729) | 21 | 2279 | success (run 44947593679) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | render (1038-1383) | 20 | 2299 | success (run 44947593679) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | assemble | 2 | 2301 | success (run 44947593679) |
| 2026-11-21 21:07 | render-final | wi-gta-leonida | log | 1 | 2302 | success (run 44947593679) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | voice-and-mix | 3 | 2305 | success (run 45038579654) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | render (1362-1815) | 11 | 2316 | success (run 45038579654) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | render (2270-2718) | 17 | 2333 | success (run 45038579654) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | render (908-1361) | 21 | 2354 | success (run 45038579654) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | render (0-453) | 25 | 2379 | success (run 45038579654) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | render (1816-2269) | 10 | 2389 | success (run 45038579654) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | render (454-907) | 26 | 2415 | success (run 45038579654) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | assemble | 3 | 2418 | success (run 45038579654) |
| 2026-11-22 15:59 | render-final | wi-gta-nosleep | log | 1 | 2419 | success (run 45038579654) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | voice-and-mix | 4 | 2423 | success (run 45038587691) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | render (0-465) | 24 | 2447 | success (run 45038587691) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | render (2330-2792) | 12 | 2459 | success (run 45038587691) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | render (1398-1863) | 17 | 2476 | success (run 45038587691) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | render (932-1397) | 15 | 2491 | success (run 45038587691) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | render (1864-2329) | 29 | 2520 | success (run 45038587691) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | render (466-931) | 12 | 2532 | success (run 45038587691) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | assemble | 3 | 2535 | success (run 45038587691) |
| 2026-11-22 16:34 | render-final | wi-gta-leonida | log | 1 | 2536 | success (run 45038587691) |
- 2026-11-22 What If 1 BRIGHT DAYLIGHT restyle (owner go + Motion Design rules): library/stick3d/daylight.tsx (DaySky +
  haze fog + sun sprite, SunRig = one warm sun + sky fill, DayGround, CityBackdrop, Palms, Clouds, WindowWall,
  SunPatch, disp() for `linear flat` colours). Every set re-done in daylight (sunny den with window onto a hazy city,
  bright clinic, desert highway with mesas/cacti, red-curtain theatre, sunlit 1964 San Diego room, bright studio,
  bright calendar set, dawn bedroom, outdoor plaza). Place changes = SHAPE MORPH (key object squashes 8 %, grows,
  floods with the next scene colour, next shot 93 -> 100 %); HUD text word-by-word soft-to-sharp with rise; camera
  fast-then-slow inside each shot. 6 new Blender models. Stills ~4.1 s avg (max ~7 s on morph frames: 2 canvases).
| 2026-11-22 20:47 | render-stills | wi-gta-nosleep  | stills | 4 | 2540 | running (run 45068120430) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | voice-and-mix | 4 | 2544 | success (run 45068163389) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | render (1260-1679) | 28 | 2572 | success (run 45068163389) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | render (420-839) | 27 | 2599 | success (run 45068163389) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | render (2100-2515) | 18 | 2617 | success (run 45068163389) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | render (840-1259) | 25 | 2642 | success (run 45068163389) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | render (1680-2099) | 19 | 2661 | success (run 45068163389) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | render (0-419) | 20 | 2681 | success (run 45068163389) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | assemble | 2 | 2683 | success (run 45068163389) |
| 2026-11-22 21:17 | render-final | wi-gta-nosleep | log | 1 | 2684 | success (run 45068163389) |
| 2026-11-22 22:03 | health-check | - | render | 12 | 2696 | success (run 45074484640) |
| 2026-11-22 22:03 | health-check | - | voice-kokoro | 4 | 2700 | success (run 45074484640) |
| 2026-11-22 22:03 | health-check | - | voice-voicestudio | 4 | 2704 | failure (run 45074484640) |
| 2026-11-22 22:03 | health-check | - | drive | 1 | 2705 | success (run 45074484640) |
| 2026-11-22 22:03 | health-check | - | audio-mix | 2 | 2707 | success (run 45074484640) |
| 2026-11-22 22:03 | health-check | - | report | 1 | 2708 | running (run 45074484640) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | voice-and-mix | 4 | 2712 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (880-1319) | 20 | 2732 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (0-439) | 27 | 2759 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (2200-2637) | 17 | 2776 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (1320-1759) | 26 | 2802 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (1760-2199) | 19 | 2821 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (440-879) | 29 | 2850 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | assemble | 2 | 2852 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | log | 1 | 2853 | success (run 45074484655) |
- 2026-11-26 What If 2 (wi-gta-leonida) BRIGHT DAYLIGHT restyle (builder wt2-leonida, same look/rules as What If 1):
  sunny apartment with window, humid Miami street, wishlist boardwalk by the sea, golf course pond + gator, 3D Florida
  map on a table on a sea terrace (storm over it for lightning), beach noon -> 4 pm storm, Florida flat with storm-track
  TV, house in the storm (rulebook), game grid vs storm beach (respawn), sunset beach with A-D ICON cards (no double
  text). 26 shots, hard cuts, 12 shape morphs (every place change), a NAMED camera move per shot (push-in, orbit,
  tracking, dolly zoom x2, crane + land x3, crane up, pull back x3, low hero angle x4, top-down x2). No new Blender
  models (reused palm_tree, suitcase, alligator, golf_flag, beach_umbrella, sports_car, flat_tv, game_controller,
  window_frame, city_block, cloud_puff); navy couch replaced by a bright box couch. Local stills (half scale,
  swangle, rough 2.85 w/s timing): 32 frames, avg 5.4 s, max 10.4 s (morph frames). 2 fix rounds (HUD spacing,
  framing of golf low angle/orbit/crane up/death trophy, brighter tv room + house).
| 2026-11-26 17:34 | render-stills | wi-gta-leonida  | stills | 4 | 2857 | running (run 45868340758) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | voice-and-mix | 4 | 2861 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (880-1319) | 20 | 2881 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (0-439) | 27 | 2908 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (2200-2637) | 17 | 2925 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (1320-1759) | 26 | 2951 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (1760-2199) | 19 | 2970 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | render (440-879) | 29 | 2999 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | assemble | 2 | 3001 | success (run 45074484655) |
| 2026-11-22 22:25 | render-final | wi-gta-nosleep | log | 1 | 3002 | success (run 45074484655) |

## 2026-11-26 wi-gta-physics (WHAT IF #3) built - bright daylight Stick3D, stills checked (not rendered final)
episodes/wi-gta-physics/{episode.json, story.tsx, sound.json, metadata.json}; script.txt + RESEARCH.md unchanged.
18 shots, hard cuts + 8 shape morphs (place changes), one NAMED camera move per shot: hook crane+land, hookb push-in
(cyan game jump arc), test1 tracking/truck, gravity DOLLY ZOOM down the facade, fall orbit, fallb low angle (gravity vs
air arrows, TERMINAL VELOCITY label timed after the caption), chute pull back (reveal canopy), stairs tracking, test2
low hero angle, math crane up with the lifted car to the floor-3 mark (IMPACT SPEED 050 + gauge), energy top-down
(bars x2 speed / x4 energy), energyb push-in ("+" turns into "x"), belt orbit (seated crash dummy, dark belts, gold
force cones, abstract impact ring - no gore), test3 tracking (cyan ghost pops back up), survive pull back (>95% / ~85%
bars), zone low-angle push-in (30 sign, kids on the zebra), respawn push-in (cyan respawn icon vs gold save card "1"),
ask crane+land (COMMENT A, B OR C cards). 7 new Blender models (README table). Stills at half scale, swangle, rough
2.85 w/s timing: 2 fix rounds (sky had a ground skyline behind the jumper; belt camera was behind the foam block +
coral cones read badly -> removed block, gold cones; math crane now follows the car; zone kids lifted above captions).
Contact sheet library/previews/whatif/wi-gta-physics-stick3d.png. Next: GO_FINAL only on the owner's word.
| 2026-11-26 17:35 | render-stills | wi-gta-physics  | stills | 1 | 3003 | running (run 45868875332) |
| 2026-11-26 17:38 | render-stills | wi-gta-physics  | stills | 4 | 3007 | running (run 45868954776) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | voice-and-mix | 4 | 3011 | success (run 45868417105) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | render (1018-1526) | 18 | 3029 | success (run 45868417105) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | render (0-508) | 27 | 3056 | success (run 45868417105) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | render (509-1017) | 25 | 3081 | success (run 45868417105) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | render (1527-2035) | 29 | 3110 | success (run 45868417105) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | render (2545-3053) | 15 | 3125 | success (run 45868417105) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | render (2036-2544) | 15 | 3140 | success (run 45868417105) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | assemble | 2 | 3142 | success (run 45868417105) |
| 2026-11-26 18:04 | render-final | wi-gta-leonida | log | 1 | 3143 | success (run 45868417105) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | voice-and-mix | 4 | 3147 | success (run 45868954706) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | render (0-446) | 24 | 3171 | success (run 45868954706) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | render (2235-2680) | 24 | 3195 | success (run 45868954706) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | render (1341-1787) | 20 | 3215 | success (run 45868954706) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | render (894-1340) | 13 | 3228 | success (run 45868954706) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | render (1788-2234) | 22 | 3250 | success (run 45868954706) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | render (447-893) | 11 | 3261 | success (run 45868954706) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | assemble | 2 | 3263 | success (run 45868954706) |
| 2026-11-26 18:33 | render-final | wi-gta-physics | log | 1 | 3264 | success (run 45868954706) |
2026-11-26 ~23:00 BUILD wi-gta-healing (What If #4, builder in its own worktree): episode.json/sound.json/metadata.json/story.tsx.
Bright daylight Stick3D, Remy + beanie, motif = cyan GAME health bar (refills in a blink) vs gold REAL timeline bar.
17 shots, one named move each: hook crane+land (WHAT IF #4), hookb push-in (chips, cyan bar jumps full, gold bar
appears), test1 tracking (gold spark = small cut, cyan ghost, bar dips + snaps back), cut ORBIT (plaster finger insert,
~1 WEEK), layers crane+land (skin cross-section, fibres knit, 12 month cells), scar low hero angle (100% vs ~80%), test2
pull back (donor centre, cyan hologram burger), plasma push-in (stylised bag, ~1 DAY), cells tracking (red-cell discs
pop up, 4-6 WEEKS), calendar DOLLY ZOOM (8-week calendar crosses off, 8+ WEEKS), test3 orbit (cast + sling, ghost jogs
off the parked car), xray push-in (bone knits, 6-8 WEEKS), xrayb pull back (bad break, 3-6 MONTHS), rest top-down
(burger crossed out, bed/apple/moon icons), realbar tracking (giant real bar on the lawn), outro crane up (cyan full vs
gold creeping + day ticks), ask crane+land (A CUT / A BREAK / A SPRAIN / OTHER). 7 place-change shape morphs.
8 new Blender models (burger, plaster, picnic_table, donation_chair, blood_bag_stand, xray_lightbox, arm_cast,
hospital_bed; README table); arm_cast rebuilt once (sling strap crossed the face). Stills half scale, swangle, rough
2.85 w/s: 2 fix rounds (framing of cut/layers/scar/plasma/xray/realbar, duplicate Remy in cells, red cells too dark,
calendar HUD clutter, ghost off-screen, ask card text overflow). Contact sheet
library/previews/whatif/wi-gta-healing-stick3d.png. Not rendered, no GO_FINAL: owner decides.
| 2026-11-26 22:48 | render-stills | wi-gta-healing  | stills | 3 | 3267 | running (run 45906832749) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | voice-and-mix | 6 | 3273 | success (run 45906889106) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | render (1564-1954) | 22 | 3295 | success (run 45906889106) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | render (391-781) | 19 | 3314 | success (run 45906889106) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | render (1955-2344) | 18 | 3332 | success (run 45906889106) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | render (782-1172) | 16 | 3348 | success (run 45906889106) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | render (1173-1563) | 15 | 3363 | success (run 45906889106) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | render (0-390) | 16 | 3379 | success (run 45906889106) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | assemble | 2 | 3381 | success (run 45906889106) |
| 2026-11-26 23:15 | render-final | wi-gta-healing | log | 1 | 3382 | success (run 45906889106) |
2026-11-27 ~01:30 BUILD wi-gta-money (What If #5, builder in its own worktree): episode.json/sound.json/metadata.json/story.tsx.
Bright daylight Stick3D, Remy + beanie, motif = cyan GAME "$" counter that JUMPS (no roll-up) vs real stylised cash
(green bricks of 1,000 bills, no banknote images/portraits/serials) with weight, height and counting time.
18 shots, one named move each: hook crane+land (WHAT IF #5), hookb push-in (counter $0 -> $1,000,000 + cyan coin),
hookc low hero angle (Remy + duffel), test1 tracking (Remy hauls the bag, coin pops, counter jumps), bill push-in (one
bill on the kitchen scale, ~1 G), tenk top-down (10 bricks land, x 10,000), weight ORBIT (duffel on floor scale 10.0 +
potato sack, ~10 KG), tower crane up (10 bricks ~ Remy's height + tape, ~1 M), test2 pull back (park table, counter jumps),
count truck (1 bill/s, clock + 0:00:01 timer), countb DOLLY ZOOM (time-lapse to 2:46:40, ~2.8 H, sweaty thumb), test3
orbit (bank hall, deposit lands), bank push-in (form flies to the government icon, > $10,000), split top-down (pile
splits into $9K piles, red X, ILLEGAL stamp), recap pull back (Remy hunched, counter), recapb tracking (bag / thumb /
paperwork icons), outro crane up (cyan coin floats vs bag on the scale, ~10 KG), ask crane+land (SAVE IT / A HOUSE /
A CAR / SHARE IT). 4 place-change shape morphs (plaza -> kitchen -> park -> bank -> plaza).
8 new Blender models (cash_bill, cash_brick, duffel_bag, kitchen_scale, potato_sack, desk_clock, kitchen_counter,
bank_counter; README table). Stills half scale, swangle, rough 2.85 w/s: 2 fix rounds (framing of hookc/bill/tenk/
weight/tower/count/bank/split, piles hiding Remy, clock cut off). Contact sheet
library/previews/whatif/wi-gta-money-stick3d.png. Not rendered, no GO_FINAL: owner decides.
2026-11-27 BUILD wi-gta-breath (What If #6, builder in its own worktree): episode.json/sound.json/metadata.json/story.tsx +
library/stick3d/water.tsx (new, cheap water: translucent planes, caustic nets, light shafts, bubbles, underwater fog dome).
Motif = cyan GAME air bar (bubbles, barely moves) vs gold REAL breath timer (lungs/stopwatch). 16 shots, one named move
each: hook crane+land (pier, WHAT IF #6), hookb top-down (cyan swimmer on the sea bottom), test1 tracking/lead (Remy
walks the pier holding his breath), land push-in (stopwatch, 30-90 S), freediver crane down (silhouette + safety buddy,
SEVERAL MIN), record orbit (11:35 clock), test2 pull back (grey-blue cold lake, cyan swimmer lounging, Remy on shore,
lifeguard), gasp low angle (icy wave at his shoes, gasp icon), rule push-in (life jacket + lifeguard, 1-10-1), ruleb
tracking (1 MIN / 10 MIN / ~1 H tiles), test3 crane+land (pool, lifeguard chair), blackout dolly zoom (EMPTY pool
underwater, BLACKOUT / NO WARNING after the caption), safety low hero angle (Remy + buddy, never-alone + breathe icons),
surface orbit (both surface in life jackets, cyan bar refills), surfaceb pull back (+1 +1 hearts), ask push-in (A UNDER
30 S / B 30-60 S / C 60-90 S / D OVER 90 S). 6 place-change shape morphs. 7 new Blender models (pier, stopwatch,
life_jacket, lifeguard_chair, pool_ladder, buoy, life_ring_post; chair + ladder rebuilt once). Stills half scale,
swangle, rough 2.85 w/s, 2 fix rounds (life jacket covered faces, stopwatch too big, deep water showed a sand floor,
pool hole covered by the grass ground, framing of test2/rule/safety/surface). Contact sheet
library/previews/whatif/wi-gta-breath-stick3d.png. Not rendered, no GO_FINAL: owner decides.
| 2026-11-27 01:09 | render-stills | wi-gta-breath  | stills | 4 | 3386 | running (run 45920610754) |
| 2026-11-27 01:36 | render-final | wi-gta-money | voice-and-mix | 4 | 3390 | success (run 45920511178) |
| 2026-11-27 01:36 | render-final | wi-gta-money | render (0-408) | 12 | 3402 | success (run 45920511178) |
| 2026-11-27 01:36 | render-final | wi-gta-money | render (818-1226) | 25 | 3427 | success (run 45920511178) |
| 2026-11-27 01:36 | render-final | wi-gta-money | render (1636-2044) | 21 | 3448 | success (run 45920511178) |
| 2026-11-27 01:36 | render-final | wi-gta-money | render (1227-1635) | 26 | 3474 | success (run 45920511178) |
| 2026-11-27 01:36 | render-final | wi-gta-money | render (2045-2453) | 16 | 3490 | success (run 45920511178) |
| 2026-11-27 01:36 | render-final | wi-gta-money | render (409-817) | 19 | 3509 | success (run 45920511178) |
| 2026-11-27 01:36 | render-final | wi-gta-money | assemble | 3 | 3512 | success (run 45920511178) |
| 2026-11-27 01:36 | render-final | wi-gta-money | log | 1 | 3513 | success (run 45920511178) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | voice-and-mix | 3 | 3516 | success (run 45920660937) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | render (2215-2656) | 19 | 3535 | success (run 45920660937) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | render (0-442) | 15 | 3550 | success (run 45920660937) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | render (886-1328) | 17 | 3567 | success (run 45920660937) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | render (443-885) | 9 | 3576 | success (run 45920660937) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | render (1772-2214) | 21 | 3597 | success (run 45920660937) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | render (1329-1771) | 20 | 3617 | success (run 45920660937) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | assemble | 2 | 3619 | success (run 45920660937) |
| 2026-11-27 02:01 | render-final | wi-gta-breath | log | 1 | 3620 | success (run 45920660937) |
| 2026-11-27 02:15 | render-stills | wi-gta-breath  | stills | 3 | 3623 | running (run 45927056107) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | voice-and-mix | 3 | 3626 | success (run 45927056138) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | render (425-849) | 13 | 3639 | success (run 45927056138) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | render (0-424) | 20 | 3659 | success (run 45927056138) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | render (1700-2124) | 21 | 3680 | success (run 45927056138) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | render (2125-2548) | 24 | 3704 | success (run 45927056138) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | render (1275-1699) | 13 | 3717 | success (run 45927056138) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | render (850-1274) | 9 | 3726 | success (run 45927056138) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | assemble | 2 | 3728 | success (run 45927056138) |
| 2026-11-27 02:42 | render-final | wi-gta-breath | log | 1 | 3729 | success (run 45927056138) |
- 2026-11-27 wi-gta-respawn (GTA 6 WHAT IF #9) BUILT (stick3d-bright, story.tsx, 19 shots): hook pull back (Remy on top
  of a big stylised globe in the sky, WHAT IF #9), hookb orbit (hospital + safe-house icons struck, cyan pin appears),
  r1 crane up (cyan dice tumbles, globe spins, pin drops in the Pacific), ocean low angle (splash, Remy pops up in a swim
  ring), oceanb orbit (71% + odds bar), far crane up (tiny in open ocean), farb top-down (dashed range circle, land icon
  struck), r2 orbit (pin on the Sahara, 29%), desert crane + land (~1/3 land disc), desertb dolly zoom (dune/rock/sun
  icons, heat shimmer), r3 crane down (pin on Antarctica), ice tracking (slide, ~1/10), iceb push-in (mini globe, two
  ice caps), r4 push-in (pin on a city light), city crane-up top-down reveal (1-3%), total dolly zoom (0.29 x 0.03,
  < 1%, city sliver circled), game low hero angle (cyan respawn beam on a safe beach), sea pull back (pins keep landing
  in the blue, x10), ask push-in (A OCEAN / B DESERT / C ICE / D CITY). 10 place-change shape morphs. Globe = code
  (canvas-painted approximate continents). 3 new Blender models: swim_ring, map_pin, ice_floe. Stills half scale,
  swangle, rough 2.85 w/s, 2 fix rounds (globe too big/low, grey clouds, pin seen end-on, legs visible under the sea,
  bar icons cramped, camera ends). Contact sheet library/previews/whatif/wi-gta-respawn-stick3d.png. No GO_FINAL.
2026-11-27 BUILD wi-gta-npc (GTA 6 What If #8, builder in its own worktree): episode.json/sound.json/metadata.json/story.tsx.
Bright daylight Stick3D, Remy + beanie as a background NPC with a floating cyan NPC map-pin marker (icon, no letters).
Motif = 24-hour DAY RING HUD filling slice by slice (sleep ~9 H, commute ~27 MIN, work ~7.5 H, chores ~2 H, leisure =
the rest ~5 H, TV ~2.6 H inner coral arc; illustration of separate ATUS/ACS averages, noted in metadata). 15 shots, one
named move each: hook crane+land (WHAT IF #8), hookb push-in (mission + heist icons struck red), wake pull back (alarm
clock -> dawn bedroom, stretch), commute tracking/truck (bus pulls in behind him at the stop), work orbit (office desk,
grey NPC coworkers), chores low hero angle (broom, steaming pot), leisure crane down (evening couch), leisureb DOLLY
ZOOM (Remy + cartoon TV), loop top-down/high (ring path through his 5 places, cyan route chevrons, icon row + repeat
tile), car low hero angle (cyan "main character" coupe whooshes past, Remy waves), twist orbit (spotlight swings on,
marker flips into a gold star), twistb pull back (friend, mum, kid beaming, hearts), outro crane up over the loop
(cyan script-page icon), outrob tracking (Remy steps off the ring onto a gold branch path, gold pen stroke), ask
crane+land (A SLEEP / B WORK / C SCREEN TIME / D COMMUTE). 7 place-change shape morphs (the day ring is the key shape).
6 new Blender models (bed_modern, bus_stop, city_bus, office_desk (monitor moved off-centre once), broom, cyan_coupe;
README table). Stills half scale, swangle, rough 2.85 w/s, 2 fix rounds (HUD plate covered the NPC marker -> plate
moved up; Remy hidden behind the desk -> stands at it; TV off-frame; loop camera too steep (billboards vanished);
coupe crossed the frame in 3 frames -> slower; broom/steam; mum read as bearded). Contact sheet
library/previews/whatif/wi-gta-npc-stick3d.png. Not rendered, no GO_FINAL: owner decides.
| 2026-11-27 10:31 | render-stills | wi-gta-respawn  | stills | 2 | 3731 | running (run 45982636547) |
| 2026-11-27 10:33 | render-stills | wi-gta-npc  | stills | 3 | 3734 | running (run 45982789054) |

2026-11-27 BUILD wi-gta-snow (GTA 6 What If #7 "What If It Snowed in Vice City?", builder in its own worktree):
episode.json/sound.json/metadata.json/story.tsx. Bright daylight Stick3D, Remy + beanie (flip flops = bare-foot look +
coral 3D soles), Golden Neon HUD only, cold = sky/haze/sun lerp to grey + cool grade + flurries + snow dusting, never dark.
21 shots, hard cuts, one named move each: hook crane+land (WHAT IF #7), hookb pull back (sunny beach -> grey, first
flurries), hookc push-in (snowflake tile x1), date top-down (desk calendar JAN 19 1977 + blank folded paper, flakes land),
dateb orbit (Remy + neighbour catching flakes, clock ~8 AM), trace push-in (flakes melt on the car hood, clock -> 9:30),
traceb crane up (pastel deco street -> skyline, 1977 tile), imagine DOLLY ZOOM (world turns wintry, thermometer 26 -> 2 C),
imagineb low hero angle (flip flops in snow, white breath), iguana tracking up the palm (3 frosty iguanas on fronds),
iguanab slow wide push-in (they drop softly one by one, < 10 C), stunned push-in (belly-up iguana, heart + pulse),
stunnedb orbit (sun returns, they climb back), manatee top-down (manatees under cool water, 15 C + gold 20 C mark),
manateeb pull back (huddle in the glowing warm outflow, power plant + steam, > 20 C), shovel push-in (beach-store shelf,
dashed missing-shovel outline in the empty slot, x 0), snowman orbit (#1 star), puddle truck (clock 9 -> 12, melts to
a puddle with carrot/scarf/shades), rare crane up, rareb tracking (timeline 1977 -> 2026, one snowflake), ask crane+land
(A SNOW IN MIAMI / B SUN IN WINTER / C BOTH / D NEITHER). 5 place-change shape morphs. 7 new Blender models (iguana,
manatee (re-coloured lighter once: read too dark under water), snowman, power_plant, store_shelf, deco_hotel_pink/mint via
_deco.py; README table). Stills half scale, swangle, rough 2.85 w/s, 2 fix rounds (framing: Remy cut / under captions in
several shots, iguana drop too small, manatees invisible under water + plume hidden, flakes too faint then too big near
the lens). Contact sheet library/previews/whatif/wi-gta-snow-stick3d.png. Not rendered, no GO_FINAL: owner decides.
| 2026-11-27 10:46 | render-stills | wi-gta-snow  | stills | 3 | 3737 | running (run 45984544339) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | voice-and-mix | 4 | 3741 | success (run 45982716765) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | render (1552-1939) | 12 | 3753 | success (run 45982716765) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | render (776-1163) | 10 | 3763 | success (run 45982716765) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | render (0-387) | 8 | 3771 | success (run 45982716765) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | render (1940-2323) | 11 | 3782 | success (run 45982716765) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | render (388-775) | 10 | 3792 | success (run 45982716765) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | render (1164-1551) | 11 | 3803 | success (run 45982716765) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | assemble | 3 | 3806 | success (run 45982716765) |
| 2026-11-27 10:47 | render-final | wi-gta-respawn | log | 1 | 3807 | success (run 45982716765) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | voice-and-mix | 4 | 3811 | success (run 45984610895) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | render (1014-1351) | 20 | 3831 | success (run 45984610895) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | render (0-337) | 16 | 3847 | success (run 45984610895) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | render (1690-2027) | 12 | 3859 | success (run 45984610895) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | render (338-675) | 22 | 3881 | success (run 45984610895) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | render (676-1013) | 20 | 3901 | success (run 45984610895) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | render (1352-1689) | 21 | 3922 | success (run 45984610895) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | assemble | 2 | 3924 | success (run 45984610895) |
| 2026-11-27 11:14 | render-final | wi-gta-snow | log | 1 | 3925 | success (run 45984610895) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | voice-and-mix | 3 | 3928 | success (run 45991415866) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | render (0-358) | 15 | 3943 | success (run 45991415866) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | render (1077-1435) | 13 | 3956 | success (run 45991415866) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | render (1436-1794) | 11 | 3967 | success (run 45991415866) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | render (359-717) | 11 | 3978 | success (run 45991415866) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | render (718-1076) | 19 | 3997 | success (run 45991415866) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | render (1795-2150) | 10 | 4007 | success (run 45991415866) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | assemble | 2 | 4009 | success (run 45991415866) |
| 2026-11-27 11:55 | render-final | wi-gta-npc | log | 1 | 4010 | success (run 45991415866) |

2026-11-28 BUILD wi-eclipse-2027 (WHAT IF / IMAGINE - LIVE EVENTS #1, first non-GTA; builder in its own worktree):
episode.json/sound.json/metadata.json/story.tsx (24 shots, cue-driven, 6 place-change shape morphs temple/grove/desert).
Day dims through the partial phase (sky/lights/fog driven by `dark`, Sun sprite with the Moon's bite by `cov`), twilight
in totality (black disc + corona, planets/stars, orange 360 horizon glow), diamond-ring flash + snap back to daylight.
Shots: hook crane+land (WHAT IF #1), hookb orbit (clock 13:00:00), hookc low hero angle (Sun in frame, 0 %), glasses
push-in (hands on glasses, tile + tick), glassesb tele push-in on the Sun (first bite, 0->12 %), glassesc tracking
(+1:12 elapsed, 12->80 %), strange pull back (90 %, steely light), strangeb high-angle push-in (crisp shadows, 92 %),
crescent tracking (grove, crescent light spots under the acacia), cool dolly zoom (39->36 C), coolb orbit (->34 C),
bead tele push-in (last bead goes out, 99->100 %), total crane+land (corona, glasses still on), totalb push-in (glasses
up EXACTLY on "glasses off.", totality timer 0:00), twilight pull back, corona tele push-in, stars tilt-up reveal, birds
tracking (birds on a fallen column, speaker tile struck), long orbit (timer > 6:00), longb slow push-in (bars 2027 6:22 /
2017 2:40 / 2026 2:18), year dolly zoom in the dunes (timeline 2027 -> 2114), flash pull back (diamond ring + white flash;
Remy back to the Sun, eyes shut, hands over eyes, glasses still up), flashb push-in (glasses back on, daylight, tick),
ask crane+land (A LUXOR TEMPLES / B SPANISH COAST / C SAUDI DESERT / D WATCH IT LIVE ONLINE).
4 new Blender models (stone_column, temple_colonnade, acacia_tree, small_bird; README table) + additive puppet options
(eclipse glasses, glasses up, hands in front). Stills half scale swangle, rough 2.85 w/s, 2 fix rounds (sky shots
blocked by columns, Sun hidden behind lintel/HUD, Moon showed as a blue disc, figures under captions, birds hidden,
top-down billboard read flat, crescents read as rings). NO DOUBLE TEXT and GLASSES SAFETY checked on every still.
Contact sheet library/previews/whatif/wi-eclipse-2027-stick3d.png. Not rendered, no GO_FINAL: owner decides.
Open: birds partly cover Remy's face in the birds shot; card D text is small; Sun drawn ~30 deg high (real ~75 deg) for framing.
| 2026-11-28 18:43 | render-stills | wi-eclipse-2027  | stills | 2 | 4012 | running (run 46177261909) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | voice-and-mix | 3 | 4015 | success (run 46177343002) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | render (1945-2331) | 13 | 4028 | success (run 46177343002) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | render (778-1166) | 18 | 4046 | success (run 46177343002) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | render (1167-1555) | 9 | 4055 | success (run 46177343002) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | render (389-777) | 17 | 4072 | success (run 46177343002) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | render (1556-1944) | 15 | 4087 | success (run 46177343002) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | render (0-388) | 20 | 4107 | success (run 46177343002) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | assemble | 2 | 4109 | success (run 46177343002) |
| 2026-11-28 19:07 | render-final | wi-eclipse-2027 | log | 1 | 4110 | success (run 46177343002) |
2026-11-28 19:20 wi-eclipse-2027 final (run 46177343002, 77.8 s) checked on a 30-frame sheet from preview.mp4: cues in sync with Algieba, glasses off only on 'off' / back on at sunlight, no double text. Preview sent to owner; waiting.
| 2026-11-30 12:19 | render-stills | _pipeline-test ant-kitchen coin-flip first-offer goalkeeper-still gta-army gta-radio gta-redlight gta-ufo lift-button pizza pole silent slow-queue tickle toast wi-eclipse-2027 wi-gta-breath wi-gta-healing wi-gta-leonida wi-gta-money wi-gta-nosleep wi-gta-npc wi-gta-physics wi-gta-respawn wi-gta-snow winner  | stills | 1 | 4111 | running (run 46417385287) |

## 2026-12-04 - episode 03-lighthouse, 45 s look test (run 47320870105, release episode-03-lighthouse-2)
- New recipe worked end to end: Qwen-Edit-2511 Q3 + 4-step LoRA + character sheets as references; Wan 2.2 I2V-A14B Q4 + Lightning 4-step; ESRGAN av3 upscale.
- Times: sheets ~3.1 min each, stills ~3.0 min (4.0 for 2-character shots), clips 15.6 min each (49 frames), loads 3.8 + 4.7 min. GPU total 157 min, whole run 2 h 40 min.
- Faces/outfits now stay consistent across shots (big fix vs episode 1).
- Faults seen: s08/s13 put Tomas's face onto the lighthouse tower; s06 grey-haired face off-model; s12 Leo profile off-model (short hair); s01 odd water stream on the stairs.
- Waiting for owner verdict before the 90 s version.

## 2026-12-04 - episode 03-lighthouse v2, 17 moving shots (run 47376907487, release episode-03-lighthouse-3)
- All 17 shots animated, 480x832 clips, 49 frames. Times: stills ~3.0 min (4.0 for 2 characters), clips 9.1-9.2 min each, GPU total 234 min, whole run ~4 h.
- Better than v1: real camera moves (s01 pull back up the stairwell, s03/s08 beam sweep, s11 wave), new character designs stay on model, no face on the tower.
- Faults: in 4 of the 5 shots without characters (s03, s05, s08, s17), the blank-canvas edit painted two big shirtless male faces at the bottom of the frame. s16 merged the old keeper's and the young man's faces into one stacked face. s14 stair spiral reads as a basket.
- Fix prepared (not run yet): "empty" flag on shots without people adds a no-people sentence at the start of the prompt; s16 rewritten as a two-person medium shot; s17 figures as tiny silhouettes.
- Video sent to owner; waiting for verdict before a re-run (~4 h of GPU).

## 2026-12-05 episode-04-cat-bus-42-5 (run 47455624600) - DONE, 52.9 s, 1080x1920, 17 moving shots
GPU 225 min (stills 2.8 min, 3.8 min with 2 chars; clips 8.8 min each). Whole run ~4 h.
Good: cat (Pepper) four-legged and on model in all 13 cat shots; no stray faces in empty shots (empty-prefix fix works);
every shot moves; captions OK; hand + paw on glass (s11) and Henri with cat on lap (s15) read well.
Faults: (1) Nadia came out as a MAN with goatee/moustache in every shot - her desc never said "woman", the name alone
is not enough. Fixed in shots.json (explicit "WOMAN ... clean-shaven"). Rule: always state gender + "no beard" in sheet desc.
(2) s04 mirror shows a second, different face. (3) s10 Henri sits inside with the cat on the inner sill (glass unclear).
Not re-run yet: waiting for owner verdict (re-run = ~4 h GPU).

## 2026-12-05 19:18 UTC Unbelievable Luck #01 (luck-01-two-bombs) dispatched, run 47558761556
18 shots, 4 sheets (tsutomu, tsutomu_b, boss, tsutomu_old), all genders stated + "no beard" where needed (Nadia lesson).
5 empty scenery shots (clouds, flash, harbour). Expect ~4 h. Owner said "Make 1 already" before sending his Zelva list.
19:23 UTC: cancelled 47558761556 after 6 min (owner asked for >1 min + hook + loop + question). New run 47559330788:
75 s script (19 lines, 202 words), 22 shots, loop ending (last line runs into line 1, s22 = s01 framing), new render.py
"cards" feature: big question card "LUCKIEST / or UNLUCKIEST?" during the question line. GPU estimate ~285 of 335 min.

## 2026-12-06 luck-01 result (Kaggle run of 47559330788, collected by 47649154283 -> release episode-luck-01-two-bombs-8)
Kaggle took 272 min (sheets 11, stills 61, clips 196) + startup: the GitHub gpu job (wait-min 335, near the 360 min
job cap) gave up at 00:59 while Kaggle was still running. collect_only next morning worked. RULE: 22 moving shots is
the hard ceiling for one run; plan <=20 shots, or expect a collect_only pass.
Video 116.9 s (voice is slower than my 75 s estimate: ~104 wpm for 202 words). Card + loop (s22 = s01 face) work.
Characters good: Tsutomu same face young/bandaged, boss round glasses, old man with white hair, all male.
FAULT: all 5 empty shots (s02, s09, s10, s14, s18) got stray big faces/creatures at the bottom - the "no people"
prompt prefix does NOT stop it (cat ep had luck). Quick fix without GPU: new render.py shot field
"crop": {"h": 0.46-0.6, "x": ...} keeps the top of the frame. Re-rendered with crops (collect_only).
Root fix still TODO: never use the blank canvas for empty shots (give a scenery reference instead).
Minor: s01/s22 face has stubble; s17 a small girl at the left edge.
12:43 UTC: release episode-luck-01-two-bombs-9 (run 47650103420, collect_only + crops) = 96.5 s, no stray faces left.
Sent to owner as build/share/luck-01-two-bombs-v1.mp4. Waiting for verdict; nothing uploaded.

## 2026-12-06 owner: "use the whole skill + video references + master prompt, make video 1 again better"
=> Warden AI credit "Skill provided by Warden AI" now burned in (render.py ep "credit") + in description (licence).
New episodes/luck-01-v2: 235-word script on the skill beat sheet (open loop = he only went back for his
forgotten name stamp/hanko; facts: Wikipedia + NPR 2010), Zelva style lock + character locks (salmon skin, big
noses, ink + grain), 35 generated shots, NO empty shots (blank-canvas faces) - every landscape has the hero small
from behind, render "punch" splits shots > 2.6 s into wide + closer cut (~55 cuts, ~1.8 s avg), voice_style
override (brisker ~2.7 w/s). Zelva reference frames NOT used as image input (their art) - text style only.
GPU estimate ~7 h on Kaggle (12 h limit OK); GitHub job will time out at 335 min -> collect_only after.
First a stills-only style test: episodes/luck-01-styletest (4 sheets + 5 stills), run 47672916425.

## luck-01-v2 (Zelva skill remake), 2026-12-07
- Run 47676634713 timed out on GitHub (22:37Z) as planned; collect_only run 47758915104 -> release episode-luck-01-v2-12.
- Kaggle total 453 min (keyframes 124, clips 329; 35 clips at ~9.2 min each). Too long for one GitHub wait; Kaggle finished only around 06:50Z.
- Result: 97 s, credit visible, card on line 19 fine, punch cuts work, style much closer to Zelva.
- Faults: faces painted into BOTH mushroom clouds (s17 Hiroshima, s29 Nagasaki) — prompts for cloud shots must say "cloud with no face, no eyes"; light stubble still on close-ups; small beard/moustache in s15-ish and s24-ish wide shots; noses still very red in close-ups; s35 close to s01 but not identical (loop is near, not exact; could reuse s01 frames in render).
- Next: owner verdict; if wanted, re-render only the faulty shots (~1-1.5 h Kaggle).

## Owner verdict on luck-01-v2, 2026-12-07
- Owner does NOT like v2 (Zelva / Warden AI skill style). Rejected.
- Owner: remove "Skill provided by Warden AI" from all next videos. The Warden AI skill is no longer used,
  so next episodes get no "credit" field in shots.json and no Warden line in the description.
  (If the Warden skill is ever used again, its licence requires the credit again.)
- Next: owner will paste a new prompt for a new video style. Wait for it before planning.

## New style, prompts coming in (2026-12-10)
- Owner is pasting a new prompt in parts; do NOT build anything until the owner says go.
- Part 1 (prompt words, "FL04"): "Lens about 32 mm, shallow depth of field like f/2.8, focus on his hands,
  then on his eyes, then on the pilothouse window."
- Part 2 (camera in Blender, held on every frame): focal length 32 mm, aperture f/2.8, focus hands > eyes > window.
- Owner asked whether Blender can make 2.5D videos from this: yes (planes / depth-displaced stills,
  real camera with lens, DOF and keyframed focus pull), free and headless.

## 2026-12-11 owner OK on 31-day plan, Plum & Apricot colours, free tools -> Blender 2.5D test for Day 1
- Stills: episode luck-01-bltest (3 stills, 1 sheet, new palette), make-episode run 48790538987 (stills only).
- Blender: new workflow .github/workflows/blender-test.yml + pipeline/blender/cam25d.py (LittleEpicShorts).
  Depth Anything V2 Small (CPU) -> displaced card -> Blender 4.2 Cycles CPU camera, 32 mm, f/2.8, focus object
  animated (hands > eyes > sky). Card is 0.9 m wide so f/2.8 gives real shallow DOF. Grain + vignette in ffmpeg.
- Blender/HF downloads are blocked in the Claude container: Blender only runs on GitHub (fine, saves tokens).
- Blender test run 1 (48800018359, release blender-luck-01-bltest-2): rendered OK, ~17 s/frame on GitHub CPU (Cycles,
  32 samples, 720p) = 21 min per 3 s shot -> far too slow for daily videos (90 s ~ 10 h). Bugs: Track-To camera rolled
  randomly (shot 2 upside down); camera far too close (dist 0.48, depth 0.35 -> only shirt buttons).
- Fix: aim with to_track_quat("-Z","Y"); depth 0.12; dist 0.55-0.85; 16 samples. RULE: at 32 mm a 9:16 still fills
  the frame at dist 0.89 card widths; a 2.5D move can only travel inside the picture (+-0.5*(1-dist/0.89)).
  Big Zelva-style travels (hands -> eyes -> sky) need taller/wider stills (e.g. 1:2) or one still per beat.
- Rerun 48809170371. Next: speed (Eevee or lower res), then first full shot list.
- Blender run 4 (48819245557, release blender-luck-01-bltest-4): camera correct (no spin, no edges), smooth push-ins,
  focus pulls work. Sent to owner as build/share/blender-test-day1.mp4. Render step 50 min for 3 x 3 s shots.

## 2026-12-11 owner picked a "Zack D. Films-like" format but OUR OWN look, camera always moving in a 3D world
- Test episode luck-01-3dtest (run 48829920071): matte soft-vinyl designer-toy 3D characters, palette deep indigo /
  midnight blue + amber key light + magenta rim + mint highlights; 3 Wan 2.2 clips with continuous camera moves
  (low glide + orbit, rise along eyeline into sky, push into the eye). Voice + captions from the normal render.

## 2026-12-11 luck-01-3dtest (run 48829920071, release episode-luck-01-3dtest-14)
- 3 Wan clips, vinyl-toy 3D style, indigo/amber/magenta. 15 s. Sent as build/share/3d-test-day1.mp4.
- Good: camera moves all the time, lighting/colours look like a 3D film, flash on the eye works.
- Bad: beard/stubble again on s01 and s03 (prompt said clean-shaven) -> face differs per shot; s02 sky turned into a big glowing disc with a flipping plane; s03 flash comes from the left as asked.
- Waiting for owner verdict.

## 2026-12-13 luck-01-three: three.js 2.5D look test (no server, no Kaggle)
- pipeline/three: cut-out layered character drawn in code, toon 1945 street, own thin-lens DOF (32 mm, f/2.8) +
  zoom/whip blur, grain, captions; frames recorded in the local headless Chromium (SwiftShader).
- 13 s, 390 frames at 1080x1920 in ~26 min (~4 s/frame full scene; a shot re-render took 82 s for 53 frames).
  Sound made in code (pipeline/three/sfx.py) + Gemini voice (voice.yml -> draft release voice-luck-01-three-2).
- 7 shots, camera always moving: clock macro rack focus, pull back walking, circle back->face, ground look-up +
  rise, sky push with plane + 2 parachutes, crash zoom into eye, flash dolly zoom + white-out.
- Fixed before sending: parachutes too small, flash washed the face out, hair-back stripes, clock bracket bar.
- Sent build/share/three-test-day1.mp4. Waiting for owner verdict.

## 2026-12-13 luck-01-full: full Day-1 remake in three.js with 3D toon characters (owner asked: 3D characters,
## correct clouds, quieter SFX, remake the whole video)
- Code: pipeline/three/src/ep1.js (+ toon.js, person.js, sets3d.js), voice = release voice-luck-01-full-3 (92.67 s).
- 3D toon people (Tsutomu, bandaged Tsutomu, boss, old Tsutomu): banded shading, ink outline, flat-lit eyes with
  iris caps (round irises; the earlier squashed-sphere irises looked broken and grey under the eye).
- Sets: 1945 street both ways, office with harbour window + 11:02 clock, paper map with pins and line, desk macro
  (hanko + red 山口 seal, flip calendar, 2009 certificate), night shelter, train, home room. Clouds = 3D puffs.
- ~53 shots, one every ~2 s, title cards on top, lower third for his name, last shot crash-zooms into the eye = frame 0.
- Render: 2796 frames at 1080x1920/30 fps, 3 parallel Chromium processes at ~1.8 s/frame each (~28 min total).
- Sound: sfx_ep1.py writes fx and voice stems; mix.sh: voice -15 LUFS, fx -28 LUFS (12.9 LU under), mix -14 LUFS.
- Fixed from test stills: camera inside a house on the blast shot, clock hidden by its rim, camera leaving the
  clock too early, lying-down shots unreadable (restaged him sitting up in the dust), briefcase in office shots,
  macro shots too soft (per-shot f-stop).
- Rendered all 2796 frames in 26 min (3 parallel). Encode with -tune grain + crf 24 = 485 MB (grain kills compression);
  use crf 23 + maxrate 6M instead -> 73 MB. Sent build/share/luck-01-day1-3d.mp4 (93.2 s). Waiting for owner verdict.

## 2026-12-13 luck-02-full: Day 2 Vesna Vulovic (owner: dense background environments from now on)
- Facts: ep02-vesna-facts.md (2+ sources each). Script 233 words, voice Rasalgethi, release voice-luck-02-full-4 (101.9 s).
- Code: pipeline/three/src/ep2.js + sets_ep2.js (DC-9, Belgrade room, crew office, Copenhagen harbour + apron, cabin,
  hold, snowy hill with village/forest/ambulance, hospital, map desk with newspaper + record book, sky set), new
  female/villager rigs in person.js. 45 shots, 20 cards, 2 lower thirds, final dive loops to frame 0.
- Every set dressed in depth (rule 26): window views with towns, props, extras walking, far mountains/planes.
- Stills reviewed in 3 rounds; fixed black sky shots (cloud hulls), wall offsets, flipped hospital pose, trees and
  snow mounds blocking the camera.
- Render: 3072 frames, 3 parallel processes, ~1.6 s/frame each. Sound: sfx_ep2.py (beds per set, boom, alarm,
  falling wind, snow impact, soft siren, page flips) -> mix.sh.
- Rendered 3072 frames in 26 min, no page errors. Mix: voice -14.9, fx -27.0 LUFS (12.1 LU under), mix -14.6 LUFS.
  Sent build/share/luck-02-day2-3d.mp4 (102.4 s, 80 MB). Weak spots: one hospital shot frames the empty bed,
  apron wide crops the plane, flowers are blobs. Waiting for owner verdict.

## 2026-12-13 luck-03-full: Day 3 Violet Jessop
- Facts: ep03-violet-facts.md. Script 217 words, voice Rasalgethi, release voice-luck-03-full-5 (84.2 s).
- Code: ep3.js (43 shots, 20 cards, 1 lower third) + sets_ep3.js (8 dressed sets) + new person presets (violet,
  violetCoat, violetNurse, violetWet, officer, mother). Texture library textures.js made for reuse.
- Stills: 4 review rounds; fixed faces filmed from behind (front() helper), Violet inside an extra in the lifeboat,
  tray over her face, gangway clipping (replaced with quay walk), propellers hidden in the hull, keel hit framing.
- Sound: sfx_ep3.py (sea swell, gulls, creaks, horns, Hawke crunch, iceberg scrape, mine boom, propeller churn,
  under water bubbles, keel knock).

## 2026-12-13 luck-04-full: Day 4 Roy Sullivan
- Facts: ep04-roy-facts.md. Voice release voice-luck-04-full-6 (85.0 s of words, video 85.7 s).
- Code: ep4.js (48 shots, 21 cards, lower third, big 1-7 strike counter + bolt tally) + sets_ep4.js (summit lookout,
  mountain road, yard, ranger station, camp trail, lake, museum) + roy/royOld/royFish presets (ranger hat, noBrows,
  hatOff), toon.js instancing (tinst) for the forest. zcam.js Zelva moves on every shot.
- Stills: 3 review rounds; fixed walls sunk in the ground (part() centring), camera inside the trail sign, trees
  blocking truck aerials, counter over faces, whiteout flashes, brim hiding the no-eyebrows face, floating shoe hole,
  flooded lake shore, fat bolts near camera.
- Sound: sfx_ep4.py (rain/wind/forest beds, near crack+thunder, far rumble, counter dings, fire crackle, radio, lake).
- Render: 2571 frames, 3 parallel processes, ~1.75 s/frame each.
- Rendered 2571 frames in 24 min, no page errors. Contact sheet caught a white bolt slab in the hook close-up:
  re-rendered 0-2.1 s with flash + hat smoke only (bolt hidden in close-ups). Mix: voice -14.7, fx -28.4 LUFS
  (13.7 LU under), mix -14.6 LUFS. build/share/luck-04-day4-3d.mp4 (85.7 s, 52 MB). Uploaded to Drive only.

## 2026-12-14 luck-05-full: Day 5 Harrison Okene (made while Day 4 v2 rendered, owner asked)
- Facts: ep05-harrison-facts.md. Script 219 words, voice Rasalgethi, release voice-luck-05-full-7 (94.97 s, video 95.7 s).
- Whisper word times for 0-17.8 s came out evenly spread (alignment failed); rebuilt them from pause segments
  (energy gaps) by hand, original kept as words_orig.json.
- Code: ep5.js (47 shots, 21 cards, lower third, no counter) + sets_ep5.js (sea with tug/tanker/platforms, bathroom
  that flips, upside-down air pocket cabin with water shader, seabed wreck, dive ship deck, chamber) + presets
  harrison/harrisonWet/harrisonDiver/diver/crew, skin per preset, dive helmet with an open front window.
- Stills: 4 rounds. Fixed cameras under the pocket water line, dark cabin wall, the light-in-the-water glow (moved to
  the water surface in front of him + a front key), flooded-room diver (moved to the dark wreck with a beam),
  60-hours two-shot (over the diver's helmet onto his face), "a diver himself" camera pulled back.
- Sound: sfx_ep5.py (waves/wind/rain/thunder, metal groans + crash for the capsize, rushing water, under water
  rumble, bubbles, regulator breathing, drips in the pocket, light shimmer, splash, hand-grab hit, chamber clunk).
- Result: 3 parallel renders (2871 frames, ~28 min each), mix -15.2 LUFS (voice -15.9, fx -28.8), no flicker
  spikes, 44.7 MB -> build/share/luck-05-day5-3d.mp4. Uploaded to Drive 'Unbelievable Luck - Shorts' only.

## 2026-12-14 luck-06-full: Day 6 Nicholas Alkemade (full render started after Day 5)
- ep6.js 47 shots + sets_ep6.js (bomber, fighter, night sky + cloud deck, turret interior, snowy pine forest, office,
  wreck, certificate) + presets nick/nickPOW/villager*/greyOfficer*. Voice release voice-luck-06-full-8 (86.63 s);
  words 0-27.7 s rebuilt from silences. sfx_ep6.py (engine drone, fire crackle, gun bursts, turret doors, fall
  wind, blackout duck, branch cracks, snow thump, whistle, snow footsteps, office clock, stamp). post.txt written.
- Still fixes: hook camera closer, night fighter shot = camera trailing the fighter, pine shot from above Nick looking
  down at the tips, certificate held low + camera at face height.

## 2026-12-14 Days 7-12 in parallel (agents, owner asked "make 8/9/10/11/12 already")
- Day 7 Ann Hodges (meteorite 1954): voice-luck-07-full-9 (76.85 s), sets_ep7.js + presets, ep7.js by an agent.
- Day 8 Laura Buxton balloon, Day 9 Flight 1549 (voice 85.5 s), Day 10 Apollo 13 (voice pauses trimmed 116 -> 83.8 s,
  original kept), Day 11 Petrov (voice 99.7 s, slow read), Day 12 Chile miners: facts files ep08..ep12.

### Day 6 result (2026-12-14)
- Full render: 3 processes, 2631 frames, about 30 min each (~2 s/frame). Mix: voice -15.5, fx -27.9, mix -15.3 LUFS.
- 87.7 s, 1080x1920, 30 fps, 45.4 MB. Flicker spikes: none. Contact sheet OK.
- Uploaded to Drive only (folder "Unbelievable Luck - Shorts"). Day 7 full render started right after (ep7f, 3 processes).

## 2026-12-14 Day 5 fix re-render (owner feedback: hands, bench, camera)
- Partial re-render of 12 voice ranges (51.9 s) with rerender.py; coverage checked by frame mtimes (1566 frames rewritten).
- Fixes: hands reach objects (person.reach), seated on the chamber bench (sitOn 0.635), pan/tilt capped, 60-hours and diver shots keep the subject in frame.
- build/share/luck-05-day5-3d.mp4: 95.7 s, 43.1 MB, mix -15.2 LUFS (voice -15.9, fx -28.8), flicker spikes none, contact sheet OK.
- Drive: NOT replaced yet, waiting for owner approval (old file 1qjtdTF9UpLg9FV37mjJQf_KebU8GymQ5).

## 2026-12-14 Day 6 in-frame fix re-render (owner feedback: camera out of sight)
- Changed shots (commit 1475edd): 20 shots with pan/tilt ±1 → ±0.1/±0.08 plus retargeted cameras ('Three miles up', '18,000 feet', gun turret fall, 'Tall pine trees', 'March 1944', branches). Already re-rendered 17:28-17:48 (mtimes checked).
- Start/mid/end check of all 20 changed shots found 2 more: 'He reaches for his parachute' (turret door hid him at the start → doors open all shot) and 'The branches slow him down' (camera ended inside neighbour pine cones → he drifts past the branch tips, camera holds ≥9.5 m). Commit 83a0695, re-rendered 20.6-22.4 and 44.82-47.0.
- Lesson: the clearing air in sets_ep6 forest is full of neighbour cones (radius up to 7 m from 3 m up), so keep cameras above them or close to the subject.
- build/share/luck-06-day6-3d.mp4: 87.7 s, 44.4 MB, mix -15.3 LUFS (fx -27.9), flicker spikes none, contact sheet OK.
- Drive: NOT replaced yet, waiting for owner approval (old file 1umy6ylpgEtJmRmHx-RW73ckoDfI5trNA).

## Day 8 (Buxton) shot fixes, 2026-12-14
- Day 8 shot fixes done; frames wait for the ink style (owner: every video is remade in the new ink-painted style). The full ep8 render was stopped at about 600 of 2463 frames; build/three/ep8f is partial, do not mix it.
- Fixed in ep8.js (commits 36cc703, 740f1e8, 4c01796), checked with start/mid/end stills of all 51 shots (build/three/ep8chk + targeted re-checks):
  - popInHand bug: localToWorld re-read the new position, so the popped balloon sat at the world origin and two cameras looked there (farmer out of frame in "A popped balloon" and "Then he reads the card"). Now in his hand.
  - Reach misses gone: Laura1 pen hand (moved 8 cm, card nearer), farmer lane/gate hands, Laura2 at the door (stands back, hand at door-edge height), girls stroking the Labs (dogs at ±0.95), bin-lid slam (hand comes onto a less-open lid). One 2-frame miss remains while the farmer lets go of the gate (release blend, not a contact).
  - Card insert: camera high top-down with a longer lens, card drawn 1.6x, so the text reads around her hands.
  - In frame: let-go shot keeps her in, the balloon is in frame from the start of "Into a hedge", farmer seen through the gate gap from the first frame, "Then he reads the card" camera no longer behind the bin lid, the twist shows his head, gentler pushes on the two-girl shots.
  - ZOOM_MIX: zoomMix ok, 30 push-ins / 20 pull-outs, longest push-in run 3; the last shot dollies back.
- reach() warnings now print the render time (t=...), set by pipeline/three/index.html.

## 2026-12-14 Day 7 shot fixes done; frames wait for the ink style
- ep7.js rule check with stills only (start/mid/end of all 49 shots, then the changed shots again), no reach warnings left.
- Hands touch: two-hand holds on the rock (lift, porch, hug, lap), Ann pins the clothes line (line lowered 0.2 m in ep7),
  the airman holds the magnifier by its handle, the farmer's palm on the car roof, the doctor's palm on her arm.
- Ann no longer stands inside the coffee table (3 shots); the meteorite lands ON the quilt (was hidden under it).
- In frame: the hit shots keep her head and the rock, the reporters are in the frame, the museum keeps Ann, a crowd
  extra no longer blocks the "Across town" lens.
- ZOOM_MIX: 18 of 47 moving shots pull out (push -0.1 with the dolly reversed, or -0.14), max 3 push-ins in a row,
  zoomMix ok. Pull-out stills checked: no empty set edges.
- A full ep7f render of the earlier fixes exists (2328 frames, before the pull-outs). No partial re-render, mix or upload:
  the owner asked to remake every video in the ink-painted style first.
- 2026-12-14 Day 5 camera v2: Zelva presets on all 47 shots (pushFace 11, pullReveal 12, drift 12, groundLookUp 3, whipTo 2, crashFace 2, followFall/slideFaces/craneUp 1), zoomMix 19 in / 13 out; start/mid/end stills checked (build/three/ep5cam). Frames wait for the ink re-render.
- 2026-12-14 Day 6 camera v2: Zelva presets on all 47 shots (drift 13, pullReveal 12, pushFace 10, groundLookUp 3, crashFace/topDownSpin 2, followFall/orbitHero/whipTo 1), zoomMix 20 in / 12 out; start/mid/end stills checked (build/three/ep6cam). Frames wait for the ink re-render.

## 2026-12-14 Real sound + soundtrack for Days 1-8 (Openverse CC0 + earshot, Zelva music targets)
- Tool: `pipeline/audio/real_day.sh N` (sfx_real_epN.py -> fx_real.wav + music.wav, music_check, mix_real on the existing
  video with the picture stream-copied). Stems per day in `build/three/epN/audio_real/` (fx_real, music, v_n, fx_n, mix)
  for the ink-style remake (cut times stay the same, so the cues stay valid). Previews: `build/share/luck-0N-dayN-3d-snd.mp4`
  (Days 1-6; not uploaded). Days 7-8: stems only (`build/three/ep7|8/audio/fx_real.wav`; fx.wav untouched).
- Levels every day: voice -15.0, fx -26.0, music -33.3..-34.2 integrated (bed ~-33 in the gaps, -35 under speech, never
  under -40 after the 2.5 s fade-in, one +6 dB swell to ~-28 at 74-92 % of the runtime), mix -14.0..-14.1.
  Durations in = out; video packets identical (picture copied).
- Cues: D1 194, D2 217, D3 279, D4 274, D5 301, D6 228, D7 234, D8 248 (whooshes on cuts, cards, steps, beds per set,
  big moments on the un-ducked hit layer). Openverse recordings used: cicadas, train, prop planes, airliner cabin,
  jet engine, seagulls, metal groans, crowd, ship creak, storm sea, underwater river, scuba divers, truck engine, radio.
  All CC0: no CC-BY credit lines needed in the post txts.
- Music (all CC0, freesound): tense piece -> warm piece crossfaded at the payoff. D1 Thriller Ambient -> Emotional
  Uplifting; D2 same; D3 Tension Ambience -> Emotional Piano; D4 Thriller -> Uplifting; D5 Tension -> Piano;
  D6 Thriller -> Uplifting; D7 Wide Cinematic Ambient -> Piano; D8 Emotional Spiritual -> Uplifting. Chosen by
  measurement (no pulse, warm low end, start offsets that skip dropouts), not by ear: the owner should listen.
- Checked against stills: D2 bomb flash 41.4 / snow impact 54.3, D3 Hawke 21.15 / mine 58.3 / keel 67.6, D4 bolts
  13.85, 49.3, 61.65 + far bolts 64.45..., D5 roll 18.35 / hand 66.7, D6 tracers 17.65 / fire flash 18.55 (cue moved
  from 18.4) / snow 47.85. Day 5 hull-settle thud moved to 23.5 (the wreck stops at 23.5, not 23.9).
- 2026-12-14 Day 7 camera v2: Zelva presets on all 49 shots, zelvaMove gets c (code c68210d). zoomMix 19 in / 17 out (max run 3), no preset 3x in a row. Counts: pullReveal 16, pushFace 12, drift 10, crashFace 2, groundLookUp 2, craneUp/slideFaces/followFall/orbitHero/whipTo 1 each. Still fixes: crashFace dolly cropped the face on the hip (#2, #17 -> pushFace dolly 0), pushFace cut the hands pinning laundry (#5 -> drift), face cut at the edge (#10 -> dolly 0), slideFaces cut the neighbour (#11 -> slide .25 aim .8), groundLookUp pushed the farmer's face out (#43/#44 -> drift / pushFace dolly 0). Rule: in close interiors use dolly 0 and lens-only pulls.
- 2026-12-15 Day 8 camera v2: Zelva presets on all 52 shots, zelvaMove gets c (code 7da2db4). zoomMix 19 in / 20 out (max run 3), no preset 3x in a row. Counts: pullReveal 17, pushFace 10, drift 10, crashFace 3, craneUp 3, groundLookUp 2, orbitHero 2, followFall/whipTo/slideFaces 1 each, 'still' 2 (#19, #51 keeps the loop end). Shot 0 keeps push 0.12 with dolly 0 so the loop start frame is unchanged. Still fixes: card insert cut the head (#3 -> lens-only pull), craneUp slid the face out (#13 -> crane .12), followFall lost the balloon (#20 -> crane 0), craneDown crammed the girls at the top (#37 -> pushFace dolly 0), pushFace cut the farmer's head (#45 -> drift) and both faces (#48 -> push .08). Balloon, card and Laura contact fixes untouched.
- 2026-12-15 Day 1 camera v2 (a6867c7): Zelva presets on all 53 shots (drift 16, pullReveal 11, pushFace 10, crashFace/craneUp/groundLookUp 3, whipTo/orbitHero/rushAtLens 2, slideFaces 1), zoomMix 23 in / 14 out. Stills (build/three/ep1cam) fixed: black first frames on the parachute and Tsutomu close-ups (camera inside his hair / head), boss's head filling an over-the-shoulder, shelter shot reversed into a pull-out. Frames wait for the ink re-render.
- 2026-12-15 Day 2 camera v2 (5faef3a): presets on all 45 shots (drift 13, pullReveal 9, pushFace 5, groundLookUp 4, followFall/craneUp 3, ...), zoomMix 18 in / 12 out. Harbour close-ups ended inside a lamp post (black frame): Vesna now stands between the posts and walkers step round her (build/three/ep2cam*).
- 2026-12-15 Day 3 camera v2 (e29c099 + ae30744): presets on all 43 shots (drift 10, pullReveal 8, pushFace 8, crashFace/craneUp 4, ...), zoomMix 19 in / 12 out. "Miss Unsinkable" hero angle was behind her head; now a low front angle. Far ships: dolly/crane 0.
- 2026-12-15 Day 4 camera v2 (e29c099 + e59346c): the 32 inline zm values replaced by a 48-shot preset table (drift 12, pullReveal 10, crashFace 5, groundLookUp 4, ...), zoomMix 21 in / 13 out. Truck: hands on the wheel rim (reach) and bottom on the bench (sitOn); fisher no longer pushed up the bank. Rule: cab shots keep dolly 0 (windscreen).
## 2026-12-15 Day 9 (Flight 1549, the Hudson) built in the 3D pipeline - frames wait for the ink re-render
- Code (LittleEpicShorts, branch claude/dazzling-bohr-1cenfq): `pipeline/three/src/sets_ep9.js` (airliner + cockpit,
  NY river world, airport + tower cab, geese, ferries, wing crowds) and `pipeline/three/src/ep9.js` (54 shots, 86.1 s,
  CARDS + LOWER 'CHESLEY SULLENBERGER / CAPTAIN'); commits ebade35, 45e2407, 8600ba1. Voice placed at
  build/three/ep9/audio/voice.wav (+0.3 s, 48 kHz, 86.1 s); words.json in build/three/ep9.
- Camera v2 from the start: Zelva presets on 53 shots + the loop end 'still' (pullReveal 13, pushFace 10, drift 5,
  slideFaces 5, craneUp 5, crashFace/groundLookUp/rushAtLens 3, orbitHero/craneDown 2, whipTo/followFall 1).
  zoomMix 25 in / 18 out (42 % pull-outs, max push run 3): ok. presetRuns: no preset 3x in a row: ok.
- Stills: start/mid/end of every shot (build/three/ep9chk/start|mid|end + fix1..fix5), contact sheets looked at.
  Fixed: captain on the apron too far (camera now tracks him, plane + tower behind); empty runway (roll starts
  at 180 m, believable speed); geese dots through the windscreen (flock closer); the rooftop shot was only sky
  (plane lower, look kept near the horizon so the roof + water tank stay in frame); smoke blob on the glide;
  pier shed in front of the lens; whipTo left Sully half out of frame (-> drift); S52 was a dark frame.
  Rule learned: the airliner fuselage is a closed cylinder (R 2): anyone "in the doorway" must stand just
  OUTSIDE the skin (local x +-2.04, feet y -0.9, in front of the dark door patch) or they vanish inside it.
  Raft (y -0.62 at x +-4) hides a figure at the door: hide it for door close-ups.
- Hands: pilots on the sticks/knobs (stick placed at the calibrated hand), controller on the desk, passenger hands
  on the seat back in front (row r+1: passengers face -z), rescue: deckhand and passenger hands meet, passenger's
  other hand on the ferry ladder (both < 0.12 m after the fix), Sully's hand on the door frame 0.04 m.
  Left: Skiles holding the checklist binder 0.033 m (just over the 0.03 tolerance, reads as holding).
- Sound: `pipeline/three/sfx_real_ep9.py` (commits 7ca4559, dc1f952) -> build/three/ep9/audio_real/fx_real.wav
  (234 cues: 195 earshot, 39 Openverse; -23.9 LUFS) + music.wav (-33.5 LUFS, never under -37.3, one swell to
  -28.3 at 76 s = 88 %). Openverse CC0: airliner cabin 4f938c61, jet engine 09af137c, jet engine powering down
  be15070b, Canada geese honks ac2e9c97, river lapping 47f4ec5a, ferry horn 963bc0b5, autopilot-disconnect tone
  920a9f87, radio static, crowd murmur. Music: Thriller Ambient from 405 s (0-70.5) -> Emotional Uplifting from
  40 s (67.5-end), swell 70.0-76.5 +6 dB (plan added at runtime; music_plan.py not edited). No CC-BY credits.
- Post text: episodes/luck-09-full/post.txt (copy in build/three/ep9/post.txt). Nothing uploaded.
## 2026-12-15 Day 10 (Apollo 13) built in the 3D pipeline - frames wait for the ink re-render
- Code (LittleEpicShorts, branch claude/dazzling-bohr-1cenfq): `pipeline/three/src/sets_ep10.js` (CSM + docked LM
  stack with blowable bay panel, vent puffs, Earth/Moon planets, starfield, CM cabin, LM cabin, Mission Control,
  engineers' room, rocket + pad, capsule + 3 chutes, recovery ship deck) and `pipeline/three/src/ep10.js` (54 shots,
  84.6 s, 19 CARDS + LOWER JIM LOVELL / FRED HAISE / JACK SWIGERT); commits 9079d5e, bdaf9b4, 21531cb. Voice placed
  at build/three/ep10/audio/voice.wav (+0.3 s, 48 kHz, 84.6 s); words.json in build/three/ep10.
- Camera v2 from the start: presets on 53 shots + the loop end 'still' (pushFace 14, pullReveal 14, craneUp 5,
  drift 4, craneDown/slideFaces/groundLookUp/orbitHero 3, whipTo 2, crashFace/rushAtLens 1).
  zoomMix 27 in / 19 out (max run 3): ok. presetRuns: no preset 3x in a row: ok.
- Stills: start/mid/end of every shot (build/three/ep10chk + ep10fx), contact sheets looked at; no reach misses left.
  Fixed: MC close-ups were black (front() camera 0.9 m in front of a seated controller sits INSIDE the console top:
  shoot from the side, 0.5 forward + 0.5 sideways, above the desk); MC wide shots black (craneDown on a far look point
  sends the camera through the floor -> crane -0.15; pullReveal from the front wall -> dolly 0); LM "built for two"
  empty (two faces 1 m apart need >= 0.9 m distance in 9:16 -> front corner camera); LM cameras behind the front wall
  (front(p, d) with d > 0.6 from people at z -0.22 passes the wall at -0.82); CO2 gauge buried in the console (gauge
  up to y 1.55, console lowered); LM window glow invisible (mirrored triangles need DoubleSide); breath puffs as big
  blobs in front of faces (now 1-3 cm, drifting up/sideways); frost bubbles (now flat flakes); earthrise Moon dark
  (horizon normal toward the sun + camera up = normal); far-from-Earth shot showed no ship (camera behind the ship,
  Earth beyond); CM couch backrest leaned over the crew (sign).
  Rules learned: reach() also MISSES when the target is too CLOSE to the shoulder (< ~0.3 m) or across the body:
  keep targets 0.3-0.5 m out on the hand's own side; when an object must be held, put the object at the hand
  (mic, bag, tape) instead of the hand at the object.
- Sound: `pipeline/three/sfx_real_ep10.py` (commit 5e6a111) -> build/three/ep10/audio_real/fx_real.wav (227 cues:
  154 earshot, 73 Openverse; -27.8 LUFS) + music.wav (-33.6 LUFS, never under -37.6, one swell to -28.1 at 70 s =
  83 %). Openverse CC0: spaceship interior room tone 3336bf9d + a4ba07bc, gas leak hiss e0ca5e41 + 675399b3, rocket
  launch rumble (felix.blume) ea5c6774, beep warning e107a062, computer beeps a8d6c208, walkie-talkie roger beep
  982ea2d5, plastic bags rustling 45575d25, radio static. Music: Thriller Ambient from 405 s (0-69) -> Emotional
  Uplifting from 40 s (66-end), swell 67.2-73.6 +6 dB (plan added at runtime; music_plan.py not edited). No CC-BY.
  In space: only the story's vent hiss + a low hum (no "space explosions" roar outside).
  Openverse throttle: after ~6 searches the anonymous API asked for a 52,795 s wait; searches for ocean waves /
  helicopter / cardboard were skipped (earshot used). Batch searches early or reuse cached ones.
- Post text: episodes/luck-10-full/post.txt (commit 05b1617, copy in build/three/ep10/post.txt). Nothing uploaded.

## 2026-12-15 Day 11 (Stanislav Petrov, 1983) built in the 3D pipeline - waits for the full render
- Voice: pauses trimmed with pipeline/voice/trim_pauses.py (--beats 23.54,47.02,50.5,61.89,73.12,78.93,93.01):
  32 cuts, 99.68 -> 79.62 s (originals kept). Placed voice build/three/ep11/audio/voice.wav (+0.3 s, 80.4 s).
  Words: episodes/luck-11-full/words.json (one alignment fix: "the" at 61.78). Commit 4a71b9b.
- Picture: pipeline/three/src/sets_ep11.js + ep11.js, 50 shots (49 zm presets + the 'still' loop ending), 80.4 s,
  mean shot 1.6 s. zoomMix 26 in / 16 out, max push run 3, ok; presetRuns ok (no preset 3 in a row). Cards: NEAR MOSCOW,
  SEPTEMBER 1983, JUST AFTER MIDNIGHT, FIVE MISSILES, FALSE ALARM, SUNLIGHT ON CLOUDS, THE TWIST, NO MEDAL,
  SECRET UNTIL 1998, HONOURED IN 2004; lower third STANISLAV PETROV / DUTY OFFICER.
- Stills: start/mid/end of every shot (150) in build/three/ep11chk/all + fixes in fix1-fix3. Fixed: three crane shots
  that ended in an empty ceiling (zm.dist), the alarm shot (now his face with the beacon behind), the FALSE ALARM
  crane (he was hidden behind the desk front), the window shot (a sill for his hands), the sofa and log hands.
  All reaches within the arm (0 "misses by" in the last runs). No flags, insignia, stars or logos; no faces in the sky.
- Sound: pipeline/three/sfx_real_ep11.py -> build/three/ep11/audio_real/fx_real.wav (250 cues: 137 earshot, 113
  Openverse) + music.wav. Openverse CC0: "Alarm 0" fd0e0225 (freesound), computer beeps a8d6c208, beep warning
  e107a062, spaceship interior hum a4ba07bc, FM radio static 9882c390, indoor crowd murmur 9783c4b5. Music:
  Thriller Ambient from 405 s (0-60.5) -> Free Cinematic Emotional Piano from 10 s (57.5-end), swell 69.4-75.5 +6 dB.
  music_check: no dropouts (min short-term -37.7 LUFS). No CC-BY. Run with OV_CACHE_ONLY=1 (the API is throttled).
- Post text: episodes/luck-11-full/post.txt (copy in build/three/ep11/post.txt). Code commit 0b861d3. Nothing uploaded.
- Day 11 built; stills pass

## 2026-12-15 Ink remake renders (ink B, new bodies, Zelva camera v2, real-sound mix)
Tools (code 35d89ee): `pipeline/three/ink_day.sh N [procs]` (frames build/three/epNx, real-sound mix via mix_real.py,
x264 crf 23 maxrate 6M, aac 192k, faststart), `midstills.sh N` (one mid still per shot -> build/three/epNmid/sheet.jpg),
`check_video.sh file sheet` (duration, LUFS, A-B-A YAVG flicker >12, contact sheet). Nothing uploaded.
Mid-still sheets for Days 3-11 checked: no black frames, nobody inside geometry.
- Day 1: build/share/luck-01-day1-ink.mp4, 93.2 s, -14.0 LUFS, flicker none, sheet looked at. No fixes.
- Day 2: build/share/luck-02-day2-ink.mp4, 102.4 s, -14.1 LUFS, flicker none (3072 frames), sheet looked at. No fixes.
- Day 12 built; stills pass (ep12.js 88.8 s, 58 shots, zoomMix 26 in / 20 out, max run 3, no preset 3x; reach warnings 0 in the fixed shots; stems build/three/ep12/audio_real/ fx_real.wav + music.wav, placed voice build/three/ep12/audio/voice.wav; code f282e12).
- Day 3: build/share/luck-03-day3-ink.mp4, 84.6 s, -14.1 LUFS, flicker none (2538 frames), sheet looked at. No fixes.
- Day 13 built; stills pass (ep13.js 78.8 s, 58 shots, zoomMix 31 in / 19 out, max run 3, no preset 3x; stems build/three/ep13/audio_real/ fx_real.wav + music.wav, placed voice build/three/ep13/audio/voice.wav; code d3eb7d7)
- Day 4: build/share/luck-04-day4-ink.mp4, 85.7 s, -14.0 LUFS, flicker none after fix (first render: one spike at 25.0 s, a one-frame dip inside the lightning double flash; env dip widened to 0.07 s in ep4.js 9ceab9f, 11 strike windows re-rendered with rerender.py). Sheet looked at.
- Day 14 built; stills pass (ep14.js 78.8 s, 50 shots, zoomMix 25 in / 17 out, max run 3, no preset 3x; stems build/three/ep14/audio_real/ fx_real.wav (249 cues, 8 openverse files, 0 CC-BY) + music.wav (-34.1 LUFS), placed voice build/three/ep14/audio/voice.wav; post episodes/luck-14-full/post.txt; code ee0b2d6)
- Day 5: build/share/luck-05-day5-ink.mp4, 95.7 s, -14.1 LUFS, flicker none (2871 frames), sheet looked at. No fixes.
- Day 14 touch fix: reach() misses now 0 in all 150 start/mid/end stills (baleen hand, crewmate rail and pull-out grip, pier rail); person moved by the miss instead of a floating hand; code 2c6dac2. Re-render Day 14 from this commit.
- Day 6: build/share/luck-06-day6-ink.mp4, 87.7 s, -14.1 LUFS, flicker none (2631 frames), sheet looked at. No fixes.
- Day 7: build/share/luck-07-day7-ink.mp4, 77.6 s, -14.1 LUFS, flicker none (2328 frames), sheet looked at. No fixes.
- Day 8: build/share/luck-08-day8-ink.mp4, 82.1 s, -14.1 LUFS, flicker none (2463 frames), sheet looked at. Fix: the SAME NAME card shot (5.06-6.96) cut her face at the frame top under the title; camera pulled back (ep8.js 7cafc3d), range re-rendered with rerender.py.
- Day 9: build/share/luck-09-day9-ink.mp4, 86.1 s, -14.1 LUFS, flicker none (2583 frames), sheet looked at. No fixes.
- Day 10: build/share/luck-10-day10-ink.mp4, 84.6 s, -14.1 LUFS, flicker none (2538 frames), sheet looked at. Fix before the render (from the mid stills): the Warning-lights shot had the instrument panel over the top half of the frame and the faces; camera moved below the panel (ep10.js 994a442).
- Day 11: build/share/luck-11-day11-ink.mp4, 80.4 s, -14.0 LUFS, flicker none (2412 frames), sheet looked at. No fixes.
- Day 12: build/share/luck-12-day12-ink.mp4, 88.8 s, -14.1 LUFS, flicker none (2664 frames), sheet looked at. Fix (from the mid stills): October capsule shot, the rescuer's reach was 1 m out of range; he now stands at the cage with his hand on it (ep12.js 7a8875f). My comment in that edit broke the module (first render died, mistake 68); fixed in b04239d and re-rendered in full.
- Day 13: build/share/luck-13-day13-ink.mp4, 78.8 s, -14.1 LUFS, flicker none (2364 frames), sheet looked at. No fixes. (Frames kept in build/three/ep13x until QA passes.)
- Day 17 built; stills pass (ep17.js 71.4 s, 42 shots, zoomMix 22 in / 15 out, max run 3, no preset 3x; reach warnings 0 in the fixed shots (84 start/end + 41 mid stills looked at); stems build/three/ep17/audio_real/ fx_real.wav (245 cues, 5 openverse files, 0 CC-BY) + music.wav (-33.9 LUFS), placed voice build/three/ep17/audio/voice.wav; post episodes/luck-17-full/post.txt; code 02fd1ec)
- Day 15 built; stills pass (ep15.js 80.8 s, 44 shots, zoomMix 17 in / 17 out, max run 3, no preset 3x; 132 start/mid/end stills + re-checks of every fixed shot looked at, 0 reach misses; new real-size iceberg makeBerg (mistake 70); stems build/three/ep15/audio_real/ fx_real.wav (255 cues, 5 openverse files, 0 CC-BY) + music.wav (-33.4 LUFS), placed voice build/three/ep15/audio/voice.wav; post episodes/luck-15-full/post.txt; code 19b5138)
- Day 16 built; stills pass (ep16.js 81.7 s, 49 shots, zoomMix 21 in / 16 out, max run 3, no preset 3x; 147 start/mid/end stills looked at, 0 reach misses; fixes from the stills: seated hands mirrored (her right is -x), cabin camera in the aisle, storm clouds off the camera paths, cut cloth on the RIGHT arm, hut shot from her point of view; stems build/three/ep16/audio_real/ fx_real.wav (245 cues, 32 openverse, 0 CC-BY) + music.wav (wide + spirit, swell 62-68.5 s); code commit 13fdebf. Builder B.)
- Day 20 built; stills pass (ep20.js 84.9 s, 42 shots, zoomMix 19 in / 19 out, max run 3, no preset 3x; reach warnings 0 in the fixed shots (88 start/end + 41 mid stills looked at; ants are modelled 3-part ants in dark brown so nothing reads as blood; the landing is a wide shot + dust); stems build/three/ep20/audio_real/ fx_real.wav (300 cues, 4 openverse files, 0 CC-BY) + music.wav (-33.5 LUFS), placed voice build/three/ep20/audio/voice.wav; post episodes/luck-20-full/post.txt; code eb8cdaa + a87eac8)
- Day 14: build/share/luck-14-day14-ink.mp4, 78.8 s, -14.2 LUFS, flicker none (2364 frames), sheet looked at. Fix (from the full-video sheet): the end loop blend flew the camera through the whale's baleen and mouth (~0.5 s at 76.7-77.3 s); it now pulls back along the hook line and pushes in (ep14.js d226984), range 75.7-78.6 re-rendered and re-mixed. (Frames kept in build/three/ep14x until QA passes.)
- Day 18 built; stills pass (ep18.js 76.4 s, 34 shots, zoomMix 16 in / 14 out, max run 3, no preset 3x; 102 start/mid/end + 34 mid stills + re-checks of every fixed shot looked at, 0 reach misses, 0 page errors; fixes from the stills: runway trees culled, bang burst streams out of the hole, crew shots from behind-high (the glareshield hides any front view), Lancaster limp with eyes shut outside, hospital camera, thin bolt visibly thinner; stems build/three/ep18/audio_real/ fx_real.wav (201 cues, 6 openverse files, 0 CC-BY) + music.wav (thriller + uplift, swell 60-66 s, -34.0 LUFS), placed voice build/three/ep18/audio/voice.wav; post episodes/luck-18-full/post.txt; code 376045f. Builder A.)
- Day 19 built; stills pass (ep19.js 82.5 s, 54 shots, zoomMix 23 in / 17 out, max run 3, no preset 3x; 162 start/mid/end stills + 54 mid stills after the fixes looked at; fixes: hands land on raft edge / rope / jug / locker, ship sinks bow first, canvas + sails MeshBasic (were black), plane shot keeps him in frame, twist shots show his face, last twist shots keep him on the raft; only small swim-stroke reach misses left; stems build/three/ep19/audio_real/ fx_real.wav (308 cues, 5 openverse files, 0 CC-BY) + music.wav (-33.7 LUFS), placed voice build/three/ep19/audio/voice.wav; post episodes/luck-19-full/post.txt; code c8ddcda. Builder B.)
- Day 22 built; stills pass (ep22.js 81.5 s, 45 shots, zoomMix 19 in / 16 out, max run 3, no preset 3x; SWAP Prosperi -> Shackleton's Endurance; 135 start/mid/end stills + 8 re-checks looked at; fixes: Caird sails MeshBasic (were black), crew moved behind Shackleton (a head filled the lens), storm close-up off the sail, robot sub out of the lens, the last face moved off the hull (frame was black), floating-ice shot lower and oblique; reach misses 0.12-0.19 m only on the storm helm hand; stems build/three/ep22/audio_real/ fx_real.wav (238 cues, 4 openverse files, 0 CC-BY) + music.wav (-33.8 LUFS); post episodes/luck-22-full/post.txt; code cd02f9d. Builder B.)
- Day 21 built; stills pass (ep21.js 84.5 s, 39 shots, zoomMix 16 in / 19 out, max run 2, no preset 3x; 40 mid stills + re-checks of every fixed shot looked at, 0 reach misses, 0 page errors; fixes from the stills: front view for the name shot, two-shot with the woman who asks, over-shoulder with the screen clear, his profile with the clock at 3 a.m. (the shot had no person), map runs past the board with a hazy horizon, thick search circle drawn on top, Kamla's lower third on her own shot; words.json rebuilt from 42 silence segments (CI aligner heard 103/230 words, mistake 81); stems build/three/ep21/audio_real/ fx_real.wav (251 cues, 5 openverse files, 0 CC-BY) + music.wav (wide + piano, swell 66-72.5 s, -34.5 LUFS), placed voice build/three/ep21/audio/voice.wav; post episodes/luck-21-full/post.txt; code 5f317a4. Builder A.)
- Day 23 built; stills pass (ep23.js 77.5 s, 42 shots, zoomMix 16 in / 16 out, max run 2, no preset 3x; Jessica McClure kept gentle: she sings in the well, no injuries shown; 126 start/mid/end stills + 31 re-checks looked at; fixes from the stills: kid out of the orbit shot, well opening visible, mum close, Midland end frame on the yard, bigger red torch in the hand, drill push 0.45 (end frame was grey), listener and firefighter faces under the helmet, driller from the side, porch-roof camera moved (frames were black), medic seen from the front, dad's hand on the sofa cushion; 0 reach misses left except the torch L hand 0.02 m; stems build/three/ep23/audio_real/ fx_real.wav (306 cues, 5 openverse files, 0 CC-BY; drill + jack from earshot because Openverse throttled) + music.wav (wide + uplift, swell 59.5-65.5 s, -34.3 LUFS), placed voice build/three/ep23/audio/voice.wav (76.92 s); post episodes/luck-23-full/post.txt; code 5494d53. Builder C.)
- Words check Days 23, 26, 29 (Builder C, coordinator QA): Day 29 words.json was interpolated (first word at 5.16 s, voice at 0.3 s); rebuilt from the voice's pauses with the new pipeline/voice/words_from_pauses.py (37 speech segments = 37 sentence groups; from 40 s on it agrees with the aligner's real words within 0.12 s at 15 sentence starts). Days 23 and 26 were real alignments; kept, except 8 and 7 sentences that started 0.25-0.5 s off, which now start on the pause. 10 sample points per day checked: caption word = the phrase being spoken. code ba5a32f.
- Day 15: build/share/luck-15-day15-ink.mp4, 80.8 s, -14.1 LUFS, flicker none (2424 frames), mid stills + sheet looked at. No fixes. (Frames kept in build/three/ep15x until QA passes.)
- Day 28 built; stills pass (ep28.js 89.5 s, 50 shots, zoomMix 22 in / 18 out, max run 3, no preset 3x; 150 stills looked at + re-check of every fixed shot; reach misses only the intended in-air waves/points (0.02-0.24 m); fixes from the stills: camera above the water on the dorado jump, director close-up no longer inside the older Callahan, crew clear of the twist shot, wider solar-still and pumping shots; stems build/three/ep28/audio_real/ fx_real.wav (237 cues, 4 openverse files, 0 CC-BY) + music.wav (thriller -> uplift, swell 70.5-77 s, -33.5 LUFS); post episodes/luck-28-full/post.txt; code 2644a6c. Builder B.)
- Day 24 built; stills pass (ep24.js 75.6 s, 36 shots, built on luck_base.js + Day 20's plane/pack/canopy/drop zone/hospital (read-only imports); zoomMix 13 in / 19 out, max run 1, no preset 3x; 36 mid stills x2 + re-checks of every fixed shot looked at, 0 reach misses, 0 page errors; fixes from the stills: helmet moved up off the eyes, chest-strap pose (arms crossed the face), wave out to the side, him lying on top of the bush (was hidden in it), bush + walkers framing, hospital side view, 3/4 view for the camera screen; voice voice-luck-24-full-34 (words.json from CI, sentence starts checked against the pauses); stems build/three/ep24/audio_real/ fx_real.wav (202 cues, 4 openverse files, 0 CC-BY) + music.wav (tension + uplift, swell 59-65 s, -33.6 LUFS), placed voice build/three/ep24/audio/voice.wav; post episodes/luck-24-full/post.txt; code cc5b729. Builder A.)
- Day 25 built; stills pass (ep25.js 82.5 s, 50 shots, zoomMix 19 in / 19 out, max run 3, no preset 3x; 150 stills looked at + re-check of every fixed shot; fixes from the stills: seated at the motor with both hands on the tiller/stern (missed by 0.41 m), boat visible in the high drift shot, unfixed reaches on the fishing line, faces in the over-shoulder shots, the man in front of the island in the trees shot, press shot off the bush; stems build/three/ep25/audio_real/ fx_real.wav (276 cues, 4 openverse files, 0 CC-BY) + music.wav (-33.7 LUFS); post episodes/luck-25-full/post.txt; code 14b21c4. Builder B.)
- Day 31 built; stills pass (ep31.js 82.8 s, 38 shots, zoomMix 11 in / 14 out, max run 1, no preset 3x; recap hall of 30 plinths, 114 stills looked at + re-checks; fixes: lamp cords out of the crane shots, baby framed by her scale, high question shot below the ceiling, smaller slide past the Everest plinth; stems build/three/ep31/audio_real/ fx_real.wav (117 cues, earshot only) + music.wav (-34.5 LUFS); post episodes/luck-31-full/post.txt; facts map brain/ep31-recap-facts.md; code 14b21c4. OPEN: Days 24, 27, 30 lines + plinths assume builder A's stories (Michael Holmes, Beck Weathers, Thai cave); re-check if any is swapped. Builder B.)
- Day 26 built; stills pass (ep26.js 72.8 s, 40 shots, zoomMix 14 in / 17 out, max run 2, no preset 3x; Joan Ginther, Bishop, Texas: the little shop (no lottery brand, made-up cards, no text on them), the main street, the 1993 TV draw, her quiet house, reporters at the gate; facts only, no hint of cheating, ending "nobody knows, she never said". Checked: full start/mid/end sheet (123 frames) + 3 re-check rounds: cards readable from the clerk's side, hands off the cards, girl above the fence rail, mailbox from her right, cameras out of trees and poles. Open: bench folk hands 0.09 m off the knees, 1993 slip 0.03 m; words: 7 aligner groups replaced from pauses. Stems fx_real.wav (308 cues, 5 openverse files, 0 CC-BY) + music.wav (piano + uplift, swell 54-60 s, -33.5 LUFS); placed voice build/three/ep26/audio/voice.wav (72.2 s); post episodes/luck-26-full/post.txt; code c257642 + c9f062b. Builder C.)
- Day 16: build/share/luck-16-day16-ink.mp4, 82.0 s, -14.1 LUFS, flicker none (2460 frames), mid stills + sheet looked at. No fixes. (Frames kept in build/three/ep16x until QA passes.)
- Day 27 built; stills pass (ep27.js 84.6 s, 42 shots, zoomMix 12 in / 25 out, max run 3, no preset 3x; Beck Weathers, Everest 1996: the summit ridge, the South Col camp in the storm, the Western Cwm landing, the Dallas home and the hospital; nobody else shown lying in the snow, no guide shown, plain red/white helicopter, frostbite only as frosted mitts and white bandages; 42 mid stills + re-checks of every fixed shot looked at, 0 reach misses, 0 page errors; fixes from the stills: hook camera from the feet side so the face reads upright, POV blur camera moved out of the hood, fall seen from the front, Peach faces into the room, camp walk-in camera beside the tents, helicopter glass made see-through, blizzard streaks hidden near the lens; stems build/three/ep27/audio_real: 249 cues (230 earshot, 19 Openverse), 5 Openverse files all CC0 (blizzard wind, helicopter flyby, clock ticks, tension + uplift music), 0 CC-BY, music -33.6 LUFS; voice voice-luck-27-full-35; post episodes/luck-27-full/post.txt; code 3050107. Builder A.)
- Day 29 built; stills pass (ep29.js 68.7 s, 40 shots, zoomMix 16 in / 14 out, max run 3, no preset 3x; Alcides Moreno, New York City, 7 Dec 2007: the glass tower on the Upper East Side (no logos, no flags), the platform on its davits, the fall cut long before the ground (no impact shown or heard), the folded wreck with no injuries, the hospital with a Christmas tree and a DECEMBER 2007 calendar, the operating room, the training roof with the lie-flat board; his brother is NOT shown or voiced: only one worker on the platform; words rebuilt from the voice pauses (mistake 81); stills: 40 mids + 120 start/mid/end + 4 re-check rounds looked at, reach warnings 0; fixes: name/miracle shots turned to the faces, "47 floors up" look target (camera flew 15 m), calendar text size, balloon and curtain out of the camera, lying hands on the toe boards, street-fall lens 50, rescuers camera clear of passers-by and planters, van shot clear. Open: UES shot shows only the tower; "ropes" shows only part of his beanie; 500-ft platform tiny on purpose; a davit post at the right edge of the twist; instructor partly cut in "if it falls" and big at the top of "lie down". Stems build/three/ep29/audio_real/fx_real.wav (259 cues, 4 openverse files, 0 CC-BY) + music.wav (wide + uplift, swell 53.5-59.5 s, -33.8 LUFS); placed voice build/three/ep29/audio/voice.wav (68.1 s); post episodes/luck-29-full/post.txt; code d94a541 + 58d87b0 + 33ab8a8. Builder C.)
- Day 17: build/share/luck-17-day17-ink.mp4, 71.4 s, -14.0 LUFS, flicker none (2142 frames), mid stills + sheet looked at. No fixes. (Frames kept in build/three/ep17x until QA passes.)
- Day 30 built; stills pass (ep30.js 76.6 s, 41 shots, zoomMix 19 in / 17 out, max run 2, no preset 3x; Tham Luang, Thailand, June-July 2018: the Wild Boars on the path, the bikes at the mouth, the flooded cave, the rock where they sat, the rescue camp, the sump under water, the temple; Saman Kunan named with respect and never shown (the empty passage with his air tanks, flowers and candles at the mouth, no statue built), no flags, insignia, logos or medical close-ups; 41 mid stills + re-checks of every fixed shot looked at, 4 reach misses of 0.04 m (stretcher grips), 0 page errors; fixes from the stills: hook wide and climb camera kept inside the cave roof (no crane through the ceiling), team seen from the front, wide hill/camp/end cameras moved out of the trees, leaves cleared from the bikes and pumps, rain boxes centred on the shot (rain now visible), darker night, clearer water, divers closer on day 10, the sleeping boy's face shown, the carry camera inside the tunnel, more soldiers in olive, the crowd by the path for 'Alive'; stems build/three/ep30/audio_real: 258 cues (all earshot; Openverse search throttled), 2 Openverse files (cached CC0 tension + uplift music), 0 CC-BY, music -33.8 LUFS, both stems 76.6 s; voice voice-luck-30-full-36; post episodes/luck-30-full/post.txt; facts brain/ep30-thai-cave-facts.md (pass, no swap); code 96d549e. Builder A.)
- Day 18: build/share/luck-18-day18-ink.mp4, 76.4 s, -14.1 LUFS, flicker none (2292 frames), mid stills + sheet looked at. Fix (from the sheet): in 'Only his legs are still inside' (30.2-32.45) flying papers passed right in front of the lens and filled the whole frame for single frames; papers within 0.8 m of the camera are hidden in that shot (ep18.js 23ac9d1). Frames 915-982 re-rendered and spliced with splice_fix.py on top of the QA hospital-hands splice (both checked in the mp4). (Frames kept in build/three/ep18x, QA fix frames copied in too.)
- Day 19: build/share/luck-19-day19-ink.mp4, 82.5 s, -14.1 LUFS, flicker none (2475 frames), mid stills (10 small reach misses = swim strokes/waves, nothing touching) + sheet looked at. No fixes; minor: 'He counts the' and 'nobody has' crop his head at the top edge. (Frames kept in build/three/ep19x until QA passes.)
- Day 20: build/share/luck-20-day20-ink.mp4, 84.9 s, -14.1 LUFS, flicker 1 spike at 26.5 s (2547 frames): a cloud wisp flew through the close camera in the 25.4-26.4 shot (white flash, frames 794-796). The QA agent was already fixing that shot in ep20.js (no wisps) while the render ran, so I left the splice to QA. Sheet otherwise looked at, no other faults. (Frames kept in build/three/ep20x for QA.)
- Day 21: build/share/luck-21-day21-ink.mp4, 84.5 s, -14.1 LUFS, flicker none (2535 frames), sheet looked at (rendered by v2 before the restart, checked + logged by render manager v3). No fixes; map shots have no person on purpose. (Frames kept in build/three/ep21x until QA passes.)
- Day 22: build/share/luck-22-day22-ink.mp4 (Shackleton's Endurance, the logged swap for Prosperi), 81.5 s, -14.1 LUFS, flicker none (2445 frames), sheet looked at. Frames 0-141, 816-953 and 1630-1767 came from v2 before the restart; render manager v3 rendered the rest from the same code (cd02f9d), then encoded and mixed. No fixes; minor: 'In tents' half-hides him behind the tent, and the 'explorer Ernest Shackleton' shot has his hands in front of his face. (Frames kept in build/three/ep22x until QA passes.)
- Day 23: build/share/luck-23-day23-ink.mp4, 77.5 s, -14.1 LUFS, flicker none (2325 frames), sheet looked at. No fixes; the 'Tell me below' end shot is an empty yard on purpose. (Frames kept in build/three/ep23x until QA passes.)
- Day 24: build/share/luck-24-day24-ink.mp4, 75.6 s, -14.1 LUFS, flicker none after the fix (2268 frames), sheet looked at. Fix: flicker spikes at 30.67/31.2/31.9 s. The 'starts to spin' shot (29.8-31.7) passed a rising rate into spin(tv, rate), so the angle rate*tv turned ~26 rad/s and the canopy cells strobed across the lens. The angle is now 1.5 tv + 0.75 d^2 (1.5 -> ~4.4 rad/s, ep24.js c514895). Frames 900-961 re-rendered (checked frame by frame, smooth), whole video re-encoded + remixed, re-check: no spikes. (Frames kept in build/three/ep24x until QA passes.)
- Day 25: build/share/luck-25-day25-ink.mp4, 82.5 s, -14.0 LUFS, flicker none after the fix (2475 frames), sheet looked at. Fix: 1 spike at 21.2 s. The storm lightning (flashWhite, 'Huge waves' shot) had a sharp triangle peak, which reads as a one-frame flicker. It now has a 3-frame flat top (ep25.js 99ad759). Frames 628-646 re-rendered, YAVG ramp checked, re-encoded + remixed, re-check: no spikes. (Frames kept in build/three/ep25x until QA passes.)
- Day 26: build/share/luck-26-day26-ink.mp4, 72.8 s, -14.0 LUFS, flicker none (2184 frames), sheet looked at. Fix: the '$5.4 MILLION' title covered her face in the 13.6-16.1 tvroom shot; camera now looks higher (ep26.js, LittleEpicShorts 869bbfa), frames 417-492 re-rendered, re-encoded + remixed, re-check OK (still at 15.0 s: face fully under the title). (Frames kept in build/three/ep26x until QA passes.)
- Day 27: build/share/luck-27-day27-ink.mp4, 84.6 s, -14.2 LUFS, flicker none (2538 frames), sheet looked at. Fix: in the 'Her husband is dead' phone shot (47.3-49.3 s) Peach's open palm covered her face; her hand now goes to her chest (ep27.js, LittleEpicShorts 5456571), frames 1419-1490 re-rendered, re-encoded + remixed, re-check OK (still at 48.6 s: face clear). (Frames kept in build/three/ep27x until QA passes.)
- Day 28: build/share/luck-28-day28-ink.mp4, 89.5 s, -14.2 LUFS, flicker none (2685 frames), sheet looked at. Fixes: the raft canopy hid his face in 'gets a hole' (45.4-47.3) and 'he pumps and patches' (47.3-50.0); both now filmed from the canopy door side with him at the door spot (ep28.js, LittleEpicShorts a76bf31 + b14e16c), frames 1359-1512 re-rendered, re-encoded + remixed, re-check OK (stills at 46.9 and 48.9 s: face clear, the hole's bubbles and the pump grip in frame). (Frames kept in build/three/ep28x until QA passes.)
- Day 29 pre-fixes before its render (QA leads): the twist whiteboard moved 0.6 m clear of the rig's yellow post (it covered a third of the frame), 'If the platform falls' aimed so the instructor is in frame, 'lie down' camera lower/wider (both faces), the class shot sees the board (ep29.js + sets_ep29.js, LittleEpicShorts 0e4f279). Day 29 words.json already matches the voice pauses (rebuilt earlier). Day 30 leads ('blocks the way out' water only, dark 'Alive' crowd) tried and reverted: a boy in the rising water read as drowning and the crowd from the front was silhouettes; left as they are (minor).
- Day 29: build/share/luck-29-day29-ink.mp4, 68.7 s, -14.2 LUFS, flicker none (2061 frames), sheet looked at. Rendered with the pre-fixes (LittleEpicShorts 0e4f279): twist board clear of the post, instructor in frame in 'falls', both faces in 'lie down'. Minor, left: the Upper East Side tower shot and 'Ropes' are establishing inserts with no face; a hospital curtain fills the left of the 'fall' shot. (Frames kept in build/three/ep29x until QA passes.)
- Day 30: build/share/luck-30-day30-ink.mp4, 76.6 s, -14.0 LUFS, flicker none (2298 frames), sheet looked at. No builder fix (QA started: ep30qa). Saman Kunan lines (52-55 s) show only the tanks and the empty passage, no figure: OK. Minor leads for QA: 'Their coach once' (~32 s) is nearly black but for a torch; 'and blocks the way out' is water only; the night 'Alive' crowd is dark (re-shoots tried before render made it worse: the boy in the rising water read as drowning). (Frames kept in build/three/ep30x until QA passes.)
- Day 31: build/share/luck-31-day31-ink.mp4, 82.8 s, -14.1 LUFS, flicker none (2484 frames), sheet looked at + frames at 39.6/56.6/57.4/58.2 s (Day 14 Packard and Day 22 Shackleton's crew fall between sheet samples; both there, Day 22 is the Shackleton swap, not Prosperi). No fixes. All 30 heroes on their plinths in order, the season-two '?' plinths at the end. (Frames kept in build/three/ep31x until QA passes.) Render manager v3 done: Days 21-31 rendered into build/share (no uploads).
- 18 Dec: Day 3 v5 (ep3r4, edl3, 83.26 s, 2498 frames): boat seating fix (clearAround), boat-local jump with a forward dive, music -26 LUFS
  (db +8), all lifeboats move along their own axis. Checks: 0 still shots, text OK, mix -14.2 LUFS. File build/share/luck-03-day3-v5-post.mp4
  (75.6 MB), sent to the owner; NOT in Buffer until the owner's OK. Frames deleted.
- 18 Dec: Day 3 v6 (ep3r6 = ep3r4 scene + revoice time map, voice Fenrir emotional, pauses tightened): 82.25 s, 2468 frames,
  -14.1 LUFS, 0 still shots, text OK, contact sheet: every card matches its caption. Queued in Buffer for 18 Dec 19:00 UTC. Frames deleted.

- 18 Dec ~21:00 UTC lf01: added 12 true lines / 14 shots (now 159). Test stills of every new shot (newshots, newshots2/3, ns4):
  fixed Frozen (helmet hid face), watch (looked like a phone call), rock over-shoulder, boulder blocking Joe, fist pound,
  pop-song close-up, dig shot (added the snow cave). Code commit 03aa272. Full render waits for the real voice (19 Dec).
- 18 Dec ~22:10 UTC lf01 VOICE FINAL: Gemini Fenrir, 4 chunks = release voice-lf01-joe-simpson-56 (chunks 2-3 from run 54,
  chunks 1 and 4 with the "unhurried 2.3 w/s" style). Raw 11:42 (part 4 had 90 s of silence) -> cap_pauses.py --cap 0.9
  (121 pauses) -> 10:50 (649.6 s), 131-154 wpm per part. asr.yml diff: no dropped lines; one TTS change ("alone and save
  himself" for "alone. He could save himself") -> words.json caption patched to "And save himself." Files:
  build/three/lf01/voice.wav + words.json (1562 words), 169 shots. Next: full render 24 fps, music -26 LUFS, QA, send owner.
- 19 Dec 03:55 UTC lf01 FULL RENDER started (owner: "yes start the long form render"): pipeline/three/render_lf01.sh,
  24 fps, 652.6 s = 15,662 frames, 14 segments of 50 s, 3 workers, ~2.4 s/frame each -> ~3.5 h (done ~07:30 UTC).
  Each segment is encoded (crf 12) and its frames deleted: disk had 3.7 GB free. Freed ~12 GB first by deleting the
  frame folders ep20x..ep31x (their videos are already in build/share/luck-20..31-*-ink.mp4).
  Output build/three/lf01/full/video.mp4 (no audio). Next: voice + music -26 LUFS mix, QA, send to owner.
- 19 Dec 06:02 UTC: the lf01 render had died at ~04:06 (container restarted while the session was idle; ~750 frames
  done). render_lf01.sh now resumes each segment after its last whole frame; restarted as a harness-tracked background
  task (2 h limit, restart when it ends). ~14,900 frames left, ETA ~09:20 UTC.
- 19 Dec 07:40 UTC: lf01 render check: seg00-03 encoded, seg04-05 encoding, seg06 started (~2.4 s/frame, 3 workers). ETA all 14 segments ~10:10 UTC. The 2 h tracked task ends ~08:02; re-run render_lf01.sh then (it resumes).
- 19 Dec 08:15 UTC: Day 4 v3 voice made (run 58, 212/212 words, 94.9 s, longest pause 0.70 s). Warp map 258 anchors -> 95.64 s, committed. Test frames at 9 times: captions in sync, fishing face visible; the red thing by the lake is the canoe from sets_ep4 (fine). Full render (build/three/ep4r2/render.sh) waits for the lf01 render to finish (~10:10).
- 19 Dec 10:02 UTC: lf01 render 13 of 14 segments encoded, seg12 at 805/1200 frames.
- 19 Dec 10:50 UTC lf01 DONE: render finished 10:20 (15,662 frames, 652.58 s, 1080p 24 fps). Music pipeline/three/music_lf01.py
  (9 CC0 pieces by chapter: thriller/wide/tension/spirit -> uplift at "After", swell 560-567 s; -25.6 LUFS, min short-term
  -41 for 1 s at 398 s) + wind bed -30; voice -15, mix -14.1. Final build/share/lf01-joe-simpson.mp4 (545 MB, crf 19);
  preview lf01-joe-simpson-preview720.mp4 (72 MB) sent to the owner. QA: captions widest 1474 of 1920 px (check_text_fit's
  1000 px limit is for 9:16); check_motion 11 of ~169 shots < 3.0, looked at: empty landscapes + the timed hang (intended);
  crevasse climb does move (Joe small in a dark frame). Sheet every 20 s looked at, no problems. NOT uploaded: waits for OK.
- 19 Dec 15:20 UTC Day 4 (Anna) restarted on owner request with the Qwen voice. qwen_voice.yml (GitHub CPU runner, free,
  Qwen3-TTS 1.7B CustomVoice, speaker Ryan, 9 emotion beats): take 1 run 2 = 794 s compute, 123.6 s after pause cap 0.7
  (too slow, align step failed: av); take 2 run 3 brisk style + gap 0.25 + cap 0.42 + av fix. Picture: the stopped builder's
  ep4a.js reused (47 shots), voice time-map (make_voice_map.py) + geo_check fixes. Sound: sfx_real_ep4a.py (70 cues,
  music thriller -> uplift at the heartbeat, swell +5, -26 LUFS target).
- 19 Dec 16:05 UTC Day 4 Qwen take 2 OK: 100.4 s, 233/233 words heard (match 1.000), longest pause 0.45 s, 139 wpm.
  Word-timing step failed twice in CI: faster-whisper 1.2.1 passes av.open(metadata_errors=...), which new PyAV removed
  (upgrading av does NOT help). Fix: align.py decodes the wav itself (soundfile + scipy resample) and hands whisper an array.
  qwen_voice.yml got a voice_from input (reuse a release voice, timings + QA only, ~3 min). Watch out: the releases list is
  not sorted by date - pick the release by name. Hook shot redone (top-down on the face, flat mouth while unconscious; the
  old angle looked up her nose with a doctor's arm filling the lens and she was smiling). Warp 97.1 -> 100.84 s, match 1.0.
  Full render started (3 parts). Sound: 70 cues, music -25.1 LUFS.
- 19 Dec 16:50 UTC Day 4 (Anna) Qwen version DONE and sent to the owner for a verdict (NOT queued):
  build/share/luck-04-day4-anna-qwen.mp4 (101.0 s, -14.1 LUFS, music -25.1, fx -26.0), send copy -send.mp4 (67 MB, crf 23).
  Render 3 parts x ~3 s/frame = 53 min for 3043 frames. QA: geo_check clean except intended (feet in the water) and 2
  few-cm overlaps; check_motion 1 still shot (41.9-45.7 "she goes still", intended); check_text_fit flags 7 captions
  but that is a false alarm for luck_base scenes (it only looks for the fit in the scene file; luck_base drawText has the
  980 px fit) - todo: teach check_text_fit to read luck_base.js when the scene imports it.
  Owner said: if this style is not good, a new style for all videos from Day 4 on. Waiting for the verdict.

## 19 Dec 23:55 UTC: Day 5 (Harrison Okene) in the animation-engine look, full build
- 41 shots rendered one by one (render_shots.sh, two background halves, ~2.8 h of CPU), joined with -c copy: 3027 frames = 100.9 s, same length as the Qwen voice.
- Sound: sfx_real_ep5ae.py (158 cues) + tension/piano music; mix_real.py: voice -15, fx -26, music -25.9, final -14.0 LUFS.
- Posting copy: build/share/luck-05-okene-ae.mp4, 48.5 MB (crf 18, maxrate 7M). Sent to owner 23:55 UTC for OK. NOT queued.
- Contact sheets of both halves checked: faces to camera, subjects in frame, no grey/empty frames.

## 20 Dec: Day 5 v2 (Okene), emotional voice + Zelva v3 camera
- Voice: Qwen3-TTS CustomVoice Aiden, 23 per-line emotion beats, line 20 retaken + spliced; CI QA 231/232 words (last whispered "of..." soft), 94.28 s.
- Picture: animation-engine, 41 shots, per-shot time warp to the new voice (speed 0.58-1.27), v3 camera moves (S-curve/snap pushes, holds, 2 ECU bridges, whips, small rolls). 2832 frames = 94.4 s, about 2.9 h render on llvmpipe in two halves.
- Sound: sfx_real_ep5ae.py --warp, fx -26.0, music -25.8, mix -14.1 LUFS.
- Posting copy build/share/luck-05-okene-emo.mp4, 48 MB, crf 18 maxrate 7M. Contact sheets checked: captions match the new voice, no clipped frames.
- Sent to the owner for OK; not queued.

## 20 Dec ~09:30 UTC: Day 5 remake in the Ricks Clips / Bruce stick-style kit
- Owner: "Can you remake day 5 with this kit" / "Make also day 5 using this kit" (kit from https://bruce-stickstyle.pages.dev/, MIT).
- New cast (okene_cast.js: drysuit, round-window dive helmet, crew), new three.js world (tug, coast, seabed, ship deck with chamber, galley, bathroom, flooded upside-down cabin), 39 shots in story.js.
- Audio reused from the emotional Day 5 (Aiden, 94.4 s). Captions: kit captions.py (Lilita One, word by word).
- Code: LittleEpicShorts pipeline/kit/okene. Full render 2832 frames running (kit_render.sh) -> build/share/luck-05-okene-kit.mp4.
- Cast sheet + 22 stills sent to the owner. Not queued.
- 10:41 UTC: kit render done, 2832 frames at 1.51 s/frame. build/share/luck-05-okene-kit.mp4: 94.4 s, 1080x1920, 39 MB, -14.3 LUFS, -1.3 dBTP.
  Contact sheet checked: captions in frame, all sets read. Two cabin frames show Harrison's head low/half under the water line (accepted). Sent to the owner; NOT queued.

## 20 Dec ~11:30 UTC: Day 5 in the Zelva kit look (owner: "make one with this kit day5", zelva-kit.pages.dev)
- Kit needs paid Higgsfield + ElevenLabs -> used its look rules and captions with our free renderer instead.
- Same world/shots/voice as the kit version; new caricature characters (zel.js), cobalt/peach grade, grain, yellow captions.
- Code: LittleEpicShorts pipeline/kit/okene_zelva. Render task zelva_render.sh -> build/share/luck-05-okene-zelva.mp4.
