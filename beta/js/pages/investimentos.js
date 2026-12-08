/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.investimentos=(()=>{const t=Fin.fmt,x=t.esc,f=()=>Fin.inv,A=()=>Fin.forms.inv,W=[["resumo","Visão geral","casa"],["ativos","Ativos","maleta"],["proventos","Proventos","moedas"],["patrimonio","Patrimônio","pizza"],["rent","Rentabilidade","linha"],["checkup","Check-up","bussola"],["radar","Radar","lupa"],["movs","Histórico","lista"],["objetivos","Objetivos","alvo"]],Ba=[["metas","Metas"],["reserva","Reserva"],["caixinhas","Caixinhas"]],y={aplicado:"#2a78d6",ganho:"#0ca30c",proventos:"#0ca30c",cdi:"#f59e0b",ipca:"#94a3b8",vendas:"#eb6834"},T={acao:"#2a78d6",fii:"#10a37f","etf-br":"#6d5dd3",bdr:"#0ea5e9",stock:"#f59e0b",reit:"#eb6834",etf:"#8b5cf6",cripto:"#eab308","renda-fixa":"#14b8a6",tesouro:"#0f766e",reserva:"#22c55e",previdencia:"#64748b",caixinha:"#ec4899",outro:"#94a3b8"},_=["#2a78d6","#10a37f","#f59e0b","#8b5cf6","#eb6834","#0ea5e9","#ec4899","#14b8a6","#eab308","#6d5dd3","#64748b","#22c55e"],J=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],P={conta:"",tipo:"",busca:""},F=(a,e,s,n="")=>Fin.icones.titulo(a,e,s,{tag:"h3",cls:n}),$=(a,e="")=>`<section class="bg-white rounded-2xl shadow-sm p-4 min-w-0 ${e}">${a}</section>`,D=a=>a>0?"text-emerald-700":a<0?"text-rose-700":"text-slate-600",I=a=>a==null?"—":`${a>0?"▲ ":a<0?"▼ ":""}${t.pct(Math.abs(a))}`,V=(a,e,s)=>`<div class="inv-sub" role="group">${s.map(([n,c])=>`<button type="button" data-seg="${a}" data-val="${n}" aria-pressed="${e===n}">${c}</button>`).join("")}</div>`;function E({ic:a,cor:e,rot:s,valor:n,sub:c="",cls:r="",aba:l=""}){const i=l?"button":"div";return`<${i} ${l?`type="button" data-aba="${l}"`:""} class="kpi inv-entra bg-white rounded-2xl shadow-sm p-3.5 min-w-0 text-left w-full">
      <div class="flex items-center gap-2">${Fin.icones.badge(a,e,"w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500 leading-tight">${s}</span></div>
      <div class="text-lg font-semibold tabular-nums truncate mt-2 ${r}">${n}</div>
      <div class="text-[11.5px] text-slate-500 truncate">${c}</div></${i}>`}const O=(a,e,s="h-2")=>`<div class="${s} bg-slate-100 rounded-full overflow-hidden" aria-hidden="true"><div class="h-full rounded-full barra-cresce" style="width:${Math.max(0,Math.min(1,a))*100}%;background:${e}"></div></div>`;function H(a,e,s,n=64,c=7){const r=(n-c)/2,l=2*Math.PI*r;return`<span class="relative inline-grid place-items-center shrink-0" style="width:${n}px;height:${n}px">
      <svg width="${n}" height="${n}" style="transform:rotate(-90deg)" aria-hidden="true">
        <circle cx="${n/2}" cy="${n/2}" r="${r}" fill="none" stroke-width="${c}" class="anel-fundo"/>
        <circle cx="${n/2}" cy="${n/2}" r="${r}" fill="none" stroke="${e}" stroke-width="${c}" stroke-linecap="round"
          stroke-dasharray="${l}" stroke-dashoffset="${l*(1-Math.max(0,Math.min(1,a)))}" class="nota-anel"/>
      </svg><span class="absolute text-sm font-semibold tabular-nums">${s}</span></span>`}function na(a,e){if(a==null||e==null||e<=0)return"";const s=a/e,n=a>=e;return`<span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-medium ${n?"bg-emerald-50 text-emerald-800":"bg-amber-50 text-amber-800"}">
      <span aria-hidden="true">${n?"▲":"▼"}</span>${Math.round(s*100)}% do CDI</span>`}function U(a){const e=Fin.indices.mensal().cdi,s=a.filter(n=>n.rent!=null&&e[n.ym]!=null);return s.length?{rent:f().acumulada(s),cdi:Fin.indices.acumulado("cdi",s.map(n=>n.ym)),ate:s[s.length-1].ym}:null}function Z(){const a=Fin.cotacoes.dolar();return`<button type="button" data-act="dolar" class="inline-flex items-center gap-2 bg-white rounded-full shadow-sm px-3 py-1.5 text-sm" title="Atualizar dólar">
      <span aria-hidden="true">💵</span><span class="tabular-nums">US$ 1 = <b>${a?t.brl(a.valor):"—"}</b></span>
      <span class="text-xs text-slate-400" data-dolar-idade>${a?Fin.cotacoes.idade(a.em):"sem cotação"}</span><span aria-hidden="true" class="text-slate-400">↻</span></button>`}function la(a){return`
      ${Fin.ui.filtroPessoa()}
      <div class="flex flex-wrap items-center gap-2">
        <div class="mr-auto hidden md:block">${Fin.icones.titulo("alta","emerald","Investimentos",{cls:"text-xl",tam:"w-9 h-9",ic:"w-5 h-5"})}</div>
        <span data-dolar class="mr-auto md:mr-0">${Z()}</span>
        <button data-act="ajuda" class="btn btn-ghost !py-1.5 !px-2.5 bg-white shadow-sm min-h-[40px]" aria-label="Guias: o que são ações, FIIs, renda fixa e reserva" title="Guias rápidos">${Fin.icone("livro","w-4 h-4")}<span class="font-bold">?</span></button>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <button data-act="novo-mov" class="btn btn-primary min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("mais","w-4 h-4")} Lançar</button>
        <button data-act="importar" class="btn btn-ghost bg-white shadow-sm min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("upload","w-4 h-4")} Importar</button>
        <button data-act="precos" class="btn btn-ghost bg-white shadow-sm min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("etiqueta","w-4 h-4")} Preços</button>
      </div>
      <nav class="inv-abas" aria-label="Seções de investimentos">
        ${W.map(([e,s,n])=>`<button type="button" data-aba="${e}" class="inv-aba" ${a===e?'aria-current="page"':""}><span class="inv-aba-ic">${Fin.icone(n,"w-4 h-4")}</span>${s}</button>`).join("")}
      </nav>`}function ra(a,e){const s=f().acumulada(e.slice(-12)),n=U(e.slice(-12)),c=a.abertas.filter(i=>i.rent!=null),r=c.filter(i=>i.rent>0).length,l=a.proventos;return`
      ${a.semCotacao?`<p class="text-sm bg-amber-50 text-amber-900 rounded-xl px-3 py-2"><span aria-hidden="true">!</span> ${a.semCotacao} ativo(s) sem preço — usando o preço médio. <button data-act="precos" class="underline font-medium">Atualizar preços</button></p>`:""}
      ${!Fin.cotacoes.temChaves()&&a.abertas.length?'<p class="text-sm bg-sky-50 text-sky-900 rounded-xl px-3 py-2"><span aria-hidden="true">ⓘ</span> Preços informados à mão. <button data-act="chaves" class="underline font-medium">Ligar cotações automáticas</button> (brapi para B3, Finnhub para EUA).</p>':""}
      <div class="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
        ${ia(a,e,s)}
        <div class="grid grid-cols-2 gap-3">
          ${E({ic:"trofeu",cor:"emerald",rot:"Lucro total",valor:t.brl(a.lucro),cls:D(a.lucro),sub:`capital ${t.brl(a.ganho)} · proventos ${t.brl(l.total)}`})}
          ${E({ic:"planta",cor:"amber",rot:"Renda passiva (12 meses)",valor:t.brl(l.doze),sub:`≈ ${t.brl(l.mediaMensal)} por mês`,aba:"proventos"})}
          ${E({ic:"linha",cor:"blue",rot:"Rentabilidade 12 meses",valor:s!=null?I(s):"—",cls:D(s),sub:n&&n.cdi>0?`${Math.round(n.rent/n.cdi*100)}% do CDI (até ${t.monthShort(n.ate)})`:"compare em Rentabilidade",aba:"rent"})}
          ${E({ic:"pulso",cor:"violet",rot:"Posições no lucro",valor:c.length?`${r} de ${c.length}`:"—",sub:c.length?`${Math.round(r/c.length*100)}% dos ativos`:"sem ativos com preço",aba:"ativos"})}
        </div>
      </div>
      ${ca(a,e)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4 items-start">
        ${$(`<div class="flex items-start justify-between gap-3 flex-wrap mb-2">${F("alta","emerald","Evolução do patrimônio")}
          ${Fin.charts.legend([{label:"Aplicado",color:y.aplicado},{label:"Ganho",color:y.ganho}])}</div>
          <div id="inv-evolucao" data-meses="12" class="w-full min-w-0 overflow-hidden"></div>
          <button data-aba="patrimonio" class="text-xs text-prim-700 font-medium hover:underline mt-1">Ver patrimônio completo →</button>`)}
        ${$(`<div class="flex items-center justify-between mb-3">${F("pizza","violet","Onde está seu dinheiro")}
          <button data-aba="patrimonio" class="text-xs text-prim-700 font-medium hover:underline">Detalhar</button></div>
          ${da(a)}`)}
      </div>
      ${ma(a)}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${$(pa(a))}
        ${$(ua(f().conferenciaAportes(Fin.state.mes)))}
      </div>`}function ia(a,e,s){const n=i=>i>0?"text-emerald-200":i<0?"text-rose-200":"",c=e.slice(-12).map(i=>i.patrimonio).filter(i=>i!=null);let r="";if(c.length>1){const i=Math.max(...c),h=Math.min(...c),d=300,v=54,o=c.map((m,u)=>`${(u/(c.length-1)*d).toFixed(1)},${(v-4-(m-h)/(i-h||1)*(v-8)).toFixed(1)}`);r=`<svg viewBox="0 0 ${d} ${v}" preserveAspectRatio="none" class="w-full h-12 mt-2" aria-hidden="true">
        <path d="M0,${v}L${o.join("L")}L${d},${v}Z" fill="rgb(255 255 255 / 0.12)"/>
        <path d="M${o.join("L")}" fill="none" stroke="rgb(255 255 255 / 0.85)" stroke-width="2" vector-effect="non-scaling-stroke" class="linha-anim" pathLength="1"/></svg>`}const l=[...e].reverse().find(i=>i.rent!=null);return`
      <section class="hero-topo text-white rounded-3xl shadow-sm p-4 sm:p-5 min-w-0 flex flex-col">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="text-[12px] font-semibold uppercase tracking-wider text-white/75">Patrimônio investido</div>
            <div class="text-[2.3rem] leading-tight font-semibold tracking-tight tabular-nums mt-0.5">${t.brl(a.patrimonio)}</div>
          </div>
          <span class="w-11 h-11 rounded-2xl bg-white/15 grid place-items-center shrink-0" aria-hidden="true">${Fin.icone("alta","w-6 h-6")}</span>
        </div>
        <div class="flex flex-wrap gap-1.5 mt-1.5">
          <span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[12.5px] font-medium ${n(a.variacao)}">${I(a.variacao)} sobre o aplicado</span>
          ${s!=null?`<span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[12.5px] font-medium ${n(s)}">12 meses ${I(s)}</span>`:""}
        </div>
        ${r}
        <div class="grid grid-cols-2 gap-2 mt-auto pt-3 text-[12.5px]">
          <div class="rounded-xl bg-white/[.08] px-3 py-2"><span class="block text-white/70">Você aplicou</span><b class="tabular-nums">${t.brl(a.investido)}</b></div>
          <div class="rounded-xl bg-white/[.08] px-3 py-2"><span class="block text-white/70">Neste mês</span><b class="tabular-nums ${n(l?.rent)}">${l?I(l.rent):"—"}</b></div>
        </div>
      </section>`}function ca(a,e){const s=[],n=a.proventos,c=Fin.reserva.calcular();if(n.mediaMensal>0&&c.base>0){const d=n.mediaMensal/c.base;s.push(["planta","amber",`Sua renda passiva já paga <b>${t.pct(d)}</b> do seu custo essencial do mês.`,d<1?`Faltam ${t.brl(c.base-n.mediaMensal)}/mês para a carteira pagar o essencial sozinha.`:"A carteira já paga o essencial. 🎉","proventos"])}const r=n.aReceber[0];r&&s.push(["calendario","sky",`Próximo provento: <b>${x(r.ativo?.ticker||"—")}</b> em ${t.date(r.data).slice(0,5)}.`,`${t.brl(r.valor)} · ${n.aReceber.length} pagamento(s) a receber somam ${t.brl(n.totalAReceber)}.`,"proventos"]);const l=f().alocacao(a).filter(d=>d.ideal!=null),i=l.map(d=>({...d,gap:d.ideal-d.atual})).sort((d,v)=>v.gap-d.gap)[0];i&&i.gap>=.03?s.push(["alvo","orange",`<b>${x(i.classe.nome)}</b> está ${Math.round(i.gap*100)} pontos abaixo do seu ideal.`,"Um bom destino para o próximo aporte. Use o simulador em Ativos.","ativos"]):!l.length&&a.abertas.length&&s.push(["alvo","orange","Defina quanto quer ter em cada tipo de investimento.","Com o % ideal, o app diz para onde mandar o próximo aporte.","act:alocacao"]);const h=Fin.invDiag.avaliar(a,e);return s.push(["bussola",h.nivel.cor==="emerald"?"emerald":h.nivel.cor==="rose"?"rose":h.nivel.cor==="amber"?"amber":"sky",`Check-up da carteira: <b>${h.nota}/100</b> — ${h.nivel.nome.toLowerCase()}.`,`${h.pilares.reduce((d,v)=>d+v.pendentes,0)} ponto(s) para melhorar.`,"checkup"]),s.length?`<div class="flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-3 overflow-x-auto sm:overflow-visible -mx-1 px-1 pb-1 sm:pb-0 snap-x snap-mandatory" style="scrollbar-width:none">${s.slice(0,4).map(([d,v,o,m,u])=>`
      <button type="button" ${u.startsWith("act:")?`data-act="${u.slice(4)}"`:`data-aba="${u}"`} class="kpi inv-entra bg-white rounded-2xl shadow-sm p-3.5 text-left flex gap-3 min-w-[82%] sm:min-w-0 snap-start">
        ${Fin.icones.badge(d,v,"w-9 h-9","w-5 h-5")}
        <span class="min-w-0"><span class="block text-sm leading-snug">${o}</span><span class="block text-xs text-slate-500 mt-0.5">${m}</span></span>
      </button>`).join("")}</div>`:""}function da(a,e){const s=f().alocacao(a).filter(n=>n.valor>.005);return s.length?Fin.charts.rosca(s.map(n=>({label:n.classe.nome,icone:n.classe.icone,valor:n.valor,cor:T[n.classe.id]||"#94a3b8"})),{tam:e,label:"Patrimônio por tipo de investimento",centro:{rotulo:"Patrimônio",valor:t.brl(a.patrimonio)}}):'<p class="text-sm text-slate-500">Sem ativos ainda.</p>'}function ma(a){const e=[],s=Fin.reserva.calcular();s.janela&&s.ideal>0&&e.push({nome:"Reserva de emergência",ic:"🛟",p:s.atual/s.ideal,sub:`${t.brl(s.atual)} de ${t.brl(s.ideal)}`,sub2:"reserva"});for(const c of Fin.caixinhas.lista().filter(r=>r.alvo).slice(0,3))e.push({nome:c.conta.nome,ic:c.conta.icone||"🐷",p:c.pct,sub:`${t.brl(c.saldo)} de ${t.brl(c.alvo)}`,sub2:"caixinhas"});for(const c of f().metasVisiveis().map(r=>f().progressoMeta(r,a)).filter(r=>!r.concluida).slice(0,3))e.push({nome:c.meta.nome,ic:"🎯",p:c.pct,sub:c.conclusao?`chega em ${t.monthShort(c.conclusao)}`:`faltam ${t.brl(c.falta)}`,sub2:"metas"});const n=`<div class="flex items-center justify-between px-1 mb-2">${F("alvo","orange","Seus objetivos")}
      <button data-aba="objetivos" class="text-sm text-prim-700 font-medium hover:underline">Ver todos →</button></div>`;return e.length?`<section>${n}<div class="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1" style="scrollbar-width:thin">${e.slice(0,6).map(c=>`
      <button type="button" data-aba="objetivos" data-obj="${c.sub2}" class="kpi bg-white rounded-2xl shadow-sm p-3 flex items-center gap-3 min-w-[15rem] text-left">
        ${H(c.p,c.p>=1?y.ganho:y.aplicado,`${Math.round(Math.min(1,c.p)*100)}%`,56,6)}
        <span class="min-w-0"><span class="block text-sm font-medium truncate"><span aria-hidden="true">${c.ic}</span> ${x(c.nome)}</span>
        <span class="block text-xs text-slate-500 truncate tabular-nums">${c.sub}</span></span></button>`).join("")}</div></section>`:`<section>${n}${$(`<div class="flex flex-wrap items-center gap-3"><span class="text-3xl" aria-hidden="true">🎯</span>
        <p class="text-sm text-slate-600 flex-1 min-w-[12rem]">Dê um destino ao seu dinheiro: uma meta de patrimônio, uma caixinha para a viagem ou a reserva de emergência.</p>
        <button data-act="nova-meta" class="btn btn-ghost">＋ Meta</button><button data-cx="nova" class="btn btn-ghost">🐷 Caixinha</button></div>`)}</section>`}function pa(a){const e=f().contasVisiveis(),s=a.patrimonio||1,n=Fin.finance.temCasal(),c=r=>{if(!n)return"";const l=f().donoDe(r);if(l==="casal")return`<span class="autor-mini rounded-full grid place-items-center bg-prim-600 text-white shrink-0" title="Conta dos dois">${Fin.icone("usuario","w-2.5 h-2.5")}</span>`;const i=Fin.membros.porId(l);return`<span class="inline-flex shrink-0" title="Conta de ${x(Fin.membros.nome(i)||i.usuario)}">${Fin.membros.avatar(i,{tam:"autor-mini",txt:""})}</span>`};return`
      <div class="flex items-center justify-between mb-2">${F("banco","sky","Por conta")}
        <button data-act="nova-conta" class="text-sm text-prim-700 font-medium hover:underline">＋ Conta</button></div>
      <ul class="divide-y divide-slate-100">${e.map(r=>`
        <li><button data-conta="${r.id}" class="w-full flex items-center gap-2 py-2 text-left text-sm hover:bg-slate-50 rounded">
          <span aria-hidden="true">${r.icone||"🏦"}</span>${c(r)}<span class="flex-1 truncate">${x(r.nome)}
            <span class="text-xs text-slate-400">${r.tipo==="saldo"?"saldo":r.moeda==="USD"?"US$":"R$"}</span></span>
          <span class="tabular-nums">${t.brl(a.porConta[r.id]||0)}</span>
          <span class="text-xs text-slate-400 w-12 text-right">${t.pct((a.porConta[r.id]||0)/s)}</span>
        </button></li>`).join("")}</ul>`}function ua(a){const e=Math.abs(a.diferenca)<.01;return`
      ${F("cofrinho","emerald",`Aportes de ${t.monthShort(Fin.state.mes)}`,"mb-1")}
      <p class="text-xs text-slate-500 mb-2">Conferência: Lançamentos (categorias de investimento) × carteira.</p>
      <dl class="text-sm grid grid-cols-[1fr_auto] gap-y-1 tabular-nums">
        <dt class="text-slate-500">Lançado nos Lançamentos</dt><dd>${t.brl(a.lancado)}</dd>
        <dt class="text-slate-500">Registrado na carteira</dt><dd>${t.brl(a.registrado)}</dd>
        <dt class="font-medium">Diferença</dt><dd class="font-medium ${e?"text-emerald-700":"text-amber-800"}">${e?"✓ ":"! "}${t.brl(a.diferenca)}</dd>
      </dl>
      <p class="text-xs text-slate-500 mt-2">${a.lancamentos.length} lançamento(s) de aporte · compras ${t.brl(a.entra)} · vendas/resgates ${t.brl(a.sai)}</p>`}function ba(a){const e=a.patrimonio||1,s=f().config("alocacao")?.ideal||{},n=new Map;for(const m of a.abertas){const u=n.get(m.classe)||[];u.push({tipo:"ativo",p:m}),n.set(m.classe,u)}for(const m of a.contasSaldo){const u=n.get(m.classe)||[];u.push({tipo:"saldo",c:m}),n.set(m.classe,u)}const c=a.posicoes.filter(m=>m.qtd===0&&m.ops>0);if(!n.size)return $(`<div class="text-4xl" aria-hidden="true">🌱</div><p class="text-sm text-slate-600 mt-2">Nenhum ativo ainda. Lance uma <b>compra</b>, importe o <b>extrato da B3</b> ou cole sua <b>posição atual</b> (ticker, quantidade e preço médio).</p>
        <div class="flex flex-wrap gap-2 mt-3"><button data-act="importar" class="btn btn-primary">📥 Importar</button><button data-act="carga" class="btn btn-ghost">Colar posição</button>
        <button data-act="novo-mov" class="btn btn-ghost">＋ Lançar</button></div>`);const r=a.abertas.filter(m=>m.rent!=null).sort((m,u)=>u.rent-m.rent),l=r[0],i=r.length>1?r[r.length-1]:null,h=r.filter(m=>m.rent>0).length,d=f().alocacao(a).filter(m=>m.ideal!=null).map(m=>({...m,gap:m.ideal-m.atual})).sort((m,u)=>u.gap-m.gap),v=f().CLASSES.map(m=>m.id),o=[...n.entries()].sort((m,u)=>v.indexOf(m[0])-v.indexOf(u[0])).map(([m,u])=>{const k=f().classe(m),L=u.reduce((C,p)=>C+(p.p?p.p.valor:p.c.valor),0),R=u.reduce((C,p)=>C+(p.p?p.p.custoBRL:Math.max(0,p.c.investido)),0),S=R>0?(L-R)/R:null,q=s[m]?s[m]/100:null,N=Fin.state.invClasses||{};return u.sort((C,p)=>(p.p?.valor??p.c.valor)-(C.p?.valor??C.c.valor)),`
        <details class="inv-acc bg-white rounded-2xl shadow-sm min-w-0 overflow-hidden inv-entra" data-classe="${m}" ${N[m]!==!1?"open":""}>
          <summary class="px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="inv-acc-chev text-slate-400" aria-hidden="true">▸</span>
            <span class="w-9 h-9 rounded-xl grid place-items-center text-lg shrink-0" style="background:${T[m]||"#94a3b8"}1f" aria-hidden="true">${k.icone}</span>
            <span class="mr-auto min-w-0"><span class="block font-semibold">${x(k.nome)}</span><span class="block text-xs text-slate-500">${u.length} ${u.length===1?"item":"itens"}</span></span>
            <span class="text-right"><span class="block text-[11px] text-slate-500">Valor</span><span class="block text-sm font-semibold tabular-nums">${t.brl(L)}</span></span>
            <span class="text-right"><span class="block text-[11px] text-slate-500">Rentab.</span><span class="block text-sm font-medium tabular-nums ${D(S)}">${I(S)}</span></span>
            <span class="w-full sm:w-36"><span class="flex justify-between text-[11px] text-slate-500"><span>${t.pct(L/e)}</span><span>${q!=null?`ideal ${t.pct(q)}`:"sem ideal"}</span></span>
              <span class="relative block mt-1">${O(L/e,T[m]||y.aplicado,"h-1.5")}${q!=null?`<span class="absolute -top-0.5 -bottom-0.5 w-0.5 bg-slate-700" style="left:${Math.min(100,q*100)}%"></span>`:""}</span></span>
          </summary>
          <div class="hidden md:block table-wrap border-t border-slate-100">
            <table class="w-full">
              <thead><tr><th>Ativo</th><th class="text-right">Qtd</th><th class="text-right">Preço médio</th><th class="text-right">Preço atual</th><th class="text-right">Valor</th><th class="text-right">Rentab.</th><th class="text-right">% carteira</th></tr></thead>
              <tbody>${u.map(C=>C.p?fa(C.p,e):ha(C.c,e)).join("")}</tbody>
            </table>
          </div>
          <ul class="md:hidden divide-y divide-slate-100 border-t border-slate-100">${u.map(C=>C.p?$a(C.p,e):ga(C.c,e)).join("")}</ul>
        </details>`}).join("");return`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${E({ic:"trofeu",cor:"emerald",rot:"Melhor posição",valor:l?x(l.ativo.ticker):"—",sub:l?`${I(l.rent)} · ${t.brl(l.valor)}`:""})}
        ${E({ic:"alerta",cor:"rose",rot:"Pior posição",valor:i?x(i.ativo.ticker):"—",sub:i?`${I(i.rent)} · ${t.brl(i.valor)}`:""})}
        <div class="kpi bg-white rounded-2xl shadow-sm p-3.5 min-w-0">
          <div class="flex items-center gap-2">${Fin.icones.badge("pulso","violet","w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500">No lucro</span></div>
          <div class="text-lg font-semibold tabular-nums mt-2">${h} de ${r.length}</div>
          <div class="flex h-1.5 rounded-full overflow-hidden mt-1.5 bg-rose-200" aria-hidden="true"><div class="barra-cresce bg-emerald-500" style="width:${r.length?h/r.length*100:0}%"></div></div>
          <div class="flex justify-between text-[11px] mt-1"><span class="text-emerald-700">▲ ${h} lucro</span><span class="text-rose-700">▼ ${r.length-h} prejuízo</span></div>
        </div>
        ${E({ic:"alvo",cor:"orange",rot:"Próximo aporte",valor:d[0]&&d[0].gap>.005?x(d[0].classe.nome):d.length?"No alvo ✓":"Defina o ideal",sub:d[0]&&d[0].gap>.005?`${Math.round(d[0].gap*100)} pontos abaixo do ideal`:"simulador logo abaixo"})}
      </div>
      ${va(d)}
      <div class="flex flex-wrap items-center gap-3 text-sm px-1">
        <span class="text-slate-500 mr-auto">${a.abertas.length} ${a.abertas.length===1?"ativo":"ativos"} · ${a.contasSaldo.length} ${a.contasSaldo.length===1?"conta":"contas"} por saldo</span>
        <button data-act="todas-classes" class="text-prim-700 font-semibold hover:underline">Abrir/fechar tudo</button>
        <button data-act="carga" class="text-prim-700 font-semibold hover:underline">📥 Colar posição</button>
      </div>
      ${o}
      ${c.length?`<details class="bg-white rounded-2xl shadow-sm p-4"><summary class="cursor-pointer text-sm font-medium">Posições encerradas (${c.length})</summary>
        <ul class="mt-2 text-sm divide-y divide-slate-100">${c.map(m=>`<li><button data-ativo="${m.ativo.id}" class="w-full flex justify-between gap-2 py-1.5 hover:bg-slate-50 text-left">
          <span>${x(m.ativo.ticker)} <span class="text-xs text-slate-400">${x(m.conta?.nome||"")}</span></span>
          <span class="tabular-nums text-right ${D(m.realizado)}">realizado ${t.brl(m.realizado)} · proventos ${t.brl(m.proventos)}</span></button></li>`).join("")}</ul></details>`:""}`}function va(a){return a.length?`<details class="inv-acc bg-white rounded-2xl shadow-sm min-w-0" ${Fin.state.invSimAberto?"open":""} data-sim>
      <summary class="px-4 py-3 flex items-center gap-3">${Fin.icones.badge("planta","emerald","w-9 h-9","w-5 h-5")}
        <span class="flex-1 min-w-0"><span class="block font-semibold">Para onde vai o próximo aporte?</span><span class="block text-xs text-slate-500">Digite o valor: o app divide pelo seu % ideal.</span></span>
        <span class="inv-acc-chev text-slate-400" aria-hidden="true">▸</span></summary>
      <div class="px-4 pb-4 border-t border-slate-100 pt-3 space-y-3">
        <label class="field max-w-xs"><span>Vou investir (R$)</span><input id="sim-valor" class="input tabular-nums" inputmode="decimal" placeholder="1.000,00" value="${x(Fin.state.invSimValor||"")}"></label>
        <div id="sim-resultado" class="text-sm"></div>
        <p class="text-[11px] text-slate-500">Conta só o rebalanceamento pelo seu % ideal. Não é recomendação de investimento: a escolha dos ativos é sua.</p>
      </div></details>`:$(`<div class="flex flex-wrap items-center gap-3">${Fin.icones.badge("planta","emerald","w-10 h-10","w-5 h-5")}
        <p class="text-sm text-slate-600 flex-1 min-w-[12rem]"><b>Simulador de aporte:</b> diga quanto quer ter em cada tipo de investimento e o app mostra para onde mandar cada real do próximo aporte.</p>
        <button data-act="alocacao" class="btn btn-ghost">Definir % ideal</button></div>`)}function xa(a){const e=f().resumo(),s=f().alocacao(e).filter(i=>i.ideal!=null),n=e.patrimonio+a,c=s.map(i=>({a:i,falta:Math.max(0,i.ideal*n-i.valor)})),r=c.reduce((i,h)=>i+h.falta,0);return a>0?`<ul class="space-y-2.5">${c.map(i=>({...i,vai:r>0?i.falta/r*Math.min(a,r)+(a>r?(a-r)*i.a.ideal:0):a*i.a.ideal})).filter(i=>i.vai>=.5).sort((i,h)=>h.vai-i.vai).map(i=>`<li>
      <div class="flex items-center gap-2"><span class="flex-1 truncate">${i.a.classe.icone} ${x(i.a.classe.nome)}</span><b class="tabular-nums">${t.brl(i.vai)}</b><span class="text-xs text-slate-500 w-10 text-right">${Math.round(i.vai/a*100)}%</span></div>
      <div class="mt-1">${O(i.vai/a,T[i.a.classe.id]||y.aplicado,"h-1.5")}</div></li>`).join("")}</ul>`:'<p class="text-slate-500">Informe um valor para ver a divisão.</p>'}function fa(a,e){const s=a.ativo;return`<tr data-ativo="${s.id}" class="cursor-pointer hover:bg-emerald-50/60">
      <td><div class="font-medium">${x(s.ticker)}</div><div class="text-[11px] text-slate-400">${x(a.conta?.nome||"")}${s.nome?` · ${x(s.nome)}`:""}</div></td>
      <td class="num">${t.qtd(a.qtd)}</td>
      <td class="num">${t.moeda(a.pm,a.moeda)}</td>
      <td class="num">${a.semCotacao?'<span class="text-amber-800">! sem preço</span>':`${t.moeda(s.preco,a.moeda)}<div class="text-[11px] text-slate-400">${t.date(s.precoEm).slice(0,5)}</div>`}</td>
      <td class="num font-medium">${t.brl(a.valor)}${a.moeda==="USD"?`<div class="text-[11px] text-slate-400">${t.moeda(a.valorMoeda,"USD")}</div>`:""}</td>
      <td class="num ${D(a.rent)}">${I(a.rent)}</td>
      <td class="num text-slate-500">${t.pct(a.valor/e)}</td>
    </tr>`}function ha(a,e){return`<tr data-conta-saldo="${a.conta.id}" class="cursor-pointer hover:bg-emerald-50/60">
      <td><div class="font-medium">${a.conta.icone||"🏦"} ${x(a.conta.nome)}</div><div class="text-[11px] text-slate-400">${a.ultimoSaldo?`saldo em ${t.date(a.ultimoSaldo)}`:"aportes − resgates"}</div></td>
      <td class="num">—</td><td class="num text-slate-500">aplicado<br>${t.brl(a.investido)}</td><td class="num">—</td>
      <td class="num font-medium">${t.brl(a.valor)}</td>
      <td class="num ${D(a.rent)}">${I(a.rent)}</td>
      <td class="num text-slate-500">${t.pct(a.valor/e)}</td>
    </tr>`}function $a(a,e){const s=a.ativo;return`<li><button data-ativo="${s.id}" class="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50">
      <span class="min-w-0 flex-1"><span class="block font-medium">${x(s.ticker)} <span class="text-[11px] text-slate-400 font-normal">${t.pct(a.valor/e)}</span></span>
        <span class="block text-[11.5px] text-slate-500 truncate">${t.qtd(a.qtd)} × ${t.moeda(a.pm,a.moeda)} · ${a.semCotacao?'<span class="text-amber-800">sem preço</span>':`hoje ${t.moeda(s.preco,a.moeda)}`}</span></span>
      <span class="text-right shrink-0"><span class="block text-sm font-semibold tabular-nums">${t.brl(a.valor)}</span><span class="block text-xs tabular-nums ${D(a.rent)}">${I(a.rent)}</span></span></button></li>`}function ga(a,e){return`<li><button data-conta-saldo="${a.conta.id}" class="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50">
      <span class="min-w-0 flex-1"><span class="block font-medium truncate">${a.conta.icone||"🏦"} ${x(a.conta.nome)} <span class="text-[11px] text-slate-400 font-normal">${t.pct(a.valor/e)}</span></span>
        <span class="block text-[11.5px] text-slate-500">aplicado ${t.brl(a.investido)}</span></span>
      <span class="text-right shrink-0"><span class="block text-sm font-semibold tabular-nums">${t.brl(a.valor)}</span><span class="block text-xs tabular-nums ${D(a.rent)}">${I(a.rent)}</span></span></button></li>`}function wa(a){const e=a.proventos,s=f().metas().find(d=>d.tipo==="proventos"),n=Fin.reserva.calcular(),c=Fin.state.invPvVisao||"mensal",r=[...new Set(Object.keys(e.porMes).map(d=>d.slice(0,4)))].sort().reverse(),l=Math.max(0,...Object.values(e.porMes)),i=d=>d?`<td class="num" style="background:rgba(12,163,12,${(.06+d/(l||1)*.34).toFixed(2)})">${t.brl(d).replace("R$","").trim()}</td>`:'<td class="num text-slate-300">—</td>',h=d=>Object.entries(e.porMes).filter(([v])=>v.startsWith(d)).reduce((v,[,o])=>v+o,0);return`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${E({ic:"moedas",cor:"emerald",rot:"Total recebido",valor:t.brl(e.total),sub:"desde o início"})}
        ${E({ic:"planta",cor:"amber",rot:"Últimos 12 meses",valor:t.brl(e.doze),sub:`média ${t.brl(e.mediaMensal)}/mês`})}
        ${E({ic:"calendario",cor:"sky",rot:`Em ${t.monthShort(t.currentYM())}`,valor:t.brl(e.mes),sub:"recebido neste mês"})}
        ${E({ic:"relogio",cor:"violet",rot:"A receber",valor:t.brl(e.totalAReceber),sub:`${e.aReceber.length} pagamento(s) anunciado(s)`})}
      </div>
      ${$(`<div class="flex flex-wrap items-center gap-4">
        ${H(s?e.mediaMensal/(s.alvo||1):n.base?e.mediaMensal/n.base:0,y.proventos,s?`${Math.round(Math.min(1,e.mediaMensal/(s.alvo||1))*100)}%`:n.base?`${Math.round(Math.min(1,e.mediaMensal/n.base)*100)}%`:"—",72,8)}
        <div class="flex-1 min-w-[14rem]">
          <div class="font-semibold">${s?`Meta de renda passiva: ${t.brl(s.alvo)}/mês`:"Rumo à independência"}</div>
          <p class="text-sm text-slate-600">${s?`Você recebe em média <b>${t.brl(e.mediaMensal)}</b> por mês${e.mediaMensal<s.alvo?`; faltam <b>${t.brl(s.alvo-e.mediaMensal)}</b>.`:". Meta alcançada! 🎉"}`:n.base?`A média de <b>${t.brl(e.mediaMensal)}</b> por mês paga ${t.pct(e.mediaMensal/n.base)} do seu custo essencial (${t.brl(n.base)}).`:`Média de <b>${t.brl(e.mediaMensal)}</b> por mês nos últimos 12 meses.`}</p>
        </div>
        ${s?"":'<button data-act="nova-meta" class="btn btn-ghost">🎯 Criar meta de renda</button>'}</div>`)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-4 items-start">
        ${$(`<div class="flex items-center justify-between gap-3 flex-wrap mb-3">${F("barras","emerald","Proventos recebidos")}${V("pv",c,[["mensal","12 meses"],["anual","Por ano"]])}</div>
          ${c==="anual"?r.length?`<ul class="space-y-2.5">${r.map(d=>{const v=h(d),o=Math.max(...r.map(h))||1;return`<li class="text-sm"><div class="flex justify-between"><span class="font-medium">${d}</span><span class="tabular-nums">${t.brl(v)}</span></div><div class="mt-1">${O(v/o,y.proventos,"h-2.5")}</div></li>`}).join("")}</ul>`:'<p class="text-sm text-slate-500">Nenhum provento ainda.</p>':'<div id="inv-proventos" class="w-full min-w-0 overflow-hidden"></div>'}`)}
        <div class="space-y-4 min-w-0">${$(`${F("calendario","sky","Próximos pagamentos","mb-3")}
          ${e.aReceber.length?`<ol class="relative border-l-2 border-slate-100 ml-2 space-y-3">${e.aReceber.slice(0,8).map(d=>`
            <li class="pl-4 relative"><span class="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-sky-500 ring-4 ring-white" aria-hidden="true"></span>
              <button data-mov="${d.mov.id}" class="w-full flex justify-between gap-2 text-left text-sm hover:underline"><span><b>${x(d.ativo?.ticker||"—")}</b> <span class="text-slate-500">${t.date(d.data)}</span></span><span class="tabular-nums">${t.brl(d.valor)}</span></button></li>`).join("")}</ol>`:'<p class="text-sm text-slate-500">Nenhum pagamento anunciado. Quando a empresa anunciar, lance o provento com a data de pagamento futura.</p>'}`)}
        ${$(`${F("trofeu","amber","Quem mais paga (12 meses)","mb-3")}${e.porAtivo.length?Fin.charts.hbars(e.porAtivo.slice(0,6)):'<p class="text-sm text-slate-500">Nenhum provento nos últimos 12 meses.</p>'}`)}</div>
      </div>
        ${$(`${F("tabela","slate","Mês a mês","mb-2")}${r.length?`<div class="table-wrap"><table class="w-full text-xs"><thead><tr><th>Ano</th>${J.map(d=>`<th class="text-right">${d}</th>`).join("")}<th class="text-right">Total</th></tr></thead>
          <tbody>${r.map(d=>`<tr><td class="font-medium">${d}</td>${J.map((v,o)=>i(e.porMes[`${d}-${String(o+1).padStart(2,"0")}`])).join("")}<td class="num font-semibold">${t.brl(h(d))}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Sem dados.</p>'}`)}
      ${$(`<div class="flex items-center justify-between mb-2">${F("lista","slate","Meus proventos")}
        <button data-act="novo-provento" class="text-sm text-prim-700 font-semibold hover:underline">＋ Provento</button></div>
        ${e.lista.length?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Data</th><th>Ativo</th><th>Tipo</th><th class="text-right">Valor</th><th class="text-right">Em R$</th><th>Situação</th></tr></thead>
        <tbody>${e.lista.slice(0,60).map(d=>`<tr data-mov="${d.mov.id}" class="cursor-pointer hover:bg-emerald-50/60">
          <td class="tabular-nums">${t.date(d.data)}</td><td class="font-medium">${x(d.ativo?.ticker||"—")}</td>
          <td>${x({dividendo:"Dividendo",jcp:"JCP",rendimento:"Rendimento",outro:"Outro"}[d.mov.subtipo]||"Provento")}</td>
          <td class="num">${t.moeda(d.valorMoeda,d.moeda)}</td><td class="num">${t.brl(d.valor)}</td>
          <td>${d.futuro?'<span class="text-sky-700">○ A receber</span>':'<span class="text-emerald-700">✓ Recebido</span>'}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Nenhum provento registrado. Use “＋ Provento” ou importe o extrato da B3.</p>'}`)}`}function ya(a){const e=Fin.state.invPatPer||"12",s=Fin.state.invPatVisao||"classe",n=a.patrimonio||0;let c;if(s==="ativo"){const l=[...a.abertas.map(d=>({label:d.ativo.ticker,valor:d.valor*d.peso})),...a.contasSaldo.map(d=>({label:d.conta.nome,valor:d.valor*d.peso}))].filter(d=>d.valor>.005).sort((d,v)=>v.valor-d.valor),i=l.slice(0,11),h=l.slice(11).reduce((d,v)=>d+v.valor,0);c=[...i,...h>0?[{label:`Outros (${l.length-11})`,valor:h}]:[]].map((d,v)=>({...d,cor:_[v%_.length]}))}else s==="conta"?c=f().contasVisiveis().map((l,i)=>({label:l.nome,icone:l.icone||"🏦",valor:a.porConta[l.id]||0,cor:_[i%_.length]})).filter(l=>l.valor>.005).sort((l,i)=>i.valor-l.valor):c=f().alocacao(a).filter(l=>l.valor>.005).map(l=>({label:l.classe.nome,icone:l.classe.icone,valor:l.valor,cor:T[l.classe.id]||"#94a3b8"}));const r=n?a.exterior/n:0;return`
      ${$(`<div class="flex items-center justify-between gap-3 flex-wrap mb-2">${F("alta","emerald","Evolução do patrimônio")}
        ${V("pat-per",e,[["12","12 meses"],["24","2 anos"],["tudo","Tudo"]])}</div>
        <div class="mb-2">${Fin.charts.legend([{label:"Valor aplicado",color:y.aplicado},{label:"Ganho de capital",color:y.ganho}])}</div>
        <div id="inv-evolucao" data-meses="${e}" class="w-full min-w-0 overflow-hidden"></div>
        <p class="text-xs text-slate-400 mt-1">Meses sem patrimônio registrado mostram só o aplicado · <button data-act="foto" class="text-prim-700 font-medium hover:underline">informar mês passado</button></p>`)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-4 items-start">
        ${$(`<div class="flex items-center justify-between gap-3 flex-wrap mb-3">${F("pizza","violet","Composição")}
          ${V("pat-visao",s,[["classe","Tipo"],["ativo","Ativo"],["conta","Conta"]])}</div>
          ${c.length?Fin.charts.rosca(c,{tam:190,label:"Composição do patrimônio",centro:{rotulo:"Patrimônio",valor:t.brl(n)}}):'<p class="text-sm text-slate-500">Sem dados.</p>'}`)}
        <div class="space-y-4">
          ${$(`${F("globo","sky","Brasil × exterior","mb-3")}
            <div class="flex h-3 rounded-full overflow-hidden" aria-hidden="true"><div class="barra-cresce" style="width:${(1-r)*100}%;background:#10a37f"></div><div style="width:${r*100}%;background:#2a78d6"></div></div>
            <div class="flex justify-between text-sm mt-2"><span><span class="inline-block w-2.5 h-2.5 rounded-full mr-1" style="background:#10a37f"></span>Brasil <b class="tabular-nums">${t.pct(1-r)}</b></span>
              <span><span class="inline-block w-2.5 h-2.5 rounded-full mr-1" style="background:#2a78d6"></span>Exterior <b class="tabular-nums">${t.pct(r)}</b></span></div>
            <p class="text-xs text-slate-500 mt-1">Exterior: stocks, REITs e ETFs internacionais (${t.brl(a.exterior)}).</p>`)}
          ${$(`<div class="flex items-center justify-between mb-3">${F("alvo","orange","Atual × ideal")}
            <button data-act="alocacao" class="text-sm text-prim-700 font-medium hover:underline">Definir % ideal</button></div>${Fa(f().alocacao(a))}`)}
        </div>
      </div>`}function Fa(a){return a.length?`<ul class="space-y-3">${a.map(e=>{const s=e.ideal!=null?e.atual-e.ideal:null,n=s!=null&&Math.abs(s)>=.05?`<span class="text-amber-800">${s>0?"▲ acima":"▼ abaixo"} do ideal</span>`:s!=null?'<span class="text-emerald-700">✓ no alvo</span>':"";return`<li class="text-sm">
        <div class="flex items-center gap-2"><span class="truncate flex-1">${e.classe.icone} ${x(e.classe.nome)}</span>
          <span class="tabular-nums">${t.brl(e.valor)}</span></div>
        <div class="relative mt-1">${O(e.atual,T[e.classe.id]||y.aplicado,"h-2.5")}
          ${e.ideal!=null?`<span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-800" style="left:${Math.min(100,e.ideal*100)}%"></span>`:""}</div>
        <div class="flex justify-between text-xs text-slate-500 mt-0.5"><span>${t.pct(e.atual)}${e.ideal!=null?` / ideal ${t.pct(e.ideal)}`:""}</span>${n}</div>
      </li>`}).join("")}</ul>`:'<p class="text-sm text-slate-500">Sem ativos ainda.</p>'}function ka(a){const e=f().acumulada(a.slice(-12)),s=f().acumulada(a),n=[...a].reverse().find(u=>u.rent!=null),c=U(a),r=U(a.slice(-12)),l=n?U([n]):null,i=Fin.state.invRentPer||"12",h=[...new Set(a.map(u=>u.ym.slice(0,4)))].sort().reverse(),d=new Map(a.map(u=>[u.ym,u])),v=u=>{if(u==null)return'<td class="num text-slate-300">—</td>';const k=Math.min(1,Math.abs(u)/.06);return`<td class="num" style="background:${u>=0?`rgba(12,163,12,${.08+k*.3})`:`rgba(208,59,59,${.08+k*.3})`}">${u<0?"−":""}${t.pct(Math.abs(u))}</td>`},o=Fin.storage.list("invHist").filter(u=>u.informado&&!u.fonte).sort((u,k)=>k.id.localeCompare(u.id)),m=(u,k,L,R,S,q)=>`<div class="kpi bg-white rounded-2xl shadow-sm p-3.5 min-w-0">
      <div class="flex items-center gap-2">${Fin.icones.badge(u,k,"w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500">${L}</span></div>
      <div class="text-xl font-semibold tabular-nums mt-2 ${D(R)}">${R!=null?I(R):"—"}</div>
      <div class="flex flex-wrap items-center gap-1.5 mt-1">${S?`${na(S.rent,S.cdi)}<span class="text-[11.5px] text-slate-500">até ${t.monthShort(S.ate)}: ${t.pct(S.rent)} × CDI ${t.pct(S.cdi)}</span>`:`<span class="text-[11.5px] text-slate-500">${q}</span>`}</div></div>`;return`
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        ${m("trofeu","emerald","Desde o início",s,c,"acumulada")}
        ${m("calendario","blue","Últimos 12 meses",e,r,"composta mês a mês")}
        ${m("relogio","violet",n?`Último mês (${t.monthShort(n.ym)})`:"Último mês",n?.rent??null,l,"CDI do mês ainda não publicado")}
      </div>
      ${$(`<div class="flex items-center justify-between gap-3 flex-wrap mb-2">${F("linha","blue","Sua carteira × CDI × inflação")}
        ${V("rent-per",i,[["12","12 meses"],["24","2 anos"],["tudo","Tudo"]])}</div>
        <div class="mb-2">${Fin.charts.legend([{label:"Carteira",color:y.aplicado},{label:"CDI",color:y.cdi},{label:"Inflação (IPCA)",color:y.ipca}])}</div>
        <div id="inv-comparacao" class="w-full min-w-0 overflow-hidden"></div>
        <p class="text-xs text-slate-500 mt-1">Rentabilidade acumulada no período. CDI e IPCA: Banco Central do Brasil (atualizados uma vez por dia).</p>`)}
      ${$(`<div class="flex items-center justify-between gap-2 mb-2 flex-wrap">${F("tabela","emerald","Mês a mês")}
        <button data-act="foto" class="text-sm text-prim-700 font-semibold hover:underline">＋ Patrimônio de mês passado</button></div>
        ${a.some(u=>u.rent!=null)?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Ano</th>${J.map(u=>`<th class="text-right">${u}</th>`).join("")}<th class="text-right">Ano</th><th class="text-right">CDI</th></tr></thead>
          <tbody>${h.map(u=>{const k=Array.from({length:12},(S,q)=>d.get(`${u}-${String(q+1).padStart(2,"0")}`)),L=f().acumulada(k.filter(Boolean)),R=U(k.filter(Boolean));return`<tr><td class="font-medium">${u}</td>${k.map(S=>v(S?.rent??null)).join("")}${v(L)}<td class="num text-slate-500">${R?t.pct(R.cdi):"—"}</td></tr>`}).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">A rentabilidade aparece quando houver o patrimônio de dois meses seguidos. O app guarda o deste mês sozinho; para os anteriores, informe o patrimônio.</p>'}
        <p class="text-xs text-slate-500 mt-2">Cálculo: (patrimônio final − inicial − aportes líquidos + proventos) ÷ (patrimônio inicial + metade dos aportes). Acumulado = composto. A coluna CDI soma os mesmos meses da carteira que já têm CDI publicado.</p>`)}
      ${o.length?$(`${F("calendario","slate","Meses informados","mb-2")}<ul class="text-sm divide-y divide-slate-100">${o.map(u=>`
        <li><button data-foto="${u.id}" class="w-full flex justify-between py-1.5 hover:bg-slate-50"><span>${t.monthLong(u.id)}</span>
          <span class="tabular-nums">${t.brl(u.patrimonio)}${u.manual?` <span class="text-xs text-slate-400">aplicado ${t.brl(u.investido)}</span>`:""}</span></button></li>`).join("")}</ul>`):""}`}function Ma(a){const e=Fin.state.invRentPer||"12";let s=a.filter(l=>l.rent!=null);e!=="tudo"&&(s=s.slice(-Number(e)));const n=Fin.indices.mensal(),c=s.length?[t.addMonths(s[0].ym,-1),...s.map(l=>l.ym)]:[],r=l=>{let i=1,h=!1;return c.map((d,v)=>{if(v===0)return{ym:d,valor:0};const o=l(d,v);return o==null||h?(h=h||d!==t.currentYM(),{ym:d,valor:null}):(i*=1+o,{ym:d,valor:i-1})})};return[{label:"Carteira",color:y.aplicado,grossa:!0,valores:r((l,i)=>s[i-1].rent)},{label:"CDI",color:y.cdi,valores:r(l=>n.cdi[l]??null)},{label:"Inflação (IPCA)",color:y.ipca,tracejada:!0,valores:r(l=>n.ipca[l]??null)}]}function ja(a,e){const s=Fin.invDiag.avaliar(a,e),n={emerald:"#0ca30c",sky:"#0ea5e9",amber:"#fab219",rose:"#d03b3b"}[s.nivel.cor],c=s.nota>=80?"Sua carteira cumpre quase todos os pontos. Mantenha a rotina de aportes e o check-up em dia.":s.nota>=60?"Boa base. Os pontos pendentes abaixo mostram onde ajustar.":"Alguns pontos importantes estão pendentes. Comece pelos de Proteção: a reserva vem antes de buscar rentabilidade.",r=l=>`<li><button data-ativo="${l.ativo.id}" class="w-full flex justify-between gap-2 py-1.5 text-sm hover:bg-slate-50 rounded text-left"><span class="font-medium">${x(l.ativo.ticker)}</span><span class="tabular-nums ${D(l.rent)}">${I(l.rent)}</span></button></li>`;return`
      ${$(`<div class="flex flex-wrap items-center gap-5">
        ${H(s.nota/100,n,`<span class="text-2xl">${s.nota}</span>`,112,11)}
        <div class="flex-1 min-w-[14rem]">
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500">Check-up da carteira</div>
          <div class="text-2xl font-semibold mt-0.5">${s.nivel.nome}</div>
          <p class="text-sm text-slate-600 mt-1">${c}</p>
        </div>
        <div class="grid grid-cols-5 gap-1 sm:gap-2 w-full lg:w-auto">${s.pilares.map(l=>`
          <a href="#pilar-${l.id}" class="flex flex-col items-center gap-1 text-center rounded-xl hover:bg-slate-50 p-1.5" title="${l.nome}">
            ${H((l.nota??0)/100,l.nota==null?"#cbd5e1":l.nota>=80?"#0ca30c":l.nota>=50?"#fab219":"#d03b3b",l.nota==null?"—":l.nota,48,5)}
            <span class="text-[10px] sm:text-[11px] text-slate-600 leading-tight break-words max-w-full">${l.nome}</span></a>`).join("")}</div>
      </div>`)}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        ${s.pilares.map(l=>`<section id="pilar-${l.id}" class="bg-white rounded-2xl shadow-sm p-4 min-w-0 inv-entra">
          <div class="flex items-center justify-between gap-2 mb-2">${F(l.icone,l.cor,l.nome)}
            <span class="text-xs text-slate-500">${l.nota==null?"sem dados":`${l.cumpridas} de ${l.cumpridas+l.pendentes} ✓`}</span></div>
          <ul class="divide-y divide-slate-100">${l.itens.map(i=>`
            <li class="py-2.5 flex gap-3">
              <span class="w-6 h-6 rounded-full grid place-items-center text-xs font-bold shrink-0 ${i.ok==null?"bg-slate-100 text-slate-400":i.ok?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-800"}" aria-label="${i.ok==null?"sem dados":i.ok?"cumpre":"pendente"}">${i.ok==null?"–":i.ok?"✓":"!"}</span>
              <span class="min-w-0 flex-1"><span class="block text-sm ${i.ok==null?"text-slate-500":"font-medium"}">${i.titulo}</span>
                <span class="block text-xs text-slate-500">${x(i.detalhe).replace(/&lt;b&gt;|&lt;\/b&gt;/g,"")}</span>
                ${i.acao&&i.ok===!1?`<button data-act="${i.acao[1]}" class="text-xs text-prim-700 font-semibold hover:underline mt-0.5">${i.acao[0]} →</button>`:""}</span>
            </li>`).join("")}</ul></section>`).join("")}
        ${$(`${F("trofeu","emerald","Destaques de desempenho","mb-2")}
          <div class="grid grid-cols-2 gap-4">
            <div><div class="text-xs font-semibold text-emerald-700 mb-1">▲ Melhores</div><ul>${s.melhores.map(r).join("")||'<li class="text-sm text-slate-400">—</li>'}</ul></div>
            <div><div class="text-xs font-semibold text-rose-700 mb-1">▼ Piores</div><ul>${s.piores.map(r).join("")||'<li class="text-sm text-slate-400">—</li>'}</ul></div>
          </div><p class="text-[11px] text-slate-500 mt-2">Rentabilidade sobre o preço médio de cada posição.</p>`)}
      </div>
      <p class="text-xs text-slate-500 px-1">O check-up usa regras gerais de educação financeira e só os dados do app. Não é recomendação de investimento.</p>`}const Ca=[["acao","Ação (B3)"],["fii","FII (B3)"],["bdr","BDR (B3)"],["stock","Ação EUA"],["reit","REIT (EUA)"]],Sa={acao:"Ação",bdr:"BDR",fii:"FII",stock:"Ação EUA",reit:"REIT"};function Aa(a){const e=a.item,s=a.d,n=`
      <div class="flex items-start gap-3">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-semibold text-[15px]">${x(e.ticker)}</span>
            <span class="text-[11px] px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600">${Sa[e.classe]||e.classe}</span>
            ${e.naCarteira?'<span class="text-[11px] px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800">na carteira</span>':`<span class="text-[11px] px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-800">acompanhando</span>
                 <button type="button" data-radar-rem="${x(e.ticker)}" class="text-[11px] text-slate-500 hover:text-rose-700 underline" aria-label="Parar de acompanhar ${x(e.ticker)}">remover</button>`}
          </div>
          <div class="text-xs text-slate-500 truncate mt-0.5">${s?`${x(s.nome||"")}${s.nome?" · ":""}${s.moeda==="USD"?"US$ ":"R$ "}${(a.preco??0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}`:"ainda sem dados"}</div>
        </div>
        ${a.total?H(a.atende/a.total,a.atende===a.total?"#0ca30c":a.atende?"#2a78d6":"#94a3b8",`${a.atende}/${a.total}`,46,5):""}
      </div>`;return $(s?`${n}
      <ul class="mt-3 divide-y divide-slate-100">${a.criterios.map(c=>`
        <li class="py-2 flex gap-2.5">
          <span class="w-6 h-6 rounded-full grid place-items-center text-xs font-bold shrink-0 ${c.ok==null?"bg-slate-100 text-slate-400":c.ok?"bg-emerald-50 text-emerald-700":"bg-slate-100 text-slate-500"}" aria-label="${c.ok==null?"sem dados":c.ok?"atende":"não atende"}">${c.ok==null?"–":c.ok?"✓":"○"}</span>
          <div class="min-w-0 flex-1">
            <div class="text-sm"><span class="font-medium">${c.nome}</span> <span class="text-slate-600">· ${x(c.valor)}</span></div>
            <div class="text-[11.5px] text-slate-500 break-words">${x(c.conta)}</div>
          </div>
        </li>`).join("")}
      </ul>
      <p class="text-[11px] text-slate-400 mt-2">Dados de ${t.date(s.em.slice(0,10)).slice(0,5)} · ${s.fonte}${s.trimestre?` · balanço de ${t.date(s.trimestre).slice(3)}`:""}</p>`:`${n}<p class="text-sm text-slate-500 mt-3">${Fin.radar.pode(e)?"Toque em <b>Buscar dados</b> para calcular.":e.classe==="stock"||e.classe==="reit"?"Precisa da chave da Finnhub (cotações dos EUA).":"Precisa da chave da brapi (cotações da B3)."}</p>`,"inv-entra")}function Ra(){if(!Fin.plano.pode("radar"))return Fin.plano.bloqueioHTML("radar");const a=Fin.radar,e=a.itens().map(o=>a.avaliar(o)),s=Fin.state.invRadarF||"todos",n=e.filter(o=>s==="todos"||(s==="acoes"?["acao","bdr"].includes(o.item.classe):s==="fiis"?o.item.classe==="fii":["stock","reit"].includes(o.item.classe))),c=o=>o.total?-o.atende/o.total:1;n.sort((o,m)=>c(o)-c(m)||o.item.ticker.localeCompare(m.item.ticker));const r=e.filter(o=>a.velho(o.d)&&a.pode(o.item)).length,l=e.filter(o=>!a.pode(o.item)).length,i=a.ultimaBusca(),h=Fin.cotacoes.usoBrapi(),d=a.formulaMagica(e),v={acoes:e.filter(o=>["acao","bdr"].includes(o.item.classe)).length,fiis:e.filter(o=>o.item.classe==="fii").length,eua:e.filter(o=>["stock","reit"].includes(o.item.classe)).length};return`
      ${$(`<div class="flex flex-wrap items-start gap-4">
        <span class="w-12 h-12 rounded-2xl grid place-items-center bg-sky-50 text-sky-700 shrink-0" aria-hidden="true">${Fin.icone("lupa","w-6 h-6")}</span>
        <div class="flex-1 min-w-[14rem]">
          <div class="text-lg font-semibold">Radar da carteira</div>
          <p class="text-sm text-slate-600 mt-0.5">Aplica métodos conhecidos do mercado (Graham, Bazin, Greenblatt e indicadores de FIIs) aos seus ativos e aos que você quiser acompanhar. Mostra a conta de cada um: a decisão é sua.</p>
          <p class="text-xs text-slate-500 mt-1.5">${i?`Última busca ${Fin.cotacoes.idade(i)}`:"Nenhuma busca ainda"} · os dados valem 7 dias (balanços mudam a cada trimestre) · brapi este mês: ${h.n} de ${h.limite} consultas</p>
        </div>
        <div class="flex flex-col gap-2 w-full sm:w-auto">
          <button data-act="radar-buscar" data-forcar="${r?"0":"1"}" class="btn btn-primary min-h-[44px]">${Fin.icone("reciclar","w-4 h-4")} ${r?`Buscar dados (${r})`:"Buscar de novo"}</button>
          <span data-radar-status class="text-xs text-slate-500 text-center min-h-[1rem]"></span>
        </div>
      </div>
      ${l?`<p class="text-sm bg-sky-50 text-sky-900 rounded-xl px-3 py-2 mt-3"><span aria-hidden="true">ⓘ</span> ${l} ativo(s) precisam da sua chave gratuita de cotações. <button data-act="chaves" class="underline font-medium">Ligar em 3 passos</button></p>`:""}`)}

      ${e.length?`<div class="flex flex-wrap items-center gap-2">
        ${V("radar-f",s,[["todos",`Todos (${e.length})`],...v.acoes?[["acoes",`Ações (${v.acoes})`]]:[],...v.fiis?[["fiis",`FIIs (${v.fiis})`]]:[],...v.eua?[["eua",`Exterior (${v.eua})`]]:[]])}
      </div>`:""}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        ${n.map(Aa).join("")||$('<p class="text-sm text-slate-500">Nenhuma ação, FII, stock ou REIT na carteira ainda. Acompanhe um ativo abaixo para ver como o Radar funciona.</p>')}
      </div>

      ${d.length&&(s==="todos"||s==="acoes"||s==="eua")?$(`${F("trofeu","amber","Fórmula Mágica entre os seus ativos","mb-1")}
        <p class="text-xs text-slate-500 mb-2">Ordem de Joel Greenblatt: soma da posição em <b>lucro ÷ preço</b> com a posição em <b>retorno sobre o capital</b>. Compara só as ações do seu Radar, não o mercado.</p>
        <ol class="divide-y divide-slate-100">${d.map((o,m)=>`
          <li class="py-2 flex items-center gap-3 text-sm">
            <span class="w-6 text-center font-semibold text-slate-500">${m+1}º</span>
            <span class="font-medium w-16">${x(o.a.item.ticker)}</span>
            <span class="flex-1 text-xs text-slate-500">lucro/preço ${(o.ey*100).toFixed(1).replace(".",",")}% (${o.pEy}º) · ${o.a.d.roic!=null?"ROIC":"ROE"} ${(o.ret*100).toFixed(1).replace(".",",")}% (${o.pRet}º)</span>
          </li>`).join("")}
        </ol>`):""}

      ${$(`${F("mais","sky","Acompanhar outro ativo","mb-1")}
        <p class="text-xs text-slate-500 mb-3">Coloque no Radar um ativo que você ainda não tem (até 30). Cada um usa 1 consulta da sua chave por semana.</p>
        <form data-radar-form class="flex flex-wrap gap-2 items-end">
          <label class="field flex-1 min-w-[8rem]"><span>Código</span><input name="ticker" class="input uppercase" placeholder="ITSA4" autocomplete="off" maxlength="12" required></label>
          <label class="field w-40"><span>Tipo</span><select name="classe" class="input">${Ca.map(([o,m])=>`<option value="${o}">${m}</option>`).join("")}</select></label>
          <button class="btn btn-ghost bg-white border border-slate-200 min-h-[44px]">Acompanhar</button>
        </form>
        <p data-radar-erro class="text-xs text-rose-700 mt-1.5" hidden></p>`)}

      <details class="inv-acc bg-white rounded-2xl shadow-sm">
        <summary class="flex items-center gap-2 px-4 py-3.5 cursor-pointer font-semibold text-[15px]">${Fin.icones.badge("livro","amber","w-8 h-8","w-4 h-4")}<span class="flex-1">Como cada método funciona</span><span class="text-slate-400" aria-hidden="true">${Fin.icone("seta","w-5 h-5")}</span></summary>
        <div class="px-4 pb-4 text-sm text-slate-600 space-y-3">
          <p><b>Graham</b> (Benjamin Graham, <i>O Investidor Inteligente</i>): valor justo = √(22,5 × lucro por ação × valor patrimonial por ação). O 22,5 vem de P/L máximo 15 × P/VP máximo 1,5. Só vale para empresas com lucro e patrimônio positivos; serve para empresas maduras, não para as de crescimento.</p>
          <p><b>Bazin</b> (Décio Bazin, <i>Faça Fortuna com Ações</i>): preço-teto = dividendo médio por ação ÷ 6%. Usa a média dos últimos anos fechados quando o histórico permite (3 a 5 anos); senão, os últimos 12 meses. Dividendo extraordinário pode inflar o teto.</p>
          <p><b>Qualidade</b>: ROE ≥ 15% (lucro sobre o patrimônio), margem líquida ≥ 10%, dívida ≤ patrimônio e lucro positivo. Bancos têm dívida alta por natureza: leia esse ponto com cuidado.</p>
          <p><b>Fórmula Mágica</b> (Joel Greenblatt): junta empresas baratas (lucro alto em relação ao preço) e boas (retorno alto sobre o capital). Aqui ela só ordena as ações do seu Radar.</p>
          <p><b>FIIs e REITs</b>: rendimento dos últimos 12 meses ÷ preço (meta ≥ 8% ao ano), preço-teto com 8%, P/VP ≤ 1 (cota abaixo do patrimônio do fundo) e regularidade dos pagamentos. Comparar com o CDI ajuda: FII tem risco maior e rendimento isento de IR para pessoa física.</p>
          <p class="text-xs text-slate-500">Os números vêm da brapi (B3) e da Finnhub (EUA), com a sua chave. Podem ter atraso ou erro; confira no relatório da empresa antes de decidir.</p>
        </div>
      </details>
      <p class="text-xs text-slate-500 px-1">O Radar aplica fórmulas públicas aos dados de cada ativo. <b>Não é recomendação de compra ou venda</b> nem análise de valores mobiliários; resultados passados não garantem os futuros.</p>`}function qa(){const a=new Map(f().ativos().map(o=>[o.id,o])),e=new Map(f().contas().map(o=>[o.id,o])),s=Fin.parsers.normalize(P.busca),n=Fin.state.invFiltroAtivo||"",c=new Set(f().contasVisiveis().map(o=>o.id)),r=f().movs().filter(o=>!(!c.has(o.conta||a.get(o.ativo)?.conta)||P.conta&&o.conta!==P.conta||P.tipo&&o.tipo!==P.tipo||n&&o.ativo!==n||s&&!Fin.parsers.normalize(`${a.get(o.ativo)?.ticker||""} ${o.obs||""} ${e.get(o.conta)?.nome||""}`).includes(s))).sort((o,m)=>(m.data||"").localeCompare(o.data||"")||(m.criadoEm||"").localeCompare(o.criadoEm||"")),l=(o,m,u)=>`<option value="${x(o)}" ${o===u?"selected":""}>${x(m)}</option>`,i={nota:"nota",i10:"Investidor 10",nomad:"extrato Nomad",b3:"extrato B3"},h=f().fluxos(),v=Array.from({length:12},(o,m)=>t.addMonths(t.currentYM(),m-11)).reduce((o,m)=>({e:o.e+(h[m]?.entra||0),v:o.v+(h[m]?.sai||0)}),{e:0,v:0});return`
      ${$(`<div class="flex items-start justify-between gap-3 flex-wrap mb-2">${F("barras","emerald","Aportes e retiradas (12 meses)")}
        ${Fin.charts.legend([{label:"Compras e aportes",color:y.ganho},{label:"Vendas e resgates",color:y.vendas}])}</div>
        <div id="inv-fluxos" class="w-full min-w-0 overflow-hidden"></div>
        <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm mt-2"><span>Entrou <b class="tabular-nums text-emerald-700">${t.brl(v.e)}</b></span><span>Saiu <b class="tabular-nums text-orange-700">${t.brl(v.v)}</b></span><span>Líquido <b class="tabular-nums">${t.brl(v.e-v.v)}</b></span></div>`)}
      ${$(`<div class="grid grid-cols-2 lg:grid-cols-4 gap-2">
        <input id="mv-busca" type="search" class="input col-span-2 lg:col-span-1" placeholder="Buscar ticker…" value="${x(P.busca)}" aria-label="Buscar">
        <select id="mv-conta" class="input" aria-label="Conta">${l("","Todas as contas",P.conta)}${f().contasVisiveis().map(o=>l(o.id,o.nome,P.conta)).join("")}</select>
        <select id="mv-tipo" class="input" aria-label="Tipo">${l("","Todos os tipos",P.tipo)}${Object.entries(f().TIPOS).map(([o,m])=>l(o,m.nome,P.tipo)).join("")}</select>
        ${n?`<button data-act="limpar-ativo" class="chip is-active">${x(a.get(n)?.ticker||"")} ✕</button>`:""}
      </div>`)}
      <p class="text-xs text-slate-500 px-1">${r.length} movimentações</p>
      ${$(r.length?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Data</th><th>Tipo</th><th>Ativo / conta</th><th class="text-right">Qtd</th><th class="text-right">Preço</th><th class="text-right">Total</th><th class="text-right">Em R$</th></tr></thead>
        <tbody>${r.slice(0,300).map(o=>{const m=a.get(o.ativo),u=e.get(o.conta),k=m?.moeda||u?.moeda||"BRL",L=f().TIPOS[o.tipo]||{nome:o.tipo,icone:""},R=Number(o.qtd)||0,S=Number(o.preco)||0,q=o.valor!=null?Number(o.valor):o.tipo==="venda"?R*S-(o.taxas||0):R*S+(o.taxas||0),N=k==="USD"?o.cambio||f().dolarAtual()||0:1,C=o.tipo==="desdobramento"||o.tipo==="grupamento",p=o.tipo==="provento"||!o.ativo;return`<tr data-mov="${o.id}" class="cursor-pointer hover:bg-emerald-50/60">
            <td class="tabular-nums">${t.date(o.data)}</td>
            <td>${L.icone} ${L.nome}${i[o.origem]?` <span class="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">${i[o.origem]}</span>`:""}</td>
            <td><span class="font-medium">${x(m?.ticker||u?.nome||"—")}</span>${m?` <span class="text-[11px] text-slate-400">${x(u?.nome||"")}</span>`:""}</td>
            <td class="num">${C?`1 → ${t.qtd(o.fator)}`:!p&&o.qtd!=null?t.qtd(o.qtd):""}</td>
            <td class="num">${!p&&o.preco!=null?t.moeda(o.preco,k):""}</td>
            <td class="num">${C?"":t.moeda(q,k)}</td>
            <td class="num">${C||k!=="USD"?"":t.brl(q*N)}</td></tr>`}).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Nenhuma movimentação com estes filtros.</p>')}`}function Ia(a){const e=Fin.state.invObj||"metas",s=Fin.reserva.calcular(),n=Fin.caixinhas.lista(),c=f().metasVisiveis().map(l=>f().progressoMeta(l,a));return`
      <div class="grid grid-cols-3 gap-2 sm:gap-3">${[["metas","🎯","Metas",c.length?`${c.filter(l=>l.concluida).length} de ${c.length} concluídas`:"nenhuma ainda",c.length?c.reduce((l,i)=>l+i.pct,0)/c.length:0],["reserva","🛟","Reserva",s.janela?`${t.brl(s.atual)} de ${t.brl(s.ideal)}`:"faltam dados",s.ideal>0?s.atual/s.ideal:0],["caixinhas","🐷","Caixinhas",n.length?`${n.length} · ${t.brl(n.reduce((l,i)=>l+i.saldo,0))}`:"nenhuma ainda",n.filter(l=>l.alvo).length?n.filter(l=>l.alvo).reduce((l,i)=>l+i.pct,0)/n.filter(l=>l.alvo).length:0]].map(([l,i,h,d,v])=>`
        <button type="button" data-seg="obj" data-val="${l}" aria-pressed="${e===l}" class="kpi bg-white rounded-2xl shadow-sm p-3 text-left min-w-0 border-2 ${e===l?"border-prim-500":"border-transparent"}">
          <div class="flex items-center gap-2"><span class="text-xl" aria-hidden="true">${i}</span><span class="font-semibold text-sm truncate">${h}</span></div>
          <div class="text-[11.5px] text-slate-500 truncate mt-1 tabular-nums">${d}</div>
          <div class="mt-2">${O(v,v>=1?y.ganho:y.aplicado,"h-1.5")}</div></button>`).join("")}</div>
      ${e==="reserva"?Da():e==="caixinhas"?Fin.caixinhas.html():za(a)}`}function La(a){const e=a.cobertura;return e==null||!a.base?["○","bg-slate-100 text-slate-600","sem dados de despesas","#94a3b8"]:a.atual>=a.ideal?["✓","bg-emerald-50 text-emerald-800","reserva completa","#0ca30c"]:e>=3?["◐","bg-amber-50 text-amber-800","acima do mínimo (3 meses)","#fab219"]:["!","bg-rose-50 text-rose-700","abaixo do mínimo (3 meses)","#d03b3b"]}const Pa=a=>a==null?"—":`${a.toLocaleString("pt-BR",{maximumFractionDigits:1})} ${a>=.95&&a<1.05?"mês":"meses"}`;function Ea(a){if(!Fin.finance.temCasal())return"";const e=Fin.membros,s=[{id:"casal",nome:"Dos dois",av:`<span class="w-7 h-7 rounded-full grid place-items-center bg-prim-600 text-white shrink-0">${Fin.icone("usuario","w-4 h-4")}</span>`},...Fin.cofre.pessoas().map(n=>({id:n.id,nome:`Só de ${e.primeiroNome(e.porId(n.id))||n.usuario}`,av:e.avatar(e.porId(n.id),{tam:"w-7 h-7",txt:"text-[10px]"})}))];return $(`
      <div class="text-sm font-medium mb-2">De quem é esta reserva?</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="De quem é a reserva">
        ${s.map(n=>`<label class="quem-opcao"><input type="radio" name="rv-dono" value="${x(n.id)}" ${a.dono===n.id?"checked":""}><span>${n.av}<span class="truncate">${x(n.nome)}</span></span></label>`).join("")}
      </div>
      <p class="text-xs text-slate-500 mt-2">${a.dono==="casal"?"Compartilhada: custo essencial da casa inteira e o que está guardado nas contas de reserva de vocês dois.":"Individual: só a parte desta pessoa nas despesas (o que ela pagou + a parte dela nas contas dos dois) e só as contas de reserva dela."}</p>`)}function Da(){const a=Fin.reserva.calcular();if(!a.janela)return $(`${F("escudo","emerald","Reserva de emergência")}
        <p class="text-sm text-slate-500 mt-1">Ainda não há meses completos de despesas para calcular o valor ideal. Lance receitas e despesas de pelo menos um mês inteiro.</p>`);const[e,s,n,c]=La(a),r=a.ideal>0?Math.min(1,a.atual/a.ideal):0,l=a.ideal>0?Math.min(1,a.minimo/a.ideal):0,i=a.prazo?t.monthLong(t.addMonths(t.currentYM(),a.prazo)).toLowerCase():"",h=Fin.reserva.PERFIS.map(o=>`
      <label class="flex items-start gap-3 rounded-xl border ${o.meses===a.mesesAlvo?"border-prim-500 bg-prim-50/50":"border-slate-200"} p-3 cursor-pointer">
        <input type="radio" name="rv-meses" value="${o.meses}" ${o.meses===a.mesesAlvo?"checked":""} class="accent-prim-600 mt-1">
        <span class="flex-1 min-w-0">
          <span class="block text-sm font-semibold">${o.meses} meses · ${o.nome}</span>
          <span class="block text-xs text-slate-500">${o.desc}</span>
        </span>
        <span class="text-sm font-semibold tabular-nums whitespace-nowrap">${t.brl(Math.ceil(a.base*o.meses/100)*100)}</span>
      </label>`).join(""),d={escolha:"sua escolha",essencial:"essencial",compromisso:"compromisso"},v=a.categorias.map(o=>`
      <tr class="${o.essencial?"":"text-slate-400"}">
        <td><label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" data-rv-cat="${x(o.nome)}" ${o.essencial?"checked":""} class="accent-prim-600 w-4 h-4">
          <span class="truncate max-w-[11rem]">${o.icone?`${o.icone} `:""}${x(o.nome)}</span></label></td>
        <td class="num">${t.brl(o.mediana)}</td>
        <td class="num">${t.brl(o.p75)}</td>
        <td>${o.variavel?"〰 variável":"▬ fixa"}</td>
        <td class="num">${o.pctCartao>=.05?`${Math.round(o.pctCartao*100)}%`:"—"}</td>
        <td class="text-xs">${o.motivo?d[o.motivo]:""}</td>
      </tr>`).join("");return`
      ${Ea(a)}
      ${$(`
        <div class="flex items-start gap-3 flex-wrap">
          <div class="flex-1 min-w-[14rem]">
            <div class="text-sm text-slate-500">Reserva ideal · ${a.mesesAlvo} meses (${x(a.perfil.nome.toLowerCase())})</div>
            <div class="text-[40px] leading-tight font-semibold tracking-tight tabular-nums">${t.brl(a.ideal)}</div>
            <div class="text-sm text-slate-500">${a.mesesAlvo} × <b class="text-slate-700">${t.brl(a.base)}</b> de custo essencial por mês</div>
          </div>
          <div class="text-right">
            <div class="text-sm text-slate-500">Você tem</div>
            <div class="text-2xl font-semibold tabular-nums">${t.brl(a.atual)}</div>
            <span class="pill ${s}"><span aria-hidden="true">${e}</span>${Pa(a.cobertura)} · ${n}</span>
          </div>
        </div>
        <div class="relative mt-4" aria-label="Progresso da reserva: ${Math.round(r*100)}%">
          <div class="h-3 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full barra-cresce" style="width:${r*100}%;background:${c}"></div></div>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-700" style="left:${l*100}%" aria-hidden="true"></span>
        </div>
        <div class="flex justify-between text-xs text-slate-500 mt-1">
          <span>${Math.round(r*100)}% do ideal</span>
          <span style="margin-left:${Math.max(0,l*100-30)}%">▲ mínimo (3 meses): ${t.brl(a.minimo)}</span>
          <span>falta ${t.brl(a.falta)}</span>
        </div>
        <div class="flex flex-wrap gap-2 mt-4">
          <button data-act="rv-aporte" class="btn btn-primary">＋ Guardar na reserva</button>
          <button data-act="rv-saldo" class="btn btn-ghost">Atualizar saldo</button>
          <button data-act="rv-meta" class="btn btn-ghost">🎯 ${f().metas().some(o=>o.tipo==="classes"&&o.classes?.[0]==="reserva")?"Atualizar meta":"Criar meta"}</button>
        </div>`)}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${$(`
          ${F("relogio","amber","Quanto tempo a reserva deve cobrir?")}
          <p class="text-xs text-slate-500 mt-0.5 mb-3">Quanto menos estável a renda, mais meses. Escolha o que descreve a sua situação.</p>
          <div class="space-y-2">${h}</div>`)}
        ${$(`
          ${F("alvo","orange","Plano para chegar lá")}
          ${a.sobraMediana>0?`
            <p class="text-sm text-slate-600 mt-1">Nos meses analisados sobrou, em geral, <b class="tabular-nums">${t.brl(a.sobraMediana)}</b> por mês. Guardar metade disso é um bom começo.</p>`:`
            <div class="text-sm bg-amber-50 text-amber-900 rounded-xl px-3 py-2 mt-2"><span aria-hidden="true">!</span>
              Nos meses analisados as despesas passaram da renda (em geral <b class="tabular-nums">${t.brl(a.sobraMediana)}</b> por mês).
              Antes da reserva, é preciso abrir espaço: os gastos <b>não essenciais</b> somam cerca de <b class="tabular-nums">${t.brl(a.naoEssencialMediana)}</b> por mês — reduzir parte deles é o caminho mais rápido.</div>`}
          <label class="field mt-3"><span>Quanto vou guardar por mês (R$)</span>
            <input id="rv-aporte" class="input tabular-nums" inputmode="decimal" value="${a.aporte?t.decimalInput(a.aporte):""}" placeholder="${a.sugerido?t.decimalInput(a.sugerido):"0,00"}"></label>
          <p class="text-sm mt-3" id="rv-prazo">${a.falta<=0?'<span class="text-emerald-800">✓ Reserva completa. Agora é manter: reponha sempre que usar.</span>':a.prazo?`Guardando <b class="tabular-nums">${t.brl(a.aporte)}</b> por mês, você chega lá em <b>${a.prazo} ${a.prazo===1?"mês":"meses"}</b> (${i}).${a.prazo>36?' <span class="text-amber-800">Prazo longo: comece pelo mínimo de 3 meses.</span>':""}`:"Informe quanto pretende guardar por mês para ver o prazo."}</p>
          <p class="text-xs text-slate-500 mt-3"><b>Onde guardar:</b> aplicações de <b>baixo risco</b> e <b>resgate no mesmo dia</b>, separadas da conta do dia a dia — rendendo pelo menos perto da Selic/CDI. Rentabilidade alta não é o objetivo; ter o dinheiro na hora é.</p>`)}
      </div>

      ${$(`
        ${F("lista","blue",`Como chegamos em ${t.brl(a.base)} por mês`)}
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
        ${F("etiqueta","amber","O que entra no custo essencial")}
        <p class="text-xs text-slate-500 mt-0.5 mb-2">Marque o que você continuaria pagando numa emergência. Valores por mês nos ${a.janela} meses analisados.</p>
        <div class="table-wrap -mx-4 px-4">
          <table>
            <thead><tr><th>Categoria</th><th class="text-right">Mediana</th><th class="text-right">Percentil 75</th><th>Tipo</th><th class="text-right">No cartão</th><th>Origem</th></tr></thead>
            <tbody>${v}</tbody>
          </table>
        </div>
        ${Object.keys(a.cfg.essenciais||{}).length?'<button data-act="rv-padrao" class="text-xs text-prim-700 font-medium hover:underline mt-2">Voltar à classificação das categorias</button>':""}`)}`}function za(a){const e=f().metasVisiveis().map(r=>f().progressoMeta(r,a)).sort((r,l)=>r.concluida-l.concluida||l.pct-r.pct),s=Fin.finance.temCasal(),n=r=>{if(!s)return"";const l=f().donoMeta(r);return l==="casal"?'<span class="text-[11px] px-1.5 py-0.5 rounded-full bg-prim-50 text-prim-800 shrink-0">dos dois</span>':`<span class="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">de ${x(Fin.membros.primeiroNome(Fin.membros.porId(l)))}</span>`},c={patrimonio:"alta",classes:"pizza",proventos:"planta",conta:"banco"};return`
      <div class="flex items-center justify-between px-1">${F("alvo","orange","Metas")}
        <button data-act="nova-meta" class="btn btn-primary !py-1.5">＋ Meta</button></div>
      ${e.length?`<div class="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">${e.map(r=>`
        <button data-meta="${r.meta.id}" class="kpi block w-full text-left bg-white rounded-2xl shadow-sm p-4 min-w-0 inv-entra">
          <div class="flex items-center gap-3">${Fin.icones.badge(c[r.meta.tipo]||"alvo",r.concluida?"emerald":"blue","w-9 h-9","w-5 h-5")}
            <span class="font-semibold truncate flex-1">${x(r.meta.nome)}</span>${n(r.meta)}
            <span class="text-sm font-semibold ${r.concluida?"text-emerald-700":""}">${r.concluida?"✓ ":""}${t.pct(r.pct)}</span></div>
          <div class="mt-3">${O(r.pct,r.concluida?y.ganho:y.aplicado,"h-2.5")}</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-xs tabular-nums">
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">${r.meta.tipo==="proventos"?"Média/mês":"Atual"}</span><b>${t.brl(r.atual)}</b></div>
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">Faltam</span><b>${t.brl(r.falta)}</b></div>
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">Aporte/mês</span><b>${r.meta.aporteMensal?t.brl(r.meta.aporteMensal):"—"}</b></div>
            <div class="rounded-lg bg-prim-50 px-2 py-1.5"><span class="block text-slate-500">${r.conclusao?"Chega em":"Objetivo"}</span><b>${r.conclusao?t.monthShort(r.conclusao):t.brl(r.alvo)}</b></div>
          </div>
        </button>`).join("")}</div>`:$('<p class="text-sm text-slate-500">Nenhuma meta ainda. Ex.: patrimônio de R$ 15 mil, R$ 100/mês de proventos, R$ 6 mil no exterior.</p>')}`}function Ta(){return`<div class="space-y-4">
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
    </div>`}function X(a){return["reserva","caixinhas","metas"].includes(a)?(Fin.state.invObj=a,"objetivos"):W.some(([e])=>e===a)?a:"resumo"}function G(a,e,s){e();const n=new ResizeObserver(()=>requestAnimationFrame(e));n.observe(a),s.addEventListener("abort",()=>n.disconnect())}function Oa(a,{signal:e}){if(!f().temDados()){a.innerHTML=Ta(),a.addEventListener("click",p=>{const b=p.target.closest("[data-act]")?.dataset.act;b==="comecar"&&(f().criarContasPadrao(),Fin.ui.toast("Contas criadas: Rico, Nomad e Reserva de emergência."),Fin.router.refresh()),b==="nova-conta"&&A().conta(),b==="nova-caixinha"&&(Fin.state.invAba="objetivos",Fin.state.invObj="caixinhas",Fin.caixinhas.nova()),b==="importar"&&Fin.importarInv.abrir()},{signal:e});return}f().garantirCategoria();const s=location.hash.match(/[?&]aba=(\w+)/);s&&(Fin.state.invAba=s[1],history.replaceState(null,"","#/investimentos"));const n=X(Fin.state.invAba||"resumo");Fin.state.invAba=n;const c=f().resumo();f().salvarFoto(c);const r=f().historico(c),l={resumo:()=>ra(c,r),ativos:()=>ba(c),proventos:()=>wa(c),patrimonio:()=>ya(c),rent:()=>ka(r),checkup:()=>ja(c,r),radar:Ra,movs:qa,objetivos:()=>Ia(c)}[n];if(a.innerHTML=`<div class="space-y-4">${la(n)}${l()}</div>`,a.querySelector(".inv-aba[aria-current]")?.scrollIntoView({block:"nearest",inline:"nearest"}),Fin.charts.ligarRosca(a),["resumo","rent","checkup","radar"].includes(n)&&r.length){const p=JSON.stringify(Fin.indices.mensal());Fin.indices.atualizar(t.addMonths(r[0].ym,-1)).then(b=>{e.aborted||JSON.stringify(b)===p||document.querySelector("#modal-root .modal-panel")||Fin.router.refresh()}).catch(b=>console.warn("[índices]",b))}const i=a.querySelector("#inv-evolucao");if(i){const p=i.dataset.meses,w=(p==="tudo"?r:r.slice(-Number(p))).map(g=>({ym:g.ym,aplicado:Math.max(0,Math.min(g.aplicado,g.patrimonio??g.aplicado)),ganho:g.patrimonio!=null?Math.max(0,g.patrimonio-g.aplicado):null,saldo:g.patrimonio,extra:g.patrimonio!=null&&g.patrimonio<g.aplicado?`Perda: ${t.brl(g.patrimonio-g.aplicado)}`:g.rent!=null?`Rentabilidade do mês: ${I(g.rent)}`:""}));G(i,()=>Fin.charts.columns(i,w.length?w:[{ym:t.currentYM(),aplicado:0,ganho:0}],{stacked:!0,totalLabel:"Patrimônio",label:"Evolução do patrimônio",series:[{key:"aplicado",label:"Valor aplicado",color:y.aplicado},{key:"ganho",label:"Ganho de capital",color:y.ganho}]}),e)}const h=a.querySelector("#inv-proventos");if(h){const p=t.currentYM(),b=Array.from({length:12},(w,g)=>{const M=t.addMonths(p,g-11);return{ym:M,valor:c.proventos.porMes[M]||0}});G(h,()=>Fin.charts.columns(h,b,{label:"Proventos por mês",series:[{key:"valor",label:"Recebido",color:y.proventos}]}),e)}const d=a.querySelector("#inv-comparacao");d&&G(d,()=>Fin.charts.linhas(d,Ma(r),{label:"Carteira comparada ao CDI e à inflação"}),e);const v=a.querySelector("#inv-fluxos");if(v){const p=f().fluxos(),b=Array.from({length:12},(w,g)=>{const M=t.addMonths(t.currentYM(),g-11);return{ym:M,entra:p[M]?.entra||0,sai:p[M]?.sai||0}});G(v,()=>Fin.charts.columns(v,b,{label:"Aportes e retiradas por mês",series:[{key:"entra",label:"Compras e aportes",color:y.ganho},{key:"sai",label:"Vendas e resgates",color:y.vendas}]}),e)}const o=a.querySelector("#rv-grafico");if(o){const p=Fin.reserva.calcular();G(o,()=>Fin.charts.columns(o,p.meses.map(b=>({ym:b.ym,essencial:b.essencial,outros:b.outros,saldo:b.total})),{stacked:!0,totalLabel:"Total",label:"Gastos essenciais e não essenciais por mês",series:[{key:"essencial",label:"Essencial",color:"#2a78d6"},{key:"outros",label:"Não essencial",color:"#c3c2b7"}]}),e)}a.querySelectorAll('input[name="rv-dono"]').forEach(p=>p.addEventListener("change",b=>{Fin.reserva.salvar({dono:b.target.value}),Fin.router.refresh()})),a.querySelectorAll('input[name="rv-meses"]').forEach(p=>p.addEventListener("change",b=>{Fin.reserva.salvar({meses:Number(b.target.value)}),Fin.router.refresh()})),a.querySelector("#rv-aporte")?.addEventListener("change",p=>{const b=Fin.parsers.toNumber(p.target.value);Fin.reserva.salvar({aporteMensal:b>0?b:null}),Fin.router.refresh()}),a.querySelectorAll("[data-rv-cat]").forEach(p=>p.addEventListener("change",b=>{const w={...Fin.reserva.config().essenciais||{}};w[b.target.dataset.rvCat]=b.target.checked,Fin.reserva.salvar({essenciais:w}),Fin.router.refresh()})),a.querySelectorAll("details[data-classe]").forEach(p=>p.addEventListener("toggle",()=>{Fin.state.invClasses={...Fin.state.invClasses||{},[p.dataset.classe]:p.open}})),a.querySelector("details[data-sim]")?.addEventListener("toggle",p=>{Fin.state.invSimAberto=p.target.open});const m=a.querySelector("#sim-valor");if(m){const p=a.querySelector("#sim-resultado"),b=()=>{Fin.state.invSimValor=m.value,p.innerHTML=xa(Fin.parsers.toNumber(m.value)||0)};m.addEventListener("input",b),b()}a.querySelector("#mv-busca")?.addEventListener("input",p=>{P.busca=p.target.value;const b=p.target.selectionStart;Fin.router.refresh();const w=document.getElementById("mv-busca");w?.focus(),w?.setSelectionRange(b,b)}),a.querySelector("#mv-conta")?.addEventListener("change",p=>{P.conta=p.target.value,Fin.router.refresh()}),a.querySelector("#mv-tipo")?.addEventListener("change",p=>{P.tipo=p.target.value,Fin.router.refresh()});const u={pv:"invPvVisao","pat-per":"invPatPer","pat-visao":"invPatVisao","rent-per":"invRentPer",obj:"invObj","radar-f":"invRadarF"};a.addEventListener("click",p=>{const b=p.target,w=b.closest("[data-cx]");if(w)return Fin.caixinhas.agir(w.dataset.cx,w.dataset.cxId);const g=b.closest("[data-seg]");if(g)return Fin.state[u[g.dataset.seg]]=g.dataset.val,Fin.router.refresh();const M=b.closest("[data-aba]");if(M)return Fin.state.invAba=X(M.dataset.aba),M.dataset.obj&&(Fin.state.invObj=M.dataset.obj),Fin.router.refresh(),window.scrollTo({top:0,behavior:"smooth"});const B=b.closest('a[href^="#pilar-"]');if(B)return p.preventDefault(),a.querySelector(B.getAttribute("href"))?.scrollIntoView({behavior:"smooth",block:"start"});const K=b.closest("[data-ativo]");if(K)return A().ativo(K.dataset.ativo);const aa=b.closest("[data-mov]");if(aa)return A().mov({id:aa.dataset.mov});const ea=b.closest("[data-conta]");if(ea)return A().conta(ea.dataset.conta);const ta=b.closest("[data-conta-saldo]");if(ta)return A().mov({conta:ta.dataset.contaSaldo,tipo:"saldo"});const sa=b.closest("[data-meta]");if(sa)return A().meta(sa.dataset.meta);const oa=b.closest("[data-foto]");if(oa)return A().foto(oa.dataset.foto);const Q=b.closest("[data-radar-rem]");if(Q)return Fin.radar.esquecer(Q.dataset.radarRem),Fin.ui.toast(`${Q.dataset.radarRem} saiu do Radar.`),Fin.router.refresh();const j=b.closest("[data-act]")?.dataset.act;if(j)if(j==="novo-mov")A().mov();else if(j==="novo-provento")A().mov({tipo:"provento",conta:f().contas().find(z=>z.tipo==="corretora")?.id});else if(j==="precos")A().precos();else if(j==="radar-buscar")k(b.closest("[data-act]").dataset.forcar==="1",!0);else if(j==="importar")Fin.importarInv.abrir();else if(j==="ajuda")Fin.pages.educacao.ajuda(n==="objetivos"&&Fin.state.invObj==="reserva"?"reserva":"investimentos");else if(j==="chaves")A().cotacoes();else if(j==="carga")A().carga();else if(j==="nova-conta")A().conta();else if(j==="nova-meta")A().meta();else if(j==="alocacao")A().alocacao();else if(j==="foto")A().foto();else if(j==="ir-reserva")Fin.state.invAba="objetivos",Fin.state.invObj="reserva",Fin.router.refresh();else if(j==="todas-classes"){const z=[...a.querySelectorAll("details[data-classe]")],Na=z.some(Y=>!Y.open);z.forEach(Y=>{Y.open=Na})}else if(j==="limpar-ativo")Fin.state.invFiltroAtivo=null,Fin.router.refresh();else if(j==="dolar")Fin.plano.pode("cotacoes")||Fin.plano.usarHoje("dolar")?R(!0):Fin.plano.avisar("cotacoes");else if(j==="rv-aporte")A().mov({conta:Fin.reserva.garantirConta().id,tipo:"aporte"});else if(j==="rv-saldo")A().mov({conta:Fin.reserva.garantirConta().id,tipo:"saldo"});else if(j==="rv-meta"){Fin.reserva.garantirConta();const z=Fin.reserva.calcular();Fin.reserva.salvarMeta(z),Fin.ui.toast(`Meta “Reserva de emergência”: ${t.brl(z.ideal)}.`),Fin.router.refresh()}else j==="rv-padrao"&&(Fin.reserva.salvar({essenciais:{}}),Fin.router.refresh())},{signal:e});async function k(p,b=p){const w=a.querySelector("[data-radar-status]"),g=a.querySelector('[data-act="radar-buscar"]');g&&(g.disabled=!0);try{const M=await Fin.radar.atualizar({forcar:p,max:p?40:12,onProgress:B=>{w&&(w.textContent=B)}});if(e.aborted)return;if(b||M.ok){const B=M.falhas.length?`${M.ok} atualizado(s). Falhou: ${M.falhas.slice(0,2).join("; ")}`:M.ok?`${M.ok} ativo(s) atualizados.`:"Nada para buscar agora.";b&&Fin.ui.toast(B,M.falhas.length&&!M.ok?"error":void 0),document.querySelector("#modal-root .modal-panel")||Fin.router.refresh()}}catch(M){b&&Fin.ui.toast(`Não consegui buscar (${M.message}).`,"error")}finally{g&&(g.disabled=!1),w&&!e.aborted&&(w.textContent="")}}a.querySelector("[data-radar-form]")?.addEventListener("submit",p=>{p.preventDefault();const b=p.target,w=Fin.radar.observar(b.ticker.value,b.classe.value),g=a.querySelector("[data-radar-erro]");if(!w.ok){g.textContent=w.msg,g.hidden=!1;return}Fin.ui.toast(`${w.ticker} entrou no Radar.`),Fin.router.refresh(),k(!1)},{signal:e}),a.querySelector('[data-radar-form] input[name="ticker"]')?.addEventListener("input",p=>{const b=a.querySelector("[data-radar-erro]");b&&(b.hidden=!0);const w=p.target.value.trim().toUpperCase(),g=p.target.form.classe;g.value=/^[A-Z.]+$/.test(w)?"stock":/3[2-5]$/.test(w)?"bdr":/11$/.test(w)?"fii":"acao"},{signal:e}),n==="radar"&&Fin.plano.pode("radar")&&Date.now()-(Fin.state.radarAutoEm||0)>10*60*1e3&&Fin.radar.itens().some(p=>Fin.radar.velho(Fin.radar.dados(p.ticker))&&Fin.radar.pode(p))&&(Fin.state.radarAutoEm=Date.now(),k(!1));const L=c.abertas.some(p=>p.moeda==="USD");async function R(p=!1){const b=Fin.cotacoes.dolar()?.valor;try{const w=await Fin.cotacoes.atualizarDolar();if(e.aborted)return;const g=a.querySelector("[data-dolar]");g&&(g.innerHTML=Z()),p&&Fin.ui.toast(`Dólar: ${t.brl(w.valor)}`),L&&b!==w.valor&&!document.querySelector("#modal-root .modal-panel")&&Fin.router.refresh()}catch{p&&Fin.ui.toast("Não consegui atualizar o dólar (sem internet?).","error")}}const S=Fin.cotacoes.dolar(),q=Fin.plano.pode("cotacoes");q&&(!S||Date.now()-new Date(S.buscadoEm||S.em)>6e4)&&R();const N=Fin.storage.prefs().cotacoesUltima;q&&Fin.cotacoes.temChaves()&&(!N||Date.now()-new Date(N)>30*60*1e3)&&Fin.cotacoes.atualizarPrecos().then(p=>{e.aborted||!p.atualizados||(document.querySelector("#modal-root .modal-panel")||Fin.router.refresh(),p.falhas.length&&console.warn("[cotações]",p.falhas))}).catch(p=>console.warn("[cotações]",p));const C=setInterval(()=>{q&&document.visibilityState==="visible"&&R()},6e4);e.addEventListener("abort",()=>clearInterval(C))}return{title:"Investimentos",render:Oa}})();
