/* Lelas - Ficha Ceci y Birken Meli: packs v5 EN UNA FILA estilo Bombas (VISTA PREVIA 16/12, sin publicar).
   v5: fila «1 | 2 | 3 | 4 | 5» + resumen con ahorro + una línea por par de más; botón «Agregar N pares · $X». v4 (tarjetas en lista) → ficha-pack-v4-filas.js
   v1 rechazada («raro y confuso») → ficha-pack-v1-rechazada.js · v2 (1/2 pares, opciones adentro) → ficha-pack-v2-simple.js
   v3 (dueño: «más bundles, más sencillo y más pequeño»): filas finitas 1 / 2 / 3 / 4 pares, abajo del talle.
   Adentro del pack elegido, una línea chica por cada par de más: Ceci|Meli + 4 fotitos de color. Todos van en tu talle
   (con «cambiar» aparece un talle por par).
   Carrito: cada par como ítem aparte (2x1 de Tiendanube igual que hoy; no cambia precios).
   3 pares = 2x1 + el 3.º con el producto «par extra» + bolsa de regalo gratis (igual que la oferta del carrito).
   4 pares = doble 2x1 (4 pares normales). 5 pares = doble 2x1 + el 5.º como par extra + bolsa (pasa $150.000: envío gratis). Los pares de más se agregan primero (AJAX); después sigue el botón de siempre con el par 1. */
