/* Lelas · ficha de Ceci (prueba 15/12)
   1) Talle sin marcar: el 35/36 ya no aparece elegido; si tocan «Agregar al carrito» sin elegir,
      no agrega y pide «Elegí tu talle» (Baymard: no preseleccionar talle).
   2) «¿Qué talle soy?» al lado de «Talle»: abre la tabla en cm de la guía oficial de Ceci.
   3) Saca «Nuevo |» de «Nuevo | +100.000 pares vendidos».
   4) Tabla «¿Por qué Ceci?»: «2 pares por $66.656» → «2 pares por $59.990» (precio grande de arriba). */
(function () {
  if (window.__lxTalleCeci) return; window.__lxTalleCeci = 1;
  if (!/\/productos\/ceci\/?/.test(location.pathname)) return;
  var R = '#A40A0C';
  var css = ''
    + 'body.lx-sin-talle #product_form .lx-tl button.on{background:#fff!important;color:rgb(43,26,16)!important;border-color:rgb(234,217,192)!important;box-shadow:none!important}'
    + '#product_form .lx-tl.lx-err button{border-color:' + R + '!important;animation:lxSh .35s}'
    + '@keyframes lxSh{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}'
    + '.lx-tmsg{display:none;color:' + R + ';font:600 13px Poppins,sans-serif;margin:6px 0 0}'
    + '.lx-err+.lx-tmsg,.lx-tmsg.on{display:block}'
    + '.lx-qt{float:right;font:600 13px Poppins,sans-serif;color:' + R + ';text-decoration:underline;cursor:pointer;background:none;border:0;padding:0}'
    + '#lx-gt{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:none;align-items:flex-end;justify-content:center}'
    + '#lx-gt.on{display:flex}'
    + '#lx-gt .bx{background:#fff;width:100%;max-width:480px;border-radius:18px 18px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom));font-family:Poppins,sans-serif;color:#1a1a1a;position:relative}'
    + '@media (min-width:768px){#lx-gt{align-items:center}#lx-gt .bx{border-radius:18px}}'
    + '#lx-gt h4{margin:0 0 4px;font-size:20px;font-weight:700}'
    + '#lx-gt .hm{background:#FBEAEC;color:' + R + ';font-weight:600;font-size:13px;border-radius:10px;padding:10px 12px;margin:10px 0 14px}'
    + '#lx-gt table{width:100%;border-collapse:collapse;text-align:center;font-size:14px;border-radius:12px;overflow:hidden}'
    + '#lx-gt th{background:' + R + ';color:#fff;font-weight:600;padding:10px 4px}'
    + '#lx-gt td{padding:10px 4px;border-top:1px solid #eee;background:#F7F7F7}#lx-gt td:first-child{font-weight:700}'
    + '#lx-gt .tp{font-size:13px;color:#444;margin:12px 0 0}'
    + '#lx-gt .x{position:absolute;top:12px;right:14px;background:none;border:0;font-size:26px;line-height:1;cursor:pointer;color:#555}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ventana con la guía */
  var gt = document.createElement('div'); gt.id = 'lx-gt';
  gt.innerHTML = '<div class="bx"><button class="x" aria-label="Cerrar">×</button><h4>¿Qué talle soy?</h4>'
        + '<table><tr><th>Talle</th><th>Largo</th><th>Ancho</th></tr>'
    + '<tr><td>35/36</td><td>23,5 cm</td><td>8 cm</td></tr>'
    + '<tr><td>37/38</td><td>24,5 cm</td><td>9 cm</td></tr>'
    + '<tr><td>39/40</td><td>25,5 cm</td><td>10 cm</td></tr></table>'
    + '<p class="tp">Medí tu pie del talón a la punta del dedo más largo y compará con el largo. Las tiras son regulables.</p></div>';
  function cerrar() { gt.classList.remove('on'); }
  gt.addEventListener('click', function (e) { if (e.target === gt || e.target.classList.contains('x')) cerrar(); });

  var elegido = false;
  function form() { return document.getElementById('product_form'); }
  function fila() { var f = form(); return f && f.querySelector('.lx-tl'); }

  function preparar() {
    var f = form(), tl = fila();
    if (!f || !tl) return false;
    if (!document.getElementById('lx-gt')) document.body.appendChild(gt);
    document.body.classList.add('lx-sin-talle');
    /* link al lado de «Talle» */
    var lab = f.querySelector('label[for="variation_1"]');
    if (lab && !lab.querySelector('.lx-qt')) {
      var q = document.createElement('button'); q.type = 'button'; q.className = 'lx-qt'; q.textContent = '¿Qué talle soy?';
      q.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); gt.classList.add('on'); });
      lab.style.display = 'block'; lab.appendChild(q);
    }
    if (!tl.nextElementSibling || !tl.nextElementSibling.classList.contains('lx-tmsg')) {
      var m = document.createElement('p'); m.className = 'lx-tmsg'; m.textContent = '👆 Elegí tu talle para agregarla al carrito';
      tl.parentNode.insertBefore(m, tl.nextSibling);
    }
    tl.addEventListener('click', function (e) {
      if (e.target.closest('button')) { elegido = true; document.body.classList.remove('lx-sin-talle'); tl.classList.remove('lx-err'); }
    });
    var sel = f.querySelector('select[name="variation[0]"]');
    if (sel) sel.addEventListener('change', function () { elegido = true; document.body.classList.remove('lx-sin-talle'); tl.classList.remove('lx-err'); });
    return true;
  }

  function frenar(e) {
    if (elegido) return;
    /* solo el toque real de la clienta: el cartel de compra (botón fijo) ya pide el talle y toca el botón por código */
    if (!e.isTrusted) return;
    var f = form(); if (!f) return;
    var btn = e.target.closest && e.target.closest('.js-addtocart');
    if (e.type === 'click' && !(btn && f.contains(btn))) return;
    if (e.type === 'submit' && e.target !== f) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var tl = fila(); if (!tl) return;
    tl.classList.remove('lx-err'); void tl.offsetWidth; tl.classList.add('lx-err');
    var y = tl.getBoundingClientRect().top + window.scrollY - 160;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  document.addEventListener('click', frenar, true);
  document.addEventListener('submit', frenar, true);

  function textos() {
    var s = document.querySelector('.lx-sold');
    if (s && /Nuevo/.test(s.innerHTML)) s.innerHTML = s.innerHTML.replace(/Nuevo\s*(&nbsp;)?\s*\|\s*(&nbsp;)?\s*/, '');
    [].forEach.call(document.querySelectorAll('td'), function (td) {
      if (/2 pares por \$66\.656/.test(td.textContent)) td.textContent = '2 pares por $59.990';
    });
  }

  var k = 0, listo = false, t = setInterval(function () {
    if (!listo) listo = preparar();
    textos();
    if (++k > 60) clearInterval(t);
  }, 250);
})();
