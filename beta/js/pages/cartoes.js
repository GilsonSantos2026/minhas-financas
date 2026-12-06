/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.cartoes=(()=>{const e=Fin.fmt,m=e.esc,o=Fin.finance;function j(d,i){return`
      <div class="chips flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0" role="tablist" aria-label="Cartões">
        ${d.map(r=>`
          <button role="tab" aria-selected="${r.nome===i}" data-cartao="${m(r.nome)}"
            class="chip ${r.nome===i?"is-active":""}"><span aria-hidden="true">💳</span>${m(r.nome)}</button>`).join("")}
        <button data-act="novo-cartao" class="chip" aria-label="Adicionar cartão">＋ Cartão</button>
      </div>`}function y(d,i,r){const a=o.pagamentoDaFatura(d,i);if(!a)return r?`
        <div class="flex flex-wrap items-center gap-3 bg-amber-50 rounded-xl px-3 py-2.5 text-sm">
          <span class="flex-1 min-w-[12rem]"><span aria-hidden="true">!</span> Nenhum lançamento de pagamento desta fatura.</span>
          <button data-act="sync" class="btn btn-ghost !py-1.5 !bg-white">Lançar pagamento</button>
        </div>`:"";const s=o.valor(a),t=Math.round((r-(a.valorPrevisto??s))*100)/100,n=o.statusEfetivo(a),l=["aberto","atrasado"].includes(n)&&!a.pagamentos?.length,p=a.pagamentos?.length||0,h=a.vencimento?e.date(a.vencimento):"";return`
      <div class="bg-slate-50 rounded-xl px-3 py-2.5 text-sm space-y-2">
        <div class="flex items-center gap-3" data-edit="${a.id}" role="button" tabindex="0" aria-label="Abrir lançamento de pagamento">
          <span class="flex-1 min-w-0">${n==="pago"||n==="parcial"?"Pagamento":"A pagar"}: ${o.faturaParcial(a)?`pagou <b class="tabular-nums text-rose-700">${e.brl(a.valorPago)}</b> de <b class="tabular-nums">${e.brl(a.valorPrevisto)}</b>`:`<b class="tabular-nums">${e.brl(s)}</b>`}
            <span class="text-slate-500 truncate">· ${p>1?`em ${p} pagamentos`:n==="pago"||n==="parcial"?m(a.descricao):`vence ${h}, em Lançamentos`}</span></span>
          ${Fin.ui.statusPill(a)}
        </div>
        ${["aberto","atrasado","parcial"].includes(n)?`
          <button type="button" data-edit="${a.id}" class="btn btn-ghost !py-1.5 !bg-white w-full">${n==="parcial"?"Registrar outro pagamento":"Registrar pagamento"}</button>`:""}
        ${Math.abs(t)>=.01?`
          <div class="flex flex-wrap items-center gap-2 text-xs text-slate-600 border-t border-slate-200 pt-2">
            <span class="flex-1 min-w-[12rem]">Compras somam ${e.brl(r)} (${t>0?"+":"−"}${e.brl(Math.abs(t))} em relação ao lançamento).</span>
            ${l?`<button data-act="sync" class="text-prim-700 font-semibold hover:underline">Atualizar para ${e.brl(r)}</button>`:""}
          </div>`:""}
      </div>
      ${o.faturaParcial(a)?Fin.ui.alertaRotativo(o.faturaParcial(a)):""}`}function L(d){const i=o.rotativo(d.nome,e.currentYM()),r=Math.round((i.encargos+i.pagoAMais)*100)/100,a=i.parciais.length;if(!a&&!r)return o.todos().filter(p=>o.isPagamentoFatura(p)&&o.statusEfetivo(p)==="pago"&&o.pagamentoDaFatura(d,o.competencia(p))?.id===p.id).length>=3?'<p class="text-xs text-emerald-800 bg-emerald-50 rounded-xl px-3 py-2"><span aria-hidden="true">✓</span> Fatura paga inteira nos últimos 12 meses — sem juros de rotativo.</p>':"";const s=a>=3,t=i.parciais.map(l=>`
      <li class="flex items-center gap-2 py-1.5" data-edit="${l.l.id}" role="button" tabindex="0">
        <span class="w-16 shrink-0 text-slate-500">${e.monthShort(l.competencia)}</span>
        <span class="flex-1 min-w-0 truncate">pagou ${e.brl(l.pago)} de ${e.brl(l.devido)}</span>
        <span class="shrink-0 font-medium text-rose-700 tabular-nums">−${e.brl(l.falta)}</span>
      </li>`).join(""),n=i.itensEncargo.slice().sort((l,p)=>p.fatura.localeCompare(l.fatura)).map(l=>`
      <li class="flex items-center gap-2 py-1.5">
        <span class="w-16 shrink-0 text-slate-500">${e.monthShort(l.fatura)}</span>
        <span class="flex-1 min-w-0 truncate">${m(l.descricao)}</span>
        <span class="shrink-0 font-medium tabular-nums">${e.brl(l.valor)}</span>
      </li>`).join("");return`
      <details class="rounded-xl ${s?"bg-rose-50 text-rose-900":"bg-amber-50 text-amber-900"} px-3 py-2.5 text-sm">
        <summary class="flex items-start gap-2">
          <span aria-hidden="true">${s?"!":"◐"}</span>
          <span class="flex-1">
            <b>Rotativo nos últimos 12 meses:</b> ${a} fatura${a===1?"":"s"} paga${a===1?"":"s"} a menos${a?` (${e.brl(i.totalFalta)} ficaram para trás)`:""}${r?` · <b>${e.brl(r)}</b> em juros, IOF e multa`:""}.
            ${s?'<span class="block text-xs mt-0.5">Está virando hábito: esses juros são o gasto mais caro do orçamento.</span>':""}
          </span>
          <span class="chev text-xs mt-0.5" aria-hidden="true">▸</span>
        </summary>
        <div class="mt-2 space-y-2 text-xs">
          ${t?`<div><div class="font-semibold mb-0.5">Faturas pagas a menos</div><ul class="divide-y divide-black/5">${t}</ul></div>`:""}
          ${n?`<div><div class="font-semibold mb-0.5">Juros, IOF e multa cobrados nas faturas</div><ul class="divide-y divide-black/5">${n}</ul></div>`:""}
          ${i.pagoAMais?`<p>Pago acima do lançado (juros/multa por atraso): <b>${e.brl(i.pagoAMais)}</b>.</p>`:""}
          <p class="opacity-80">Juros e encargos são lidos das compras da fatura com “juros”, “encargos”, “IOF”, “multa”, “mora” ou “rotativo” na descrição.</p>
        </div>
      </details>`}function k(d){if(!d.length)return Fin.ui.emptyState("🧾","Nenhuma compra nesta fatura","Use “Nova compra” para lançar.");const i=new Map,r=a=>{let s=String(a.observacao||"").replace(/(^|\s*·\s*)Importado de .+$/,"");return a.portador&&(s=s.split(" · ").filter(t=>t.trim()!==a.portador).join(" · ")),s.trim()};return[...d].sort((a,s)=>(a.data||"").localeCompare(s.data||"")).forEach(a=>{i.has(a.data)||i.set(a.data,[]),i.get(a.data).push(a)}),[...i.entries()].map(([a,s])=>`
      <section>
        <h3 class="text-xs font-medium text-slate-500 uppercase tracking-wide px-1 mb-1.5">${e.dayLabel(a)}</h3>
        <ul class="bg-white rounded-2xl shadow-sm divide-y divide-slate-100 overflow-hidden">${s.map(t=>`
          <li class="lanc-item flex items-center gap-3 px-3 sm:px-4 py-3" data-edit-compra="${t.id}" role="button" tabindex="0" aria-label="Editar ${m(t.descricao)}">
            ${Fin.ui.catIcon(t.categoriaIcone,t.categoria,"despesa")}
            <div class="flex-1 min-w-0">
              <div class="text-sm font-medium truncate">${m(t.descricao||t.categoria)}</div>
              <div class="text-xs text-slate-500 truncate">${m(t.categoria)}${r(t)?` · <span class="text-slate-600">${m(r(t))}</span>`:""}${t.via?` · <span class="font-semibold ${t.via==="virtual"?"text-sky-700":"text-amber-700"}" title="${m(t.portador||"")}">${t.via==="virtual"?"cartão virtual":"cartão adicional"}</span>`:""}</div>
            </div>
            <div class="text-right shrink-0">
              <div class="text-sm font-semibold tabular-nums ${t.valor<0?"text-emerald-700":""}">${e.brl(t.valor)}</div>
              ${t.parcela?`<div class="text-[11px] text-slate-500">parcela ${t.parcela.atual}/${t.parcela.total}</div>`:""}
            </div>
          </li>`).join("")}
        </ul>
      </section>`).join("")}function A(d,{signal:i}){const r=o.cartoes();if(!r.length)d.innerHTML=Fin.ui.emptyState("💳","Nenhum cartão cadastrado","Cadastre seus cartões para acompanhar faturas, parcelas e limite.",'<button data-act="novo-cartao" class="btn btn-primary">＋ Cadastrar cartão</button>');else{if(!r.some(c=>c.nome===Fin.state.cartao)){const c=r.map(v=>[v.nome,o.soma(o.comprasDaFatura(v.nome,Fin.state.mes))]);Fin.state.cartao=c.sort((v,I)=>I[1]-v[1])[0][0]}const a=r.find(c=>c.nome===Fin.state.cartao),s=Fin.state.mes,t=o.comprasDaFatura(a.nome,s),n=o.soma(t),l=o.vencimentoFatura(a,s),{diaFechamento:p}=o.diasDaFatura(a,s),h=s>=e.currentYM(),b=o.faturaPorCategoria(a.nome,s),$=t.filter(c=>c.parcela&&c.parcela.total>1).length,M=Fin.storage.list("cartaoCompras").filter(c=>c.cartao===a.nome).length,C=o.pagamentoDaFatura(a,s),F=C?o.statusEfetivo(C):null,E=n?F==="pago"?'<span class="rounded-full bg-emerald-400/20 text-emerald-100 px-2.5 py-0.5 text-xs font-semibold">✓ Paga</span>':F==="parcial"?'<span class="rounded-full bg-amber-400/25 text-amber-100 px-2.5 py-0.5 text-xs font-semibold">Paga em parte</span>':F==="atrasado"?'<span class="rounded-full bg-rose-400/25 text-rose-100 px-2.5 py-0.5 text-xs font-semibold">! Atrasada</span>':'<span class="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold">Em aberto</span>':"",g=o.soma(o.comprasDaFatura(a.nome,e.addMonths(s,-1))),x=g>0?(n-g)/g:null,P=x==null||Math.abs(x)<.05?g>0?`Parecida com a fatura de ${e.monthShort(e.addMonths(s,-1))}`:"":`${Math.round(Math.abs(x)*100)}% ${x>0?"maior":"menor"} que a fatura de ${e.monthShort(e.addMonths(s,-1))}`,f=a.limite?o.limiteUsado(a.nome):0,u=a.limite?Math.min(100,f/a.limite*100):0,D=u>=90?"#fb7185":u>=70?"#fbbf24":"#c6a45c",w=b.length?b[0]:null,S=w&&n>0?`Maior gasto: ${m(w.categoria)} (${Math.round(w.total/n*100)}%)`:"";d.innerHTML=`
        <div class="space-y-4">
          ${j(r,a.nome)}
          ${Fin.ui.monthNav(s)}

          <section class="hero-topo text-white rounded-3xl shadow-sm p-4 sm:p-5 space-y-3 min-w-0">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="hero-rotulo text-[12px] font-semibold uppercase tracking-wider text-white/75 truncate">Fatura de ${e.monthShort(s)} · ${m(a.nome)}</div>
                <div class="text-[2.4rem] leading-tight font-semibold tracking-tight tabular-nums mt-0.5">${e.brl(n)}</div>
              </div>
              <button data-act="config" class="icon-btn shrink-0 !text-white hover:!bg-white/10" aria-label="Configurar cartão" title="Configurar cartão">${Fin.icone("engrenagem","w-5 h-5")}</button>
            </div>
            <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-white/85">
              ${E}
              <span>${l?`Vence ${e.date(l)}`:"Vencimento não configurado"}${p?` · fecha dia ${p}`:""}</span>
            </div>
            <p class="text-[13px] text-white/75">${t.length} ${t.length===1?"compra":"compras"}${$?` (${$} parcelada${$>1?"s":""})`:""}${P?` · ${P}`:""}${h?"":" · fatura passada"}</p>
            ${a.limite?`
              <div class="pt-1">
                <div class="flex justify-between text-[12px] text-white/75 mb-1"><span>Limite usado${u>=90?' · <b class="text-rose-200">quase esgotado</b>':u>=70?' · <b class="text-amber-200">atenção</b>':""}</span><span class="tabular-nums">${e.brl(f)} de ${e.brl(a.limite)}</span></div>
                <div class="h-2 rounded-full bg-white/15 overflow-hidden" role="meter" aria-valuemin="0" aria-valuemax="${a.limite}" aria-valuenow="${f}" aria-label="Limite usado"><div class="h-full rounded-full" style="width:${u}%;background:${D}"></div></div>
                <div class="text-[12px] text-white/70 mt-1">Disponível <b class="text-white tabular-nums">${e.brl(Math.max(0,a.limite-f))}</b> · inclui parcelas futuras</div>
              </div>`:""}
          </section>

          ${!a.diaFechamento||!a.diaVencimento?'<p class="text-sm bg-amber-50 rounded-2xl px-4 py-3"><span aria-hidden="true">!</span> Configure os dias de fechamento e vencimento para o app calcular as faturas. <button data-act="config" class="text-prim-700 font-semibold hover:underline">Configurar</button></p>':""}
          ${y(a,s,n)?`<div class="bg-white rounded-2xl shadow-sm p-3 space-y-2">${y(a,s,n)}</div>`:""}
          ${L(a)}

          <div class="grid grid-cols-2 gap-2">
            <button data-act="nova-compra" class="btn btn-primary min-h-[48px]">${Fin.icone("mais","w-5 h-5")} Nova compra</button>
            <a href="#/importar-fatura" class="btn btn-ghost min-h-[48px] bg-white shadow-sm">${Fin.icone("upload","w-5 h-5")} Importar fatura</a>
          </div>

          ${b.length?Fin.ui.dobra({grupo:"cartoes",id:"cats",icone:"pizza",cor:"orange",titulo:"Gastos por categoria",resumo:S,corpo:()=>Fin.charts.hbars(b.map(c=>({label:c.categoria,icone:c.icone,total:c.total})),{total:Math.max(n,.01)})}):""}

          ${t.length||M?`
            <div class="flex items-center justify-between gap-3 px-1 pt-1">
              <h2 class="text-[15px] font-semibold text-slate-800">${t.length?`Compras da fatura <span class="font-normal text-slate-500">(${t.length})</span>`:"Compras do cartão"}</h2>
              ${M?'<button data-act="apagar-compras" class="text-xs font-semibold text-rose-700 hover:underline">Apagar compras…</button>':""}
            </div>`:""}
          <div class="space-y-4">${k(t)}</div>
        </div>`}d.addEventListener("click",a=>{const s=a.target.closest("[data-cartao]");if(s){Fin.state.cartao=s.dataset.cartao,Fin.router.render();return}const t=a.target.closest("[data-act]")?.dataset.act;if(!t)return;const n=o.cartao(Fin.state.cartao);if(t==="novo-cartao"&&Fin.forms.cartao.open(),t==="config"&&n&&Fin.forms.cartao.open(n.id),t==="nova-compra"&&Fin.forms.compra.open({cartao:Fin.state.cartao}),t==="apagar-compras"&&n&&Fin.forms.cartao.apagarCompras({cartao:n.nome,ym:Fin.state.mes}),t==="sync"&&n){const l=o.sincronizarPagamento(n,Fin.state.mes);Fin.ui.toast(`Pagamento da fatura: ${e.brl(l.valorPrevisto)}.`),Fin.router.refresh()}},{signal:i})}return{title:"Cartões",render:A}})();
