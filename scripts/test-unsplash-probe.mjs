import https from 'node:https';

function checkUnsplashId(photoId) {
  return new Promise((resolve) => {
    const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=82`;
    https.get(url, (res) => {
      resolve({ photoId, status: res.statusCode, contentType: res.headers['content-type'] });
    }).on('error', (err) => {
      resolve({ photoId, error: err.message });
    });
  });
}

async function test() {
  const ids = [
    'photo-1587145820266-a5951ee6f620',
    'photo-1594980596870-8aa52a78d8cd',
    'photo-1541781774459-bb2af2f05b55',
    'photo-1588508065123-287b28e013da',
    'photo-1546435770-a3e426bf472b'
  ];
  for (const id of ids) {
    const res = await checkUnsplashId(id);
    console.log(res);
  }
}

test();
