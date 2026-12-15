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
    // y Instagram + Mercado Libre como filas de perfil iguales a las de las apps (números de hoy)
    '.p-trust .p-tr-ig,.p-trust .p-tr-mlimg{display:none!important}' +
    '.lx-soc{margin-top:14px;background:#fff;border:1px solid #ececec;border-radius:14px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}' +
    '.lx-soc a{display:flex;align-items:center;gap:10px;padding:12px;text-decoration:none!important;color:#262626!important}' +
    '.lx-soc a+a{border-top:1px solid #f0f0f0}' +
    '.lx-soc .av{flex:0 0 44px;width:44px;height:44px;border-radius:50%;padding:2px;display:flex}' +
    '.lx-soc .av i{flex:1;border-radius:50%;background:#fff center/78% no-repeat;border:2px solid #fff}' +
    '.lx-soc .av.ig{background:linear-gradient(45deg,#feda75,#fa7e1e 30%,#d62976 55%,#962fbf 80%,#4f5bd5)}.lx-soc .av.ml{background:#FFE600}' +
    '.lx-soc .tx{flex:1;min-width:0;line-height:1.25}' +
    '.lx-soc .u{display:flex;align-items:center;gap:4px;font-weight:600;font-size:14px;color:#262626}' +
    '.lx-soc .m{font-size:13px;color:#737373;margin-top:2px;white-space:nowrap}.lx-soc .m b{color:#262626;font-weight:600}' +
    '.lx-soc .p{font-size:12px;color:#8e8e8e;margin-top:1px;display:flex;align-items:center;gap:5px;white-space:nowrap}' +
    '.lx-soc .p .mlb{display:inline-flex;align-items:center;height:15px;padding:0 4px;border-radius:3px;background:#FFE600}.lx-soc .p .mlb img{height:9px;width:auto}' +
    '.lx-soc .bt{flex:0 0 auto;min-width:84px;text-align:center;font-weight:600;font-size:13px;color:#fff;border-radius:8px;padding:8px 0}' +
    '.lx-soc .ig-bt{background:#0095F6}.lx-soc .ml-bt{background:#3483FA}';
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
  // Instagram y Mercado Libre: números chequeados el 14/12 (Instagram: el dueño, 170 mil;
  // Mercado Libre: la tienda oficial muestra «+51,8 mil seguidores»). Sin «Platinum»: la
  // reputación está en amarillo y el Platinum se ve solo hasta el 23/12.
  var ML_LOGO = 'https://http2.mlstatic.com/ui/navigation/4.5.0/mercadolibre/logo__large_plus@2x.png';
  var IG_TILDE = '<svg width="14" height="14" viewBox="0 0 40 40"><path fill="#0095F6" d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z"/></svg>';
  var ML_TILDE = '<svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#3483FA"/><path d="M7 12.3l3.2 3.2L17 8.7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var IG_ICONO = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8e8e8e" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="#8e8e8e" stroke="none"/></svg>';
  function redes() {
    var t = document.querySelector('.p-trust');
    if (!t || t.querySelector('.lx-soc')) return;
    var img = t.querySelector('.p-tr-ig .p-ig-av img');
    var logo = img ? img.getAttribute('src') : '';
    var av = logo ? ' style="background-image:url(\'' + logo + '\')"' : '';
    var d = document.createElement('div');
    d.className = 'lx-soc';
    d.innerHTML =
      '<a href="https://instagram.com/lelasshoesok" target="_blank" rel="noopener"><span class="av ig"><i' + av + '></i></span>' +
      '<span class="tx"><span class="u">lelasshoesok ' + IG_TILDE + '</span><span class="m"><b>170 mil</b> seguidores</span>' +
      '<span class="p">' + IG_ICONO + 'Instagram</span></span><span class="bt ig-bt">Seguir</span></a>' +
      '<a href="https://www.mercadolibre.com.ar/tienda/lelas-shoes-bags-clothes" target="_blank" rel="noopener"><span class="av ml"><i' + av + '></i></span>' +
      '<span class="tx"><span class="u">Lelas Shoes ' + ML_TILDE + '</span><span class="m"><b>+51 mil</b> seguidores</span>' +
      '<span class="p"><span class="mlb"><img src="' + ML_LOGO + '" alt="Mercado Libre"></span>Tienda oficial</span></span>' +
      '<span class="bt ml-bt">Ver tienda</span></a>';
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
