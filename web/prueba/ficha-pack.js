/* Lelas - Ficha Ceci y Birken Meli: «Elegí tu pack» 1, 2 o 3 pares combinando modelos (VISTA PREVIA 16/12, sin publicar).
   - Tarjetas 1 par / 2 pares (2x1) / 3 pares (3.º con el precio del par extra + bolsa de regalo) arriba del color.
   - El par 1 es el de la ficha (color y talle de siempre). Par 2 y par 3: fila con modelo (Ceci o Birken Meli), color y talle.
   - Cada par entra al carrito como ítem aparte (así el 2x1 de Tiendanube y el par extra funcionan igual que hoy; no cambia ningún precio).
     Los pares 2 y 3 se agregan primero en silencio; después sigue el botón de siempre con el par 1, que abre el carrito con todo.
   - El 3.º par usa los productos no listados «Ceci · par extra» / «Birken Meli · par extra» y suma la bolsa gratis (id 386014477),
     igual que la oferta del carrito. Precios leídos de los productos, nada fijo. */
(function () {
  if (window.__lxPack) return; window.__lxPack = true;
  var ruta = location.pathname.match(/\/productos\/(ceci|birken-meli)\//);
  if (!ruta) return;
  var PRODS = [{ slug: 'ceci', nombre: 'Ceci' }, { slug: 'birken-meli', nombre: 'Birken Meli' }];
  var EXTRA = { 'ceci': 'ceci-par-extra-ty28n', 'birken-meli': 'birken-meli-par-extra-ehwvc' };
  var BOLSA = '386014477';
  var datos = {}, extras = {}, n = 2, filas = [], pasar = false, armado = false;

  function plata(x) { return '$' + Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function esTalle(t) { return /^\d{2}\/\d{2}$/.test(String(t || '').trim()); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; }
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
    return { id: vs[0].product_id, precio: vs[0].price_number, antes: vs[0].compare_at_price_number, colores: colores, talles: talles, v: v };
  }
  function traer(slug) {
    return fetch('/productos/' + slug + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(leer);
  }

  var css = ''
    + '.lx-pk{margin:4px 0 16px}'
    + '.lx-pk-t{font-size:15px;font-weight:700;color:#2B1A10;margin:0 0 8px}'
    + '.lx-pk-o{position:relative;display:flex;align-items:center;gap:10px;border:1.5px solid #E6DCD1;border-radius:12px;background:#fff;padding:12px 12px;margin:0 0 8px;cursor:pointer;box-shadow:0 1px 3px rgba(43,26,16,.06);transition:border-color .15s,background .15s}'
    + '.lx-pk-o.on{border:2px solid #9F1620;background:#FFF7F5;padding:11.5px 11.5px}'
    + '.lx-pk-r{flex:0 0 18px;height:18px;border-radius:50%;border:2px solid #C9BBAE;background:#fff}'
    + '.lx-pk-o.on .lx-pk-r{border-color:#9F1620;box-shadow:inset 0 0 0 3px #fff;background:#9F1620}'
    + '.lx-pk-i{flex:1;min-width:0}'
    + '.lx-pk-n{font-size:15px;font-weight:700;color:#2B1A10;line-height:1.2}'
    + '.lx-pk-s{font-size:12px;color:#6B5B50;margin-top:2px;line-height:1.3}'
    + '.lx-pk-s b{color:#9F1620;font-weight:700}'
    + '.lx-pk-p{text-align:right;white-space:nowrap}'
    + '.lx-pk-p b{display:block;font-size:16px;font-weight:800;color:#2B1A10;line-height:1.15}'
    + '.lx-pk-p s{display:block;font-size:12px;color:#9a8f88}'
    + '.lx-pk-b{position:absolute;top:-9px;right:12px;background:#9F1620;color:#fff;font-size:10px;font-weight:700;letter-spacing:.04em;padding:3px 8px;border-radius:999px}'
    + '.lx-pk-b.gr{background:#2B1A10}'
    + '.lx-pk-l{font-size:13px;font-weight:700;color:#9F1620;margin:0 0 4px;text-transform:uppercase;letter-spacing:.04em}'
    + '.lx-pk-x{margin:14px 0 6px}'
    + '.lx-pk-f{border:1.5px solid #E6DCD1;border-radius:12px;background:#fff;padding:10px 10px 12px;margin:0 0 8px}'
    + '.lx-pk-fh{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;font-weight:700;color:#2B1A10;margin:0 0 8px}'
    + '.lx-pk-fh span{font-size:12px;font-weight:600;color:#9F1620}'
    + '.lx-pk-fs{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:6px}'
    + '.lx-pk-fs select{height:40px;border:1px solid #E2D6C8;border-radius:8px;background:#fff;font:inherit;font-size:13.5px;color:#111;padding:0 6px;width:100%}'
    + '.lx-pk-e{font-size:12.5px;color:#B4121B;margin:4px 0 0;text-align:center}.lx-pk-e:empty{display:none}'
    + 'body.lx-pk-on .lx2-how{display:none!important}'
    + 'body:not(.lx-pk-varios) .lx-pk-l,body:not(.lx-pk-varios) .lx-pk-x{display:none}';

  function precios() {
    var p = datos[ruta[1]].precio, ex = extras[ruta[1]] || {};
    var pe = ex.precio || 0, ae = ex.antes || p;
    return {
      1: { b: p, s: null, sub: '' },
      2: { b: p, s: p * 2, sub: 'Llevás 2, <b>pagás 1</b> · combiná Ceci y Meli', badge: 'MÁS ELEGIDO' },
      3: pe ? { b: p + pe, s: p * 3, sub: '2x1 + el 3.º a <b>' + plata(pe) + '</b> · bolsa de regalo gratis', badge: 'AHORRÁS ' + plata(p * 3 - p - pe), gr: 1 } : null
    };
  }

  function armar() {
    var form = document.querySelector('form.js-product-form'), vari = form && form.querySelector('.js-product-variants'), acc = form && form.querySelector('.product-actions');
    if (!vari || !acc || armado) return !!armado;
    armado = true;
    var st = document.createElement('style'); st.id = 'lx-pk-css'; st.textContent = css; document.head.appendChild(st);
    var pr = precios();
    var box = document.createElement('div'); box.className = 'lx-pk';
    var h = '<p class="lx-pk-t">Elegí tu pack</p>';
    [1, 2, 3].forEach(function (k) {
      var o = pr[k]; if (!o) return;
      h += '<div class="lx-pk-o' + (k === n ? ' on' : '') + '" data-n="' + k + '" role="radio" tabindex="0">'
        + (o.badge ? '<span class="lx-pk-b' + (o.gr ? ' gr' : '') + '">' + o.badge + '</span>' : '')
        + '<span class="lx-pk-r"></span><div class="lx-pk-i"><div class="lx-pk-n">' + k + (k === 1 ? ' par' : ' pares') + '</div>' + (o.sub ? '<div class="lx-pk-s">' + o.sub + '</div>' : '') + '</div>'
        + '<div class="lx-pk-p"><b>' + plata(o.b) + '</b>' + (o.s ? '<s>' + plata(o.s) + '</s>' : '') + '</div></div>';
    });
    box.innerHTML = h;
    vari.parentNode.insertBefore(box, vari);
    var l1 = document.createElement('p'); l1.className = 'lx-pk-l'; l1.textContent = 'Par 1';
    vari.parentNode.insertBefore(l1, vari);
    var xs = document.createElement('div'); xs.className = 'lx-pk-x';
    acc.parentNode.insertBefore(xs, acc);
    box.addEventListener('click', function (e) { var o = e.target.closest('.lx-pk-o'); if (o) elegir(+o.getAttribute('data-n')); });
    xs.addEventListener('change', function (e) {
      var s = e.target, f = filas[+s.closest('.lx-pk-f').getAttribute('data-i')], k = s.getAttribute('data-k');
      if (k === 'm') { f.m = s.value; var d = datosFila(f); if (d.colores.indexOf(f.color) < 0) f.color = d.colores[0]; }
      if (k === 'c') f.color = s.value;
      if (k === 't') { f.talle = s.value; f.tocado = true; }
      pintarFilas(); xs.parentNode.querySelector('.lx-pk-e') && (xs.querySelector('.lx-pk-e').textContent = '');
    });
    document.body.classList.add('lx-pk-on');
    form.addEventListener('change', sincronizar);
    form.addEventListener('click', function () { setTimeout(sincronizar, 50); });
    elegir(n);
    return true;
  }

  function par1() {
    var fd = new FormData(document.querySelector('form.js-product-form')), a = fd.get('variation[0]'), b = fd.get('variation[1]');
    return { talle: esTalle(a) ? a : b, color: esTalle(a) ? b : a, elegido: !document.body.classList.contains('lx-sin-talle') };
  }
  function datosFila(f) { return f.extra ? extras[f.m] : datos[f.m]; }
  function otroColor(slug, usados) {
    var cs = (datos[slug] || datos[ruta[1]]).colores;
    for (var i = 0; i < cs.length; i++) if (usados.indexOf(cs[i]) < 0) return cs[i];
    return cs[0];
  }
  function crearFilas() {
    var p1 = par1(), usados = [p1.color];
    var prev = filas; filas = [];
    for (var i = 0; i < n - 1; i++) {
      var f = prev[i] || { m: ruta[1], color: null, talle: p1.elegido ? p1.talle : '', tocado: false };
      f.extra = (i === 1);
      if (!f.color || (!prev[i] && usados.indexOf(f.color) >= 0)) f.color = otroColor(f.m, usados);
      usados.push(f.color);
      filas.push(f);
    }
  }
  function sincronizar() {
    var p1 = par1();
    filas.forEach(function (f) { if (!f.tocado) f.talle = p1.elegido ? p1.talle : ''; });
    pintarFilas();
  }
  function opciones(lista, actual, vacio) {
    return (vacio && !actual ? '<option value="" selected disabled>' + vacio + '</option>' : '') + lista.map(function (o) { var v = o.v || o, t = o.t || o; return '<option value="' + esc(v) + '"' + (v === actual ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('');
  }
  function pintarFilas() {
    var xs = document.querySelector('.lx-pk-x'); if (!xs) return;
    var pr = precios(), ex = extras[ruta[1]] || {};
    var h = filas.map(function (f, i) {
      if (!datosFila(f)) { f.m = ruta[1]; }
      var d = datosFila(f);
      var tag = f.extra ? '<span>' + plata(ex.precio) + ' + bolsa gratis</span>' : '<span>GRATIS con el 2x1</span>';
      return '<div class="lx-pk-f" data-i="' + i + '"><div class="lx-pk-fh">Par ' + (i + 2) + tag + '</div><div class="lx-pk-fs">'
        + '<select data-k="m" aria-label="Modelo">' + opciones(PRODS.filter(function (p) { return datos[p.slug] && (!f.extra || extras[p.slug]); }).map(function (p) { return { v: p.slug, t: p.nombre }; }), f.m) + '</select>'
        + '<select data-k="c" aria-label="Color">' + opciones(d.colores, f.color) + '</select>'
        + '<select data-k="t" aria-label="Talle">' + opciones(d.talles, f.talle, 'Talle') + '</select></div></div>';
    }).join('');
    var err = xs.querySelector('.lx-pk-e'), msg = err ? err.textContent : '';
    xs.innerHTML = h + '<p class="lx-pk-e">' + esc(msg) + '</p>';
  }
  function boton(txt) {
    var b = document.querySelector('form.js-product-form input.js-addtocart:not(.js-addtocart-placeholder)'); if (!b) return;
    if (!b.getAttribute('data-lx-orig')) b.setAttribute('data-lx-orig', b.getAttribute('data-add-to-cart-label') || b.value);
    var t = txt || b.getAttribute('data-lx-orig');
    b.value = t; b.setAttribute('data-add-to-cart-label', t);
  }
  function elegir(k) {
    n = k;
    [].forEach.call(document.querySelectorAll('.lx-pk-o'), function (o) { var on = +o.getAttribute('data-n') === k; o.classList.toggle('on', on); o.setAttribute('aria-checked', on); });
    document.body.classList.toggle('lx-pk-varios', k > 1);
    crearFilas(); pintarFilas();
    boton(k > 1 ? 'Agregar ' + k + ' pares' : null);
  }

  function sumar(pid, v) {
    var fd = new FormData();
    fd.append('add_to_cart', pid);
    if (v) { fd.append('variation[0]', v.option0); fd.append('variation[1]', v.option1); }
    fd.append('quantity', '1');
    return fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) { return r.json(); }).then(function (j) { if (!j || j.success === false) throw new Error('sin stock'); });
  }
  function clic(e) {
    var btn = e.target.closest && e.target.closest('form.js-product-form .js-addtocart');
    if (!btn || pasar || n < 2 || !armado) return;
    if (!par1().elegido) return; /* el aviso de «Elegí tu talle» lo da la etiqueta de talles */
    e.preventDefault(); e.stopImmediatePropagation();
    var err = document.querySelector('.lx-pk-e'), items = [];
    for (var i = 0; i < filas.length; i++) {
      var f = filas[i], d = datosFila(f), v = d && d.v[f.color + '|' + f.talle];
      if (!f.talle) { err.textContent = 'Elegí el talle del par ' + (i + 2); return; }
      if (!v || !v.available) { err.textContent = 'Par ' + (i + 2) + ': no hay ' + f.talle + ' en ' + f.color + '. Probá otro color.'; return; }
      items.push({ pid: d.id, v: v, extra: f.extra });
    }
    err.textContent = '';
    boton('Agregando…'); btn.disabled = true;
    var cadena = Promise.resolve(), conExtra = false;
    items.forEach(function (it) {
      if (it.extra) conExtra = true;
      cadena = cadena.then(function () { return sumar(it.pid, it.v); });
    });
    cadena.then(function () {
      if (conExtra) sumar(BOLSA).catch(function () {}); /* la bolsa gratis va en paralelo con el par 1 */
      btn.disabled = false; boton('Agregar ' + n + ' pares');
      pasar = true; btn.click(); setTimeout(function () { pasar = false; }, 400);
    }).catch(function () {
      btn.disabled = false; boton('Agregar ' + n + ' pares');
      err.textContent = 'No se pudo agregar. Probá de nuevo.';
    });
  }
  document.addEventListener('click', clic, true);

  /* Arranca apenas está la ficha (datos de esta página + precio del par extra); el otro modelo se carga de fondo. */
  var otro = PRODS[0].slug === ruta[1] ? PRODS[1].slug : PRODS[0].slug;
  traer(otro).then(function (d) { datos[otro] = d; pintarFilas(); }).catch(function () {});
  traer(EXTRA[otro]).then(function (d) { extras[otro] = d; pintarFilas(); }).catch(function () {});
  var listoExtra = false;
  traer(EXTRA[ruta[1]]).then(function (d) { extras[ruta[1]] = d; }).catch(function () {}).then(function () { listoExtra = true; });
  var tries = 0, t = setInterval(function () {
    if (++tries > 80) return clearInterval(t);
    var mio = document.querySelector('[data-variants]');
    if (!mio || !listoExtra) return;
    if (!datos[ruta[1]]) datos[ruta[1]] = leer('data-variants="' + mio.getAttribute('data-variants').replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"');
    if (armar()) clearInterval(t);
  }, 150);
})();
