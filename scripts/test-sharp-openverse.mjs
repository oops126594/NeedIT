import sharp from 'sharp';

async function testDownload() {
  const url = 'https://upload.wikimedia.org/wikipedia/commons/a/a4/1960s_Lufkin_W_926_ME_2_m_6_ft_retractable_tape_measure.jpg';
  const res = await fetch(url, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
  const buf = Buffer.from(await res.arrayBuffer());
  const processed = await sharp(buf)
    .resize(600, 600, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  console.log('Processed byte length:', processed.length);
}

testDownload();
