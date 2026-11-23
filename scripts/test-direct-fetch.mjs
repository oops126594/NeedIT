import sharp from 'sharp';

async function testFetch() {
  const url = 'https://images.unsplash.com/photo-1601065732186-512e2ab8f856?auto=format&fit=crop&w=800&q=82';
  const res = await fetch(url, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
  console.log('Status:', res.status, res.headers.get('content-type'));
  const buf = Buffer.from(await res.arrayBuffer());
  const sq = await sharp(buf).resize(600, 600, { fit: 'cover', position: 'center' }).jpeg({ quality: 86 }).toBuffer();
  console.log('Square size:', sq.length);
}

testFetch();
