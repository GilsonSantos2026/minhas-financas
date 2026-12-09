/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.educacao=(()=>{const i=e=>Fin.fmt.esc(e),l=()=>Fin.educacao,p="Conteúdo educativo, em linguagem simples. Não é recomendação de investimento: avalie seu momento e, se precisar, procure um profissional certificado.",n=()=>new Set(Fin.storage.prefs().guiasLidos||[]);function u(e){const t=n();t.has(e)||(t.add(e),Fin.storage.setPref("guiasLidos",[...t]))}const m=e=>`
    <a href="#/educacao?${e.trilha?`trilha=${e.trilha}`:`artigo=${e.id}`}" class="group flex items-start gap-3 bg-white rounded-2xl shadow-sm p-4 hover:ring-2 hover:ring-prim-200 min-w-0">
      ${Fin.icones.badge(e.icone,e.cor,"w-11 h-11","w-6 h-6")}
      <span class="flex-1 min-w-0">
        <span class="block font-semibold leading-snug">${i(e.titulo)}${n().has(e.id)?' <span class="text-[11px] font-medium text-emerald-700 bg-emerald-50 rounded-full px-1.5 py-0.5 align-middle">✓ lido</span>':""}</span>
        <span class="block text-sm text-slate-500 mt-0.5">${i(e.resumo)}</span>
        <span class="inline-flex items-center gap-1 text-xs text-slate-400 mt-1.5">${Fin.icone("relogio","w-3.5 h-3.5")} ${e.trilha?`12 aulas · ${(Fin.storage.prefs().aulasFeitas||[]).length} concluídas`:`${e.min} min de leitura`}</span>
      </span>
      <span class="text-slate-300 group-hover:text-prim-600" aria-hidden="true">›</span>
    </a>`;function x(){const e=l().VIDEOS||[];return e.length?`
      <section aria-labelledby="videos-titulo">
        <div class="flex items-end justify-between gap-2 mb-2 px-1">
          <h2 id="videos-titulo" class="text-xs font-semibold uppercase tracking-wide text-slate-500">Vídeos de 1 minuto</h2>
          <span class="text-[11px] text-slate-400">precisa de internet</span>
        </div>
        <div class="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 snap-x" role="list">
          ${e.map(t=>`
            <button type="button" data-video="${i(t.id)}" role="listitem" class="snap-start shrink-0 w-[8.5rem] text-left group" aria-label="Assistir: ${i(t.titulo)}">
              <span class="relative block rounded-2xl overflow-hidden bg-slate-800 aspect-[9/16] shadow-sm group-hover:ring-2 group-hover:ring-prim-300">
                <img src="${i(t.capa)}" alt="" loading="lazy" decoding="async" class="w-full h-full object-cover" />
                <span class="absolute inset-0 grid place-items-center"><span class="w-11 h-11 rounded-full bg-white/90 text-slate-900 grid place-items-center shadow" aria-hidden="true">▶</span></span>
                <span class="absolute bottom-1.5 right-1.5 text-[11px] font-semibold text-white bg-black/55 rounded-full px-1.5 py-0.5">${t.seg} s</span>
              </span>
              <span class="block text-sm font-semibold leading-snug mt-1.5">${i(t.titulo)}</span>
              <span class="block text-xs text-slate-500 leading-snug">${i(t.resumo)}</span>
            </button>`).join("")}
        </div>
      </section>`:""}function d(e){const t=l().video(e);if(!t)return;const o=Fin.ui.openModal(`
      <div class="p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-semibold text-lg">${i(t.titulo)}</h2>
          <button type="button" data-close class="icon-btn" aria-label="Fechar">✕</button>
        </div>
        <video class="block w-full max-h-[72vh] aspect-[9/16] mx-auto rounded-2xl bg-black" src="${i(t.arquivo)}" poster="${i(t.capa)}"
          controls playsinline autoplay preload="metadata"></video>
        <p class="text-xs text-slate-500">${i(t.resumo)} Os dados do vídeo são fictícios.</p>
      </div>`,t.titulo);o.querySelector("[data-close]").addEventListener("click",()=>Fin.ui.closeModal()),o.querySelector("video").addEventListener("error",()=>{o.querySelector("video").insertAdjacentHTML("afterend",'<p class="text-sm text-rose-700 bg-rose-50 rounded-lg px-3 py-2">Não deu para carregar o vídeo. Confira a internet e tente de novo.</p>')},{once:!0})}function h(){return`
      <div class="space-y-5">
        <header class="flex items-start gap-3">
          ${Fin.icones.badge("livro","prim","w-11 h-11","w-6 h-6")}
          <div class="flex-1 min-w-0"><h1 class="text-xl font-semibold">Aprender</h1>
            <p class="text-sm text-slate-500">Guias rápidos sobre orçamento, reserva, investimentos e dívidas. Leituras curtas e uma trilha completa de Ações — para mudar a forma de cuidar do dinheiro.</p></div>
        </header>
        ${(()=>{const e=l().ARTIGOS.filter(s=>n().has(s.id)).length,t=l().ARTIGOS.length,o=l().ARTIGOS.find(s=>!n().has(s.id));return`<div class="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
            <div class="flex-1 min-w-0">
              <div class="text-sm font-semibold">${e===t?"Parabéns: você leu todos os guias ✓":`Seu progresso: ${e} de ${t} guias`}</div>
              <div class="h-2 rounded-full bg-slate-100 mt-2 overflow-hidden" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${e}"><div class="h-full rounded-full bg-emerald-500" style="width:${e/t*100}%"></div></div>
            </div>
            ${o?`<a href="#/educacao?artigo=${o.id}" class="btn btn-primary shrink-0">${e?"Continuar":"Começar"}</a>`:""}
          </div>`})()}
        ${x()}
        ${l().GRUPOS.map(([e,t])=>`
          <section>
            <h2 class="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2 px-1">${i(t)}</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${l().ARTIGOS.filter(o=>o.grupo===e).map(m).join("")}</div>
          </section>`).join("")}
        <p class="text-xs text-slate-400 px-1">${p}</p>
      </div>`}function g(e){const t=l().ARTIGOS.filter(s=>s.id!==e.id&&!n().has(s.id)),o=(t.length?t:l().ARTIGOS.filter(s=>s.id!==e.id&&s.grupo===e.grupo)).slice(0,2);return`
      <article class="space-y-4 max-w-2xl mx-auto">
        <a href="#/educacao" class="inline-flex items-center gap-1 text-sm text-prim-700 font-medium hover:underline">‹ Todos os guias</a>
        <header class="bg-white rounded-2xl shadow-sm p-5">
          <div class="flex items-start gap-3">
            ${Fin.icones.badge(e.icone,e.cor,"w-12 h-12","w-7 h-7")}
            <div class="min-w-0">
              <h1 class="text-xl sm:text-2xl font-semibold leading-tight">${i(e.titulo)}</h1>
              <p class="text-sm text-slate-500 mt-1">${i(e.resumo)} · ${e.min} min</p>
            </div>
          </div>
          <div class="mt-4 rounded-xl bg-prim-50 p-3">
            <div class="text-xs font-semibold uppercase tracking-wide text-prim-800 mb-1.5">Em 3 pontos</div>
            <ol class="space-y-1.5 text-sm text-slate-700">${e.pontos.map((s,a)=>`
              <li class="flex gap-2"><span class="w-5 h-5 rounded-full bg-prim-600 text-white text-[11px] font-semibold grid place-items-center shrink-0 mt-0.5">${a+1}</span><span>${i(s)}</span></li>`).join("")}</ol>
          </div>
        </header>
        <div class="bg-white rounded-2xl shadow-sm p-5 space-y-5 leitura">
          ${e.secoes.map(s=>`
            <section>
              <h2 class="font-semibold text-base mb-1.5">${i(s.t)}</h2>
              ${(s.p||[]).map(a=>`<p class="text-[15px] leading-relaxed text-slate-700">${i(a)}</p>`).join("")}
              ${s.lista?`<ul class="mt-2 space-y-1.5">${s.lista.map(a=>`<li class="flex gap-2 text-[15px] leading-relaxed text-slate-700"><span class="text-prim-600 mt-0.5" aria-hidden="true">•</span><span>${i(a)}</span></li>`).join("")}</ul>`:""}
            </section>`).join("")}
        </div>
        ${o.length?`<section><h2 class="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2 px-1">Leia também</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${o.map(m).join("")}</div></section>`:""}
        <p class="text-xs text-slate-400 px-1">${p}</p>
      </article>`}function f(e,{signal:t}={}){if(/[?&]artigo=acoes\b/.test(location.hash))return location.replace("#/educacao?trilha=acoes");if(/[?&](aula|trilha)=/.test(location.hash)&&(/[?&]trilha=acoes\b/.test(location.hash)&&u("acoes"),Fin.pages.trilha.render(e,{signal:t})))return;const o=location.hash.match(/[?&]artigo=([\w-]+)/)?.[1],s=o?l().artigo(o):null;s&&u(s.id),e.innerHTML=s?g(s):h(),e.addEventListener("click",c=>{const r=c.target.closest("[data-video]");r&&d(r.dataset.video)},t?{signal:t}:void 0);const a=location.hash.match(/[?&]video=([\w-]+)/)?.[1];a&&setTimeout(()=>d(a),100),window.scrollTo(0,0)}function b(e){const o=(l().CONTEXTO[e]||[]).map(a=>l().artigo(a)).filter(Boolean);Fin.ui.openModal(`
      <div class="p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-semibold text-lg flex items-center gap-2">${Fin.icones.badge("livro","prim","w-8 h-8","w-[18px] h-[18px]")} Guias rápidos</h2>
          <button type="button" data-close class="icon-btn" aria-label="Fechar">✕</button>
        </div>
        <ul class="divide-y divide-slate-100">${o.map(a=>`
          <li><a href="#/educacao?${a.trilha?`trilha=${a.trilha}`:`artigo=${a.id}`}" data-close class="flex items-center gap-3 py-2.5 hover:bg-slate-50 rounded-lg -mx-1 px-1">
            ${Fin.icones.badge(a.icone,a.cor,"w-9 h-9","w-5 h-5")}
            <span class="flex-1 min-w-0"><span class="block text-sm font-medium">${i(a.titulo)}</span>
              <span class="block text-xs text-slate-500 truncate">${i(a.resumo)}</span></span>
            <span class="text-slate-300" aria-hidden="true">›</span></a></li>`).join("")}</ul>
        <a href="#/educacao" data-close class="block text-center text-sm text-prim-700 font-medium hover:underline">Ver todos os guias</a>
      </div>`,"Guias rápidos").querySelectorAll("[data-close]").forEach(a=>a.addEventListener("click",c=>{const r=a.getAttribute("href");c.preventDefault(),Fin.ui.closeModal(),r&&(location.hash=r.slice(1))}))}return{title:"Aprender",render:f,ajuda:b,abrirVideo:d}})();
