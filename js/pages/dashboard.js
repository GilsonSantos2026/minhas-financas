/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.dashboard=(()=>{const c=Fin.fmt,F=c.esc,m=Fin.finance,D=(a,s,e,i="")=>`<h2 class="font-semibold flex items-center gap-2 ${i}">${Fin.icones.badge(a,s,"w-7 h-7","w-4 h-4")}${e}</h2>`,A=(a,s="")=>`<section class="bg-white rounded-2xl shadow-sm p-4 sm:p-5 min-w-0 ${s}">${a}</section>`;function R(){const a=Fin.educacao;let s="";if(a){const i=new Set(Fin.storage.prefs().guiasLidos||[]),o=a.ARTIGOS.find(l=>!i.has(l.id)),d=a.ARTIGOS.filter(l=>i.has(l.id)).length;s=`
        <a href="#/educacao${o?`?artigo=${o.id}`:""}" data-aprender class="flex flex-col gap-1.5 bg-white rounded-2xl shadow-sm p-3 hover:ring-2 hover:ring-emerald-200 min-w-0">
          ${Fin.icones.badge("livro","emerald","w-9 h-9","w-5 h-5")}
          <span class="block text-[14px] font-semibold">Aprender <span class="text-[12px] font-normal text-slate-500">· ${d}/${a.ARTIGOS.length}</span></span>
          <span class="block text-[12.5px] leading-snug text-slate-500">${o?`${F(o.titulo)} · ${o.min} min`:"Todos os guias lidos ✓"}</span>
        </a>`}const e=Fin.ia?`
      <button type="button" data-act="perguntar-ia" class="flex flex-col gap-1.5 bg-white rounded-2xl shadow-sm p-3 hover:ring-2 hover:ring-violet-200 text-left min-w-0">
        ${Fin.icones.badge("mensagem","violet","w-9 h-9","w-5 h-5")}
        <span class="block text-[14px] font-semibold">Perguntar à IA</span>
        <span class="block text-[12.5px] leading-snug text-slate-500">Análise do mês no ChatGPT ou Gemini, sem custo</span>
      </button>`:"";return s||e?`<div class="grid grid-cols-2 gap-3">${s}${e}</div>`:""}function O(a){const s=Fin.state.detalharFaturas?m.porCategoriaDetalhada(a):m.porCategoria(a,"despesa");if(!s.length)return'<p class="text-sm text-slate-500 py-3">Sem despesas neste mês.</p>';const e=s.reduce((o,d)=>o+d.total,0);let i=s.map(o=>({label:o.categoria,icone:o.icone,total:o.total}));if(i.length>7){const o=i.slice(6).reduce((d,l)=>d+l.total,0);i=[...i.slice(0,6),{label:`Outras (${s.length-6})`,icone:"",total:o}]}return Fin.charts.hbars(i,{total:e})}function K(a){const s=m.orcamento(a);if(!s.itens.length)return A(`
        <div class="flex flex-wrap items-center gap-3">
          ${Fin.icones.badge("alvo","orange","w-10 h-10")}
          <div class="flex-1 min-w-[12rem]">
            <h2 class="font-semibold">Orçamento</h2>
            <p class="text-sm text-slate-500">Defina limites mensais por categoria e acompanhe aqui.</p>
          </div>
          <a href="#/orcamento" class="btn btn-ghost">Definir orçamentos</a>
        </div>`);const e=s.itens.slice(0,4);return A(`
      <div class="flex items-center justify-between gap-3 mb-1">
        ${D("alvo","orange","Orçamento do mês")}
        <a href="#/orcamento" class="text-sm text-prim-700 font-medium hover:underline">Ver tudo (${s.itens.length})</a>
      </div>
      <ul class="grid md:grid-cols-2 md:gap-x-8 divide-y md:divide-y-0 divide-slate-100">${e.map(Fin.pages.orcamento.linhaHTML).join("")}</ul>`)}const I=[{key:"parcCartao",label:"Parcelas no cartão",color:"#eb6834"},{key:"parcOutras",label:"Outras parcelas",color:"#f2a65a"},{key:"rotativo",label:"Rotativo do cartão",color:"#d03b3b"}];function T(a,s=!1){if(!a.length)return"";const e=a[a.length-1],i=a[Math.max(0,a.length-4)],o=e.score-i.score,d=a.length-1-Math.max(0,a.length-4),l=d>0&&o!==0?`<span class="${o>0?"text-emerald-800":"text-rose-700"} font-medium">${o>0?"▲":"▼"} ${Math.abs(o)} ponto${Math.abs(o)>1?"s":""}</span> em ${d} ${d>1?"meses":"mês"}`:d>0?"estável nos últimos meses":"",p=e.faixa,g=Fin.state.saudeVista||"indice",y=e.dividas,b=e.pilares.map(n=>`
      <li class="py-2">
        <div class="flex items-center gap-2 text-sm">
          <span aria-hidden="true">${n.icone}</span>
          <span class="flex-1 min-w-0 font-medium truncate">${F(n.nome)}</span>
          <span class="pill ${n.faixa.classe}"><span aria-hidden="true">${n.faixa.icone}</span>${Math.round(n.pts)}/${Fin.saude.MAX}</span>
        </div>
        <div class="h-1.5 rounded-full bg-slate-100 mt-1.5 overflow-hidden" aria-hidden="true">
          <div class="h-full rounded-full" style="width:${n.pts/Fin.saude.MAX*100}%;background:${n.faixa.cor}"></div>
        </div>
        <div class="text-xs text-slate-500 mt-1">${n.texto}</div>
      </li>`).join(""),u=["gasto","contas","dividas","reserva"].filter(n=>!e.pilares.some(v=>v.id===n)),$={gasto:"gasto × renda (sem receitas no mês)",contas:"contas em dia (nenhuma venceu ainda)",dividas:"dívidas (sem receitas no mês)",reserva:"reserva de emergência"},x=`
      <div class="flex items-start justify-between gap-3 flex-wrap">
        <div>
          ${s?"":D("pulso","emerald","Saúde financeira")}
          <p class="text-xs text-slate-500">Índice de 0 a 100 · ${c.monthLong(e.ym)}</p>
        </div>
        <div class="seg seg-neutro w-full sm:w-64" role="radiogroup" aria-label="Visão">
          <label><input type="radio" name="saude-vista" value="indice" ${g==="indice"?"checked":""}><span>Índice</span></label>
          <label><input type="radio" name="saude-vista" value="divida" ${g==="divida"?"checked":""}><span>Endividamento</span></label>
        </div>
      </div>

      ${g==="indice"?`
      <div class="grid grid-cols-1 md:grid-cols-[11rem_1fr] gap-4 mt-3 items-start">
        <div class="flex md:flex-col items-center md:items-start gap-3 md:gap-1">
          <div class="text-5xl font-semibold tracking-tight tabular-nums">${e.score}<span class="text-lg text-slate-400 font-normal">/100</span></div>
          <div class="space-y-1">
            <span class="pill ${p.classe} !text-xs"><span aria-hidden="true">${p.icone}</span>${p.nome}</span>
            ${l?`<div class="text-xs text-slate-500">${l}</div>`:""}
          </div>
        </div>
        <ul class="divide-y divide-slate-100 min-w-0">${b}</ul>
      </div>
      ${u.length?`<p class="text-xs text-slate-400 mt-1">Fora do cálculo neste mês: ${u.map(n=>$[n]).join(", ")}.${u.includes("reserva")?' <a href="#/investimentos?aba=reserva" class="text-prim-700 font-medium hover:underline">Criar reserva</a>':""}</p>`:""}
      <div id="chart-saude" class="w-full min-w-0 overflow-hidden mt-3"></div>
      <div class="flex flex-wrap gap-4 text-xs text-slate-600 mt-1">${Fin.saude.FAIXAS.map(n=>`
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm" style="background:${n.cor};opacity:.6"></span><span aria-hidden="true">${n.icone}</span>${n.nome} ${n.id==="bom"?"(80+)":n.id==="atencao"?"(40–79)":"(até 39)"}</span>`).join("")}
      </div>`:`
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3 text-sm">
        <div><div class="text-xs text-slate-500">Dívida a vencer</div><div class="text-lg font-semibold tabular-nums">${c.brl(y.estoque)}</div></div>
        <div><div class="text-xs text-slate-500">Parcelas + juros no mês</div><div class="text-lg font-semibold tabular-nums">${c.brl(y.servico)}</div></div>
        <div class="col-span-2 sm:col-span-1"><div class="text-xs text-slate-500">Comprometimento da renda</div>
          <div class="text-lg font-semibold tabular-nums ${e.comprometimento>.3?"text-rose-700":""}">${e.comprometimento==null?"—":`${Math.round(e.comprometimento*100)}%`}
          <span class="text-xs font-normal text-slate-500">${e.comprometimento==null?"":e.comprometimento>.3?"! acima de 30%":"✓ até 30%"}</span></div></div>
      </div>
      <div class="flex items-start justify-between gap-3 flex-wrap mt-3">${Fin.charts.legend(I)}</div>
      <div id="chart-saude" class="w-full min-w-0 overflow-hidden mt-2"></div>
      <p class="text-xs text-slate-400 mt-1">Barras: quanto ainda se devia no fim de cada mês — parcelas já assumidas (cartão e lançamentos parcelados) + saldo que ficou no rotativo.</p>`}

      <details class="mt-3">
        <summary class="text-xs text-slate-500 flex items-center gap-1"><span class="chev">▸</span> Como o índice é calculado</summary>
        <div class="text-xs text-slate-600 mt-2 space-y-1.5">
          <p>Inspirado no <b>FinHealth Score</b> (Financial Health Network), que mede a saúde financeira por comportamentos — gastar, poupar e pedir emprestado — e não pelo tamanho da renda. Cada pilar vale até 25 pontos:</p>
          <ul class="list-disc pl-5 space-y-1">
            <li><b>Gasta menos do que ganha:</b> nota máxima guardando 20% da renda ou mais (regra 50/30/20); zero com gasto 10% acima da renda. Aportes em investimento contam como dinheiro guardado.</li>
            <li><b>Contas em dia:</b> parte das despesas vencidas no mês pagas até o vencimento. Fatura paga a menos não conta como em dia.</li>
            <li><b>Dívidas sob controle:</b> parcelas (cartão e parcelados), rotativo e juros do mês ÷ renda. Nota máxima até 10%; zero a partir de 40%. Bancos e o Banco Central costumam usar 30% como teto prudente. Mês com rotativo vale no máximo 12 pontos.</li>
            <li><b>Reserva de emergência:</b> meses de custo essencial cobertos pela reserva (Investimentos → Reserva). Nota máxima ao atingir a meta de meses escolhida lá (padrão 6).</li>
          </ul>
          <p>Pilar sem dados no mês fica de fora e o índice é proporcional aos demais. Faixas: <b>Saudável</b> 80+, <b>Atenção</b> 40–79, <b>Vulnerável</b> até 39. O mês atual é parcial: usa o previsto até o fim do mês.</p>
        </div>
      </details>`;return s?x:A(x)}function H(a,s){!a||!s.length||((Fin.state.saudeVista||"indice")==="indice"?Fin.charts.line(a,s.map(e=>({ym:e.ym,valor:e.score,cor:e.faixa.cor,extra:`${e.faixa.icone} ${e.faixa.nome}<br>${e.pilares.map(i=>`${i.icone} ${Math.round(i.pts)}/25`).join(" · ")}`})),{color:"#2a78d6",nome:"Índice",label:"Índice de saúde financeira nos últimos meses",pontos:!0,escala:{min:0,max:100,passo:25},formato:e=>String(Math.round(e)),faixas:[{de:80,ate:100,cor:"#0ca30c"},{de:40,ate:80,cor:"#fab219"},{de:0,ate:40,cor:"#d03b3b"}]}):Fin.charts.columns(a,s.map(e=>({ym:e.ym,parcCartao:e.dividas.futCartao,parcOutras:e.dividas.futOutras,rotativo:e.dividas.rotativo,saldo:e.dividas.estoque,extra:e.comprometimento==null?"":`Parcelas + juros no mês: ${Math.round(e.comprometimento*100)}% da renda`})),{series:I,stacked:!0,totalLabel:"Dívida a vencer",selected:s[s.length-1].ym,label:"Dívida a vencer no fim de cada mês",onSelect:e=>{Fin.state.mes=e,Fin.router.render()}}))}function V(a){return`
      <details class="mt-3">
        <summary class="text-xs text-slate-500 flex items-center gap-1"><span class="chev">▸</span> Ver tabela</summary>
        <div class="table-wrap mt-2 border border-slate-200 rounded-xl">
          <table>
            <thead><tr><th>Mês</th><th class="num">Receitas</th><th class="num">Despesas</th><th class="num">Saldo</th></tr></thead>
            <tbody>${a.map(s=>`<tr><td>${c.monthShort(s.ym)}</td><td class="num">${c.brl(s.receitas)}</td><td class="num">${c.brl(s.despesas)}</td><td class="num">${c.brl(s.saldo)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </details>`}function z(a,{signal:s}){if(!Fin.storage.hasData()){a.innerHTML=Fin.ui.emptyState("📂","Nenhum dado ainda","Importe sua planilha antiga ou crie seu primeiro lançamento.",'<a href="#/dados" class="btn btn-primary">Importar planilha</a>');return}const e=Fin.state.mes,i=m.resumo(e),o=m.historico(e,6),d=[{key:"receitas",label:"Receitas",color:Fin.charts.SERIES.receitas},{key:"despesas",label:"Despesas",color:Fin.charts.SERIES.despesas}];let l=[];try{l=Fin.saude.serie(e,12)}catch(t){console.warn("[saude]",t)}const p=Fin.storage.situacaoBackup(),g=p.lembrar&&!Fin.state.backupAdiado?`
      <div class="flex items-center gap-2 text-xs text-amber-900 bg-amber-50/70 border border-amber-100 rounded-xl px-3 py-1.5" role="status">
        ${Fin.icone("cofreDados","w-4 h-4 shrink-0 text-amber-700")}
        <span class="flex-1 min-w-0 truncate">${p.ultimo?`Último backup há <b>${p.dias} dias</b>`:"<b>Sem backup</b> ainda: os dados estão só neste aparelho"}</span>
        <a href="#/dados" class="font-semibold underline shrink-0">Fazer backup</a>
        <button data-act="adiar-backup" class="text-amber-900/60 hover:text-amber-900 shrink-0" aria-label="Esconder até reabrir o app" title="Esconder até reabrir o app">✕</button>
      </div>`:"",y=!!Fin.modo?.completo?.();Fin.state.dobrasInicio=Fin.state.dobrasInicio||{};const b=t=>Fin.state.dobrasInicio[t]??y,u=o.slice(0,-1).filter(t=>t.despesas>0),$=u.length?u.reduce((t,r)=>t+r.despesas,0)/u.length:0,x=$?(i.despesas-$)/$:null,n=x==null?"Últimos 6 meses":`Saídas ${Math.round(Math.abs(x)*100)}% ${x>=0?"acima":"abaixo"} da média dos meses anteriores`,v=Fin.state.detalharFaturas?m.porCategoriaDetalhada(e):m.porCategoria(e,"despesa"),G=v.reduce((t,r)=>t+r.total,0),P=v.length?`Maior gasto: ${F(v[0].categoria)} (${Math.round(v[0].total/G*100)}%)`:"Sem despesas neste mês",h=l[l.length-1],L=h?[...h.pilares].sort((t,r)=>t.pts-r.pts)[0]:null,B=h?`${h.faixa.nome}${L?` · ponto fraco: ${F(L.nome.toLowerCase())}`:""}`:"",f=m.orcamento(e),M=f.itens.filter(t=>t.pct>1).length,C=f.itens.filter(t=>t.pct>=.8&&t.pct<=1).length,N=f.itens.length?M?`${M} categoria${M>1?"s":""} acima do limite`:C?`${C} perto do limite`:"Tudo dentro do limite ✓":"Defina limites por categoria",w=(t,r,S,W,_,J)=>`
      <section class="bg-white rounded-2xl shadow-sm min-w-0 overflow-hidden" data-dobra-sec="${t}">
        <button type="button" data-dobra="${t}" aria-expanded="${b(t)}" class="w-full flex items-center gap-3 px-4 py-3.5 text-left min-h-[64px]">
          ${Fin.icones.badge(r,S,"w-9 h-9","w-[18px] h-[18px]")}
          <span class="flex-1 min-w-0"><span class="block text-[15px] font-semibold">${W}</span><span class="block text-[13px] text-slate-500 truncate">${_}</span></span>
          <span class="text-slate-400 transition-transform ${b(t)?"rotate-180":""}" aria-hidden="true">${Fin.icone("seta","w-5 h-5")}</span>
        </button>
        ${b(t)?`<div class="px-4 pb-4 min-w-0">${J()}</div>`:""}
      </section>`,X=f.itens.slice(0,4);a.innerHTML=`
      <div class="space-y-4">
        ${Fin.painel.html(e,i,h)}

        <div class="pt-1">
          <div class="flex items-center justify-between gap-2 mb-2 px-1">
            <h2 class="text-[15px] font-semibold text-slate-800">Análises do mês</h2>
            <a href="#/raiox" class="text-sm text-prim-700 font-medium hover:underline">Abrir Raio-X</a>
          </div>
          <div class="space-y-2.5">
            ${w("hist","barras","blue","Receitas × despesas",n,()=>`
              <div class="flex justify-end mb-2">${Fin.charts.legend(d)}</div>
              <div id="chart-hist" class="w-full min-w-0 overflow-hidden"></div>
              <p class="text-xs text-slate-500 mt-1">Últimos 6 meses · toque em um mês para abri-lo</p>
              ${V(o)}`)}
            ${w("cats","pizza","orange","Despesas por categoria",P,()=>`
              <label class="inline-flex items-center gap-2 text-[13px] text-slate-600 cursor-pointer mb-2">
                <input type="checkbox" id="detalhar-faturas" class="accent-prim-600 w-4 h-4" ${Fin.state.detalharFaturas?"checked":""} />
                Detalhar faturas do cartão
              </label>
              ${O(e)}`)}
            ${h?w("saude","pulso","emerald",`Saúde financeira: ${h.score}/100`,B,()=>T(l,!0)):""}
            ${w("orc","alvo","orange","Orçamento do mês",N,()=>f.itens.length?`<ul class="grid md:grid-cols-2 md:gap-x-8 divide-y md:divide-y-0 divide-slate-100">${X.map(Fin.pages.orcamento.linhaHTML).join("")}</ul>
                 <a href="#/orcamento" class="block text-sm text-prim-700 font-medium pt-2 hover:underline">Ver todo o orçamento (${f.itens.length})</a>`:'<p class="text-sm text-slate-500">Defina limites mensais por categoria e acompanhe aqui.</p><a href="#/orcamento" class="btn btn-ghost mt-2">Definir orçamentos</a>')}
          </div>
        </div>

        ${R()}
        ${g}
      </div>`,Fin.mascote?.montar(a),Fin.painel.ligar(a,{signal:s}),a.querySelectorAll("[data-abrir-cats]").forEach(t=>t.addEventListener("click",()=>{Fin.state.dobrasInicio.cats=!0,Fin.router.refresh(),requestAnimationFrame(()=>document.querySelector('[data-dobra-sec="cats"]')?.scrollIntoView({behavior:"smooth",block:"start"}))})),a.querySelector('[data-act="perguntar-ia"]')?.addEventListener("click",()=>Fin.ia.abrirAnalise()),a.querySelector('[data-act="adiar-backup"]')?.addEventListener("click",()=>{Fin.state.backupAdiado=!0,Fin.router.refresh()}),a.querySelector('[data-act="hero"]')?.addEventListener("click",()=>{Fin.state.heroAberto=!Fin.state.heroAberto,Fin.router.refresh()}),a.querySelectorAll("[data-dobra]").forEach(t=>t.addEventListener("click",()=>{const r=t.dataset.dobra;Fin.state.dobrasInicio[r]=!b(r),Fin.router.refresh()})),a.querySelector("#detalhar-faturas")?.addEventListener("change",t=>{Fin.state.detalharFaturas=t.target.checked,Fin.router.refresh()}),a.querySelectorAll('input[name="saude-vista"]').forEach(t=>t.addEventListener("change",r=>{Fin.state.saudeVista=r.target.value,Fin.router.refresh()}));const E=a.querySelector("#chart-hist"),q=a.querySelector("#chart-saude"),j=()=>{E&&Fin.charts.columns(E,o,{series:d,selected:e,label:"Receitas e despesas dos últimos 6 meses",onSelect:t=>{Fin.state.mes=t,Fin.router.render()}}),q&&H(q,l)},k=E||q;if(j(),k){let t=k.clientWidth;const r=new ResizeObserver(()=>requestAnimationFrame(()=>{const S=k.clientWidth;Math.abs(S-t)>1&&(t=S,j())}));r.observe(k),s.addEventListener("abort",()=>r.disconnect())}}return{title:"Início",render:z}})();
