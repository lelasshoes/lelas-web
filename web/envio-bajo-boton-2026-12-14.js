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
    '.p-look .lx-gratis{color:#951019;font-weight:800}.p-look .lx-gratis s{color:#999;font-weight:500;margin-right:5px}';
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
  var n = 0, iv = setInterval(function () {
    sinPlazo();
    acomodar();
    lookGratis();
    if (++n > 40) clearInterval(iv); // 10 s: otros scripts de la ficha se acomodan en ese rato
  }, 250);
  setTimeout(lookGratis, 15000);
  // Las preguntas se arman al abrirlas o más tarde: seguir mirando sin gastar
  document.addEventListener('toggle', function () { setTimeout(sinPlazo, 50); }, true);
  setTimeout(sinPlazo, 15000);
})();
