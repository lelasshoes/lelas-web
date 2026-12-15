/* Ficha Ceci y Birken Meli: el color pasa de desplegable a miniaturas (v3, vista previa 15/12, sin publicar).
   v1 cajas con texto = «raro y feo»; v2 círculos = «poco profesional».
   v3: miniaturas cuadradas nítidas (recortes 240 px de cada sandalia, lelas-web/web/colores/), fondo gris cálido parejo,
   sin texto adentro (el nombre va en «Color: X»), elegido = borde rojo como el talle.
   Usa el desplegable propio de la etiqueta 33 (.lx-dd): deja la lista siempre abierta como grilla.
   La elección la sigue haciendo el código de la etiqueta 33. */
(function () {
  var m = location.pathname.match(/\/productos\/(ceci|birken-meli)\//);
  if (!m) return;
  if (window.__lxColorBotones) return; window.__lxColorBotones = true;
  var MOD = m[1] === 'ceci' ? 'ceci' : 'meli';
  var BASE = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-web@58ccf0505351b431fe4b5642f2f7fdf6a7edbb0e/web/colores/';
  function clave(v) {
    return String(v || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/chocolate/, 'marron').trim();
  }

  var R = '#product_form .lx-dd.lx-cb ';
  var css = ''
    + R + '.lx-dd-b{display:none!important}'
    + R + '.lx-dd-l{display:grid!important;position:static!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;max-width:372px;'
    + 'padding:0!important;background:none!important;border:0!important;box-shadow:none!important;overflow:visible!important;min-width:0!important}'
    + R + '.lx-dd-l button{position:relative;display:block!important;width:100%!important;aspect-ratio:1/1;height:auto!important;padding:0!important;'
    + 'background:#F5F2EE!important;border:1px solid transparent!important;border-radius:10px!important;cursor:pointer;'
    + 'transition:border-color .15s,background-color .15s}'
    + R + '.lx-dd-l button:hover{border-color:#D8CCBE!important}'
    + R + '.lx-dd-l button.on{background:#fff!important;border:2px solid rgb(175,8,30)!important}'
    + R + '.lx-dd-l button span{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}'
    + R + '.lx-dd-l button img{display:block;width:100%!important;height:100%!important;border-radius:0!important;object-fit:contain;background:none!important;padding:0!important}'
    + '#product_form .lx-cb-n{font-weight:600;color:rgb(43,26,16)}';

  function armar() {
    /* el select de color es el del grupo de color (en Ceci es variation[1], en Meli variation[0]) */
    var dd = document.querySelector('#product_form .js-color-variants-container .lx-dd');
    var sel = dd && dd.closest('.js-color-variants-container').querySelector('select');
    if (!dd || !sel) return false;
    if (!document.getElementById('lx-cb-css')) {
      var st = document.createElement('style'); st.id = 'lx-cb-css'; st.textContent = css; document.head.appendChild(st);
    }
    [].forEach.call(dd.querySelectorAll('.lx-dd-l button'), function (b) {
      var im = b.querySelector('img'); if (!im) return;
      im.src = BASE + MOD + '-' + clave(b.getAttribute('data-v')) + '.webp';
      im.alt = b.getAttribute('data-v'); b.title = b.getAttribute('data-v');
      b.setAttribute('aria-label', 'Color ' + b.getAttribute('data-v'));
    });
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
