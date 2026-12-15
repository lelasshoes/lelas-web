/* Ficha Ceci y Birken Meli: galería de fotos estilo Smud (vista previa 15/12, sin publicar).
   - Celular: foto de borde a borde (sin márgenes ni esquinas).
   - Miniaturas cuadradas con esquinas redondeadas, juntas, rayita oscura abajo en la que estás; play blanco en los videos.
   - Al tocar una miniatura la foto se desliza suave.
   - Sin sticker ni lupa; etiquetas en la foto pero chicas; «+100.000 vendidas» fuera (ya está bajo el título).
   - Videos del mismo alto que las fotos (sin hueco) y deslizar suave con dedo o mouse (15/12).
   - Se saca el contador «1 / 10».
   No toca fotos ni productos de Tiendanube: solo cómo se ven. */
(function () {
  if (!/\/productos\/(ceci|birken-meli)\//.test(location.pathname)) return;
  if (window.__lxGaleria) return; window.__lxGaleria = true;

  var B = 'body.lx-gal ';
  var css = ''
    /* etiquetas en la foto pero chicas; «+100.000 vendidas» fuera (ya está bajo el título) */
    + B + '.js-product-slider .p-hero-best{display:none!important}'
    + B + '.js-product-slider .p-hero-tags{left:10px!important;right:auto!important;bottom:10px!important;gap:4px!important}'
    + B + '.js-product-slider .p-hero-tags > *{font-size:10.5px!important;line-height:1!important;padding:5px 8px!important;background:rgba(255,255,255,.88)!important;box-shadow:none!important;font-weight:600!important}'
    /* todas las fotos y videos del mismo alto: sin hueco blanco abajo */
    + B + '.js-product-slider .swiper-wrapper{height:auto!important;align-items:flex-start}'
    + B + '.js-product-slider .swiper-slide{height:auto!important}'
    + B + '.js-product-slider .js-product-slide-link{padding-bottom:125%!important}'
    + B + '.js-product-slider .js-product-slide-link img{left:0!important;top:0!important;width:100%!important;height:100%!important;transform:none!important;object-fit:cover!important;max-width:none!important}'
    /* deslizar: la foto no se arrastra como imagen, movimiento suave */
    + B + '.js-product-slider img{-webkit-user-drag:none;user-select:none;pointer-events:none}'
    + B + '.js-product-slider{touch-action:pan-y;cursor:grab}'
    + B + '.js-product-slider .swiper-wrapper{transition-timing-function:cubic-bezier(.22,.8,.3,1)!important}'
    + B + '.js-product-images-thumbs{margin-top:8px!important}'
    + B + '.js-product-slider-pagination{display:none!important}'
    + B + '.product-images-slider{position:relative}'
    /* miniaturas */
    + B + '.js-product-slider-thumbs .js-product-thumb{padding-bottom:100%!important;border-radius:8px!important;overflow:hidden;border:0!important;box-shadow:none!important;opacity:1!important;background:#F5F2EE}'
    + B + '.js-product-slider-thumbs .js-product-thumb img{object-fit:cover!important;border-radius:8px!important}'
    + B + '.js-product-slider-thumbs .product-thumb-container{position:relative;padding-bottom:7px}'
    + B + '.js-product-slider-thumbs .product-thumb-container::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;border-radius:2px;background:transparent;transition:background .2s}'
    + B + '.js-product-slider-thumbs .product-thumb-container:has(.js-product-thumb.selected)::after{background:#2B1A10}'
    /* play blanco redondo en los videos */
    + B + '.lx-gal-play{position:absolute;left:50%;top:calc(50% - 3px);width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);pointer-events:none;z-index:2}'
    + B + '.lx-gal-play::after{content:"";position:absolute;left:10px;top:7px;border-left:9px solid #2B1A10;border-top:6px solid transparent;border-bottom:6px solid transparent}'
    + B + '.js-product-slider-thumbs .js-product-thumb .lx-gal-hide{display:none!important}'
    /* celular: borde a borde */
    + '@media (max-width:767px){'
    + B + '#ns-block-product_media{margin-left:-16px!important;margin-right:-16px!important;width:calc(100% + 32px)!important;max-width:none!important}'
    + B + '#ns-block-product_media .js-product-slider,' + B + '#ns-block-product_media .js-product-slide,' + B + '#ns-block-product_media .js-product-slide-link,' + B + '#ns-block-product_media .js-product-slide img{border-radius:0!important}'
    + B + '.js-product-images-thumbs{padding:0 16px!important;margin-top:8px!important}'
    + B + '.js-product-slider-thumbs .product-thumb-container{width:60px!important}'
    + '}';

  function armar() {
    var el = document.querySelector('.js-product-slider');
    var sw = el && el.swiper;
    var th = document.querySelector('.js-product-slider-thumbs');
    var box = document.querySelector('.product-images-slider');
    if (!sw || !th || !box) return false;
    if (!document.getElementById('lx-gal-css')) {
      var st = document.createElement('style'); st.id = 'lx-gal-css'; st.textContent = css; document.head.appendChild(st);
    }
    document.body.classList.add('lx-gal');

    /* deslizar suave al tocar miniatura */
    sw.params.speed = 380; sw.params.threshold = 4; sw.params.longSwipesRatio = 0.2; sw.params.resistanceRatio = 0.7;
    [].forEach.call(document.querySelectorAll('.js-product-slider img, .js-product-slider a'), function (x) { x.setAttribute('draggable', 'false'); });
    [].forEach.call(th.querySelectorAll('.js-product-thumb'), function (a, i) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); e.stopImmediatePropagation();
        var n = parseInt(a.getAttribute('data-thumb-loop'), 10); if (isNaN(n)) n = i;
        sw.slideTo(n, 420);
        [].forEach.call(th.querySelectorAll('.js-product-thumb'), function (x) { x.classList.toggle('selected', x === a); });
      }, true);
      /* play blanco en los videos */
      if (/video/i.test(a.innerHTML) && !a.querySelector('.lx-gal-play')) {
        [].forEach.call(a.querySelectorAll('svg, .video-player-icon, [class*=play]'), function (p) { p.classList.add('lx-gal-hide'); });
        var p = document.createElement('span'); p.className = 'lx-gal-play'; a.appendChild(p);
      }
    });
    sw.on('slideChange', function () {
      var thumbs = th.querySelectorAll('.js-product-thumb');
      [].forEach.call(thumbs, function (x, j) { x.classList.toggle('selected', j === sw.activeIndex); });
      if (th.swiper) th.swiper.slideTo(Math.max(0, sw.activeIndex - 1), 300);
    });

    if (th.swiper) { th.swiper.params.spaceBetween = 6; th.swiper.update(); }
    sw.update();
    return true;
  }

  var n = 0, t = setInterval(function () { if (armar() || ++n > 60) clearInterval(t); }, 250);
})();
