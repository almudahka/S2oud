const fs = require('fs');
const path = require('path');

const root = __dirname;
const imagesDir = path.join(root, 'images');
const framesPath = path.join(root, 'frames.json');
const metaFramesPath = path.join(root, 'metadata', 'frames.json');
const projectPath = path.join(root, 'metadata', 'project.json');
const imagePlanPath = path.join(root, 'image_plan.csv');
const timelineFullPath = path.join(root, 'timeline_full.csv');
const missingPath = path.join(root, 'missing_images.txt');

const frames = JSON.parse(fs.readFileSync(framesPath, 'utf8'));
const existing = new Set(
  fs.readdirSync(imagesDir).filter((f) => f.endsWith('.webp'))
);

let ready = 0;
for (const f of frames) {
  if (existing.has(f.filename)) {
    f.status = 'ready';
    ready++;
  } else {
    f.status = 'pending_generation';
  }
}

fs.writeFileSync(framesPath, JSON.stringify(frames, null, 2) + '\n');
fs.writeFileSync(metaFramesPath, JSON.stringify(frames, null, 2) + '\n');

const project = JSON.parse(fs.readFileSync(projectPath, 'utf8'));
project.status = ready === frames.length ? 'resized-1920x1080' : 'partial';
project.frames = frames.length;
project.ready = ready;
fs.writeFileSync(projectPath, JSON.stringify(project, null, 2) + '\n');

function updateCsvStatus(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').trim().split(/\r?\n/);
  const header = lines[0];
  const out = [header];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',');
    // naive: status is last quoted field
    out.push(lines[i].replace(/,"(?:ready|pending_generation|generated)"\s*$/, ',"ready"'));
  }
  fs.writeFileSync(filePath, out.join('\n') + '\n');
}

updateCsvStatus(imagePlanPath);
updateCsvStatus(timelineFullPath);

const missing = frames.filter((f) => f.status !== 'ready').map((f) => f.filename);
fs.writeFileSync(missingPath, missing.join('\n') + (missing.length ? '\n' : ''));

console.log(`Updated status: ${ready}/${frames.length} ready`);
