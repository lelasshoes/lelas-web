/* Lelas - Aviso de despacho en el checkout (v1, 17/12/2026, pedido del dueño 17/12: hasta 15 días hábiles, solo web, ML sin plazo).
   Cartel arriba del checkout (/checkout/v3/, todos los pasos menos la página de compra hecha).
   Publicado con sí del dueño 17/12. */
(function () {
  if (window.__lelasAvisoDespacho) return;
  window.__lelasAvisoDespacho = true;
  var ID = 'lx-despacho';

  function css() {
    if (document.getElementById(ID + '-css')) return;
    var s = document.createElement('style');
    s.id = ID + '-css';
    s.textContent =
      '#' + ID + '{box-sizing:border-box;float:left;width:100%;display:flex;gap:12px;align-items:flex-start;' +
      'background:#FFF4E5;border:1.5px solid #E8A33D;border-left:6px solid #E10600;border-radius:12px;' +
      'padding:12px 14px;margin:0 0 16px;font-family:inherit;color:#2b1a12;line-height:1.35}' +
      '#' + ID + ' .ic{font-size:26px;line-height:1}' +
      '#' + ID + ' b.t{display:block;font-size:15px;color:#951019;margin:0 0 3px}' +
      '#' + ID + ' p{margin:0;font-size:13px}' +
      /* sello estilo «MÁS VENDIDO» de Mercado Libre: naranja, blanco, mayúsculas, esquinas apenas redondeadas */
      '#' + ID + ' .mv{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 7px}' +
      '#' + ID + ' .mv span{background:#FF7733;color:#fff;font-size:11px;font-weight:700;letter-spacing:.2px;' +
      'text-transform:uppercase;padding:3px 6px;border-radius:3px;line-height:1.2}' +
      '#' + ID + ' .mv em{font-style:normal;color:#3483FA;font-size:12.5px;font-weight:600}';
    document.head.appendChild(s);
  }

  function poner() {
    if (!/\/checkout\/v3\//.test(location.pathname) || /\/success\//.test(location.pathname)) return;
    if (document.getElementById(ID)) return;
    var col = document.getElementById('main-column') || document.querySelector('.js-checkout-main, main, form');
    if (!col) return;
    css();
    var d = document.createElement('div');
    d.id = ID;
    d.innerHTML =
      '<span class="ic">📦</span><div>' +
      '<div class="mv"><span>Más vendido</span><em>#1 en Mercado Libre y Tiendanube</em></div>' +
      '<b class="t">Despacho: hasta 15 días hábiles</b>' +
      '<p>Por la sobreventa de nuestros modelos más vendidos, sumamos días de despacho. ' +
      'Cuando sale tu pedido te llega el código de seguimiento por mail.</p></div>';
    col.insertBefore(d, col.firstChild);
  }

  poner();
  document.addEventListener('DOMContentLoaded', poner);
  new MutationObserver(function () { poner(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