(function () {
  if (window.__lxPack) return; window.__lxPack = true;
  var ruta = location.pathname.match(/\/productos\/(ceci|birken-meli)\//);
  if (!ruta) return;
  var PRODS = [{ slug: 'ceci', nombre: 'Ceci', f: 'ceci' }, { slug: 'birken-meli', nombre: 'Meli', f: 'meli' }];
  var EXTRA = { 'ceci': 'ceci-par-extra-ty28n', 'birken-meli': 'birken-meli-par-extra-ehwvc' };
  var BOLSA = '386014477';
  var FOTOS = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-web@58ccf0505351b431fe4b5642f2f7fdf6a7edbb0e/web/colores/';
  var datos = {}, extras = {}, n = 2, filas = [], verTalles = false, pasar = false, armado = false;

  function plata(x) { return '$' + Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function esTalle(t) { return /^\d{2}\/\d{2}$/.test(String(t || '').trim()); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; }
  function sinTilde(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function leer(html) {
    var x = html.match(/data-variants="([^"]+)"/); if (!x) return null;
    var t = document.createElement('textarea'); t.innerHTML = x[1];
    var vs = JSON.parse(t.value), colores = [], talles = [], v = {};
    vs.forEach(function (o) {
      var talle = esTalle(o.option0) ? o.option0 : o.option1, color = esTalle(o.option0) ? o.option1 : o.option0;
      if (colores.indexOf(color) < 0) colores.push(color);
      if (talles.indexOf(talle) < 0) talles.push(talle);
      v[color + '|' + talle] = o;
    });
    talles.sort();
    return { id: vs[0].product_id, precio: vs[0].price_number, colores: colores, talles: talles, v: v };
  }
  function traer(slug) { return fetch('/productos/' + slug + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(leer); }

  var css = ''
    + '.lx-pk{margin:6px 0 14px}'
    + '.lx-pk-hd{display:flex;align-items:baseline;justify-content:space-between;margin:0 0 8px}'
    + '.lx-pk-t{font-size:14px;font-weight:600;color:#2B1A10;margin:0}'
    + '.lx-pk-ah{font-size:12px;font-weight:600;color:#9F1620}'
    + '.lx-pk-row{display:flex;background:#F4EFEA;border-radius:12px;padding:3px;gap:2px}'
    + '.lx-pk-o{flex:1;border:0;background:transparent;border-radius:9px;padding:7px 0 6px;cursor:pointer;font:inherit;color:#6B5B50;text-align:center;line-height:1.15;min-width:0}'
    + '.lx-pk-o b{display:block;font-size:16px;font-weight:700;color:inherit}'
    + '.lx-pk-o small{display:block;font-size:9.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 2px}'
    + '.lx-pk-o.on{background:#fff;color:#2B1A10;box-shadow:0 1px 3px rgba(43,26,16,.14)}'
    + '.lx-pk-o.on small{color:#9F1620}'
    + '.lx-pk-res{display:flex;align-items:baseline;gap:8px;margin:10px 0 2px;font-size:13px;color:#6B5B50}'
    + '.lx-pk-res b{font-size:17px;font-weight:700;color:#2B1A10}'
    + '.lx-pk-res s{font-size:12px;color:#A3968C}'
    + '.lx-pk-in{margin:6px 0 0}'
    + '.lx-pk-in:empty{display:none}'
    + '.lx-pk-f{display:flex;align-items:center;gap:6px;flex-wrap:wrap;border-top:1px solid #EFE7E0;padding:7px 0 0;margin:0 0 6px}'
    + '.lx-pk-fl{font-size:12px;font-weight:600;color:#2B1A10;width:24px}'
    + '.lx-pk-m{display:inline-flex;background:#F4EFEA;border-radius:999px;padding:2px}'
    + '.lx-pk-m button{border:0;background:transparent;font:inherit;font-size:11.5px;font-weight:500;color:#6B5B50;padding:4px 10px;border-radius:999px;cursor:pointer;line-height:1.3}'
    + '.lx-pk-m button.on{background:#fff;color:#2B1A10;font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.12)}'
    + '.lx-pk-c{display:flex;gap:4px;margin-left:auto}'
    + '.lx-pk-c button{width:34px;height:34px;border:1.5px solid #EFE7E0;border-radius:8px;background:#F5F2EE;padding:0;cursor:pointer;overflow:hidden}'
    + '.lx-pk-c button img{width:100%;height:100%;object-fit:cover;display:block}'
    + '.lx-pk-c button.on{border:2px solid #2B1A10}'
    + '.lx-pk-c button[disabled]{opacity:.3}'
    + '.lx-pk-f select{height:28px;border:1px solid #E2D6C8;border-radius:6px;background:#fff;font:inherit;font-size:12px;color:#111;padding:0 2px}'
    + '.lx-pk-tl{font-size:11.5px;color:#6B5B50;margin:2px 0 0}.lx-pk-tl a{color:#2B1A10;text-decoration:underline;cursor:pointer;margin-left:4px}'
    + '.lx-pk-e{font-size:12px;color:#B4121B;margin:4px 0 0}.lx-pk-e:empty{display:none}'
    + 'body.lx-pk-on .lx2-how{display:none!important}';

  function par1() {
    var fd = new FormData(document.querySelector('form.js-product-form')), a = fd.get('variation[0]'), b = fd.get('variation[1]');
    return { talle: esTalle(a) ? a : b, color: esTalle(a) ? b : a, elegido: !document.body.classList.contains('lx-sin-talle') };
  }
  function precios() {
    var p = datos[ruta[1]].precio, pe = (extras[ruta[1]] || {}).precio;
    return [
      { k: 1, b: p, cap: '' },
      { k: 2, b: p, s: p * 2, cap: '2x1' },
      pe ? { k: 3, b: p + pe, s: p * 3, cap: '+ bolsa' } : null,
      { k: 4, b: p * 2, s: p * 4, cap: '2x1 doble' },
      pe ? { k: 5, b: p * 2 + pe, s: p * 5, cap: 'envío gratis' } : null
    ].filter(Boolean);
  }
  function datosFila(f) { return f.extra ? extras[f.m] : datos[f.m]; }
  function foto(slug, color) { var p = PRODS.filter(function (x) { return x.slug === slug; })[0]; return FOTOS + p.f + '-' + sinTilde(color) + '.webp'; }

  function crearFilas() {
    var p1 = par1(), usados = [p1.color], prev = filas; filas = [];
    for (var i = 0; i < n - 1; i++) {
      var f = prev[i] || { m: ruta[1], color: null, talle: '', tocado: false };
      f.extra = (n % 2 === 1 && i === n - 2); /* 3.º o 5.º par = par extra */
      if (!datosFila(f)) f.m = ruta[1];
      var d = datosFila(f);
      if (!f.color || d.colores.indexOf(f.color) < 0) f.color = d.colores.filter(function (c) { return usados.indexOf(c) < 0; })[0] || d.colores[0];
      usados.push(f.color);
      filas.push(f);
    }
  }
  function pintar() {
    [].forEach.call(document.querySelectorAll('.lx-pk-in'), function (x) { x.innerHTML = ''; });
    var in2 = document.querySelector('.lx-pk-in'); resumen(); if (!in2 || n < 2) return;
    var p1 = par1();
    filas.forEach(function (f) { if (!f.tocado) f.talle = p1.elegido ? p1.talle : ''; });
    var h = filas.map(function (f, i) {
      if (!datosFila(f)) f.m = ruta[1];
      var d = datosFila(f);
      return '<div class="lx-pk-f" data-i="' + i + '"><span class="lx-pk-fl">' + (i + 2) + '.º</span>'
        + '<span class="lx-pk-m">' + PRODS.filter(function (p) { return f.extra ? extras[p.slug] : datos[p.slug]; }).map(function (p) {
          return '<button type="button" data-m="' + p.slug + '"' + (p.slug === f.m ? ' class="on"' : '') + '>' + p.nombre + '</button>'; }).join('') + '</span>'
        + (verTalles ? '<select aria-label="Talle del ' + (i + 2) + '.º par">' + (f.talle ? '' : '<option value="" selected disabled>Talle</option>')
          + d.talles.map(function (t) { return '<option' + (t === f.talle ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select>' : '')
        + '<span class="lx-pk-c">' + d.colores.map(function (c) {
          var v = f.talle && d.v[c + '|' + f.talle], sin = f.talle && (!v || !v.available);
          return '<button type="button" data-c="' + esc(c) + '" title="' + esc(c) + '" aria-label="' + esc(c) + '"' + (c === f.color ? ' class="on"' : '') + (sin ? ' disabled' : '') + '><img src="' + foto(f.m, c) + '" alt=""></button>'; }).join('') + '</span></div>';
    }).join('');
    h += verTalles ? '' : '<p class="lx-pk-tl">Todos en tu talle' + (p1.elegido ? ' (' + esc(p1.talle) + ')' : '') + '<a data-tl="1">cambiar</a></p>';
    in2.innerHTML = h + '<p class="lx-pk-e"></p>';
  }

  function armar() {
    var form = document.querySelector('form.js-product-form'), acc = form && form.querySelector('.product-actions');
    if (!acc || armado) return !!armado;
    armado = true;
    var st = document.createElement('style'); st.id = 'lx-pk-css'; st.textContent = css; document.head.appendChild(st);
    var box = document.createElement('div'); box.className = 'lx-pk';
    box.innerHTML = '<div class="lx-pk-hd"><p class="lx-pk-t">¿Cuántos pares?</p><span class="lx-pk-ah"></span></div>'
      + '<div class="lx-pk-row" role="radiogroup" aria-label="Cantidad de pares">' + precios().map(function (o) {
        return '<button type="button" role="radio" class="lx-pk-o" data-n="' + o.k + '"><b>' + o.k + '</b><small>' + (o.cap || (o.k === 1 ? 'par' : '&nbsp;')) + '</small></button>';
      }).join('') + '</div><div class="lx-pk-res"></div><div class="lx-pk-in"></div>';
    acc.parentNode.insertBefore(box, acc);
    box.addEventListener('click', function (e) {
      var b, f;
      if ((b = e.target.closest('.lx-pk-o'))) return elegir(+b.getAttribute('data-n'));
      if (e.target.closest('[data-tl]')) { verTalles = true; return pintar(); }
      f = e.target.closest('.lx-pk-f'); if (!f) return;
      f = filas[+f.getAttribute('data-i')];
      if ((b = e.target.closest('[data-m]'))) { f.m = b.getAttribute('data-m'); var d = datosFila(f); if (d.colores.indexOf(f.color) < 0) f.color = d.colores[0]; pintar(); return; }
      if ((b = e.target.closest('[data-c]')) && !b.disabled) { f.color = b.getAttribute('data-c'); pintar(); }
    });
    box.addEventListener('change', function (e) {
      if (e.target.tagName !== 'SELECT') return;
      var f = filas[+e.target.closest('.lx-pk-f').getAttribute('data-i')]; f.talle = e.target.value; f.tocado = true; pintar();
    });
    document.body.classList.add('lx-pk-on');
    form.addEventListener('change', function (e) { if (!box.contains(e.target)) setTimeout(pintar, 30); });
    form.addEventListener('click', function (e) { if (!box.contains(e.target)) setTimeout(pintar, 60); });
    elegir(n);
    return true;
  }
  function boton(txt) {
    var b = document.querySelector('form.js-product-form input.js-addtocart:not(.js-addtocart-placeholder)'); if (!b) return;
    if (!b.getAttribute('data-lx-orig')) b.setAttribute('data-lx-orig', b.getAttribute('data-add-to-cart-label') || b.value);
    var t = txt || b.getAttribute('data-lx-orig');
    b.value = t; b.setAttribute('data-add-to-cart-label', t);
    flotante();
  }
  /* botón flotante de abajo (app Nube SDK): mismo texto y mismo pack */
  function flotante() {
    var f = document.getElementById('nube-sdk-slot-edge_bottom_center'); if (!f) return;
    var w = document.createTreeWalker(f, NodeFilter.SHOW_TEXT), x, t = etiqueta();
    while ((x = w.nextNode())) if (/Agregar/.test(x.nodeValue) && x.nodeValue.trim() !== t) { x.nodeValue = t; }
  }
  setInterval(function () { if (armado) flotante(); }, 700);
  document.addEventListener('click', function (e) {
    if (!armado || n < 2 || !e.target.closest || !e.target.closest('#nube-sdk-slot-edge_bottom_center')) return;
    var b = document.querySelector('form.js-product-form input.js-addtocart:not(.js-addtocart-placeholder)'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (!par1().elegido) { document.querySelector('.js-product-variants').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    b.click();
  }, true);
  function actual() { return precios().filter(function (o) { return o.k === n; })[0]; }
  function resumen() {
    var o = actual(), r = document.querySelector('.lx-pk-res'), ah = document.querySelector('.lx-pk-ah'); if (!o || !r) return;
    r.innerHTML = '<span>' + n + (n === 1 ? ' par' : ' pares') + '</span><b>' + plata(o.b) + '</b>' + (o.s ? '<s>' + plata(o.s) + '</s>' : '');
    ah.textContent = o.s ? 'Ahorrás ' + plata(o.s - o.b) : '';
  }
  function etiqueta() { var o = actual(); return 'Agregar ' + (n > 1 ? n + ' pares' : 'al carrito') + (o ? ' · ' + plata(o.b) : ''); }
  function elegir(k) {
    n = k;
    [].forEach.call(document.querySelectorAll('.lx-pk-o'), function (o) { var on = +o.getAttribute('data-n') === k; o.classList.toggle('on', on); o.setAttribute('aria-checked', on); });
    crearFilas(); pintar(); boton(etiqueta());
  }

  function sumar(pid, v) {
    var fd = new FormData();
    fd.append('add_to_cart', pid);
    if (v) { fd.append('variation[0]', v.option0); fd.append('variation[1]', v.option1); }
    fd.append('quantity', '1');
    return fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) { return r.json(); }).then(function (j) { if (!j || j.success === false) throw new Error('no'); });
  }
  function clic(e) {
    var btn = e.target.closest && e.target.closest('form.js-product-form .js-addtocart');
    if (!btn || pasar || n < 2 || !armado) return;
    if (!par1().elegido) return; /* el aviso de «Elegí tu talle» lo da la etiqueta de talles */
    e.preventDefault(); e.stopImmediatePropagation();
    var err = document.querySelector('.lx-pk-e'), items = [], p1 = par1();
    for (var i = 0; i < filas.length; i++) {
      var f = filas[i], d = datosFila(f), talle = f.talle || p1.talle, v = d && d.v[f.color + '|' + talle];
      if (!v || !v.available) { err.textContent = (i + 2) + '.º par: no hay ' + talle + ' en ' + f.color + '. Elegí otro color.'; return; }
      items.push({ pid: d.id, v: v, extra: f.extra });
    }
    boton('Agregando…'); btn.disabled = true;
    var cadena = Promise.resolve(), conExtra = false;
    items.forEach(function (it) { if (it.extra) conExtra = true; cadena = cadena.then(function () { return sumar(it.pid, it.v); }); });
    cadena.then(function () {
      if (conExtra) sumar(BOLSA).catch(function () {});
      btn.disabled = false; boton(etiqueta());
      pasar = true; btn.click(); setTimeout(function () { pasar = false; }, 400);
    }).catch(function () { btn.disabled = false; boton(etiqueta()); err.textContent = 'No se pudo agregar. Probá de nuevo.'; });
  }
  document.addEventListener('click', clic, true);

  var otro = PRODS[0].slug === ruta[1] ? PRODS[1].slug : PRODS[0].slug;
  traer(otro).then(function (d) { datos[otro] = d; pintar(); }).catch(function () {});
  traer(EXTRA[otro]).then(function (d) { extras[otro] = d; pintar(); }).catch(function () {});
  var listo = false;
  traer(EXTRA[ruta[1]]).then(function (d) { extras[ruta[1]] = d; }).catch(function () {}).then(function () { listo = true; });
  var tries = 0, t = setInterval(function () {
    if (++tries > 80) return clearInterval(t);
    var mio = document.querySelector('[data-variants]'); if (!mio || !listo) return;
    if (!datos[ruta[1]]) datos[ruta[1]] = leer('data-variants="' + mio.getAttribute('data-variants').replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"');
    if (armar()) clearInterval(t);
  }, 150);
})();
