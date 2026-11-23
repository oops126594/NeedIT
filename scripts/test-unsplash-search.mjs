async function searchUnsplash(query) {
  try {
    const url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=5`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    if (!res.ok) {
      console.log('Search failed:', res.status);
      return [];
    }
    const data = await res.json();
    return (data.results || []).map(r => ({
      id: r.id,
      description: r.description || r.alt_description,
      urls: r.urls.small
    }));
  } catch (err) {
    console.error('Error:', err.message);
    return [];
  }
}

async function run() {
  const res = await searchUnsplash('deodorant roll on product');
  console.log('Results for deodorant:');
  console.log(res);
}

run();
