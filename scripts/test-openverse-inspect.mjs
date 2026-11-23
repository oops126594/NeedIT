import sharp from 'sharp';

const urls = [
  { name: 'tent-stakes', url: 'https://live.staticflickr.com/38/79252285_0d0b038c9e_b.jpg' },
  { name: 'pruning-shears', url: 'https://live.staticflickr.com/3244/2681356928_02a49cdec3_b.jpg' },
  { name: 'tape-measure', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/1960s_Lufkin_W_926_ME_2_m_6_ft_retractable_tape_measure.jpg' },
  { name: 'mixing-bowl', url: 'https://live.staticflickr.com/3474/3370938011_1a5252256d_b.jpg' }
];

async function run() {
  for (const item of urls) {
    try {
      const res = await fetch(item.url, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
      const rawBuf = Buffer.from(await res.arrayBuffer());
      const metadata = await sharp(rawBuf).metadata();
      console.log(item.name, 'Dimensions:', metadata.width, 'x', metadata.height, 'Format:', metadata.format);
    } catch (e) {
      console.error(item.name, 'Error:', e.message);
    }
  }
}

run();
