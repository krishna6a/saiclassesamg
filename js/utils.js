/* ══════ MODULE 2 · UTILS ══════ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tel=CONFIG.phone.replace(/[^\d+]/g,""),waUrl=CONFIG.whatsapp?`https://wa.me/${CONFIG.whatsapp}`:"";
const responsiveCardLimit=()=>window.innerWidth>=1280?4:window.innerWidth>=1024?3:window.innerWidth>=640?2:1;
