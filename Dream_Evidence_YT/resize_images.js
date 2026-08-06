const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const imgDir = path.join(__dirname, 'images');
const W = 1920;
const H = 1080;
const files = fs.readdirSync(imgDir).filter((f) => /^\d+-\d+\.webp$/i.test(f));

(async () => {
  let ok = 0;
  let fail = 0;
  for (const f of files) {
    const input = path.join(imgDir, f);
    const tmp = path.join(imgDir, f.replace(/\.webp$/i, '_tmp1920.webp'));
    try {
      await sharp(input)
        .resize(W, H, { fit: 'cover', position: 'centre' })
        .webp({ quality: 90 })
        .toFile(tmp);
      fs.renameSync(tmp, input);
      ok++;
      if (ok % 10 === 0) console.log('OK', ok, f);
    } catch (e) {
      fail++;
      console.error('FAIL', f, e.message);
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
    }
  }
  console.log(`DONE resized ${ok}/${files.length} fail=${fail} to ${W}x${H}`);
})();
