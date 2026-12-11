/* ══════ MODULE 2 · UTILS ══════ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tel=CONFIG.phone.replace(/[^\d+]/g,""),waUrl=CONFIG.whatsapp?`https://wa.me/${CONFIG.whatsapp}`:"";
