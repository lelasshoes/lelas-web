/* Lelas · Envío abajo del botón «Agregar al carrito» (opción B, sí del dueño 14/12)
   Solo fichas de Ceci y Birken Meli. Mueve la calculadora de envío de Tiendanube
   (.product-shipping-wrapper) justo abajo del botón y le pone el título
   «🚚 ¿Cuánto sale el envío?». Sus campos se desligan del formulario de compra
   para no mezclar el variant_id ni enviar el carrito al apretar Enter. */
(function () {
  if (!/^\/productos\/(ceci|birken-meli)\/?$/.test(location.pathname) || window.__lxEnvB) return;
  window.__lxEnvB = 1;
  var st = document.createElement('style');
  st.textContent = '.lx-envb{margin:12px 0 18px}' +
    '.lx-envb-t{font:700 15px/1.3 Montserrat,Arial,sans-serif;color:#222;margin:0 0 8px;display:flex;align-items:center;gap:6px}' +
    '.lx-envb .lx-envb-hide{display:none!important}' +
    // Mejoras 2 (14/12): un solo reloj de la oferta: queda la barra de arriba, sale el cuadro del medio.
    // La fecha de entrega de la calculadora se queda (el dueño: «no saques la fecha del envío»).
    '#lelas-timer-black.ltb-ficha{display:none!important}' +
    '.p-look .lx-gratis{color:#951019;font-weight:800}.p-look .lx-gratis s{color:#999;font-weight:500;margin-right:5px}' +
    // Mejoras 3 (14/12, el dueño: «aunque sea 2», «más real y profesional»):
    // «Productos similares» con 2 tarjetas originales de la tienda, una al lado de la otra
    '#ns-section-alternative_products.lx-sim .swiper-wrapper{display:grid!important;grid-template-columns:1fr 1fr;gap:12px;transform:none!important}' +
    '#ns-section-alternative_products.lx-sim .js-product-item-private{width:auto!important;margin:0!important}' +
    '#ns-section-alternative_products.lx-sim .swiper-button-prev,#ns-section-alternative_products.lx-sim .swiper-button-next,#ns-section-alternative_products.lx-sim .swiper-pagination{display:none!important}' +
    '#ns-block-alternative_heading,#ns-block-alternative_heading *{font-size:22px!important;line-height:1.3!important;font-weight:700!important}' +
    // y Mercado Libre como la tarjeta de reputación de la tienda en ML + Instagram como perfil
    '.p-trust .p-tr-ig,.p-trust .p-tr-mlimg{display:none!important}' +
    '.lx-r{margin-top:14px;display:flex;flex-direction:column;gap:12px}' +
    '.lx-r .c{background:#fff;border-radius:8px;box-shadow:0 1px 2px rgba(0,0,0,.12);overflow:hidden;text-decoration:none!important;display:block;font-family:"Proxima Nova",-apple-system,"Helvetica Neue",Helvetica,Roboto,Arial,sans-serif;color:rgba(0,0,0,.9)!important}' +
    '.lx-ml .bn{height:64px;background:#F7EFE6;display:flex;align-items:center;overflow:hidden;white-space:nowrap;font:700 22px/1 Georgia,serif;letter-spacing:6px;color:#951019;opacity:.9}' +
    '.lx-ml .hd{display:flex;align-items:flex-end;justify-content:space-between;padding:0 14px;margin-top:-26px}' +
    '.lx-ml .lg{width:52px;height:52px;border-radius:50%;background:#fff center/80% no-repeat;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}' +
    '.lx-ml .sg{font-size:12px;font-weight:600;color:#3483FA;background:rgba(65,137,230,.1);border-radius:6px;padding:6px 12px}' +
    '.lx-ml .bd{padding:8px 14px 0}' +
    '.lx-ml h4{margin:0;font-size:15px;font-weight:600;letter-spacing:.1px;text-transform:uppercase;color:rgba(0,0,0,.9)}' +
    '.lx-ml .of{font-size:12px;color:rgba(0,0,0,.55);display:flex;align-items:center;gap:4px;margin-top:2px}' +
    '.lx-ml .st{font-size:12px;color:rgba(0,0,0,.55);margin-top:4px}.lx-ml .st b{color:rgba(0,0,0,.9);font-weight:600}' +
    '.lx-ml .lid{margin-top:12px;display:flex;gap:6px;align-items:flex-start}' +
    '.lx-ml .lid p{margin:0;font-size:13px;color:#00A650;font-weight:600;line-height:1.2}.lx-ml .lid small{display:block;color:rgba(0,0,0,.55);font-weight:400;font-size:12px}' +
    '.lx-ml .th{display:flex;gap:2px;margin:10px 0 0}.lx-ml .th i{flex:1;height:6px;border-radius:1px}' +
    '.lx-ml .mt{display:flex;margin-top:12px;border-top:1px solid rgba(0,0,0,.08)}' +
    '.lx-ml .mt span{flex:1;text-align:center;padding:10px 4px 12px;font-size:11px;color:rgba(0,0,0,.55);line-height:1.3}' +
    '.lx-ml .mt span+span{border-left:1px solid rgba(0,0,0,.08)}.lx-ml .mt b{display:block;font-size:15px;color:rgba(0,0,0,.9);font-weight:600}.lx-ml .mt svg{display:block;margin:0 auto 3px}' +
    '.lx-ig{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif!important;color:#000!important;padding:14px 14px 0}' +
    '.lx-ig .top{display:flex;align-items:center;gap:16px}' +
    '.lx-ig .av{width:66px;height:66px;border-radius:50%;padding:2.5px;background:linear-gradient(45deg,#feda75,#fa7e1e 30%,#d62976 55%,#962fbf 80%,#4f5bd5);flex:0 0 auto}' +
    '.lx-ig .av i{display:block;width:100%;height:100%;border-radius:50%;border:2.5px solid #fff;background:#fff center/76% no-repeat}' +
    '.lx-ig .us{font-size:16px;font-weight:600;display:flex;align-items:center;gap:5px;color:#000}' +
    '.lx-ig .nm{font-size:13px;color:#737373;margin-top:1px}' +
    '.lx-ig .fl{font-size:14px;margin-top:6px;color:#000}.lx-ig .fl b{font-weight:600}' +
    '.lx-ig .bt{display:block;margin:12px 0;background:#0095F6;color:#fff;text-align:center;font-weight:600;font-size:14px;border-radius:8px;padding:8px 0}' +
    '.lx-ig .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin:0 -14px}' +
    '.lx-ig .gr i{aspect-ratio:3/4;background:#eee center/cover no-repeat}';
  document.head.appendChild(st);
  var listo = false;
  function acomodar() {
    var w = document.querySelector('.product-shipping-wrapper');
    var acc = document.querySelector('.product-content .js-product-form .product-actions');
    if (!w || !acc) return false;
    if (acc.nextElementSibling !== w) acc.parentNode.insertBefore(w, acc.nextElementSibling);
    if (!listo) {
      listo = true;
      w.classList.add('lx-envb');
      var t = document.createElement('div');
      t.className = 'lx-envb-t';
      t.textContent = '🚚 ¿Cuánto sale el envío?';
      w.insertBefore(t, w.firstChild);
    }
    // Que nada de la calculadora cuente como parte del formulario de compra
    w.querySelectorAll('input,button,select,textarea').forEach(function (e) {
      if (e.getAttribute('form') !== 'lx-envio-aparte') e.setAttribute('form', 'lx-envio-aparte');
    });
    w.querySelectorAll('*').forEach(function (e) {
      if (!e.children.length && /^Medios de env[ií]o$/.test((e.textContent || '').trim())) e.classList.add('lx-envb-hide');
    });
    return true;
  }
  // Enter en el código postal = Calcular (no agregar al carrito)
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter' || !ev.target.closest || !ev.target.closest('.lx-envb')) return;
    ev.preventDefault();
    var b = document.querySelector('.lx-envb .js-calculate-shipping');
    if (b) b.click();
  }, true);
  // 14/12 (sí del dueño): sin plazo de despacho en la ficha. La etiqueta 21 escribe
  // «El despacho puede demorar hasta 3 días hábiles…»; acá se cambia por el seguimiento.
  var PLAZO = /El despacho puede demorar hasta 3 d[ií]as h[aá]biles[^.]*\./;
  var SIN_PLAZO = 'Cuando sale tu pedido te llega el código de seguimiento por mail.';
  function sinPlazo() {
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), tn;
    while ((tn = tw.nextNode())) {
      if (PLAZO.test(tn.textContent)) tn.textContent = tn.textContent.replace(PLAZO, SIN_PLAZO);
    }
  }
  // «Completá tu look»: el otro modelo mostraba $66.656 (precio con tarjeta) y parecía
  // más caro que «2 pares por $59.990». Con el 2x1 ese par sale gratis.
  function lookGratis() {
    document.querySelectorAll('.p-look .p-card2').forEach(function (c) {
      var pr = c.querySelector('.p-sis-p'), sm = c.querySelector('small');
      if (!pr || !sm || !/2x1/.test(sm.textContent) || pr.querySelector('.lx-gratis')) return;
      var antes = pr.textContent.trim();
      pr.innerHTML = '<span class="lx-gratis"><s></s>GRATIS</span>';
      pr.querySelector('s').textContent = antes;
      sm.textContent = 'Tu 2.º par con el 2x1';
    });
  }
  // «Productos similares» (dueño 14/12: «aunque sea 2»): mostraba 8 modelos en carrusel, varios casi
  // sin talles (Coco 1/12, Coco con plataforma 2/12). Quedan 2 tarjetas originales de Tiendanube:
  // el otro modelo foco (Meli en Ceci, Ceci en Meli) + el modelo con más talles disponibles (50% o más).
  // Si Tiendanube no trae el otro modelo foco, van los 2 con más talles. Sin 2 buenos, no se toca nada. No cambia nada en Tiendanube.
  var OTRO = /\/productos\/ceci\/?$/.test(location.pathname) ? 'birken-meli' : 'ceci';
  function slugDe(it) {
    var l = it.querySelector('a.product-item-link') || it.querySelector('a[href*="/productos/"]');
    return l ? ((l.getAttribute('href') || '').match(/\/productos\/([^\/?#]+)/) || [])[1] : null;
  }
  function talles(it) {
    var v = [];
    try { v = JSON.parse(it.getAttribute('data-variants') || '[]'); } catch (e) {}
    return v.length ? v.filter(function (x) { return x.available; }).length / v.length : 0;
  }
  function similares() {
    var sec = document.getElementById('ns-section-alternative_products');
    var sw = sec && sec.querySelector('.js-swiper-related-alternative_products');
    if (!sw || sec.classList.contains('lx-sim')) return;
    var wr = sw.querySelector('.swiper-wrapper');
    var items = [].slice.call(sw.querySelectorAll('.js-product-item-private:not(.swiper-slide-duplicate)'));
    if (!wr || !items.length) return;
    var vistos = {}, buenos = items.filter(function (it) {
      var s = slugDe(it);
      if (!s || vistos[s] || s === OTRO || talles(it) < 0.5) return false;
      vistos[s] = 1; return true;
    }).sort(function (x, y) { return talles(y) - talles(x); });
    var a = items.filter(function (it) { return slugDe(it) === OTRO; })[0] || buenos.shift();
    var b = buenos[0];
    if (!a || !b) return;
    if (sw.swiper) { try { sw.swiper.destroy(true, true); } catch (e) {} }
    sw.querySelectorAll('.js-product-item-private').forEach(function (it) { if (it !== a && it !== b) it.remove(); });
    wr.appendChild(a);
    wr.appendChild(b);
    sec.classList.add('lx-sim');
    [a, b].forEach(function (it) {
      it.querySelectorAll('img').forEach(function (im) {
        im.setAttribute('sizes', '50vw');
        if (im.getAttribute('data-srcset') && !im.getAttribute('srcset')) im.setAttribute('srcset', im.getAttribute('data-srcset'));
        if (im.getAttribute('data-src') && !im.getAttribute('src')) im.setAttribute('src', im.getAttribute('data-src'));
      });
    });
  }
  // Mercado Libre: datos leídos de la API de la cuenta el 15/12: +51,8 mil seguidores (página de la tienda),
  // 287 publicaciones activas, 6.023 ventas en 60 días (ML lo muestra como «+5mil»), nivel visible verde y
  // MercadoLíder Platinum. El nivel real está en amarillo y ML lo protege hasta el 22/12 20 h: después de
  // esa fecha la medalla y el termómetro se esconden solos para no mostrar algo que ya no sea cierto.
  // Instagram: 170 mil seguidores (dato del dueño, 14/12).
  var ML_HASTA = Date.parse('2026-12-22T20:00:00-04:00');
  var FOTOS = 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/';
  var IG_FOTOS = [FOTOS + 'imagen-de-codex-4-sept-2026-13_38_23-41feee09fa199c0d7e17885399164717-480-0.webp',
    FOTOS + 'img_0218-d426e09b6841ec762b17902124626413-480-0.webp',
    FOTOS + '66-c405c0978d81c8008f17644369651410-480-0.webp'];
  var IG_TILDE = '<svg width="15" height="15" viewBox="0 0 40 40"><path fill="#0095F6" d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z"/></svg>';
  var ML_TILDE = '<svg width="12" height="12" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#3483FA"/><path d="M7 12.3l3.2 3.2L17 8.7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var MEDALLA = '<svg width="14" height="16" viewBox="0 0 14 16"><circle cx="7" cy="10" r="4.6" fill="none" stroke="#00A650" stroke-width="1.6"/><path d="M3.5 1h2.5l1 3.5M10.5 1H8L7 4.5" stroke="#00A650" stroke-width="1.6" fill="none"/></svg>';
  function icono(p) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="1.6">' + p + '</svg>'; }
  function redes() {
    var t = document.querySelector('.p-trust');
    if (!t || t.querySelector('.lx-r')) return;
    var img = t.querySelector('.p-tr-ig .p-ig-av img');
    var logo = img ? img.getAttribute('src') : '';
    var fondo = logo ? ' style="background-image:url(\'' + logo + '\')"' : '';
    var lider = Date.now() < ML_HASTA ?
      '<div class="lid">' + MEDALLA + '<p>MercadoLíder Platinum<small>¡Es uno de los mejores del sitio!</small></p></div>' +
      '<div class="th"><i style="background:#FFEEEE"></i><i style="background:#FFF5E8"></i><i style="background:#FFFFE0"></i>' +
      '<i style="background:#F1FDD7"></i><i style="background:#00A650"></i></div>' : '';
    var d = document.createElement('div');
    d.className = 'lx-r';
    d.innerHTML =
      '<a class="c lx-ml" href="https://www.mercadolibre.com.ar/tienda/lelas-shoes-bags-clothes" target="_blank" rel="noopener">' +
      '<div class="bn">&nbsp;LELAS&nbsp;&nbsp;LELAS&nbsp;&nbsp;LELAS&nbsp;&nbsp;LELAS</div>' +
      '<div class="hd"><span class="lg"' + fondo + '></span><span class="sg">Seguir</span></div>' +
      '<div class="bd"><h4>Lelas Shoes, Bags, Clothes</h4><div class="of">Tienda oficial de Mercado Libre ' + ML_TILDE + '</div>' +
      '<div class="st"><b>+51 mil</b> Seguidores &nbsp; <b>+200</b> Productos</div>' + lider + '</div>' +
      '<div class="mt"><span><b>+5mil</b>Ventas</span>' +
      '<span>' + icono('<path d="M4 5h16v11H9l-5 4z"/><path d="m9 10 2 2 4-4"/>') + 'Brinda buena atención</span>' +
      '<span>' + icono('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>') + 'Despacha sus productos a tiempo</span></div></a>' +
      '<a class="c lx-ig" href="https://instagram.com/lelasshoesok" target="_blank" rel="noopener">' +
      '<div class="top"><span class="av"><i' + fondo + '></i></span><div><div class="us">lelasshoesok ' + IG_TILDE + '</div>' +
      '<div class="nm">Lelas Shoes</div><div class="fl"><b>170 mil</b> seguidores</div></div></div>' +
      '<span class="bt">Seguir</span><div class="gr">' +
      IG_FOTOS.map(function (u) { return '<i style="background-image:url(\'' + u + '\')"></i>'; }).join('') + '</div></a>';
    t.appendChild(d);
  }
  var n = 0, iv = setInterval(function () {
    sinPlazo();
    acomodar();
    lookGratis();
    similares();
    redes();
    if (++n > 40) clearInterval(iv); // 10 s: otros scripts de la ficha se acomodan en ese rato
  }, 250);
  setTimeout(lookGratis, 15000);
  setTimeout(similares, 15000);
  setTimeout(redes, 15000);
  // la lista de similares puede llegar tarde: se revisa al bajar, como mucho una vez por segundo
  var ultSim = 0;
  window.addEventListener('scroll', function () {
    var t = Date.now();
    if (t - ultSim < 1000) return;
    ultSim = t;
    similares();
    redes();
  }, { passive: true });
  // Las preguntas se arman al abrirlas o más tarde: seguir mirando sin gastar
  document.addEventListener('toggle', function () { setTimeout(sinPlazo, 50); }, true);
  setTimeout(sinPlazo, 15000);
})();
