const fs = require('fs');
const path = require('path');
const frames = require('./frames.json');

const PREFIX =
  'Wide horizontal 16:9 landscape YouTube doodle explainer frame. Minimal 2D stick figure ONLY, thick black wobbly outlines, main character large white circular head black dot eyes simple mouth one black hair curl purple shirt thin stick limbs. Only main character has purple shirt and hair curl; others plain stick no shirt no curl. Flat solid colors soft accents, no shading no 3D no realism no English text. Soft paper documentary doodle style. Scene: ';

const start = Number(process.argv[2] || 0);
const count = Number(process.argv[3] || 8);
const slice = frames.slice(start, start + count);

for (const x of slice) {
  let scene = x.visual_idea;
  const m = scene.match(/\[AR:([^\]]+)\]/);
  if (m) {
    scene = scene.replace(/\s*\[AR:[^\]]+\]/, '') + `. Bold hand-drawn Arabic only: ${m[1]}`;
  } else {
    scene += '. Absolutely no text in image.';
  }
  console.log(`FILE:${x.filename}`);
  console.log(`PROMPT:${PREFIX}${scene}`);
  console.log('---');
}
