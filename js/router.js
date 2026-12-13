/* ══════ MODULE 8 · ROUTER (hash-based) ══════ */
function route(){
 const h=location.hash.slice(1)||"home",sec=h==="enquire",p=sec?"home":Pages[h]?h:"404";
 $("#app").innerHTML=`<div class="pg">${Pages[p]()}</div>`;
 $("#menu").classList.add("hidden");$("#burger").setAttribute("aria-expanded","false");
 $$('[data-nav]').forEach(a=>{const on=a.dataset.nav===p;a.classList.toggle("text-accent",on);a.classList.toggle("border-orange-500",on);a.classList.toggle("border-transparent",!on)});
 document.title=p==="home"?"Sai Classes Amgaon – Quality Coaching Institute":p==="404"?"Page Not Found – Sai Classes Amgaon":`${p[0].toUpperCase()+p.slice(1)} – Sai Classes Amgaon`;
 Features.form();Features.slider();Features.reveal();
 if(sec)setTimeout(()=>$("#enquire").scrollIntoView(),30);else scrollTo(0,0)
}
$("#nav-root").innerHTML=Layout.navbar();$("#footer-root").innerHTML=Layout.footer();
$("#burger").onclick=()=>{$("#menu").classList.toggle("hidden");$("#burger").setAttribute("aria-expanded",!$("#menu").classList.contains("hidden"))};
Features.contactLinks();Features.lightbox();addEventListener("hashchange",route);route();
let responsiveRouteTimer;
addEventListener("resize",()=>{clearTimeout(responsiveRouteTimer);responsiveRouteTimer=setTimeout(()=>{const h=location.hash.slice(1)||"home";if(h==="home")route()},150)});
