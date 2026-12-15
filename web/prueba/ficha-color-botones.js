/* Ficha Ceci y Birken Meli: el color pasa de desplegable a botones con foto (vista previa 15/12, sin publicar).
   Usa el desplegable propio de la etiqueta 33 (.lx-dd): deja la lista siempre abierta como grilla
   y esconde el botón del desplegable. La elección la sigue haciendo el código de la etiqueta 33. */
(function () {
  if (!/\/productos\/(ceci|birken-meli)\//.test(location.pathname)) return;
  if (window.__lxColorBotones) return; window.__lxColorBotones = true;

  var css = ''
    + '#product_form .lx-dd.lx-cb .lx-dd-b{display:none!important}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l{display:grid!important;position:static!important;grid-template-columns:repeat(4,1fr);gap:8px;'
    + 'background:none!important;border:0!important;box-shadow:none!important;overflow:visible!important;min-width:0!important}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l button{display:flex!important;flex-direction:column;align-items:center;gap:4px;width:auto!important;'
    + 'padding:6px 2px 7px!important;background:#fff!important;border:2px solid rgb(234,217,192)!important;border-radius:12px!important;'
    + 'font:500 13px Poppins,sans-serif!important;color:rgb(43,26,16)!important;text-align:center!important;transition:border-color .15s,background .15s}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l button img{width:52px!important;height:52px!important;border-radius:9px!important}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l button.on{background:rgb(251,234,236)!important;border-color:rgb(175,8,30)!important;color:rgb(175,8,30)!important;font-weight:600!important}'
    + '#product_form .lx-cb-n{font-weight:600;color:rgb(175,8,30)}'
    + '@media(min-width:768px){#product_form .lx-dd.lx-cb .lx-dd-l button img{width:58px!important;height:58px!important}}';

  function armar() {
    /* el select de color es el del grupo de color (en Ceci es variation[1], en Meli variation[0]) */
    var dd = document.querySelector('#product_form .js-color-variants-container .lx-dd');
    var sel = dd && dd.closest('.js-color-variants-container').querySelector('select');
    if (!dd || !sel) return false;
    if (!document.getElementById('lx-cb-css')) {
      var st = document.createElement('style'); st.id = 'lx-cb-css'; st.textContent = css; document.head.appendChild(st);
    }
    dd.classList.add('lx-cb');
    var lb = document.querySelector('#product_form label[for="' + sel.id + '"]');
    var nom = function () {
      if (!lb) return;
      var n = lb.querySelector('.lx-cb-n');
      if (!n) { lb.appendChild(document.createTextNode(': ')); n = document.createElement('span'); n.className = 'lx-cb-n'; lb.appendChild(n); }
      n.textContent = sel.value;
    };
    nom();
    sel.addEventListener('change', nom);
    dd.addEventListener('click', function () { setTimeout(function () { dd.classList.remove('open'); nom(); }, 0); });
    return true;
  }

  var k = 0, t = setInterval(function () { if (armar() || ++k > 60) clearInterval(t); }, 250);
})();
