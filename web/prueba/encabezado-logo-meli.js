/* Encabezado (toda la web): logo de Lelas más grande y Mercado Libre solo con las manos, al lado de la lupita.
   Vista previa 15/12, sin publicar. No toca el botón original: solo lo mueve y lo achica. */
(function () {
  if (window.__lxHdr) return; window.__lxHdr = true;
  var css = ''
    + '.logo-img{height:44px!important;max-height:none!important;width:auto!important;max-width:none!important}'
    + '@media(min-width:768px){.logo-img{height:52px!important}}'
    + '.head-row .logo-container{min-width:0!important}'
    + '.utilities-group .lelas-meli-btn{display:inline-flex!important;align-items:center;justify-content:center;border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important;position:static!important;width:auto!important;height:auto!important;align-self:center!important;flex:0 0 auto!important;margin:auto 6px auto 0!important;transform:none!important;top:auto!important;left:auto!important}'
    + '.utilities-group .lelas-meli-btn span{display:none!important}'
    + '.utilities-group .lelas-meli-btn img{height:22px!important;width:30px!important;max-width:none!important;max-height:none!important;object-fit:cover!important;object-position:left center!important}'
    + '@media(min-width:768px){.utilities-group .lelas-meli-btn{margin-right:-28px!important;position:relative!important;z-index:2}}';
  var st = document.createElement('style'); st.id = 'lx-hdr'; st.textContent = css; document.head.appendChild(st);
  var n = 0, t = setInterval(function () {
    var ml = document.querySelector('.lelas-meli-btn'), sc = document.querySelector('.utilities-group .js-search-container');
    if (ml && sc) { if (ml.nextElementSibling !== sc) sc.parentElement.insertBefore(ml, sc); if (++n > 20) clearInterval(t); }
    else if (++n > 60) clearInterval(t);
  }, 250);
})();
