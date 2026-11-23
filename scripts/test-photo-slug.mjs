async function testDownload() {
  const urls = [
    'https://unsplash.com/photos/dBG8LJGXnJM/download?force=true&w=800',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=82'
  ];
  for (const u of urls) {
    try {
      const res = await fetch(u, { headers: { 'User-Agent': 'NeedIT-App/2.0' } });
      console.log(u, res.status, res.headers.get('content-type'));
    } catch (e) {
      console.error(u, e.message);
    }
  }
}

testDownload();
