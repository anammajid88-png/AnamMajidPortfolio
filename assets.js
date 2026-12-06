// Auto-discovers project screenshots placed next to index.html, named:
//   <slug>-showcase.webp (one image showing laptop + phone)  OR  <slug>-desktop.webp   <slug>-mobile.webp   <slug>-thumbnail.webp   <slug>-gallery-1.webp, <slug>-gallery-2.webp ...
// (png / jpg also work). Example: resqai-pakistan-desktop.webp
const files = import.meta.glob('./*.{webp,png,jpg,jpeg}', { eager: true, query: '?url', import: 'default' });

const cache = {};
export function projectAssets(slug) {
  if (cache[slug]) return cache[slug];
  const out = { gallery: [] };
  for (const [path, url] of Object.entries(files)) {
    const m = path.match(/^\.\/(.+)-(showcase|desktop|mobile|thumbnail|gallery-(\d+))\.[a-z]+$/i);
    if (!m || m[1] !== slug) continue;
    if (m[2] === 'showcase') out.showcase = url;
    else if (m[2] === 'desktop') out.desktop = url;
    else if (m[2] === 'mobile') out.mobile = url;
    else if (m[2] === 'thumbnail') out.thumbnail = url;
    else out.gallery[Number(m[3]) - 1] = url;
  }
  out.gallery = out.gallery.filter(Boolean);
  return (cache[slug] = out);
}
