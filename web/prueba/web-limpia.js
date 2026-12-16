/* Lelas - Ficha Ceci y Birken Meli: «Elegí tu pack» v4 COMPACTA 1 a 5 pares (VISTA PREVIA 16/12, sin publicar).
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
    + '.lx-pk{margin:4px 0 12px}'
    + '.lx-pk-t{font-size:13.5px;font-weight:700;color:#2B1A10;margin:0 0 6px}'
    + '.lx-pk-o{position:relative;border:1.5px solid #E6DCD1;border-radius:10px;background:#fff;margin:0 0 6px}'
    + '.lx-pk-o.on{border-color:#9F1620;background:#FFF7F5}'
    + '.lx-pk-h{display:flex;align-items:center;gap:8px;padding:8px 10px;cursor:pointer;min-height:40px}'
    + '.lx-pk-r{flex:0 0 15px;height:15px;border-radius:50%;border:2px solid #C9BBAE;background:#fff}'
    + '.lx-pk-o.on .lx-pk-r{border-color:#9F1620;box-shadow:inset 0 0 0 2.5px #fff;background:#9F1620}'
    + '.lx-pk-n{font-size:14px;font-weight:700;color:#2B1A10;white-space:nowrap}'
    + '.lx-pk-s{flex:1;min-width:0;font-size:11.5px;color:#6B5B50;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.lx-pk-s b{color:#9F1620}'
    + '.lx-pk-p{text-align:right;white-space:nowrap;line-height:1.1}'
    + '.lx-pk-p b{font-size:14.5px;font-weight:800;color:#2B1A10}'
    + '.lx-pk-p s{display:block;font-size:10.5px;color:#9a8f88}'
    + '.lx-pk-b{position:absolute;top:-8px;right:10px;background:#9F1620;color:#fff;font-size:9px;font-weight:700;letter-spacing:.04em;padding:2px 7px;border-radius:999px}'
    + '.lx-pk-in{display:none;padding:0 10px 8px}'
    + '.lx-pk-o.on .lx-pk-in{display:block}'
    + '.lx-pk-f{display:flex;align-items:center;gap:6px;flex-wrap:wrap;border-top:1px dashed #EBD9D2;padding:6px 0 0;margin:0 0 4px}'
    + '.lx-pk-fl{font-size:11.5px;font-weight:700;color:#2B1A10;width:22px}'
    + '.lx-pk-m{display:inline-flex;background:#F1E9E2;border-radius:999px;padding:2px}'
    + '.lx-pk-m button{border:0;background:transparent;font:inherit;font-size:11px;font-weight:600;color:#6B5B50;padding:3px 8px;border-radius:999px;cursor:pointer;line-height:1.3}'
    + '.lx-pk-m button.on{background:#fff;color:#2B1A10;box-shadow:0 1px 2px rgba(0,0,0,.12)}'
    + '.lx-pk-c{display:flex;gap:4px;margin-left:auto}'
    + '.lx-pk-c button{width:32px;height:32px;border:1.5px solid transparent;border-radius:7px;background:#F5F2EE;padding:0;cursor:pointer;overflow:hidden}'
    + '.lx-pk-c button img{width:100%;height:100%;object-fit:cover;display:block}'
    + '.lx-pk-c button.on{border:2px solid #9F1620}'
    + '.lx-pk-c button[disabled]{opacity:.3}'
    + '.lx-pk-f select{height:26px;border:1px solid #E2D6C8;border-radius:6px;background:#fff;font:inherit;font-size:11.5px;color:#111;padding:0 2px}'
    + '.lx-pk-tl{font-size:11px;color:#6B5B50;margin:2px 0 0}.lx-pk-tl a{color:#9F1620;text-decoration:underline;cursor:pointer;margin-left:4px}'
    + '.lx-pk-e{font-size:12px;color:#B4121B;margin:4px 0 0}.lx-pk-e:empty{display:none}'
    + 'body.lx-pk-on .lx2-how{display:none!important}';

  function par1() {
    var fd = new FormData(document.querySelector('form.js-product-form')), a = fd.get('variation[0]'), b = fd.get('variation[1]');
    return { talle: esTalle(a) ? a : b, color: esTalle(a) ? b : a, elegido: !document.body.classList.contains('lx-sin-talle') };
  }
  function precios() {
    var p = datos[ruta[1]].precio, pe = (extras[ruta[1]] || {}).precio;
    return [
      { k: 1, b: p },
      { k: 2, b: p, s: p * 2, sub: '<b>2x1</b>', badge: 'MÁS ELEGIDO' },
      pe ? { k: 3, b: p + pe, s: p * 3, sub: '2x1 + 3.º a <b>' + plata(pe) + '</b> + bolsa' } : null,
      { k: 4, b: p * 2, s: p * 4, sub: '<b>Doble 2x1</b>' },
      pe ? { k: 5, b: p * 2 + pe, s: p * 5, sub: 'Doble 2x1 + 5.º a <b>' + plata(pe) + '</b>', badge: 'ENVÍO GRATIS' } : null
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
    var in2 = document.querySelector('.lx-pk-o.on .lx-pk-in'); if (!in2 || n < 2) return;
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
    box.innerHTML = '<p class="lx-pk-t">Elegí tu pack</p>' + precios().map(function (o) {
      return '<div class="lx-pk-o" data-n="' + o.k + '">' + (o.badge ? '<span class="lx-pk-b">' + o.badge + '</span>' : '')
        + '<div class="lx-pk-h"><span class="lx-pk-r"></span><span class="lx-pk-n">' + o.k + (o.k === 1 ? ' par' : ' pares') + '</span>'
        + '<span class="lx-pk-s">' + (o.sub || '') + '</span>'
        + '<span class="lx-pk-p"><b>' + plata(o.b) + '</b>' + (o.s ? '<s>' + plata(o.s) + '</s>' : '') + '</span></div><div class="lx-pk-in"></div></div>';
    }).join('');
    acc.parentNode.insertBefore(box, acc);
    box.addEventListener('click', function (e) {
      var b, f;
      if ((b = e.target.closest('.lx-pk-h'))) return elegir(+b.parentNode.getAttribute('data-n'));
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
  }
  function etiqueta() { return n > 1 ? 'Agregar ' + n + ' pares' : null; }
  function elegir(k) {
    n = k;
    [].forEach.call(document.querySelectorAll('.lx-pk-o'), function (o) { o.classList.toggle('on', +o.getAttribute('data-n') === k); });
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
