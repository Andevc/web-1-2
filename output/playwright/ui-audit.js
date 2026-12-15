async (page) => {
  const routes = ['index.html', 'repaso-sliders.html', 'repaso-validaciones.html',
    'dom/repaso-dom.html', '03_Practica-JS/index.html', 'validaciones.html',
    'formulario-basico.html', 'pruebas.html', 'pruebas-slide.html', 'slide-css.html',
    'sliders/slider.html', 'sliders/slider_auto.html', 'sliders/slider-auto-stop.html',
    'sliders/slider-inf.html', 'sliders/slider_css.html'];
  const results = [];
  const errors = [];
  const badResponses = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) badResponses.push(response.url()); });
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      await page.goto('http://127.0.0.1:4173/' + route);
      await page.evaluate(() => document.fonts.ready);
      const result = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        background: getComputedStyle(document.body).backgroundColor,
        headings: document.querySelectorAll('h1').length,
        fontLoaded: document.fonts.check('16px Anton'),
        navigation: document.querySelectorAll('.site-header .site-nav a').length,
        brokenImages: [...document.images].filter(image => image.hasAttribute('src') && (!image.complete || !image.naturalWidth)).length,
        overflowElements: [...document.querySelectorAll('body *')].filter(element => {
          const rect = element.getBoundingClientRect();
          return rect.width > innerWidth && getComputedStyle(element).position !== 'absolute';
        }).map(element => element.tagName + '.' + element.className).slice(0, 5)
      }));
      results.push({ route, width, ...result });
      if (['index.html', '03_Practica-JS/index.html', 'repaso-validaciones.html', 'dom/repaso-dom.html'].includes(route)) {
        const name = route === 'index.html' ? 'home' : route.split('/').pop().replace('.html', '').replace('index', 'practice');
        await page.screenshot({ path: 'output/playwright/' + name + '-' + width + '.png', fullPage: false });
      }
    }
  }
  return {
    checked: results.length,
    failures: results.filter(result => result.overflow || result.headings !== 1 || !result.fontLoaded || result.navigation !== 5 || result.brokenImages || result.background !== 'rgb(248, 240, 223)'),
    errors,
    badResponses
  };
}
