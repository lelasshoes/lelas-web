/* Ficha Ceci y Birken Meli: el color pasa de desplegable a círculos con la foto (v2: sin cajas ni texto) (vista previa 15/12, sin publicar).
   Usa el desplegable propio de la etiqueta 33 (.lx-dd): deja la lista siempre abierta como grilla
   y esconde el botón del desplegable. La elección la sigue haciendo el código de la etiqueta 33. */
(function () {
  if (!/\/productos\/(ceci|birken-meli)\//.test(location.pathname)) return;
  if (window.__lxColorBotones) return; window.__lxColorBotones = true;

  var css = ''
    + '#product_form .lx-dd.lx-cb .lx-dd-b{display:none!important}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l{display:flex!important;position:static!important;flex-wrap:wrap;gap:12px;padding:4px 2px 2px!important;'
    + 'background:none!important;border:0!important;box-shadow:none!important;overflow:visible!important;min-width:0!important}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l button{position:relative;display:block!important;width:58px!important;height:58px!important;padding:0!important;'
    + 'border:0!important;border-radius:50%!important;background:#fff!important;box-shadow:0 0 0 1px rgba(43,26,16,.12);cursor:pointer;'
    + 'transition:box-shadow .15s,transform .15s}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l button span{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l button img{width:100%!important;height:100%!important;padding:7px;box-sizing:border-box;border-radius:50%!important;object-fit:contain;background:none!important}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l button:hover{transform:translateY(-1px)}'
    + '#product_form .lx-dd.lx-cb .lx-dd-l button.on{background:#fff!important;box-shadow:0 0 0 2px #fff,0 0 0 4px rgb(175,8,30)}'
    + '#product_form .lx-cb-n{font-weight:600;color:rgb(43,26,16)}';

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
