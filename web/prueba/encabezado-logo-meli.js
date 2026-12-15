/* Encabezado (toda la web): logo de Lelas más grande y Mercado Libre solo con las manos (logo oficial chico de ML), en celular a la izquierda junto al menú (Lelas al centro) y en compu al lado de la lupita.
   La barra NO se hace más alta: el logo crece y se achica el margen de arriba y abajo lo mismo (celular 75 px, compu igual que antes).
   Vista previa 15/12, sin publicar. No toca el botón original: solo lo mueve y le cambia la imagen. */
(function () {
  if (window.__lxHdr) return; window.__lxHdr = true;
  var MANOS = 'https://http2.mlstatic.com/ui/navigation/4.5.0/mercadolibre/logo__small@2x.png';
  var css = ''
    + '.utilities-group .lelas-meli-btn{display:inline-flex!important;align-items:center;justify-content:center;border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;position:static!important;width:auto!important;height:auto!important;align-self:center!important;flex:0 0 auto!important;margin:auto 4px auto 0!important;transform:none!important;top:auto!important;left:auto!important}'
    /* celular: logo 32 → 44 px al centro; barra del mismo alto (72 + 3); manos a la izquierda junto al menú */
    + '@media(max-width:767px){.head-row{position:relative;min-height:72px!important;padding-top:0!important;padding-bottom:0!important;align-items:center!important}'
    + '.head-row .logo-container{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;flex:none!important}'
    + '.utilities-group .lelas-meli-btn{order:-1!important;margin:auto auto auto 0!important}}'
    + '.logo-img{height:44px!important;max-height:none!important;width:auto!important;max-width:none!important}'
    /* compu: logo 42 → 52 px, margen 20 → 15 px */
    + '@media(min-width:768px){.head-row{padding-top:15px!important;padding-bottom:15px!important}.logo-img{height:52px!important}}'
    + '.head-row .logo-container{min-width:0!important}'
    + '.utilities-group .lelas-meli-btn span{display:none!important}'
    + '.utilities-group .lelas-meli-btn img{height:19px!important;width:auto!important;max-width:none!important;max-height:none!important;object-fit:contain!important}'
    + '@media(min-width:768px){.utilities-group .lelas-meli-btn{margin-right:-28px!important;position:relative!important;z-index:2}}';
  var st = document.createElement('style'); st.id = 'lx-hdr'; st.textContent = css; document.head.appendChild(st);
  var n = 0, t = setInterval(function () {
    var ml = document.querySelector('.lelas-meli-btn'), sc = document.querySelector('.utilities-group .js-search-container');
    if (ml && sc) {
      if (ml.nextElementSibling !== sc) sc.parentElement.insertBefore(ml, sc);
      var im = ml.querySelector('img'); if (im && im.getAttribute('src') !== MANOS) { im.removeAttribute('srcset'); im.src = MANOS; }
      if (++n > 20) clearInterval(t);
    } else if (++n > 60) clearInterval(t);
  }, 250);
})();
