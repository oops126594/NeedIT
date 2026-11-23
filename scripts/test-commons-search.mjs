async function searchCommons(query) {
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query + ' filetype:bitmap')}&gsrlimit=5&prop=imageinfo&iiprop=url|size|mime`;
    const res = await fetch(url, { headers: { 'User-Agent': 'NeedIT-App/2.0 (contact@needit.sa)' } });
    if (!res.ok) return [];
    const data = await res.json();
    if (!data.query || !data.query.pages) return [];
    return Object.values(data.query.pages).map(p => {
      const info = p.imageinfo && p.imageinfo[0];
      return {
        title: p.title,
        url: info ? info.url : null,
        mime: info ? info.mime : null,
        width: info ? info.width : 0,
        height: info ? info.height : 0
      };
    }).filter(p => p.url && (p.mime === 'image/jpeg' || p.mime === 'image/png'));
  } catch (err) {
    console.error(err);
    return [];
  }
}

async function run() {
  const items = [
    'deodorant spray product',
    'smart home door sensor',
    'coffee filter paper cone',
    'pruning shears bypass',
    'webcam usb'
  ];
  for (const item of items) {
    const results = await searchCommons(item);
    console.log('Query:', item, 'Found:', results.length);
    if (results[0]) {
      console.log('  Top:', results[0].title, results[0].url);
    }
  }
}

run();
