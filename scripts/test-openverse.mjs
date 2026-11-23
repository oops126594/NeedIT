async function searchOpenverse(query) {
  try {
    const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=5&license=cc0,pdm,by`;
    const res = await fetch(url, { headers: { 'User-Agent': 'NeedIT-Marketplace/1.0' } });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).map(r => ({
      title: r.title,
      url: r.url,
      provider: r.provider
    }));
  } catch (err) {
    return [];
  }
}

async function run() {
  const items = [
    'smart home door sensor',
    'tent stakes',
    'pruning shears',
    'retractable tape measure',
    'mixing bowl stainless'
  ];
  for (const item of items) {
    const res = await searchOpenverse(item);
    console.log(item, res.length);
    if (res[0]) console.log(' ->', res[0].provider, res[0].url);
  }
}

run();
