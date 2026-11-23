async function testPageOg() {
  const url = 'https://unsplash.com/photos/black-studio-headphones-on-a-white-background-dBG8LJGXnJM';
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'
    }
  });
  console.log('Status:', res.status);
  const text = await res.text();
  const og = text.match(/<meta property="og:image" content="([^"]+)"/);
  console.log('OG Image:', og ? og[1] : 'not found');
}

testPageOg();
