/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.investimentos=(()=>{const t=Fin.fmt,f=t.esc,x=()=>Fin.inv,j=()=>Fin.forms.inv,J=[["resumo","Visão geral","casa"],["ativos","Ativos","maleta"],["proventos","Proventos","moedas"],["patrimonio","Patrimônio","pizza"],["rent","Rentabilidade","linha"],["checkup","Check-up","bussola"],["movs","Histórico","lista"],["objetivos","Objetivos","alvo"]],Da=[["metas","Metas"],["reserva","Reserva"],["caixinhas","Caixinhas"]],g={aplicado:"#2a78d6",ganho:"#0ca30c",proventos:"#0ca30c",cdi:"#f59e0b",ipca:"#94a3b8",vendas:"#eb6834"},z={acao:"#2a78d6",fii:"#10a37f","etf-br":"#6d5dd3",bdr:"#0ea5e9",stock:"#f59e0b",reit:"#eb6834",etf:"#8b5cf6",cripto:"#eab308","renda-fixa":"#14b8a6",tesouro:"#0f766e",reserva:"#22c55e",previdencia:"#64748b",caixinha:"#ec4899",outro:"#94a3b8"},H=["#2a78d6","#10a37f","#f59e0b","#8b5cf6","#eb6834","#0ea5e9","#ec4899","#14b8a6","#eab308","#6d5dd3","#64748b","#22c55e"],_=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],P={conta:"",tipo:"",busca:""},w=(a,e,s,o="")=>Fin.icones.titulo(a,e,s,{tag:"h3",cls:o}),$=(a,e="")=>`<section class="bg-white rounded-2xl shadow-sm p-4 min-w-0 ${e}">${a}</section>`,D=a=>a>0?"text-emerald-700":a<0?"text-rose-700":"text-slate-600",L=a=>a==null?"—":`${a>0?"▲ ":a<0?"▼ ":""}${t.pct(Math.abs(a))}`,B=(a,e,s)=>`<div class="inv-sub" role="group">${s.map(([o,d])=>`<button type="button" data-seg="${a}" data-val="${o}" aria-pressed="${e===o}">${d}</button>`).join("")}</div>`;function R({ic:a,cor:e,rot:s,valor:o,sub:d="",cls:l="",aba:n=""}){const r=n?"button":"div";return`<${r} ${n?`type="button" data-aba="${n}"`:""} class="kpi inv-entra bg-white rounded-2xl shadow-sm p-3.5 min-w-0 text-left w-full">
      <div class="flex items-center gap-2">${Fin.icones.badge(a,e,"w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500 leading-tight">${s}</span></div>
      <div class="text-lg font-semibold tabular-nums truncate mt-2 ${l}">${o}</div>
      <div class="text-[11.5px] text-slate-500 truncate">${d}</div></${r}>`}const T=(a,e,s="h-2")=>`<div class="${s} bg-slate-100 rounded-full overflow-hidden" aria-hidden="true"><div class="h-full rounded-full barra-cresce" style="width:${Math.max(0,Math.min(1,a))*100}%;background:${e}"></div></div>`;function U(a,e,s,o=64,d=7){const l=(o-d)/2,n=2*Math.PI*l;return`<span class="relative inline-grid place-items-center shrink-0" style="width:${o}px;height:${o}px">
      <svg width="${o}" height="${o}" style="transform:rotate(-90deg)" aria-hidden="true">
        <circle cx="${o/2}" cy="${o/2}" r="${l}" fill="none" stroke-width="${d}" class="anel-fundo"/>
        <circle cx="${o/2}" cy="${o/2}" r="${l}" fill="none" stroke="${e}" stroke-width="${d}" stroke-linecap="round"
          stroke-dasharray="${n}" stroke-dashoffset="${n*(1-Math.max(0,Math.min(1,a)))}" class="nota-anel"/>
      </svg><span class="absolute text-sm font-semibold tabular-nums">${s}</span></span>`}function sa(a,e){if(a==null||e==null||e<=0)return"";const s=a/e,o=a>=e;return`<span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-medium ${o?"bg-emerald-50 text-emerald-800":"bg-amber-50 text-amber-800"}">
      <span aria-hidden="true">${o?"▲":"▼"}</span>${Math.round(s*100)}% do CDI</span>`}function O(a){const e=Fin.indices.mensal().cdi,s=a.filter(o=>o.rent!=null&&e[o.ym]!=null);return s.length?{rent:x().acumulada(s),cdi:Fin.indices.acumulado("cdi",s.map(o=>o.ym)),ate:s[s.length-1].ym}:null}function Y(){const a=Fin.cotacoes.dolar();return`<button type="button" data-act="dolar" class="inline-flex items-center gap-2 bg-white rounded-full shadow-sm px-3 py-1.5 text-sm" title="Atualizar dólar">
      <span aria-hidden="true">💵</span><span class="tabular-nums">US$ 1 = <b>${a?t.brl(a.valor):"—"}</b></span>
      <span class="text-xs text-slate-400" data-dolar-idade>${a?Fin.cotacoes.idade(a.em):"sem cotação"}</span><span aria-hidden="true" class="text-slate-400">↻</span></button>`}function oa(a){return`
      ${Fin.ui.filtroPessoa()}
      <div class="flex flex-wrap items-center gap-2">
        <div class="mr-auto hidden md:block">${Fin.icones.titulo("alta","emerald","Investimentos",{cls:"text-xl",tam:"w-9 h-9",ic:"w-5 h-5"})}</div>
        <span data-dolar class="mr-auto md:mr-0">${Y()}</span>
        <button data-act="ajuda" class="btn btn-ghost !py-1.5 !px-2.5 bg-white shadow-sm min-h-[40px]" aria-label="Guias: o que são ações, FIIs, renda fixa e reserva" title="Guias rápidos">${Fin.icone("livro","w-4 h-4")}<span class="font-bold">?</span></button>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <button data-act="novo-mov" class="btn btn-primary min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("mais","w-4 h-4")} Lançar</button>
        <button data-act="importar" class="btn btn-ghost bg-white shadow-sm min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("upload","w-4 h-4")} Importar</button>
        <button data-act="precos" class="btn btn-ghost bg-white shadow-sm min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("etiqueta","w-4 h-4")} Preços</button>
      </div>
      <nav class="inv-abas" aria-label="Seções de investimentos">
        ${J.map(([e,s,o])=>`<button type="button" data-aba="${e}" class="inv-aba" ${a===e?'aria-current="page"':""}><span class="inv-aba-ic">${Fin.icone(o,"w-4 h-4")}</span>${s}</button>`).join("")}
      </nav>`}function na(a,e){const s=x().acumulada(e.slice(-12)),o=O(e.slice(-12)),d=a.abertas.filter(r=>r.rent!=null),l=d.filter(r=>r.rent>0).length,n=a.proventos;return`
      ${a.semCotacao?`<p class="text-sm bg-amber-50 text-amber-900 rounded-xl px-3 py-2"><span aria-hidden="true">!</span> ${a.semCotacao} ativo(s) sem preço — usando o preço médio. <button data-act="precos" class="underline font-medium">Atualizar preços</button></p>`:""}
      ${!Fin.cotacoes.temChaves()&&a.abertas.length?'<p class="text-sm bg-sky-50 text-sky-900 rounded-xl px-3 py-2"><span aria-hidden="true">ⓘ</span> Preços informados à mão. <button data-act="chaves" class="underline font-medium">Ligar cotações automáticas</button> (brapi para B3, Finnhub para EUA).</p>':""}
      <div class="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
        ${la(a,e,s)}
        <div class="grid grid-cols-2 gap-3">
          ${R({ic:"trofeu",cor:"emerald",rot:"Lucro total",valor:t.brl(a.lucro),cls:D(a.lucro),sub:`capital ${t.brl(a.ganho)} · proventos ${t.brl(n.total)}`})}
          ${R({ic:"planta",cor:"amber",rot:"Renda passiva (12 meses)",valor:t.brl(n.doze),sub:`≈ ${t.brl(n.mediaMensal)} por mês`,aba:"proventos"})}
          ${R({ic:"linha",cor:"blue",rot:"Rentabilidade 12 meses",valor:s!=null?L(s):"—",cls:D(s),sub:o&&o.cdi>0?`${Math.round(o.rent/o.cdi*100)}% do CDI (até ${t.monthShort(o.ate)})`:"compare em Rentabilidade",aba:"rent"})}
          ${R({ic:"pulso",cor:"violet",rot:"Posições no lucro",valor:d.length?`${l} de ${d.length}`:"—",sub:d.length?`${Math.round(l/d.length*100)}% dos ativos`:"sem ativos com preço",aba:"ativos"})}
        </div>
      </div>
      ${ia(a,e)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4 items-start">
        ${$(`<div class="flex items-start justify-between gap-3 flex-wrap mb-2">${w("alta","emerald","Evolução do patrimônio")}
          ${Fin.charts.legend([{label:"Aplicado",color:g.aplicado},{label:"Ganho",color:g.ganho}])}</div>
          <div id="inv-evolucao" data-meses="12" class="w-full min-w-0 overflow-hidden"></div>
          <button data-aba="patrimonio" class="text-xs text-prim-700 font-medium hover:underline mt-1">Ver patrimônio completo →</button>`)}
        ${$(`<div class="flex items-center justify-between mb-3">${w("pizza","violet","Onde está seu dinheiro")}
          <button data-aba="patrimonio" class="text-xs text-prim-700 font-medium hover:underline">Detalhar</button></div>
          ${ra(a)}`)}
      </div>
      ${ca(a)}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${$(da(a))}
        ${$(ma(x().conferenciaAportes(Fin.state.mes)))}
      </div>`}function la(a,e,s){const o=r=>r>0?"text-emerald-200":r<0?"text-rose-200":"",d=e.slice(-12).map(r=>r.patrimonio).filter(r=>r!=null);let l="";if(d.length>1){const r=Math.max(...d),h=Math.min(...d),c=300,v=54,i=d.map((m,u)=>`${(u/(d.length-1)*c).toFixed(1)},${(v-4-(m-h)/(r-h||1)*(v-8)).toFixed(1)}`);l=`<svg viewBox="0 0 ${c} ${v}" preserveAspectRatio="none" class="w-full h-12 mt-2" aria-hidden="true">
        <path d="M0,${v}L${i.join("L")}L${c},${v}Z" fill="rgb(255 255 255 / 0.12)"/>
        <path d="M${i.join("L")}" fill="none" stroke="rgb(255 255 255 / 0.85)" stroke-width="2" vector-effect="non-scaling-stroke" class="linha-anim" pathLength="1"/></svg>`}const n=[...e].reverse().find(r=>r.rent!=null);return`
      <section class="hero-topo text-white rounded-3xl shadow-sm p-4 sm:p-5 min-w-0 flex flex-col">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="text-[12px] font-semibold uppercase tracking-wider text-white/75">Patrimônio investido</div>
            <div class="text-[2.3rem] leading-tight font-semibold tracking-tight tabular-nums mt-0.5">${t.brl(a.patrimonio)}</div>
          </div>
          <span class="w-11 h-11 rounded-2xl bg-white/15 grid place-items-center shrink-0" aria-hidden="true">${Fin.icone("alta","w-6 h-6")}</span>
        </div>
        <div class="flex flex-wrap gap-1.5 mt-1.5">
          <span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[12.5px] font-medium ${o(a.variacao)}">${L(a.variacao)} sobre o aplicado</span>
          ${s!=null?`<span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[12.5px] font-medium ${o(s)}">12 meses ${L(s)}</span>`:""}
        </div>
        ${l}
        <div class="grid grid-cols-2 gap-2 mt-auto pt-3 text-[12.5px]">
          <div class="rounded-xl bg-white/[.08] px-3 py-2"><span class="block text-white/70">Você aplicou</span><b class="tabular-nums">${t.brl(a.investido)}</b></div>
          <div class="rounded-xl bg-white/[.08] px-3 py-2"><span class="block text-white/70">Neste mês</span><b class="tabular-nums ${o(n?.rent)}">${n?L(n.rent):"—"}</b></div>
        </div>
      </section>`}function ia(a,e){const s=[],o=a.proventos,d=Fin.reserva.calcular();if(o.mediaMensal>0&&d.base>0){const c=o.mediaMensal/d.base;s.push(["planta","amber",`Sua renda passiva já paga <b>${t.pct(c)}</b> do seu custo essencial do mês.`,c<1?`Faltam ${t.brl(d.base-o.mediaMensal)}/mês para a carteira pagar o essencial sozinha.`:"A carteira já paga o essencial. 🎉","proventos"])}const l=o.aReceber[0];l&&s.push(["calendario","sky",`Próximo provento: <b>${f(l.ativo?.ticker||"—")}</b> em ${t.date(l.data).slice(0,5)}.`,`${t.brl(l.valor)} · ${o.aReceber.length} pagamento(s) a receber somam ${t.brl(o.totalAReceber)}.`,"proventos"]);const n=x().alocacao(a).filter(c=>c.ideal!=null),r=n.map(c=>({...c,gap:c.ideal-c.atual})).sort((c,v)=>v.gap-c.gap)[0];r&&r.gap>=.03?s.push(["alvo","orange",`<b>${f(r.classe.nome)}</b> está ${Math.round(r.gap*100)} pontos abaixo do seu ideal.`,"Um bom destino para o próximo aporte. Use o simulador em Ativos.","ativos"]):!n.length&&a.abertas.length&&s.push(["alvo","orange","Defina quanto quer ter em cada tipo de investimento.","Com o % ideal, o app diz para onde mandar o próximo aporte.","act:alocacao"]);const h=Fin.invDiag.avaliar(a,e);return s.push(["bussola",h.nivel.cor==="emerald"?"emerald":h.nivel.cor==="rose"?"rose":h.nivel.cor==="amber"?"amber":"sky",`Check-up da carteira: <b>${h.nota}/100</b> — ${h.nivel.nome.toLowerCase()}.`,`${h.pilares.reduce((c,v)=>c+v.pendentes,0)} ponto(s) para melhorar.`,"checkup"]),s.length?`<div class="flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-3 overflow-x-auto sm:overflow-visible -mx-1 px-1 pb-1 sm:pb-0 snap-x snap-mandatory" style="scrollbar-width:none">${s.slice(0,4).map(([c,v,i,m,u])=>`
      <button type="button" ${u.startsWith("act:")?`data-act="${u.slice(4)}"`:`data-aba="${u}"`} class="kpi inv-entra bg-white rounded-2xl shadow-sm p-3.5 text-left flex gap-3 min-w-[82%] sm:min-w-0 snap-start">
        ${Fin.icones.badge(c,v,"w-9 h-9","w-5 h-5")}
        <span class="min-w-0"><span class="block text-sm leading-snug">${i}</span><span class="block text-xs text-slate-500 mt-0.5">${m}</span></span>
      </button>`).join("")}</div>`:""}function ra(a,e){const s=x().alocacao(a).filter(o=>o.valor>.005);return s.length?Fin.charts.rosca(s.map(o=>({label:o.classe.nome,icone:o.classe.icone,valor:o.valor,cor:z[o.classe.id]||"#94a3b8"})),{tam:e,label:"Patrimônio por tipo de investimento",centro:{rotulo:"Patrimônio",valor:t.brl(a.patrimonio)}}):'<p class="text-sm text-slate-500">Sem ativos ainda.</p>'}function ca(a){const e=[],s=Fin.reserva.calcular();s.janela&&s.ideal>0&&e.push({nome:"Reserva de emergência",ic:"🛟",p:s.atual/s.ideal,sub:`${t.brl(s.atual)} de ${t.brl(s.ideal)}`,sub2:"reserva"});for(const d of Fin.caixinhas.lista().filter(l=>l.alvo).slice(0,3))e.push({nome:d.conta.nome,ic:d.conta.icone||"🐷",p:d.pct,sub:`${t.brl(d.saldo)} de ${t.brl(d.alvo)}`,sub2:"caixinhas"});for(const d of x().metasVisiveis().map(l=>x().progressoMeta(l,a)).filter(l=>!l.concluida).slice(0,3))e.push({nome:d.meta.nome,ic:"🎯",p:d.pct,sub:d.conclusao?`chega em ${t.monthShort(d.conclusao)}`:`faltam ${t.brl(d.falta)}`,sub2:"metas"});const o=`<div class="flex items-center justify-between px-1 mb-2">${w("alvo","orange","Seus objetivos")}
      <button data-aba="objetivos" class="text-sm text-prim-700 font-medium hover:underline">Ver todos →</button></div>`;return e.length?`<section>${o}<div class="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1" style="scrollbar-width:thin">${e.slice(0,6).map(d=>`
      <button type="button" data-aba="objetivos" data-obj="${d.sub2}" class="kpi bg-white rounded-2xl shadow-sm p-3 flex items-center gap-3 min-w-[15rem] text-left">
        ${U(d.p,d.p>=1?g.ganho:g.aplicado,`${Math.round(Math.min(1,d.p)*100)}%`,56,6)}
        <span class="min-w-0"><span class="block text-sm font-medium truncate"><span aria-hidden="true">${d.ic}</span> ${f(d.nome)}</span>
        <span class="block text-xs text-slate-500 truncate tabular-nums">${d.sub}</span></span></button>`).join("")}</div></section>`:`<section>${o}${$(`<div class="flex flex-wrap items-center gap-3"><span class="text-3xl" aria-hidden="true">🎯</span>
        <p class="text-sm text-slate-600 flex-1 min-w-[12rem]">Dê um destino ao seu dinheiro: uma meta de patrimônio, uma caixinha para a viagem ou a reserva de emergência.</p>
        <button data-act="nova-meta" class="btn btn-ghost">＋ Meta</button><button data-cx="nova" class="btn btn-ghost">🐷 Caixinha</button></div>`)}</section>`}function da(a){const e=x().contasVisiveis(),s=a.patrimonio||1,o=Fin.finance.temCasal(),d=l=>{if(!o)return"";const n=x().donoDe(l);if(n==="casal")return`<span class="autor-mini rounded-full grid place-items-center bg-prim-600 text-white shrink-0" title="Conta dos dois">${Fin.icone("usuario","w-2.5 h-2.5")}</span>`;const r=Fin.membros.porId(n);return`<span class="inline-flex shrink-0" title="Conta de ${f(Fin.membros.nome(r)||r.usuario)}">${Fin.membros.avatar(r,{tam:"autor-mini",txt:""})}</span>`};return`
      <div class="flex items-center justify-between mb-2">${w("banco","sky","Por conta")}
        <button data-act="nova-conta" class="text-sm text-prim-700 font-medium hover:underline">＋ Conta</button></div>
      <ul class="divide-y divide-slate-100">${e.map(l=>`
        <li><button data-conta="${l.id}" class="w-full flex items-center gap-2 py-2 text-left text-sm hover:bg-slate-50 rounded">
          <span aria-hidden="true">${l.icone||"🏦"}</span>${d(l)}<span class="flex-1 truncate">${f(l.nome)}
            <span class="text-xs text-slate-400">${l.tipo==="saldo"?"saldo":l.moeda==="USD"?"US$":"R$"}</span></span>
          <span class="tabular-nums">${t.brl(a.porConta[l.id]||0)}</span>
          <span class="text-xs text-slate-400 w-12 text-right">${t.pct((a.porConta[l.id]||0)/s)}</span>
        </button></li>`).join("")}</ul>`}function ma(a){const e=Math.abs(a.diferenca)<.01;return`
      ${w("cofrinho","emerald",`Aportes de ${t.monthShort(Fin.state.mes)}`,"mb-1")}
      <p class="text-xs text-slate-500 mb-2">Conferência: Lançamentos (categorias de investimento) × carteira.</p>
      <dl class="text-sm grid grid-cols-[1fr_auto] gap-y-1 tabular-nums">
        <dt class="text-slate-500">Lançado nos Lançamentos</dt><dd>${t.brl(a.lancado)}</dd>
        <dt class="text-slate-500">Registrado na carteira</dt><dd>${t.brl(a.registrado)}</dd>
        <dt class="font-medium">Diferença</dt><dd class="font-medium ${e?"text-emerald-700":"text-amber-800"}">${e?"✓ ":"! "}${t.brl(a.diferenca)}</dd>
      </dl>
      <p class="text-xs text-slate-500 mt-2">${a.lancamentos.length} lançamento(s) de aporte · compras ${t.brl(a.entra)} · vendas/resgates ${t.brl(a.sai)}</p>`}function pa(a){const e=a.patrimonio||1,s=x().config("alocacao")?.ideal||{},o=new Map;for(const m of a.abertas){const u=o.get(m.classe)||[];u.push({tipo:"ativo",p:m}),o.set(m.classe,u)}for(const m of a.contasSaldo){const u=o.get(m.classe)||[];u.push({tipo:"saldo",c:m}),o.set(m.classe,u)}const d=a.posicoes.filter(m=>m.qtd===0&&m.ops>0);if(!o.size)return $(`<div class="text-4xl" aria-hidden="true">🌱</div><p class="text-sm text-slate-600 mt-2">Nenhum ativo ainda. Lance uma <b>compra</b>, importe o <b>extrato da B3</b> ou cole sua <b>posição atual</b> (ticker, quantidade e preço médio).</p>
        <div class="flex flex-wrap gap-2 mt-3"><button data-act="importar" class="btn btn-primary">📥 Importar</button><button data-act="carga" class="btn btn-ghost">Colar posição</button>
        <button data-act="novo-mov" class="btn btn-ghost">＋ Lançar</button></div>`);const l=a.abertas.filter(m=>m.rent!=null).sort((m,u)=>u.rent-m.rent),n=l[0],r=l.length>1?l[l.length-1]:null,h=l.filter(m=>m.rent>0).length,c=x().alocacao(a).filter(m=>m.ideal!=null).map(m=>({...m,gap:m.ideal-m.atual})).sort((m,u)=>u.gap-m.gap),v=x().CLASSES.map(m=>m.id),i=[...o.entries()].sort((m,u)=>v.indexOf(m[0])-v.indexOf(u[0])).map(([m,u])=>{const F=x().classe(m),A=u.reduce((p,b)=>p+(b.p?b.p.valor:b.c.valor),0),C=u.reduce((p,b)=>p+(b.p?b.p.custoBRL:Math.max(0,b.c.investido)),0),k=C>0?(A-C)/C:null,q=s[m]?s[m]/100:null,V=Fin.state.invClasses||{};return u.sort((p,b)=>(b.p?.valor??b.c.valor)-(p.p?.valor??p.c.valor)),`
        <details class="inv-acc bg-white rounded-2xl shadow-sm min-w-0 overflow-hidden inv-entra" data-classe="${m}" ${V[m]!==!1?"open":""}>
          <summary class="px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="inv-acc-chev text-slate-400" aria-hidden="true">▸</span>
            <span class="w-9 h-9 rounded-xl grid place-items-center text-lg shrink-0" style="background:${z[m]||"#94a3b8"}1f" aria-hidden="true">${F.icone}</span>
            <span class="mr-auto min-w-0"><span class="block font-semibold">${f(F.nome)}</span><span class="block text-xs text-slate-500">${u.length} ${u.length===1?"item":"itens"}</span></span>
            <span class="text-right"><span class="block text-[11px] text-slate-500">Valor</span><span class="block text-sm font-semibold tabular-nums">${t.brl(A)}</span></span>
            <span class="text-right"><span class="block text-[11px] text-slate-500">Rentab.</span><span class="block text-sm font-medium tabular-nums ${D(k)}">${L(k)}</span></span>
            <span class="w-full sm:w-36"><span class="flex justify-between text-[11px] text-slate-500"><span>${t.pct(A/e)}</span><span>${q!=null?`ideal ${t.pct(q)}`:"sem ideal"}</span></span>
              <span class="relative block mt-1">${T(A/e,z[m]||g.aplicado,"h-1.5")}${q!=null?`<span class="absolute -top-0.5 -bottom-0.5 w-0.5 bg-slate-700" style="left:${Math.min(100,q*100)}%"></span>`:""}</span></span>
          </summary>
          <div class="hidden md:block table-wrap border-t border-slate-100">
            <table class="w-full">
              <thead><tr><th>Ativo</th><th class="text-right">Qtd</th><th class="text-right">Preço médio</th><th class="text-right">Preço atual</th><th class="text-right">Valor</th><th class="text-right">Rentab.</th><th class="text-right">% carteira</th></tr></thead>
              <tbody>${u.map(p=>p.p?va(p.p,e):xa(p.c,e)).join("")}</tbody>
            </table>
          </div>
          <ul class="md:hidden divide-y divide-slate-100 border-t border-slate-100">${u.map(p=>p.p?ha(p.p,e):fa(p.c,e)).join("")}</ul>
        </details>`}).join("");return`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${R({ic:"trofeu",cor:"emerald",rot:"Melhor posição",valor:n?f(n.ativo.ticker):"—",sub:n?`${L(n.rent)} · ${t.brl(n.valor)}`:""})}
        ${R({ic:"alerta",cor:"rose",rot:"Pior posição",valor:r?f(r.ativo.ticker):"—",sub:r?`${L(r.rent)} · ${t.brl(r.valor)}`:""})}
        <div class="kpi bg-white rounded-2xl shadow-sm p-3.5 min-w-0">
          <div class="flex items-center gap-2">${Fin.icones.badge("pulso","violet","w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500">No lucro</span></div>
          <div class="text-lg font-semibold tabular-nums mt-2">${h} de ${l.length}</div>
          <div class="flex h-1.5 rounded-full overflow-hidden mt-1.5 bg-rose-200" aria-hidden="true"><div class="barra-cresce bg-emerald-500" style="width:${l.length?h/l.length*100:0}%"></div></div>
          <div class="flex justify-between text-[11px] mt-1"><span class="text-emerald-700">▲ ${h} lucro</span><span class="text-rose-700">▼ ${l.length-h} prejuízo</span></div>
        </div>
        ${R({ic:"alvo",cor:"orange",rot:"Próximo aporte",valor:c[0]&&c[0].gap>.005?f(c[0].classe.nome):c.length?"No alvo ✓":"Defina o ideal",sub:c[0]&&c[0].gap>.005?`${Math.round(c[0].gap*100)} pontos abaixo do ideal`:"simulador logo abaixo"})}
      </div>
      ${ua(c)}
      <div class="flex flex-wrap items-center gap-3 text-sm px-1">
        <span class="text-slate-500 mr-auto">${a.abertas.length} ${a.abertas.length===1?"ativo":"ativos"} · ${a.contasSaldo.length} ${a.contasSaldo.length===1?"conta":"contas"} por saldo</span>
        <button data-act="todas-classes" class="text-prim-700 font-semibold hover:underline">Abrir/fechar tudo</button>
        <button data-act="carga" class="text-prim-700 font-semibold hover:underline">📥 Colar posição</button>
      </div>
      ${i}
      ${d.length?`<details class="bg-white rounded-2xl shadow-sm p-4"><summary class="cursor-pointer text-sm font-medium">Posições encerradas (${d.length})</summary>
        <ul class="mt-2 text-sm divide-y divide-slate-100">${d.map(m=>`<li><button data-ativo="${m.ativo.id}" class="w-full flex justify-between gap-2 py-1.5 hover:bg-slate-50 text-left">
          <span>${f(m.ativo.ticker)} <span class="text-xs text-slate-400">${f(m.conta?.nome||"")}</span></span>
          <span class="tabular-nums text-right ${D(m.realizado)}">realizado ${t.brl(m.realizado)} · proventos ${t.brl(m.proventos)}</span></button></li>`).join("")}</ul></details>`:""}`}function ua(a){return a.length?`<details class="inv-acc bg-white rounded-2xl shadow-sm min-w-0" ${Fin.state.invSimAberto?"open":""} data-sim>
      <summary class="px-4 py-3 flex items-center gap-3">${Fin.icones.badge("planta","emerald","w-9 h-9","w-5 h-5")}
        <span class="flex-1 min-w-0"><span class="block font-semibold">Para onde vai o próximo aporte?</span><span class="block text-xs text-slate-500">Digite o valor: o app divide pelo seu % ideal.</span></span>
        <span class="inv-acc-chev text-slate-400" aria-hidden="true">▸</span></summary>
      <div class="px-4 pb-4 border-t border-slate-100 pt-3 space-y-3">
        <label class="field max-w-xs"><span>Vou investir (R$)</span><input id="sim-valor" class="input tabular-nums" inputmode="decimal" placeholder="1.000,00" value="${f(Fin.state.invSimValor||"")}"></label>
        <div id="sim-resultado" class="text-sm"></div>
        <p class="text-[11px] text-slate-500">Conta só o rebalanceamento pelo seu % ideal. Não é recomendação de investimento: a escolha dos ativos é sua.</p>
      </div></details>`:$(`<div class="flex flex-wrap items-center gap-3">${Fin.icones.badge("planta","emerald","w-10 h-10","w-5 h-5")}
        <p class="text-sm text-slate-600 flex-1 min-w-[12rem]"><b>Simulador de aporte:</b> diga quanto quer ter em cada tipo de investimento e o app mostra para onde mandar cada real do próximo aporte.</p>
        <button data-act="alocacao" class="btn btn-ghost">Definir % ideal</button></div>`)}function ba(a){const e=x().resumo(),s=x().alocacao(e).filter(r=>r.ideal!=null),o=e.patrimonio+a,d=s.map(r=>({a:r,falta:Math.max(0,r.ideal*o-r.valor)})),l=d.reduce((r,h)=>r+h.falta,0);return a>0?`<ul class="space-y-2.5">${d.map(r=>({...r,vai:l>0?r.falta/l*Math.min(a,l)+(a>l?(a-l)*r.a.ideal:0):a*r.a.ideal})).filter(r=>r.vai>=.5).sort((r,h)=>h.vai-r.vai).map(r=>`<li>
      <div class="flex items-center gap-2"><span class="flex-1 truncate">${r.a.classe.icone} ${f(r.a.classe.nome)}</span><b class="tabular-nums">${t.brl(r.vai)}</b><span class="text-xs text-slate-500 w-10 text-right">${Math.round(r.vai/a*100)}%</span></div>
      <div class="mt-1">${T(r.vai/a,z[r.a.classe.id]||g.aplicado,"h-1.5")}</div></li>`).join("")}</ul>`:'<p class="text-slate-500">Informe um valor para ver a divisão.</p>'}function va(a,e){const s=a.ativo;return`<tr data-ativo="${s.id}" class="cursor-pointer hover:bg-emerald-50/60">
      <td><div class="font-medium">${f(s.ticker)}</div><div class="text-[11px] text-slate-400">${f(a.conta?.nome||"")}${s.nome?` · ${f(s.nome)}`:""}</div></td>
      <td class="num">${t.qtd(a.qtd)}</td>
      <td class="num">${t.moeda(a.pm,a.moeda)}</td>
      <td class="num">${a.semCotacao?'<span class="text-amber-800">! sem preço</span>':`${t.moeda(s.preco,a.moeda)}<div class="text-[11px] text-slate-400">${t.date(s.precoEm).slice(0,5)}</div>`}</td>
      <td class="num font-medium">${t.brl(a.valor)}${a.moeda==="USD"?`<div class="text-[11px] text-slate-400">${t.moeda(a.valorMoeda,"USD")}</div>`:""}</td>
      <td class="num ${D(a.rent)}">${L(a.rent)}</td>
      <td class="num text-slate-500">${t.pct(a.valor/e)}</td>
    </tr>`}function xa(a,e){return`<tr data-conta-saldo="${a.conta.id}" class="cursor-pointer hover:bg-emerald-50/60">
      <td><div class="font-medium">${a.conta.icone||"🏦"} ${f(a.conta.nome)}</div><div class="text-[11px] text-slate-400">${a.ultimoSaldo?`saldo em ${t.date(a.ultimoSaldo)}`:"aportes − resgates"}</div></td>
      <td class="num">—</td><td class="num text-slate-500">aplicado<br>${t.brl(a.investido)}</td><td class="num">—</td>
      <td class="num font-medium">${t.brl(a.valor)}</td>
      <td class="num ${D(a.rent)}">${L(a.rent)}</td>
      <td class="num text-slate-500">${t.pct(a.valor/e)}</td>
    </tr>`}function ha(a,e){const s=a.ativo;return`<li><button data-ativo="${s.id}" class="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50">
      <span class="min-w-0 flex-1"><span class="block font-medium">${f(s.ticker)} <span class="text-[11px] text-slate-400 font-normal">${t.pct(a.valor/e)}</span></span>
        <span class="block text-[11.5px] text-slate-500 truncate">${t.qtd(a.qtd)} × ${t.moeda(a.pm,a.moeda)} · ${a.semCotacao?'<span class="text-amber-800">sem preço</span>':`hoje ${t.moeda(s.preco,a.moeda)}`}</span></span>
      <span class="text-right shrink-0"><span class="block text-sm font-semibold tabular-nums">${t.brl(a.valor)}</span><span class="block text-xs tabular-nums ${D(a.rent)}">${L(a.rent)}</span></span></button></li>`}function fa(a,e){return`<li><button data-conta-saldo="${a.conta.id}" class="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50">
      <span class="min-w-0 flex-1"><span class="block font-medium truncate">${a.conta.icone||"🏦"} ${f(a.conta.nome)} <span class="text-[11px] text-slate-400 font-normal">${t.pct(a.valor/e)}</span></span>
        <span class="block text-[11.5px] text-slate-500">aplicado ${t.brl(a.investido)}</span></span>
      <span class="text-right shrink-0"><span class="block text-sm font-semibold tabular-nums">${t.brl(a.valor)}</span><span class="block text-xs tabular-nums ${D(a.rent)}">${L(a.rent)}</span></span></button></li>`}function $a(a){const e=a.proventos,s=x().metas().find(c=>c.tipo==="proventos"),o=Fin.reserva.calcular(),d=Fin.state.invPvVisao||"mensal",l=[...new Set(Object.keys(e.porMes).map(c=>c.slice(0,4)))].sort().reverse(),n=Math.max(0,...Object.values(e.porMes)),r=c=>c?`<td class="num" style="background:rgba(12,163,12,${(.06+c/(n||1)*.34).toFixed(2)})">${t.brl(c).replace("R$","").trim()}</td>`:'<td class="num text-slate-300">—</td>',h=c=>Object.entries(e.porMes).filter(([v])=>v.startsWith(c)).reduce((v,[,i])=>v+i,0);return`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${R({ic:"moedas",cor:"emerald",rot:"Total recebido",valor:t.brl(e.total),sub:"desde o início"})}
        ${R({ic:"planta",cor:"amber",rot:"Últimos 12 meses",valor:t.brl(e.doze),sub:`média ${t.brl(e.mediaMensal)}/mês`})}
        ${R({ic:"calendario",cor:"sky",rot:`Em ${t.monthShort(t.currentYM())}`,valor:t.brl(e.mes),sub:"recebido neste mês"})}
        ${R({ic:"relogio",cor:"violet",rot:"A receber",valor:t.brl(e.totalAReceber),sub:`${e.aReceber.length} pagamento(s) anunciado(s)`})}
      </div>
      ${$(`<div class="flex flex-wrap items-center gap-4">
        ${U(s?e.mediaMensal/(s.alvo||1):o.base?e.mediaMensal/o.base:0,g.proventos,s?`${Math.round(Math.min(1,e.mediaMensal/(s.alvo||1))*100)}%`:o.base?`${Math.round(Math.min(1,e.mediaMensal/o.base)*100)}%`:"—",72,8)}
        <div class="flex-1 min-w-[14rem]">
          <div class="font-semibold">${s?`Meta de renda passiva: ${t.brl(s.alvo)}/mês`:"Rumo à independência"}</div>
          <p class="text-sm text-slate-600">${s?`Você recebe em média <b>${t.brl(e.mediaMensal)}</b> por mês${e.mediaMensal<s.alvo?`; faltam <b>${t.brl(s.alvo-e.mediaMensal)}</b>.`:". Meta alcançada! 🎉"}`:o.base?`A média de <b>${t.brl(e.mediaMensal)}</b> por mês paga ${t.pct(e.mediaMensal/o.base)} do seu custo essencial (${t.brl(o.base)}).`:`Média de <b>${t.brl(e.mediaMensal)}</b> por mês nos últimos 12 meses.`}</p>
        </div>
        ${s?"":'<button data-act="nova-meta" class="btn btn-ghost">🎯 Criar meta de renda</button>'}</div>`)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-4 items-start">
        ${$(`<div class="flex items-center justify-between gap-3 flex-wrap mb-3">${w("barras","emerald","Proventos recebidos")}${B("pv",d,[["mensal","12 meses"],["anual","Por ano"]])}</div>
          ${d==="anual"?l.length?`<ul class="space-y-2.5">${l.map(c=>{const v=h(c),i=Math.max(...l.map(h))||1;return`<li class="text-sm"><div class="flex justify-between"><span class="font-medium">${c}</span><span class="tabular-nums">${t.brl(v)}</span></div><div class="mt-1">${T(v/i,g.proventos,"h-2.5")}</div></li>`}).join("")}</ul>`:'<p class="text-sm text-slate-500">Nenhum provento ainda.</p>':'<div id="inv-proventos" class="w-full min-w-0 overflow-hidden"></div>'}`)}
        <div class="space-y-4 min-w-0">${$(`${w("calendario","sky","Próximos pagamentos","mb-3")}
          ${e.aReceber.length?`<ol class="relative border-l-2 border-slate-100 ml-2 space-y-3">${e.aReceber.slice(0,8).map(c=>`
            <li class="pl-4 relative"><span class="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-sky-500 ring-4 ring-white" aria-hidden="true"></span>
              <button data-mov="${c.mov.id}" class="w-full flex justify-between gap-2 text-left text-sm hover:underline"><span><b>${f(c.ativo?.ticker||"—")}</b> <span class="text-slate-500">${t.date(c.data)}</span></span><span class="tabular-nums">${t.brl(c.valor)}</span></button></li>`).join("")}</ol>`:'<p class="text-sm text-slate-500">Nenhum pagamento anunciado. Quando a empresa anunciar, lance o provento com a data de pagamento futura.</p>'}`)}
        ${$(`${w("trofeu","amber","Quem mais paga (12 meses)","mb-3")}${e.porAtivo.length?Fin.charts.hbars(e.porAtivo.slice(0,6)):'<p class="text-sm text-slate-500">Nenhum provento nos últimos 12 meses.</p>'}`)}</div>
      </div>
        ${$(`${w("tabela","slate","Mês a mês","mb-2")}${l.length?`<div class="table-wrap"><table class="w-full text-xs"><thead><tr><th>Ano</th>${_.map(c=>`<th class="text-right">${c}</th>`).join("")}<th class="text-right">Total</th></tr></thead>
          <tbody>${l.map(c=>`<tr><td class="font-medium">${c}</td>${_.map((v,i)=>r(e.porMes[`${c}-${String(i+1).padStart(2,"0")}`])).join("")}<td class="num font-semibold">${t.brl(h(c))}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Sem dados.</p>'}`)}
      ${$(`<div class="flex items-center justify-between mb-2">${w("lista","slate","Meus proventos")}
        <button data-act="novo-provento" class="text-sm text-prim-700 font-semibold hover:underline">＋ Provento</button></div>
        ${e.lista.length?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Data</th><th>Ativo</th><th>Tipo</th><th class="text-right">Valor</th><th class="text-right">Em R$</th><th>Situação</th></tr></thead>
        <tbody>${e.lista.slice(0,60).map(c=>`<tr data-mov="${c.mov.id}" class="cursor-pointer hover:bg-emerald-50/60">
          <td class="tabular-nums">${t.date(c.data)}</td><td class="font-medium">${f(c.ativo?.ticker||"—")}</td>
          <td>${f({dividendo:"Dividendo",jcp:"JCP",rendimento:"Rendimento",outro:"Outro"}[c.mov.subtipo]||"Provento")}</td>
          <td class="num">${t.moeda(c.valorMoeda,c.moeda)}</td><td class="num">${t.brl(c.valor)}</td>
          <td>${c.futuro?'<span class="text-sky-700">○ A receber</span>':'<span class="text-emerald-700">✓ Recebido</span>'}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Nenhum provento registrado. Use “＋ Provento” ou importe o extrato da B3.</p>'}`)}`}function ga(a){const e=Fin.state.invPatPer||"12",s=Fin.state.invPatVisao||"classe",o=a.patrimonio||0;let d;if(s==="ativo"){const n=[...a.abertas.map(c=>({label:c.ativo.ticker,valor:c.valor*c.peso})),...a.contasSaldo.map(c=>({label:c.conta.nome,valor:c.valor*c.peso}))].filter(c=>c.valor>.005).sort((c,v)=>v.valor-c.valor),r=n.slice(0,11),h=n.slice(11).reduce((c,v)=>c+v.valor,0);d=[...r,...h>0?[{label:`Outros (${n.length-11})`,valor:h}]:[]].map((c,v)=>({...c,cor:H[v%H.length]}))}else s==="conta"?d=x().contasVisiveis().map((n,r)=>({label:n.nome,icone:n.icone||"🏦",valor:a.porConta[n.id]||0,cor:H[r%H.length]})).filter(n=>n.valor>.005).sort((n,r)=>r.valor-n.valor):d=x().alocacao(a).filter(n=>n.valor>.005).map(n=>({label:n.classe.nome,icone:n.classe.icone,valor:n.valor,cor:z[n.classe.id]||"#94a3b8"}));const l=o?a.exterior/o:0;return`
      ${$(`<div class="flex items-center justify-between gap-3 flex-wrap mb-2">${w("alta","emerald","Evolução do patrimônio")}
        ${B("pat-per",e,[["12","12 meses"],["24","2 anos"],["tudo","Tudo"]])}</div>
        <div class="mb-2">${Fin.charts.legend([{label:"Valor aplicado",color:g.aplicado},{label:"Ganho de capital",color:g.ganho}])}</div>
        <div id="inv-evolucao" data-meses="${e}" class="w-full min-w-0 overflow-hidden"></div>
        <p class="text-xs text-slate-400 mt-1">Meses sem patrimônio registrado mostram só o aplicado · <button data-act="foto" class="text-prim-700 font-medium hover:underline">informar mês passado</button></p>`)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-4 items-start">
        ${$(`<div class="flex items-center justify-between gap-3 flex-wrap mb-3">${w("pizza","violet","Composição")}
          ${B("pat-visao",s,[["classe","Tipo"],["ativo","Ativo"],["conta","Conta"]])}</div>
          ${d.length?Fin.charts.rosca(d,{tam:190,label:"Composição do patrimônio",centro:{rotulo:"Patrimônio",valor:t.brl(o)}}):'<p class="text-sm text-slate-500">Sem dados.</p>'}`)}
        <div class="space-y-4">
          ${$(`${w("globo","sky","Brasil × exterior","mb-3")}
            <div class="flex h-3 rounded-full overflow-hidden" aria-hidden="true"><div class="barra-cresce" style="width:${(1-l)*100}%;background:#10a37f"></div><div style="width:${l*100}%;background:#2a78d6"></div></div>
            <div class="flex justify-between text-sm mt-2"><span><span class="inline-block w-2.5 h-2.5 rounded-full mr-1" style="background:#10a37f"></span>Brasil <b class="tabular-nums">${t.pct(1-l)}</b></span>
              <span><span class="inline-block w-2.5 h-2.5 rounded-full mr-1" style="background:#2a78d6"></span>Exterior <b class="tabular-nums">${t.pct(l)}</b></span></div>
            <p class="text-xs text-slate-500 mt-1">Exterior: stocks, REITs e ETFs internacionais (${t.brl(a.exterior)}).</p>`)}
          ${$(`<div class="flex items-center justify-between mb-3">${w("alvo","orange","Atual × ideal")}
            <button data-act="alocacao" class="text-sm text-prim-700 font-medium hover:underline">Definir % ideal</button></div>${wa(x().alocacao(a))}`)}
        </div>
      </div>`}function wa(a){return a.length?`<ul class="space-y-3">${a.map(e=>{const s=e.ideal!=null?e.atual-e.ideal:null,o=s!=null&&Math.abs(s)>=.05?`<span class="text-amber-800">${s>0?"▲ acima":"▼ abaixo"} do ideal</span>`:s!=null?'<span class="text-emerald-700">✓ no alvo</span>':"";return`<li class="text-sm">
        <div class="flex items-center gap-2"><span class="truncate flex-1">${e.classe.icone} ${f(e.classe.nome)}</span>
          <span class="tabular-nums">${t.brl(e.valor)}</span></div>
        <div class="relative mt-1">${T(e.atual,z[e.classe.id]||g.aplicado,"h-2.5")}
          ${e.ideal!=null?`<span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-800" style="left:${Math.min(100,e.ideal*100)}%"></span>`:""}</div>
        <div class="flex justify-between text-xs text-slate-500 mt-0.5"><span>${t.pct(e.atual)}${e.ideal!=null?` / ideal ${t.pct(e.ideal)}`:""}</span>${o}</div>
      </li>`}).join("")}</ul>`:'<p class="text-sm text-slate-500">Sem ativos ainda.</p>'}function ya(a){const e=x().acumulada(a.slice(-12)),s=x().acumulada(a),o=[...a].reverse().find(u=>u.rent!=null),d=O(a),l=O(a.slice(-12)),n=o?O([o]):null,r=Fin.state.invRentPer||"12",h=[...new Set(a.map(u=>u.ym.slice(0,4)))].sort().reverse(),c=new Map(a.map(u=>[u.ym,u])),v=u=>{if(u==null)return'<td class="num text-slate-300">—</td>';const F=Math.min(1,Math.abs(u)/.06);return`<td class="num" style="background:${u>=0?`rgba(12,163,12,${.08+F*.3})`:`rgba(208,59,59,${.08+F*.3})`}">${u<0?"−":""}${t.pct(Math.abs(u))}</td>`},i=Fin.storage.list("invHist").filter(u=>u.informado&&!u.fonte).sort((u,F)=>F.id.localeCompare(u.id)),m=(u,F,A,C,k,q)=>`<div class="kpi bg-white rounded-2xl shadow-sm p-3.5 min-w-0">
      <div class="flex items-center gap-2">${Fin.icones.badge(u,F,"w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500">${A}</span></div>
      <div class="text-xl font-semibold tabular-nums mt-2 ${D(C)}">${C!=null?L(C):"—"}</div>
      <div class="flex flex-wrap items-center gap-1.5 mt-1">${k?`${sa(k.rent,k.cdi)}<span class="text-[11.5px] text-slate-500">até ${t.monthShort(k.ate)}: ${t.pct(k.rent)} × CDI ${t.pct(k.cdi)}</span>`:`<span class="text-[11.5px] text-slate-500">${q}</span>`}</div></div>`;return`
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        ${m("trofeu","emerald","Desde o início",s,d,"acumulada")}
        ${m("calendario","blue","Últimos 12 meses",e,l,"composta mês a mês")}
        ${m("relogio","violet",o?`Último mês (${t.monthShort(o.ym)})`:"Último mês",o?.rent??null,n,"CDI do mês ainda não publicado")}
      </div>
      ${$(`<div class="flex items-center justify-between gap-3 flex-wrap mb-2">${w("linha","blue","Sua carteira × CDI × inflação")}
        ${B("rent-per",r,[["12","12 meses"],["24","2 anos"],["tudo","Tudo"]])}</div>
        <div class="mb-2">${Fin.charts.legend([{label:"Carteira",color:g.aplicado},{label:"CDI",color:g.cdi},{label:"Inflação (IPCA)",color:g.ipca}])}</div>
        <div id="inv-comparacao" class="w-full min-w-0 overflow-hidden"></div>
        <p class="text-xs text-slate-500 mt-1">Rentabilidade acumulada no período. CDI e IPCA: Banco Central do Brasil (atualizados uma vez por dia).</p>`)}
      ${$(`<div class="flex items-center justify-between gap-2 mb-2 flex-wrap">${w("tabela","emerald","Mês a mês")}
        <button data-act="foto" class="text-sm text-prim-700 font-semibold hover:underline">＋ Patrimônio de mês passado</button></div>
        ${a.some(u=>u.rent!=null)?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Ano</th>${_.map(u=>`<th class="text-right">${u}</th>`).join("")}<th class="text-right">Ano</th><th class="text-right">CDI</th></tr></thead>
          <tbody>${h.map(u=>{const F=Array.from({length:12},(k,q)=>c.get(`${u}-${String(q+1).padStart(2,"0")}`)),A=x().acumulada(F.filter(Boolean)),C=O(F.filter(Boolean));return`<tr><td class="font-medium">${u}</td>${F.map(k=>v(k?.rent??null)).join("")}${v(A)}<td class="num text-slate-500">${C?t.pct(C.cdi):"—"}</td></tr>`}).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">A rentabilidade aparece quando houver o patrimônio de dois meses seguidos. O app guarda o deste mês sozinho; para os anteriores, informe o patrimônio.</p>'}
        <p class="text-xs text-slate-500 mt-2">Cálculo: (patrimônio final − inicial − aportes líquidos + proventos) ÷ (patrimônio inicial + metade dos aportes). Acumulado = composto. A coluna CDI soma os mesmos meses da carteira que já têm CDI publicado.</p>`)}
      ${i.length?$(`${w("calendario","slate","Meses informados","mb-2")}<ul class="text-sm divide-y divide-slate-100">${i.map(u=>`
        <li><button data-foto="${u.id}" class="w-full flex justify-between py-1.5 hover:bg-slate-50"><span>${t.monthLong(u.id)}</span>
          <span class="tabular-nums">${t.brl(u.patrimonio)}${u.manual?` <span class="text-xs text-slate-400">aplicado ${t.brl(u.investido)}</span>`:""}</span></button></li>`).join("")}</ul>`):""}`}function Fa(a){const e=Fin.state.invRentPer||"12";let s=a.filter(n=>n.rent!=null);e!=="tudo"&&(s=s.slice(-Number(e)));const o=Fin.indices.mensal(),d=s.length?[t.addMonths(s[0].ym,-1),...s.map(n=>n.ym)]:[],l=n=>{let r=1,h=!1;return d.map((c,v)=>{if(v===0)return{ym:c,valor:0};const i=n(c,v);return i==null||h?(h=h||c!==t.currentYM(),{ym:c,valor:null}):(r*=1+i,{ym:c,valor:r-1})})};return[{label:"Carteira",color:g.aplicado,grossa:!0,valores:l((n,r)=>s[r-1].rent)},{label:"CDI",color:g.cdi,valores:l(n=>o.cdi[n]??null)},{label:"Inflação (IPCA)",color:g.ipca,tracejada:!0,valores:l(n=>o.ipca[n]??null)}]}function Ma(a,e){const s=Fin.invDiag.avaliar(a,e),o={emerald:"#0ca30c",sky:"#0ea5e9",amber:"#fab219",rose:"#d03b3b"}[s.nivel.cor],d=s.nota>=80?"Sua carteira cumpre quase todos os pontos. Mantenha a rotina de aportes e o check-up em dia.":s.nota>=60?"Boa base. Os pontos pendentes abaixo mostram onde ajustar.":"Alguns pontos importantes estão pendentes. Comece pelos de Proteção: a reserva vem antes de buscar rentabilidade.",l=n=>`<li><button data-ativo="${n.ativo.id}" class="w-full flex justify-between gap-2 py-1.5 text-sm hover:bg-slate-50 rounded text-left"><span class="font-medium">${f(n.ativo.ticker)}</span><span class="tabular-nums ${D(n.rent)}">${L(n.rent)}</span></button></li>`;return`
      ${$(`<div class="flex flex-wrap items-center gap-5">
        ${U(s.nota/100,o,`<span class="text-2xl">${s.nota}</span>`,112,11)}
        <div class="flex-1 min-w-[14rem]">
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500">Check-up da carteira</div>
          <div class="text-2xl font-semibold mt-0.5">${s.nivel.nome}</div>
          <p class="text-sm text-slate-600 mt-1">${d}</p>
        </div>
        <div class="grid grid-cols-5 gap-1 sm:gap-2 w-full lg:w-auto">${s.pilares.map(n=>`
          <a href="#pilar-${n.id}" class="flex flex-col items-center gap-1 text-center rounded-xl hover:bg-slate-50 p-1.5" title="${n.nome}">
            ${U((n.nota??0)/100,n.nota==null?"#cbd5e1":n.nota>=80?"#0ca30c":n.nota>=50?"#fab219":"#d03b3b",n.nota==null?"—":n.nota,48,5)}
            <span class="text-[10px] sm:text-[11px] text-slate-600 leading-tight break-words max-w-full">${n.nome}</span></a>`).join("")}</div>
      </div>`)}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        ${s.pilares.map(n=>`<section id="pilar-${n.id}" class="bg-white rounded-2xl shadow-sm p-4 min-w-0 inv-entra">
          <div class="flex items-center justify-between gap-2 mb-2">${w(n.icone,n.cor,n.nome)}
            <span class="text-xs text-slate-500">${n.nota==null?"sem dados":`${n.cumpridas} de ${n.cumpridas+n.pendentes} ✓`}</span></div>
          <ul class="divide-y divide-slate-100">${n.itens.map(r=>`
            <li class="py-2.5 flex gap-3">
              <span class="w-6 h-6 rounded-full grid place-items-center text-xs font-bold shrink-0 ${r.ok==null?"bg-slate-100 text-slate-400":r.ok?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-800"}" aria-label="${r.ok==null?"sem dados":r.ok?"cumpre":"pendente"}">${r.ok==null?"–":r.ok?"✓":"!"}</span>
              <span class="min-w-0 flex-1"><span class="block text-sm ${r.ok==null?"text-slate-500":"font-medium"}">${r.titulo}</span>
                <span class="block text-xs text-slate-500">${f(r.detalhe).replace(/&lt;b&gt;|&lt;\/b&gt;/g,"")}</span>
                ${r.acao&&r.ok===!1?`<button data-act="${r.acao[1]}" class="text-xs text-prim-700 font-semibold hover:underline mt-0.5">${r.acao[0]} →</button>`:""}</span>
            </li>`).join("")}</ul></section>`).join("")}
        ${$(`${w("trofeu","emerald","Destaques de desempenho","mb-2")}
          <div class="grid grid-cols-2 gap-4">
            <div><div class="text-xs font-semibold text-emerald-700 mb-1">▲ Melhores</div><ul>${s.melhores.map(l).join("")||'<li class="text-sm text-slate-400">—</li>'}</ul></div>
            <div><div class="text-xs font-semibold text-rose-700 mb-1">▼ Piores</div><ul>${s.piores.map(l).join("")||'<li class="text-sm text-slate-400">—</li>'}</ul></div>
          </div><p class="text-[11px] text-slate-500 mt-2">Rentabilidade sobre o preço médio de cada posição.</p>`)}
      </div>
      <p class="text-xs text-slate-500 px-1">O check-up usa regras gerais de educação financeira e só os dados do app. Não é recomendação de investimento.</p>`}function ka(){const a=new Map(x().ativos().map(i=>[i.id,i])),e=new Map(x().contas().map(i=>[i.id,i])),s=Fin.parsers.normalize(P.busca),o=Fin.state.invFiltroAtivo||"",d=new Set(x().contasVisiveis().map(i=>i.id)),l=x().movs().filter(i=>!(!d.has(i.conta||a.get(i.ativo)?.conta)||P.conta&&i.conta!==P.conta||P.tipo&&i.tipo!==P.tipo||o&&i.ativo!==o||s&&!Fin.parsers.normalize(`${a.get(i.ativo)?.ticker||""} ${i.obs||""} ${e.get(i.conta)?.nome||""}`).includes(s))).sort((i,m)=>(m.data||"").localeCompare(i.data||"")||(m.criadoEm||"").localeCompare(i.criadoEm||"")),n=(i,m,u)=>`<option value="${f(i)}" ${i===u?"selected":""}>${f(m)}</option>`,r={nota:"nota",i10:"Investidor 10",nomad:"extrato Nomad",b3:"extrato B3"},h=x().fluxos(),v=Array.from({length:12},(i,m)=>t.addMonths(t.currentYM(),m-11)).reduce((i,m)=>({e:i.e+(h[m]?.entra||0),v:i.v+(h[m]?.sai||0)}),{e:0,v:0});return`
      ${$(`<div class="flex items-start justify-between gap-3 flex-wrap mb-2">${w("barras","emerald","Aportes e retiradas (12 meses)")}
        ${Fin.charts.legend([{label:"Compras e aportes",color:g.ganho},{label:"Vendas e resgates",color:g.vendas}])}</div>
        <div id="inv-fluxos" class="w-full min-w-0 overflow-hidden"></div>
        <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm mt-2"><span>Entrou <b class="tabular-nums text-emerald-700">${t.brl(v.e)}</b></span><span>Saiu <b class="tabular-nums text-orange-700">${t.brl(v.v)}</b></span><span>Líquido <b class="tabular-nums">${t.brl(v.e-v.v)}</b></span></div>`)}
      ${$(`<div class="grid grid-cols-2 lg:grid-cols-4 gap-2">
        <input id="mv-busca" type="search" class="input col-span-2 lg:col-span-1" placeholder="Buscar ticker…" value="${f(P.busca)}" aria-label="Buscar">
        <select id="mv-conta" class="input" aria-label="Conta">${n("","Todas as contas",P.conta)}${x().contasVisiveis().map(i=>n(i.id,i.nome,P.conta)).join("")}</select>
        <select id="mv-tipo" class="input" aria-label="Tipo">${n("","Todos os tipos",P.tipo)}${Object.entries(x().TIPOS).map(([i,m])=>n(i,m.nome,P.tipo)).join("")}</select>
        ${o?`<button data-act="limpar-ativo" class="chip is-active">${f(a.get(o)?.ticker||"")} ✕</button>`:""}
      </div>`)}
      <p class="text-xs text-slate-500 px-1">${l.length} movimentações</p>
      ${$(l.length?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Data</th><th>Tipo</th><th>Ativo / conta</th><th class="text-right">Qtd</th><th class="text-right">Preço</th><th class="text-right">Total</th><th class="text-right">Em R$</th></tr></thead>
        <tbody>${l.slice(0,300).map(i=>{const m=a.get(i.ativo),u=e.get(i.conta),F=m?.moeda||u?.moeda||"BRL",A=x().TIPOS[i.tipo]||{nome:i.tipo,icone:""},C=Number(i.qtd)||0,k=Number(i.preco)||0,q=i.valor!=null?Number(i.valor):i.tipo==="venda"?C*k-(i.taxas||0):C*k+(i.taxas||0),V=F==="USD"?i.cambio||x().dolarAtual()||0:1,p=i.tipo==="desdobramento"||i.tipo==="grupamento",b=i.tipo==="provento"||!i.ativo;return`<tr data-mov="${i.id}" class="cursor-pointer hover:bg-emerald-50/60">
            <td class="tabular-nums">${t.date(i.data)}</td>
            <td>${A.icone} ${A.nome}${r[i.origem]?` <span class="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">${r[i.origem]}</span>`:""}</td>
            <td><span class="font-medium">${f(m?.ticker||u?.nome||"—")}</span>${m?` <span class="text-[11px] text-slate-400">${f(u?.nome||"")}</span>`:""}</td>
            <td class="num">${p?`1 → ${t.qtd(i.fator)}`:!b&&i.qtd!=null?t.qtd(i.qtd):""}</td>
            <td class="num">${!b&&i.preco!=null?t.moeda(i.preco,F):""}</td>
            <td class="num">${p?"":t.moeda(q,F)}</td>
            <td class="num">${p||F!=="USD"?"":t.brl(q*V)}</td></tr>`}).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Nenhuma movimentação com estes filtros.</p>')}`}function ja(a){const e=Fin.state.invObj||"metas",s=Fin.reserva.calcular(),o=Fin.caixinhas.lista(),d=x().metasVisiveis().map(n=>x().progressoMeta(n,a));return`
      <div class="grid grid-cols-3 gap-2 sm:gap-3">${[["metas","🎯","Metas",d.length?`${d.filter(n=>n.concluida).length} de ${d.length} concluídas`:"nenhuma ainda",d.length?d.reduce((n,r)=>n+r.pct,0)/d.length:0],["reserva","🛟","Reserva",s.janela?`${t.brl(s.atual)} de ${t.brl(s.ideal)}`:"faltam dados",s.ideal>0?s.atual/s.ideal:0],["caixinhas","🐷","Caixinhas",o.length?`${o.length} · ${t.brl(o.reduce((n,r)=>n+r.saldo,0))}`:"nenhuma ainda",o.filter(n=>n.alvo).length?o.filter(n=>n.alvo).reduce((n,r)=>n+r.pct,0)/o.filter(n=>n.alvo).length:0]].map(([n,r,h,c,v])=>`
        <button type="button" data-seg="obj" data-val="${n}" aria-pressed="${e===n}" class="kpi bg-white rounded-2xl shadow-sm p-3 text-left min-w-0 border-2 ${e===n?"border-prim-500":"border-transparent"}">
          <div class="flex items-center gap-2"><span class="text-xl" aria-hidden="true">${r}</span><span class="font-semibold text-sm truncate">${h}</span></div>
          <div class="text-[11.5px] text-slate-500 truncate mt-1 tabular-nums">${c}</div>
          <div class="mt-2">${T(v,v>=1?g.ganho:g.aplicado,"h-1.5")}</div></button>`).join("")}</div>
      ${e==="reserva"?La():e==="caixinhas"?Fin.caixinhas.html():qa(a)}`}function Ca(a){const e=a.cobertura;return e==null||!a.base?["○","bg-slate-100 text-slate-600","sem dados de despesas","#94a3b8"]:a.atual>=a.ideal?["✓","bg-emerald-50 text-emerald-800","reserva completa","#0ca30c"]:e>=3?["◐","bg-amber-50 text-amber-800","acima do mínimo (3 meses)","#fab219"]:["!","bg-rose-50 text-rose-700","abaixo do mínimo (3 meses)","#d03b3b"]}const Sa=a=>a==null?"—":`${a.toLocaleString("pt-BR",{maximumFractionDigits:1})} ${a>=.95&&a<1.05?"mês":"meses"}`;function Aa(a){if(!Fin.finance.temCasal())return"";const e=Fin.membros,s=[{id:"casal",nome:"Dos dois",av:`<span class="w-7 h-7 rounded-full grid place-items-center bg-prim-600 text-white shrink-0">${Fin.icone("usuario","w-4 h-4")}</span>`},...Fin.cofre.pessoas().map(o=>({id:o.id,nome:`Só de ${e.primeiroNome(e.porId(o.id))||o.usuario}`,av:e.avatar(e.porId(o.id),{tam:"w-7 h-7",txt:"text-[10px]"})}))];return $(`
      <div class="text-sm font-medium mb-2">De quem é esta reserva?</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="De quem é a reserva">
        ${s.map(o=>`<label class="quem-opcao"><input type="radio" name="rv-dono" value="${f(o.id)}" ${a.dono===o.id?"checked":""}><span>${o.av}<span class="truncate">${f(o.nome)}</span></span></label>`).join("")}
      </div>
      <p class="text-xs text-slate-500 mt-2">${a.dono==="casal"?"Compartilhada: custo essencial da casa inteira e o que está guardado nas contas de reserva de vocês dois.":"Individual: só a parte desta pessoa nas despesas (o que ela pagou + a parte dela nas contas dos dois) e só as contas de reserva dela."}</p>`)}function La(){const a=Fin.reserva.calcular();if(!a.janela)return $(`${w("escudo","emerald","Reserva de emergência")}
        <p class="text-sm text-slate-500 mt-1">Ainda não há meses completos de despesas para calcular o valor ideal. Lance receitas e despesas de pelo menos um mês inteiro.</p>`);const[e,s,o,d]=Ca(a),l=a.ideal>0?Math.min(1,a.atual/a.ideal):0,n=a.ideal>0?Math.min(1,a.minimo/a.ideal):0,r=a.prazo?t.monthLong(t.addMonths(t.currentYM(),a.prazo)).toLowerCase():"",h=Fin.reserva.PERFIS.map(i=>`
      <label class="flex items-start gap-3 rounded-xl border ${i.meses===a.mesesAlvo?"border-prim-500 bg-prim-50/50":"border-slate-200"} p-3 cursor-pointer">
        <input type="radio" name="rv-meses" value="${i.meses}" ${i.meses===a.mesesAlvo?"checked":""} class="accent-prim-600 mt-1">
        <span class="flex-1 min-w-0">
          <span class="block text-sm font-semibold">${i.meses} meses · ${i.nome}</span>
          <span class="block text-xs text-slate-500">${i.desc}</span>
        </span>
        <span class="text-sm font-semibold tabular-nums whitespace-nowrap">${t.brl(Math.ceil(a.base*i.meses/100)*100)}</span>
      </label>`).join(""),c={escolha:"sua escolha",essencial:"essencial",compromisso:"compromisso"},v=a.categorias.map(i=>`
      <tr class="${i.essencial?"":"text-slate-400"}">
        <td><label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" data-rv-cat="${f(i.nome)}" ${i.essencial?"checked":""} class="accent-prim-600 w-4 h-4">
          <span class="truncate max-w-[11rem]">${i.icone?`${i.icone} `:""}${f(i.nome)}</span></label></td>
        <td class="num">${t.brl(i.mediana)}</td>
        <td class="num">${t.brl(i.p75)}</td>
        <td>${i.variavel?"〰 variável":"▬ fixa"}</td>
        <td class="num">${i.pctCartao>=.05?`${Math.round(i.pctCartao*100)}%`:"—"}</td>
        <td class="text-xs">${i.motivo?c[i.motivo]:""}</td>
      </tr>`).join("");return`
      ${Aa(a)}
      ${$(`
        <div class="flex items-start gap-3 flex-wrap">
          <div class="flex-1 min-w-[14rem]">
            <div class="text-sm text-slate-500">Reserva ideal · ${a.mesesAlvo} meses (${f(a.perfil.nome.toLowerCase())})</div>
            <div class="text-[40px] leading-tight font-semibold tracking-tight tabular-nums">${t.brl(a.ideal)}</div>
            <div class="text-sm text-slate-500">${a.mesesAlvo} × <b class="text-slate-700">${t.brl(a.base)}</b> de custo essencial por mês</div>
          </div>
          <div class="text-right">
            <div class="text-sm text-slate-500">Você tem</div>
            <div class="text-2xl font-semibold tabular-nums">${t.brl(a.atual)}</div>
            <span class="pill ${s}"><span aria-hidden="true">${e}</span>${Sa(a.cobertura)} · ${o}</span>
          </div>
        </div>
        <div class="relative mt-4" aria-label="Progresso da reserva: ${Math.round(l*100)}%">
          <div class="h-3 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full barra-cresce" style="width:${l*100}%;background:${d}"></div></div>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-700" style="left:${n*100}%" aria-hidden="true"></span>
        </div>
        <div class="flex justify-between text-xs text-slate-500 mt-1">
          <span>${Math.round(l*100)}% do ideal</span>
          <span style="margin-left:${Math.max(0,n*100-30)}%">▲ mínimo (3 meses): ${t.brl(a.minimo)}</span>
          <span>falta ${t.brl(a.falta)}</span>
        </div>
        <div class="flex flex-wrap gap-2 mt-4">
          <button data-act="rv-aporte" class="btn btn-primary">＋ Guardar na reserva</button>
          <button data-act="rv-saldo" class="btn btn-ghost">Atualizar saldo</button>
          <button data-act="rv-meta" class="btn btn-ghost">🎯 ${x().metas().some(i=>i.tipo==="classes"&&i.classes?.[0]==="reserva")?"Atualizar meta":"Criar meta"}</button>
        </div>`)}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${$(`
          ${w("relogio","amber","Quanto tempo a reserva deve cobrir?")}
          <p class="text-xs text-slate-500 mt-0.5 mb-3">Quanto menos estável a renda, mais meses. Escolha o que descreve a sua situação.</p>
          <div class="space-y-2">${h}</div>`)}
        ${$(`
          ${w("alvo","orange","Plano para chegar lá")}
          ${a.sobraMediana>0?`
            <p class="text-sm text-slate-600 mt-1">Nos meses analisados sobrou, em geral, <b class="tabular-nums">${t.brl(a.sobraMediana)}</b> por mês. Guardar metade disso é um bom começo.</p>`:`
            <div class="text-sm bg-amber-50 text-amber-900 rounded-xl px-3 py-2 mt-2"><span aria-hidden="true">!</span>
              Nos meses analisados as despesas passaram da renda (em geral <b class="tabular-nums">${t.brl(a.sobraMediana)}</b> por mês).
              Antes da reserva, é preciso abrir espaço: os gastos <b>não essenciais</b> somam cerca de <b class="tabular-nums">${t.brl(a.naoEssencialMediana)}</b> por mês — reduzir parte deles é o caminho mais rápido.</div>`}
          <label class="field mt-3"><span>Quanto vou guardar por mês (R$)</span>
            <input id="rv-aporte" class="input tabular-nums" inputmode="decimal" value="${a.aporte?t.decimalInput(a.aporte):""}" placeholder="${a.sugerido?t.decimalInput(a.sugerido):"0,00"}"></label>
          <p class="text-sm mt-3" id="rv-prazo">${a.falta<=0?'<span class="text-emerald-800">✓ Reserva completa. Agora é manter: reponha sempre que usar.</span>':a.prazo?`Guardando <b class="tabular-nums">${t.brl(a.aporte)}</b> por mês, você chega lá em <b>${a.prazo} ${a.prazo===1?"mês":"meses"}</b> (${r}).${a.prazo>36?' <span class="text-amber-800">Prazo longo: comece pelo mínimo de 3 meses.</span>':""}`:"Informe quanto pretende guardar por mês para ver o prazo."}</p>
          <p class="text-xs text-slate-500 mt-3"><b>Onde guardar:</b> aplicações de <b>baixo risco</b> e <b>resgate no mesmo dia</b>, separadas da conta do dia a dia — rendendo pelo menos perto da Selic/CDI. Rentabilidade alta não é o objetivo; ter o dinheiro na hora é.</p>`)}
      </div>

      ${$(`
        ${w("lista","blue",`Como chegamos em ${t.brl(a.base)} por mês`)}
        <dl class="text-sm grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 mt-2 tabular-nums">
          <dt>Custo essencial do mês <span class="text-slate-500">(percentil 75 de ${a.janela} ${a.janela===1?"mês":"meses"})</span></dt><dd class="text-right">${t.brl(a.p75)}</dd>
          <dt>+ Parcelas já assumidas <span class="text-slate-500">(média dos próximos 6 meses, fora do essencial)</span></dt><dd class="text-right">${t.brl(a.compromissos)}</dd>
          <dt class="font-semibold border-t border-slate-200 pt-1">= Custo essencial por mês</dt><dd class="font-semibold border-t border-slate-200 pt-1 text-right">${t.brl(a.base)}</dd>
        </dl>
        <p class="text-xs text-slate-500 mt-2">Para comparar: média ${t.brl(a.media)} · mediana ${t.brl(a.mediana)} do essencial; gasto total médio ${t.brl(a.totalMedia)}.</p>
        <div class="flex items-start justify-between gap-3 flex-wrap mt-4 mb-2">
          <h4 class="text-sm font-semibold">Gastos por mês</h4>
          ${Fin.charts.legend([{label:"Essencial",color:"#2a78d6"},{label:"Não essencial",color:"#c3c2b7"}])}
        </div>
        <div id="rv-grafico" class="w-full min-w-0 overflow-hidden"></div>
        <details class="mt-3">
          <summary class="text-xs text-slate-500 flex items-center gap-1"><span class="chev">▸</span> Por que esse método</summary>
          <ul class="text-xs text-slate-600 mt-2 space-y-1.5 list-disc pl-5">
            <li><b>Só o essencial:</b> numa emergência (perda de renda, doença) você corta o supérfluo. Conta o que não dá para cortar: moradia, mercado, saúde, educação, contas da casa e dívidas já contratadas. A classificação vem das suas categorias; ajuste na lista abaixo.</li>
            <li><b>Cartão pela categoria de cada compra:</b> a fatura mistura mercado com lazer e varia muito. O app separa cada compra pela categoria e só soma as essenciais. Juros, IOF e multa do cartão ficam de fora.</li>
            <li><b>Percentil 75 em vez da média:</b> gasto variável oscila. O percentil 75 é o valor que cobre 3 de cada 4 meses observados — mais seguro que a média, sem ser puxado por um mês fora da curva.</li>
            <li><b>Só meses completos:</b> entram os meses fechados com receitas e despesas lançadas por inteiro (até 12). Meses só com compras do cartão ou lançados pela metade ficam de fora.</li>
            <li><b>Parcelas já assumidas:</b> compras parceladas não essenciais continuam chegando mesmo numa emergência — entram pela média dos próximos 6 meses.</li>
            <li><b>Meses de cobertura:</b> 3 a 12 conforme a estabilidade da renda; 6 meses para renda estável é a recomendação mais comum de educadores e planejadores financeiros.</li>
          </ul>
        </details>`)}

      ${$(`
        ${w("etiqueta","amber","O que entra no custo essencial")}
        <p class="text-xs text-slate-500 mt-0.5 mb-2">Marque o que você continuaria pagando numa emergência. Valores por mês nos ${a.janela} meses analisados.</p>
        <div class="table-wrap -mx-4 px-4">
          <table>
            <thead><tr><th>Categoria</th><th class="text-right">Mediana</th><th class="text-right">Percentil 75</th><th>Tipo</th><th class="text-right">No cartão</th><th>Origem</th></tr></thead>
            <tbody>${v}</tbody>
          </table>
        </div>
        ${Object.keys(a.cfg.essenciais||{}).length?'<button data-act="rv-padrao" class="text-xs text-prim-700 font-medium hover:underline mt-2">Voltar à classificação das categorias</button>':""}`)}`}function qa(a){const e=x().metasVisiveis().map(l=>x().progressoMeta(l,a)).sort((l,n)=>l.concluida-n.concluida||n.pct-l.pct),s=Fin.finance.temCasal(),o=l=>{if(!s)return"";const n=x().donoMeta(l);return n==="casal"?'<span class="text-[11px] px-1.5 py-0.5 rounded-full bg-prim-50 text-prim-800 shrink-0">dos dois</span>':`<span class="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">de ${f(Fin.membros.primeiroNome(Fin.membros.porId(n)))}</span>`},d={patrimonio:"alta",classes:"pizza",proventos:"planta",conta:"banco"};return`
      <div class="flex items-center justify-between px-1">${w("alvo","orange","Metas")}
        <button data-act="nova-meta" class="btn btn-primary !py-1.5">＋ Meta</button></div>
      ${e.length?`<div class="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">${e.map(l=>`
        <button data-meta="${l.meta.id}" class="kpi block w-full text-left bg-white rounded-2xl shadow-sm p-4 min-w-0 inv-entra">
          <div class="flex items-center gap-3">${Fin.icones.badge(d[l.meta.tipo]||"alvo",l.concluida?"emerald":"blue","w-9 h-9","w-5 h-5")}
            <span class="font-semibold truncate flex-1">${f(l.meta.nome)}</span>${o(l.meta)}
            <span class="text-sm font-semibold ${l.concluida?"text-emerald-700":""}">${l.concluida?"✓ ":""}${t.pct(l.pct)}</span></div>
          <div class="mt-3">${T(l.pct,l.concluida?g.ganho:g.aplicado,"h-2.5")}</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-xs tabular-nums">
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">${l.meta.tipo==="proventos"?"Média/mês":"Atual"}</span><b>${t.brl(l.atual)}</b></div>
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">Faltam</span><b>${t.brl(l.falta)}</b></div>
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">Aporte/mês</span><b>${l.meta.aporteMensal?t.brl(l.meta.aporteMensal):"—"}</b></div>
            <div class="rounded-lg bg-prim-50 px-2 py-1.5"><span class="block text-slate-500">${l.conclusao?"Chega em":"Objetivo"}</span><b>${l.conclusao?t.monthShort(l.conclusao):t.brl(l.alvo)}</b></div>
          </div>
        </button>`).join("")}</div>`:$('<p class="text-sm text-slate-500">Nenhuma meta ainda. Ex.: patrimônio de R$ 15 mil, R$ 100/mês de proventos, R$ 6 mil no exterior.</p>')}`}function Pa(){return`<div class="space-y-4">
      ${$(`<div class="text-4xl" aria-hidden="true">🌱</div>
        <h2 class="text-xl font-semibold mt-2">Seus investimentos junto com o orçamento</h2>
        <p class="text-sm text-slate-600 mt-2">Patrimônio, proventos, rentabilidade comparada ao CDI, check-up da carteira e objetivos — e os aportes conferidos com os Lançamentos (sem contar como despesa).</p>
        <ul class="text-sm text-slate-600 mt-3 space-y-1 list-disc pl-5">
          <li><b>Corretoras</b> (ex.: Rico em reais, Nomad em dólar): ativos com quantidade, preço médio e preço atual.</li>
          <li><b>Contas por saldo</b> (reserva de emergência, previdência, CDB): você informa aportes, resgates e o saldo.</li>
          <li>O dólar é atualizado sozinho; o custo em dólar usa a PTAX do dia da compra.</li>
        </ul>
        <div class="flex flex-wrap gap-2 mt-4">
          <button data-act="importar" class="btn btn-primary">📥 Importar (extrato da B3, Investidor 10, Nomad)</button>
          <button data-act="comecar" class="btn btn-ghost">Começar com Rico, Nomad e Reserva</button>
          <button data-act="nova-conta" class="btn btn-ghost">Criar outra conta</button>
          <button data-act="nova-caixinha" class="btn btn-ghost">🐷 Criar uma caixinha</button>
        </div>`)}
    </div>`}function Q(a){return["reserva","caixinhas","metas"].includes(a)?(Fin.state.invObj=a,"objetivos"):J.some(([e])=>e===a)?a:"resumo"}function N(a,e,s){e();const o=new ResizeObserver(()=>requestAnimationFrame(e));o.observe(a),s.addEventListener("abort",()=>o.disconnect())}function Ra(a,{signal:e}){if(!x().temDados()){a.innerHTML=Pa(),a.addEventListener("click",p=>{const b=p.target.closest("[data-act]")?.dataset.act;b==="comecar"&&(x().criarContasPadrao(),Fin.ui.toast("Contas criadas: Rico, Nomad e Reserva de emergência."),Fin.router.refresh()),b==="nova-conta"&&j().conta(),b==="nova-caixinha"&&(Fin.state.invAba="objetivos",Fin.state.invObj="caixinhas",Fin.caixinhas.nova()),b==="importar"&&Fin.importarInv.abrir()},{signal:e});return}x().garantirCategoria();const s=location.hash.match(/[?&]aba=(\w+)/);s&&(Fin.state.invAba=s[1],history.replaceState(null,"","#/investimentos"));const o=Q(Fin.state.invAba||"resumo");Fin.state.invAba=o;const d=x().resumo();x().salvarFoto(d);const l=x().historico(d),n={resumo:()=>na(d,l),ativos:()=>pa(d),proventos:()=>$a(d),patrimonio:()=>ga(d),rent:()=>ya(l),checkup:()=>Ma(d,l),movs:ka,objetivos:()=>ja(d)}[o];if(a.innerHTML=`<div class="space-y-4">${oa(o)}${n()}</div>`,a.querySelector(".inv-aba[aria-current]")?.scrollIntoView({block:"nearest",inline:"nearest"}),Fin.charts.ligarRosca(a),["resumo","rent","checkup"].includes(o)&&l.length){const p=JSON.stringify(Fin.indices.mensal());Fin.indices.atualizar(t.addMonths(l[0].ym,-1)).then(b=>{e.aborted||JSON.stringify(b)===p||document.querySelector("#modal-root .modal-panel")||Fin.router.refresh()}).catch(b=>console.warn("[índices]",b))}const r=a.querySelector("#inv-evolucao");if(r){const p=r.dataset.meses,S=(p==="tudo"?l:l.slice(-Number(p))).map(y=>({ym:y.ym,aplicado:Math.max(0,Math.min(y.aplicado,y.patrimonio??y.aplicado)),ganho:y.patrimonio!=null?Math.max(0,y.patrimonio-y.aplicado):null,saldo:y.patrimonio,extra:y.patrimonio!=null&&y.patrimonio<y.aplicado?`Perda: ${t.brl(y.patrimonio-y.aplicado)}`:y.rent!=null?`Rentabilidade do mês: ${L(y.rent)}`:""}));N(r,()=>Fin.charts.columns(r,S.length?S:[{ym:t.currentYM(),aplicado:0,ganho:0}],{stacked:!0,totalLabel:"Patrimônio",label:"Evolução do patrimônio",series:[{key:"aplicado",label:"Valor aplicado",color:g.aplicado},{key:"ganho",label:"Ganho de capital",color:g.ganho}]}),e)}const h=a.querySelector("#inv-proventos");if(h){const p=t.currentYM(),b=Array.from({length:12},(S,y)=>{const I=t.addMonths(p,y-11);return{ym:I,valor:d.proventos.porMes[I]||0}});N(h,()=>Fin.charts.columns(h,b,{label:"Proventos por mês",series:[{key:"valor",label:"Recebido",color:g.proventos}]}),e)}const c=a.querySelector("#inv-comparacao");c&&N(c,()=>Fin.charts.linhas(c,Fa(l),{label:"Carteira comparada ao CDI e à inflação"}),e);const v=a.querySelector("#inv-fluxos");if(v){const p=x().fluxos(),b=Array.from({length:12},(S,y)=>{const I=t.addMonths(t.currentYM(),y-11);return{ym:I,entra:p[I]?.entra||0,sai:p[I]?.sai||0}});N(v,()=>Fin.charts.columns(v,b,{label:"Aportes e retiradas por mês",series:[{key:"entra",label:"Compras e aportes",color:g.ganho},{key:"sai",label:"Vendas e resgates",color:g.vendas}]}),e)}const i=a.querySelector("#rv-grafico");if(i){const p=Fin.reserva.calcular();N(i,()=>Fin.charts.columns(i,p.meses.map(b=>({ym:b.ym,essencial:b.essencial,outros:b.outros,saldo:b.total})),{stacked:!0,totalLabel:"Total",label:"Gastos essenciais e não essenciais por mês",series:[{key:"essencial",label:"Essencial",color:"#2a78d6"},{key:"outros",label:"Não essencial",color:"#c3c2b7"}]}),e)}a.querySelectorAll('input[name="rv-dono"]').forEach(p=>p.addEventListener("change",b=>{Fin.reserva.salvar({dono:b.target.value}),Fin.router.refresh()})),a.querySelectorAll('input[name="rv-meses"]').forEach(p=>p.addEventListener("change",b=>{Fin.reserva.salvar({meses:Number(b.target.value)}),Fin.router.refresh()})),a.querySelector("#rv-aporte")?.addEventListener("change",p=>{const b=Fin.parsers.toNumber(p.target.value);Fin.reserva.salvar({aporteMensal:b>0?b:null}),Fin.router.refresh()}),a.querySelectorAll("[data-rv-cat]").forEach(p=>p.addEventListener("change",b=>{const S={...Fin.reserva.config().essenciais||{}};S[b.target.dataset.rvCat]=b.target.checked,Fin.reserva.salvar({essenciais:S}),Fin.router.refresh()})),a.querySelectorAll("details[data-classe]").forEach(p=>p.addEventListener("toggle",()=>{Fin.state.invClasses={...Fin.state.invClasses||{},[p.dataset.classe]:p.open}})),a.querySelector("details[data-sim]")?.addEventListener("toggle",p=>{Fin.state.invSimAberto=p.target.open});const m=a.querySelector("#sim-valor");if(m){const p=a.querySelector("#sim-resultado"),b=()=>{Fin.state.invSimValor=m.value,p.innerHTML=ba(Fin.parsers.toNumber(m.value)||0)};m.addEventListener("input",b),b()}a.querySelector("#mv-busca")?.addEventListener("input",p=>{P.busca=p.target.value;const b=p.target.selectionStart;Fin.router.refresh();const S=document.getElementById("mv-busca");S?.focus(),S?.setSelectionRange(b,b)}),a.querySelector("#mv-conta")?.addEventListener("change",p=>{P.conta=p.target.value,Fin.router.refresh()}),a.querySelector("#mv-tipo")?.addEventListener("change",p=>{P.tipo=p.target.value,Fin.router.refresh()});const u={pv:"invPvVisao","pat-per":"invPatPer","pat-visao":"invPatVisao","rent-per":"invRentPer",obj:"invObj"};a.addEventListener("click",p=>{const b=p.target,S=b.closest("[data-cx]");if(S)return Fin.caixinhas.agir(S.dataset.cx,S.dataset.cxId);const y=b.closest("[data-seg]");if(y)return Fin.state[u[y.dataset.seg]]=y.dataset.val,Fin.router.refresh();const I=b.closest("[data-aba]");if(I)return Fin.state.invAba=Q(I.dataset.aba),I.dataset.obj&&(Fin.state.invObj=I.dataset.obj),Fin.router.refresh(),window.scrollTo({top:0,behavior:"smooth"});const W=b.closest('a[href^="#pilar-"]');if(W)return p.preventDefault(),a.querySelector(W.getAttribute("href"))?.scrollIntoView({behavior:"smooth",block:"start"});const X=b.closest("[data-ativo]");if(X)return j().ativo(X.dataset.ativo);const Z=b.closest("[data-mov]");if(Z)return j().mov({id:Z.dataset.mov});const K=b.closest("[data-conta]");if(K)return j().conta(K.dataset.conta);const aa=b.closest("[data-conta-saldo]");if(aa)return j().mov({conta:aa.dataset.contaSaldo,tipo:"saldo"});const ta=b.closest("[data-meta]");if(ta)return j().meta(ta.dataset.meta);const ea=b.closest("[data-foto]");if(ea)return j().foto(ea.dataset.foto);const M=b.closest("[data-act]")?.dataset.act;if(M)if(M==="novo-mov")j().mov();else if(M==="novo-provento")j().mov({tipo:"provento",conta:x().contas().find(E=>E.tipo==="corretora")?.id});else if(M==="precos")j().precos();else if(M==="importar")Fin.importarInv.abrir();else if(M==="ajuda")Fin.pages.educacao.ajuda(o==="objetivos"&&Fin.state.invObj==="reserva"?"reserva":"investimentos");else if(M==="chaves")j().cotacoes();else if(M==="carga")j().carga();else if(M==="nova-conta")j().conta();else if(M==="nova-meta")j().meta();else if(M==="alocacao")j().alocacao();else if(M==="foto")j().foto();else if(M==="ir-reserva")Fin.state.invAba="objetivos",Fin.state.invObj="reserva",Fin.router.refresh();else if(M==="todas-classes"){const E=[...a.querySelectorAll("details[data-classe]")],Ia=E.some(G=>!G.open);E.forEach(G=>{G.open=Ia})}else if(M==="limpar-ativo")Fin.state.invFiltroAtivo=null,Fin.router.refresh();else if(M==="dolar")Fin.plano.pode("cotacoes")||Fin.plano.usarHoje("dolar")?A(!0):Fin.plano.avisar("cotacoes");else if(M==="rv-aporte")j().mov({conta:Fin.reserva.garantirConta().id,tipo:"aporte"});else if(M==="rv-saldo")j().mov({conta:Fin.reserva.garantirConta().id,tipo:"saldo"});else if(M==="rv-meta"){Fin.reserva.garantirConta();const E=Fin.reserva.calcular();Fin.reserva.salvarMeta(E),Fin.ui.toast(`Meta “Reserva de emergência”: ${t.brl(E.ideal)}.`),Fin.router.refresh()}else M==="rv-padrao"&&(Fin.reserva.salvar({essenciais:{}}),Fin.router.refresh())},{signal:e});const F=d.abertas.some(p=>p.moeda==="USD");async function A(p=!1){const b=Fin.cotacoes.dolar()?.valor;try{const S=await Fin.cotacoes.atualizarDolar();if(e.aborted)return;const y=a.querySelector("[data-dolar]");y&&(y.innerHTML=Y()),p&&Fin.ui.toast(`Dólar: ${t.brl(S.valor)}`),F&&b!==S.valor&&!document.querySelector("#modal-root .modal-panel")&&Fin.router.refresh()}catch{p&&Fin.ui.toast("Não consegui atualizar o dólar (sem internet?).","error")}}const C=Fin.cotacoes.dolar(),k=Fin.plano.pode("cotacoes");k&&(!C||Date.now()-new Date(C.buscadoEm||C.em)>6e4)&&A();const q=Fin.storage.prefs().cotacoesUltima;k&&Fin.cotacoes.temChaves()&&(!q||Date.now()-new Date(q)>30*60*1e3)&&Fin.cotacoes.atualizarPrecos().then(p=>{e.aborted||!p.atualizados||(document.querySelector("#modal-root .modal-panel")||Fin.router.refresh(),p.falhas.length&&console.warn("[cotações]",p.falhas))}).catch(p=>console.warn("[cotações]",p));const V=setInterval(()=>{k&&document.visibilityState==="visible"&&A()},6e4);e.addEventListener("abort",()=>clearInterval(V))}return{title:"Investimentos",render:Ra}})();
