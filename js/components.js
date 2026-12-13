/* ══════ MODULE 3 · UI COMPONENTS (reusable, Tailwind-styled) ══════ */
const UI={
 btn:(label,href,v="primary",x="")=>`<a href="${href}" class="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${v==="primary"?"bg-orange-600 hover:bg-orange-700 text-white shadow-md shadow-orange-500/30 hover:shadow-lg":"border border-line text-ink hover:border-orange-600 hover:text-accent"} ${x}">${label}</a>`,
 card:(inner,x="")=>`<div class="rv rounded-2xl border border-t-4 border-line border-t-orange-500 bg-paper p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/20 ${x}">${inner}</div>`,
 tag:t=>`<span class="mb-3 inline-block rounded-full bg-orange-600 px-3 py-1 text-xs font-medium text-white">${esc(t)}</span>`,
 note:t=>`<p class="rounded-xl border-l-4 border-orange-500 bg-soft px-4 py-3 text-[15px] text-muted">${t}</p>`,
 ph:(t,x="")=>`<div role="img" aria-label="${esc(t)}" class="grid place-items-center rounded-3xl border border-dashed border-orange-500/50 bg-soft p-6 text-center text-[15px] text-muted ${x}">${t}</div>`,
 section:(eyebrow,title,inner,alt=false,id="")=>`<section ${id?`id="${id}"`:""} class="${alt?"g-soft":""} py-16 md:py-24"><div class="mx-auto max-w-6xl px-5"><p class="eyebrow">${eyebrow}</p><h2 class="mt-2 mb-10 text-3xl md:text-4xl">${title}</h2>${inner}</div></section>`,
 grid:i=>`<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${i}</div>`,
 responsiveGrid:i=>`<div class="responsive-card-grid">${i}</div>`,
 pageHead:t=>`<div class="g-orange text-white"><div class="mx-auto max-w-6xl px-5 py-5"><p class="eyebrow">Sai Classes Amgaon</p><h1 class="mt-2 text-4xl text-white md:text-5xl">${t}</h1></div></div>`
};
