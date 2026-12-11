/* ══════ MODULE 7 · FEATURES (behaviour) ══════ */
const Features={
 form(){$$("[data-form]").forEach(f=>{if(Features.course)f.course.value=Features.course;f.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),st=$(".status",f);if(d.website)return;let ok=true;
  $$("[required]",f).forEach(el=>{const v=el.value.trim(),er=el.parentElement.querySelector(".err");let m="";if(!v)m="Required";else if(el.name==="mobile"&&!/^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g,"")))m="Enter a valid 10-digit mobile number";er.textContent=m;if(m)ok=false});
  if(!ok)return;st.classList.remove("hidden");
  if(!CONFIG.whatsapp){st.textContent="Enquiry could not be sent: the institute’s WhatsApp number has not been configured yet.";return}
  const q=x=>encodeURIComponent(x),t=`Admission enquiry – ${CONFIG.name}\nStudent: ${d.student}\nParent: ${d.parent}\nMobile: ${d.mobile}\nClass: ${d.cls}\nCourse: ${d.course}\nMessage: ${d.msg||"-"}`;
  st.textContent="Opening WhatsApp… your enquiry is sent once you press Send there.";window.open(`https://wa.me/${CONFIG.whatsapp}?text=${q(t)}`,"_blank","noopener")})})},
 slider(){const s=$$(".slide");if(!s.length)return;let i=0;const show=n=>{i=n;s.forEach((e,k)=>e.classList.toggle("on",k===n));$$("[data-dot]").forEach((d,k)=>d.style.background=k===n?"#F97316":"")};show(0);$$("[data-dot]").forEach(d=>d.onclick=()=>show(+d.dataset.dot));clearInterval(Features.t);Features.t=setInterval(()=>show((i+1)%s.length),6000)},
 reveal(){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("v");io.unobserve(x.target)}}),{threshold:.1});$$(".rv").forEach(r=>io.observe(r))},
 contactLinks(){$$("[data-call]").forEach(a=>{if(tel)a.href="tel:"+tel});if(waUrl)$("#wa").href=waUrl},
 lightbox(){const lb=$("#lb");document.addEventListener("click",e=>{const b=e.target.closest("[data-src]");if(b){$("img",lb).src=b.dataset.src;lb.classList.replace("hidden","grid")}else if(e.target.closest("#lb"))lb.classList.replace("grid","hidden");const c=e.target.closest("[data-course]");if(c)Features.course=c.dataset.course});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")lb.classList.replace("grid","hidden")})}
};
