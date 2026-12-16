/* 16/12 (dueño): en el carrito TODOS los precios se muestran con transferencia (-20%):
   cada par, subtotal, 2x1, aviso «¡Agregado al carrito!» y total arriba en rojo.
   La tarjeta queda solo en chico, al lado del total. «Que siempre incite a pagar en transferencia». */
(function () {
  if (window.__lxTfLineas) return; window.__lxTfLineas = 1;
  var ROJO = '#c8102e';
  var num = function (t) { return +String(t || '').replace(/[^\d,]/g, '').replace(',', '.'); };
  var fmt = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var css = document.createElement('style');
  css.textContent = '.lx-tfh{display:none!important}' +
    '.lx-tfm{color:' + ROJO + ';font-weight:700;white-space:nowrap}' +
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
      var h = (tv > 0 && cv > tv) ? '<div style="display:flex;justify-content:space-between;color:' + ROJO + ';font-weight:800;font-size:17px"><span>Total con transferencia:</span><span>' + fmt(tv) + '</span></div><div style="text-align:right;font-size:13px;color:#666">O ' + fmt(cv) + ' con tarjeta</div>' : '';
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
