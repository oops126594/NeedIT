async function testSearchFb() {
  const query = 'deodorant';
  const url = `https://unsplash.com/s/photos/${query}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'
    }
  });
  console.log('Status for search:', res.status);
  const html = await res.text();
  console.log('HTML length:', html.length);
  // Match image links or photo links
  const photoUrls = [...html.matchAll(/https:\/\/(images|plus)\.unsplash\.com\/(photo|premium_photo)-[a-zA-Z0-9_-]+/g)].map(m => m[0]);
  console.log('Found photo URLs:', [...new Set(photoUrls)].slice(0, 5));
}

testSearchFb();
