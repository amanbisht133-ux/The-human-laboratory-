// Lighter phone copies of the heaviest photos. Run after adding or replacing one:
//   node scripts/phone-photos.mjs
// - home hero slides: public/images/hero/phone/<name>.webp, centre-cropped to the part a phone shows
// - Goa retreat photos: <name>-800.webp next to the original
import sharp from 'sharp';
import { mkdirSync, readdirSync } from 'fs';

const HERO = 'public/images/hero';
const RETREAT = 'public/images/goa/retreat-2026';

mkdirSync(`${HERO}/phone`, { recursive: true });
for (const name of readdirSync(HERO).filter(f => f.endsWith('.webp'))) {
    const { width, height } = await sharp(`${HERO}/${name}`).metadata();
    const crop = Math.min(width, Math.round(height * 0.66));
    await sharp(`${HERO}/${name}`)
        .extract({ left: Math.round((width - crop) / 2), top: 0, width: crop, height })
        .resize({ height: 1280, withoutEnlargement: true })
        .webp({ quality: 74, effort: 6 })
        .toFile(`${HERO}/phone/${name}`);
}

for (const name of readdirSync(RETREAT).filter(f => f.endsWith('.webp') && !f.endsWith('-800.webp'))) {
    await sharp(`${RETREAT}/${name}`)
        .resize({ width: 800 })
        .webp({ quality: 78, effort: 6 })
        .toFile(`${RETREAT}/${name.replace('.webp', '-800.webp')}`);
}
