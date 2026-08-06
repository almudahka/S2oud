# YouTube Doodle — Approved Prompt Template (v7)

**Status:** Locked for Episode 5 and all future scripts.  
**Replaces:** v6  
**Video frames:** 1920×1080 (16:9 landscape)  
**Thumbnail:** 1280×720 (16:9 landscape)  
**Output format:** `.webp`

---

## What changed in v7

| Change | Rule |
|--------|------|
| **Fixed character** | Main character **always** purple shirt + hair curl; **everyone else never** |
| **Fewer frames** | **20–25% fewer** images than one-frame-per-line (Episode 4 had 169 → target **100–120** for ~7 min) |
| **Faster rhythm** | Each frame stays longer on screen but **explains more** — richer, multi-beat visuals |

v6 style rules (16:9, stick figure only, no text) stay unchanged.

---

## Fixed character (mandatory — never drift)

**Main character only — every frame, every age:**

```
stick figure with large perfectly white circular head, two small black dot eyes, one simple line mouth, one small wobbly black hair curl on top of head, simple flat soft purple shirt shape on torso, thin black stick arms and thin black stick legs
```

| Who | Purple shirt | Hair curl |
|-----|--------------|-----------|
| **Main character** | Always | Always |
| **Child main character** | Always (smaller body) | Always |
| **All other figures** | **Never** | **Never** |

**Child scenes:** smaller version of the **same** main character — NOT a human child, NOT brown hair, NOT skin tone.

**Prompt lock sentence (add to every frame):**

> Only the main character has the purple shirt and hair curl; every other person in the scene is a plain stick figure with no shirt and no curl.

---

## Frame density & rhythm (v7)

### Workflow — you vs me

| Who | What |
|-----|------|
| **You** | Send the **full script with every timestamp** — do **not** merge or edit the timeline |
| **Me** | Merge multiple timestamp lines into **one image** when building the project |

Your narration timeline stays intact. I decide which lines share one frame.

### On-screen duration (each image)

| Rule | Value |
|------|--------|
| **Minimum** | **2 seconds** — never flash faster than this |
| **Maximum** | **6 seconds** — never hold one image longer than this |
| **Sweet spot** | **2–6 seconds** — anything in between is fine |
| **Sensitive / key beat** | Give it **its own frame** (~2–3 sec) even if the line is short — hook, twist, emotional punch, big question |

When merging, the frame’s **start time** = first merged timestamp; **end time** = next frame’s start (must stay within 2–6 sec).

### Target count

| Video length | Raw script lines | Target images (v7) |
|--------------|------------------|---------------------|
| ~7 minutes | ~165–175 | **100–120** |
| ~5 minutes | ~115–125 | **85–95** |
| ~10 minutes | ~230–250 | **175–190** |

Roughly **20–25% fewer images** than one image per timestamp line.

### When to merge (one image, multiple timestamps)

- List items in a row (3+ short lines → one composite visual)
- Connector lines: *ولذلك، أما، بل، لكن، والآن*
- Repeated same idea: *الطريق نفسه / المقهى نفسه / العمل نفسه*
- Lines that share **one visual metaphor**
- **Only if** merged block stays **≤ 6 seconds** on screen

### When to keep a separate frame (even if the line is short)

- Hook / opening question
- Plot twist or “wait, what?” moment
- Emotional or **sensitive** beat — **own frame, ~2–3 sec**
- Before/after contrast
- Key scientific metaphor
- Punchline

### Rhythm rule

- Normal beats: merge → **3–5 sec** per image, richer visual
- Important/sensitive beats: **solo frame, 2–3 sec** — don’t merge away the impact
- Never exceed **6 sec** on one image — split and use a second frame if needed

**Planning sentence:**

> Keep the user’s full timestamp script unchanged; merge adjacent lines into one image when they share one visual idea, each image on screen for 2–6 seconds (never under 2, never over 6), give sensitive or key beats their own short frame, target 100–120 images for a ~7-minute video.

**Visual prompt sentence (merged frames):**

> This single frame visually summarizes multiple narration beats at once using grouped icons and one clear metaphor, not one tiny detail only.

---

## Master prompt formula (video frames)

```
Wide horizontal 16:9 landscape YouTube video frame, mandatory exact widescreen format 1920 pixels wide by 1080 pixels tall, image must be much wider than tall, never portrait never square never vertical never 1:1 never 9:16 never tall image. Minimal 2D YouTube doodle explainer stick figure ONLY, thick black wobbly hand-drawn outlines, main character is a stick figure with large perfectly white circular head, two small black dot eyes, one simple line mouth, one small wobbly black hair curl on top of head, simple flat soft purple shirt shape on torso, thin black stick arms and thin black stick legs, never a realistic human never a cartoon human never brown hair never skin tone never human child illustration, only the main character has the purple shirt and hair curl every other person is a plain stick figure with no shirt and no curl, flat solid colors with soft color accents, medium-wide doodle composition centered, 8-10% safe margin all edges, no text no words no letters no numbers no labels no captions, no shading no 3D no gradients no realism no ground shadow, extremely uncluttered, one simple visual metaphor only. Scene: [single scene — may summarize multiple narration beats with grouped icons]. When the scene covers merged narration, this single frame visually summarizes multiple beats at once using grouped icons and one clear metaphor.
```

