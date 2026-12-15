/* Ficha Ceci y Birken Meli: galería de fotos estilo Smud (vista previa 15/12, sin publicar).
   - Celular: foto de borde a borde (sin márgenes ni esquinas).
   - Miniaturas cuadradas con esquinas redondeadas, juntas, rayita oscura abajo en la que estás; play blanco en los videos.
   - Al tocar una miniatura la foto se desliza suave.
   - Foto limpia: sin sticker ni lupa; «+100.000 vendidas» y las etiquetas pasan abajo de las miniaturas (15/12, el dueño: que nada tape el producto).
   - Se saca el contador «1 / 10».
   No toca fotos ni productos de Tiendanube: solo cómo se ven. */
(function () {
  if (!/\/productos\/(ceci|birken-meli)\//.test(location.pathname)) return;
  if (window.__lxGaleria) return; window.__lxGaleria = true;

  var B = 'body.lx-gal ';
  var css = ''
    /* nada encima de la foto: etiquetas pasan abajo de las miniaturas */
    + B + '.js-product-slider .p-hero-tags,' + B + '.js-product-slider .p-hero-best{display:none!important}'
    + '.lx-gal-chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px}'
    + '.lx-gal-chips span{font:600 12.5px/1 Poppins,Arial,sans-serif;color:#5A3A28;background:#F5F2EE;border-radius:999px;padding:7px 11px}'
    + '.lx-gal-chips span.b{color:#fff;background:rgb(175,8,30)}'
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
    + B + '.js-product-images-thumbs{padding:0 16px!important;margin-top:10px!important}'
    + B + '.js-product-slider-thumbs .product-thumb-container{width:60px!important}'
    + '.lx-gal-chips{padding:0 16px}'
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
    sw.params.speed = 420;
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

    /* etiquetas debajo de las miniaturas */
    var wrap = th.closest('.js-product-images-thumbs') || th;
    if (!document.querySelector('.lx-gal-chips')) {
      var row = document.createElement('div'); row.className = 'lx-gal-chips';
      var best = document.querySelector('.js-product-slider .p-hero-best');
      if (best && best.textContent.trim()) { var b = document.createElement('span'); b.className = 'b'; b.textContent = best.textContent.trim(); row.appendChild(b); }
      var tags = document.querySelector('.js-product-slider .p-hero-tags');
      if (tags) [].forEach.call(tags.children, function (c) { var t = c.textContent.trim(); if (t) { var x = document.createElement('span'); x.textContent = t; row.appendChild(x); } });
      if (row.children.length) wrap.parentNode.insertBefore(row, wrap.nextSibling);
    }
    if (th.swiper) { th.swiper.params.spaceBetween = 6; th.swiper.update(); }
    sw.update();
    return true;
  }

  var n = 0, t = setInterval(function () { if (armar() || ++n > 60) clearInterval(t); }, 250);
})();
