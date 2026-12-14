// Lelas - Vendidos estilo Mercado Libre (14/12). Elegido por el dueño.
// «Nuevo | +100.000 pares vendidos» en gris chico, arriba de las estrellas de Ceci y Birken Meli.
// Dato: 46.290 pedidos web desde 5/2025 (casi todos de 2 pares) + Mercado Libre > 100.000 pares.
(function(){
  if (!/^\/productos\/(ceci|birken-meli)\/?$/.test(location.pathname) || window.__lxVendidosML) return;
  window.__lxVendidosML = 1;
  var st = document.createElement('style');
  st.textContent = '.lx-sold{font:400 13px/1.3 Montserrat,Arial,sans-serif;color:rgba(0,0,0,.55);margin:4px 0 2px;'+
    'opacity:0;transform:translateY(4px);transition:opacity .6s ease,transform .6s ease}'+
    '.lx-sold.on{opacity:1;transform:none}'+
    '.lx-sold b{font-weight:700;color:rgba(0,0,0,.8)}'+
    '@media (prefers-reduced-motion:reduce){.lx-sold{transition:none;opacity:1;transform:none}}';
  document.head.appendChild(st);
  var poner = function(){
    if (document.querySelector('.lx-sold')) return true;
    var ref = document.querySelector('a.lx-rating') || document.querySelector('h1.js-product-name');
    if (!ref) return false;
    var d = document.createElement('div');
    d.className = 'lx-sold';
    d.innerHTML = 'Nuevo &nbsp;|&nbsp; <b>+100.000</b> pares vendidos';
    ref.parentNode.insertBefore(d, ref);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ d.classList.add('on'); }); });
    return true;
  };
  // Espera a que la ficha nueva arme las estrellas (si no aparecen, va arriba del título).
  var n = 0, iv = setInterval(function(){
    if ((document.querySelector('a.lx-rating') || n > 12) && poner()) clearInterval(iv);
    if (++n > 40) clearInterval(iv);
  }, 250);
})();
