(() => {
  const params = new URLSearchParams(location.search);
  const override = params.get('palette');
  const palette = override || 'mineral';
  const defaultSheet = document.querySelector('[data-default-palette]');
  if (params.has('theme') && params.get('theme') !== 'oxide-monograph') {
    if (defaultSheet) defaultSheet.disabled = true;
    return;
  }
  if (override === 'oxide') {
    if (defaultSheet) defaultSheet.disabled = true;
    return;
  }
  const allowed = ['mineral', 'atlantic', 'wine', 'graphite', 'night'];
  if (!allowed.includes(palette)) return;
  // Loaded after normal styles; only colors differ in the generated stylesheet.
  if (palette !== 'mineral' || !defaultSheet) {
    if (defaultSheet) defaultSheet.disabled = true;
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = `/pagina-pessoal-site/assets/palette-${palette}.css?v=20261124.070`;
    document.head.append(sheet);
  }
  document.documentElement.dataset.palette = palette;
  if (!override) return;
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href]').forEach(link => {
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || !url.pathname.endsWith('/pagina-pessoal-site/')) return;
      if (['/pagina-pessoal-site/paletas/', '/pagina-pessoal-site/menus/', '/pagina-pessoal-site/templates/'].includes(url.pathname)) return;
      url.searchParams.set('palette', palette);
      link.href = url.pathname + url.search + url.hash;
    });
  });
})();
