/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.educacao=(()=>{const i=e=>Fin.fmt.esc(e),c=()=>Fin.educacao,u="Conteúdo educativo, em linguagem simples. Não é recomendação de investimento: avalie seu momento e, se precisar, procure um profissional certificado.",d=()=>new Set(Fin.storage.prefs().guiasLidos||[]);function m(e){const s=d();s.has(e)||(s.add(e),Fin.storage.setPref("guiasLidos",[...s]))}const x=e=>`
    <a href="#/educacao?${e.trilha?`trilha=${e.trilha}`:`artigo=${e.id}`}" class="group flex items-start gap-3 bg-white rounded-2xl shadow-sm p-4 hover:ring-2 hover:ring-prim-200 min-w-0">
      ${Fin.icones.badge(e.icone,e.cor,"w-11 h-11","w-6 h-6")}
      <span class="flex-1 min-w-0">
        <span class="block font-semibold leading-snug">${i(e.titulo)}${d().has(e.id)?' <span class="text-[11px] font-medium text-emerald-700 bg-emerald-50 rounded-full px-1.5 py-0.5 align-middle">✓ lido</span>':""}</span>
        <span class="block text-sm text-slate-500 mt-0.5">${i(e.resumo)}</span>
        <span class="inline-flex items-center gap-1 text-xs text-slate-400 mt-1.5">${Fin.icone("relogio","w-3.5 h-3.5")} ${e.trilha?`12 aulas · ${(Fin.storage.prefs().aulasFeitas||[]).length} concluídas`:`${e.min} min de leitura`}</span>
      </span>
      <span class="text-slate-300 group-hover:text-prim-600" aria-hidden="true">›</span>
    </a>`;function g(){const e=c().VIDEOS||[];return e.length?`
      <section aria-labelledby="videos-titulo">
        <div class="flex items-end justify-between gap-2 mb-2 px-1">
          <h2 id="videos-titulo" class="text-xs font-semibold uppercase tracking-wide text-slate-500">Vídeos de 1 minuto</h2>
          <span class="text-[11px] text-slate-400">precisa de internet</span>
        </div>
        <div class="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 snap-x" role="list">
          ${e.map(s=>`
            <button type="button" data-video="${i(s.id)}" role="listitem" class="snap-start shrink-0 w-[8.5rem] text-left group" aria-label="Assistir: ${i(s.titulo)}">
              <span class="relative block rounded-2xl overflow-hidden bg-slate-800 aspect-[9/16] shadow-sm group-hover:ring-2 group-hover:ring-prim-300">
                <img src="${i(s.capa)}" alt="" loading="lazy" decoding="async" class="w-full h-full object-cover" />
                <span class="absolute inset-0 grid place-items-center"><span class="w-11 h-11 rounded-full bg-white/90 text-slate-900 grid place-items-center shadow" aria-hidden="true">▶</span></span>
                <span class="absolute bottom-1.5 right-1.5 text-[11px] font-semibold text-white bg-black/55 rounded-full px-1.5 py-0.5">${s.seg} s</span>
              </span>
              <span class="block text-sm font-semibold leading-snug mt-1.5">${i(s.titulo)}</span>
              <span class="block text-xs text-slate-500 leading-snug">${i(s.resumo)}</span>
            </button>`).join("")}
        </div>
      </section>`:""}function p(e){const s=c().video(e);if(!s)return;const a=Fin.ui.openModal(`
      <div class="p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-semibold text-lg">${i(s.titulo)}</h2>
          <button type="button" data-close class="icon-btn" aria-label="Fechar">✕</button>
        </div>
        <video class="block w-full max-h-[72vh] aspect-[9/16] mx-auto rounded-2xl bg-black" src="${i(s.arquivo)}" poster="${i(s.capa)}"
          controls playsinline autoplay preload="metadata"></video>
        <p class="text-xs text-slate-500">${i(s.resumo)} Os dados do vídeo são fictícios.</p>
      </div>`,s.titulo);a.querySelector("[data-close]").addEventListener("click",()=>Fin.ui.closeModal()),a.querySelector("video").addEventListener("error",()=>{a.querySelector("video").insertAdjacentHTML("afterend",'<p class="text-sm text-rose-700 bg-rose-50 rounded-lg px-3 py-2">Não deu para carregar o vídeo. Confira a internet e tente de novo.</p>')},{once:!0})}function f(){return`
      <div class="space-y-5">
        <header class="flex items-start gap-3">
          ${Fin.icones.badge("livro","prim","w-11 h-11","w-6 h-6")}
          <div class="flex-1 min-w-0"><h1 class="text-xl font-semibold">Aprender</h1>
            <p class="text-sm text-slate-500">Guias rápidos sobre orçamento, reserva, investimentos e dívidas. Leituras curtas e uma trilha completa de Ações — para mudar a forma de cuidar do dinheiro.</p></div>
        </header>
        ${(()=>{const e=c().ARTIGOS.filter(l=>d().has(l.id)).length,s=c().ARTIGOS.length,a=c().ARTIGOS.find(l=>!d().has(l.id));return`<div class="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
            <div class="flex-1 min-w-0">
              <div class="text-sm font-semibold">${e===s?"Parabéns: você leu todos os guias ✓":`Seu progresso: ${e} de ${s} guias`}</div>
              <div class="h-2 rounded-full bg-slate-100 mt-2 overflow-hidden" role="progressbar" aria-valuemin="0" aria-valuemax="${s}" aria-valuenow="${e}"><div class="h-full rounded-full bg-emerald-500" style="width:${e/s*100}%"></div></div>
            </div>
            ${a?`<a href="#/educacao?artigo=${a.id}" class="btn btn-primary shrink-0">${e?"Continuar":"Começar"}</a>`:""}
          </div>`})()}
        ${g()}
        ${c().GRUPOS.map(([e,s])=>`
          <section>
            <h2 class="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2 px-1">${i(s)}</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${c().ARTIGOS.filter(a=>a.grupo===e).map(x).join("")}</div>
          </section>`).join("")}
        <p class="text-xs text-slate-400 px-1">${u}</p>
      </div>`}const h=()=>new Set(Fin.storage.prefs().guiasPassos||[]),b=e=>`
    <section class="bg-white rounded-2xl shadow-sm p-5">
      ${Fin.icones.titulo("alvo","violet","Mito ou verdade?",{cls:"mb-3"})}
      <div class="space-y-3">${e.map((s,a)=>`
        <div class="rounded-xl bg-slate-50 p-3" data-mito="${a}">
          <p class="text-[15px] font-medium mb-2">${i(s.a)}</p>
          <div class="flex gap-2"><button type="button" class="quiz-op text-center" data-chute="0">Mito</button><button type="button" class="quiz-op text-center" data-chute="1">Verdade</button></div>
          <p class="text-sm mt-2" role="status"></p>
        </div>`).join("")}
      </div>
    </section>`,v=(e,s)=>{const a=h();return`
    <section class="bg-white rounded-2xl shadow-sm p-5">
      ${Fin.icones.titulo("alta","emerald","Coloque em prática",{cls:"mb-2"})}
      ${s.map((l,t)=>`
        <label class="flex items-center gap-3 py-2 text-[15px] cursor-pointer"><input type="checkbox" class="w-5 h-5 shrink-0" data-passo="${e}:${t}" ${a.has(`${e}:${t}`)?"checked":""}><span>${i(l)}</span></label>`).join("")}
    </section>`};function $(e,s,a){Fin.pages.trilha.ligar(e,s.quiz,null,a),e.addEventListener("click",l=>{const t=l.target.closest("[data-chute]");if(!t)return;const n=t.closest("[data-mito]"),o=s.mitos[Number(n.dataset.mito)],r=t.dataset.chute==="1"===o.v;n.querySelectorAll("[data-chute]").forEach(k=>k.classList.remove("certa","errada")),t.classList.add(r?"certa":"errada"),n.querySelector('[role="status"]').innerHTML=`<span class="font-semibold">${r?"✓ Acertou":"Não foi dessa vez"} — é ${o.v?"verdade":"mito"}.</span> <span class="text-slate-600">${i(o.e)}</span>`},{signal:a}),e.addEventListener("change",l=>{const t=l.target.closest("[data-passo]");if(!t)return;const n=h();t.checked?n.add(t.dataset.passo):n.delete(t.dataset.passo),Fin.storage.setPref("guiasPassos",[...n])},{signal:a})}function w(e){const s=Fin.educacaoExtras[e.id]||{},a=Fin.pages.trilha,l=e.secoes.concat(s.secoes||[]),t=c().ARTIGOS.filter(o=>o.id!==e.id&&!d().has(o.id)),n=(t.length?t:c().ARTIGOS.filter(o=>o.id!==e.id&&o.grupo===e.grupo)).slice(0,2);return`
      <div class="leitura-barra" aria-hidden="true"><span data-leitura></span></div>
      <article class="space-y-4 max-w-2xl mx-auto">
        <a href="#/educacao" class="inline-flex items-center gap-1 text-sm text-prim-700 font-medium hover:underline">‹ Todos os guias</a>
        <header class="bg-white rounded-2xl shadow-sm p-5">
          ${Fin.educacaoExtras.CAPAS.has(e.id)?`<img src="icons/aprender/${e.id}.webp" alt="" class="w-full aspect-[16/9] object-cover rounded-xl mb-4" decoding="async">`:""}
          <div class="flex items-start gap-3">
            ${Fin.icones.badge(e.icone,e.cor,"w-12 h-12","w-7 h-7")}
            <div class="min-w-0 flex-1">
              <h1 class="text-xl sm:text-2xl font-semibold leading-tight">${i(e.titulo)}</h1>
              <p class="text-sm text-slate-500 mt-1">${i(e.resumo)} · ${e.min} min</p>
            </div>
            ${s.mascote?a.mascote(s.mascote,"w-20 h-20 object-cover shrink-0"):""}
          </div>
          <div class="mt-4 rounded-xl bg-prim-50 p-3">
            <div class="text-xs font-semibold uppercase tracking-wide text-prim-800 mb-1.5">Em 3 pontos</div>
            <ol class="space-y-1.5 text-sm text-slate-700">${e.pontos.map((o,r)=>`
              <li class="flex gap-2"><span class="w-5 h-5 rounded-full bg-prim-600 text-white text-[11px] font-semibold grid place-items-center shrink-0 mt-0.5">${r+1}</span><span>${i(o)}</span></li>`).join("")}</ol>
          </div>
        </header>
        <div class="bg-white rounded-2xl shadow-sm p-5 space-y-5 leitura">
          ${a.DESENHOS[s.desenho]?.()||""}
          ${l.map(o=>`
            <section>
              <h2 class="font-semibold text-base mb-1.5">${i(o.t)}</h2>
              ${(o.p||[]).map(r=>`<p class="text-[15px] leading-relaxed text-slate-700">${i(r)}</p>`).join("")}
              ${o.lista?`<ul class="mt-2 space-y-1.5">${o.lista.map(r=>`<li class="flex gap-2 text-[15px] leading-relaxed text-slate-700"><span class="text-prim-600 mt-0.5" aria-hidden="true">•</span><span>${i(r)}</span></li>`).join("")}</ul>`:""}
            </section>`).join("")}
        </div>
        ${s.calc?a.calcHTML(s.calc):""}
        ${s.mitos?b(s.mitos):""}
        ${s.passos?v(e.id,s.passos):""}
        ${s.quiz?a.quizHTML(s.quiz,!1):""}
        ${n.length?`<section><h2 class="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2 px-1">Leia também</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${n.map(x).join("")}</div></section>`:""}
        <p class="text-xs text-slate-400 px-1">${u}</p>
      </article>`}function y(e,{signal:s}={}){if(/[?&]artigo=acoes\b/.test(location.hash))return location.replace("#/educacao?trilha=acoes");if(/[?&](aula|trilha)=/.test(location.hash)&&(/[?&]trilha=acoes\b/.test(location.hash)&&m("acoes"),Fin.pages.trilha.render(e,{signal:s})))return;const a=location.hash.match(/[?&]artigo=([\w-]+)/)?.[1],l=a?c().artigo(a):null;l&&m(l.id),e.innerHTML=l?w(l):f(),l&&$(e,Fin.educacaoExtras[l.id]||{},s),e.addEventListener("click",n=>{const o=n.target.closest("[data-video]");o&&p(o.dataset.video)},s?{signal:s}:void 0);const t=location.hash.match(/[?&]video=([\w-]+)/)?.[1];t&&setTimeout(()=>p(t),100),window.scrollTo(0,0)}function F(e){const a=(c().CONTEXTO[e]||[]).map(t=>c().artigo(t)).filter(Boolean);Fin.ui.openModal(`
      <div class="p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-semibold text-lg flex items-center gap-2">${Fin.icones.badge("livro","prim","w-8 h-8","w-[18px] h-[18px]")} Guias rápidos</h2>
          <button type="button" data-close class="icon-btn" aria-label="Fechar">✕</button>
        </div>
        <ul class="divide-y divide-slate-100">${a.map(t=>`
          <li><a href="#/educacao?${t.trilha?`trilha=${t.trilha}`:`artigo=${t.id}`}" data-close class="flex items-center gap-3 py-2.5 hover:bg-slate-50 rounded-lg -mx-1 px-1">
            ${Fin.icones.badge(t.icone,t.cor,"w-9 h-9","w-5 h-5")}
            <span class="flex-1 min-w-0"><span class="block text-sm font-medium">${i(t.titulo)}</span>
              <span class="block text-xs text-slate-500 truncate">${i(t.resumo)}</span></span>
            <span class="text-slate-300" aria-hidden="true">›</span></a></li>`).join("")}</ul>
        <a href="#/educacao" data-close class="block text-center text-sm text-prim-700 font-medium hover:underline">Ver todos os guias</a>
      </div>`,"Guias rápidos").querySelectorAll("[data-close]").forEach(t=>t.addEventListener("click",n=>{const o=t.getAttribute("href");n.preventDefault(),Fin.ui.closeModal(),o&&(location.hash=o.slice(1))}))}return{title:"Aprender",render:y,ajuda:F,abrirVideo:p}})();
