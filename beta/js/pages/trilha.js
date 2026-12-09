/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.trilha=(()=>{const d=a=>Fin.fmt.esc(a),y="Conteúdo educativo, em linguagem simples. A Padaria Aurora é fictícia. Não é recomendação de investimento.",A={1:"bg-emerald-50 text-emerald-800",2:"bg-sky-50 text-sky-800",3:"bg-violet-50 text-violet-800"},x=()=>new Set(Fin.storage.prefs().aulasFeitas||[]);function L(a){const e=x();return e.has(a)?!1:(e.add(a),Fin.storage.setPref("aulasFeitas",[...e]),!0)}const S=a=>Object.values(Fin.trilhas||{}).find(e=>e.aulas.some(s=>s.id===a))||null,r=(a,e,s,t="dg-t",o="middle")=>`<text x="${a}" y="${e}" class="${t}" text-anchor="${o}">${s}</text>`,p=(a,e,s,t,o,i,n="")=>`<rect x="${a}" y="${e}" width="${s}" height="${t}" rx="10" class="${o}"/>${r(a+s/2,e+(n?t/2-3:t/2+5),i,"dg-tb")}${n?r(a+s/2,e+t/2+15,n,"dg-sb"):""}`,w=(a,e,s)=>`<line x1="${a}" y1="${e}" x2="${s-6}" y2="${e}" class="dg-linha"/><path d="M${s} ${e}l-8 -5v10z" class="dg-ponta"/>`,u=(a,e,s=150)=>`<figure class="dg-fig"><svg viewBox="0 0 360 ${s}" role="img" aria-label="${a}">${e}</svg><figcaption>${a}</figcaption></figure>`,h=(a,e=150)=>a.map(([s,t,o,i],n)=>{const l=300/a.length,c=30+n*l+l*.15;return`<rect x="${c}" y="${e-28-o}" width="${l*.7}" height="${o}" rx="6" class="${i}"/>${r(c+l*.35,e-34-o,t)}${r(c+l*.35,e-10,s,"dg-s")}`}).join(""),R={fatias:()=>{const a=[];for(let e=0;e<100;e++)a.push(`<rect x="${20+e%20*16}" y="${18+Math.floor(e/20)*16}" width="13" height="13" rx="3" class="${e===0?"dg-ouro":"dg-fraco"}"/>`);return u("Cada quadradinho é uma ação. O dourado é a sua parte da empresa.",a.join("")+r(180,122,"Padaria Aurora S.A."),132)},bolsa:()=>u("O caminho da ordem: você, a corretora e a B3.",`${p(8,40,92,60,"dg-a","Você","dá a ordem")}${w(104,70,134)}${p(136,40,92,60,"dg-b","Corretora","envia")}${w(232,70,262)}${p(264,40,88,60,"dg-c","B3","casa e registra")}`,130),ordens:()=>u("Ordem limitada: só compra quando o preço chega no seu limite.",`<polyline points="20,40 60,55 95,35 135,60 170,50 210,92 245,80 285,105 340,70" class="dg-curva"/><line x1="20" y1="92" x2="340" y2="92" class="dg-limite"/>${r(80,108,"seu limite: R$ 18","dg-s")}<circle cx="210" cy="92" r="6" class="dg-ouro"/>${r(230,128,"comprou aqui","dg-t")}`,140),risco:()=>u("Cair 50% e subir 50% não empata.",h([["começo","R$ 1.000",90,"dg-a"],["caiu 50%","R$ 500",45,"dg-r"],["subiu 50%","R$ 750",68,"dg-b"]])),datacom:()=>u("Quem tem a ação no fim da data-com recebe o provento.",`<line x1="30" y1="70" x2="330" y2="70" class="dg-linha"/><circle cx="60" cy="70" r="9" class="dg-b"/><circle cx="180" cy="70" r="9" class="dg-ouro"/><circle cx="300" cy="70" r="9" class="dg-a"/>${r(60,45,"anúncio")}${r(180,45,"data-com")}${r(300,45,"pagamento")}${r(180,100,"dia seguinte: data-ex","dg-s")}${r(180,118,"o preço costuma cair o valor do provento","dg-s")}`,135),balanco:()=>u("De cada R$ 100 vendidos, quanto sobra de lucro.",h([["receita","100",95,"dg-b"],["custos","60",57,"dg-fraco"],["despesas","20",19,"dg-fraco"],["juros e IR","8",9,"dg-r"],["lucro","12",12,"dg-a"]])),indicadores:()=>u("Os quatro indicadores e a pergunta que cada um responde.",`${p(10,12,165,58,"dg-a","P/L","caro para o lucro?")}${p(185,12,165,58,"dg-b","P/VP","caro para o patrimônio?")}${p(10,80,165,58,"dg-c","ROE","rende bem para o sócio?")}${p(185,80,165,58,"dg-ouro-claro","Yield","quanto paga de renda?")}`),carteira:()=>{const a=[["Bancos",25,"dg-r-b"],["Energia",20,"dg-r-a"],["Consumo",15,"dg-r-c"],["Saneamento",15,"dg-r-o"],["Exportação",25,"dg-r-f"]];let e=0;const s=2*Math.PI*48,t=a.map(([,i,n])=>{const l=`<circle cx="90" cy="75" r="48" class="${n}" stroke-width="26" fill="none" stroke-dasharray="${i/100*s-2} ${s}" stroke-dashoffset="${-(e/100)*s}" transform="rotate(-90 90 75)"/>`;return e+=i,l}).join(""),o=a.map(([i,n,l],c)=>`<circle cx="195" cy="${28+c*24}" r="6" class="${l}-p"/>${r(208,33+c*24,`${i} ${n}%`,"dg-t","start")}`).join("");return u("Exemplo de divisão por setores (não é sugestão de carteira).",t+o)},precojusto:()=>u("Margem de segurança: a folga entre o preço e o valor estimado.",h([["preço na tela","R$ 14",62,"dg-b"],["valor estimado","R$ 20",90,"dg-a"]])+`<line x1="60" y1="32" x2="320" y2="32" class="dg-limite"/>${r(180,22,"folga de 30%","dg-s")}`),qualidade:()=>u("O fosso protege o lucro dos concorrentes.",`<circle cx="180" cy="75" r="66" class="dg-fosso"/><circle cx="180" cy="75" r="42" class="dg-a"/>${r(180,80,"lucro","dg-tb")}${r(40,30,"marca","dg-s")}${r(325,30,"custo baixo","dg-s")}${r(40,130,"contratos","dg-s")}${r(325,130,"concessão","dg-s")}`),imposto:()=>u("Imposto em ações no mês (sem day trade).",`${p(110,6,140,42,"dg-b","Vendeu no mês")}<path d="M150 48 L95 82M210 48 L265 82" class="dg-linha"/>${p(20,84,150,52,"dg-a","até R$ 20 mil","lucro isento")}${p(190,84,150,52,"dg-r","acima disso","15% do lucro todo")}`,145),alem:()=>u("Quanto mais à direita, maior o risco de perder.",`<rect x="20" y="62" width="320" height="16" rx="8" class="dg-fraco"/><rect x="20" y="62" width="106" height="16" rx="8" class="dg-a"/><rect x="234" y="62" width="106" height="16" rx="8" class="dg-r"/>${r(50,52,"BDR")}${r(130,100,"aluguel")}${r(220,52,"opções")}${r(305,100,"day trade")}${r(180,128,"alavancagem aumenta tudo, inclusive a perda","dg-s")}`,140)},f={ganho:{titulo:"Quanto eu ganharia?",campos:[["q","Quantidade de ações",100],["c","Preço de compra (R$)",15],["v","Preço hoje (R$)",18],["d","Proventos por ação no ano (R$)",.9]],calc:({q:a,c:e,v:s,d:t})=>[["Investido",m(a*e)],["Valorização",j(a*(s-e))],["Proventos",m(a*t)],["Total",j(a*(s-e)+a*t)]]},queda:{titulo:"Quanto pesa uma queda?",campos:[["v","Valor investido (R$)",1e3],["p","Queda (%)",30]],calc:({v:a,p:e})=>{const s=Math.min(Math.max(e,0),99);return[["Fica valendo",m(a*(1-s/100))],["Perda",m(a*s/100)],["Precisa subir para voltar",$(s/(100-s))]]}},indicadores:{titulo:"Calcule os indicadores",campos:[["p","Preço da ação (R$)",20],["l","Lucro por ação (R$)",2],["vp","Patrimônio por ação (R$)",12],["d","Proventos 12 m por ação (R$)",1.2]],calc:({p:a,l:e,vp:s,d:t})=>[["P/L",e>0?q(a/e):"sem lucro"],["P/VP",s>0?q(a/s):"—"],["ROE",s>0?$(e/s):"—"],["Dividend yield",a>0?$(t/a):"—"]]},precojusto:{titulo:"Graham e Bazin",campos:[["p","Preço da ação (R$)",14],["l","Lucro por ação (R$)",2],["vp","Patrimônio por ação (R$)",12],["d","Dividendo médio anual (R$)",1.2]],calc:({p:a,l:e,vp:s,d:t})=>{const o=e>0&&s>0?Math.sqrt(22.5*e*s):null,i=t>0?t/.06:null,n=l=>l&&a>0?a<=l?`preço ${$(1-a/l)} abaixo`:`preço ${$(a/l-1)} acima`:"";return[["Valor justo (Graham)",o?`${m(o)} · ${n(o)}`:"não se aplica"],["Preço-teto (Bazin)",i?`${m(i)} · ${n(i)}`:"sem dividendos"]]}},imposto:{titulo:"Quanto de imposto neste mês?",campos:[["v","Total vendido no mês (R$)",25e3],["l","Lucro nas vendas (R$)",2e3]],opcao:["dt","Foi day trade"],calc:({v:a,l:e,dt:s})=>e>0?s?[["Imposto (20%)",m(e*.2)],["Situação","day trade não tem isenção"]]:a<=2e4?[["Imposto",m(0)],["Situação","isento: vendas até R$ 20 mil"]]:[["Imposto (15%)",m(e*.15)],["Situação","DARF 6015 até o fim do mês seguinte"]]:[["Imposto",m(0)],["Situação","sem lucro: guarde o prejuízo para abater depois"]]}},m=a=>Fin.fmt.brl(a),j=a=>`${a<0?"−":"+"}${m(Math.abs(a))}`,q=a=>a.toLocaleString("pt-BR",{maximumFractionDigits:2}),$=a=>`${(a*100).toLocaleString("pt-BR",{maximumFractionDigits:1})}%`;function F(a){const e=f[a];return`
      <section class="bg-white rounded-2xl shadow-sm p-5" data-calc="${a}">
        ${Fin.icones.titulo("cifrao","amber",`Experimente: ${e.titulo}`,{cls:"mb-3"})}
        <div class="grid grid-cols-2 gap-3">${e.campos.map(([s,t,o])=>`
          <label class="field"><span>${t}</span><input class="input" type="number" inputmode="decimal" step="any" min="0" name="${s}" value="${o}"></label>`).join("")}
        </div>
        ${e.opcao?`<label class="flex items-center gap-2 text-sm mt-3"><input type="checkbox" name="${e.opcao[0]}" class="w-4 h-4"> ${e.opcao[1]}</label>`:""}
        <dl class="mt-3 rounded-xl bg-slate-50 divide-y divide-slate-100 text-sm" data-calc-res aria-live="polite"></dl>
        <p class="text-[11px] text-slate-500 mt-2">Simulação com números que você digita; não considera taxas.</p>
      </section>`}function v(a){const e=f[a.dataset.calc],s={};a.querySelectorAll("input").forEach(t=>{s[t.name]=t.type==="checkbox"?t.checked:Number(t.value)||0}),a.querySelector("[data-calc-res]").innerHTML=e.calc(s).map(([t,o])=>`<div class="flex justify-between gap-3 px-3 py-2"><dt class="text-slate-500">${t}</dt><dd class="font-semibold text-right tabular-nums">${o}</dd></div>`).join("")}const E=(a,e,s="bg-emerald-500")=>`<div class="h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-valuemin="0" aria-valuemax="${e}" aria-valuenow="${a}"><div class="h-full rounded-full ${s}" style="width:${e?a/e*100:0}%"></div></div>`,P=(a,e)=>`<img src="icons/mascotes/${a}.webp" alt="" class="${e} ${a.endsWith("val")?"object-right":"object-left"}" decoding="async">`;function M(a){const e=x(),s=a.aulas.length,t=a.aulas.filter(i=>e.has(i.id)).length,o=a.aulas.find(i=>!e.has(i.id));return`
      <div class="space-y-5 max-w-2xl mx-auto">
        <a href="#/educacao" class="inline-flex items-center gap-1 text-sm text-prim-700 font-medium hover:underline">‹ Aprender</a>
        <header class="bg-white rounded-2xl shadow-sm p-5">
          <div class="flex items-center gap-3">
            <div class="flex-1 min-w-0">
              <h1 class="text-xl sm:text-2xl font-semibold leading-tight">${d(a.titulo)}</h1>
              <p class="text-sm text-slate-500 mt-1">${d(a.resumo)}</p>
            </div>
            ${P("invest-val","w-20 h-20 object-cover shrink-0")}
          </div>
          <div class="mt-3">${E(t,s)}</div>
          <div class="flex items-center justify-between gap-3 mt-2">
            <span class="text-sm text-slate-600">${t===s?"Trilha concluída ✓":`${t} de ${s} aulas concluídas`}</span>
            ${o?`<a href="#/educacao?aula=${o.id}" class="btn btn-primary">${t?"Continuar":"Começar"}</a>`:""}
          </div>
        </header>
        ${a.niveis.map(i=>{const n=a.aulas.filter(c=>c.nivel===i.n),l=n.filter(c=>e.has(c.id)).length;return`
          <section aria-label="Nível ${i.nome}">
            <div class="flex items-center gap-2 mb-2 px-1">
              <h2 class="text-xs font-semibold uppercase tracking-wide text-slate-500 flex-1">Nível ${i.n} · ${i.nome} — ${l} de ${n.length}</h2>
              ${l===n.length?`<span class="pill bg-amber-50 text-amber-800">★ ${i.selo}</span>`:""}
            </div>
            <ol class="bg-white rounded-2xl shadow-sm divide-y divide-slate-100 overflow-hidden">${n.map(c=>`
              <li><a href="#/educacao?aula=${c.id}" class="flex items-center gap-3 px-4 py-3.5 hover:bg-slate-50">
                <span class="w-9 h-9 rounded-full grid place-items-center text-sm font-semibold shrink-0 ${e.has(c.id)?"bg-emerald-50 text-emerald-700":"bg-slate-100 text-slate-600"}" aria-label="${e.has(c.id)?"concluída":"aula"}">${e.has(c.id)?"✓":a.aulas.indexOf(c)+1}</span>
                <span class="flex-1 min-w-0"><span class="block text-[15px] font-medium leading-snug">${d(c.titulo)}</span>
                  <span class="block text-xs text-slate-500">${d(c.resumo)} · ${c.min} min</span></span>
                <span class="text-slate-300" aria-hidden="true">›</span>
              </a></li>`).join("")}
            </ol>
          </section>`}).join("")}
        <p class="text-xs text-slate-400 px-1">${y}</p>
      </div>`}function k(a,e){const s=a.aulas.indexOf(e),t=a.aulas[s-1],o=a.aulas[s+1],i=a.niveis.find(l=>l.n===e.nivel),n=x().has(e.id);return`
      <div class="leitura-barra" aria-hidden="true"><span data-leitura></span></div>
      <article class="space-y-4 max-w-2xl mx-auto">
        <a href="#/educacao?trilha=${a.id}" class="inline-flex items-center gap-1 text-sm text-prim-700 font-medium hover:underline">‹ Trilha de Ações</a>
        <header class="bg-white rounded-2xl shadow-sm overflow-hidden">
          ${a.CAPAS.has(e.id)?`<img src="icons/aprender/${e.id}.webp" alt="" class="w-full aspect-[16/9] object-cover" decoding="async">`:""}
          <div class="p-5 flex items-center gap-3">
            <div class="flex-1 min-w-0">
              <span class="pill ${A[e.nivel]}">Aula ${s+1} · ${i.nome} · ${e.min} min</span>
              <h1 class="text-xl sm:text-2xl font-semibold leading-tight mt-2">${d(e.titulo)}</h1>
              <p class="text-sm text-slate-500 mt-1">${d(e.resumo)}</p>
            </div>
            ${P(e.mascote,"w-20 h-20 sm:w-24 sm:h-24 object-cover shrink-0")}
          </div>
        </header>
        <div class="bg-white rounded-2xl shadow-sm p-5 space-y-5 leitura">
          ${R[e.desenho]?.()||""}
          ${e.secoes.map(l=>`
            <section>
              <h2 class="font-semibold text-base mb-1.5">${d(l.t)}</h2>
              ${(l.p||[]).map(c=>`<p class="text-[15px] leading-relaxed text-slate-700 mb-2">${d(c)}</p>`).join("")}
              ${l.lista?`<ul class="mt-1 space-y-1.5">${l.lista.map(c=>`<li class="flex gap-2 text-[15px] leading-relaxed text-slate-700"><span class="text-prim-600" aria-hidden="true">•</span><span>${d(c)}</span></li>`).join("")}</ul>`:""}
            </section>`).join("")}
        </div>
        ${e.calc?F(e.calc):""}
        <section class="bg-white rounded-2xl shadow-sm p-5" data-quiz>
          ${Fin.icones.titulo("alvo","emerald","Para fixar",{cls:"mb-2"})}
          <p class="text-[15px] font-medium mb-3">${d(e.quiz.q)}</p>
          <div class="space-y-2">${e.quiz.opcoes.map((l,c)=>`<button type="button" data-resp="${c}" class="quiz-op">${d(l)}</button>`).join("")}</div>
          <p class="text-sm mt-3" data-quiz-res role="status">${n?'<span class="text-emerald-700 font-medium">✓ Aula já concluída.</span>':""}</p>
        </section>
        ${e.noApp?`<a href="${e.noApp.rota}" class="btn btn-ghost bg-white shadow-sm w-full min-h-[48px]">${d(e.noApp.rotulo)} →</a>`:""}
        <nav class="flex gap-2" aria-label="Aulas">
          ${t?`<a href="#/educacao?aula=${t.id}" class="btn btn-ghost bg-white shadow-sm flex-1">‹ Anterior</a>`:""}
          <a href="#/educacao?${o?`aula=${o.id}`:`trilha=${a.id}`}" class="btn btn-primary flex-1">${o?"Próxima aula ›":"Ver a trilha"}</a>
        </nav>
        <p class="text-xs text-slate-400 px-1">${y}</p>
      </article>`}function z(a,e,s,t){a.querySelectorAll("[data-calc]").forEach(n=>{v(n),n.addEventListener("input",()=>v(n),{signal:t}),n.addEventListener("change",()=>v(n),{signal:t})}),a.addEventListener("click",n=>{const l=n.target.closest("[data-resp]");if(!l)return;const c=Number(l.dataset.resp)===s.quiz.certa;a.querySelectorAll("[data-resp]").forEach(b=>b.classList.remove("certa","errada")),l.classList.add(c?"certa":"errada");const O=a.querySelector("[data-quiz-res]");if(O.innerHTML=c?`<span class="text-emerald-700 font-medium">✓ Isso mesmo.</span> <span class="text-slate-600">${d(s.quiz.porque)}</span>`:'<span class="text-amber-800 font-medium">Ainda não.</span> <span class="text-slate-600">Releia o texto e tente de novo.</span>',c&&L(s.id)){const b=e.niveis.find(g=>g.n===s.nivel);e.aulas.filter(g=>g.nivel===s.nivel).every(g=>x().has(g.id))&&Fin.ui.toast(`★ Selo conquistado: ${b.selo}!`)}},{signal:t});const o=a.querySelector("[data-leitura]"),i=()=>{const n=document.documentElement.scrollHeight-window.innerHeight;o.style.width=`${n>0?Math.min(100,window.scrollY/n*100):100}%`};window.addEventListener("scroll",i,{signal:t,passive:!0}),i()}function I(a,{signal:e}={}){const s=location.hash.match(/[?&]aula=([\w-]+)/)?.[1],t=location.hash.match(/[?&]trilha=([\w-]+)/)?.[1],o=s?S(s):t?Fin.trilhas?.[t]:null;if(!o)return!1;const i=s?o.aulas.find(n=>n.id===s):null;return a.innerHTML=i?k(o,i):M(o),i&&z(a,o,i,e),window.scrollTo(0,0),!0}return{render:I,DESENHOS:R,CALCS:f}})();
