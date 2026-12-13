/* ══════ MODULE 5 · SECTIONS (built from UI components) ══════ */
const S={
 hero:()=>`<section class="g-hero py-16 md:py-24"><div class="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
 <div><p class="eyebrow">Admissions Open</p>
 <h1 class="mt-4 text-4xl leading-tight md:text-6xl">Together We Will Make The <span class="text-accent"> Difference</span></h1>
 <p class="mt-5 max-w-md text-lg text-muted">Learn, Grow and Achieve Your Academic Goals with Sai Classes Amgaon.</p>
 <div class="mt-8 flex flex-wrap gap-3">${UI.btn("Explore Courses","#courses")}${UI.btn("Enquire Now","#enquire","outline")}</div></div>
 <div class="relative overflow-hidden rounded-3xl border border-line bg-soft"><img src="assets/images/Varun Agrawal.jpg" alt="Sai Classes faculty member" class="h-[320px] w-full object-cover object-top md:h-[420px]" loading="eager"><span class="chip bottom-6 left-8 rotate-3">★</span></div></div></section>`,
 why:()=>UI.section("Why Choose Us","Why Sai Classes?",UI.grid(WHY.map((w,i)=>UI.card(`<span class="grid h-12 w-12 place-items-center rounded-xl bg-orange-500 text-xl shadow-md shadow-orange-500/30">${["📚","✏️","💡","📝","🎯","🌱"][i]}</span><h3 class="mt-3 text-xl">${w[0]}</h3><p class="mt-1 text-[15px] text-muted">${w[1]}</p>`)).join("")),true),
 about:()=>UI.section("Director's Message","Learning that puts the student first",`<div class="grid items-center gap-10 md:grid-cols-2"><div class="overflow-hidden rounded-3xl border border-line bg-soft"><img src="assets/images/Varun Agrawal.jpg" alt="Varun Agrawal" class="h-[320px] w-full object-cover object-top md:h-[420px]" loading="lazy"></div><div class="space-y-4 text-muted"><p>Sai Classes Amgaon is a coaching institute focused on concept-based learning, student development and academic excellence.</p>${UI.note("Hello, I am <strong>Varun Agrawal.</strong> <br><br> As a parent and as an educator, I know exactly what you expect from an institute — good teachers, right guidance, and real results. <br><br> At <strong>Sai Classes</strong>, we have built exactly that. We have a team of highly qualified and experienced subject-expert faculty. We provide the best study material, smart classes, and a positive environment where every student feels motivated to learn. <br><br> Our aim is simple — to make every concept so clear that the student never forgets it, and that clarity reflects in excellent results.<br><br> Your child's future is our responsibility. We welcome you to be a part of our family.")}${UI.btn("Read More","#about")}</div></div>`),
 courseCard:c=>UI.card(`${UI.tag(c.cls)}<h3 class="text-xl">${esc(c.name)}</h3><p class="mt-2 text-sm"><span class="font-semibold">Subjects:</span> <span class="text-muted">${esc(c.subjects)}</span></p><p class="mt-1 text-[15px] text-muted">${esc(c.desc)}</p><div class="mt-5">${UI.btn("Enquire","#enquire","primary","!px-4 !py-2").replace("<a ",`<a data-course="${esc(c.name)}" `)}</div>`),
 courses:n=>UI.section("Courses","Courses &amp; Batches",UI.responsiveGrid(CONFIG.courses.slice(0,n||CONFIG.courses.length).map(S.courseCard).join(""))+`<div class="mt-8 text-center">${UI.btn("View All Courses","#courses","outline")}</div>`,true),
 faculty:(n)=>{const e=UI.card(`${UI.ph("👤 Photo","min-h-[140px] !rounded-xl")}<h3 class="mt-4 text-xl">Teacher name</h3><span class="mt-1 block text-xs font-medium text-accent">Subject specialisation</span><p class="mt-2 text-[15px] text-muted">Qualification · Experience · Short introduction – to be supplied.</p>`);
  const items=CONFIG.faculty.length?CONFIG.faculty.slice(0,n??CONFIG.faculty.length).map(f=>UI.card(`${f.photo?`<img loading="lazy" src="${esc(f.photo)}" alt="${esc(f.name)}" class="mb-4 aspect-square w-full rounded-xl object-cover object-top">`:`<div class="mb-4 grid h-20 w-20 place-items-center rounded-2xl bg-orange-500 font-serif text-2xl text-white shadow-md shadow-orange-500/30">${esc(f.name.split(" ").map(w=>w[0]).slice(0,2).join(""))}</div>`}<h3 class="text-xl">${esc(f.name)}</h3><span class="block text-xs font-medium text-accent">${esc(f.subject)}</span><p class="mt-2 text-sm font-medium">${esc(f.qualification)} · ${esc(f.experience)}</p>${f.bio?`<p class="mt-1 text-[15px] text-muted">${esc(f.bio)}</p>`:""}`)).join(""):e+e+e;
  return n==null?UI.grid(items):UI.responsiveGrid(items)},
 studentCard:s=>{
  const details=s.details&&typeof s.details==="object"
   ?Object.entries(s.details).map(([key,value])=>`<div class="flex items-center justify-between gap-3 border-t border-line py-2 text-sm"><span class="text-muted">${esc(key)}</span><span class="font-semibold text-right">${esc(value)}</span></div>`).join("")
   :"";
  const photo=s.photo
   ?`<img loading="lazy" src="${esc(s.photo)}" alt="${esc(s.name)}" class="h-full w-full object-cover object-top">`
   :`<span class="font-serif text-3xl">${esc(s.name.trim()[0]||"")}</span>`;
  return `<article class="rv overflow-hidden rounded-2xl border border-t-4 border-line border-t-orange-500 bg-paper text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/20"><div class="mx-auto mt-6 grid h-28 w-28 place-items-center overflow-hidden rounded-full border-4 border-orange-100 bg-orange-500 text-white">${photo}</div><div class="p-6"><h3 class="text-xl">${esc(s.name)}</h3>${details?`<div class="mt-4">${details}</div>`:""}</div></article>`;
 },
 results:(preview=false,limit)=>{
  const sections=CONFIG.resultSections||[];
  if(!sections.length)return UI.note("Verified student results will appear here once supplied by the institute.");
  if(preview){
   const students=sections.flatMap(section=>section.students||[]);
   if(!students.length)return UI.note("Verified student results will appear here once supplied by the institute.");
   const visible=students.slice(0,limit||students.length);
   return UI.responsiveGrid(visible.map(S.studentCard).join(""))+`<div class="mt-8 text-center">${UI.btn("View All Results","#results","outline")}</div>`;
  }
  return sections.map(section=>{
   const allStudents=section.students||[];
   const students=allStudents;
   const cards=students.length
    ?UI.responsiveGrid(students.map(S.studentCard).join(""))
    :`<p class="rounded-xl border border-dashed border-orange-500/40 bg-soft px-5 py-6 text-center text-sm text-muted">Student details for this section will be added soon.</p>`;
   return `<section class="result-section mb-14 last:mb-0"><h3 class="mb-6 border-b border-line pb-3 text-2xl">${esc(section.title)}</h3>${cards}</section>`;
  }).join("");
 },
 testimonials:()=>{const real=CONFIG.testimonials,smp=!real.length&&CONFIG.showSample,T=real.length?real:smp?CONFIG.sampleTestimonials:[];
  if(!T.length)return UI.note("Approved student and parent testimonials will appear here.");
  const fd=d=>{const x=new Date(d);return isNaN(x)?"":x.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"})};
  return (smp?`<div class="mb-8"></div>`:"")+
  `<div class="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">${T.map(t=>`<div class="rv relative pt-10"><div class="absolute left-1/2 top-0 z-10 grid h-20 w-20 -translate-x-1/2 place-items-center overflow-hidden rounded-full border-4 border-paper bg-orange-500 font-serif text-3xl text-white shadow-md">${t.photo?`<img loading="lazy" src="${esc(t.photo)}" alt="${esc(t.name)}" class="h-full w-full object-cover">`:esc(t.name.trim()[0]||"")}</div>
  <figure class="h-full rounded-2xl border border-line bg-paper px-6 pb-7 pt-14 text-center shadow-lg shadow-orange-500/10"><h3 class="text-xl">${esc(t.name)}</h3><span class="mt-2 inline-block rounded-full bg-orange-600 px-3 py-1 text-xs font-medium text-white">${esc(t.course)}</span><p class="mt-2 text-xs text-muted">${fd(t.date)}</p><blockquote class="mt-4 text-[15px] text-muted">${esc(t.review)}</blockquote></figure></div>`).join("")}</div>`},
 gallery:()=>CONFIG.gallery.length?`<div class="grid grid-cols-2 gap-3 md:grid-cols-4">${CONFIG.gallery.map(g=>`<button data-src="${esc(g.src)}" class="aspect-[4/3] overflow-hidden rounded-xl bg-soft"><img loading="lazy" src="${esc(g.src)}" alt="${esc(g.alt)}" class="h-full w-full object-cover transition duration-300 hover:scale-105"></button>`).join("")}</div>`:UI.ph("🖼️ Photos of classrooms, events and facilities will appear here with a click-to-enlarge viewer.","min-h-[160px]"),
 info:()=>{const L=(l,v,h)=>`<p class="text-sm"><span class="font-semibold">${l}:</span> ${v?(h?`<a class="text-accent underline" href="${h}">${esc(v)}</a>`:`<span class="text-muted">${esc(v)}</span>`):`<span class="italic text-muted">to be added</span>`}</p>`;
  return `<div class="space-y-3"><h3 class="text-2xl">${CONFIG.name}</h3>${L("Address",CONFIG.address)}${L("Phone",CONFIG.phone,tel&&"tel:"+tel)}${L("WhatsApp",CONFIG.whatsapp&&"Chat now",waUrl)}${L("Email",CONFIG.email,CONFIG.email&&"mailto:"+CONFIG.email)}${L("Working hours",CONFIG.hours)}</div>
  <div class="mt-6">${CONFIG.mapEmbedUrl?`<iframe loading="lazy" title="Sai Classes Amgaon location on Google Maps" src="${esc(CONFIG.mapEmbedUrl)}" class="h-80 w-full rounded-2xl border border-line bg-soft" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe><a href="${esc(CONFIG.mapUrl||CONFIG.mapEmbedUrl)}" target="_blank" rel="noopener" class="mt-3 inline-block text-sm font-semibold text-accent underline">Open location in Google Maps</a>`:UI.ph("🗺️ Google Maps location will appear here once the map link is added.","h-72")}</div>`},
 form:()=>{const f=(id,l,x="")=>`<div><label for="f-${id}" class="mb-1 block text-sm font-medium">${l}</label><input id="f-${id}" name="${id}" ${x} class="w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-500/30"><p class="err mt-1 min-h-[1em] text-xs text-red-600"></p></div>`;
  return `<form data-form novalidate class="space-y-3 rounded-2xl border border-t-4 border-line border-t-orange-500 bg-paper p-6 shadow-xl shadow-orange-500/10"><h3 class="text-xl">Admission Enquiry</h3>
  <input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px]">
  <div class="grid gap-3 sm:grid-cols-2">${f("student","Student Name *","required")}${f("parent","Parent Name *","required")}${f("mobile","Mobile Number *",'required type="tel" inputmode="numeric" placeholder="10-digit number"')}${f("cls","Class / Standard *","required")}</div>
  <div><label class="mb-1 block text-sm font-medium">Course Interested In *</label><select name="course" required class="w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-orange-600"><option value="">Select a course</option>${CONFIG.courses.map(c=>`<option>${esc(c.name)}</option>`).join("")}</select><p class="err mt-1 min-h-[1em] text-xs text-red-600"></p></div>
  <div><label class="mb-1 block text-sm font-medium">Message</label><textarea name="msg" rows="3" class="w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-orange-600"></textarea></div>
  <button type="submit" class="w-full rounded-full bg-orange-600 hover:bg-orange-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/30 transition hover:shadow-lg">Submit Enquiry</button><p role="status" class="status hidden rounded-xl bg-soft p-3 text-sm"></p></form>`},
 enquire:()=>`<section id="enquire" class="g-hero py-16 md:py-24"><div class="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2"><div><p class="eyebrow">Admissions</p><h2 class="mt-2 text-3xl md:text-4xl">Start your journey with us</h2><p class="mt-3 text-muted">Fill in the form and send your enquiry to the institute on WhatsApp.</p></div>${S.form()}</div></section>`
};
