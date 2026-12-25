// Gündüz / gece modu: seçim tarayıcıda saklanır, bütün sayfalar kullanır
(function(){
const N='html[data-tema=gece] ';
const css=`body{background:#0f172a!important;color:#f8fafc!important}
.header,.panel,main.game-card{background:#1e293b!important;border-color:#3b82f6!important;box-shadow:4px 4px 0 #000!important;color:#f8fafc}
.logo-text,.section-title,.profile-btn,.progress-text,.score-text,.back-btn,h1{color:#f8fafc!important}
.back-btn svg,.profile-icon{stroke:#f8fafc}
.panel button:not(.ok):not(.no):not(.devam),.option-btn:not(.correct):not(.wrong){background:#0f172a!important;color:#f8fafc!important;border-color:#3b82f6!important}
#countryInput,.suggestions-box{background:#1e293b!important;color:#f8fafc!important;border-color:#3b82f6!important}
.suggestion-item{border-color:#334155!important}`;
const anahtar=`#temaBtn{position:relative;width:76px;height:38px;border:3px solid #000;border-radius:19px;background:#ff8a1f;cursor:pointer;padding:0;transition:background .3s;flex:none}
#temaBtn i{position:absolute;top:2px;left:40px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0006;transition:left .3s}
#temaBtn svg{position:absolute;top:5px;left:7px;width:22px;height:22px}
#temaBtn .ay{display:none}
html[data-tema=gece] #temaBtn{background:#232946}
html[data-tema=gece] #temaBtn i{left:2px}
html[data-tema=gece] #temaBtn svg{left:43px}
html[data-tema=gece] #temaBtn .ay{display:block}
html[data-tema=gece] #temaBtn .gunes{display:none}`;
const s=document.createElement('style');
s.textContent=css.replace(/^([^{]+)\{/gm,(m,sec)=>sec.split(',').map(x=>N+x.trim()).join(',')+'{');
s.textContent+=anahtar;
document.head.appendChild(s);
function oku(){try{return localStorage.getItem('tema')}catch(e){return null}}
let tema=oku()||'gunduz';
function uygula(){document.documentElement.dataset.tema=tema;const b=document.getElementById('temaBtn');if(b){b.setAttribute('aria-checked',tema==='gece');b.title=tema==='gece'?'Gündüz moduna geç':'Gece moduna geç'}}
uygula();
document.addEventListener('DOMContentLoaded',()=>{uygula();const b=document.getElementById('temaBtn');if(b)b.onclick=()=>{tema=tema==='gece'?'gunduz':'gece';try{localStorage.setItem('tema',tema)}catch(e){}uygula()}});
window.addEventListener('pageshow',()=>{tema=oku()||tema;uygula()});
})();
