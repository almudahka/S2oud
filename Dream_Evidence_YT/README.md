# Dream Evidence YT — Dreams as Evidence

Arabic YouTube long-form. Purple stick-figure documentary doodle. Uses locked main prompt.

**Title:** ماذا لو أصبحت أحلامك دليلا ضدك؟

## Story
Dystopia where devices record dreams. The hero is investigated after a violent dream about an old coworker, loses work and trust at home, watches society normalize dream surveillance — then a real murder matches his leaked dream. Ending: consent to open every past dream, or refuse and leave a killer free.

## Specs
- 94 frames @ 1920×1080 (v7 merged, 2–6s rhythm) — **images ready**
- Unique prefix `drm-*.webp` / filenames `0-00.webp` …
- Purple hero only; agents, partner, coworkers, crowd = normal non-purple
- Sensitive beats symbolic (no gore): push/building, fire, murder match
- ABC thumbs: Cave «من الأقوى؟» bubbly white + thick black outline

## Files
- `script/original-script.txt` — narration with timestamps
- `timeline.csv` — timestamp → filename → scene
- `image_plan.csv` / `prompts.md` / `frames.json` — generation plan
- `build_project.js` — regenerates plan files
- `thumbnails_ABC/` — A/B/C clickbait options
- `metadata/MAIN_PROMPT_USED.md` — locked prompt copy

## Main prompt
`../_prompts/YT_LONGFORM_MAIN_PROMPT.md`

```bash
node build_project.js
```
