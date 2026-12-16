/* 16/12 (dueño): descuento por transferencia pasa de 10% a 20%. 16/12 tarde: «Total con transferencia» en rojo también en el último paso del pago + cartel chico en ficha. */

/* 14/12 (dueño): carrito y checkout muestran PRIMERO el total por transferencia, mismo diseño y lugar de Tiendanube. */
(function () {
  if (window.__lxTransf) return; window.__lxTransf = 1;
  var css = document.createElement('style'); css.id = 'lx-transf-css';
  css.textContent = '.lx-tf-hide{display:none!important}' +
    'html.lx-ck-on .summary-container .summary-total:not(.lx-ck-b){display:none!important}' +
    'html.lx-ck-on tr:has(> td > span[test-id=cart-total-price]){display:none!important}' +
    'tr.lx-ck-total td{color:#c8102e!important;font-weight:700!important;white-space:normal!important}' +
    '.table-subtotal tr.lx-ck-total td{font-size:16px!important}' +
    'tr.lx-ck-det td{font-size:13px!important;font-weight:400!important;padding-top:2px!important;color:#666!important}' +
    'tr.lx-ck-card td{font-size:13px!important;font-weight:400!important;padding-top:2px!important;color:#666!important}';
  (document.head || document.documentElement).appendChild(css);
  var num = function (t) { return +String(t || '').replace(/[^\d,]/g, '').replace(',', '.'); };
  var fmt = function (n) { return '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };

  function carrito() {
    [].forEach.call(document.querySelectorAll('.js-cart-total-container'), function (c) {
      var row = c.querySelector('.cart-totals-total:not(.lx-sw-row)'), info = c.querySelector('.js-payment-discount-price-cart-container'),
          tr = c.querySelector('.js-payment-discount-price-cart'), tt = c.querySelector('.js-cart-total'),
          r2 = c.querySelector('.lx-sw-row'), i2 = c.querySelector('.lx-sw-info');
      var tv = tr ? tr.textContent.replace(/\s+/g, ' ').replace('$ ', '$').trim() : '', cv = tt ? tt.textContent.trim() : '';
      if (!row || !info || !/\d/.test(tv) || !/\d/.test(cv) || num(tv) >= num(cv)) {
        if (r2) { r2.parentNode.removeChild(r2); } if (i2) { i2.parentNode.removeChild(i2); }
        if (row) row.classList.remove('lx-tf-hide'); if (info) info.classList.remove('lx-tf-hide'); return;
      }
      if (!r2) {
        r2 = document.createElement('div'); r2.className = 'cart-totals-row cart-totals-total lx-sw-row';
        i2 = document.createElement('div'); i2.className = 'payment-discount-price-cart-container cart-totals-payment-info lx-sw-info';
        row.parentNode.insertBefore(r2, row); row.parentNode.insertBefore(i2, row);
      }
      row.classList.add('lx-tf-hide'); info.classList.add('lx-tf-hide');
      var h1 = '<span>Transferencia:</span><span>' + tv + '</span>', h2 = '<span>O ' + cv + ' con tarjeta</span>';
      if (r2.innerHTML !== h1) r2.innerHTML = h1; if (i2.innerHTML !== h2) i2.innerHTML = h2;
    });
  }

  function limpiarCheckout() {
    document.documentElement.classList.remove('lx-ck-on');
    [].forEach.call(document.querySelectorAll('.lx-ck-b, .lx-ck-total, .lx-ck-det, .lx-ck-card'), function (e) { e.parentNode && e.parentNode.removeChild(e); });
  }
  function checkout() {
    if (!/\/checkout\/v3\/(start|next)\//.test(location.pathname)) { limpiarCheckout(); return; }
    var tot = document.querySelector('span[test-id=cart-total-price]'); if (!tot) { limpiarCheckout(); return; }
    var tabla = tot.closest('.table-subtotal') || tot.closest('.summary-details') || tot.closest('.summary') || tot.closest('table'); if (!tabla) return;
    var sub = 0, desc = 0, pago = 0, envio = 0;
    [].forEach.call(tabla.querySelectorAll('tr'), function (r) {
      if (/lx-ck-/.test(r.className)) return;
      var t = r.textContent.replace(/\s+/g, ' ');
      if (/transferencia|medio de pago|forma de pago|descuento por pago/i.test(t)) { pago = 1; return; }
      if (/^\s*Subtotal/i.test(t)) sub = num(t.replace(/^[^$]*/, ''));
      else if (/Costo de env/i.test(t)) envio = /gratis/i.test(t) ? 0 : num(t.replace(/^[^$]*/, ''));
      else if (/-\s*\$/.test(t) && !/Total/.test(t)) desc += num(t.replace(/^[^$]*/, ''));
    });
    var v = num(tot.textContent), prod = sub - desc;
    if (pago) { limpiarCheckout(); return; }
    if (!(v > 0 && prod > 0 && prod <= v + 1)) { limpiarCheckout(); return; }
    var tv = fmt(Math.round((v - prod * 0.2) * 100) / 100), cv = fmt(v);
    document.documentElement.classList.add('lx-ck-on');
    [].forEach.call(document.querySelectorAll('.summary-container .summary-total:not(.lx-ck-b)'), function (b) {
      var n = b.nextElementSibling;
      if (!n || !n.classList.contains('lx-ck-b')) { n = document.createElement('span'); n.className = 'summary-total lx-ck-b'; b.parentNode.insertBefore(n, b.nextSibling); }
      if (n.textContent !== tv) n.textContent = tv;
    });
    [].forEach.call(document.querySelectorAll('span[test-id=cart-total-price]'), function (s) {
      var row = s.closest('tr'); if (!row) return;
      var cr0 = row.previousElementSibling, a = row.parentNode.querySelector('.lx-ck-total');
      if (!a || !cr0 || !cr0.classList.contains('lx-ck-card')) {
        [].forEach.call(row.parentNode.querySelectorAll('.lx-ck-total, .lx-ck-det, .lx-ck-card'), function (e) { e.parentNode.removeChild(e); });
        a = document.createElement('tr'); a.className = 'lx-ck-total';
        a.innerHTML = '<td class="p-top-half table-price">Total con transferencia</td><td class="text-right p-top-half text-semi-bold"><span></span></td>';
        row.parentNode.insertBefore(a, row);
        var b = document.createElement('tr'); b.className = 'lx-ck-card';
        b.innerHTML = '<td class="table-price">O con tarjeta</td><td class="text-right"></td>';
        row.parentNode.insertBefore(b, row);
      }
      var sp = a.querySelector('span'); if (sp.textContent !== tv) sp.textContent = tv;
      var cr = row.previousElementSibling, cd = cr.children[1]; if (cd.textContent !== cv) cd.textContent = cv;
      var det = row.parentNode.querySelector('.lx-ck-det');
      if (/\/next\//.test(location.pathname)) {
        if (!det) { det = document.createElement('tr'); det.className = 'lx-ck-det'; det.innerHTML = '<td colspan="2"></td>'; row.parentNode.insertBefore(det, cr); }
        var f0 = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
        var dt = 'Productos ' + f0(prod * 0.8) + (envio ? ' + envío ' + f0(envio) : ' · envío gratis'); if (det.firstChild.textContent !== dt) det.firstChild.textContent = dt;
      } else if (det) det.parentNode.removeChild(det);
    });
  }

  var t = null;
  function correr() { try { carrito(); } catch (e) {} try { checkout(); } catch (e) {} }
  function arrancar() {
    correr();
    new MutationObserver(function (m) {
      for (var i = 0; i < m.length; i++) { var n = m[i].target; if (n && n.closest && n.closest('.lx-sw-row,.lx-sw-info,.lx-ck-b,.lx-ck-total,.lx-ck-det,.lx-ck-card')) continue; clearTimeout(t); t = setTimeout(correr, 80); return; }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-component-value', 'data-priceraw-without-shipping'] });
  }
  if (document.body) arrancar(); else document.addEventListener('DOMContentLoaded', arrancar);
})();

/* 16/12 (dueño): cartel chico «🔥 20% OFF con transferencia» arriba del precio VISIBLE de la ficha (antes caía en una copia oculta). */
(function () {
  function poner() {
    var v = [].filter.call(document.querySelectorAll('.lx2-two'), function (e) { return e.offsetParent !== null; })[0];
    if (!v) return;
    var b = document.getElementById('lx-sd20');
    if (!b) {
      b = document.createElement('div'); b.id = 'lx-sd20'; b.style.margin = '0 0 8px';
      b.innerHTML = '<span style="display:inline-block;white-space:nowrap;background:#c8102e;color:#fff;font-weight:800;font-size:13px;line-height:1.2;padding:5px 10px;border-radius:4px">🔥 20% OFF con transferencia</span>';
    }
    if (b.nextElementSibling !== v) v.parentNode.insertBefore(b, v);
  }
  var n = 0;
  (function intento() { try { poner(); } catch (e) {} if (++n < 80) setTimeout(intento, 250); })();
})();

/* 16/12: textos viejos de otras etiquetas (ficha y ayuda) que decían 10% por transferencia → 20%. */
(function () {
  var R = [[/^\s*10% off\s*$/i, '20% off'], [/10% de descuento por transferencia/g, '20% de descuento por transferencia'], [/transferencia \(10% off\)/g, 'transferencia (20% off)'], [/\+?10% OFF en transferencia/gi, '+20% OFF en transferencia'], [/10% OFF por transferencia/gi, '20% OFF por transferencia'], [/transferencia con 10% OFF/gi, 'transferencia con 20% OFF'], [/10% de descuento/g, '20% de descuento'], [/2 pares por \$74\.988/g, '2 pares por $59.990'], [/\$37\.494 c\/u/g, '$29.995 c/u'], [/3 cuotas sin interés de \$22\.218/g, '20% OFF por transferencia'], [/\$22\.218/g, '$24.996']];
  function arreglar(raiz) {
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var p = n.parentNode; if (!p || /SCRIPT|STYLE/.test(p.nodeName)) continue;
      var v = n.nodeValue; if (v.indexOf('10%') < 0 && v.indexOf('74.988') < 0 && v.indexOf('37.494') < 0 && v.indexOf('22.218') < 0) continue;
      for (var i = 0; i < R.length; i++) v = v.replace(R[i][0], R[i][1]);
      if (v !== n.nodeValue) n.nodeValue = v;
    }
  }
  var arr = function () { arreglar(document.body); };
  if (document.body) arr(); else document.addEventListener('DOMContentLoaded', arr);
  var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(arr, 120); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();

/* 16/12 noche: colores normales de Tiendanube (sin rojo), pidió el dueño.
   16/12 (dueño): en el carrito TODOS los precios se muestran con transferencia (-20%):
   cada par, subtotal, 2x1, aviso «¡Agregado al carrito!» y total arriba en rojo.
   La tarjeta queda solo en chico, al lado del total. «Que siempre incite a pagar en transferencia». */
(function () {
  if (window.__lxTfLineas) return; window.__lxTfLineas = 1;
  var ROJO = '#c8102e';
  var num = function (t) { return +String(t || '').replace(/[^\d,]/g, '').replace(',', '.'); };
  var fmt = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var css = document.createElement('style');
  css.textContent = '.lx-tfh{display:none!important}' +
    '.lx-tfm{white-space:nowrap}' +
    '.lx-tfm small{display:block;font-size:11px;font-weight:500;color:#666;text-align:right}';
  (document.head || document.documentElement).appendChild(css);

  /* pone al lado de «el» un precio con -20% y esconde el original */
  function espejo(el, opts) {
    if (!el) return;
    var v = num(el.textContent); var m = el.nextElementSibling;
    if (!(v > 0)) { el.classList.remove('lx-tfh'); if (m && m.classList.contains('lx-tfm')) m.parentNode.removeChild(m); return; }
    if (!m || !m.classList.contains('lx-tfm')) { m = document.createElement(el.tagName === 'DIV' ? 'div' : 'span'); m.className = 'lx-tfm'; el.parentNode.insertBefore(m, el.nextSibling); }
    el.classList.add('lx-tfh');
    var h = (opts && opts.neg ? '-' : '') + fmt(v * 0.8) + (opts && opts.leyenda ? '<small>con transferencia</small>' : '');
    if (m.innerHTML !== h) m.innerHTML = h;
  }

  function correr() {
    /* cada par del carrito */
    [].forEach.call(document.querySelectorAll('.js-cart-item-subtotal'), function (e) { espejo(e, { leyenda: true }); });
    /* «-% $0,00» tachado que queda feo */
    [].forEach.call(document.querySelectorAll('.js-cart-item-subtotal-compare-price-container'), function (c) {
      if (!(num(c.textContent) > 0)) { c.classList.add('lx-tfh'); var p = c.previousElementSibling; if (p && /^\s*-?%\s*$/.test(p.textContent)) p.classList.add('lx-tfh'); }
    });
    /* subtotal y 2x1 */
    [].forEach.call(document.querySelectorAll('.js-cart-subtotal'), function (e) { espejo(e); });
    [].forEach.call(document.querySelectorAll('.cart-promotion-number'), function (e) { espejo(e, { neg: true }); });
    /* aviso «¡Agregado al carrito!» */
    [].forEach.call(document.querySelectorAll('.js-cart-notification-item-price-private'), function (e) { espejo(e, { leyenda: true }); });
    /* total con transferencia en rojo, apenas termina el subtotal */
    [].forEach.call(document.querySelectorAll('.cart-subtotals-container'), function (sc) {
      var box = sc.closest('.js-visible-on-cart-filled') || sc.parentElement;
      var tc = box && box.querySelector('.js-cart-total-container'); if (!tc) return;
      var tr = tc.querySelector('.js-payment-discount-price-cart'), tt = tc.querySelector('.js-cart-total');
      var tv = tr ? num(tr.textContent) : 0, cv = tt ? num(tt.textContent) : 0;
      var e = sc.nextElementSibling;
      if (!e || !e.classList.contains('lx-tf-top')) { e = document.createElement('div'); e.className = 'lx-tf-top'; e.style.margin = '6px 0 4px'; sc.parentNode.insertBefore(e, sc.nextSibling); }
      var h = (tv > 0 && cv > tv) ? '<div style="display:flex;justify-content:space-between;font-weight:700;font-size:17px"><span>Total con transferencia:</span><span>' + fmt(tv) + '</span></div><div style="text-align:right;font-size:13px;color:#666">O ' + fmt(cv) + ' con tarjeta</div>' : '';
      if (e.innerHTML !== h) e.innerHTML = h;
    });
  }

  var t;
  function arrancar() {
    correr();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { var n = ms[i].target; if (n && n.closest && n.closest('.lx-tfm,.lx-tf-top')) continue; clearTimeout(t); t = setTimeout(correr, 60); return; }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) arrancar(); else document.addEventListener('DOMContentLoaded', arrancar);
})();
