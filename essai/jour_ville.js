/* Appli Lille, ESSAI (29/12/2026, demande de Christophe : « oui car elle est plus orientée TOURISTE et NOCTAMBULE ») :
   « Le jour » rangé comme les autres applis de ville :
   🔎 Chercher sur une ligne · 📍 Où ? sur une ligne · ☀️ Le jour / 🌙 La nuit ·
   Pour vous, Agenda, Expositions, Plan, Sport, Où manger, Où dormir (titres courts avec icône).
   Chargé AVANT modele-nuit.js (il règle ITA_MOD), agit après le chargement de la page. */
(function(){
var M=window.ITA_MOD;if(M)M.jour='#pour-vous,section.sec:not(#recherche)';
var W={fr:{ch:'Chercher',ph:'Ex. : concert, expo, jazz…',ou:'Où ?',plus:'Plus de choix',moins:'Moins de choix'},
en:{ch:'Search',ph:'E.g. concert, exhibition, jazz…',ou:'Where?',plus:'More options',moins:'Fewer options'},
nl:{ch:'Zoeken',ph:'Bv. concert, expo, jazz…',ou:'Waar?',plus:'Meer keuzes',moins:'Minder keuzes'},
de:{ch:'Suchen',ph:'Z. B. Konzert, Ausstellung, Jazz…',ou:'Wo?',plus:'Mehr Optionen',moins:'Weniger Optionen'},
es:{ch:'Buscar',ph:'Ej.: concierto, expo, jazz…',ou:'¿Dónde?',plus:'Más opciones',moins:'Menos opciones'}};
var IC={agenda:'📅',expos:'🖼️',carte:'🗺️',sport:'🏊',manger:'🍽️',dormir:'🛏️','temps-forts':'⭐'};
var ORD=['agenda','expos','carte','sport','manger','dormir'];
function lg(){var l=(document.documentElement.lang||'fr').slice(0,2);return W[l]?l:'fr'}
function $(i){return document.getElementById(i)}
var css='.jvC{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:12px 0 8px;padding:10px 12px;border-radius:16px;background:rgba(245,236,214,.08);border:1px solid rgba(233,196,106,.35)}'
+'.jvC .lb{font-weight:700;color:#e9c46a;white-space:nowrap;font-size:17px}.jvC input#fq{flex:1;min-width:0;height:44px;margin:0;font-size:16px;border-radius:22px;padding:0 16px}'
+'.jvC #rch-fq{flex:1 1 100%;margin:0!important}'
+'.jvO{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 8px;padding:12px;border-radius:16px;background:rgba(245,236,214,.08);border:1px solid rgba(233,196,106,.35);color:inherit;font:inherit;text-align:left;cursor:pointer;min-height:48px}'
+'.jvO .lb{font-weight:700;color:#e9c46a;white-space:nowrap}.jvO .v{flex:1;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.jvO .n{font-size:13px;opacity:.8;white-space:nowrap}'
+'.jvP{display:block;margin:-2px 0 6px auto;background:none!important;border:0!important;box-shadow:none!important;padding:4px 2px!important;color:#e9c46a;font:inherit;font-size:14px;text-decoration:underline;cursor:pointer;min-height:36px}'
+'html.jvOn #metF,html.jvOn #metH,html.jvOn #prefb{display:none!important}'
+'html.jvOn #recherche.jvMin .sr>h2,html.jvOn #recherche.jvMin #qk,html.jvOn #recherche.jvMin #qkm,html.jvOn #recherche.jvMin .kw,html.jvOn #recherche.jvMin .f,html.jvOn #recherche.jvMin .geo,html.jvOn #recherche.jvMin .ck,html.jvOn #recherche.jvMin .tyz{display:none!important}'
+'html.jvOn #recherche.jvVide{display:none!important}html.jvOn #recherche .kw label{display:none}'
+'html.jvOn section.sec:not(#recherche)>h2>button>span:first-child{display:none}'
+'html.jvOn section.sec:not(#recherche)>h2>button::before{display:none!important;content:none!important}'
+'html.jvOn section.sec:not(#recherche)>h2>button .jvI{margin-right:8px;font-size:1.05em}'
+'html.jvOn section.sec:not(#recherche)>h2>button{grid-template-columns:auto 1fr auto 24px!important;grid-template-rows:auto!important;min-height:56px!important;align-items:center;font-size:20px!important}'
+'html.jvOn section.sec:not(#recherche)>h2>button>small{grid-area:1/3!important;margin:0 4px 0 8px}'
+'html.jvOn section.sec:not(#recherche)>h2>button::after{grid-area:1/4!important}';
var plein=false;
function etat(){var r=$('recherche'),q=$('fq');if(!r||!q)return;var v=q.value.trim();
 r.classList.toggle('jvMin',!plein);if((plein||v)&&r.hidden)r.hidden=false;r.classList.toggle('jvVide',!plein&&!v);
 var p=$('jvP');if(p){var t=W[lg()][plein?'moins':'plus']+(plein?' ▴':' ▾');if(p.textContent!==t)p.textContent=t}}
function ouLab(){var o=$('jvO'),f=$('metF');if(!o||!f)return;var x=W[lg()],L=f.innerText.split('\n').map(function(s){return s.trim()}).filter(Boolean);
 var nm=f.querySelector('.nm'),ct=f.querySelector('.ct'),v=nm?nm.textContent.trim():(L[0]||''),n=ct?ct.textContent.replace(/(\d)([^\d\s])/,'$1 $2').trim():'';o.querySelector('.lb').textContent='📍 '+x.ou;if(o.querySelector('.v').textContent!==v)o.querySelector('.v').textContent=v;o.querySelector('.n').textContent=n}
function titres(){ORD.concat(['temps-forts']).forEach(function(id){var s=$(id);if(!s)return;var b=s.querySelector(':scope>h2>button');if(!b||b.querySelector('.jvI'))return;
 var i=document.createElement('span');i.className='jvI';i.setAttribute('aria-hidden','true');i.textContent=IC[id];var f0=b.firstElementChild;b.insertBefore(i,f0&&f0.tagName==='SPAN'?f0.nextSibling:b.firstChild)})}
function ranger(){var par=null,last=null;ORD.forEach(function(id){var s=$(id);if(!s)return;if(!par){par=s.parentNode;last=s;return}
 if(s.parentNode===par&&last.nextElementSibling!==s)par.insertBefore(s,last.nextElementSibling);last=s})}
function go(){var mets=$('mets'),q=$('fq'),r=$('recherche');if(!mets||!q||!r)return;document.documentElement.classList.add('jvOn');
 if(!$('jvC')){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var c=document.createElement('div');c.className='jvC';c.id='jvC';c.innerHTML='<label class="lb" for="fq">🔎 <span id="jvCh"></span></label>';
  var cpt=mets.querySelector('.cptT');mets.insertBefore(c,cpt?cpt.nextSibling:mets.firstChild);c.appendChild(q);
  var p=document.createElement('button');p.type='button';p.className='jvP';p.id='jvP';mets.insertBefore(p,c.nextSibling);p.onclick=function(){plein=!plein;etat();if(plein)r.scrollIntoView({block:'start',behavior:'smooth'})};
  var o=document.createElement('button');o.type='button';o.className='jvO';o.id='jvO';o.setAttribute('aria-controls','terG');o.innerHTML='<span class="lb"></span><span class="v"></span><span class="n"></span><span aria-hidden="true">▾</span>';
  mets.insertBefore(o,p.nextSibling);o.onclick=function(){$('metF').click();setTimeout(function(){o.setAttribute('aria-expanded',$('metF').getAttribute('aria-expanded')||'false')},50)};
  q.addEventListener('input',etat);new MutationObserver(function(){if(r.hidden&&(plein||q.value.trim()))r.hidden=false}).observe(r,{attributes:true,attributeFilter:['hidden']});new MutationObserver(ouLab).observe($('metF'),{childList:true,subtree:true,characterData:true})}
 var x=W[lg()];$('jvCh').textContent=x.ch;if(q.placeholder!==x.ph)q.placeholder=x.ph;titres();ranger();ouLab();etat()}
go();document.addEventListener('DOMContentLoaded',go);addEventListener('load',function(){go();setTimeout(go,1200)});
new MutationObserver(function(){setTimeout(go,0)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
