/* Ficha Ceci y Birken Meli: galería de fotos estilo Smud (vista previa 15/12, sin publicar).
   - Celular: foto de borde a borde (sin márgenes ni esquinas).
   - Miniaturas cuadradas con esquinas redondeadas, juntas, rayita oscura abajo en la que estás; play blanco en los videos.
   - Al tocar una miniatura la foto se desliza suave.
   - Lupa redonda arriba a la derecha (abre la foto grande del tema).
   - Sticker navideño que gira abajo a la derecha: «2 PARES POR $59 MIL ✦ 10% OFF POR TRANSFERENCIA ✦» con gorrito.
   - Se saca el contador «1 / 10».
   No toca fotos ni productos de Tiendanube: solo cómo se ven. */
(function () {
  if (!/\/productos\/(ceci|birken-meli)\//.test(location.pathname)) return;
  if (window.__lxGaleria) return; window.__lxGaleria = true;

  var B = 'body.lx-gal ';
  var css = ''
    /* contador fuera; las etiquetas de abajo no pasan por debajo del sticker */
    + B + '.p-hero-tags{right:112px!important}'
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
    /* lupa */
    + '.lx-gal-zoom{position:absolute;top:12px;right:12px;z-index:5;width:40px;height:40px;border-radius:50%;border:0;background:#fff;'
    + 'box-shadow:0 2px 8px rgba(43,26,16,.18);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}'
    + '.lx-gal-zoom svg{width:20px;height:20px}'
    /* sticker */
    + '.lx-gal-st{position:absolute;right:12px;bottom:14px;z-index:5;width:92px;height:92px;pointer-events:none;animation:lxStSway 3.2s ease-in-out infinite}'
    + '.lx-gal-st .gl{position:absolute;inset:6px;border-radius:50%;background:rgba(179,18,31,.35);animation:lxStPulse 2.8s ease-in-out infinite}'
    + '.lx-gal-st svg{position:relative;width:100%;height:100%;filter:drop-shadow(0 3px 6px rgba(0,0,0,.25))}'
    + '.lx-gal-st .ring{transform-origin:100px 100px;animation:lxStSpin 18s linear infinite}'
    + '@keyframes lxStSpin{to{transform:rotate(360deg)}}'
    + '@keyframes lxStSway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}'
    + '@keyframes lxStPulse{0%,100%{transform:scale(1);opacity:.55}50%{transform:scale(1.14);opacity:0}}'
    + '@media (prefers-reduced-motion:reduce){.lx-gal-st,.lx-gal-st .gl,.lx-gal-st .ring{animation:none}}'
    /* celular: borde a borde */
    + '@media (max-width:767px){'
    + B + '#ns-block-product_media{margin-left:-16px!important;margin-right:-16px!important;width:calc(100% + 32px)!important;max-width:none!important}'
    + B + '#ns-block-product_media .js-product-slider,' + B + '#ns-block-product_media .js-product-slide,' + B + '#ns-block-product_media .js-product-slide-link,' + B + '#ns-block-product_media .js-product-slide img{border-radius:0!important}'
    + B + '.js-product-images-thumbs{padding:0 16px!important;margin-top:10px!important}'
    + B + '.js-product-slider-thumbs .product-thumb-container{width:60px!important}'
    + '}';

  var LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="#2B1A10" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/></svg>';
  var TXT = '2 PARES POR $59 MIL ✦ 10% OFF POR TRANSFERENCIA ✦ ';
  var STICKER = '<span class="gl"></span><svg viewBox="0 0 200 200" aria-hidden="true">'
    + '<defs><radialGradient id="lxStG" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#C8202D"/><stop offset="1" stop-color="#7E0A14"/></radialGradient>'
    + '<path id="lxStP" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"/></defs>'
    + '<circle cx="100" cy="100" r="96" fill="url(#lxStG)"/>'
    + '<circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>'
    + '<g class="ring"><text font-family="Poppins,Arial,sans-serif" font-size="15.5" font-weight="700" letter-spacing="1.2" fill="#fff">'
    + '<textPath href="#lxStP" textLength="470" lengthAdjust="spacing">' + TXT + '</textPath></text></g>'
    /* gorrito */
    + '<g transform="translate(100 104)">'
    + '<path d="M-34 14 C-30 -18 -6 -40 22 -34 C34 -31 40 -22 44 -10 C36 -16 28 -14 24 -8 C18 2 12 10 10 14 Z" fill="#E8303A"/>'
    + '<path d="M-6 -30 C6 -38 20 -38 30 -30" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="4" stroke-linecap="round"/>'
    + '<rect x="-40" y="10" width="56" height="16" rx="8" fill="#fff"/>'
    + '<circle cx="46" cy="-8" r="9" fill="#fff"/>'
    + '</g></svg>';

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

    /* lupa */
    if (!box.querySelector('.lx-gal-zoom')) {
      var z = document.createElement('button'); z.type = 'button'; z.className = 'lx-gal-zoom'; z.setAttribute('aria-label', 'Ver foto grande'); z.innerHTML = LUPA;
      z.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var s = sw.slides[sw.activeIndex]; var l = s && s.querySelector('a.js-product-slide-link');
        if (l) l.click();
      });
      box.appendChild(z);
    }
    /* sticker */
    if (!box.querySelector('.lx-gal-st')) {
      var k = document.createElement('div'); k.className = 'lx-gal-st'; k.innerHTML = STICKER; box.appendChild(k);
    }
    if (th.swiper) { th.swiper.params.spaceBetween = 6; th.swiper.update(); }
    sw.update();
    return true;
  }

  var n = 0, t = setInterval(function () { if (armar() || ++n > 60) clearInterval(t); }, 250);
})();
