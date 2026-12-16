/* 16/12 v3: total con transferencia en rojo; cartel tranqui en ficha «🔥 20% OFF con transferencia».
   16/12 v2: el dueño no quiere franjas rojas; solo «Total con transferencia» en el pago.
   16/12 VISTA PREVIA (no publicado): 20% por transferencia «wow».
   1) Ficha Ceci/Meli: franja roja grande arriba del precio.
   2) Carrito: franja roja arriba de los totales.
   3) Pago (paso 2 «next»): total grande = transferencia (con envío), tarjeta chica abajo,
      y franja roja arriba de «Medio de pago» con lo que paga por transferencia. */
(function () {
  if (window.__lxWow) return; window.__lxWow = 1;
  var ROJO = '#c8102e';
  var num = function (t) { return +String(t || '').replace(/[^\d,]/g, '').replace(',', '.'); };
  var fmt = function (n) { return '$' + Math.round(n).toLocaleString('es-AR'); };
  var css = document.createElement('style');
  css.textContent =
    '.lxw-band{background:' + ROJO + ';color:#fff;border-radius:10px;padding:12px 14px;margin:0 0 12px;box-shadow:0 4px 14px rgba(200,16,46,.28);font-family:inherit;text-align:left;animation:lxwPulse 2.4s ease-in-out infinite}' +
    '.lxw-band b{display:block;font-size:17px;font-weight:900;letter-spacing:.2px;line-height:1.15}' +
    '.lxw-band span{display:block;font-size:13px;font-weight:600;opacity:.95;margin-top:3px}' +
    '.lxw-band .lxw-pct{float:right;background:#fff;color:' + ROJO + ';font-weight:900;font-size:18px;border-radius:8px;padding:4px 8px;margin:-2px 0 0 10px}' +
    '@keyframes lxwPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.015)}}' +
    'html.lxw-ck tr:has(> td > span[test-id=cart-total-price]){display:none!important}' +
    'tr.lxw-tt td{font-size:inherit;font-weight:700!important;color:' + ROJO + '!important;padding-top:8px!important}' +
    'tr.lxw-tc td,tr.lxw-te td{font-size:13px!important;font-weight:400!important;color:#666!important;padding-top:2px!important}';
  (document.head || document.documentElement).appendChild(css);

  function banda(id, titulo, sub) {
    var d = document.createElement('div'); d.id = id; d.className = 'lxw-band';
    d.innerHTML = '<div class="lxw-pct">-20%</div><b>' + titulo + '</b>' + (sub ? '<span>' + sub + '</span>' : '');
    return d;
  }

  function ficha() {
    var t = document.querySelector('.lx2-two'); if (!t) return;
    var viejo = document.getElementById('lx-sd20'); if (viejo) viejo.style.display = 'none';
    if (document.getElementById('lxw-ficha')) return;
    var caja = t.parentNode;
    var tar = (document.querySelector('#single-product .js-price-display') || {}).textContent || '';
    caja.parentNode.insertBefore(banda('lxw-ficha', '🔥 SÚPER DESCUENTO pagando con transferencia', '2 pares por $59.990 · con tarjeta ' + (tar.trim() || '$74.988')), caja);
  }

  function carrito() {
    var c = document.querySelector('.js-cart-total-container'); if (!c || document.getElementById('lxw-cart')) return;
    var tv = (document.querySelector('.js-payment-discount-price-cart') || {}).textContent || '';
    c.parentNode.insertBefore(banda('lxw-cart', '🔥 20% OFF pagando con transferencia', tv ? 'Por transferencia pagás ' + tv.replace(/\s+/g, ' ').trim() : ''), c);
  }

  function pago() {
    if (!/\/checkout\/v3\/next\//.test(location.pathname)) return;
    var tot = document.querySelector('span[test-id=cart-total-price]'); if (!tot) return;
    var tabla = tot.closest('.table-subtotal') || tot.closest('.summary-details') || tot.closest('table'); if (!tabla) return;
    var sub = 0, desc = 0, envio = 0, pagoSel = 0;
    [].forEach.call(tabla.querySelectorAll('tr'), function (r) {
      if (/lxw-/.test(r.className)) return;
      var t = r.textContent.replace(/\s+/g, ' ');
      if (/transferencia|medio de pago|descuento por pago/i.test(t)) { pagoSel = 1; return; }
      if (/^\s*Subtotal/i.test(t)) sub = num(t.replace(/^[^$]*/, ''));
      else if (/Costo de env/i.test(t)) envio = /gratis/i.test(t) ? 0 : num(t.replace(/^[^$]*/, ''));
      else if (/-\s*\$/.test(t) && !/Total/.test(t)) desc += num(t.replace(/^[^$]*/, ''));
    });
    var v = num(tot.textContent), prod = sub - desc;
    if (pagoSel || !(v > 0 && prod > 0)) return;
    var tv = v - prod * 0.2;
    document.documentElement.classList.add('lxw-ck');
    var row = tot.closest('tr');
    if (!tabla.querySelector('.lxw-tt')) {
      var a = document.createElement('tr'); a.className = 'lxw-tt';
      a.innerHTML = '<td>Total con transferencia</td><td class="text-right"></td>';
      var e = document.createElement('tr'); e.className = 'lxw-te'; e.innerHTML = '<td colspan="2"></td>';
      var b = document.createElement('tr'); b.className = 'lxw-tc'; b.innerHTML = '<td>O con tarjeta</td><td class="text-right"></td>';
      row.parentNode.insertBefore(a, row); row.parentNode.insertBefore(e, row); row.parentNode.insertBefore(b, row);
    }
    tabla.querySelector('.lxw-tt td+td').textContent = fmt(tv);
    tabla.querySelector('.lxw-te td').textContent = '2 pares ' + fmt(prod * 0.8) + (envio ? ' + envío ' + fmt(envio) : ' · envío gratis');
    tabla.querySelector('.lxw-tc td+td').textContent = fmt(v);
    if (false) {
      var h = [].filter.call(document.querySelectorAll('h1,h2,h3,h4,div,span,p'), function (x) { return x.childElementCount === 0 && /^\s*Medio de pago\s*$/.test(x.textContent); })[0];
      var box = h && (h.closest('.box, .panel, section, form') || h.parentNode);
      if (box) box.parentNode.insertBefore(banda('lxw-pago', '🔥 Elegí Transferencia bancaria: 20% OFF', 'Pagás ' + fmt(tv) + ' en vez de ' + fmt(v) + (envio ? ' (envío incluido)' : '')), box);
    } else {
      document.querySelector('#lxw-pago span').textContent = 'Pagás ' + fmt(tv) + ' en vez de ' + fmt(v) + (envio ? ' (envío incluido)' : '');
    }
  }

  var tm;
  function cartelito() {
    var v = [].filter.call(document.querySelectorAll('.lx2-two'), function (e) { return e.offsetParent !== null; })[0];
    if (!v) return;
    var b = document.getElementById('lx-sd20');
    if (!b) { b = document.createElement('div'); b.id = 'lx-sd20'; b.style.margin = '0 0 8px';
      b.innerHTML = '<span style="display:inline-block;white-space:nowrap;background:#c8102e;color:#fff;font-weight:800;font-size:13px;line-height:1.2;padding:5px 10px;border-radius:4px"></span>'; }
    if (b.nextElementSibling !== v) v.parentNode.insertBefore(b, v);
    var sp = b.querySelector('span'), t = '🔥 20% OFF con transferencia'; if (sp.textContent !== t) sp.textContent = t;
  }
  function correr() { try { pago(); } catch (e) {} try { cartelito(); } catch (e) {} }
  correr();
  new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(correr, 120); }).observe(document.documentElement, { childList: true, subtree: true });
})();
