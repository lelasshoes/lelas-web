/* Lelas - «Web limpia» (VISTA PREVIA 16/12, sin publicar).
   Sale de OUTPUTS/2026-12-16-ux-ui-ficha-referencias.md (rhode, Bombas, Allbirds, Birkenstock, Havaianas).
   Ficha Ceci / Birken Meli:
     - una sola letra (Poppins) y paleta corta (marrón, gris, rojo de marca)
     - saca la barra de «OFERTA NAVIDEÑA» que tapa el título, el reloj de la ficha, «Último stock disponible»,
       los avisos «Compra verificada» y el bloque de urgencia (lx-fomo)  → decisión del dueño, se puede volver
     - precio en una caja sin bordes de colores; línea gris de envío gratis abajo del botón
   Carrito (todas las páginas):
     - saca la línea rota «-% $0,00»
     - precios sin centavos
     - la bolsa de regalo a $1.990 no aparece mientras está la oferta del 3.º par (que ya la trae gratis)
     - «Te faltan $X para envío gratis» junto al total (desde $150.000) */
(function () {
  if (window.__lxLimpia) return; window.__lxLimpia = true;
  var ENVIO = 150000;
  var esFicha = /\/productos\/(ceci|birken-meli)\//.test(location.pathname);
  var M = '#2B1A10', G = '#6B5B50', R = '#9F1620', B = '#EFE7E0';

  var css = ''
    /* carrito (siempre) */
    + '.lx-limpia .cart-item-subtotal>*:not(.js-cart-item-subtotal).lx-cero{display:none!important}'
    + '.lx-limpia .lxb-oferta ~ .cart-row #nube-sdk-slot-after_cart_summary{display:none!important}'
    + '.lx-falta{font-size:12.5px;color:' + G + ';margin:6px 0 2px;text-align:right}'
    + '.lx-falta b{color:' + M + '}'
    + '.lx-falta i{display:block;height:4px;border-radius:4px;background:' + B + ';margin:5px 0 0;overflow:hidden}'
    + '.lx-falta i u{display:block;height:100%;background:' + R + ';text-decoration:none}';

  if (esFicha) css += ''
    + 'body.lx-limpia .lelas-ficha, body.lx-limpia .lelas-ficha *:not(svg):not(path):not(use):not([class*="icon"]){font-family:Poppins,system-ui,sans-serif!important}'
    + 'body.lx-limpia #lelas-timer-mini, body.lx-limpia #lelas-timer-black, body.lx-limpia #lelasSocialProof,'
    + 'body.lx-limpia #lx-fomo, body.lx-limpia .lelas-ficha .k-tag{display:none!important}'
    + 'body.lx-limpia .lelas-ficha .js-price-container{margin-bottom:14px!important}'
    + 'body.lx-limpia .lelas-ficha .js-product-form, body.lx-limpia .lelas-ficha .js-product-variants{margin-top:0!important;padding-top:0!important}'
    + 'body.lx-limpia .lelas-ficha .js-price-container{border:0!important;background:#FAF7F4!important;border-radius:12px!important;box-shadow:none!important;padding:12px 14px!important}'
    + 'body.lx-limpia .lelas-ficha .lx2-two, body.lx-limpia .lelas-ficha .lx2-two *{color:' + M + '!important}'
    + 'body.lx-limpia .lelas-ficha .lx2-two b, body.lx-limpia .lelas-ficha .lx2-two strong{color:' + R + '!important}'
    + 'body.lx-limpia .lelas-ficha .product-price-main, body.lx-limpia .lelas-ficha .product-price-main *{color:' + M + '!important}'
    + 'body.lx-limpia .lelas-ficha .k-inst, body.lx-limpia .lelas-ficha .k-inst *{color:' + G + '!important}'
    + 'body.lx-limpia .lelas-ficha .lx-sold, body.lx-limpia .lelas-ficha .lx-rating{color:' + G + '!important}'
    + 'body.lx-limpia .lelas-ficha .product-detail-variants label, body.lx-limpia .lelas-ficha .form-label{color:' + M + '!important;font-weight:600!important}'
    + 'body.lx-limpia .lelas-ficha .p-perks *, body.lx-limpia .lelas-ficha .p-cmp *, body.lx-limpia .lelas-ficha .lx2-guia *, body.lx-limpia .lelas-ficha .k-acc *{color:' + M + '!important}'
    + 'body.lx-limpia .lelas-ficha .p-perks, body.lx-limpia .lelas-ficha .p-cmp, body.lx-limpia .lelas-ficha .lx2-guia, body.lx-limpia .lelas-ficha .p-look{border-color:' + B + '!important;box-shadow:none!important}'
    + 'body.lx-limpia .lelas-ficha .js-addtocart:not(.js-addtocart-placeholder){background:' + R + '!important;border-radius:12px!important;font-weight:600!important;letter-spacing:0!important;background-image:none!important}'
    + 'body.lx-limpia .lelas-ficha .product-actions svg, body.lx-limpia .lelas-ficha .product-actions .icon-inline{display:none!important}'
    + '.lx-envl{font-size:12px;color:' + G + ';text-align:center;margin:8px 0 4px}';

  var st = document.createElement('style'); st.id = 'lx-limpia-css'; st.textContent = css; document.head.appendChild(st);
  document.documentElement.classList.add('lx-limpia'); document.body.classList.add('lx-limpia');

  function plata(x) { return '$' + Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function num(t) { var m = String(t).match(/\$\s?([\d.]+)(,\d+)?/); return m ? parseFloat(m[1].replace(/\./g, '') + (m[2] ? '.' + m[2].slice(1) : '')) : NaN; }

  /* carrito */
  function sinCentavos(root) {
    if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (/\$\s?[\d.]+,\d{2}/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\$\s?([\d.]+),(\d{2})/g, function (m0, e, c) { return plata(parseFloat(e.replace(/\./g, '') + '.' + c)); });
    }
  }
  function carrito() {
    if (esFicha) sinCentavos(document.querySelector('.product-shipping-wrapper'));
    var form = document.querySelector('.js-ajax-cart-list'); if (!form) return;
    var modal = form.closest('form') || document;
    sinCentavos(modal);
    /* «-% $0,00» */
    [].forEach.call(modal.querySelectorAll('.cart-item-subtotal > *:not(.js-cart-item-subtotal)'), function (x) {
      if (/\$\s?0([.,]0+)?\s*$/.test(x.textContent.trim())) x.classList.add('lx-cero');
    });
    /* te faltan $X */
    var tot = modal.querySelector('.js-cart-total-container'); if (!tot) return;
    var sub = num((modal.querySelector('.js-cart-subtotal') || {}).textContent || ''), desc = 0;
    [].forEach.call(modal.querySelectorAll('.total-promotions-row'), function (r) { var v = num(r.textContent); if (!isNaN(v)) desc += v; });
    if (isNaN(sub)) return;
    var base = sub - desc, falta = ENVIO - base, box = modal.querySelector('.lx-falta');
    if (!box) { box = document.createElement('div'); box.className = 'lx-falta'; tot.parentNode.insertBefore(box, tot.nextSibling); }
    box.innerHTML = falta > 0
      ? 'Te faltan <b>' + plata(falta) + '</b> para el envío gratis<i><u style="width:' + Math.max(4, Math.min(100, base / ENVIO * 100)) + '%"></u></i>'
      : '<b>Tenés envío gratis</b><i><u style="width:100%"></u></i>';
  }
  var pend = null;
  var obs = new MutationObserver(function () { if (pend) return; pend = setTimeout(function () { pend = null; obs.disconnect(); carrito(); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); }, 120); });
  obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  carrito();

  /* ficha: línea de envío abajo del botón */
  if (esFicha) {
    var t = 0, iv = setInterval(function () {
      var acc = document.querySelector('form.js-product-form .product-actions');
      if (acc && !document.querySelector('.lx-envl')) {
        var p = document.createElement('p'); p.className = 'lx-envl'; p.textContent = 'Envío gratis desde $150.000 · 3 cuotas sin interés';
        acc.parentNode.insertBefore(p, acc.nextSibling); clearInterval(iv);
      }
      if (++t > 60) clearInterval(iv);
    }, 150);
  }
})();
