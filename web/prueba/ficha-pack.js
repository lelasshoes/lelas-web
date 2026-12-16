/* Lelas - Ficha Ceci y Birken Meli: «Elegí tu pack» SIMPLE (VISTA PREVIA 16/12, sin publicar).
   v1 rechazada por el dueño 16/12 («raro y confuso»: 3 tarjetas + filas con desplegables abajo) → ficha-pack-v1-rechazada.js
   v2: dos tarjetas, 1 par / 2 pares (2x1). Las opciones del 2.º par van ADENTRO de la tarjeta de 2 pares (pedido del dueño):
   modelo Ceci / Birken Meli + fotos de colores; el talle se copia solo del par 1 (se puede cambiar).
   El par 1 es el de la ficha. Cada par entra al carrito como ítem aparte (2x1 de Tiendanube igual que hoy; no cambia precios).
   El 2.º par se agrega primero (AJAX); después sigue el botón de siempre con el par 1, que abre el carrito. */
(function () {
  if (window.__lxPack) return; window.__lxPack = true;
  var ruta = location.pathname.match(/\/productos\/(ceci|birken-meli)\//);
  if (!ruta) return;
  var PRODS = [{ slug: 'ceci', nombre: 'Ceci', f: 'ceci' }, { slug: 'birken-meli', nombre: 'Birken Meli', f: 'meli' }];
  var FOTOS = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-web@58ccf0505351b431fe4b5642f2f7fdf6a7edbb0e/web/colores/';
  var datos = {}, n = 2, par2 = { m: ruta[1], color: null, talle: '', tocado: false }, pasar = false, armado = false;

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

  var css = ''
    + '.lx-pk{margin:4px 0 18px}'
    + '.lx-pk-t{font-size:15px;font-weight:700;color:#2B1A10;margin:0 0 8px}'
    + '.lx-pk-o{position:relative;border:1.5px solid #E6DCD1;border-radius:12px;background:#fff;margin:0 0 10px;box-shadow:0 1px 3px rgba(43,26,16,.06)}'
    + '.lx-pk-o.on{border:2px solid #9F1620;background:#FFF7F5}'
    + '.lx-pk-h{display:flex;align-items:center;gap:10px;padding:12px;cursor:pointer}'
    + '.lx-pk-r{flex:0 0 18px;height:18px;border-radius:50%;border:2px solid #C9BBAE;background:#fff}'
    + '.lx-pk-o.on .lx-pk-r{border-color:#9F1620;box-shadow:inset 0 0 0 3px #fff;background:#9F1620}'
    + '.lx-pk-i{flex:1;min-width:0}'
    + '.lx-pk-n{font-size:15px;font-weight:700;color:#2B1A10;line-height:1.2}'
    + '.lx-pk-s{font-size:12.5px;color:#6B5B50;margin-top:2px}.lx-pk-s b{color:#9F1620}'
    + '.lx-pk-p{text-align:right;white-space:nowrap}'
    + '.lx-pk-p b{display:block;font-size:16px;font-weight:800;color:#2B1A10;line-height:1.15}'
    + '.lx-pk-p s{display:block;font-size:12px;color:#9a8f88}'
    + '.lx-pk-b{position:absolute;top:-9px;right:12px;background:#9F1620;color:#fff;font-size:10px;font-weight:700;letter-spacing:.04em;padding:3px 8px;border-radius:999px}'
    + '.lx-pk-in{display:none;border-top:1px dashed #E6CFC8;margin:0 12px;padding:10px 0 12px}'
    + '.lx-pk-o.on .lx-pk-in{display:block}'
    + '.lx-pk-q{font-size:12.5px;font-weight:700;color:#2B1A10;margin:0 0 7px}.lx-pk-q span{font-weight:500;color:#6B5B50}'
    + '.lx-pk-m{display:inline-flex;background:#F3ECE6;border-radius:999px;padding:3px;margin:0 0 8px}'
    + '.lx-pk-m button{border:0;background:transparent;font:inherit;font-size:12.5px;font-weight:600;color:#6B5B50;padding:5px 12px;border-radius:999px;cursor:pointer}'
    + '.lx-pk-m button.on{background:#fff;color:#2B1A10;box-shadow:0 1px 2px rgba(0,0,0,.12)}'
    + '.lx-pk-c{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}'
    + '.lx-pk-c button{position:relative;border:1.5px solid transparent;border-radius:8px;background:#F5F2EE;padding:0;aspect-ratio:1;cursor:pointer;overflow:hidden}'
    + '.lx-pk-c button img{width:100%;height:100%;object-fit:cover;display:block}'
    + '.lx-pk-c button.on{border:2px solid #9F1620}'
    + '.lx-pk-c button[disabled]{opacity:.35}'
    + '.lx-pk-tl{display:flex;align-items:center;gap:6px;margin:8px 0 0;font-size:12.5px;color:#6B5B50}'
    + '.lx-pk-tl select{height:30px;border:1px solid #E2D6C8;border-radius:8px;background:#fff;font:inherit;font-size:12.5px;color:#111;padding:0 4px}'
    + '.lx-pk-e{font-size:12.5px;color:#B4121B;margin:6px 0 0}.lx-pk-e:empty{display:none}'
    + 'body.lx-pk-on .lx2-how{display:none!important}';

  function par1() {
    var fd = new FormData(document.querySelector('form.js-product-form')), a = fd.get('variation[0]'), b = fd.get('variation[1]');
    return { talle: esTalle(a) ? a : b, color: esTalle(a) ? b : a, elegido: !document.body.classList.contains('lx-sin-talle') };
  }
  function foto(slug, color) { var p = PRODS.filter(function (x) { return x.slug === slug; })[0]; return FOTOS + p.f + '-' + sinTilde(color) + '.webp'; }

  function pintarDentro() {
    var in2 = document.querySelector('.lx-pk-in'); if (!in2) return;
    if (!datos[par2.m]) par2.m = ruta[1];
    var p1 = par1(), d = datos[par2.m];
    if (!par2.tocado) par2.talle = p1.elegido ? p1.talle : '';
    if (!par2.color || d.colores.indexOf(par2.color) < 0) par2.color = d.colores.filter(function (c) { return !(par2.m === ruta[1] && c === p1.color); })[0] || d.colores[0];
    in2.innerHTML = '<p class="lx-pk-q">Tu 2.º par <span>· ' + esc(par2.color) + '</span></p>'
      + '<div class="lx-pk-m">' + PRODS.filter(function (p) { return datos[p.slug]; }).map(function (p) {
        return '<button type="button" data-m="' + p.slug + '"' + (p.slug === par2.m ? ' class="on"' : '') + '>' + p.nombre + '</button>'; }).join('') + '</div>'
      + '<div class="lx-pk-c">' + d.colores.map(function (c) {
        var v = par2.talle && d.v[c + '|' + par2.talle], sin = par2.talle && (!v || !v.available);
        return '<button type="button" data-c="' + esc(c) + '" aria-label="' + esc(c) + '"' + (c === par2.color ? ' class="on"' : '') + (sin ? ' disabled' : '') + '><img src="' + foto(par2.m, c) + '" alt=""></button>'; }).join('') + '</div>'
      + '<div class="lx-pk-tl">Talle <select aria-label="Talle del 2.º par">' + (par2.talle ? '' : '<option value="" selected disabled>igual al tuyo</option>')
      + d.talles.map(function (t) { return '<option' + (t === par2.talle ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select>'
      + (!par2.tocado && par2.talle ? '<span>igual al tuyo</span>' : '') + '</div>'
      + '<p class="lx-pk-e"></p>';
  }

  function armar() {
    var form = document.querySelector('form.js-product-form'), vari = form && form.querySelector('.js-product-variants');
    if (!vari || armado) return !!armado;
    armado = true;
    var st = document.createElement('style'); st.id = 'lx-pk-css'; st.textContent = css; document.head.appendChild(st);
    var p = datos[ruta[1]].precio;
    var box = document.createElement('div'); box.className = 'lx-pk';
    box.innerHTML = '<p class="lx-pk-t">Elegí tu pack</p>'
      + '<div class="lx-pk-o" data-n="1"><div class="lx-pk-h"><span class="lx-pk-r"></span><div class="lx-pk-i"><div class="lx-pk-n">1 par</div></div><div class="lx-pk-p"><b>' + plata(p) + '</b></div></div></div>'
      + '<div class="lx-pk-o" data-n="2"><span class="lx-pk-b">MÁS ELEGIDO</span><div class="lx-pk-h"><span class="lx-pk-r"></span><div class="lx-pk-i"><div class="lx-pk-n">2 pares</div><div class="lx-pk-s">Llevás 2, <b>pagás 1</b></div></div>'
      + '<div class="lx-pk-p"><b>' + plata(p) + '</b><s>' + plata(p * 2) + '</s></div></div><div class="lx-pk-in"></div></div>';
    vari.parentNode.insertBefore(box, vari);
    box.addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('.lx-pk-h'))) return elegir(+b.parentNode.getAttribute('data-n'));
      if ((b = e.target.closest('[data-m]'))) { par2.m = b.getAttribute('data-m'); pintarDentro(); return; }
      if ((b = e.target.closest('[data-c]')) && !b.disabled) { par2.color = b.getAttribute('data-c'); pintarDentro(); }
    });
    box.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT') { par2.talle = e.target.value; par2.tocado = true; pintarDentro(); } });
    document.body.classList.add('lx-pk-on');
    form.addEventListener('change', function (e) { if (!box.contains(e.target)) setTimeout(pintarDentro, 30); });
    form.addEventListener('click', function (e) { if (!box.contains(e.target)) setTimeout(pintarDentro, 60); });
    elegir(n);
    return true;
  }
  function boton(txt) {
    var b = document.querySelector('form.js-product-form input.js-addtocart:not(.js-addtocart-placeholder)'); if (!b) return;
    if (!b.getAttribute('data-lx-orig')) b.setAttribute('data-lx-orig', b.getAttribute('data-add-to-cart-label') || b.value);
    var t = txt || b.getAttribute('data-lx-orig');
    b.value = t; b.setAttribute('data-add-to-cart-label', t);
  }
  function elegir(k) {
    n = k;
    [].forEach.call(document.querySelectorAll('.lx-pk-o'), function (o) { o.classList.toggle('on', +o.getAttribute('data-n') === k); });
    pintarDentro();
    boton(k > 1 ? 'Agregar 2 pares' : null);
  }

  function clic(e) {
    var btn = e.target.closest && e.target.closest('form.js-product-form .js-addtocart');
    if (!btn || pasar || n < 2 || !armado) return;
    if (!par1().elegido) return; /* el aviso de «Elegí tu talle» lo da la etiqueta de talles */
    e.preventDefault(); e.stopImmediatePropagation();
    var err = document.querySelector('.lx-pk-e'), d = datos[par2.m], talle = par2.talle || par1().talle, v = d.v[par2.color + '|' + talle];
    if (!v || !v.available) { err.textContent = 'No hay ' + talle + ' en ' + par2.color + '. Elegí otro color.'; return; }
    boton('Agregando…'); btn.disabled = true;
    var fd = new FormData();
    fd.append('add_to_cart', d.id); fd.append('variation[0]', v.option0); fd.append('variation[1]', v.option1); fd.append('quantity', '1');
    fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || j.success === false) throw new Error('no');
        btn.disabled = false; boton('Agregar 2 pares');
        pasar = true; btn.click(); setTimeout(function () { pasar = false; }, 400);
      })
      .catch(function () { btn.disabled = false; boton('Agregar 2 pares'); err.textContent = 'No se pudo agregar. Probá de nuevo.'; });
  }
  document.addEventListener('click', clic, true);

  var otro = PRODS[0].slug === ruta[1] ? PRODS[1].slug : PRODS[0].slug;
  fetch('/productos/' + otro + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) { datos[otro] = leer(h); pintarDentro(); }).catch(function () {});
  var tries = 0, t = setInterval(function () {
    if (++tries > 80) return clearInterval(t);
    var mio = document.querySelector('[data-variants]'); if (!mio) return;
    if (!datos[ruta[1]]) datos[ruta[1]] = leer('data-variants="' + mio.getAttribute('data-variants').replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"');
    if (armar()) clearInterval(t);
  }, 150);
})();