---

## `build_project.js` PREFIX_BASE (v7)

```javascript
const PREFIX_BASE =
  'Wide horizontal 16:9 landscape YouTube video frame, mandatory exact widescreen format 1920 pixels wide by 1080 pixels tall, image must be much wider than tall, never portrait never square never vertical never 1:1 never 9:16 never tall image. Minimal 2D YouTube doodle explainer stick figure ONLY, thick black wobbly hand-drawn outlines, main character is a stick figure with large perfectly white circular head, two small black dot eyes, one simple line mouth, one small wobbly black hair curl on top of head, simple flat soft purple shirt shape on torso, thin black stick arms and thin black stick legs, never a realistic human never a cartoon human never brown hair never skin tone never human child illustration, only the main character has the purple shirt and hair curl every other person is a plain stick figure with no shirt and no curl, flat solid colors with soft color accents, medium-wide doodle composition centered, 8-10% safe margin all edges, no text no words no letters no numbers no labels no captions, no shading no 3D no gradients no realism no ground shadow, extremely uncluttered, one simple visual metaphor only';

// Frame planning (v7): user keeps full script; agent merges lines → 2–6 sec per image
const FRAME_DENSITY_RULE =
  'Merge shared visual ideas into one frame; each image on screen 2–6 seconds; sensitive beats get solo frames; target ~100–120 for ~7 min';
```

---

## Sample — same script, old vs new rhythm

**Script excerpt (Why Time Flies):**

```
(1:54) الطرق.
(1:55) الأصوات.
(1:56) الوجوه.
(1:57) الروائح.
(1:58) المواقف الصغيرة.
(2:00) كل شيء تقريباً بدى مختلفاً.
(2:03) والآن فكر في الأسبوع الماضي.
(2:06) هل تتذكر تفاصيل يوم الثلاثاء مثلاً؟
(2:09) أو ماذا فعلت بالضبط قبل أسبوعين؟
(2:13) غالباً لا.
```

### Old (v6) — 9 frames

| Timestamp | Narration | Visual |
|-----------|-----------|--------|
| 1:54 | الطرق. | roads only |
| 1:55 | الأصوات. | sounds only |
| 1:56 | الوجوه. | faces only |
| 1:57 | الروائح. | smells only |
| 1:58 | المواقف الصغيرة. | small moments only |
| 2:00 | كل شيء… مختلفاً. | everything different |
| 2:03 | فكر في الأسبوع الماضي. | last week |
| 2:06 | يوم الثلاثاء؟ | blank Tuesday |
| 2:13 | غالباً لا. | shrug no |

### New (v7) — 4 frames, each **2–6 sec** on screen

| Start | End | Duration | Narration merged | Visual |
|-------|-----|----------|------------------|--------|
| **1:54** | **2:00** | **6 sec** | الطرق. الأصوات. الوجوه. الروائح. المواقف الصغيرة. | Memory bubble with **all sensory icons grouped** |
| **2:00** | **2:03** | **3 sec** | كل شيء تقريباً بدى مختلفاً. | Same bubble, everything sparkling — **solo beat** |
| **2:03** | **2:09** | **6 sec** | فكر في الأسبوع الماضي… الثلاثاء… قبل أسبوعين؟ | Faded week grid + empty day + foggy gap |
| **2:09** | **2:13** | **4 sec** | غالباً لا. | Shrug — **sensitive punch, own frame (~4 sec)** |

*Note: “غالباً لا” stays separate because it’s the emotional punch — even though it’s one short line.*

**Example v7 prompt for frame `1-54.webp`:**

```
... [PREFIX_BASE] ... Scene: main character purple shirt hair curl inside large memory bubble surrounded by grouped travel memory icons together winding road path sound wave lines simple face circles scent wavy lines and small moment snapshots all in one composite metaphor summarizing many sensory memories at once, plain stick figures in background if any have no purple shirt no curl. This single frame visually summarizes multiple narration beats at once using grouped icons and one clear metaphor.
```

**Result for full ~7 min video:** ~125 frames instead of ~169 — faster rhythm, less generation time, each image carries more story.

---

## Post-generation (mandatory)

```bash
node resize_images.js    # forces 1920×1080
node update_csv_status.js
node resize_thumbnail.js # 1280×720
```
