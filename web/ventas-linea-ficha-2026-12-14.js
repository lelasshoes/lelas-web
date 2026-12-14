// Lelas - Ventas en ficha tipo Mercado Libre (14/12). Línea fija bajo el precio de Ceci y Birken Meli.
// Números reales de Tiendanube: pares pagos del 7 al 14/12 = Ceci 3.307, Meli 2.617. Revisar si bajan las ventas.
(function(){
  var m = location.pathname.match(/^\/productos\/(ceci|birken-meli)\/?$/);
  if (!m || window.__lxVentasLinea) return;
  window.__lxVentasLinea = 1;
  var N = m[1] === 'ceci' ? 3000 : 2500;

  var css = '.lx-vl{display:inline-flex;align-items:center;gap:6px;margin:10px 0 2px;padding:5px 11px 5px 8px;border-radius:999px;'+
    'background:#ecfdf3;border:1px solid #bbf7d0;color:#14532d;font:600 12.5px/1.2 Montserrat,Arial,sans-serif;'+
    'opacity:0;transform:translateY(6px);transition:opacity .5s ease,transform .5s cubic-bezier(.2,1.4,.4,1)}'+
    '.lx-vl.on{opacity:1;transform:none}'+
    '.lx-vl b{font-weight:800;font-variant-numeric:tabular-nums}'+
    '.lx-vl .f{display:inline-block;transform-origin:50% 90%;animation:lxfire 1.8s ease-in-out infinite}'+
    '@keyframes lxfire{0%,100%{transform:scale(1) rotate(0)}30%{transform:scale(1.12) rotate(-6deg)}60%{transform:scale(.96) rotate(4deg)}}'+
    '@media (prefers-reduced-motion:reduce){.lx-vl,.lx-vl .f{animation:none;transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var fmt = function(n){ return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };

  var poner = function(){
    var pc = document.querySelector('.js-price-container');
    if (!pc) return false;
    if (document.querySelector('.lx-vl')) return true;
    var d = document.createElement('div');
    d.className = 'lx-vl';
    d.innerHTML = '<span class="f">🔥</span><span>+<b>0</b> vendidas esta semana</span>';
    pc.parentNode.insertBefore(d, pc.nextSibling);
    var b = d.querySelector('b');
    var arrancar = function(){
      d.classList.add('on');
      var t0 = null, dur = 1200;
      var paso = function(t){
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / dur);
        b.textContent = fmt(N * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(es){
        if (es[0].isIntersecting) { io.disconnect(); arrancar(); }
      }, {threshold: .6});
      io.observe(d);
    } else { arrancar(); }
    return true;
  };
  var n = 0, iv = setInterval(function(){ if (poner() || ++n > 40) clearInterval(iv); }, 250);
})();
