/* Lelas · Envío abajo del botón «Agregar al carrito» (opción B, sí del dueño 14/12)
   Solo fichas de Ceci y Birken Meli. Mueve la calculadora de envío de Tiendanube
   (.product-shipping-wrapper) justo abajo del botón y le pone el título
   «🚚 ¿Cuánto sale el envío?». Sus campos se desligan del formulario de compra
   para no mezclar el variant_id ni enviar el carrito al apretar Enter. */
(function () {
  if (!/^\/productos\/(ceci|birken-meli)\/?$/.test(location.pathname) || window.__lxEnvB) return;
  window.__lxEnvB = 1;
  // Mejoras 4 (15/12): el cartel del mail (Wigy, ventana #nube-modal) no tapa la ficha al entrar.
  // El dueño: «que tarde 10 s y sea menos molesto». Se guarda hasta los 10 s y sale chico, abajo y sin la foto grande.
  (function () {
    var D = window.HTMLDialogElement && HTMLDialogElement.prototype;
    if (!D || D.__lxMail) return;
    D.__lxMail = 1;
    var orig = D.showModal, listo = false, pend = null, t0 = Date.now();
    function esMail(d) { return d.id === 'nube-modal' && /promos|correo|mail/i.test(d.textContent || ''); }
    function soltar() {
      if (listo) return;
      listo = true;
      if (pend && !pend.open && pend.isConnected && esMail(pend)) {
        pend.classList.add('lx-mc');
        try { orig.call(pend); } catch (e) {}
        // el campo del correo es un marco de Wigy que se dibujó con el cartel escondido y queda en blanco: se recarga
        var fs = pend.querySelectorAll('iframe');
        for (var i = 0; i < fs.length; i++) fs[i].src = fs[i].src;
      }
      pend = null;
    }
    D.showModal = function () {
      var d = this, a = arguments;
      if (listo || d.id !== 'nube-modal') return orig.apply(d, a);
      // el contenido puede llegar un rato después de abrir: se mira cada 50 ms hasta 2 s
      var k = 0;
      (function ver() {
        if (listo || d.open) return;
        if (esMail(d)) { pend = d; return; }
        var hay = (d.textContent || '').replace(/\s/g, '').length > 20;
        if (hay || ++k > 40) return orig.apply(d, a);
        setTimeout(ver, 50);
      })();
    };
    setTimeout(soltar, Math.max(0, 10000 - (Date.now() - t0)));
  })();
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
    // en compu: 2 tarjetas del tamaño de las del inicio (no de media pantalla cada una)
    '@media (min-width:768px){#ns-section-alternative_products.lx-sim .swiper-wrapper{grid-template-columns:repeat(2,minmax(0,290px));gap:24px;justify-content:start}}' +
    '#ns-section-alternative_products.lx-sim .swiper-button-prev,#ns-section-alternative_products.lx-sim .swiper-button-next,#ns-section-alternative_products.lx-sim .swiper-pagination{display:none!important}' +
    '#ns-block-alternative_heading,#ns-block-alternative_heading *{font-size:22px!important;line-height:1.3!important;font-weight:700!important}' +
    // Mejoras 4 (15/12): el 2x1 en una tarjeta limpia (dueño: «más estético»): sello rojo 2x1 + título y una línea;
    // los 3 pasos se abren con «¿Cómo funciona?»
    '.lx2-how.lx-dx{background:#fff!important;border:1.5px solid #EAD9C0!important;border-radius:14px!important;box-shadow:0 3px 12px rgba(43,26,16,.07)!important;padding:14px!important;margin:6px 0 16px!important}' +
    '.lx2-how.lx-dx .lx2-how-h{display:none!important}' +
    '.lx2-r{display:flex;align-items:center;gap:12px;text-align:left}' +
    '.lx2-sello{flex:0 0 54px;height:54px;border-radius:12px;background:linear-gradient(160deg,#C0142A,#951019);color:#fff;display:flex;align-items:center;justify-content:center;font:800 21px/1 Poppins,sans-serif;letter-spacing:-.5px;box-shadow:0 3px 8px rgba(149,16,25,.25)}' +
    '.lx2-tx{flex:1;min-width:0}' +
    // animación (dueño 15/12: «que tenga alguna animación»): el sello late suave y le pasa un brillo;
    // la tarjeta entra subiendo cuando aparece en pantalla; el cartel del mail sube desde abajo en el celu
    '.lx2-sello{position:relative;overflow:hidden;animation:lxLate 2.6s ease-in-out infinite}' +
    '.lx2-sello::after{content:"";position:absolute;top:0;left:-80%;width:50%;height:100%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);animation:lxBrillo 2.6s ease-in-out infinite}' +
    '@keyframes lxLate{0%,100%{transform:scale(1)}45%{transform:scale(1.07)}60%{transform:scale(1)}}' +
    '@keyframes lxBrillo{0%,40%{left:-80%}75%,100%{left:140%}}' +
    '.lx2-how.lx-dx.lx-ent{opacity:0;transform:translateY(14px)}' +
    '.lx2-how.lx-dx.lx-ent.lx-vis{opacity:1;transform:none;transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1)}' +
    '@keyframes lxSube{from{transform:translateY(105%);opacity:.6}to{transform:none;opacity:1}}' +
    '@media (max-width:767px){#nube-modal.lx-mc[open] #nube-sdk-slot-modal_content>div>div{animation:lxSube .5s cubic-bezier(.2,.8,.2,1)}}' +
    '@media (prefers-reduced-motion:reduce){.lx2-sello,.lx2-sello::after,#nube-modal.lx-mc[open] #nube-sdk-slot-modal_content>div>div{animation:none!important}.lx2-how.lx-dx.lx-ent{opacity:1;transform:none}}' +
    '.lx2-t1{font:700 16px/1.2 Poppins,sans-serif;color:#2B1A10}' +
    '.lx2-t2{font:400 13px/1.35 Poppins,sans-serif;color:#6b5547;margin-top:3px}' +
    '.lx2-how .lx2-cf{display:inline-flex;align-items:center;gap:5px;margin:10px 0 0 66px;padding:0;background:none;border:0;font:600 13px Poppins,sans-serif;color:#AF081E!important;cursor:pointer}' +
    '.lx2-how .lx2-cf span{color:#AF081E!important}' +
    '.lx2-how .lx2-cf i{width:7px;height:7px;border-right:2px solid #AF081E;border-bottom:2px solid #AF081E;transform:rotate(45deg) translateY(-2px);transition:transform .2s}' +
    '.lx2-how:not(.lx2-c) .lx2-cf i{transform:rotate(-135deg) translateY(-1px)}' +
    '.lx2-how.lx2-c .lx2-steps,.lx2-how.lx2-c .lx2-warn{display:none!important}' +
    '.lx2-how.lx-dx:not(.lx2-c) .lx2-steps{margin-top:12px}' +
    // cartel del mail chico: sin la foto grande ni sus letras de encima, abajo en el celu, fondo menos oscuro
    '#nube-modal.lx-mc::backdrop{background:rgba(20,10,6,.25)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}' +
    // en compu queda como siempre (con la foto, al medio); en el celu, chico y abajo
    '@media (max-width:767px){#nube-modal.lx-mc #nube-sdk-slot-modal_content>div>div>img:first-of-type,#nube-modal.lx-mc #nube-sdk-slot-modal_content>div>div>img:first-of-type+div::before{display:none!important}#nube-modal.lx-mc #nube-sdk-slot-modal_content>div>div::before{display:none!important}#nube-modal.lx-mc #nube-sdk-slot-modal_content>div>div>img:first-of-type+div{margin-top:8px!important}#nube-modal.lx-mc #nube-sdk-slot-modal_content>div>div{padding-top:18px!important;box-shadow:0 10px 40px rgba(20,10,6,.3)}#nube-modal.lx-mc .nube-modal-close{top:10px!important;right:10px!important;background:rgba(43,26,16,.08)!important;color:#2B1A10!important}#nube-modal.lx-mc .nube-modal-close svg path{stroke:#2B1A10!important}#nube-modal.lx-mc #nube-sdk-slot-modal_content{display:flex!important;flex-direction:column!important;justify-content:flex-end!important;min-height:100%!important;padding:0 0 14px!important;box-sizing:border-box}' +
    '#nube-modal.lx-mc #nube-sdk-slot-modal_content>div{height:auto!important;min-height:0!important;flex:0 0 auto!important}}' +
    // y Mercado Libre + Instagram como 2 tarjetas limpias con la letra y los colores de la tienda
    // (Poppins / Golos Text, marrón #522C1F, rojo #951019, borde dorado #EBCB7A); cada tarjeta es un link real
    '.p-trust .p-tr-ig,.p-trust .p-tr-mlimg{display:none!important}' +
    // dueño 15/12: sin el fondo crema y sin el resumen de reseñas de arriba (las reseñas ya están en el bloque de Revie)
    'html body .lelas-ficha .p-trust.p-trust,html body .p-trust.p-trust{background:none!important;border:0!important;padding:0!important;box-shadow:none!important;border-radius:0!important}' +
    '.p-trust::before,.p-trust::after{display:none!important}' +
    '.p-trust .p-tr-h,.p-trust .p-tr-score,.p-trust .p-tr-dist{display:none!important}' +
    '.p-trust .lx-q{margin-top:0!important}' +
    '.lx-q{margin-top:14px;display:flex;flex-direction:column;gap:10px}' +
    '.lx-q a{display:block;background:#fff;border:1px solid #e6e6e6!important;border-radius:12px;padding:14px;text-decoration:none!important;color:#522C1F!important;font-family:"Golos Text",sans-serif}' +
    '.lx-q .r{display:flex;align-items:center;gap:10px}' +
    '.lx-q .av{flex:0 0 44px;width:44px;height:44px;border-radius:50%;padding:2px;display:flex}' +
    '.lx-q .av i{flex:1;border-radius:50%;background:#fff center/76% no-repeat;border:2px solid #fff}' +
    '.lx-q .av.ig{background:linear-gradient(45deg,#feda75,#fa7e1e 30%,#d62976 55%,#962fbf 80%,#4f5bd5)}.lx-q .av.ml{background:#FFE600}' +
    '.lx-q .t{flex:1;min-width:0}' +
    '.lx-q .n{font:700 15px/1.2 Poppins,sans-serif;display:flex;align-items:center;gap:5px;white-space:nowrap;color:#522C1F}' +
    '.lx-q .s{font-size:12px;color:#7a5a48;margin-top:3px;white-space:nowrap}.lx-q .s b{font:700 13px Poppins,sans-serif;color:#522C1F}' +
    '.lx-q .mlb{display:inline-flex;align-items:center;height:16px;padding:0 5px;border-radius:4px;background:#FFE600;vertical-align:-3px;margin-right:4px}.lx-q .mlb img{height:10px;width:auto}' +
    '.lx-q .b{flex:0 0 auto;font:700 12.5px/1 Poppins,sans-serif;color:#fff;background:#951019;border-radius:999px;padding:9px 12px}' +
    '.lx-q .ml-x{margin-top:12px;padding-top:12px;border-top:1px solid #F3E6C4}' +
    '.lx-q .lid{display:flex;align-items:center;gap:8px;font:600 13px Poppins,sans-serif;color:#00A650}' +
    '.lx-q .th{display:flex;gap:3px;margin-top:8px}.lx-q .th i{flex:1;height:5px;border-radius:3px;background:#F1ECE4}.lx-q .th i:last-child{background:#00A650}' +
    '.lx-q .k{display:grid;grid-template-columns:1fr 1fr 1fr;margin-top:12px;text-align:center}' +
    '.lx-q .k span{font-size:11.5px;color:#7a5a48;line-height:1.3}.lx-q .k span+span{border-left:1px solid #F3E6C4}' +
    '.lx-q .k b{display:block;font:700 15px Poppins,sans-serif;color:#522C1F;margin-bottom:1px}' +
    '.lx-q a.lx-mlof{padding:0;overflow:hidden;border-color:#e6e6e6}.lx-q a.lx-mlof img{display:block;width:100%;height:auto}' +
    // dueño 15/12: la tarjeta de Instagram con la letra y los colores de la app de Instagram (como la de ML es la oficial)
    '.lx-q a.lx-igof,.lx-q a.lx-igof *{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif!important}' +
    '.lx-q a.lx-igof{padding:14px 16px}' +
    '.lx-q a.lx-igof .p{display:flex;align-items:center;gap:4px;font-size:12px;color:#737373;margin-top:2px}' +
    '.lx-q a.lx-igof .n{font-weight:600!important;font-size:15px!important;color:#000!important;letter-spacing:0}' +
    '.lx-q a.lx-igof .s{font-size:13px!important;color:#737373!important}.lx-q a.lx-igof .s b{font-weight:600!important;font-size:13px!important;color:#000!important}' +
    '.lx-q a.lx-igof .b{background:#0095F6!important;border-radius:8px!important;font-weight:600!important;font-size:14px!important;padding:8px 18px!important}';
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
  // Instagram: 172 mil seguidores (dato del dueño, 15/12).
  var ML_HASTA = Date.parse('2026-12-22T20:00:00-04:00');
  var ML_TARJETA = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-web@47f23631447f824eb3d7ffefb142cf61e0d4a933/web/img/tarjeta-ml-oficial-2026-12-15.webp';
  var ML_LOGO = 'https://http2.mlstatic.com/ui/navigation/4.5.0/mercadolibre/logo__large_plus@2x.png';
  var IG_TILDE = '<svg width="14" height="14" viewBox="0 0 40 40"><path fill="#0095F6" d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z"/></svg>';
  var ML_TILDE = '<svg width="13" height="13" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#3483FA"/><path d="M7 12.3l3.2 3.2L17 8.7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var MEDALLA = '<svg width="14" height="16" viewBox="0 0 14 16"><circle cx="7" cy="10" r="4.6" fill="none" stroke="#00A650" stroke-width="1.6"/><path d="M3.5 1h2.5l1 3.5M10.5 1H8L7 4.5" stroke="#00A650" stroke-width="1.6" fill="none"/></svg>';
  var IG_ICONO = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#737373" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="#737373" stroke="none"/></svg>';
  function redes() {
    var t = document.querySelector('.p-trust');
    if (!t || t.querySelector('.lx-q')) return;
    var img = t.querySelector('.p-tr-ig .p-ig-av img');
    var logo = img ? img.getAttribute('src') : '';
    var fondo = logo ? ' style="background-image:url(\'' + logo + '\')"' : '';
    // Mercado Libre: la tarjeta oficial del vendedor tal como sale en las publicaciones de ML (copiada el
    // 15/12: +52,9 mil seguidores, +100 productos, MercadoLíder Platinum, +5 mil ventas). Muestra el
    // Platinum, que ML protege hasta el 22/12 20 h: después de esa fecha la tarjeta se saca sola.
    var ml = Date.now() < ML_HASTA ?
      '<a class="lx-mlof" href="https://www.mercadolibre.com.ar/tienda/lelas-shoes-bags-clothes" target="_blank" rel="noopener">' +
      '<img src="' + ML_TARJETA + '" alt="Lelas en Mercado Libre: tienda oficial, MercadoLíder Platinum, +52,9 mil seguidores" width="722" height="945" loading="lazy"></a>' : '';
    var d = document.createElement('div');
    d.className = 'lx-q';
    d.innerHTML = ml +
      '<a class="lx-igof" href="https://instagram.com/lelasshoesok" target="_blank" rel="noopener">' +
      '<div class="r"><span class="av ig"><i' + fondo + '></i></span><span class="t"><span class="n">@lelasshoesok ' + IG_TILDE + '</span>' +
      '<span class="s"><b>172 mil</b> seguidores</span><span class="p">' + IG_ICONO + 'Instagram</span></span><span class="b">Seguir</span></div></a>';
    t.appendChild(d);
  }
  // Reseñas (dueño 15/12): el mismo cuadro del inicio («Ustedes son nuestro marketing»), que gira solo y
  // arranca con fotos lindas (pares enteros, bolsa LELAS), nunca un pie de cerca. Reseñas reales de Revie
  // de cada producto, textos tal cual. Reemplaza el carrusel de Wigy (.k-rh y .k-ugc dentro de .lx-w-res, donde también vive la tarjeta de ML/IG); la lista de abajo no se toca.
  var RES_IMG = 'https://media.revie.lat/tn-5617986/ME';
  var RES = /\/productos\/ceci\/?$/.test(location.pathname) ? {
    cab: '4,9/5 basado en +2.800 reseñas',
    r: [
      ['01831f286ed331fbc9713f9d16330a3a', 'Excelente el producto, 100% recomendable me encantaron 🥰', 'Laura G.'],
      ['2ead36cb668525a418c5c3a887347de3', 'Fue muy fácil realizar la compra. El combo + la opción de pago fueron accesibles. El tiempo de entrega cortísimo. Y en sí el producto aparenta ser de buenísima calidad!!! Compré para mi mamá y para mí, ambas coincidimos en que son muy muy lindas y cómodas!!!', 'Sofia R.'],
      ['69c5c9b3b5bc779c6f9cf4b884c6af5a', 'Es la primera vez que compro y la verdad me encantaron! me compre en el 2x1, las mismas sandalias en distinto color, super cómodas y con muy buena terminación. Las super recomiendo ☺️', 'Celeste R.'],
      ['b1bfa831e7ed9f2acf785da30a9e1606', 'La verdad super satisfecha con las sandalias. Me encantaron!!!', 'Itati O.'],
      ['8997c36b8ab0ab965edb1397b1350da8', 'Bueno, le pongo 5 estrellas porque la verdad la calidad del producto es excelente el envío la forma todo 10 puntos.', 'Romina C.'],
      ['d5d2e16f05a5ae715e1c96a1ce447551', 'Muy cómodas y lindas', 'Noelia M.'],
      ['c1fe823262f68b5f5fa032fea298a236', 'Es recomendable muy buen producto y llego a tiempo', 'Roberto C.']
    ]
  } : {
    cab: '4,9/5 basado en 227 reseñas',
    r: [
      ['39b29064bcfc0316e41ece5ac98e3cbb', 'Excelente producto, compré el dos por uno de las sandalias tipo franciscanas, son súper cómodas y la calidad hermosa. El envío impecable!! Sin dudas, voy a volver a comprar. Gracias. 💕', 'Gabriela T.'],
      ['f3971b290e3cfaf74c50de0fb5860072', 'Me llegaron mis birken Meli, las compré en el 2x1. El envío fue rapidísimo y las amooo! Las re recomendé con amigas y familia. Yo soy talle 38, me compré 37/38 y me quedaron justitas justitas.', 'Manuela P.'],
      ['6b136e420070017cc9719258f7be9379', 'Todavía no las usé, pero me gusta mucho el material, además que el precio es re conveniente. Espero que sean tan cómodas como lindas', 'Maria Belen M.'],
      ['7799ab72116c101e151a1a7ae1eea539', 'Excelente producto, tendría que hacer talles hasta el 42/43 para hombres, ya que me quería comprar para mí y terminé comprando para mis hijas!!!!', 'Nicolas S.'],
      ['d40ec577bc1593871c7c1cd31251a222', 'Son hermosas! Me encantaron, las recomiendo 100%', 'Mariangely H.']
    ]
  };
  var RES_CSS = '#lx-rf{padding:36px 0 26px;text-align:center;font-family:Poppins,sans-serif;background:#fff}' +
    '#lx-rf .ki{display:inline-block;background:#A40A0C;color:#fff;font-size:12.5px;font-weight:500;padding:6px 14px;border-radius:99px}' +
    '#lx-rf i.es{font-style:normal;color:#F4C64E;letter-spacing:0}' +
    '#lx-rf h3{margin:12px 0 22px!important;font-family:Poppins,sans-serif!important;font-size:29px!important;line-height:1.15!important;font-weight:700!important;letter-spacing:-.02em;color:#1a1a1a!important;text-transform:none!important}' +
    '#lx-rf h3 b{display:block;color:#A40A0C;font-weight:700}' +
    '#lx-rf .tr{display:flex;gap:15px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 17px 6px;scrollbar-width:none}#lx-rf .tr::-webkit-scrollbar{display:none}' +
    '#lx-rf .cd{flex:0 0 69%;scroll-snap-align:start;scroll-margin-left:17px;background:#F4F4F4;border-radius:16px;overflow:hidden;text-align:left}' +
    '#lx-rf .cd img{display:block!important;max-width:none!important;width:100%!important;height:200px!important;object-fit:cover}' +
    '#lx-rf .tx{padding:18px 20px 22px}#lx-rf .nm{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:15px;color:#1a1a1a}' +
    '#lx-rf .nm .es{font-size:13px}' +
    '#lx-rf .vf{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:500;letter-spacing:.03em;color:#A40A0C;margin:12px 0}' +
    '#lx-rf .vf:before{content:"";width:15px;height:15px;flex:0 0 15px;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath fill=%22%23A40A0C%22 d=%22M12 1l2.6 2.1 3.3-.4.9 3.2 3 1.5-1 3.2 1 3.2-3 1.5-.9 3.2-3.3-.4L12 23l-2.6-2.1-3.3.4-.9-3.2-3-1.5 1-3.2-1-3.2 3-1.5.9-3.2 3.3.4z%22/%3E%3Cpath fill=%22none%22 stroke=%22%23fff%22 stroke-width=%222.4%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M7.8 12.2l2.9 2.9 5.5-5.6%22/%3E%3C/svg%3E") center/contain no-repeat}' +
    '#lx-rf .tx p{margin:0;font-size:13.5px;line-height:1.65;color:#5a5a5a}' +
    '#lx-rf .pt{display:flex;justify-content:center;gap:6px;margin-top:14px}#lx-rf .pt i{width:6px;height:6px;border-radius:50%;background:#ddd;transition:all .3s}#lx-rf .pt i.on{width:18px;border-radius:3px;background:#A40A0C}' +
    '.lx-w-res .k-rh,.lx-w-res .k-ugc{display:none!important}' +
    '@media (min-width:768px){#lx-rf .tr{max-width:1240px;margin:0 auto}#lx-rf .cd{flex:0 0 300px}#lx-rf .cd img{height:260px!important}}';
  function resenas() {
    var w = document.querySelector('.lx-w-res');
    if (!w || document.getElementById('lx-rf')) return;
    var st = document.createElement('style'); st.textContent = RES_CSS; document.head.appendChild(st);
    var est = '<i class="es">★★★★★</i>';
    var s = document.createElement('section'); s.id = 'lx-rf';
    s.innerHTML = '<span class="ki">' + est + ' ' + RES.cab + '</span><h3>Ustedes son <b>nuestro marketing</b></h3><div class="tr">' +
      RES.r.map(function (r) {
        return '<div class="cd"><img src="' + RES_IMG + r[0] + '.jpg" alt="Reseña de ' + r[2] + '" loading="lazy"><div class="tx"><div class="nm"><span>' + r[2] + '</span>' + est + '</div>' +
          '<div class="vf">COMPRA VERIFICADA</div><p>' + r[1] + '</p></div></div>';
      }).join('') + '</div><div class="pt">' + RES.r.map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>';
    w.parentNode.insertBefore(s, w);
    // gira sola cada 3,5 s mientras se ve; si la clienta la toca, espera 8 s
    var tr = s.querySelector('.tr'), cds = tr.children, pts = s.querySelectorAll('.pt i'), quieto = 0, visible = false;
    function actual() { var i = Math.round(tr.scrollLeft / (cds[0].offsetWidth + 15)); return Math.min(i, cds.length - 1); }
    function marcar() { var a = actual(); for (var k = 0; k < pts.length; k++) pts[k].className = k === a ? 'on' : ''; }
    tr.addEventListener('scroll', function () { clearTimeout(tr._t); tr._t = setTimeout(marcar, 80); }, { passive: true });
    ['touchstart', 'pointerdown', 'wheel'].forEach(function (ev) { tr.addEventListener(ev, function () { quieto = Date.now() + 8000; }, { passive: true }); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(s); else visible = true;
    setInterval(function () {
      if (!visible || Date.now() < quieto || document.hidden) return;
      var fin = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4;
      var sig = fin ? 0 : actual() + 1;
      tr.scrollTo({ left: cds[sig].offsetLeft - cds[0].offsetLeft, behavior: 'smooth' });
    }, 3500);
  }
  // Lista larga de reseñas de Revie al final (dueño 15/12): queda cerrada detrás de un botón con el
  // estilo de «Leer la descripción completa» (.k-desc-btn). Al tocarlo, o las estrellas de arriba
  // (#revieList), se abre como está hoy. No se borra nada.
  var RV_TOTAL = /\/productos\/ceci\/?$/.test(location.pathname) ? '+2.800' : '227';
  function listaResenas() {
    var w = document.querySelector('[id^="revie-"][id$="-reviewsproduct"]');
    var slot = w && w.closest('.js-nubesdk-slot');
    if (!slot || slot.previousElementSibling && slot.previousElementSibling.classList.contains('lx-rv-b')) return;
    if (!document.getElementById('lx-rv-css')) {
      var st = document.createElement('style'); st.id = 'lx-rv-css';
      st.textContent = '.lx-rv-cerr{display:none!important}.lx-rv-b{display:block!important;width:calc(100% - 32px)!important;max-width:420px!important;margin:8px auto 4px!important;height:48px;cursor:pointer}' +
        '.lx-rv-b:after{content:"";display:inline-block;width:7px;height:7px;margin:0 0 3px 10px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg)}' +
        '.lx-rv-b.ab:after{transform:rotate(-135deg);margin-bottom:-1px}';
      document.head.appendChild(st);
    }
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'k-desc-btn lx-rv-b';
    var txt = 'Ver las ' + RV_TOTAL + ' reseñas';
    b.textContent = txt;
    slot.classList.add('lx-rv-cerr');
    slot.parentNode.insertBefore(b, slot);
    function abrir(si) {
      slot.classList.toggle('lx-rv-cerr', !si);
      b.classList.toggle('ab', si);
      b.textContent = si ? 'Ocultar reseñas' : txt;
    }
    b.addEventListener('click', function () { abrir(slot.classList.contains('lx-rv-cerr')); });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a[href="#revieList"]')) abrir(true);
    }, true);
  }
  // «Cuidados» y «Tu compra, protegida» (dueño 15/12): dejan de ser bloques abiertos y pasan a ser
  // preguntas de las frecuentes (.k-acc), con el mismo texto. «Devoluciones / Compra segura» de
  // Tiendanube se suma a la misma pregunta. Cuidados solo existe en la descripción de Ceci.
  var ICO_CUI = '<i><svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"></path></svg></i>';
  var ICO_SEG = '<i><svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path><path d="M8.5 12l2.5 2.5 4.5-5"></path></svg></i>';
  function preguntasExtra() {
    var acc = document.querySelector('.k-acc');
    if (!acc || acc.querySelector('.lx-qx')) return;
    var desc = document.querySelector('.js-product-description');
    function bloque(nombre) {
      if (!desc) return null;
      var c = [].filter.call(desc.childNodes, function (x) { return x.nodeType === 8 && x.textContent.trim() === nombre; })[0];
      while (c && c.nodeType !== 1) c = c.nextSibling;
      return c;
    }
    var cui = bloque('CUIDADOS'), tru = bloque('TRUST');
    var html = '';
    if (cui) {
      var items = [].map.call(cui.querySelectorAll('strong'), function (s) {
        var d = s.nextElementSibling; return '<li><b>' + s.textContent.trim() + ':</b> ' + (d ? d.textContent.trim() : '') + '</li>';
      }).join('');
      html += '<details class="lx-qx"><summary>' + ICO_CUI + '¿Cómo las cuido?</summary><div class="k-acc-b"><ul style="margin:0;padding-left:18px">' + items + '</ul></div></details>';
      cui.style.setProperty('display', 'none', 'important');
    }
    html += '<details class="lx-qx"><summary>' + ICO_SEG + '¿Es segura la compra?</summary><div class="k-acc-b">Sí. Tus datos están protegidos en todo momento. ' +
      'Tenés devoluciones hasta 10 días corridos después de tu compra y cambio de talle dentro de los 10 días de recibido.</div></details>';
    if (tru) tru.style.setProperty('display', 'none', 'important');
    var pi = document.getElementById('ns-block-purchase_info');
    if (pi) pi.style.setProperty('display', 'none', 'important');
    acc.insertAdjacentHTML('beforeend', html);
  }
  function dosPorUno() {
    var b = document.querySelector('.lx2-how');
    if (!b || b.querySelector('.lx2-r')) return;
    b.classList.add('lx-dx', 'lx2-c'); // ojo: «lx2-n» ya es el circulito de cada paso
    var r = document.createElement('div');
    r.className = 'lx2-r';
    r.innerHTML = '<div class="lx2-sello">2x1</div><div class="lx2-tx"><div class="lx2-t1">Llevás 2, pagás 1</div>' +
      '<div class="lx2-t2">Agregá 2 pares al carrito, pueden ser modelos distintos. Pagás solo el más caro.</div></div>';
    var bt = document.createElement('button');
    bt.type = 'button';
    bt.className = 'lx2-cf';
    bt.innerHTML = '<span>¿Cómo funciona?</span><i></i>';
    bt.addEventListener('click', function () {
      var c = b.classList.toggle('lx2-c');
      bt.firstChild.textContent = c ? '¿Cómo funciona?' : 'Ocultar';
    });
    b.insertBefore(bt, b.firstChild);
    b.insertBefore(r, bt);
    // entra subiendo la primera vez que se ve
    if (window.IntersectionObserver) {
      b.classList.add('lx-ent');
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { b.classList.add('lx-vis'); io.disconnect(); }
      }, { threshold: 0.3 });
      io.observe(b);
    }
  }
  var n = 0, iv = setInterval(function () {
    dosPorUno();
    resenas();
    listaResenas();
    preguntasExtra();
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
  setTimeout(resenas, 15000);
  setTimeout(listaResenas, 15000);
  setTimeout(preguntasExtra, 15000);
  setTimeout(dosPorUno, 15000);
  // la lista de similares puede llegar tarde: se revisa al bajar, como mucho una vez por segundo
  var ultSim = 0;
  window.addEventListener('scroll', function () {
    var t = Date.now();
    if (t - ultSim < 1000) return;
    ultSim = t;
    similares();
    redes();
    resenas();
    listaResenas();
    preguntasExtra();
  }, { passive: true });
  // Las preguntas se arman al abrirlas o más tarde: seguir mirando sin gastar
  document.addEventListener('toggle', function () { setTimeout(sinPlazo, 50); }, true);
  setTimeout(sinPlazo, 15000);
})();
