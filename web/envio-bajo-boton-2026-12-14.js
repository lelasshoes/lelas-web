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
    // Mejoras 3 (14/12, el dueño: «aunque sea 2», «más pro y aesthetic, más limpio»):
    // «Productos similares» = 2 tarjetas propias (el otro modelo foco + el modelo con más talles disponibles)
    '#ns-section-alternative_products.lx-sim2 .products-section-slider-container,#ns-section-alternative_products.lx-sim2 .swiper-button-prev,#ns-section-alternative_products.lx-sim2 .swiper-button-next,#ns-section-alternative_products.lx-sim2 .swiper-pagination{display:none!important}' +
    '#ns-block-alternative_heading,#ns-block-alternative_heading *{font-size:22px!important;line-height:1.3!important;font-weight:700!important}' +
    '.lx-sim-g{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:4px}' +
    '.lx-sim-c{display:flex;flex-direction:column;background:#fff;border:1px solid #efe3d3;border-radius:16px;overflow:hidden;text-decoration:none!important;color:#522C1F!important;box-shadow:0 1px 3px rgba(82,44,31,.07)}' +
    '.lx-sim-c .i{display:block;aspect-ratio:1/1;background:#f6f1ea center/cover no-repeat}' +
    '.lx-sim-c .b{padding:10px 12px 12px;display:flex;flex-direction:column;gap:3px;flex:1}' +
    '.lx-sim-c .n{font-weight:800;font-size:15px;line-height:1.2}' +
    '.lx-sim-c .s{font-size:12px;color:#7a5a4c}.lx-sim-c .s em{font-style:normal;color:#e0a823}' +
    '.lx-sim-c .p{font-weight:800;font-size:17px;color:#951019;margin-top:2px}' +
    '.lx-sim-c .p small{display:block;font-weight:600;font-size:11px;color:#7a5a4c;letter-spacing:.2px}' +
    '.lx-sim-c .go{margin-top:auto;padding-top:9px}' +
    '.lx-sim-c .go span{display:block;text-align:center;border:1.5px solid #951019;color:#951019;border-radius:999px;padding:7px 0;font-weight:800;font-size:13px}' +
    // y en el bloque de reseñas: Instagram y Mercado Libre como 2 tarjetas iguales con los números de hoy
    // (reemplazan la tarjeta de Instagram con 114 mil y la captura vieja de Mercado Libre con «+500 ventas»)
    '.p-trust .p-tr-ig,.p-trust .p-tr-mlimg{display:none!important}' +
    '.lx-soc{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}' +
    '.lx-soc a{display:flex;flex-direction:column;gap:2px;background:#fff;border:1px solid #EBCB7A;border-radius:14px;padding:12px 12px 11px;text-decoration:none!important;color:#522C1F!important;box-shadow:0 1px 2px rgba(82,44,31,.06)}' +
    '.lx-soc .s-top{display:flex;align-items:center;gap:6px;height:22px;margin-bottom:6px;font-weight:600;font-size:12px;color:#7a5a4c}' +
    '.lx-soc .s-ig{width:22px;height:22px;border-radius:7px;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285AEB 90%);display:flex;align-items:center;justify-content:center}' +
    '.lx-soc .s-ml{height:22px;padding:0 7px;border-radius:7px;background:#FFE600;display:flex;align-items:center}.lx-soc .s-ml img{height:13px;width:auto;display:block}' +
    '.lx-soc b{font-size:24px;line-height:1.05;font-weight:800;letter-spacing:-.3px;color:#522C1F}' +
    '.lx-soc small{font-size:12.5px;color:#7a5a4c}' +
    '.lx-soc .s-go{margin-top:8px;font-size:12.5px;font-weight:700;color:#951019}';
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
  // «Productos similares» (dueño 14/12: «aunque sea 2»): mostraba 8 modelos, varios casi sin
  // talles (Coco 1/12, Coco con plataforma 2/12). Ahora son 2 tarjetas propias, sin tocar Tiendanube:
  // el otro modelo foco (Meli en Ceci, Ceci en Meli) + el modelo con más talles disponibles (50% o más).
  // Los datos salen de las tarjetas que arma Tiendanube; el carrusel original queda escondido.
  var OTRO = /\/productos\/ceci\/?$/.test(location.pathname) ? 'birken-meli' : 'ceci';
  function similares() {
    var sec = document.getElementById('ns-section-alternative_products');
    if (!sec || sec.querySelector('.lx-sim-g')) return;
    var h = document.getElementById('ns-block-alternative_heading');
    var prods = {};
    sec.querySelectorAll('.js-product-item-private:not(.swiper-slide-duplicate)').forEach(function (it) {
      var a = it.querySelector('a.product-item-link');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var slug = (href.match(/\/productos\/([^\/?#]+)/) || [])[1];
      if (!slug || prods[slug]) return;
      var v = [];
      try { v = JSON.parse(it.getAttribute('data-variants') || '[]'); } catch (e) {}
      var img = it.querySelector('img.product-item-image-featured');
      var ss = img ? (img.getAttribute('srcset') || img.getAttribute('data-srcset') || '') : '';
      var urls = ss.split(',').map(function (s) { return s.trim().split(' ')[0]; }).filter(Boolean);
      var src = urls.filter(function (u) { return /-480-0\./.test(u); })[0] || urls[0] || '';
      var info = it.querySelector('.product-item-information');
      var est = info ? info.innerText.match(/(\d[.,]\d)\s*\(([\d.]+)\)/) : null;
      var nom = it.querySelector('.js-item-name, .product-item-name');
      prods[slug] = {
        slug: slug, href: href, src: src, est: est,
        nombre: (nom || a).textContent.trim(),
        precio: v[0] && (v[0].price_with_payment_discount_short || v[0].price_short),
        disp: v.filter(function (x) { return x.available; }).length, tot: v.length
      };
    });
    var lista = [];
    if (prods[OTRO] && prods[OTRO].src) lista.push(prods[OTRO]);
    var resto = Object.keys(prods).map(function (k) { return prods[k]; }).filter(function (p) {
      return p.slug !== OTRO && p.tot && p.src && p.disp / p.tot >= 0.5;
    }).sort(function (a, b) { return (b.disp / b.tot - a.disp / a.tot) || (b.disp - a.disp); });
    if (resto[0]) lista.push(resto[0]);
    if (lista.length < 2 || !h) return; // sin 2 buenos, queda el carrusel de Tiendanube como está
    var g = document.createElement('div');
    g.className = 'lx-sim-g';
    lista.forEach(function (p) {
      var c = document.createElement('a');
      c.className = 'lx-sim-c';
      c.href = p.href;
      c.innerHTML = '<span class="i"></span><span class="b"><span class="n"></span><span class="s"></span>' +
        '<span class="p"></span><span class="go"><span>Ver modelo</span></span></span>';
      c.querySelector('.i').style.backgroundImage = 'url("' + p.src + '")';
      c.querySelector('.n').textContent = p.nombre;
      var s = c.querySelector('.s');
      if (p.est) { s.innerHTML = '<em>★</em> '; s.appendChild(document.createTextNode(p.est[1] + ' (' + p.est[2] + ') · 2x1')); }
      else s.textContent = 'Entra en el 2x1';
      var pr = c.querySelector('.p');
      pr.textContent = String(p.precio || '').replace(/,\d+$/, '');
      var sm = document.createElement('small');
      sm.textContent = 'POR TRANSFERENCIA';
      pr.appendChild(sm);
      g.appendChild(c);
    });
    h.parentNode.insertBefore(g, h.nextSibling);
    sec.classList.add('lx-sim2');
  }
  // Instagram y Mercado Libre: números chequeados el 14/12 (Instagram: el dueño, 170 mil;
  // Mercado Libre: la tienda oficial muestra «+51,8 mil seguidores»). Sin «Platinum»: la
  // reputación está en amarillo y el Platinum se ve solo hasta el 23/12.
  var ML_LOGO = 'https://http2.mlstatic.com/ui/navigation/4.5.0/mercadolibre/logo__large_plus@2x.png';
  function redes() {
    var t = document.querySelector('.p-trust');
    if (!t || t.querySelector('.lx-soc')) return;
    var d = document.createElement('div');
    d.className = 'lx-soc';
    d.innerHTML =
      '<a href="https://instagram.com/lelasshoesok" target="_blank" rel="noopener"><span class="s-top"><span class="s-ig">' +
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/>' +
      '<circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="#fff" stroke="none"/></svg></span>Instagram</span>' +
      '<b>170 mil</b><small>seguidores</small><span class="s-go">@lelasshoesok ›</span></a>' +
      '<a href="https://www.mercadolibre.com.ar/tienda/lelas-shoes-bags-clothes" target="_blank" rel="noopener"><span class="s-top">' +
      '<span class="s-ml"><img src="' + ML_LOGO + '" alt="Mercado Libre"></span></span>' +
      '<b>+51 mil</b><small>seguidores</small><span class="s-go">Tienda oficial ›</span></a>';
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
