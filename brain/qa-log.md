# QA log - finished ink videos (owner 2026-12-15: "check the errors or fauls per video when it's rendered")
Tools: pipeline/three/qa_day.py N (format, LUFS/true peak, black/frozen runs, flicker, voice gaps, voice-vs-fx/music at
5 points, end cut, music swell, contact sheets of every shot's start/mid/end + every 1.5 s in build/three/epNqa/) and
pipeline/three/qa_reach.sh N (renders start/mid/end stills, lists hand-object gaps > 2 cm from person.reach).
Severity: MUST = fix before showing the owner; minor = logged, fix if cheap. Times = video time (s).
Fixes on days whose frames are deleted: re-render the affected seconds into a scratch folder, splice at exact frame
boundaries with ffmpeg, remix the audio.
Title cards that repeat the caption are the Zelva style for this series (feedback.md 61), not counted as faults.

