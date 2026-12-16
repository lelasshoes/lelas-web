/* Lelas - Ficha Ceci y Birken Meli: pack v10 «ARMÁ TU PEDIDO» pulido (talle se repite, 1.er par fijo, «+ $X» en sumar, al final abre el carrito, festejo al ganar premio; v11: par completo se cierra solo, teclado; v13: total con transferencia primero y tarjeta en cuotas abajo (como la ficha), mensaje tocable, hoja centrada en compu, sin línea de bolsa repetida; v12: foto grande al color, par GRATIS vacío resaltado, arranca sin esperar). v11 → ficha-pack-v11-untoque.js · v10 → ficha-pack-v10-pulido.js · v9 → ficha-pack-v9-arma.js
   Base: pack v9 «ARMÁ TU PEDIDO» (16/12, VISTA PREVIA, sin publicar).
   Concepto nuevo (dueño: «siempre la misma propuesta, quiero algo distinto y súper convincente»):
   ya no se elige una promo. La clienta va SUMANDO PARES y los premios se desbloquean solos, con una barra de premios:
     2 pares → 2x1 (el 2.º GRATIS) · 3 → 3.er par 40% OFF + bolsa de regalo · 4 → 2x1 doble · el que pase $150.000 → envío gratis.
   Cada par se elige igual (modelo Ceci/Meli, color y talle) en una hoja que sube desde abajo, con fotos grandes.
   El mensaje de arriba dice siempre cuánto cuesta el próximo par y qué gana («Sumá un 2.º par: ¡te sale GRATIS!»).
   Carrito: el par del modelo de la ficha va por el botón de siempre (píxeles/eventos); los demás por AJAX antes.
   Anteriores: v8 → ficha-pack-v8-ahorras.js · v7 → ficha-pack-v7-g.js · v6 → ficha-pack-v6-textos.js */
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
  var MAX = 5, ENVIO_GRATIS = 150000; /* envío gratis desde este total (el de Tiendanube); si cambia, cambiar acá */
  var datos = {}, extras = {}, pares = [], hoja = null, pasar = false, armado = false, box = null, aviso = '', festejo = null;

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
    var pd = parseFloat(String(vs[0].price_with_payment_discount_short || '').replace(/[^\d,]/g, '').replace(',', '.'));
    var tr = pd > 0 && pd < vs[0].price_number ? pd / vs[0].price_number : 1; /* 0,8 = 20% OFF por transferencia */
    return { id: vs[0].product_id, precio: vs[0].price_number, tr: tr, colores: colores, talles: talles, v: v };
  }
  function traer(slug) { return fetch('/productos/' + slug + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(leer); }

  /* ---------- precios y premios ---------- */
  function p() { return datos[PAG].precio; }
  function pe() { return (extras[PAG] || {}).precio || p(); }
  function total(k) { var dobles = Math.floor(k / 2), suelto = k % 2; return dobles * p() + (suelto ? (k === 1 ? p() : pe()) : 0); }
  function lista(k) { return k * p(); }
  function esExtra(i, k) { k = k || pares.length; return k > 1 && k % 2 === 1 && i === k - 1; }
  function kEnvio() { for (var k = 1; k <= MAX; k++) if (total(k) >= ENVIO_GRATIS) return k; return 0; }
  function premios() {
    var r = [{ k: 2, t: '2x1', ic: '✨' }, { k: 3, t: 'Bolsa', ic: '🎁' }], ke = kEnvio();
    if (ke) r.push({ k: ke, t: 'Envío gratis', ic: '🚚' });
    return r;
  }
  /* el precio del par suelto (3.º/5.º) llega aparte: hasta tenerlo no se muestra un precio que podría estar mal */
  function sabe(k) { return k % 2 === 0 || k === 1 || !!extras[PAG]; }
  function gancho() {
    var k = pares.length;
    if (k >= MAX) return '¡Llegaste al máximo de la promo! Tenés todos los premios.';
    var d = (total(k + 1) - total(k)) * (datos[PAG].tr || 1), que = '';
    if (!sabe(k + 1)) return 'Sumá un ' + ORD[k] + ' par con <b>40% OFF</b> + <b>bolsa de regalo</b>';
    if (k + 1 === 3) que = ' + <b>bolsa de regalo</b>';
    if (kEnvio() === k + 1) que += ' + <b>envío gratis</b>';
    return d <= 0 ? 'Sumá un ' + ORD[k] + ' par: <b>¡te sale GRATIS!</b>' + que
      : 'Sumá un ' + ORD[k] + ' par por solo <b>' + plata(d) + ' más</b>' + que;
  }

  /* ---------- estado de cada par ---------- */
  function base(slug, i, k) { return esExtra(i, k) ? extras[slug] : datos[slug]; }
  function variante(q, i) { var d = q.m && base(q.m, i); return d && q.color && q.talle ? d.v[q.color + '|' + q.talle] : null; }
  function completo(q, i) { var v = variante(q, i); return !!(v && v.available); }
  function talleComun() { for (var i = 0; i < pares.length; i++) if (pares[i].talle) return pares[i].talle; return ''; }
  function primerFalta() { for (var i = 0; i < pares.length; i++) if (!completo(pares[i], i)) return i; return -1; }

  var M = '#2B1A10', G = '#7A6A5F', R = '#9F1620', L = '#E8DFD6', V = '#2E7D32';
  var css = ''
    + 'body.lx-pk-on .js-product-variants,body.lx-pk-on .lx2-how{display:none!important}'
    + '.lx9{margin:4px 0 14px;font-family:Poppins,sans-serif;color:' + M + '}'
    + '.lx9 button,.lx9h button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.lx9-t{font-size:16px;font-weight:700;margin:0 0 10px}'
    + '.lx9-row{display:flex;gap:8px;padding:8px 8px 6px 2px;margin:0 -2px}'
    + '.lx9-s{position:relative;flex:1 1 0;min-width:60px;max-width:110px;border:1.5px solid ' + L + ';border-radius:14px;background:#fff;padding:6px 6px 8px;text-align:center;cursor:pointer}'
    + '.lx9-s img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;background:#F6F2EE;display:block}'
    + '.lx9-s b{display:block;font-size:11.5px;margin-top:5px;line-height:1.2}.lx9-s span{display:block;font-size:11px;color:' + G + '}'
    + '.lx9-s .falta{color:' + R + ';font-weight:600}.lx9-s.vacio{border:2px solid ' + V + ';animation:lx9lat 1.6s ease-in-out 3}'
    + '@keyframes lx9lat{0%,100%{box-shadow:0 0 0 0 rgba(46,125,50,0)}50%{box-shadow:0 0 0 5px rgba(46,125,50,.18)}}'
    + '.lx9-s .x{position:absolute;top:-7px;right:-7px;width:22px;height:22px;border-radius:50%;border:0;background:' + M + ';color:#fff!important;font-size:13px;line-height:22px;padding:0;z-index:2}'
    + '.lx9-s .gratis,.lx9-s .off{position:absolute;top:9px;left:50%;transform:translateX(-50%);white-space:nowrap;color:#fff;font-size:9px;font-weight:700;padding:2px 5px;border-radius:6px}'
    + '.lx9-s .gratis{background:' + V + '}.lx9-s .off{background:' + R + '}'
    + '.lx9-add{flex:1 1 0;min-width:60px;max-width:110px;border:2px dashed ' + R + '!important;border-radius:14px;background:#FFF6F4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:8px;min-height:140px}'
    + '.lx9-add i{font-style:normal;width:34px;height:34px;border-radius:50%;background:' + R + ';color:#fff;font-size:22px;line-height:34px}'
    + '.lx9-add small{font-size:11px;white-space:nowrap;font-weight:700;color:#fff;background:' + V + ';border-radius:6px;padding:1px 6px}'
    + '.lx9-add b{font-size:12px;color:' + R + ';line-height:1.2}'
    + '.lx9-g{background:#FFF6F4;border:1.5px solid #F3D3CF;border-radius:12px;padding:10px 12px;margin:10px 0 0;font-size:14px;line-height:1.35}'
    + '.lx9-g[data-sumar]{cursor:pointer}.lx9-g[data-sumar]:after{content:" ›";font-weight:700;color:' + R + '}'
    + '.lx9-g b{color:' + R + '}.lx9-g strong{display:block;color:' + V + ';font-size:15px;margin:0 0 3px}'
    + '.lx9-g.fest{background:#EEF7EE;border-color:#BFE0C0;animation:lx9pop .45s ease-out}'
    + '@keyframes lx9pop{0%{transform:scale(.94)}60%{transform:scale(1.03)}100%{transform:none}}'
    + '.lx9-bar{position:relative;margin:18px 30px 4px;height:6px;border-radius:6px;background:#EFE7E0}'
    + '.lx9-bar>i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:' + R + ';transition:width .35s}'
    + '.lx9-m{position:absolute;top:-10px;transform:translateX(-50%);text-align:center;width:76px}'
    + '.lx9-m u{display:block;margin:0 auto;width:26px;height:26px;border-radius:50%;background:#fff;border:2px solid #E2D6C8;font-size:12px;line-height:22px;text-decoration:none;color:#fff}'
    + '.lx9-m.on u{background:' + R + ';border-color:' + R + '}'
    + '.lx9-m small{display:block;font-size:10.5px;font-weight:600;color:' + G + ';margin-top:3px;line-height:1.15}.lx9-m.on small{color:' + R + '}'
    + '.lx9-sp{height:34px}'
    + '.lx9-tot{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;border-top:1px solid #EFE7E0;padding:10px 0 0;margin:6px 0 0;font-size:14px}'
    + '.lx9-tot b{font-size:21px}.lx9-tot s{font-size:13px;color:#A89A90}.lx9-tot em{font-style:normal;margin-left:0;background:' + R + ';color:#fff;font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px}'
    + '.lx9-tot .tr{font-size:13px;font-weight:600;color:' + M + '}'
    + '.lx9-tot .cu{flex-basis:100%;font-size:13px;color:' + G + ';margin-top:-4px}.lx9-tot .cu b{font-size:13px;color:' + M + '}'
    + '.lx9-tot .env{flex-basis:100%;font-size:13px;font-weight:600;color:' + V + '}'
    + '.lx9-e{font-size:13px;font-weight:600;color:' + R + ';margin:8px 0 0}.lx9-e:empty{display:none}'
    + '.lx9h{position:fixed;inset:0;z-index:2147483000;font-family:Poppins,sans-serif;color:' + M + '}'
    + '.lx9h-f{position:absolute;inset:0;background:rgba(20,10,5,.45)}'
    + '.lx9h-b{position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:#fff;border-radius:20px 20px 0 0;padding:14px 16px calc(16px + env(safe-area-inset-bottom));animation:lx9up .22s ease-out;max-width:560px;margin:0 auto}'
    + '@media(min-width:768px){.lx9h-b{top:50%;bottom:auto;transform:translateY(-50%);border-radius:20px;max-height:86vh;animation:none}}'
    + '@keyframes lx9up{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}'
    + '.lx9h-hd{display:flex;align-items:center;gap:8px;margin:0 0 4px}.lx9h-hd h4{flex:1;margin:0;font-size:18px;font-weight:700}'
    + '.lx9h-hd .c{border:0;background:#F4EFEA;width:34px;height:34px;border-radius:50%;font-size:18px}'
    + '.lx9h-sub{font-size:13px;color:' + G + ';margin:0 0 6px}.lx9h-sub b{color:' + V + '}.lx9h-sub b.off{color:' + R + '}'
    + '.lx9h-l{font-size:13px;font-weight:700;margin:12px 0 6px}'
    + '.lx9h-gr{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}'
    + '.lx9h-gr button{border:2px solid ' + L + ';border-radius:12px;background:#F6F2EE;padding:0 0 5px;font-size:11.5px;overflow:hidden}'
    + '.lx9h-gr button.on{border:2.5px solid ' + M + ';background:#fff;font-weight:700}.lx9h-gr img{width:100%;aspect-ratio:1;object-fit:cover;display:block;margin-bottom:4px}'
    + '.lx9h-ta{display:flex;gap:8px}.lx9h-ta button{flex:1;border:1.5px solid ' + L + ';border-radius:12px;padding:12px 0;font-size:16px;font-weight:600;background:#fff}'
    + '.lx9h-ta button.on{background:' + M + ';color:#fff;border-color:' + M + '}.lx9h-ta button[disabled]{opacity:.35;text-decoration:line-through}'
    + '.lx9h-qt{float:right;font-weight:600;color:' + R + ';text-decoration:underline;cursor:pointer}'
    + '.lx9h-ok{display:block;width:100%;margin:16px 0 0;border:0;border-radius:14px;background:' + R + ';color:#fff!important;font-size:16px;font-weight:700;padding:15px 0}'
    + '.lx9h-ok[disabled]{background:#D9CFC7}.lx9h-ok.ya{background:' + V + '}';

  /* ---------- pintar ---------- */
  function pintar() {
    if (!box) return;
    var k = pares.length, h = '<p class="lx9-t">Armá tu pedido</p><div class="lx9-row">';
    pares.forEach(function (q, i) {
      var ok = completo(q, i), img = q.m && q.color ? foto(q.m, q.color) : foto(PAG, datos[PAG].colores[0]);
      var gratis = i % 2 === 1, off = esExtra(i);
      h += '<div class="lx9-s' + (gratis && !q.color ? ' vacio' : '') + '" data-abrir="' + i + '" role="button" tabindex="0" aria-label="' + ORD[i] + ' par">'
        + (i > 0 ? '<button type="button" class="x" data-quitar="' + i + '" aria-label="Quitar ' + ORD[i] + ' par">×</button>' : '')
        + '<img src="' + img + '" alt=""' + (q.color ? '' : ' style="opacity:.35"') + '>' + (gratis ? '<span class="gratis">GRATIS</span>' : '') + (off ? '<span class="off">40% OFF</span>' : '')
        + '<b>' + (q.m && q.color ? esc(nombre(q.m) + ' ' + q.color) : gratis ? 'Tu par GRATIS' : ORD[i] + ' par') + '</b>'
        + (ok ? '<span>Talle ' + esc(q.talle) + '</span>' : '<span class="falta">' + (q.color ? 'Elegí talle' : 'Tocá y elegilo') + '</span>') + '</div>';
    });
    if (k < MAX) { var dd = (total(k + 1) - total(k)) * (datos[PAG].tr || 1); h += '<button type="button" class="lx9-add" data-sumar="1"><i>+</i><b>Sumá otro par</b>' + (sabe(k + 1) ? '<small>' + (dd <= 0 ? 'GRATIS' : '+ ' + plata(dd)) + '</small>' : '') + '</button>'; }
    var FEST = { '2x1': '¡Ganaste el 2x1: tu 2.º par es GRATIS!', 'Bolsa': '¡Ganaste la bolsa de regalo!', 'Envío gratis': '¡Ganaste el envío gratis!' };
    h += '</div><div class="lx9-g' + (festejo ? ' fest' : '') + '" aria-live="polite"' + (k < MAX ? ' data-sumar="1" role="button" tabindex="0"' : '') + '>' + (festejo ? '<strong>🎉 ' + FEST[festejo.t] + '</strong>' : '') + gancho() + '</div>';
    festejo = null;
    var pr = premios(), ultimo = pr[pr.length - 1].k, ancho = Math.min(100, Math.max(0, (k - 1) / (ultimo - 1) * 100));
    h += '<div class="lx9-bar"><i style="width:' + ancho + '%"></i>' + pr.map(function (x) {
      return '<span class="lx9-m' + (k >= x.k ? ' on' : '') + '" style="left:' + ((x.k - 1) / (ultimo - 1) * 100) + '%"><u>' + (k >= x.k ? '✓' : x.ic) + '</u><small>' + x.k + ' pares<br>' + x.t + '</small></span>';
    }).join('') + '</div><div class="lx9-sp"></div>';
    var t = total(k), l = lista(k), tr = datos[PAG].tr || 1;
    /* igual que la ficha y el carrito: primero transferencia, abajo tarjeta en cuotas */
    h += '<div class="lx9-tot">Total <b>' + plata(t * tr) + '</b>' + (tr < 1 ? '<span class="tr">con transferencia</span>' : '')
      + (l > t ? '<em>Ahorrás ' + plata(l - t) + '</em>' : '')
      + '<span class="cu">' + (tr < 1 ? 'o ' + plata(t) + ' con tarjeta en ' : 'o ') + '3 cuotas sin interés de <b>' + plata(Math.ceil(t / 3)) + '</b></span>'
      + (t >= ENVIO_GRATIS ? '<span class="env">🚚 Con envío gratis</span>' : '') + '</div>'
      + '<p class="lx9-e">' + esc(aviso) + '</p>';
    box.innerHTML = h;
    boton();
  }

  function abrirHoja(i) {
    cerrarHoja();
    var q = pares[i];
    hoja = document.createElement('div'); hoja.className = 'lx9h'; hoja.setAttribute('role', 'dialog'); hoja.setAttribute('aria-label', 'Elegí tu ' + ORD[i] + ' par');
    var gratis = i % 2 === 1, off = esExtra(i);
    var sub = gratis ? 'Este par te sale <b>GRATIS</b> con el 2x1. Podés elegir Ceci o Meli.' : off ? 'Este par tiene <b class="off">40% OFF</b> y suma la bolsa de regalo.' : 'Tocá la sandalia que quieras y elegí tu talle.';
    var h = '<div class="lx9h-f" data-cerrar="1"></div><div class="lx9h-b"><div class="lx9h-hd"><h4>Elegí tu ' + ORD[i] + ' par</h4><button type="button" class="c" data-cerrar="1" aria-label="Cerrar">×</button></div><p class="lx9h-sub">' + sub + '</p>';
    PRODS.forEach(function (pr) {
      var d = base(pr.slug, i); if (!d) return;
      h += '<p class="lx9h-l">' + pr.nombre + '</p><div class="lx9h-gr">' + d.colores.map(function (c) {
        return '<button type="button" data-m="' + pr.slug + '" data-c="' + esc(c) + '"' + (q.m === pr.slug && q.color === c ? ' class="on"' : '') + '><img src="' + foto(pr.slug, c) + '" alt="">' + esc(c) + '</button>';
      }).join('') + '</div>';
    });
    var d = base(q.m || PAG, i);
    h += '<p class="lx9h-l">Talle' + (document.querySelector('.lx-qt') ? '<a class="lx9h-qt" data-guia="1">¿Qué talle soy?</a>' : '') + '</p><div class="lx9h-ta">' + d.talles.map(function (t) {
      var v = q.color && d.v[q.color + '|' + t], sin = q.color && (!v || !v.available);
      return '<button type="button" data-t="' + esc(t) + '"' + (t === q.talle ? ' class="on"' : '') + (sin ? ' disabled' : '') + '>' + esc(t) + '</button>';
    }).join('') + '</div>';
    var listo = completo(q, i);
    h += '<button type="button" class="lx9h-ok" data-listo="1"' + (listo ? '' : ' disabled') + '>' + (listo ? 'Listo ✓ ' + esc(nombre(q.m) + ' ' + q.color) + ' · ' + esc(q.talle) : (!q.color ? 'Elegí la sandalia' : 'Elegí el talle')) + '</button></div>';
    hoja.innerHTML = h;
    document.body.appendChild(hoja);
    document.documentElement.style.overflow = 'hidden';
    hoja.addEventListener('click', function (e) {
      var t;
      if (e.target.closest('[data-cerrar]')) { clearTimeout(reloj); return cerrarHoja(); }
      if (e.target.closest('[data-guia]')) { var g = document.querySelector('.lx-qt'); if (g) { cerrarHoja(); g.click(); } return; }
      if ((t = e.target.closest('[data-m]'))) {
        q.m = t.getAttribute('data-m'); q.color = t.getAttribute('data-c'); verFoto(q.m, q.color);
        var v = variante(q, i); if (q.talle && !(v && v.available)) q.talle = '';
        sincro(); pintar(); refrescarHoja(i); return solo(i);
      }
      if ((t = e.target.closest('[data-t]')) && !t.disabled) { q.talle = t.getAttribute('data-t'); pares.forEach(function (o) { if (!o.talle) o.talle = q.talle; }); if (!q.m) q.m = PAG; sincro(); pintar(); refrescarHoja(i); return solo(i); }
      if (e.target.closest('[data-listo]') && completo(q, i)) terminar();
    });
  }
  function terminar() {
    clearTimeout(reloj); aviso = ''; cerrarHoja();
    var hit = premios().filter(function (x) { return x.k === pares.length; })[0];
    festejo = hit && primerFalta() < 0 ? hit : null;
    pintar();
  }
  var reloj = 0;
  /* si con ese toque el par quedó completo, se cierra solo (se ve el ✓ un instante) */
  function solo(i) {
    clearTimeout(reloj);
    if (!completo(pares[i], i) || !hoja) return;
    var b = hoja.querySelector('.lx9h-ok'); if (b) b.classList.add('ya');
    reloj = setTimeout(terminar, 650);
  }
  function refrescarHoja(i) { var y = hoja && hoja.querySelector('.lx9h-b').scrollTop; abrirHoja(i); var b = hoja.querySelector('.lx9h-b'); b.style.animation = 'none'; b.scrollTop = y || 0; }
  function cerrarHoja() { if (hoja) { hoja.remove(); hoja = null; document.documentElement.style.overflow = ''; } }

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
  function verFoto(slug, color) {
    if (slug !== PAG || !datos[PAG]) return;
    var v = datos[PAG].v[color + '|' + datos[PAG].talles[0]], sl = v && document.querySelectorAll('.js-product-slide');
    if (!sl) return;
    for (var j = 0; j < sl.length; j++) if (sl[j].getAttribute('data-image') == v.image) {
      var c = sl[j].closest('.swiper-container, .swiper'); if (c && c.swiper) c.swiper.slideTo(j); return;
    }
  }
  function idxNativo() { for (var i = 0; i < pares.length; i++) if (!esExtra(i) && pares[i].m === PAG) return i; return -1; }
  function sincro() { var i = idxNativo(); if (i >= 0) nativo(pares[i].color, pares[i].talle); }

  function etiqueta() { var k = pares.length; return k > 1 ? 'Agregar ' + k + ' pares' : 'Agregar al carrito'; }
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

  function armar() {
    var form = document.querySelector('form.js-product-form'), acc = form && form.querySelector('.product-actions');
    if (!acc || armado) return !!armado;
    armado = true;
    var st = document.createElement('style'); st.id = 'lx9-css'; st.textContent = css; document.head.appendChild(st);
    box = document.createElement('div'); box.className = 'lx9'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Armá tu pedido');
    acc.parentNode.insertBefore(box, acc);
    document.body.classList.add('lx-pk-on');
    var fd = new FormData(form), a = fd.get('variation[0]'), b = fd.get('variation[1]');
    pares = [{ m: PAG, color: esTalle(a) ? b : a, talle: '' }, { m: null, color: null, talle: '' }]; /* arranca con 2: el 2.º GRATIS a la vista */
    box.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-quitar]'))) { e.stopPropagation(); pares.splice(+t.getAttribute('data-quitar'), 1); aviso = ''; sincro(); return pintar(); }
      if (e.target.closest('[data-sumar]')) { if (pares.length < MAX) { pares.push({ m: null, color: null, talle: talleComun() }); pintar(); abrirHoja(pares.length - 1); } return; }
      if ((t = e.target.closest('[data-abrir]'))) return abrirHoja(+t.getAttribute('data-abrir'));
    });
    box.addEventListener('keydown', function (e) { if (e.target.matches && e.target.matches('.lx9-g[data-sumar]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return e.target.click(); }
      var t = e.target.closest && e.target.closest('[data-abrir]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrirHoja(+t.getAttribute('data-abrir')); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hoja) { clearTimeout(reloj); cerrarHoja(); } });
    pintar();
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
  function cuenta() {
    return fetch('/comprar/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html'), c = 0;
      [].forEach.call(d.querySelectorAll('.js-cart-item[data-item-id]'), function (e) { var q = e.querySelector('input[name^="quantity"]'); c += q ? +q.value || 1 : 1; });
      return c;
    }).catch(function () { return 0; });
  }
  /* espera a que estén todos los pares en el carrito y lo abre (máx. 8 s) */
  function alCarrito(esperado, n) {
    cuenta().then(function (c) { if (c >= esperado || n > 16) location.href = '/comprar/'; else setTimeout(function () { alCarrito(esperado, n + 1); }, 500); });
  }
  function agregar(btn) {
    var f = primerFalta();
    if (f >= 0) { aviso = 'Falta elegir ' + (pares[f].color ? 'el talle del ' : 'el ') + ORD[f] + ' par.'; pintar(); return abrirHoja(f); }
    /* bolsa de regalo «gratis con tu 3.º par»: desde 3 pares (también con 4), como promete la barra */
    var ni = idxNativo(), items = [], conExtra = pares.length >= 3, esperado = pares.length;
    for (var i = 0; i < pares.length; i++) {
      if (i === ni) continue;
      items.push({ pid: base(pares[i].m, i).id, v: variante(pares[i], i) });
    }
    if (ni >= 0) nativo(pares[ni].color, pares[ni].talle);
    boton('Agregando…'); if (btn) btn.disabled = true;
    var cadena = cuenta().then(function (c) { esperado += c; });
    items.forEach(function (it) { cadena = cadena.then(function () { return sumar(it.pid, it.v); }); });
    cadena.then(function () { return conExtra ? sumar(BOLSA).catch(function () {}) : null; }).then(function () {
      if (btn) btn.disabled = false; boton();
      if (conExtra) esperado += 1;
      if (ni >= 0 && btn) { pasar = true; btn.click(); setTimeout(function () { pasar = false; }, 400); }
      if (pares.length > 1 || ni < 0) alCarrito(esperado, 0);
    }).catch(function () { if (btn) btn.disabled = false; boton(); aviso = 'No se pudo agregar. Probá de nuevo.'; pintar(); });
  }
  document.addEventListener('click', function (e) {
    if (!armado || pasar || !e.target.closest) return;
    var btn = e.target.closest('form.js-product-form .js-addtocart'), flot = e.target.closest('#nube-sdk-slot-edge_bottom_center');
    if (!btn && !flot) return;
    e.preventDefault(); e.stopImmediatePropagation();
    agregar(document.querySelector('form.js-product-form input.js-addtocart:not(.js-addtocart-placeholder)'));
  }, true);

  var otro = PRODS[0].slug === PAG ? PRODS[1].slug : PRODS[0].slug, falta = 3;
  function uno() { --falta; }
  function llego() { if (armado && !hoja) pintar(); }
  traer(otro).then(function (d) { datos[otro] = d; llego(); }).catch(function () {}).then(uno);
  traer(EXTRA[otro]).then(function (d) { extras[otro] = d; llego(); }).catch(function () {}).then(uno);
  traer(EXTRA[PAG]).then(function (d) { extras[PAG] = d; llego(); }).catch(function () {}).then(uno);
  arrancar();
  function arrancar() {
    var tries = 0, t = setInterval(function () {
      if (++tries > 80) return clearInterval(t);
      var mio = document.querySelector('[data-variants]'); if (!mio) return;
      if (!datos[PAG]) datos[PAG] = leer('data-variants="' + mio.getAttribute('data-variants').replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"');
      if (armar()) clearInterval(t);
    }, 150);
  }
})();
