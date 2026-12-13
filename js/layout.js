/* ══════ MODULE 4 · LAYOUT (navbar, footer) ══════ */
const Layout={
 navbar:()=>`<header class="sticky z-40 border-b border-line bg-paper shadow-sm" style="top:env(safe-area-inset-top,0px)"><div class="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5">
 <a href="#home" class="flex items-center gap-2.5"><span class="grid h-10 w-10 place-items-center rounded-xl bg-orange-500 font-serif text-sm font-semibold text-white">SC</span><span class="font-serif text-lg font-semibold sm:text-xl">${CONFIG.name}</span></a>
 <div class="ml-auto flex items-center gap-3">
 <a data-call href="#contact" aria-label="Call us" class="hidden h-10 w-10 place-items-center rounded-full bg-orange-600 text-white sm:grid"><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.78a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.3-1.27a2 2 0 0 1 2.11-.45c.88.34 1.82.57 2.78.7A2 2 0 0 1 22 16.92z"/></svg></a>
 <a href="#enquire" class="blink rounded-full border-2 border-orange-600 px-4 py-2 text-xs font-bold uppercase tracking-wide sm:text-sm">Admission Open</a>
 <button id="burger" aria-label="Menu" aria-expanded="false" class="grid h-11 w-11 place-items-center rounded-lg text-2xl lg:hidden">☰</button></div></div>
 <nav id="menu" class="hidden border-t border-line lg:block" aria-label="Main"><div class="mx-auto flex max-w-6xl flex-col px-5 lg:flex-row lg:justify-between">
 ${NAV.map(([h,l])=>`<a data-nav="${h}" href="#${h}" class="border-b-2 border-transparent px-1 py-3 text-sm font-medium transition hover:text-accent">${l}</a>`).join("")}</div></nav></header>`,
 footer:()=>`<footer class="g-orange text-white"><div class="mx-auto max-w-6xl px-5 py-14"><div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
 <div><h3 class="text-xl text-white">${CONFIG.name}</h3><p class="mt-3 text-[15px] text-orange-50">Quality coaching with concept-based learning and personal attention.</p></div>
 <div><h3 class="text-base text-white">Quick Links</h3><ul class="mt-3 space-y-1.5 text-[15px] text-orange-50">${NAV.map(([h,l])=>`<li><a class="hover:text-white hover:underline" href="#${h}">${l}</a></li>`).join("")}<li><a class="hover:text-white hover:underline" href="#privacy">Privacy Policy</a></li></ul></div>
 <div><h3 class="text-base text-white">Courses</h3><ul class="mt-3 space-y-1.5 text-[15px] text-orange-50">${CONFIG.courses.slice(0,10).map(c=>`<li><a class="hover:text-white hover:underline" href="#courses">${esc(c.name)}</a></li>`).join("")}</ul></div>
 <div><h3 class="text-base text-white">Contact</h3><div class="mt-3 space-y-1.5 text-[15px] text-orange-50">${CONFIG.address?`<p>${esc(CONFIG.address)}</p>`:""}${CONFIG.phone?`<a class="block hover:text-white hover:underline" href="tel:${tel}">${esc(CONFIG.phone)}</a>`:"<p>Contact details to be added.</p>"}${CONFIG.social.map(s=>`<a class="block hover:text-white hover:underline" target="_blank" rel="noopener" href="${esc(s.url)}">${esc(s.name)}</a>`).join("")}</div></div></div>
 <p class="mt-10 border-t border-white/30 pt-6 text-xs text-orange-50">© 2026 Sai Classes Amgaon. All Rights Reserved.</p></div></footer>`
};
