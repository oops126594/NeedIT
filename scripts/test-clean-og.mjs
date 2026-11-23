import sharp from 'sharp';

async function fetchAndProcessUnsplashPage(pageUrl) {
  const res = await fetch(pageUrl, {
    headers: {
      'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'
    }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const match = html.match(/<meta property="og:image" content="([^"]+)"/);
  if (!match) throw new Error('No og:image');
  let imgUrl = match[1].replace(/&amp;/g, '&');
  
  // Clean off open graph watermark params
  const u = new URL(imgUrl);
  u.searchParams.delete('mark');
  u.searchParams.delete('mark-w');
  u.searchParams.delete('mark-align');
  u.searchParams.delete('mark-pad');
  u.searchParams.delete('blend');
  u.searchParams.delete('blend-w');
  u.searchParams.delete('blend-mode');
  u.searchParams.delete('blend-alpha');
  u.searchParams.set('w', '800');
  u.searchParams.set('q', '85');
  u.searchParams.set('auto', 'format');
  u.searchParams.set('fit', 'crop');

  console.log('Cleaned image URL:', u.toString());
  const imgRes = await fetch(u.toString(), { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
  if (!imgRes.ok) throw new Error(`Image HTTP ${imgRes.status}`);
  const rawBuf = Buffer.from(await imgRes.arrayBuffer());
  const squareBuf = await sharp(rawBuf)
    .resize(600, 600, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();

  console.log('Success! Output 600x600 size:', squareBuf.length, 'bytes');
}

fetchAndProcessUnsplashPage('https://unsplash.com/photos/black-studio-headphones-on-a-white-background-dBG8LJGXnJM');
