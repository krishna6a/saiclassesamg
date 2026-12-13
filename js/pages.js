/* ══════ MODULE 6 · PAGES ══════ */
const wrap=i=>`<div class="mx-auto max-w-6xl px-5 py-14">${i}</div>`;
const Pages={
 home:()=>{const limit=responsiveCardLimit();return S.hero()+S.why()+S.about()+S.courses(limit)+UI.section("Faculty","Meet our teachers",S.faculty(limit)+`<div class="mt-8 text-center">${UI.btn("View All Faculty","#faculty","outline")}</div>`)+UI.section("Results","Results &amp; Achievements",S.results(true,limit),true)+UI.section("Testimonials","What students &amp; parents say",S.testimonials())+UI.section("Gallery","Life at Sai Classes",S.gallery(),true)+S.enquire()},
 about:()=>UI.pageHead("About Us")+wrap(UI.grid([["Introduction","Institute introduction to be supplied."],["Vision &amp; Mission","Vision and mission statements to be supplied."],["Teaching Methodology","Concept-based, student-focused teaching (details to be confirmed)."],["Educational Values","Discipline, integrity and academic excellence."],["Facilities","Facilities list to be supplied."],["Why Choose Us","Experienced faculty, personal attention, regular tests."]].map(a=>UI.card(`<h3 class="text-xl">${a[0]}</h3><p class="mt-2 text-[15px] text-muted">${a[1]}</p>`)).join(""))+`<div class="mt-6">${UI.note("All text on this page is placeholder, to be replaced with confirmed institute details.")}</div>`),
 courses:()=>UI.pageHead("Courses")+wrap(`<div class="mb-6"></div>`+UI.grid(CONFIG.courses.map(S.courseCard).join(""))),
 faculty:()=>UI.pageHead("Faculty")+wrap(S.faculty()),
 results:()=>UI.pageHead("Results &amp; Achievements")+wrap(S.results()),
 gallery:()=>UI.pageHead("Gallery")+wrap(S.gallery()),
 contact:()=>UI.pageHead("Contact Us")+wrap(`<div class="grid items-start gap-10 md:grid-cols-2"><div>${S.info()}</div>${S.form()}</div>`),
 privacy:()=>UI.pageHead("Privacy Policy")+wrap(`<p class="mb-4 max-w-2xl text-muted">The enquiry form collects the student’s name, parent’s name, mobile number, class and message solely to respond to admission enquiries. Details are not shared with third parties.</p>${UI.note("Draft – to be reviewed and finalised by the institute before launch.")}`),
 404:()=>`<div class="mx-auto max-w-6xl px-5 py-28 text-center"><h1 class="text-5xl">404</h1><p class="mt-3 text-muted">The page you’re looking for doesn’t exist.</p><div class="mt-6">${UI.btn("Back to Home","#home")}</div></div>`
};
