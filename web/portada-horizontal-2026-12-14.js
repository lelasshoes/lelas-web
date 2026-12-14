(function () {
  if (!document.body) { var me = arguments.callee; document.addEventListener('DOMContentLoaded', function () { me(); }); return; }
  if (document.body.className.indexOf('template-home') < 0) return;
  if (document.getElementById('lx-portada')) return;
  var B = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-videos@274aa2b0df8dd621817e46c36b6283d0e7b5a7e3/web/';
  var css = '' +
    '#ns-section-hero{display:none!important}' +
    '#lx-portada{position:relative;height:650px;overflow:hidden;color:#fff;background:#2a2622;font-family:"Poppins",sans-serif}' +
    '#lx-portada video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
    '#lx-portada:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,.25) 42%,rgba(0,0,0,0) 58%),linear-gradient(0deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,.35) 20%,rgba(0,0,0,0) 38%)}' +
    '#lx-portada .lxp-tx,#lx-portada .lxp-ab{position:absolute;left:24px;right:24px;z-index:2;text-shadow:0 1px 8px rgba(0,0,0,.45)}' +
    '#lx-portada .lxp-tx{top:28px}#lx-portada .lxp-ab{bottom:26px}' +
    '#lx-portada .lxp-ey{display:inline-block;font-size:11px;font-weight:500;letter-spacing:2.2px;text-transform:uppercase;border:1px solid rgba(255,255,255,.6);border-radius:30px;padding:6px 12px;margin-bottom:16px}' +
    '#lx-portada h1{font-family:inherit;color:#fff;font-size:42px;line-height:44px;font-weight:700;letter-spacing:-.8px;margin:0 0 12px;text-transform:none}' +
    '#lx-portada h1 i{color:#F4C64E;font-style:italic}' +
    '#lx-portada p{font-size:15px;line-height:1.45;margin:0;max-width:330px;color:#fff}' +
    '#lx-portada .lxp-btn{text-shadow:none;display:inline-flex;gap:10px;align-items:center;background:#fff;color:#151515;border-radius:50px;padding:14px 22px;font-size:14px;font-weight:700;text-decoration:none;letter-spacing:.6px}' +
    '#lx-portada .lxp-sub{font-size:12.5px;margin-top:12px;font-weight:500}#lx-portada .lxp-sub b{color:#F4C64E;letter-spacing:1px}' +
    '#lx-portada .lxp-tag{text-shadow:none;display:inline-block;margin-top:10px;background:#A40A0C;color:#fff;font-size:12px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;border-radius:4px;padding:5px 9px}' +
    '@media (min-width:768px){#lx-portada{height:620px;background:#1d1a17}' +
      '#lx-portada video{left:0;right:0;width:100%;height:100%;object-fit:cover}' +
      '#lx-portada:after{background:linear-gradient(90deg,rgba(20,17,15,.85) 0%,rgba(20,17,15,.55) 38%,rgba(20,17,15,0) 62%)}' +
      '#lx-portada .lxp-tx{left:8%;right:auto;top:120px;max-width:520px}#lx-portada .lxp-ab{left:8%;right:auto;bottom:110px}' +
      '#lx-portada h1{font-size:64px;line-height:66px}#lx-portada p{font-size:17px;max-width:440px}}';
  var st = document.createElement('style'); st.id = 'lx-portada-css'; st.textContent = css; document.head.appendChild(st);
  if (!document.querySelector('link[href*="lx-poppins"]')) {
    var fl = document.createElement('link'); fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,700;1,700&display=swap&lx-poppins';
    document.head.appendChild(fl);
  }
  var H = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-web@a522c91b88817e75d51f7164421f3a60d8e5023b/web/portada-horizontal-2026-12-14';
  var compu = window.matchMedia && window.matchMedia('(min-width:768px)').matches;
  var VID = compu ? H + '.mp4' : B + 'portada-2026-12-14.mp4';
  var POS = compu ? H + '-poster.jpg' : B + 'portada-2026-12-14-poster.jpg';
  var poner = function () {
    var hero = document.getElementById('ns-section-hero');
    if (!hero || document.getElementById('lx-portada')) return !!hero;
    var s = document.createElement('section');
    s.id = 'lx-portada';
    s.innerHTML = '' +
      '<video src="' + VID + '" poster="' + POS + '" autoplay muted loop playsinline preload="auto"></video>' +
      '<div class="lxp-tx"><div class="lxp-ey">Verano 27\' · 2x1 combinando modelos</div>' +
      '<h1>2 pares<br><i>por $59 mil.</i></h1>' +
      '<p>Combiná modelos como quieras.</p></div>' +
      '<div class="lxp-ab"><a class="lxp-btn" href="/2x1/">COMPRAR AHORA <span>→</span></a>' +
      '<div class="lxp-sub"><b>+100.000</b> pares vendidos &nbsp;|&nbsp; 3 cuotas sin interés</div></div>';
    hero.parentNode.insertBefore(s, hero);
    var v = s.querySelector('video'); v.muted = true;
    var p = v.play && v.play(); if (p && p.catch) p.catch(function () {});
    return true;
  };
  if (!poner()) {
    var n = 0, t = setInterval(function () { n++; if (poner() || n > 40) clearInterval(t); }, 100);
  }
})();
