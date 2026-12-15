/* Lelas · Galería con 2 videos extra en Ceci y Birken Meli (14/12/2026)
   Tiendanube permite 1 solo video por producto. Este código suma:
   - video de la bolsa (cómo te llega el pedido): antes de la foto de características
   - video de la fábrica: al final de la galería
   Renumera data-image-position y data-thumb-loop para que elegir un color siga
   llevando a su foto. Si algo falla, la galería queda como la deja Tiendanube. */
(function () {
  var path = location.pathname;
  if (!/\/productos\/(ceci|birken-meli)\/?/.test(path)) return;
  if (window.__lelasGaleriaVideos) return;
  window.__lelasGaleriaVideos = 1;

  var B = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-web@2e308545d09f50498472524f8c5bcc60518877c8/web/galeria/';
  var VIDS = [
    { k: 'asmr', antesDe: 'lelas-caracteristicas', alt: 'Cómo te llega tu pedido' },
    { k: 'fabrica', antesDe: null, alt: 'Así las hacemos en nuestra fábrica' }
  ];

  function slideHtml(v) {
    var mp4 = B + 'lelas-' + v.k + '-4x5.mp4';
    return '<a href="javascript:void(0)" ' +
      'class="js-product-slide-link product-slide-link" style="padding-bottom:125%;display:block;position:relative;overflow:hidden;background:#fff">' +
      '<video class="lx-gv-video" muted loop playsinline preload="none" poster="' + B + 'lelas-' + v.k + '-poster-720.jpg" ' +
      'data-src="' + mp4 + '" aria-label="' + v.alt + '" ' +
      'style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover"></video></a>';
  }

  function thumbHtml(v) {
    return '<a href="#" class="js-product-thumb product-thumb" style="padding-bottom:125%;position:relative;display:block">' +
      '<img class="img-absolute img-absolute-centered" alt="' + v.alt + '" src="' + B + 'lelas-' + v.k + '-poster.jpg" ' +
      'style="width:100%;height:100%;object-fit:cover">' +
      '<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;' +
      'background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center">' +
      '<span style="width:0;height:0;border-left:9px solid #fff;border-top:6px solid transparent;border-bottom:6px solid transparent;margin-left:2px"></span></span></a>';
  }

  function linkOf(s) {
    var a = s.querySelector('a[href]');
    return a ? a.getAttribute('href') : '';
  }

  // 15/12 (dueño: «que los videos tengan autoplay y al tocar se escuche bien»):
  // todos los videos de la galería arrancan solos y mudos; tocarlos activa o saca el sonido ahí mismo
  // (antes se abría una ventana aparte con otro reproductor chico que empezaba de cero).
  var sonido = false, hlsCarga = null;
  function cargarHls(cb) {
    if (window.Hls) return cb();
    if (!hlsCarga) {
      hlsCarga = [];
      var sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.light.min.js';
      sc.onload = function () { var l = hlsCarga; hlsCarga = []; l.forEach(function (f) { f(); }); };
      document.head.appendChild(sc);
    }
    hlsCarga.push(cb);
  }
  function fuente(v, despues) {
    if (v.src || v._lxCargando) return despues();
    var h = v.getAttribute('data-hls');
    if (!h) { v.src = v.getAttribute('data-src'); v.preload = 'auto'; return despues(); }
    if (v.canPlayType('application/vnd.apple.mpegurl')) { v.src = h; return despues(); }
    v._lxCargando = 1;
    cargarHls(function () {
      if (window.Hls && Hls.isSupported()) { var x = new Hls({ capLevelToPlayerSize: true }); x.loadSource(h); x.attachMedia(v); }
      else v.src = h;
      despues();
    });
  }
  function icono(v) {
    var b = v.parentElement.querySelector('.lx-gv-snd');
    if (b) b.className = 'lx-gv-snd' + (v.muted ? '' : ' on');
  }
  function reproducir(v) {
    v.muted = !sonido;
    icono(v);
    var p = v.play();
    if (p && p.catch) p.catch(function () { v.muted = true; icono(v); var q = v.play(); if (q && q.catch) q.catch(function () {}); });
  }
  function playActive(sw) {
    var slides = sw.slides || [];
    for (var i = 0; i < slides.length; i++) {
      var v = slides[i].querySelector && slides[i].querySelector('video.lx-gv-video');
      if (!v) continue;
      if (i === sw.activeIndex) {
        (function (v) { fuente(v, function () { if (slides[sw.activeIndex] && slides[sw.activeIndex].contains(v)) reproducir(v); }); })(v);
      } else if (!v.paused) {
        v.pause();
      }
    }
  }
  function tocar(e) {
    var v = this.querySelector('video.lx-gv-video');
    if (!v) return;
    e.preventDefault();
    e.stopPropagation();
    sonido = v.muted; // si estaba mudo, ahora suena (y queda así para los otros videos)
    v.muted = !sonido;
    if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    icono(v);
    var t = this.querySelector('.lx-gv-tip');
    if (t) t.remove();
  }
  function controles(slide) {
    if (slide._lxTap) return;
    slide._lxTap = 1;
    var caja = slide.querySelector('video.lx-gv-video').parentElement;
    caja.insertAdjacentHTML('beforeend',
      '<span class="lx-gv-snd" aria-hidden="true"><i class="a"></i><i class="b"></i></span>' +
      '<span class="lx-gv-tip">Tocá para escuchar</span>');
    slide.addEventListener('click', tocar, true);
  }
  // el video que Tiendanube guarda en el producto (Cloudflare) pasa a ser uno más de la galería, con la misma conducta
  function nativo(wr) {
    var s = wr.querySelector(':scope > .js-product-video-slide');
    if (!s || s.querySelector('.lx-gv-video')) return;
    var f = s.querySelector('iframe[data-src*="cloudflarestream.com"]');
    var m = f && f.getAttribute('data-src').match(/^(https:\/\/[^/]+\/[0-9a-f]{32})/);
    if (!m) return;
    s.innerHTML = '<a href="javascript:void(0)" class="js-product-slide-link product-slide-link" style="padding-bottom:125%;display:block;position:relative;overflow:hidden;background:#fff">' +
      '<video class="lx-gv-video" muted loop playsinline preload="none" poster="' + m[1] + '/thumbnails/thumbnail.jpg?time=0s&height=900" ' +
      'data-hls="' + m[1] + '/manifest/video.m3u8" aria-label="Video del producto" ' +
      'style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover"></video></a>';
    s.classList.add('lx-gv-slide');
  }
  var css = document.createElement('style');
  css.textContent = '.lx-gv-snd{position:absolute;right:12px;bottom:12px;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.5);z-index:2;pointer-events:none;' +
    'background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27white%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M11 5 6 9H2v6h4l5 4z%27 fill=%27white%27/%3E%3Cpath d=%27m23 9-6 6M17 9l6 6%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:center;background-size:20px}' +
    '.lx-gv-snd.on{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27white%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M11 5 6 9H2v6h4l5 4z%27 fill=%27white%27/%3E%3Cpath d=%27M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14%27/%3E%3C/svg%3E")}' +
    '.lx-gv-snd i{display:none}' +
    '.lx-gv-tip{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:2;pointer-events:none;background:rgba(0,0,0,.55);color:#fff;font:600 13px Poppins,sans-serif;padding:7px 12px;border-radius:999px;white-space:nowrap;animation:lxTip 4s ease 1s both}' +
    '@keyframes lxTip{0%{opacity:0}12%,80%{opacity:1}100%{opacity:0}}';
  document.head.appendChild(css);

  function run() {
    var sl = document.querySelector('.js-product-slider');
    if (!sl || !sl.swiper) return false;
    if (sl.querySelector('.lx-gv-slide')) return true;
    var sw = sl.swiper;
    var wr = sl.querySelector('.swiper-wrapper');
    try { nativo(wr); } catch (e) {}
    var thEl = document.querySelector('.js-product-slider-thumbs');
    var thWr = thEl && thEl.querySelector('.swiper-wrapper');

    VIDS.forEach(function (v) {
      var slides = [].slice.call(wr.querySelectorAll(':scope > .js-product-slide'));
      var idx = slides.length;
      if (v.antesDe) {
        for (var i = 0; i < slides.length; i++) {
          if (linkOf(slides[i]).indexOf(v.antesDe) >= 0) { idx = i; break; }
        }
      }
      var s = document.createElement('div');
      s.className = 'js-product-slide swiper-slide slider-slide lx-gv-slide';
      s.innerHTML = slideHtml(v);
      wr.insertBefore(s, slides[idx] || null);

      if (thWr) {
        var ths = [].slice.call(thWr.children);
        var t = document.createElement('div');
        t.className = 'swiper-slide product-thumb-container lx-gv-thumb';
        t.innerHTML = thumbHtml(v);
        thWr.insertBefore(t, ths[idx] || null);
      }
    });

    // Renumerar posiciones: elegir un color tiene que seguir llevando a su foto
    [].slice.call(wr.querySelectorAll(':scope > .js-product-slide')).forEach(function (s, i) {
      s.setAttribute('data-image-position', String(i));
    });
    if (thWr) {
      [].slice.call(thWr.querySelectorAll('.js-product-thumb')).forEach(function (a, i) {
        a.setAttribute('data-thumb-loop', String(i));
      });
    }

    [].slice.call(wr.querySelectorAll(':scope > .lx-gv-slide')).forEach(controles);
    sw.update();
    if (thEl && thEl.swiper) thEl.swiper.update();
    sw.on('slideChange', function () { setTimeout(function () { playActive(sw); }, 50); });
    playActive(sw);
    var pag = document.querySelector('.js-product-slider-pagination');
    if (pag && sw.pagination && sw.pagination.render) { sw.pagination.render(); sw.pagination.update(); }
    return true;
  }

  var n = 0;
  (function tick() {
    var ok = false;
    try { ok = run(); } catch (e) { ok = true; }
    if (!ok && n++ < 60) setTimeout(tick, 250);
  })();
})();
