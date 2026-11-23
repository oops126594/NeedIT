import fs from 'node:fs';
import path from 'node:path';

const ARTIFACT_DIR = 'C:\\Users\\Huzaifa\\.gemini\\antigravity\\brain\\2eeb94e3-1a30-4d15-ba8b-3e40ea7ec6de\\samples';
const PROD_DIR = path.join(process.cwd(), 'public', 'products');

if (!fs.existsSync(ARTIFACT_DIR)) {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
}

const SAMPLES = [
  { file: 'taib-royal-oud.jpg', label: 'Royal Agarwood Oud', category: 'Perfumes & Incense' },
  { file: 'bun-v60.jpg', label: 'Specialty V60 Ceramic Dripper', category: 'Coffee & Roasteries' },
  { file: 'forn-croissant.jpg', label: 'Fresh French Bakery Croissant', category: 'Bakery & Breakfast' },
  { file: 'miqyas-chronograph.jpg', label: 'Chronograph Sports Watch', category: 'Watches & Accessories' },
  { file: 'pixel-keyboard.jpg', label: 'Pro RGB Mechanical Keyboard', category: 'Gaming & Tech' },
  { file: 'tamr-chocolates.jpg', label: 'Artisanal Chocolate Dates', category: 'Sweets & Dates' },
  { file: 'khutwa-lotion.jpg', label: 'Gentle Baby Moisturizing Lotion', category: 'Baby Care' },
  { file: 'sawt-headphones.jpg', label: 'Hi-Fi Studio Monitor Headphones', category: 'Audio & Acoustics' },
  { file: 'beauty-conditioner.jpg', label: 'Salon Hydrating Conditioner', category: 'Beauty & Skincare' },
  { file: 'cleaning-microfiber-cloths.jpg', label: 'Microfiber Cleaning Pack', category: 'Home & Cleaning' },
  { file: 'tools-pliers.jpg', label: 'Heavy Duty Precision Pliers', category: 'Tools & Hardware' },
  { file: 'groceries-apples.jpg', label: 'Fresh Crisp Red Apples', category: 'Fresh Groceries' },
  { file: 'pharmacy-first-aid.jpg', label: 'Emergency First Aid Kit', category: 'Pharmacy & Wellness' },
  { file: 'sports-cap.jpg', label: 'Quick-Dry Athletic Runner Cap', category: 'Sports & Fitness' },
  { file: 'dar-screen-protector.jpg', label: '9H Privacy Tempered Glass 2-Pack', category: 'Mobile Accessories' },
  { file: 'diyafa-carafes-hot.jpg', label: 'Thermal Beverage Vacuum Carafe', category: 'Diyafa & Hospitality' }
];

for (const sample of SAMPLES) {
  const src = path.join(PROD_DIR, sample.file);
  const dest = path.join(ARTIFACT_DIR, sample.file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied ${sample.file} -> samples/${sample.file}`);
  } else {
    console.warn(`File missing: ${src}`);
  }
}

console.log('Staged gallery samples successfully!');
