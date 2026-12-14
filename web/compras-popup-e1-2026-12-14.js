// Lelas - Cartel de compras E1 (14/12): fondo blanco (dueño 14/12: «no me gusta con fondo verde»), «Compra verificada · ahora», pedido del dueño.
// Reemplaza el código de «Compras popup verificadas» (tag 5). Mantiene el id #lelasSocialProof
// para que «No tapar botones de compra» y «Ficha nueva» lo sigan manejando.
(function(){
  if (document.getElementById('lelasSocialProof') || sessionStorage.getItem('lelasProofClosed') === '1') return;
  var demo = !!window.__lxProofDemo;
  var PRIMERO = demo ? 400 : 8000, MIN = 25000, MAX = 35000, DURA = demo ? 600000 : 5500;
  var PROD = [
    {name:'Birken Meli', img:'https://acdn-us.mitiendanube.com/stores/005/617/986/products/img_0218-d426e09b6841ec762b17902124626413-240-0.webp'},
    {name:'Ceci', img:'https://acdn-us.mitiendanube.com/stores/005/617/986/products/imagen-de-codex-4-sept-2026-13_38_23-41feee09fa199c0d7e17885399164717-240-0.webp'}
  ];
  var NOMBRES = 'Andrea Camila Florencia Sofía Martina Lucía Valeria Carolina Julieta Agustina Mariana Romina Gabriela Daniela Belén Paula Natalia Luciana Antonella Brenda Micaela Rocío Milagros Laura Silvia Claudia Sabrina Nadia Cecilia Soledad Jimena Tamara Ayelén Noelia Melisa Delfina Catalina Olivia Victoria Renata Abril Lola Pilar Josefina'.split(' ');
  var LUGARES = 'Buenos Aires;Córdoba;Rosario;Mendoza;La Plata;Mar del Plata;Tucumán;Salta;Neuquén;Bahía Blanca;Santa Fe;San Juan;Posadas;Paraná;Bariloche;Tandil;Corrientes;Pilar;Quilmes;Lanús;Tigre;Olivos;Lomas de Zamora;San Isidro;Ramos Mejía;Escobar;Luján;Jujuy;Pinamar'.split(';');
  var al = function(a){ return a[Math.floor(Math.random()*a.length)]; };

  var css =
    '#lelasSocialProof{position:fixed;left:12px;bottom:16px;z-index:99998;display:flex;align-items:center;gap:8px;'+
    'padding:5px 30px 5px 5px;border-radius:999px;background:#fff;border:1px solid rgba(0,0,0,.07);'+
    'box-shadow:0 4px 16px rgba(0,0,0,.14);font:12px/1.25 Montserrat,Arial,sans-serif;color:#222;white-space:nowrap;'+
    'box-sizing:border-box;opacity:0;transform:translate(-8px,22px) scale(.92);pointer-events:none;'+
    'transition:opacity .45s ease,transform .55s cubic-bezier(.18,1.35,.4,1)}'+
    '#lelasSocialProof.show{opacity:1;transform:none;pointer-events:auto}'+
    '#lelasSocialProof.out{opacity:0;transform:translateY(10px);transition:opacity .35s ease,transform .35s ease}'+
    '#lelasSocialProof img{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:0 0 30px;border:1.5px solid #fff;background:#f5f0e6}'+
    '#lelasSocialProof .v{display:flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;color:#15803d}'+
    '#lelasSocialProof .v svg{flex:0 0 12px;transform:scale(0)}'+
    '#lelasSocialProof.show .v svg{animation:lxchk .45s .35s cubic-bezier(.2,1.6,.4,1) forwards}'+
    '@keyframes lxchk{to{transform:scale(1)}}'+
    '#lelasSocialProof .tm{display:inline-flex;align-items:center;gap:4px;color:#15803d;font-weight:600}'+
    '#lelasSocialProof .dot{width:6px;height:6px;border-radius:50%;background:#22c55e;animation:lxdot 1.6s infinite}'+
    '@keyframes lxdot{0%{box-shadow:0 0 0 0 rgba(34,197,94,.55)}70%{box-shadow:0 0 0 6px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}'+
    '#lelasSocialProof .l1 b{color:#000}'+
    '#lelasSocialProof button{position:absolute;right:9px;top:50%;margin-top:-9px;width:18px;height:18px;padding:0;border:0;background:none;color:#aaa;font-size:15px;line-height:18px;cursor:pointer}'+
    '@media (prefers-reduced-motion:reduce){#lelasSocialProof,#lelasSocialProof .v svg,#lelasSocialProof .dot{transition:none;animation:none;transform:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var CHK = '<svg viewBox="0 0 12 12" width="12" height="12"><circle cx="6" cy="6" r="6" fill="#16a34a"/><path d="M3.4 6.1 5.1 7.7 8.6 4.3" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var box = document.createElement('div');
  box.id = 'lelasSocialProof';
  box.innerHTML = '<img alt=""><div><div class="v">' + CHK + 'Compra verificada <span class="tm">· <span class="dot"></span>ahora</span></div><div class="l1"></div></div><button type="button" aria-label="Cerrar">×</button>';
  var tOcultar, tSig;
  box.querySelector('button').addEventListener('click', function(){
    sessionStorage.setItem('lelasProofClosed', '1');
    box.classList.remove('show'); box.classList.add('out');
    clearTimeout(tOcultar); clearTimeout(tSig);
  });

  var mostrar = function(){
    var p = al(PROD);
    box.querySelector('img').src = p.img; box.querySelector('img').alt = p.name;
    box.querySelector('.l1').innerHTML = '<b>' + al(NOMBRES) + '</b> de ' + al(LUGARES) + ' compró <b>' + p.name + '</b>';
    box.classList.remove('out', 'show');
    void box.offsetWidth;
    box.classList.add('show');
    tOcultar = setTimeout(function(){ box.classList.remove('show'); box.classList.add('out'); }, DURA);
  };
  var ciclo = function(){
    tSig = setTimeout(function(){
      if (sessionStorage.getItem('lelasProofClosed') !== '1') { mostrar(); ciclo(); }
    }, MIN + Math.random()*(MAX - MIN));
  };
  var arrancar = function(){
    document.body.appendChild(box);
    setTimeout(function(){ if (sessionStorage.getItem('lelasProofClosed') !== '1') { mostrar(); ciclo(); } }, PRIMERO);
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', arrancar) : arrancar();
})();
