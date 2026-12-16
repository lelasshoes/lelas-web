/* Maquetas del pack (16/12, solo para elegir estilo; sin lógica de carrito). Uso: window.lxMaqueta('A'|'B'|'C') en la ficha. */
(function () {
  var F = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-web@58ccf0505351b431fe4b5642f2f7fdf6a7edbb0e/web/colores/';
  var C = ['negro', 'beige', 'verde', 'marron'];
  var fotos = C.map(function (c) { return F + 'ceci-' + c + '.webp'; }).concat(C.map(function (c) { return F + 'meli-' + c + '.webp'; }));
  var M = '#2B1A10', G = '#7A6A5F', R = '#9F1620', L = '#E8DFD6';
  function chips(sel) {
    return '<div class="mq-ch">' + fotos.map(function (u, i) { return '<span' + (i === sel ? ' class="on"' : '') + '><img src="' + u + '"></span>'; }).join('') + '</div>';
  }
  var css = ''
    + '.mq{margin:8px 0 16px;font-family:Poppins,sans-serif;color:' + M + '}'
    + '.mq-t{font-size:14px;font-weight:600;margin:0 0 8px}'
    + '.mq-ch{display:flex;gap:5px;overflow-x:auto;padding:2px 0}'
    + '.mq-ch span{flex:0 0 38px;height:38px;border-radius:8px;border:1.5px solid ' + L + ';overflow:hidden;background:#F6F2EE}'
    + '.mq-ch span.on{border:2px solid ' + M + '}'
    + '.mq-ch img{width:100%;height:100%;object-fit:cover;display:block}'
    + '.mq-pl{font-size:12px;color:' + G + ';margin:10px 0 5px}'
    /* A: minimal */
    + '.mqA-seg{display:flex;border:1.5px solid ' + L + ';border-radius:10px;overflow:hidden}'
    + '.mqA-seg span{flex:1;text-align:center;padding:10px 0;font-size:14px;font-weight:600;border-left:1.5px solid ' + L + '}'
    + '.mqA-seg span:first-child{border-left:0}.mqA-seg span.on{background:' + M + ';color:#fff}'
    + '.mqA-p{margin:10px 0 0;font-size:15px}.mqA-p b{font-size:18px}.mqA-p s{color:#A89A90;font-size:13px;margin-left:6px}'
    /* B: tarjetas con foto */
    + '.mqB-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}'
    + '.mqB-c{position:relative;border:1.5px solid ' + L + ';border-radius:12px;padding:10px 6px 8px;text-align:center;background:#fff;box-shadow:0 2px 6px rgba(43,26,16,.06)}'
    + '.mqB-c.on{border:2px solid ' + R + '}'
    + '.mqB-im{height:44px;display:flex;justify-content:center;margin:0 0 6px}'
    + '.mqB-im img{width:40px;height:40px;object-fit:cover;border-radius:8px;border:2px solid #fff;margin-left:-14px;background:#F6F2EE}.mqB-im img:first-child{margin-left:0}'
    + '.mqB-n{font-size:13px;font-weight:600}.mqB-pr{font-size:15px;font-weight:700;margin-top:2px}.mqB-s{font-size:11px;color:#A89A90;text-decoration:line-through}'
    + '.mqB-b{position:absolute;top:-9px;left:50%;transform:translateX(-50%);background:' + R + ';color:#fff;font-size:9px;font-weight:700;padding:2px 7px;border-radius:999px;white-space:nowrap}'
    /* C: lista tipo apps de packs */
    + '.mqC-o{border:1.5px solid ' + L + ';border-radius:12px;margin:0 0 8px;background:#fff}'
    + '.mqC-o.on{border:2px solid ' + R + ';background:#FFFAF8}'
    + '.mqC-h{display:flex;align-items:center;gap:10px;padding:11px 12px}'
    + '.mqC-r{width:18px;height:18px;border-radius:50%;border:2px solid #CBBDB1;flex:0 0 18px}'
    + '.mqC-o.on .mqC-r{border-color:' + R + ';box-shadow:inset 0 0 0 3px #fff;background:' + R + '}'
    + '.mqC-n{font-size:15px;font-weight:600;flex:1}.mqC-n em{font-style:normal;display:inline-block;margin-left:6px;font-size:10.5px;font-weight:700;color:' + R + ';background:#FBE9E7;padding:2px 6px;border-radius:6px}'
    + '.mqC-pr{text-align:right;line-height:1.1}.mqC-pr b{font-size:16px}.mqC-pr s{display:block;font-size:11px;color:#A89A90}'
    + '.mqC-in{padding:0 12px 12px}'
    /* D: mezcla simple — lista para marcar con fotos, solo 1/2/3, color grande */
    + '.mqD-t{font-size:15px;font-weight:700;margin:0 0 8px}'
    + '.mqD-o{display:flex;align-items:center;gap:10px;border:1.5px solid ' + L + ';border-radius:14px;padding:10px 12px;margin:0 0 8px;background:#fff;position:relative}'
    + '.mqD-o.on{border:2.5px solid ' + R + ';background:#FFFAF8}'
    + '.mqD-r{width:22px;height:22px;border-radius:50%;border:2px solid #CBBDB1;flex:0 0 22px}'
    + '.mqD-o.on .mqD-r{border-color:' + R + ';background:' + R + ';box-shadow:inset 0 0 0 4px #fff}'
    + '.mqD-im{display:flex;flex:0 0 auto}.mqD-im img{width:38px;height:38px;object-fit:cover;border-radius:8px;border:2px solid #fff;background:#F6F2EE;margin-left:-16px}.mqD-im img:first-child{margin-left:0}'
    + '.mqD-x{flex:1;line-height:1.2}.mqD-x b{font-size:16px;display:block}.mqD-x small{font-size:12.5px;color:' + R + ';font-weight:600}'
    + '.mqD-pr{text-align:right;line-height:1.15}.mqD-pr b{font-size:17px}.mqD-pr s{display:block;font-size:11.5px;color:#A89A90}'
    + '.mqD-tag{position:absolute;top:-10px;right:12px;background:' + R + ';color:#fff;font-size:10px;font-weight:700;padding:2px 8px;border-radius:999px}'
    + '.mqD-col{margin:4px 0 14px}.mqD-col p{font-size:14px;font-weight:600;margin:0 0 6px}'
    + '.mqD-g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}'
    + '.mqD-g div{border:1.5px solid ' + L + ';border-radius:10px;overflow:hidden;text-align:center;font-size:11.5px;padding-bottom:4px;background:#F6F2EE}'
    + '.mqD-g div.on{border:2.5px solid ' + M + '}.mqD-g img{width:100%;aspect-ratio:1;object-fit:cover;display:block;margin-bottom:3px}'
    /* E: los colores de TODOS los pares en el mismo lugar (se oculta el color de arriba) */
    + 'body.mqE .js-color-variants-container{display:none!important}'
    + '.mqE-pa{display:flex;align-items:center;gap:8px;margin:0 0 8px}'
    + '.mqE-pa>b{flex:0 0 48px;font-size:13px;line-height:1.1}'
    + '.mqE-pa .mqD-g{flex:1;gap:5px}.mqE-pa .mqD-g div{font-size:10.5px}'
    /* F: cada par elige entre las 8 fotos (Ceci arriba, Meli abajo) */
    + 'body.mqF .js-color-variants-container{display:none!important}'
    + '.mqF-p{border:1.5px solid ' + L + ';border-radius:14px;padding:10px 10px 6px;margin:0 0 8px;background:#fff}'
    + '.mqF-h{font-size:14px;font-weight:700;margin:0 0 8px}.mqF-h span{font-weight:500;color:' + G + '}'
    + '.mqF-r{display:flex;align-items:center;gap:6px;margin:0 0 6px}'
    + '.mqF-r>b{flex:0 0 38px;font-size:12px;font-weight:600;color:' + G + '}'
    + '.mqF-r .t{flex:1;aspect-ratio:1;border:1.5px solid ' + L + ';border-radius:10px;overflow:hidden;background:#F6F2EE}'
    + '.mqF-r .t.on{border:2.5px solid ' + M + '}.mqF-r img{width:100%;height:100%;object-fit:cover;display:block}'
    /* G: cada par elige modelo, color Y talle; un par abierto a la vez (se ocultan color y talle de arriba) */
    + 'body.mqG .js-product-variants{display:none!important}'
    + '.mqG-ok{display:flex;align-items:center;gap:10px;border:1.5px solid ' + L + ';border-radius:14px;padding:8px 12px 8px 8px;margin:0 0 8px;background:#fff}'
    + '.mqG-ok img{width:48px;height:48px;border-radius:10px;object-fit:cover;background:#F6F2EE}'
    + '.mqG-ok div{flex:1;line-height:1.25}.mqG-ok b{font-size:14px;display:block}.mqG-ok span{font-size:13px;color:' + G + '}'
    + '.mqG-ok a{font-size:13px;font-weight:600;color:' + R + ';text-decoration:underline}'
    + '.mqG-ok i{font-style:normal;color:#2E7D32;font-weight:700;margin-right:4px}'
    + '.mqG-op{border:2.5px solid ' + M + ';border-radius:14px;padding:10px 10px 12px;margin:0 0 8px;background:#fff}'
    + '.mqG-op .mqF-h{margin-bottom:6px}.mqG-l{font-size:12.5px;font-weight:600;color:' + G + ';margin:8px 0 5px}'
    + '.mqG-ta{display:flex;gap:6px}.mqG-ta span{flex:1;text-align:center;border:1.5px solid ' + L + ';border-radius:10px;padding:9px 0;font-size:15px;font-weight:600}'
    + '.mqG-ta span.on{background:' + M + ';color:#fff;border-color:' + M + '}';
  window.lxMaqueta = function (k) {
    document.querySelectorAll('.lx-pk,.mq').forEach(function (e) { e.remove(); });
    if (!document.getElementById('mq-css')) { var s = document.createElement('style'); s.id = 'mq-css'; s.textContent = css; document.head.appendChild(s); }
    var acc = document.querySelector('form.js-product-form .product-actions');
    var d = document.createElement('div'); d.className = 'mq';
    if (k === 'A') d.innerHTML = '<p class="mq-t">Cantidad</p><div class="mqA-seg"><span>1</span><span class="on">2</span><span>3</span><span>4</span><span>5</span></div>'
      + '<p class="mqA-p">2 pares <b>$66.656</b><s>$133.312</s></p><p class="mq-pl">Tu 2.º par</p>' + chips(5);
    if (k === 'B') d.innerHTML = '<div class="mqB-row">'
      + '<div class="mqB-c"><div class="mqB-im"><img src="' + fotos[0] + '"></div><div class="mqB-n">1 par</div><div class="mqB-pr">$66.656</div><div class="mqB-s">&nbsp;</div></div>'
      + '<div class="mqB-c on"><span class="mqB-b">2x1</span><div class="mqB-im"><img src="' + fotos[0] + '"><img src="' + fotos[5] + '"></div><div class="mqB-n">2 pares</div><div class="mqB-pr">$66.656</div><div class="mqB-s">$133.312</div></div>'
      + '<div class="mqB-c"><span class="mqB-b">+ BOLSA</span><div class="mqB-im"><img src="' + fotos[0] + '"><img src="' + fotos[5] + '"><img src="' + fotos[2] + '"></div><div class="mqB-n">3 pares</div><div class="mqB-pr">$106.646</div><div class="mqB-s">$199.968</div></div>'
      + '</div><p class="mq-pl">Elegí tu 2.º par</p>' + chips(5);
    if (k === 'C') d.innerHTML = ''
      + '<div class="mqC-o"><div class="mqC-h"><span class="mqC-r"></span><span class="mqC-n">1 par</span><span class="mqC-pr"><b>$66.656</b></span></div></div>'
      + '<div class="mqC-o on"><div class="mqC-h"><span class="mqC-r"></span><span class="mqC-n">2 pares <em>2x1</em></span><span class="mqC-pr"><b>$66.656</b><s>$133.312</s></span></div><div class="mqC-in"><p class="mq-pl" style="margin-top:0">Tu 2.º par</p>' + chips(5) + '</div></div>'
      + '<div class="mqC-o"><div class="mqC-h"><span class="mqC-r"></span><span class="mqC-n">3 pares <em>+ BOLSA</em></span><span class="mqC-pr"><b>$106.646</b><s>$199.968</s></span></div></div>';
    if (k === 'D') {
      var nom = ['Negro', 'Beige', 'Verde', 'Marrón'];
      d.innerHTML = '<p class="mqD-t">Elegí tu promo</p>'
        + '<div class="mqD-o"><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"></span><span class="mqD-x"><b>1 par</b></span><span class="mqD-pr"><b>$66.656</b></span></div>'
        + '<div class="mqD-o on"><span class="mqD-tag">LA MÁS ELEGIDA</span><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"><img src="' + fotos[1] + '"></span><span class="mqD-x"><b>2 pares</b><small>Pagás solo 1</small></span><span class="mqD-pr"><b>$66.656</b><s>$133.312</s></span></div>'
        + '<div class="mqD-o"><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"><img src="' + fotos[1] + '"><img src="' + fotos[2] + '"></span><span class="mqD-x"><b>3 pares</b><small>+ bolsa de regalo</small></span><span class="mqD-pr"><b>$106.646</b><s>$199.968</s></span></div>'
        + '<div class="mqD-col"><p>¿De qué color querés el 2.º par?</p><div class="mqD-g">'
        + [0, 1, 2, 3].map(function (i) { return '<div' + (i === 1 ? ' class="on"' : '') + '><img src="' + fotos[i] + '">' + nom[i] + '</div>'; }).join('')
        + '</div></div>';
    }
    document.body.classList.toggle('mqE', k === 'E');
    document.body.classList.toggle('mqF', k === 'F');
    document.body.classList.toggle('mqG', k === 'G' || k === 'G3');
    if (k === 'G' || k === 'G3') {
      var ng = ['Negro', 'Beige', 'Verde', 'Marrón'];
      var nomb = function (s) { return (s < 4 ? 'Ceci ' : 'Meli ') + ng[s % 4]; };
      var listo = function (t, s, ta) { return '<div class="mqG-ok"><img src="' + fotos[s] + '"><div><b><i>✓</i>' + t + '</b><span>' + nomb(s) + ' · Talle ' + ta + '</span></div><a>Cambiar</a></div>'; };
      var abierto = function (t, s, ta) {
        var r = function (mod, off) { return '<div class="mqF-r"><b>' + mod + '</b>' + [0, 1, 2, 3].map(function (i) { return '<span class="t' + (off + i === s ? ' on' : '') + '"><img src="' + fotos[off + i] + '"></span>'; }).join('') + '</div>'; };
        return '<div class="mqG-op"><p class="mqF-h">' + t + ' <span>· ' + nomb(s) + '</span></p><p class="mqG-l">Modelo y color</p>' + r('Ceci', 0) + r('Meli', 4)
          + '<p class="mqG-l">Talle</p><div class="mqG-ta">' + ['35/36', '37/38', '39/40'].map(function (x) { return '<span' + (x === ta ? ' class="on"' : '') + '>' + x + '</span>'; }).join('') + '</div></div>';
      };
      var tres = k === 'G3';
      var op = function (n, on) {
        var o = [['1 par', '', '$66.656', '', [0]], ['2 pares', 'Pagás solo 1', '$66.656', '$133.312', [0, 5]], ['3 pares', '+ bolsa de regalo', '$106.646', '$199.968', [0, 5, 2]]][n];
        return '<div class="mqD-o' + (on ? ' on' : '') + '">' + (n === 1 ? '<span class="mqD-tag">LA MÁS ELEGIDA</span>' : '') + '<span class="mqD-r"></span><span class="mqD-im">' + o[4].map(function (i) { return '<img src="' + fotos[i] + '">'; }).join('') + '</span><span class="mqD-x"><b>' + o[0] + '</b>' + (o[1] ? '<small>' + o[1] + '</small>' : '') + '</span><span class="mqD-pr"><b>' + o[2] + '</b>' + (o[3] ? '<s>' + o[3] + '</s>' : '') + '</span></div>';
      };
      d.innerHTML = '<p class="mqD-t">1. Elegí tu promo</p>' + op(0) + op(1, !tres) + op(2, tres)
        + '<p class="mqD-t" style="margin-top:14px">2. Elegí cada par <span style="font-weight:500;font-size:13px;color:' + G + '">(podés mezclar modelo, color y talle)</span></p>'
        + (tres ? listo('1.er par', 0, '37/38') + listo('2.º par', 5, '39/40') + listo('3.er par', 2, '35/36')
                : listo('1.er par', 0, '37/38') + abierto('2.º par', 5, '39/40'));
    }
    if (k === 'F') {
      var nf = ['Negro', 'Beige', 'Verde', 'Marrón'];
      var par = function (t, sel) {
        var r = function (mod, off) { return '<div class="mqF-r"><b>' + mod + '</b>' + [0, 1, 2, 3].map(function (i) { return '<span class="t' + (off + i === sel ? ' on' : '') + '"><img src="' + fotos[off + i] + '"></span>'; }).join('') + '</div>'; };
        return '<div class="mqF-p"><p class="mqF-h">' + t + ' <span>· ' + (sel < 4 ? 'Ceci ' : 'Meli ') + nf[sel % 4] + '</span></p>' + r('Ceci', 0) + r('Meli', 4) + '</div>';
      };
      d.innerHTML = '<p class="mqD-t">Elegí tu promo</p>'
        + '<div class="mqD-o"><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"></span><span class="mqD-x"><b>1 par</b></span><span class="mqD-pr"><b>$66.656</b></span></div>'
        + '<div class="mqD-o on"><span class="mqD-tag">LA MÁS ELEGIDA</span><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"><img src="' + fotos[5] + '"></span><span class="mqD-x"><b>2 pares</b><small>Pagás solo 1 · podés combinar</small></span><span class="mqD-pr"><b>$66.656</b><s>$133.312</s></span></div>'
        + '<div class="mqD-o"><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"><img src="' + fotos[5] + '"><img src="' + fotos[2] + '"></span><span class="mqD-x"><b>3 pares</b><small>+ bolsa de regalo</small></span><span class="mqD-pr"><b>$106.646</b><s>$199.968</s></span></div>'
        + '<p class="mqD-t" style="margin-top:14px">Elegí cada par (podés mezclar modelos)</p>' + par('1.er par', 0) + par('2.º par', 5);
    }
    if (k === 'E') {
      var nm = ['Negro', 'Beige', 'Verde', 'Marrón'];
      var fila = function (t, sel) { return '<div class="mqE-pa"><b>' + t + '</b><div class="mqD-g">' + [0, 1, 2, 3].map(function (i) { return '<div' + (i === sel ? ' class="on"' : '') + '><img src="' + fotos[i] + '">' + nm[i] + '</div>'; }).join('') + '</div></div>'; };
      d.innerHTML = '<p class="mqD-t">Elegí tu promo</p>'
        + '<div class="mqD-o"><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"></span><span class="mqD-x"><b>1 par</b></span><span class="mqD-pr"><b>$66.656</b></span></div>'
        + '<div class="mqD-o on"><span class="mqD-tag">LA MÁS ELEGIDA</span><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"><img src="' + fotos[1] + '"></span><span class="mqD-x"><b>2 pares</b><small>Pagás solo 1</small></span><span class="mqD-pr"><b>$66.656</b><s>$133.312</s></span></div>'
        + '<div class="mqD-o"><span class="mqD-r"></span><span class="mqD-im"><img src="' + fotos[0] + '"><img src="' + fotos[1] + '"><img src="' + fotos[2] + '"></span><span class="mqD-x"><b>3 pares</b><small>+ bolsa de regalo</small></span><span class="mqD-pr"><b>$106.646</b><s>$199.968</s></span></div>'
        + '<div class="mqD-col"><p>Elegí el color de cada par</p>' + fila('1.er par', 0) + fila('2.º par', 1) + '</div>';
    }
    acc.parentNode.insertBefore(d, acc);
    var b = document.querySelector('form.js-product-form input.js-addtocart:not(.js-addtocart-placeholder)'); if (b) b.value = k === 'G3' ? 'Agregar 3 pares' : 'Agregar 2 pares';
    return d;
  };
})();
