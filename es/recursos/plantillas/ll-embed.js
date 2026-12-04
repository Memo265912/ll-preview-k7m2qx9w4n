/* Limpieza Lista · plantillas rediseñadas.
   Llena los campos con los datos de «Tus datos para los diseños» (hash #d=... o lo guardado en este aparato)
   y, con #embed=1&show=...&lang=..., muestra solo un diseño en un idioma para la página de recursos. */
(function(){
  var KEY='limpiezaLista.recursos.datos.20261120';
  function q(name){var m=location.hash.match(new RegExp('[#&]'+name+'=([^&]*)'));return m?decodeURIComponent(m[1]):'';}
  var D=null;try{var d=q('d');if(d)D=JSON.parse(d);}catch(e){}
  if(!D){try{D=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}}
  D=D||{};
  var lang=q('lang')==='en'?'en':(q('lang')==='es'?'es':''),show=q('show'),embed=q('embed')==='1';

  var css=document.createElement('style');
  css.textContent='.field.is-filled,.phone.is-filled{background:none!important;border:0!important;padding:0!important}.field.is-filled:not(.field--on-green){color:inherit!important}.phone-band .field.is-filled{color:#fbf6ec!important}.hanger .cta .phone .field.is-filled{font-size:4.3cqw!important;white-space:nowrap}.field.is-filled svg,.phone.is-filled svg{display:none!important}.bcard .field{background:none!important;border:0!important;padding:0!important;border-radius:0!important;box-shadow:none!important}.bcard .field svg{display:none!important}.bcard .field.is-filled{color:inherit!important;font-weight:inherit!important}'+
   (embed?'body{background:transparent!important}.wrap{padding:0!important;max-width:none!important}.caption,.notes,.compare-toggle,.compare,.section-head,.closing-note,.lang-label{display:none!important}.ll-hide{display:none!important}.sheet-stage,.flyer-stage{max-width:none!important;margin:0 0 14px!important}.flyer-pair{gap:0!important}':'.ll-hide{display:none!important}');
  document.head.appendChild(css);
  /* Impresión en carta: el diseño se ajusta a la hoja sin cambiarlo; las tarjetas salen de 3.5 × 2 pulgadas exactas. */
  var pr=document.createElement('style');
  pr.textContent='@media print{@page{size:letter portrait;margin:0}html,body{background:#fff!important;margin:0!important}.wrap{padding:0!important;max-width:none!important}'+
   '.flyer-section{width:8.5in;height:11in;overflow:hidden;display:block}.flyer-stage{container-type:inline-size;width:var(--ll-fw,664px)!important;max-width:none!important;margin:0!important}.flyer{container-type:normal!important;width:8.5in!important;height:11in!important;min-height:0!important;border-radius:0!important;box-shadow:none!important}'+
   '.sheet-stage{margin:0!important;max-width:none!important;page-break-after:always;break-after:page}.sheet-stage:has(.hangers){container-type:inline-size;width:var(--ll-hw,640px)!important;height:11in;overflow:visible;display:block}.sheet.hanger-sheet{container-type:normal!important;width:8.5in!important;height:11in!important;min-height:0!important;padding:0!important;border-radius:0!important;box-shadow:none!important;display:block!important}.hanger-sheet .hangers{display:grid!important;grid-template-columns:4.25in 4.25in!important;grid-template-rows:11in!important;gap:0!important;width:8.5in;height:11in}.hanger-sheet .hanger{width:4.25in;height:11in;box-sizing:border-box}'+
   '.sheet-stage:has(.cards-sheet){width:8.5in!important;height:11in!important;margin:0!important;position:relative;overflow:hidden}'+
   '.sheet.cards-sheet{container-type:inline-size;width:8.5in!important;height:11in!important;min-height:0!important;padding:0!important;box-sizing:border-box;display:block!important;position:relative!important;overflow:hidden!important}'+
   '.cards-sheet .cards-grid{container-type:normal;position:absolute;left:.625in;top:.1875in;width:7.25in;height:10.625in;display:grid;grid-template-columns:3.625in 3.625in!important;grid-template-rows:repeat(5,2.125in)!important;gap:0}'+
   '.cards-sheet .bcard{width:3.625in;height:2.125in;overflow:hidden}'+
   '.cards-sheet .bcard-photo{width:1.3425in}'+
   '.cards-sheet .card-crops{position:absolute;left:0;top:0;width:8.5in!important;height:11in!important;pointer-events:none;z-index:5}}';
  document.head.appendChild(pr);


  /* Mostrar solo un diseño / idioma */
  var flyers=[].slice.call(document.querySelectorAll('.flyer-section'));
  if(flyers.length){
    flyers.forEach(function(sec){var en=!!sec.querySelector('article[lang="en"]');if(lang&&(en?'en':'es')!==lang)sec.classList.add('ll-hide');});
    if(lang)flyers.forEach(function(sec){sec.style.breakBefore='auto';});
  }
  var MAP={cardsGrid:['tarjetas','es'],cardsGridBack:['tarjetas','es'],cardsGridEn:['tarjetas','en'],cardsGridEnBack:['tarjetas','en'],hangersRow:['colgador','es'],hangersRowEn:['colgador','en']};
  Object.keys(MAP).forEach(function(id){
    var el=document.getElementById(id);if(!el)return;var st=el.closest('.sheet-stage');if(!st)return;
    var m=MAP[id];if((show&&m[0]!==show)||(lang&&m[1]!==lang))st.classList.add('ll-hide');
  });
  /* El último hoja visible no fuerza página en blanco al imprimir */
  var vis=[].slice.call(document.querySelectorAll('.sheet-stage')).filter(function(s){return !s.classList.contains('ll-hide');});
  if(vis.length)vis[vis.length-1].style.pageBreakAfter='auto';

  /* Llenar campos */
  function norm(s){return String(s||'').replace(/[\[\]]/g,'').replace(/\s+/g,' ').trim().toLowerCase();}
  var KEYS={'nombre de tu negocio':'b','business name':'b','tu nombre':'o','your name':'o','tu ciudad':'c','your city':'c','tu teléfono':'p','your phone':'p','tus días y horario':'h','your days and hours':'h'};
  function own(el){var t='';el.childNodes.forEach(function(n){if(n.nodeType===3)t+=n.textContent;});return norm(t);}
  [].slice.call(document.querySelectorAll('.field, .phone')).forEach(function(el){
    var k=KEYS[own(el)];if(!k)return;
    var isEn=!!(el.closest('[lang="en"]'))||/your /.test(own(el));
    if(k==='h'){
      var h=D['h_'+(isEn?'en':'es')];if(!h)return;
      var box=el.closest('.hours');if(box){box.textContent=h;}return;
    }
    var v=D[k];if(!v)return;
    var svg=el.querySelector('svg');el.textContent=String(v);if(svg)el.appendChild(svg);el.classList.add('is-filled');
  });

  /* Logo del negocio (creado en la guía) */
  try{var LS=JSON.parse(localStorage.getItem(KEY)||'null')||{};if(!D.logo&&LS.logo)D.logo=LS.logo;}catch(e){}
  if(D.logo&&/^<svg[\s>]/.test(D.logo)&&!/<script|\son\w+\s*=|javascript:/i.test(D.logo)){
    var lc=document.createElement('style');lc.textContent='.brandmark.ll-logo{background:none!important;box-shadow:none!important;border:0!important}.brandmark.ll-logo svg{width:100%!important;height:100%!important}.ll-blogo{display:inline-block;width:1.25em;height:1.25em;vertical-align:-.25em;margin-right:.3em}.ll-blogo svg{width:100%;height:100%;display:block}';document.head.appendChild(lc);
    [].slice.call(document.querySelectorAll('.brandmark')).forEach(function(b){b.innerHTML=D.logo;b.classList.add('ll-logo');});
    [].slice.call(document.querySelectorAll('.bcard .biz')).forEach(function(b){if(b.querySelector('.ll-blogo'))return;var s=document.createElement('span');s.className='ll-blogo';s.setAttribute('aria-hidden','true');s.innerHTML=D.logo;b.insertBefore(s,b.firstChild);});
  }

  function fitCardType(){
    [].slice.call(document.querySelectorAll('.bcard .biz')).forEach(function(el){
      var fs=parseFloat(getComputedStyle(el).fontSize),min=fs*0.72;
      el.style.fontSize='';
      fs=parseFloat(getComputedStyle(el).fontSize);
      while(el.scrollHeight>el.clientHeight+1&&fs>min){fs-=0.4;el.style.fontSize=fs+'px';}
    });
    [].slice.call(document.querySelectorAll('.bcard .phone')).forEach(function(el){
      var fs=parseFloat(getComputedStyle(el).fontSize),min=fs*0.7;
      el.style.fontSize='';el.style.whiteSpace='nowrap';
      fs=parseFloat(getComputedStyle(el).fontSize);
      while(el.scrollWidth>el.clientWidth+1&&fs>min){fs-=0.35;el.style.fontSize=fs+'px';}
    });
  }
  fitCardType();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitCardType);
  setTimeout(fitCardType,300);

  /* Comunicación con la página de recursos */
  var lastH=0;function size(){var w=document.querySelector('.wrap')||document.body,h=Math.ceil(w.getBoundingClientRect().height);if(Math.abs(h-lastH)<2)return;lastH=h;try{parent.postMessage({llTpl:1,h:h},'*');}catch(e){}}
  window.addEventListener('load',size);window.addEventListener('resize',size);setTimeout(size,400);
  window.addEventListener('hashchange',function(){location.reload();});
  window.addEventListener('message',function(e){if(e.data&&e.data.llPrint)window.print();});
})();
