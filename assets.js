// Auto-discovers project screenshots. Drop files into
//   src/assets/projects/<slug>/desktop.webp   (or .png/.jpg)
//   src/assets/projects/<slug>/mobile.webp
//   src/assets/projects/<slug>/thumbnail.webp (optional)
//   src/assets/projects/<slug>/gallery-1.webp, gallery-2.webp ...
// and they appear automatically. No code changes needed.
const files = import.meta.glob('../assets/projects/*/*.{webp,png,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default'
});

const cache = {};
export function projectAssets(slug) {
  if (cache[slug]) return cache[slug];
  const out = { gallery: [] };
  for (const [path, url] of Object.entries(files)) {
    const m = path.match(/projects\/([^/]+)\/([^/.]+)\./);
    if (!m || m[1] !== slug) continue;
    const n = m[2];
    if (n === 'desktop') out.desktop = url;
    else if (n === 'mobile') out.mobile = url;
    else if (n === 'thumbnail') out.thumbnail = url;
    else {
      const g = n.match(/^gallery-(\d+)$/);
      if (g) out.gallery[Number(g[1]) - 1] = url;
    }
  }
  out.gallery = out.gallery.filter(Boolean);
  return (cache[slug] = out);
}
