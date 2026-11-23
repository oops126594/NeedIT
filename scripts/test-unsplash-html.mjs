async function searchHtml(query) {
  try {
    const url = `https://unsplash.com/s/photos/${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    if (!res.ok) {
      console.log('HTML fetch failed:', res.status);
      return [];
    }
    const html = await res.text();
    // Look for photo IDs: photo-15... or href="/photos/..."
    const matches = [...html.matchAll(/href="\/photos\/([a-zA-Z0-9_-]+)"/g)].map(m => m[1]);
    const unique = [...new Set(matches)].filter(id => id.length > 5 && !id.includes('login') && !id.includes('join'));
    return unique.slice(0, 10);
  } catch (err) {
    console.error('Error:', err.message);
    return [];
  }
}

async function run() {
  const res = await searchHtml('deodorant product');
  console.log('Results from HTML:');
  console.log(res);
}

run();
