async function testRedirect() {
  const url = "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEBxCgyEvDpkK-Ro5Yph_b-EEiAPiqPpBJIaINoGk5BZUJEPZcUJ2sTDjehTqE4P6xvlIHql-KzgQLwUeSnLHFDM5ePwPNOoUXfapjwwXxyuBgKU8RtOfjloTdH9fEnLAe3h5v5yX_p73JB2BAQaL3GD3_AoBJuZHt0LujZlyzhSx6Spk7AzGJ9fvyD";
  const res = await fetch(url, { redirect: 'manual' });
  console.log('Status:', res.status);
  console.log('Location:', res.headers.get('location'));
}

testRedirect();
