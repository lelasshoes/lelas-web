/* Lelas - Ficha Ceci y Birken Meli: packs v7 «estilo G» (16/12, VISTA PREVIA, sin publicar). v6 → ficha-pack-v6-textos.js
   Dueño: G «la que más me gustó, es por acá». Reglas que tiene que cumplir (todas pedidas por él):
   - promos para llevar más pares (1 / 2 «Pagás solo 1» / 3 «+ bolsa de regalo»);
   - cada par elige MODELO (Ceci o Meli), COLOR y TALLE por separado, todo en el mismo lugar y de la misma forma
     (se oculta el color y el talle de arriba);
   - un par abierto a la vez; los listos quedan en un renglón «✓ 2.º par · Meli Beige · Talle 39/40 · Cambiar».
   Carrito: el par del modelo de la ficha va por el botón de siempre (mantiene píxeles/eventos); los demás por AJAX antes.
   3 pares = 2x1 + el 3.º con el producto «par extra» + bolsa de regalo gratis (igual que la oferta del carrito). */
(function () {
  if (window.__lxPack) return; window.__lxPack = true;
  var ruta = location.pathname.match(/\/productos\/(ceci|birken-meli)\//);
  if (!ruta) return;
  var PAG = ruta[1];
  var PRODS = [{ slug: 'ceci', nombre: 'Ceci', f: 'ceci' }, { slug: 'birken-meli', nombre: 'Meli', f: 'meli' }];
  var EXTRA = { 'ceci': 'ceci-par-extra-ty28n', 'birken-meli': 'birken-meli-par-extra-ehwvc' };
  var BOLSA = '386014477';
  var ORDEN = ['Negro', 'Beige', 'Verde', 'Marrón'];
  var FOTOS = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-web@58ccf0505351b431fe4b5642f2f7fdf6a7edbb0e/web/colores/';
  var ORD = ['1.er', '2.º', '3.er', '4.º', '5.º'];
  var ENVIO_GRATIS = 150000; /* envío gratis desde este total (el de Tiendanube); si cambia, cambiar acá */
  var datos = {}, extras = {}, n = 2, pares = [], abierto = 0, pasar = false, armado = false, box = null, aviso = '';

  function plata(x) { return '$' + Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function esTalle(t) { return /^\d{2}\/\d{2}$/.test(String(t || '').trim()); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; }
  function sinTilde(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function nombre(slug) { return PRODS.filter(function (p) { return p.slug === slug; })[0].nombre; }
  function foto(slug, color) { var p = PRODS.filter(function (x) { return x.slug === slug; })[0]; return FOTOS + p.f + '-' + sinTilde(color) + '.webp'; }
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
    colores.sort(function (a, b) { return (ORDEN.indexOf(a) + 99) % 99 - (ORDEN.indexOf(b) + 99) % 99; });
    return { id: vs[0].product_id, precio: vs[0].price_number, colores: colores, talles: talles, v: v };
  }
  function traer(slug) { return fetch('/productos/' + slug + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(leer); }

  var M = '#2B1A10', G = '#7A6A5F', R = '#9F1620', L = '#E8DFD6';
  var css = ''
    + 'body.lx-pk-on .js-product-variants,body.lx-pk-on .lx2-how{display:none!important}'
    + '.lx7{margin:4px 0 14px;font-family:Poppins,sans-serif;color:' + M + '}'
    + '.lx7 button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.lx7-t{font-size:15px;font-weight:700;margin:0 0 8px}.lx7-t span{font-weight:500;font-size:13px;color:' + G + '}'
    + '.lx7-o{display:flex;align-items:center;gap:8px;width:100%;text-align:left;border:1.5px solid ' + L + ';border-radius:14px;padding:10px 10px;margin:0 0 8px;background:#fff;position:relative}'
    + '.lx7-o.on{border:2.5px solid ' + R + ';background:#FFFAF8}'
    + '.lx7-r{width:22px;height:22px;border-radius:50%;border:2px solid #CBBDB1;flex:0 0 22px}'
    + '.lx7-o.on .lx7-r{border-color:' + R + ';background:' + R + ';box-shadow:inset 0 0 0 4px #fff}'
    + '.lx7-im{display:flex;flex:0 0 auto}.lx7-im img{width:34px;height:34px;object-fit:cover;border-radius:8px;border:2px solid #fff;background:#F6F2EE;margin-left:-18px}.lx7-im img:first-child{margin-left:0}'
    + '.lx7-x{flex:1;min-width:0;line-height:1.2}.lx7-x b{font-size:16px;display:block}.lx7-x small{font-size:12px;white-space:nowrap;color:' + R + ';font-weight:600}'
    + '.lx7-pr{flex:0 0 auto;text-align:right;line-height:1.15}.lx7-pr b{font-size:17px}.lx7-pr s{display:block;font-size:11.5px;color:#A89A90}'
    + '.lx7-mas{width:26px;height:34px;margin-left:-10px;border-radius:8px;border:2px solid #fff;background:#EFE7E0;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}'
    + '.lx7-x small.lx7-g{display:block;color:#2E7D32}.lx7-x small{display:block}'
    + '.lx7-re{color:' + G + '!important;font-weight:500!important}.lx7-hi{font-size:13px;color:' + G + ';margin:-4px 0 8px}'
    + '.lx7-l{display:flex;justify-content:space-between}.lx7-qt{color:' + R + ';text-decoration:underline;font-weight:600;cursor:pointer}'
    + '.lx7-o{padding:12px!important}.lx7-tag{position:absolute;top:-10px;right:12px;background:' + R + ';color:#fff;font-size:10px;font-weight:700;padding:2px 8px;border-radius:999px}'
    + '.lx7-ok{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1.5px solid ' + L + ';border-radius:14px;padding:8px 12px 8px 8px;margin:0 0 8px;background:#fff}'
    + '.lx7-ok img{width:48px;height:48px;border-radius:10px;object-fit:cover;background:#F6F2EE;flex:0 0 48px}'
    + '.lx7-ok div{flex:1;line-height:1.25}.lx7-ok b{font-size:14px;display:block}.lx7-ok span{font-size:13px;color:' + G + '}'
    + '.lx7-ok em{font-style:normal;font-size:13px;font-weight:600;color:' + R + ';text-decoration:underline}'
    + '.lx7-ok i{font-style:normal;color:#2E7D32;font-weight:700;margin-right:4px}'
    + '.lx7-ok.falta{border-style:dashed}.lx7-ok.falta .lx7-q{width:48px;height:48px;border-radius:10px;background:#F6F2EE;flex:0 0 48px;display:flex;align-items:center;justify-content:center;font-size:20px;color:#CBBDB1}'
    + '.lx7-op{border:2.5px solid ' + M + ';border-radius:14px;padding:10px 10px 12px;margin:0 0 8px;background:#fff}'
    + '.lx7-h{font-size:14px;font-weight:700;margin:0}.lx7-h span{font-weight:500;color:' + G + '}'
    + '.lx7-h i{font-style:normal;font-size:10px;font-weight:700;color:#fff;background:' + R + ';border-radius:5px;padding:1px 5px;margin-left:6px;vertical-align:1px}'
    + '.lx7-l{font-size:12.5px;font-weight:600;color:' + G + ';margin:10px 0 5px}'
    + '.lx7-fr{display:flex;align-items:center;gap:6px;margin:0 0 6px}'
    + '.lx7-fr>b{flex:0 0 38px;font-size:12px;font-weight:600;color:' + G + '}'
    + '.lx7-fr button{flex:1;aspect-ratio:1;border:1.5px solid ' + L + ';border-radius:10px;overflow:hidden;background:#F6F2EE;padding:0;min-width:0}'
    + '.lx7-fr button.on{border:2.5px solid ' + M + '}.lx7-fr img{width:100%;height:100%;object-fit:cover;display:block}'
    + '.lx7-ta{display:flex;gap:6px}.lx7-ta button{flex:1;text-align:center;border:1.5px solid ' + L + ';border-radius:10px;padding:10px 0;font-size:15px;font-weight:600;background:#fff}'
    + '.lx7-ta button.on{background:' + M + ';color:#fff;border-color:' + M + '}.lx7-ta button[disabled]{opacity:.35;text-decoration:line-through}'
    + '.lx7-gt{font-size:12px;color:' + G + ';margin:6px 0 0}.lx7-gt a{color:' + M + ';text-decoration:underline;cursor:pointer}'
    + '.lx7-tot{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;background:#FAF7F4;border-radius:12px;padding:10px 12px;margin:10px 0 0;font-size:14px}'
    + '.lx7-tot b{font-size:19px}.lx7-tot s{font-size:12.5px;color:#A89A90}.lx7-tot em{font-style:normal;margin-left:auto;background:' + R + ';color:#fff;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px}'
    + '.lx7-e{font-size:13px;font-weight:600;color:' + R + ';margin:8px 0 0}.lx7-e:empty{display:none}';

  function esExtra(i) { return (n === 3 || n === 5) && i === n - 1; } /* 3.º y 5.º par = «par extra» 40% OFF */
  function base(slug, i) { return esExtra(i) ? extras[slug] : datos[slug]; }
  function variante(p, i) { var d = p.m && base(p.m, i); return d && p.color && p.talle ? d.v[p.color + '|' + p.talle] : null; }
  function completo(p, i) { var v = variante(p, i); return !!(v && v.available); }
  function primerFalta() { for (var i = 0; i < n; i++) if (!completo(pares[i], i)) return i; return -1; }
  function precio() { return datos[PAG].precio; }
  function opciones() {
    var p = precio(), pe = (extras[PAG] || {}).precio;
    return [
      { k: 1, b: p, txt: '' },
      { k: 2, b: p, s: p * 2, txt: 'Pagás solo 1', tag: 'LA MÁS ELEGIDA' },
      pe ? { k: 3, b: p + pe, s: p * 3, txt: '+ bolsa de regalo' } : null,
      { k: 4, b: p * 2, s: p * 4, txt: 'Pagás solo 2' },
      pe ? { k: 5, b: p * 2 + pe, s: p * 5, txt: '+ bolsa de regalo' } : null
    ].filter(Boolean).map(function (o) {
      /* el envío gratis se calcula solo con el precio del momento: aparece en la primera opción que lo alcanza y las siguientes */
      if (o.b >= ENVIO_GRATIS) { o.gratis = true; if (!o.tag) o.tag = 'ENVÍO GRATIS'; }
      return o;
    });
  }
  function fotoPar(i) {
    var p = pares[i] || {};
    if (p.m && p.color) return foto(p.m, p.color);
    return foto(PAG, (datos[PAG].colores.filter(function (c) { return c !== pares[0].color; })[i - 1]) || datos[PAG].colores[0]);
  }

  function pintar() {
    if (!box) return;
    var h = '<p class="lx7-t">1. Elegí tu promo</p>' + opciones().map(function (o) {
      /* v8: sin fotos apiladas; «Ahorrás $X» (crece con cada promo; el precio por par hacía ver 3 y 5 más caros que 2 y 4) */
      var regalo = (o.k === 3 || o.k === 5) ? '<small class="lx7-re">+ bolsa de regalo</small>' : '';
      return '<button type="button" class="lx7-o' + (o.k === n ? ' on' : '') + '" data-n="' + o.k + '" role="radio" aria-checked="' + (o.k === n) + '">'
        + (o.tag ? '<span class="lx7-tag">' + o.tag + '</span>' : '') + '<span class="lx7-r"></span>'
        + '<span class="lx7-x"><b>' + o.k + (o.k === 1 ? ' par' : ' pares') + '</b>' + (o.s ? '<small>Ahorrás ' + plata(o.s - o.b) + '</small>' : '') + regalo + '</span>'
        + '<span class="lx7-pr"><b>' + plata(o.b) + '</b>' + (o.s ? '<s>' + plata(o.s) + '</s>' : '') + '</span></button>';
    }).join('');
    h += '<p class="lx7-t" style="margin-top:14px">2. ' + (n === 1 ? 'Elegí tu par' : 'Elegí tus pares') + '</p>' + (n > 1 ? '<p class="lx7-hi">Podés combinar Ceci y Meli, colores y talles.</p>' : '');
    for (var i = 0; i < n; i++) h += i === abierto ? cajaAbierta(i) : renglon(i);
    var o = opciones().filter(function (x) { return x.k === n; })[0];
    h += '<div class="lx7-tot">Total <b>' + plata(o.b) + '</b>' + (o.s ? '<s>' + plata(o.s) + '</s><em>Ahorrás ' + plata(o.s - o.b) + '</em>' : '') + (o.gratis ? '<span style="flex-basis:100%;font-size:13px;font-weight:600;color:#2E7D32">🚚 Con envío gratis</span>' : '') + '</div>'
      + '<p class="lx7-e">' + esc(aviso) + '</p>';
    box.innerHTML = h;
    boton();
  }
  function titulo(i) { return n === 1 ? 'Tu par' : ORD[i] + ' par'; }
  function renglon(i) {
    var p = pares[i];
    if (completo(p, i)) return '<button type="button" class="lx7-ok" data-abrir="' + i + '"><img src="' + foto(p.m, p.color) + '" alt=""><div><b><i>✓</i>' + titulo(i) + '</b><span>' + esc(nombre(p.m) + ' ' + p.color) + ' · Talle ' + esc(p.talle) + '</span></div><em>Cambiar</em></button>';
    var falta = p.m && p.color ? esc(nombre(p.m) + ' ' + p.color) + ' · falta el talle' : 'Falta elegir';
    return '<button type="button" class="lx7-ok falta" data-abrir="' + i + '"><span class="lx7-q">?</span><div><b>' + titulo(i) + '</b><span>' + falta + '</span></div><em>Elegir</em></button>';
  }
  function cajaAbierta(i) {
    var p = pares[i];
    var h = '<div class="lx7-op" data-i="' + i + '"><p class="lx7-h">' + titulo(i) + (esExtra(i) ? '<i>40% OFF</i>' : '') + ' <span>· ' + (p.m && p.color ? esc(nombre(p.m) + ' ' + p.color) : 'tocá la sandalia que quieras') + '</span></p>'
      + '<p class="lx7-l">Modelo y color</p>';
    PRODS.forEach(function (pr) {
      var d = base(pr.slug, i); if (!d) return;
      h += '<div class="lx7-fr"><b>' + pr.nombre + '</b>' + d.colores.map(function (c) {
        return '<button type="button" data-m="' + pr.slug + '" data-c="' + esc(c) + '" aria-label="' + esc(pr.nombre + ' ' + c) + '"' + (p.m === pr.slug && p.color === c ? ' class="on"' : '') + '><img src="' + foto(pr.slug, c) + '" alt=""></button>';
      }).join('') + '</div>';
    });
    var d = base(p.m || PAG, i);
    h += '<p class="lx7-l">Talle' + (document.querySelector('.lx-qt') ? ' <a class="lx7-qt" data-guia="1">¿Qué talle soy?</a>' : '') + '</p><div class="lx7-ta">' + d.talles.map(function (t) {
      var v = p.color && d.v[p.color + '|' + t], sin = p.color && (!v || !v.available);
      return '<button type="button" data-t="' + esc(t) + '"' + (t === p.talle ? ' class="on"' : '') + (sin ? ' disabled' : '') + '>' + esc(t) + '</button>';
    }).join('') + '</div>';
    return h + '</div>';
  }

  /* el par del modelo de la ficha se refleja en los selectores de siempre (ocultos): foto grande y botón nativo */
  function nativo(color, talle) {
    var form = document.querySelector('form.js-product-form'); if (!form) return;
    [color, talle].forEach(function (val) {
      if (!val) return;
      var b = [].filter.call(form.querySelectorAll('.js-product-variants button[data-v]'), function (x) { return x.getAttribute('data-v') === val; })[0];
      if (b && !b.classList.contains('on')) b.click();
      [].forEach.call(form.querySelectorAll('.js-product-variants select'), function (s) {
        if ([].some.call(s.options, function (o) { return o.value === val; }) && s.value !== val) { s.value = val; s.dispatchEvent(new Event('change', { bubbles: true })); }
      });
    });
  }
  function idxNativo() { for (var i = 0; i < n; i++) if (!esExtra(i) && pares[i].m === PAG) return i; return -1; }
  function sincro() { var i = idxNativo(); if (i >= 0) nativo(pares[i].color, pares[i].talle); }

  function etiqueta() { return n > 1 ? 'Agregar ' + n + ' pares' : 'Agregar al carrito'; }
  function boton(txt) {
    var b = document.querySelector('form.js-product-form input.js-addtocart:not(.js-addtocart-placeholder)'); if (!b) return;
    var t = txt || etiqueta(); b.value = t; b.setAttribute('data-add-to-cart-label', t); flotante();
  }
  function flotante() {
    var f = document.getElementById('nube-sdk-slot-edge_bottom_center'); if (!f) return;
    var w = document.createTreeWalker(f, NodeFilter.SHOW_TEXT), x, t = etiqueta();
    while ((x = w.nextNode())) if (/Agregar/.test(x.nodeValue) && x.nodeValue.trim() !== t) x.nodeValue = t;
  }
  setInterval(function () { if (armado) flotante(); }, 700);

  function elegirN(k) {
    n = k; aviso = '';
    while (pares.length < n) pares.push({ m: null, color: null, talle: '' });
    var f = primerFalta(); abierto = f;
    pintar();
  }
  function avanzar(i) {
    if (completo(pares[i], i)) { var f = primerFalta(); abierto = f; aviso = ''; }
    pintar();
    var c = box.querySelector('.lx7-op'); if (c && abierto !== i) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function armar() {
    var form = document.querySelector('form.js-product-form'), acc = form && form.querySelector('.product-actions');
    if (!acc || armado) return !!armado;
    armado = true;
    var st = document.createElement('style'); st.id = 'lx7-css'; st.textContent = css; document.head.appendChild(st);
    box = document.createElement('div'); box.className = 'lx7'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Promo y pares');
    acc.parentNode.insertBefore(box, acc);
    document.body.classList.add('lx-pk-on');
    var fd = new FormData(form), a = fd.get('variation[0]'), b = fd.get('variation[1]');
    pares = [{ m: PAG, color: esTalle(a) ? b : a, talle: '' }];
    box.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-n]'))) return elegirN(+t.getAttribute('data-n'));
      if (e.target.closest('[data-guia]')) { var g = document.querySelector('.lx-qt'); if (g) g.click(); return; }
      if ((t = e.target.closest('[data-abrir]'))) { abierto = +t.getAttribute('data-abrir'); aviso = ''; return pintar(); }
      var caja = e.target.closest('.lx7-op'); if (!caja) return;
      var i = +caja.getAttribute('data-i'), p = pares[i];
      if ((t = e.target.closest('[data-m]'))) {
        p.m = t.getAttribute('data-m'); p.color = t.getAttribute('data-c');
        var v = variante(p, i); if (p.talle && !(v && v.available)) p.talle = '';
        sincro(); return avanzar(i);
      }
      if ((t = e.target.closest('[data-t]')) && !t.disabled) {
        p.talle = t.getAttribute('data-t');
        if (!p.m) { p.m = PAG; }
        if (!p.color) { pintar(); return; }
        sincro(); return avanzar(i);
      }
    });
    elegirN(n);
    return true;
  }

  function sumar(pid, v) {
    var fd = new FormData();
    fd.append('add_to_cart', pid);
    if (v) { fd.append('variation[0]', v.option0); fd.append('variation[1]', v.option1); }
    fd.append('quantity', '1');
    return fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } })
      .then(function (r) { return r.json(); }).then(function (j) { if (!j || j.success === false) throw new Error('no'); });
  }
  function faltaAviso(i) {
    var p = pares[i];
    aviso = !p.m || !p.color ? 'Falta elegir el modelo y color del ' + titulo(i).toLowerCase() + '.' : 'Falta elegir el talle del ' + titulo(i).toLowerCase() + '.';
    abierto = i; pintar();
    var c = box.querySelector('.lx7-op'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function agregar(btn) {
    var f = primerFalta(); if (f >= 0) return faltaAviso(f);
    var ni = idxNativo(), items = [], conExtra = false;
    for (var i = 0; i < n; i++) {
      if (i === ni) continue;
      var v = variante(pares[i], i); items.push({ pid: base(pares[i].m, i).id, v: v });
      if (esExtra(i)) conExtra = true;
    }
    if (ni >= 0) nativo(pares[ni].color, pares[ni].talle);
    boton('Agregando…'); if (btn) btn.disabled = true;
    var cadena = Promise.resolve();
    items.forEach(function (it) { cadena = cadena.then(function () { return sumar(it.pid, it.v); }); });
    cadena.then(function () { return conExtra ? sumar(BOLSA).catch(function () {}) : null; }).then(function () {
      if (btn) btn.disabled = false; boton();
      if (ni >= 0 && btn) { pasar = true; btn.click(); setTimeout(function () { pasar = false; }, 400); }
      else location.href = '/comprar/';
    }).catch(function () { if (btn) btn.disabled = false; boton(); aviso = 'No se pudo agregar. Probá de nuevo.'; pintar(); });
  }
  document.addEventListener('click', function (e) {
    if (!armado || pasar || !e.target.closest) return;
    var btn = e.target.closest('form.js-product-form .js-addtocart');
    var flot = e.target.closest('#nube-sdk-slot-edge_bottom_center');
    if (!btn && !flot) return;
    e.preventDefault(); e.stopImmediatePropagation();
    agregar(document.querySelector('form.js-product-form input.js-addtocart:not(.js-addtocart-placeholder)'));
  }, true);

  var otro = PRODS[0].slug === PAG ? PRODS[1].slug : PRODS[0].slug, falta = 3;
  function uno() { if (--falta === 0) arrancar(); }
  traer(otro).then(function (d) { datos[otro] = d; }).catch(function () {}).then(uno);
  traer(EXTRA[otro]).then(function (d) { extras[otro] = d; }).catch(function () {}).then(uno);
  traer(EXTRA[PAG]).then(function (d) { extras[PAG] = d; }).catch(function () {}).then(uno);
  function arrancar() {
    var tries = 0, t = setInterval(function () {
      if (++tries > 80) return clearInterval(t);
      var mio = document.querySelector('form.js-product-form [data-variants], [data-variants]'); if (!mio) return;
      if (!datos[PAG]) datos[PAG] = leer('data-variants="' + mio.getAttribute('data-variants').replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"');
      if (armar()) clearInterval(t);
    }, 150);
  }
})();
