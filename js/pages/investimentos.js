/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.investimentos=(()=>{const e=Fin.fmt,h=e.esc,f=()=>Fin.inv,R=()=>Fin.forms.inv,K=[["resumo","Visão geral","casa"],["ativos","Ativos","maleta"],["proventos","Proventos","moedas"],["patrimonio","Patrimônio","pizza"],["rent","Rentabilidade","linha"],["checkup","Check-up","bussola"],["radar","Radar","lupa"],["movs","Histórico","lista"],["objetivos","Objetivos","alvo"]],Ja=[["metas","Metas"],["reserva","Reserva"],["caixinhas","Caixinhas"]],M={aplicado:"#2a78d6",ganho:"#0ca30c",proventos:"#0ca30c",cdi:"#f59e0b",ipca:"#94a3b8",vendas:"#eb6834"},N={acao:"#2a78d6",fii:"#10a37f","etf-br":"#6d5dd3",bdr:"#0ea5e9",stock:"#f59e0b",reit:"#eb6834",etf:"#8b5cf6",cripto:"#eab308","renda-fixa":"#14b8a6",tesouro:"#0f766e",reserva:"#22c55e",previdencia:"#64748b",caixinha:"#ec4899",outro:"#94a3b8"},Q=["#2a78d6","#10a37f","#f59e0b","#8b5cf6","#eb6834","#0ea5e9","#ec4899","#14b8a6","#eab308","#6d5dd3","#64748b","#22c55e"],Y=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],j={conta:"",tipo:"",busca:"",origem:"",data:"",ativo:"",qtd:"",preco:"",total:"",brl:""},S=(a,t,s,o="")=>Fin.icones.titulo(a,t,s,{tag:"h3",cls:o}),y=(a,t="")=>`<section class="bg-white rounded-2xl shadow-sm p-4 min-w-0 ${t}">${a}</section>`,O=a=>a>0?"text-emerald-700":a<0?"text-rose-700":"text-slate-600",P=a=>a==null?"—":`${a>0?"▲ ":a<0?"▼ ":""}${e.pct(Math.abs(a))}`,H=(a,t,s)=>`<div class="inv-sub" role="group">${s.map(([o,r])=>`<button type="button" data-seg="${a}" data-val="${o}" aria-pressed="${t===o}">${r}</button>`).join("")}</div>`;function z({ic:a,cor:t,rot:s,valor:o,sub:r="",cls:l="",aba:n=""}){const i=n?"button":"div";return`<${i} ${n?`type="button" data-aba="${n}"`:""} class="kpi inv-entra bg-white rounded-2xl shadow-sm p-3.5 min-w-0 text-left w-full">
      <div class="flex items-center gap-2">${Fin.icones.badge(a,t,"w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500 leading-tight">${s}</span></div>
      <div class="text-lg font-semibold tabular-nums truncate mt-2 ${l}">${o}</div>
      <div class="text-[11.5px] text-slate-500 truncate">${r}</div></${i}>`}const B=(a,t,s="h-2")=>`<div class="${s} bg-slate-100 rounded-full overflow-hidden" aria-hidden="true"><div class="h-full rounded-full barra-cresce" style="width:${Math.max(0,Math.min(1,a))*100}%;background:${t}"></div></div>`;function U(a,t,s,o=64,r=7){const l=(o-r)/2,n=2*Math.PI*l;return`<span class="relative inline-grid place-items-center shrink-0" style="width:${o}px;height:${o}px">
      <svg width="${o}" height="${o}" style="transform:rotate(-90deg)" aria-hidden="true">
        <circle cx="${o/2}" cy="${o/2}" r="${l}" fill="none" stroke-width="${r}" class="anel-fundo"/>
        <circle cx="${o/2}" cy="${o/2}" r="${l}" fill="none" stroke="${t}" stroke-width="${r}" stroke-linecap="round"
          stroke-dasharray="${n}" stroke-dashoffset="${n*(1-Math.max(0,Math.min(1,a)))}" class="nota-anel"/>
      </svg><span class="absolute text-sm font-semibold tabular-nums">${s}</span></span>`}function ma(a,t){if(a==null||t==null||t<=0)return"";const s=a/t,o=a>=t;return`<span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-medium ${o?"bg-emerald-50 text-emerald-800":"bg-amber-50 text-amber-800"}">
      <span aria-hidden="true">${o?"▲":"▼"}</span>${Math.round(s*100)}% do CDI</span>`}function G(a){const t=Fin.indices.mensal().cdi,s=a.filter(o=>o.rent!=null&&t[o.ym]!=null);return s.length?{rent:f().acumulada(s),cdi:Fin.indices.acumulado("cdi",s.map(o=>o.ym)),ate:s[s.length-1].ym}:null}function aa(){const a=Fin.cotacoes.dolar();return`<button type="button" data-act="dolar" class="inline-flex items-center gap-2 bg-white rounded-full shadow-sm px-3 py-1.5 text-sm" title="Atualizar dólar">
      <span aria-hidden="true">💵</span><span class="tabular-nums">US$ 1 = <b>${a?e.brl(a.valor):"—"}</b></span>
      <span class="text-xs text-slate-400" data-dolar-idade>${a?Fin.cotacoes.idade(a.em):"sem cotação"}</span><span aria-hidden="true" class="text-slate-400">↻</span></button>`}function pa(a){return`
      ${Fin.ui.filtroPessoa()}
      <div class="flex flex-wrap items-center gap-2">
        <div class="mr-auto hidden md:block">${Fin.icones.titulo("alta","emerald","Investimentos",{cls:"text-xl",tam:"w-9 h-9",ic:"w-5 h-5"})}</div>
        <span data-dolar class="mr-auto md:mr-0">${aa()}</span>
        <button data-act="ajuda" class="btn btn-ghost !py-1.5 !px-2.5 bg-white shadow-sm min-h-[40px]" aria-label="Guias: o que são ações, FIIs, renda fixa e reserva" title="Guias rápidos">${Fin.icone("livro","w-4 h-4")}<span class="font-bold">?</span></button>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <button data-act="novo-mov" class="btn btn-primary min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("mais","w-4 h-4")} Lançar</button>
        <button data-act="importar" class="btn btn-ghost bg-white shadow-sm min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("upload","w-4 h-4")} Importar</button>
        <button data-act="precos" class="btn btn-ghost bg-white shadow-sm min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("etiqueta","w-4 h-4")} Preços</button>
      </div>
      <nav class="inv-abas" aria-label="Seções de investimentos">
        ${K.map(([t,s,o])=>`<button type="button" data-aba="${t}" class="inv-aba" ${a===t?'aria-current="page"':""}><span class="inv-aba-ic">${Fin.icone(o,"w-4 h-4")}</span>${s}</button>`).join("")}
      </nav>`}function ua(a,t){const s=f().acumulada(t.slice(-12)),o=G(t.slice(-12)),r=a.abertas.filter(i=>i.rent!=null),l=r.filter(i=>i.rent>0).length,n=a.proventos;return`
      ${a.semCotacao?`<p class="text-sm bg-amber-50 text-amber-900 rounded-xl px-3 py-2"><span aria-hidden="true">!</span> ${a.semCotacao} ativo(s) sem preço — usando o preço médio. <button data-act="precos" class="underline font-medium">Atualizar preços</button></p>`:""}
      ${!Fin.cotacoes.temChaves()&&a.abertas.length?'<p class="text-sm bg-sky-50 text-sky-900 rounded-xl px-3 py-2"><span aria-hidden="true">ⓘ</span> Preços informados à mão. <button data-act="chaves" class="underline font-medium">Ligar cotações automáticas</button> (brapi para B3, Finnhub para EUA).</p>':""}
      <div class="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
        ${ba(a,t,s)}
        <div class="grid grid-cols-2 gap-3">
          ${z({ic:"trofeu",cor:"emerald",rot:"Lucro total",valor:e.brl(a.lucro),cls:O(a.lucro),sub:`capital ${e.brl(a.ganho)} · proventos ${e.brl(n.total)}`})}
          ${z({ic:"planta",cor:"amber",rot:"Renda passiva (12 meses)",valor:e.brl(n.doze),sub:`≈ ${e.brl(n.mediaMensal)} por mês`,aba:"proventos"})}
          ${z({ic:"linha",cor:"blue",rot:"Rentabilidade 12 meses",valor:s!=null?P(s):"—",cls:O(s),sub:o&&o.cdi>0?`${Math.round(o.rent/o.cdi*100)}% do CDI (até ${e.monthShort(o.ate)})`:"compare em Rentabilidade",aba:"rent"})}
          ${z({ic:"pulso",cor:"violet",rot:"Posições no lucro",valor:r.length?`${l} de ${r.length}`:"—",sub:r.length?`${Math.round(l/r.length*100)}% dos ativos`:"sem ativos com preço",aba:"ativos"})}
        </div>
      </div>
      ${va(a,t)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4 items-start">
        ${y(`<div class="flex items-start justify-between gap-3 flex-wrap mb-2">${S("alta","emerald","Evolução do patrimônio")}
          ${Fin.charts.legend([{label:"Aplicado",color:M.aplicado},{label:"Ganho",color:M.ganho}])}</div>
          <div id="inv-evolucao" data-meses="12" class="w-full min-w-0 overflow-hidden"></div>
          <button data-aba="patrimonio" class="text-xs text-prim-700 font-medium hover:underline mt-1">Ver patrimônio completo →</button>`)}
        ${y(`<div class="flex items-center justify-between mb-3">${S("pizza","violet","Onde está seu dinheiro")}
          <button data-aba="patrimonio" class="text-xs text-prim-700 font-medium hover:underline">Detalhar</button></div>
          ${xa(a)}`)}
      </div>
      ${ha(a)}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${y(fa(a))}
        ${y($a(f().conferenciaAportes(Fin.state.mes)))}
      </div>`}function ba(a,t,s){const o=i=>i>0?"text-emerald-200":i<0?"text-rose-200":"",r=t.slice(-12).map(i=>i.patrimonio).filter(i=>i!=null);let l="";if(r.length>1){const i=Math.max(...r),$=Math.min(...r),d=300,x=54,m=r.map((b,v)=>`${(v/(r.length-1)*d).toFixed(1)},${(x-4-(b-$)/(i-$||1)*(x-8)).toFixed(1)}`);l=`<svg viewBox="0 0 ${d} ${x}" preserveAspectRatio="none" class="w-full h-12 mt-2" aria-hidden="true">
        <path d="M0,${x}L${m.join("L")}L${d},${x}Z" fill="rgb(255 255 255 / 0.12)"/>
        <path d="M${m.join("L")}" fill="none" stroke="rgb(255 255 255 / 0.85)" stroke-width="2" vector-effect="non-scaling-stroke" class="linha-anim" pathLength="1"/></svg>`}const n=[...t].reverse().find(i=>i.rent!=null);return`
      <section class="hero-topo text-white rounded-3xl shadow-sm p-4 sm:p-5 min-w-0 flex flex-col">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="text-[12px] font-semibold uppercase tracking-wider text-white/75">Patrimônio investido</div>
            <div class="text-[2.3rem] leading-tight font-semibold tracking-tight tabular-nums mt-0.5">${e.brl(a.patrimonio)}</div>
          </div>
          <span class="w-11 h-11 rounded-2xl bg-white/15 grid place-items-center shrink-0" aria-hidden="true">${Fin.icone("alta","w-6 h-6")}</span>
        </div>
        <div class="flex flex-wrap gap-1.5 mt-1.5">
          <span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[12.5px] font-medium ${o(a.variacao)}">${P(a.variacao)} sobre o aplicado</span>
          ${s!=null?`<span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[12.5px] font-medium ${o(s)}">12 meses ${P(s)}</span>`:""}
        </div>
        ${l}
        <div class="grid grid-cols-2 gap-2 mt-auto pt-3 text-[12.5px]">
          <div class="rounded-xl bg-white/[.08] px-3 py-2"><span class="block text-white/70">Você aplicou</span><b class="tabular-nums">${e.brl(a.investido)}</b></div>
          <div class="rounded-xl bg-white/[.08] px-3 py-2"><span class="block text-white/70">Neste mês</span><b class="tabular-nums ${o(n?.rent)}">${n?P(n.rent):"—"}</b></div>
        </div>
      </section>`}function va(a,t){const s=[],o=a.proventos,r=Fin.reserva.calcular();if(o.mediaMensal>0&&r.base>0){const d=o.mediaMensal/r.base;s.push(["planta","amber",`Sua renda passiva já paga <b>${e.pct(d)}</b> do seu custo essencial do mês.`,d<1?`Faltam ${e.brl(r.base-o.mediaMensal)}/mês para a carteira pagar o essencial sozinha.`:"A carteira já paga o essencial. 🎉","proventos"])}const l=o.aReceber[0];l&&s.push(["calendario","sky",`Próximo provento: <b>${h(l.ativo?.ticker||"—")}</b> em ${e.date(l.data).slice(0,5)}.`,`${e.brl(l.valor)} · ${o.aReceber.length} pagamento(s) a receber somam ${e.brl(o.totalAReceber)}.`,"proventos"]);const n=f().alocacao(a).filter(d=>d.ideal!=null),i=n.map(d=>({...d,gap:d.ideal-d.atual})).sort((d,x)=>x.gap-d.gap)[0];i&&i.gap>=.03?s.push(["alvo","orange",`<b>${h(i.classe.nome)}</b> está ${Math.round(i.gap*100)} pontos abaixo do seu ideal.`,"Um bom destino para o próximo aporte. Use o simulador em Ativos.","ativos"]):!n.length&&a.abertas.length&&s.push(["alvo","orange","Defina quanto quer ter em cada tipo de investimento.","Com o % ideal, o app diz para onde mandar o próximo aporte.","act:alocacao"]);const $=Fin.invDiag.avaliar(a,t);return s.push(["bussola",$.nivel.cor==="emerald"?"emerald":$.nivel.cor==="rose"?"rose":$.nivel.cor==="amber"?"amber":"sky",`Check-up da carteira: <b>${$.nota}/100</b> — ${$.nivel.nome.toLowerCase()}.`,`${$.pilares.reduce((d,x)=>d+x.pendentes,0)} ponto(s) para melhorar.`,"checkup"]),s.length?`<div class="flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-3 overflow-x-auto sm:overflow-visible -mx-1 px-1 pb-1 sm:pb-0 snap-x snap-mandatory" style="scrollbar-width:none">${s.slice(0,4).map(([d,x,m,b,v])=>`
      <button type="button" ${v.startsWith("act:")?`data-act="${v.slice(4)}"`:`data-aba="${v}"`} class="kpi inv-entra bg-white rounded-2xl shadow-sm p-3.5 text-left flex gap-3 min-w-[82%] sm:min-w-0 snap-start">
        ${Fin.icones.badge(d,x,"w-9 h-9","w-5 h-5")}
        <span class="min-w-0"><span class="block text-sm leading-snug">${m}</span><span class="block text-xs text-slate-500 mt-0.5">${b}</span></span>
      </button>`).join("")}</div>`:""}function xa(a,t){const s=f().alocacao(a).filter(o=>o.valor>.005);return s.length?Fin.charts.rosca(s.map(o=>({label:o.classe.nome,icone:o.classe.icone,valor:o.valor,cor:N[o.classe.id]||"#94a3b8"})),{tam:t,label:"Patrimônio por tipo de investimento",centro:{rotulo:"Patrimônio",valor:e.brl(a.patrimonio)}}):'<p class="text-sm text-slate-500">Sem ativos ainda.</p>'}function ha(a){const t=[],s=Fin.reserva.calcular();s.janela&&s.ideal>0&&t.push({nome:"Reserva de emergência",ic:"🛟",p:s.atual/s.ideal,sub:`${e.brl(s.atual)} de ${e.brl(s.ideal)}`,sub2:"reserva"});for(const r of Fin.caixinhas.lista().filter(l=>l.alvo).slice(0,3))t.push({nome:r.conta.nome,ic:r.conta.icone||"🐷",p:r.pct,sub:`${e.brl(r.saldo)} de ${e.brl(r.alvo)}`,sub2:"caixinhas"});for(const r of f().metasVisiveis().map(l=>f().progressoMeta(l,a)).filter(l=>!l.concluida).slice(0,3))t.push({nome:r.meta.nome,ic:"🎯",p:r.pct,sub:r.conclusao?`chega em ${e.monthShort(r.conclusao)}`:`faltam ${e.brl(r.falta)}`,sub2:"metas"});const o=`<div class="flex items-center justify-between px-1 mb-2">${S("alvo","orange","Seus objetivos")}
      <button data-aba="objetivos" class="text-sm text-prim-700 font-medium hover:underline">Ver todos →</button></div>`;return t.length?`<section>${o}<div class="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1" style="scrollbar-width:thin">${t.slice(0,6).map(r=>`
      <button type="button" data-aba="objetivos" data-obj="${r.sub2}" class="kpi bg-white rounded-2xl shadow-sm p-3 flex items-center gap-3 min-w-[15rem] text-left">
        ${U(r.p,r.p>=1?M.ganho:M.aplicado,`${Math.round(Math.min(1,r.p)*100)}%`,56,6)}
        <span class="min-w-0"><span class="block text-sm font-medium truncate"><span aria-hidden="true">${r.ic}</span> ${h(r.nome)}</span>
        <span class="block text-xs text-slate-500 truncate tabular-nums">${r.sub}</span></span></button>`).join("")}</div></section>`:`<section>${o}${y(`<div class="flex flex-wrap items-center gap-3"><span class="text-3xl" aria-hidden="true">🎯</span>
        <p class="text-sm text-slate-600 flex-1 min-w-[12rem]">Dê um destino ao seu dinheiro: uma meta de patrimônio, uma caixinha para a viagem ou a reserva de emergência.</p>
        <button data-act="nova-meta" class="btn btn-ghost">＋ Meta</button><button data-cx="nova" class="btn btn-ghost">🐷 Caixinha</button></div>`)}</section>`}function fa(a){const t=f().contasVisiveis(),s=a.patrimonio||1,o=Fin.finance.temCasal(),r=l=>{if(!o)return"";const n=f().donoDe(l);if(n==="casal")return`<span class="autor-mini rounded-full grid place-items-center bg-prim-600 text-white shrink-0" title="Conta dos dois">${Fin.icone("usuario","w-2.5 h-2.5")}</span>`;const i=Fin.membros.porId(n);return`<span class="inline-flex shrink-0" title="Conta de ${h(Fin.membros.nome(i)||i.usuario)}">${Fin.membros.avatar(i,{tam:"autor-mini",txt:""})}</span>`};return`
      <div class="flex items-center justify-between mb-2">${S("banco","sky","Por conta")}
        <button data-act="nova-conta" class="text-sm text-prim-700 font-medium hover:underline">＋ Conta</button></div>
      <ul class="divide-y divide-slate-100">${t.map(l=>`
        <li><button data-conta="${l.id}" class="w-full flex items-center gap-2 py-2 text-left text-sm hover:bg-slate-50 rounded">
          <span aria-hidden="true">${l.icone||"🏦"}</span>${r(l)}<span class="flex-1 truncate">${h(l.nome)}
            <span class="text-xs text-slate-400">${l.tipo==="saldo"?"saldo":l.moeda==="USD"?"US$":"R$"}</span></span>
          <span class="tabular-nums">${e.brl(a.porConta[l.id]||0)}</span>
          <span class="text-xs text-slate-400 w-12 text-right">${e.pct((a.porConta[l.id]||0)/s)}</span>
        </button></li>`).join("")}</ul>`}function $a(a){const t=Math.abs(a.diferenca)<.01;return`
      ${S("cofrinho","emerald",`Aportes de ${e.monthShort(Fin.state.mes)}`,"mb-1")}
      <p class="text-xs text-slate-500 mb-2">Conferência: Lançamentos (categorias de investimento) × carteira.</p>
      <dl class="text-sm grid grid-cols-[1fr_auto] gap-y-1 tabular-nums">
        <dt class="text-slate-500">Lançado nos Lançamentos</dt><dd>${e.brl(a.lancado)}</dd>
        <dt class="text-slate-500">Registrado na carteira</dt><dd>${e.brl(a.registrado)}</dd>
        <dt class="font-medium">Diferença</dt><dd class="font-medium ${t?"text-emerald-700":"text-amber-800"}">${t?"✓ ":"! "}${e.brl(a.diferenca)}</dd>
      </dl>
      <p class="text-xs text-slate-500 mt-2">${a.lancamentos.length} lançamento(s) de aporte · compras ${e.brl(a.entra)} · vendas/resgates ${e.brl(a.sai)}</p>`}function ga(a){const t=a.patrimonio||1,s=f().config("alocacao")?.ideal||{},o=new Map;for(const b of a.abertas){const v=o.get(b.classe)||[];v.push({tipo:"ativo",p:b}),o.set(b.classe,v)}for(const b of a.contasSaldo){const v=o.get(b.classe)||[];v.push({tipo:"saldo",c:b}),o.set(b.classe,v)}const r=a.posicoes.filter(b=>b.qtd===0&&b.ops>0);if(!o.size)return y(`<div class="text-4xl" aria-hidden="true">🌱</div><p class="text-sm text-slate-600 mt-2">Nenhum ativo ainda. Lance uma <b>compra</b>, importe o <b>extrato da B3</b> ou cole sua <b>posição atual</b> (ticker, quantidade e preço médio).</p>
        <div class="flex flex-wrap gap-2 mt-3"><button data-act="importar" class="btn btn-primary">📥 Importar</button><button data-act="carga" class="btn btn-ghost">Colar posição</button>
        <button data-act="novo-mov" class="btn btn-ghost">＋ Lançar</button></div>`);const l=a.abertas.filter(b=>b.rent!=null).sort((b,v)=>v.rent-b.rent),n=l[0],i=l.length>1?l[l.length-1]:null,$=l.filter(b=>b.rent>0).length,d=f().alocacao(a).filter(b=>b.ideal!=null).map(b=>({...b,gap:b.ideal-b.atual})).sort((b,v)=>v.gap-b.gap),x=f().CLASSES.map(b=>b.id),m=[...o.entries()].sort((b,v)=>x.indexOf(b[0])-x.indexOf(v[0])).map(([b,v])=>{const E=f().classe(b),D=v.reduce((C,L)=>C+(L.p?L.p.valor:L.c.valor),0),I=v.reduce((C,L)=>C+(L.p?L.p.custoBRL:Math.max(0,L.c.investido)),0),c=I>0?(D-I)/I:null,g=s[b]?s[b]/100:null,q=Fin.state.invClasses||{};return v.sort((C,L)=>(L.p?.valor??L.c.valor)-(C.p?.valor??C.c.valor)),`
        <details class="inv-acc bg-white rounded-2xl shadow-sm min-w-0 overflow-hidden inv-entra" data-classe="${b}" ${q[b]!==!1?"open":""}>
          <summary class="px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="inv-acc-chev text-slate-400" aria-hidden="true">▸</span>
            <span class="w-9 h-9 rounded-xl grid place-items-center text-lg shrink-0" style="background:${N[b]||"#94a3b8"}1f" aria-hidden="true">${E.icone}</span>
            <span class="mr-auto min-w-0"><span class="block font-semibold">${h(E.nome)}</span><span class="block text-xs text-slate-500">${v.length} ${v.length===1?"item":"itens"}</span></span>
            <span class="text-right"><span class="block text-[11px] text-slate-500">Valor</span><span class="block text-sm font-semibold tabular-nums">${e.brl(D)}</span></span>
            <span class="text-right"><span class="block text-[11px] text-slate-500">Rentab.</span><span class="block text-sm font-medium tabular-nums ${O(c)}">${P(c)}</span></span>
            <span class="w-full sm:w-36"><span class="flex justify-between text-[11px] text-slate-500"><span>${e.pct(D/t)}</span><span>${g!=null?`ideal ${e.pct(g)}`:"sem ideal"}</span></span>
              <span class="relative block mt-1">${B(D/t,N[b]||M.aplicado,"h-1.5")}${g!=null?`<span class="absolute -top-0.5 -bottom-0.5 w-0.5 bg-slate-700" style="left:${Math.min(100,g*100)}%"></span>`:""}</span></span>
          </summary>
          <div class="hidden md:block table-wrap border-t border-slate-100">
            <table class="w-full">
              <thead><tr><th>Ativo</th><th class="text-right">Qtd</th><th class="text-right">Preço médio</th><th class="text-right">Preço atual</th><th class="text-right">Valor</th><th class="text-right">Rentab.</th><th class="text-right">% carteira</th></tr></thead>
              <tbody>${v.map(C=>C.p?Fa(C.p,t):ka(C.c,t)).join("")}</tbody>
            </table>
          </div>
          <ul class="md:hidden divide-y divide-slate-100 border-t border-slate-100">${v.map(C=>C.p?Ma(C.p,t):Sa(C.c,t)).join("")}</ul>
        </details>`}).join("");return`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${z({ic:"trofeu",cor:"emerald",rot:"Melhor posição",valor:n?h(n.ativo.ticker):"—",sub:n?`${P(n.rent)} · ${e.brl(n.valor)}`:""})}
        ${z({ic:"alerta",cor:"rose",rot:"Pior posição",valor:i?h(i.ativo.ticker):"—",sub:i?`${P(i.rent)} · ${e.brl(i.valor)}`:""})}
        <div class="kpi bg-white rounded-2xl shadow-sm p-3.5 min-w-0">
          <div class="flex items-center gap-2">${Fin.icones.badge("pulso","violet","w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500">No lucro</span></div>
          <div class="text-lg font-semibold tabular-nums mt-2">${$} de ${l.length}</div>
          <div class="flex h-1.5 rounded-full overflow-hidden mt-1.5 bg-rose-200" aria-hidden="true"><div class="barra-cresce bg-emerald-500" style="width:${l.length?$/l.length*100:0}%"></div></div>
          <div class="flex justify-between text-[11px] mt-1"><span class="text-emerald-700">▲ ${$} lucro</span><span class="text-rose-700">▼ ${l.length-$} prejuízo</span></div>
        </div>
        ${z({ic:"alvo",cor:"orange",rot:"Próximo aporte",valor:d[0]&&d[0].gap>.005?h(d[0].classe.nome):d.length?"No alvo ✓":"Defina o ideal",sub:d[0]&&d[0].gap>.005?`${Math.round(d[0].gap*100)} pontos abaixo do ideal`:"simulador logo abaixo"})}
      </div>
      ${wa(d)}
      <div class="flex flex-wrap items-center gap-3 text-sm px-1">
        <span class="text-slate-500 mr-auto">${a.abertas.length} ${a.abertas.length===1?"ativo":"ativos"} · ${a.contasSaldo.length} ${a.contasSaldo.length===1?"conta":"contas"} por saldo</span>
        <button data-act="todas-classes" class="text-prim-700 font-semibold hover:underline">Abrir/fechar tudo</button>
        <button data-act="carga" class="text-prim-700 font-semibold hover:underline">📥 Colar posição</button>
      </div>
      ${m}
      ${r.length?`<details class="bg-white rounded-2xl shadow-sm p-4"><summary class="cursor-pointer text-sm font-medium">Posições encerradas (${r.length})</summary>
        <ul class="mt-2 text-sm divide-y divide-slate-100">${r.map(b=>`<li><button data-ativo="${b.ativo.id}" class="w-full flex justify-between gap-2 py-1.5 hover:bg-slate-50 text-left">
          <span>${h(b.ativo.ticker)} <span class="text-xs text-slate-400">${h(b.conta?.nome||"")}</span></span>
          <span class="tabular-nums text-right ${O(b.realizado)}">realizado ${e.brl(b.realizado)} · proventos ${e.brl(b.proventos)}</span></button></li>`).join("")}</ul></details>`:""}`}function wa(a){return a.length?`<details class="inv-acc bg-white rounded-2xl shadow-sm min-w-0" ${Fin.state.invSimAberto?"open":""} data-sim>
      <summary class="px-4 py-3 flex items-center gap-3">${Fin.icones.badge("planta","emerald","w-9 h-9","w-5 h-5")}
        <span class="flex-1 min-w-0"><span class="block font-semibold">Para onde vai o próximo aporte?</span><span class="block text-xs text-slate-500">Digite o valor: o app divide pelo seu % ideal.</span></span>
        <span class="inv-acc-chev text-slate-400" aria-hidden="true">▸</span></summary>
      <div class="px-4 pb-4 border-t border-slate-100 pt-3 space-y-3">
        <label class="field max-w-xs"><span>Vou investir (R$)</span><input id="sim-valor" class="input tabular-nums" inputmode="decimal" placeholder="1.000,00" value="${h(Fin.state.invSimValor||"")}"></label>
        <div id="sim-resultado" class="text-sm"></div>
        <p class="text-[11px] text-slate-500">Conta só o rebalanceamento pelo seu % ideal. Não é recomendação de investimento: a escolha dos ativos é sua.</p>
      </div></details>`:y(`<div class="flex flex-wrap items-center gap-3">${Fin.icones.badge("planta","emerald","w-10 h-10","w-5 h-5")}
        <p class="text-sm text-slate-600 flex-1 min-w-[12rem]"><b>Simulador de aporte:</b> diga quanto quer ter em cada tipo de investimento e o app mostra para onde mandar cada real do próximo aporte.</p>
        <button data-act="alocacao" class="btn btn-ghost">Definir % ideal</button></div>`)}function ya(a){const t=f().resumo(),s=f().alocacao(t).filter(i=>i.ideal!=null),o=t.patrimonio+a,r=s.map(i=>({a:i,falta:Math.max(0,i.ideal*o-i.valor)})),l=r.reduce((i,$)=>i+$.falta,0);return a>0?`<ul class="space-y-2.5">${r.map(i=>({...i,vai:l>0?i.falta/l*Math.min(a,l)+(a>l?(a-l)*i.a.ideal:0):a*i.a.ideal})).filter(i=>i.vai>=.5).sort((i,$)=>$.vai-i.vai).map(i=>`<li>
      <div class="flex items-center gap-2"><span class="flex-1 truncate">${i.a.classe.icone} ${h(i.a.classe.nome)}</span><b class="tabular-nums">${e.brl(i.vai)}</b><span class="text-xs text-slate-500 w-10 text-right">${Math.round(i.vai/a*100)}%</span></div>
      <div class="mt-1">${B(i.vai/a,N[i.a.classe.id]||M.aplicado,"h-1.5")}</div></li>`).join("")}</ul>`:'<p class="text-slate-500">Informe um valor para ver a divisão.</p>'}function Fa(a,t){const s=a.ativo;return`<tr data-ativo="${s.id}" class="cursor-pointer hover:bg-emerald-50/60">
      <td><div class="font-medium">${h(s.ticker)}</div><div class="text-[11px] text-slate-400">${h(a.conta?.nome||"")}${s.nome?` · ${h(s.nome)}`:""}</div></td>
      <td class="num">${e.qtd(a.qtd)}</td>
      <td class="num">${e.moeda(a.pm,a.moeda)}</td>
      <td class="num">${a.semCotacao?'<span class="text-amber-800">! sem preço</span>':`${e.moeda(s.preco,a.moeda)}<div class="text-[11px] text-slate-400">${e.date(s.precoEm).slice(0,5)}</div>`}</td>
      <td class="num font-medium">${e.brl(a.valor)}${a.moeda==="USD"?`<div class="text-[11px] text-slate-400">${e.moeda(a.valorMoeda,"USD")}</div>`:""}</td>
      <td class="num ${O(a.rent)}">${P(a.rent)}</td>
      <td class="num text-slate-500">${e.pct(a.valor/t)}</td>
    </tr>`}function ka(a,t){return`<tr data-conta-saldo="${a.conta.id}" class="cursor-pointer hover:bg-emerald-50/60">
      <td><div class="font-medium">${a.conta.icone||"🏦"} ${h(a.conta.nome)}</div><div class="text-[11px] text-slate-400">${a.ultimoSaldo?`saldo em ${e.date(a.ultimoSaldo)}`:"aportes − resgates"}</div></td>
      <td class="num">—</td><td class="num text-slate-500">aplicado<br>${e.brl(a.investido)}</td><td class="num">—</td>
      <td class="num font-medium">${e.brl(a.valor)}</td>
      <td class="num ${O(a.rent)}">${P(a.rent)}</td>
      <td class="num text-slate-500">${e.pct(a.valor/t)}</td>
    </tr>`}function Ma(a,t){const s=a.ativo;return`<li><button data-ativo="${s.id}" class="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50">
      <span class="min-w-0 flex-1"><span class="block font-medium">${h(s.ticker)} <span class="text-[11px] text-slate-400 font-normal">${e.pct(a.valor/t)}</span></span>
        <span class="block text-[11.5px] text-slate-500 truncate">${e.qtd(a.qtd)} × ${e.moeda(a.pm,a.moeda)} · ${a.semCotacao?'<span class="text-amber-800">sem preço</span>':`hoje ${e.moeda(s.preco,a.moeda)}`}</span></span>
      <span class="text-right shrink-0"><span class="block text-sm font-semibold tabular-nums">${e.brl(a.valor)}</span><span class="block text-xs tabular-nums ${O(a.rent)}">${P(a.rent)}</span></span></button></li>`}function Sa(a,t){return`<li><button data-conta-saldo="${a.conta.id}" class="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50">
      <span class="min-w-0 flex-1"><span class="block font-medium truncate">${a.conta.icone||"🏦"} ${h(a.conta.nome)} <span class="text-[11px] text-slate-400 font-normal">${e.pct(a.valor/t)}</span></span>
        <span class="block text-[11.5px] text-slate-500">aplicado ${e.brl(a.investido)}</span></span>
      <span class="text-right shrink-0"><span class="block text-sm font-semibold tabular-nums">${e.brl(a.valor)}</span><span class="block text-xs tabular-nums ${O(a.rent)}">${P(a.rent)}</span></span></button></li>`}function ja(a){const t=a.proventos,s=f().metas().find(d=>d.tipo==="proventos"),o=Fin.reserva.calcular(),r=Fin.state.invPvVisao||"mensal",l=[...new Set(Object.keys(t.porMes).map(d=>d.slice(0,4)))].sort().reverse(),n=Math.max(0,...Object.values(t.porMes)),i=d=>d?`<td class="num" style="background:rgba(12,163,12,${(.06+d/(n||1)*.34).toFixed(2)})">${e.brl(d).replace("R$","").trim()}</td>`:'<td class="num text-slate-300">—</td>',$=d=>Object.entries(t.porMes).filter(([x])=>x.startsWith(d)).reduce((x,[,m])=>x+m,0);return`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${z({ic:"moedas",cor:"emerald",rot:"Total recebido",valor:e.brl(t.total),sub:"desde o início"})}
        ${z({ic:"planta",cor:"amber",rot:"Últimos 12 meses",valor:e.brl(t.doze),sub:`média ${e.brl(t.mediaMensal)}/mês`})}
        ${z({ic:"calendario",cor:"sky",rot:`Em ${e.monthShort(e.currentYM())}`,valor:e.brl(t.mes),sub:"recebido neste mês"})}
        ${z({ic:"relogio",cor:"violet",rot:"A receber",valor:e.brl(t.totalAReceber),sub:`${t.aReceber.length} pagamento(s) anunciado(s)`})}
      </div>
      ${y(`<div class="flex flex-wrap items-center gap-4">
        ${U(s?t.mediaMensal/(s.alvo||1):o.base?t.mediaMensal/o.base:0,M.proventos,s?`${Math.round(Math.min(1,t.mediaMensal/(s.alvo||1))*100)}%`:o.base?`${Math.round(Math.min(1,t.mediaMensal/o.base)*100)}%`:"—",72,8)}
        <div class="flex-1 min-w-[14rem]">
          <div class="font-semibold">${s?`Meta de renda passiva: ${e.brl(s.alvo)}/mês`:"Rumo à independência"}</div>
          <p class="text-sm text-slate-600">${s?`Você recebe em média <b>${e.brl(t.mediaMensal)}</b> por mês${t.mediaMensal<s.alvo?`; faltam <b>${e.brl(s.alvo-t.mediaMensal)}</b>.`:". Meta alcançada! 🎉"}`:o.base?`A média de <b>${e.brl(t.mediaMensal)}</b> por mês paga ${e.pct(t.mediaMensal/o.base)} do seu custo essencial (${e.brl(o.base)}).`:`Média de <b>${e.brl(t.mediaMensal)}</b> por mês nos últimos 12 meses.`}</p>
        </div>
        ${s?"":'<button data-act="nova-meta" class="btn btn-ghost">🎯 Criar meta de renda</button>'}</div>`)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-4 items-start">
        ${y(`<div class="flex items-center justify-between gap-3 flex-wrap mb-3">${S("barras","emerald","Proventos recebidos")}${H("pv",r,[["mensal","12 meses"],["anual","Por ano"]])}</div>
          ${r==="anual"?l.length?`<ul class="space-y-2.5">${l.map(d=>{const x=$(d),m=Math.max(...l.map($))||1;return`<li class="text-sm"><div class="flex justify-between"><span class="font-medium">${d}</span><span class="tabular-nums">${e.brl(x)}</span></div><div class="mt-1">${B(x/m,M.proventos,"h-2.5")}</div></li>`}).join("")}</ul>`:'<p class="text-sm text-slate-500">Nenhum provento ainda.</p>':'<div id="inv-proventos" class="w-full min-w-0 overflow-hidden"></div>'}`)}
        <div class="space-y-4 min-w-0">${y(`${S("calendario","sky","Próximos pagamentos","mb-3")}
          ${t.aReceber.length?`<ol class="relative border-l-2 border-slate-100 ml-2 space-y-3">${t.aReceber.slice(0,8).map(d=>`
            <li class="pl-4 relative"><span class="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-sky-500 ring-4 ring-white" aria-hidden="true"></span>
              <button data-mov="${d.mov.id}" class="w-full flex justify-between gap-2 text-left text-sm hover:underline"><span><b>${h(d.ativo?.ticker||"—")}</b> <span class="text-slate-500">${e.date(d.data)}</span></span><span class="tabular-nums">${e.brl(d.valor)}</span></button></li>`).join("")}</ol>`:'<p class="text-sm text-slate-500">Nenhum pagamento anunciado. Quando a empresa anunciar, lance o provento com a data de pagamento futura.</p>'}`)}
        ${y(`${S("trofeu","amber","Quem mais paga (12 meses)","mb-3")}${t.porAtivo.length?Fin.charts.hbars(t.porAtivo.slice(0,6)):'<p class="text-sm text-slate-500">Nenhum provento nos últimos 12 meses.</p>'}`)}</div>
      </div>
        ${y(`${S("tabela","slate","Mês a mês","mb-2")}${l.length?`<div class="table-wrap"><table class="w-full text-xs"><thead><tr><th>Ano</th>${Y.map(d=>`<th class="text-right">${d}</th>`).join("")}<th class="text-right">Total</th></tr></thead>
          <tbody>${l.map(d=>`<tr><td class="font-medium">${d}</td>${Y.map((x,m)=>i(t.porMes[`${d}-${String(m+1).padStart(2,"0")}`])).join("")}<td class="num font-semibold">${e.brl($(d))}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Sem dados.</p>'}`)}
      ${y(`<div class="flex items-center justify-between mb-2">${S("lista","slate","Meus proventos")}
        <button data-act="novo-provento" class="text-sm text-prim-700 font-semibold hover:underline">＋ Provento</button></div>
        ${t.lista.length?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Data</th><th>Ativo</th><th>Tipo</th><th class="text-right">Valor</th><th class="text-right">Em R$</th><th>Situação</th></tr></thead>
        <tbody>${t.lista.slice(0,60).map(d=>`<tr data-mov="${d.mov.id}" class="cursor-pointer hover:bg-emerald-50/60">
          <td class="tabular-nums">${e.date(d.data)}</td><td class="font-medium">${h(d.ativo?.ticker||"—")}</td>
          <td>${h({dividendo:"Dividendo",jcp:"JCP",rendimento:"Rendimento",outro:"Outro"}[d.mov.subtipo]||"Provento")}</td>
          <td class="num">${e.moeda(d.valorMoeda,d.moeda)}</td><td class="num">${e.brl(d.valor)}</td>
          <td>${d.futuro?'<span class="text-sky-700">○ A receber</span>':'<span class="text-emerald-700">✓ Recebido</span>'}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Nenhum provento registrado. Use “＋ Provento” ou importe o extrato da B3.</p>'}`)}`}function Ca(a){const t=Fin.state.invPatPer||"12",s=Fin.state.invPatVisao||"classe",o=a.patrimonio||0;let r;if(s==="ativo"){const n=[...a.abertas.map(d=>({label:d.ativo.ticker,valor:d.valor*d.peso})),...a.contasSaldo.map(d=>({label:d.conta.nome,valor:d.valor*d.peso}))].filter(d=>d.valor>.005).sort((d,x)=>x.valor-d.valor),i=n.slice(0,11),$=n.slice(11).reduce((d,x)=>d+x.valor,0);r=[...i,...$>0?[{label:`Outros (${n.length-11})`,valor:$}]:[]].map((d,x)=>({...d,cor:Q[x%Q.length]}))}else s==="conta"?r=f().contasVisiveis().map((n,i)=>({label:n.nome,icone:n.icone||"🏦",valor:a.porConta[n.id]||0,cor:Q[i%Q.length]})).filter(n=>n.valor>.005).sort((n,i)=>i.valor-n.valor):r=f().alocacao(a).filter(n=>n.valor>.005).map(n=>({label:n.classe.nome,icone:n.classe.icone,valor:n.valor,cor:N[n.classe.id]||"#94a3b8"}));const l=o?a.exterior/o:0;return`
      ${y(`<div class="flex items-center justify-between gap-3 flex-wrap mb-2">${S("alta","emerald","Evolução do patrimônio")}
        ${H("pat-per",t,[["12","12 meses"],["24","2 anos"],["tudo","Tudo"]])}</div>
        <div class="mb-2">${Fin.charts.legend([{label:"Valor aplicado",color:M.aplicado},{label:"Ganho de capital",color:M.ganho}])}</div>
        <div id="inv-evolucao" data-meses="${t}" class="w-full min-w-0 overflow-hidden"></div>
        <p class="text-xs text-slate-400 mt-1">Meses sem patrimônio registrado mostram só o aplicado · <button data-act="foto" class="text-prim-700 font-medium hover:underline">informar mês passado</button></p>`)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-4 items-start">
        ${y(`<div class="flex items-center justify-between gap-3 flex-wrap mb-3">${S("pizza","violet","Composição")}
          ${H("pat-visao",s,[["classe","Tipo"],["ativo","Ativo"],["conta","Conta"]])}</div>
          ${r.length?Fin.charts.rosca(r,{tam:190,label:"Composição do patrimônio",centro:{rotulo:"Patrimônio",valor:e.brl(o)}}):'<p class="text-sm text-slate-500">Sem dados.</p>'}`)}
        <div class="space-y-4">
          ${y(`${S("globo","sky","Brasil × exterior","mb-3")}
            <div class="flex h-3 rounded-full overflow-hidden" aria-hidden="true"><div class="barra-cresce" style="width:${(1-l)*100}%;background:#10a37f"></div><div style="width:${l*100}%;background:#2a78d6"></div></div>
            <div class="flex justify-between text-sm mt-2"><span><span class="inline-block w-2.5 h-2.5 rounded-full mr-1" style="background:#10a37f"></span>Brasil <b class="tabular-nums">${e.pct(1-l)}</b></span>
              <span><span class="inline-block w-2.5 h-2.5 rounded-full mr-1" style="background:#2a78d6"></span>Exterior <b class="tabular-nums">${e.pct(l)}</b></span></div>
            <p class="text-xs text-slate-500 mt-1">Exterior: stocks, REITs e ETFs internacionais (${e.brl(a.exterior)}).</p>`)}
          ${y(`<div class="flex items-center justify-between mb-3">${S("alvo","orange","Atual × ideal")}
            <button data-act="alocacao" class="text-sm text-prim-700 font-medium hover:underline">Definir % ideal</button></div>${Aa(f().alocacao(a))}`)}
        </div>
      </div>`}function Aa(a){return a.length?`<ul class="space-y-3">${a.map(t=>{const s=t.ideal!=null?t.atual-t.ideal:null,o=s!=null&&Math.abs(s)>=.05?`<span class="text-amber-800">${s>0?"▲ acima":"▼ abaixo"} do ideal</span>`:s!=null?'<span class="text-emerald-700">✓ no alvo</span>':"";return`<li class="text-sm">
        <div class="flex items-center gap-2"><span class="truncate flex-1">${t.classe.icone} ${h(t.classe.nome)}</span>
          <span class="tabular-nums">${e.brl(t.valor)}</span></div>
        <div class="relative mt-1">${B(t.atual,N[t.classe.id]||M.aplicado,"h-2.5")}
          ${t.ideal!=null?`<span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-800" style="left:${Math.min(100,t.ideal*100)}%"></span>`:""}</div>
        <div class="flex justify-between text-xs text-slate-500 mt-0.5"><span>${e.pct(t.atual)}${t.ideal!=null?` / ideal ${e.pct(t.ideal)}`:""}</span>${o}</div>
      </li>`}).join("")}</ul>`:'<p class="text-sm text-slate-500">Sem ativos ainda.</p>'}function qa(a){const t=f().acumulada(a.slice(-12)),s=f().acumulada(a),o=[...a].reverse().find(v=>v.rent!=null),r=G(a),l=G(a.slice(-12)),n=o?G([o]):null,i=Fin.state.invRentPer||"12",$=[...new Set(a.map(v=>v.ym.slice(0,4)))].sort().reverse(),d=new Map(a.map(v=>[v.ym,v])),x=v=>{if(v==null)return'<td class="num text-slate-300">—</td>';const E=Math.min(1,Math.abs(v)/.06);return`<td class="num" style="background:${v>=0?`rgba(12,163,12,${.08+E*.3})`:`rgba(208,59,59,${.08+E*.3})`}">${v<0?"−":""}${e.pct(Math.abs(v))}</td>`},m=Fin.storage.list("invHist").filter(v=>v.informado&&!v.fonte).sort((v,E)=>E.id.localeCompare(v.id)),b=(v,E,D,I,c,g)=>`<div class="kpi bg-white rounded-2xl shadow-sm p-3.5 min-w-0">
      <div class="flex items-center gap-2">${Fin.icones.badge(v,E,"w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500">${D}</span></div>
      <div class="text-xl font-semibold tabular-nums mt-2 ${O(I)}">${I!=null?P(I):"—"}</div>
      <div class="flex flex-wrap items-center gap-1.5 mt-1">${c?`${ma(c.rent,c.cdi)}<span class="text-[11.5px] text-slate-500">até ${e.monthShort(c.ate)}: ${e.pct(c.rent)} × CDI ${e.pct(c.cdi)}</span>`:`<span class="text-[11.5px] text-slate-500">${g}</span>`}</div></div>`;return`
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        ${b("trofeu","emerald","Desde o início",s,r,"acumulada")}
        ${b("calendario","blue","Últimos 12 meses",t,l,"composta mês a mês")}
        ${b("relogio","violet",o?`Último mês (${e.monthShort(o.ym)})`:"Último mês",o?.rent??null,n,"CDI do mês ainda não publicado")}
      </div>
      ${y(`<div class="flex items-center justify-between gap-3 flex-wrap mb-2">${S("linha","blue","Sua carteira × CDI × inflação")}
        ${H("rent-per",i,[["12","12 meses"],["24","2 anos"],["tudo","Tudo"]])}</div>
        <div class="mb-2">${Fin.charts.legend([{label:"Carteira",color:M.aplicado},{label:"CDI",color:M.cdi},{label:"Inflação (IPCA)",color:M.ipca}])}</div>
        <div id="inv-comparacao" class="w-full min-w-0 overflow-hidden"></div>
        <p class="text-xs text-slate-500 mt-1">Rentabilidade acumulada no período. CDI e IPCA: Banco Central do Brasil (atualizados uma vez por dia).</p>`)}
      ${y(`<div class="flex items-center justify-between gap-2 mb-2 flex-wrap">${S("tabela","emerald","Mês a mês")}
        <button data-act="foto" class="text-sm text-prim-700 font-semibold hover:underline">＋ Patrimônio de mês passado</button></div>
        ${a.some(v=>v.rent!=null)?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Ano</th>${Y.map(v=>`<th class="text-right">${v}</th>`).join("")}<th class="text-right">Ano</th><th class="text-right">CDI</th></tr></thead>
          <tbody>${$.map(v=>{const E=Array.from({length:12},(c,g)=>d.get(`${v}-${String(g+1).padStart(2,"0")}`)),D=f().acumulada(E.filter(Boolean)),I=G(E.filter(Boolean));return`<tr><td class="font-medium">${v}</td>${E.map(c=>x(c?.rent??null)).join("")}${x(D)}<td class="num text-slate-500">${I?e.pct(I.cdi):"—"}</td></tr>`}).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">A rentabilidade aparece quando houver o patrimônio de dois meses seguidos. O app guarda o deste mês sozinho; para os anteriores, informe o patrimônio.</p>'}
        <p class="text-xs text-slate-500 mt-2">Cálculo: (patrimônio final − inicial − aportes líquidos + proventos) ÷ (patrimônio inicial + metade dos aportes). Acumulado = composto. A coluna CDI soma os mesmos meses da carteira que já têm CDI publicado.</p>`)}
      ${m.length?y(`${S("calendario","slate","Meses informados","mb-2")}<ul class="text-sm divide-y divide-slate-100">${m.map(v=>`
        <li><button data-foto="${v.id}" class="w-full flex justify-between py-1.5 hover:bg-slate-50"><span>${e.monthLong(v.id)}</span>
          <span class="tabular-nums">${e.brl(v.patrimonio)}${v.manual?` <span class="text-xs text-slate-400">aplicado ${e.brl(v.investido)}</span>`:""}</span></button></li>`).join("")}</ul>`):""}`}function Ra(a){const t=Fin.state.invRentPer||"12";let s=a.filter(n=>n.rent!=null);t!=="tudo"&&(s=s.slice(-Number(t)));const o=Fin.indices.mensal(),r=s.length?[e.addMonths(s[0].ym,-1),...s.map(n=>n.ym)]:[],l=n=>{let i=1,$=!1;return r.map((d,x)=>{if(x===0)return{ym:d,valor:0};const m=n(d,x);return m==null||$?($=$||d!==e.currentYM(),{ym:d,valor:null}):(i*=1+m,{ym:d,valor:i-1})})};return[{label:"Carteira",color:M.aplicado,grossa:!0,valores:l((n,i)=>s[i-1].rent)},{label:"CDI",color:M.cdi,valores:l(n=>o.cdi[n]??null)},{label:"Inflação (IPCA)",color:M.ipca,tracejada:!0,valores:l(n=>o.ipca[n]??null)}]}function Ea(a,t){const s=Fin.invDiag.avaliar(a,t),o={emerald:"#0ca30c",sky:"#0ea5e9",amber:"#fab219",rose:"#d03b3b"}[s.nivel.cor],r=s.nota>=80?"Sua carteira cumpre quase todos os pontos. Mantenha a rotina de aportes e o check-up em dia.":s.nota>=60?"Boa base. Os pontos pendentes abaixo mostram onde ajustar.":"Alguns pontos importantes estão pendentes. Comece pelos de Proteção: a reserva vem antes de buscar rentabilidade.",l=n=>`<li><button data-ativo="${n.ativo.id}" class="w-full flex justify-between gap-2 py-1.5 text-sm hover:bg-slate-50 rounded text-left"><span class="font-medium">${h(n.ativo.ticker)}</span><span class="tabular-nums ${O(n.rent)}">${P(n.rent)}</span></button></li>`;return`
      ${y(`<div class="flex flex-wrap items-center gap-5">
        ${U(s.nota/100,o,`<span class="text-2xl">${s.nota}</span>`,112,11)}
        <div class="flex-1 min-w-[14rem]">
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500">Check-up da carteira</div>
          <div class="text-2xl font-semibold mt-0.5">${s.nivel.nome}</div>
          <p class="text-sm text-slate-600 mt-1">${r}</p>
        </div>
        <div class="grid grid-cols-5 gap-1 sm:gap-2 w-full lg:w-auto">${s.pilares.map(n=>`
          <a href="#pilar-${n.id}" class="flex flex-col items-center gap-1 text-center rounded-xl hover:bg-slate-50 p-1.5" title="${n.nome}">
            ${U((n.nota??0)/100,n.nota==null?"#cbd5e1":n.nota>=80?"#0ca30c":n.nota>=50?"#fab219":"#d03b3b",n.nota==null?"—":n.nota,48,5)}
            <span class="text-[10px] sm:text-[11px] text-slate-600 leading-tight break-words max-w-full">${n.nome}</span></a>`).join("")}</div>
      </div>`)}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        ${s.pilares.map(n=>`<section id="pilar-${n.id}" class="bg-white rounded-2xl shadow-sm p-4 min-w-0 inv-entra">
          <div class="flex items-center justify-between gap-2 mb-2">${S(n.icone,n.cor,n.nome)}
            <span class="text-xs text-slate-500">${n.nota==null?"sem dados":`${n.cumpridas} de ${n.cumpridas+n.pendentes} ✓`}</span></div>
          <ul class="divide-y divide-slate-100">${n.itens.map(i=>`
            <li class="py-2.5 flex gap-3">
              <span class="w-6 h-6 rounded-full grid place-items-center text-xs font-bold shrink-0 ${i.ok==null?"bg-slate-100 text-slate-400":i.ok?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-800"}" aria-label="${i.ok==null?"sem dados":i.ok?"cumpre":"pendente"}">${i.ok==null?"–":i.ok?"✓":"!"}</span>
              <span class="min-w-0 flex-1"><span class="block text-sm ${i.ok==null?"text-slate-500":"font-medium"}">${i.titulo}</span>
                <span class="block text-xs text-slate-500">${h(i.detalhe).replace(/&lt;b&gt;|&lt;\/b&gt;/g,"")}</span>
                ${i.acao&&i.ok===!1?`<button data-act="${i.acao[1]}" class="text-xs text-prim-700 font-semibold hover:underline mt-0.5">${i.acao[0]} →</button>`:""}</span>
            </li>`).join("")}</ul></section>`).join("")}
        ${y(`${S("trofeu","emerald","Destaques de desempenho","mb-2")}
          <div class="grid grid-cols-2 gap-4">
            <div><div class="text-xs font-semibold text-emerald-700 mb-1">▲ Melhores</div><ul>${s.melhores.map(l).join("")||'<li class="text-sm text-slate-400">—</li>'}</ul></div>
            <div><div class="text-xs font-semibold text-rose-700 mb-1">▼ Piores</div><ul>${s.piores.map(l).join("")||'<li class="text-sm text-slate-400">—</li>'}</ul></div>
          </div><p class="text-[11px] text-slate-500 mt-2">Rentabilidade sobre o preço médio de cada posição.</p>`)}
      </div>
      <p class="text-xs text-slate-500 px-1">O check-up usa regras gerais de educação financeira e só os dados do app. Não é recomendação de investimento.</p>`}const Ia=[["acao","Ação (B3)"],["fii","FII (B3)"],["bdr","BDR (B3)"],["stock","Ação EUA"],["reit","REIT (EUA)"]],La={acao:"Ação",bdr:"BDR",fii:"FII",stock:"Ação EUA",reit:"REIT"};function Pa(a){const t=a.item,s=a.d,o=`
      <div class="flex items-start gap-3">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-semibold text-[15px]">${h(t.ticker)}</span>
            <span class="text-[11px] px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600">${La[t.classe]||t.classe}</span>
            ${t.naCarteira?'<span class="text-[11px] px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800">na carteira</span>':`<span class="text-[11px] px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-800">acompanhando</span>
                 <button type="button" data-radar-rem="${h(t.ticker)}" class="text-[11px] text-slate-500 hover:text-rose-700 underline" aria-label="Parar de acompanhar ${h(t.ticker)}">remover</button>`}
          </div>
          <div class="text-xs text-slate-500 truncate mt-0.5">${s?`${h(s.nome||"")}${s.nome?" · ":""}${s.moeda==="USD"?"US$ ":"R$ "}${(a.preco??0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}`:"ainda sem dados"}</div>
        </div>
        ${a.total?U(a.atende/a.total,a.atende===a.total?"#0ca30c":a.atende?"#2a78d6":"#94a3b8",`${a.atende}/${a.total}`,46,5):""}
      </div>`;return y(s?`${o}
      <ul class="mt-3 divide-y divide-slate-100">${a.criterios.map(r=>`
        <li class="py-2 flex gap-2.5">
          <span class="w-6 h-6 rounded-full grid place-items-center text-xs font-bold shrink-0 ${r.ok==null?"bg-slate-100 text-slate-400":r.ok?"bg-emerald-50 text-emerald-700":"bg-slate-100 text-slate-500"}" aria-label="${r.ok==null?"sem dados":r.ok?"atende":"não atende"}">${r.ok==null?"–":r.ok?"✓":"○"}</span>
          <div class="min-w-0 flex-1">
            <div class="text-sm"><span class="font-medium">${r.nome}</span> <span class="text-slate-600">· ${h(r.valor)}</span></div>
            <div class="text-[11.5px] text-slate-500 break-words">${h(r.conta)}</div>
          </div>
        </li>`).join("")}
      </ul>
      <p class="text-[11px] text-slate-400 mt-2">Dados de ${e.date(s.em.slice(0,10)).slice(0,5)} · ${s.fonte}${s.trimestre?` · balanço de ${e.date(s.trimestre).slice(3)}`:""}</p>`:`${o}<p class="text-sm text-slate-500 mt-3">${Fin.radar.pode(t)?"Toque em <b>Buscar dados</b> para calcular.":t.classe==="stock"||t.classe==="reit"?"Precisa da chave da Finnhub (cotações dos EUA).":"Precisa da chave da brapi (cotações da B3)."}</p>`,"inv-entra")}function Da(){if(!Fin.plano.pode("radar"))return Fin.plano.bloqueioHTML("radar");const a=Fin.radar,t=a.itens().map(m=>a.avaliar(m)),s=Fin.state.invRadarF||"todos",o=t.filter(m=>s==="todos"||(s==="acoes"?["acao","bdr"].includes(m.item.classe):s==="fiis"?m.item.classe==="fii":["stock","reit"].includes(m.item.classe))),r=m=>m.total?-m.atende/m.total:1;o.sort((m,b)=>r(m)-r(b)||m.item.ticker.localeCompare(b.item.ticker));const l=t.filter(m=>a.velho(m.d)&&a.pode(m.item)).length,n=t.filter(m=>!a.pode(m.item)).length,i=a.ultimaBusca(),$=Fin.cotacoes.usoBrapi(),d=a.formulaMagica(t),x={acoes:t.filter(m=>["acao","bdr"].includes(m.item.classe)).length,fiis:t.filter(m=>m.item.classe==="fii").length,eua:t.filter(m=>["stock","reit"].includes(m.item.classe)).length};return`
      ${y(`<div class="flex flex-wrap items-start gap-4">
        <span class="w-12 h-12 rounded-2xl grid place-items-center bg-sky-50 text-sky-700 shrink-0" aria-hidden="true">${Fin.icone("lupa","w-6 h-6")}</span>
        <div class="flex-1 min-w-[14rem]">
          <div class="text-lg font-semibold">Radar da carteira</div>
          <p class="text-sm text-slate-600 mt-0.5">Aplica métodos conhecidos do mercado (Graham, Bazin, Greenblatt e indicadores de FIIs) aos seus ativos e aos que você quiser acompanhar. Mostra a conta de cada um: a decisão é sua.</p>
          <p class="text-xs text-slate-500 mt-1.5">${i?`Última busca ${Fin.cotacoes.idade(i)}`:"Nenhuma busca ainda"} · os dados valem 7 dias (balanços mudam a cada trimestre) · brapi este mês: ${$.n} de ${$.limite} consultas</p>
        </div>
        <div class="flex flex-col gap-2 w-full sm:w-auto">
          <button data-act="radar-buscar" data-forcar="${l?"0":"1"}" class="btn btn-primary min-h-[44px]">${Fin.icone("reciclar","w-4 h-4")} ${l?`Buscar dados (${l})`:"Buscar de novo"}</button>
          <span data-radar-status class="text-xs text-slate-500 text-center min-h-[1rem]"></span>
        </div>
      </div>
      ${n?`<p class="text-sm bg-sky-50 text-sky-900 rounded-xl px-3 py-2 mt-3"><span aria-hidden="true">ⓘ</span> ${n} ativo(s) precisam da sua chave gratuita de cotações. <button data-act="chaves" class="underline font-medium">Ligar em 3 passos</button></p>`:""}`)}

      ${t.length?`<div class="flex flex-wrap items-center gap-2">
        ${H("radar-f",s,[["todos",`Todos (${t.length})`],...x.acoes?[["acoes",`Ações (${x.acoes})`]]:[],...x.fiis?[["fiis",`FIIs (${x.fiis})`]]:[],...x.eua?[["eua",`Exterior (${x.eua})`]]:[]])}
      </div>`:""}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        ${o.map(Pa).join("")||y('<p class="text-sm text-slate-500">Nenhuma ação, FII, stock ou REIT na carteira ainda. Acompanhe um ativo abaixo para ver como o Radar funciona.</p>')}
      </div>

      ${d.length&&(s==="todos"||s==="acoes"||s==="eua")?y(`${S("trofeu","amber","Fórmula Mágica entre os seus ativos","mb-1")}
        <p class="text-xs text-slate-500 mb-2">Ordem de Joel Greenblatt: soma da posição em <b>lucro ÷ preço</b> com a posição em <b>retorno sobre o capital</b>. Compara só as ações do seu Radar, não o mercado.</p>
        <ol class="divide-y divide-slate-100">${d.map((m,b)=>`
          <li class="py-2 flex items-center gap-3 text-sm">
            <span class="w-6 text-center font-semibold text-slate-500">${b+1}º</span>
            <span class="font-medium w-16">${h(m.a.item.ticker)}</span>
            <span class="flex-1 text-xs text-slate-500">lucro/preço ${(m.ey*100).toFixed(1).replace(".",",")}% (${m.pEy}º) · ${m.a.d.roic!=null?"ROIC":"ROE"} ${(m.ret*100).toFixed(1).replace(".",",")}% (${m.pRet}º)</span>
          </li>`).join("")}
        </ol>`):""}

      ${y(`${S("mais","sky","Acompanhar outro ativo","mb-1")}
        <p class="text-xs text-slate-500 mb-3">Coloque no Radar um ativo que você ainda não tem (até 30). Cada um usa 1 consulta da sua chave por semana.</p>
        <form data-radar-form class="flex flex-wrap gap-2 items-end">
          <label class="field flex-1 min-w-[8rem]"><span>Código</span><input name="ticker" class="input uppercase" placeholder="ITSA4" autocomplete="off" maxlength="12" required></label>
          <label class="field w-40"><span>Tipo</span><select name="classe" class="input">${Ia.map(([m,b])=>`<option value="${m}">${b}</option>`).join("")}</select></label>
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
      <p class="text-xs text-slate-500 px-1">O Radar aplica fórmulas públicas aos dados de cada ativo. <b>Não é recomendação de compra ou venda</b> nem análise de valores mobiliários; resultados passados não garantem os futuros.</p>`}const _={b3:"B3",i10:"Investidor 10",nota:"Nota",nomad:"Nomad",caixinha:"Caixinha",manual:"Manual"},ta=["data","ativo","qtd","preco","total","brl"],Ta=()=>!!(j.tipo||j.origem||ta.some(a=>j[a]));function ea(a){const t=new Set(a),s=new Date().toISOString();Fin.storage.set("invMovs",Fin.storage.list("invMovs").flatMap(o=>t.has(o.id)?o.ext?[{...o,substituido:!0,excluido:!0,atualizadoEm:s}]:[]:[o]))}function za(){const a=new Map(f().ativos().map(c=>[c.id,c])),t=new Map(f().contas().map(c=>[c.id,c])),s=Fin.parsers.normalize,o=s(j.busca),r=Fin.state.invFiltroAtivo||"",l=new Set(f().contasVisiveis().map(c=>c.id)),n=c=>s(c).replace(/\s/g,""),i=ta.filter(c=>j[c]).map(c=>[c,n(j[c])]),$=c=>{const g=a.get(c.ativo),q=t.get(c.conta),C=g?.moeda||q?.moeda||"BRL",L=Number(c.qtd)||0,p=Number(c.preco)||0,u=c.valor!=null?Number(c.valor):c.tipo==="venda"?L*p-(c.taxas||0):L*p+(c.taxas||0),F=C==="USD"?c.cambio||f().dolarAtual()||0:1,w=c.tipo==="desdobramento"||c.tipo==="grupamento",k=c.tipo==="provento"||!c.ativo;return{m:c,a:g,c:q,data:e.date(c.data),ativo:`${g?.ticker||q?.nome||"—"} ${g&&q?.nome||""}`,qtd:w?`1 → ${e.qtd(c.fator)}`:!k&&c.qtd!=null?e.qtd(c.qtd):"",preco:!k&&c.preco!=null?e.moeda(c.preco,C):"",total:w?"":e.moeda(u,C),brl:w||C!=="USD"?"":e.brl(u*F)}},d=f().movs().filter(c=>!(!l.has(c.conta||a.get(c.ativo)?.conta)||j.conta&&c.conta!==j.conta||r&&c.ativo!==r||o&&!s(`${a.get(c.ativo)?.ticker||""} ${c.obs||""} ${t.get(c.conta)?.nome||""}`).includes(o))),x=[...new Set(d.map(c=>_[c.origem]?c.origem:"manual"))],m=d.filter(c=>{if(j.tipo&&c.tipo!==j.tipo||j.origem&&(_[c.origem]?c.origem:"manual")!==j.origem)return!1;if(!i.length)return!0;const g=$(c);return i.every(([q,C])=>n(g[q]).includes(C))}).sort((c,g)=>(g.data||"").localeCompare(c.data||"")||(g.criadoEm||"").localeCompare(c.criadoEm||"")),b=(c,g,q)=>`<option value="${h(c)}" ${c===q?"selected":""}>${h(g)}</option>`,v=(c,g,q)=>`<input data-mvf="${c}" class="input !py-1 !px-2 text-xs font-normal ${q}" value="${h(j[c])}" placeholder="filtrar" aria-label="Filtrar ${g}">`,E=f().fluxos(),I=Array.from({length:12},(c,g)=>e.addMonths(e.currentYM(),g-11)).reduce((c,g)=>({e:c.e+(E[g]?.entra||0),v:c.v+(E[g]?.sai||0)}),{e:0,v:0});return`
      ${y(`<div class="flex items-start justify-between gap-3 flex-wrap mb-2">${S("barras","emerald","Aportes e retiradas (12 meses)")}
        ${Fin.charts.legend([{label:"Compras e aportes",color:M.ganho},{label:"Vendas e resgates",color:M.vendas}])}</div>
        <div id="inv-fluxos" class="w-full min-w-0 overflow-hidden"></div>
        <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm mt-2"><span>Entrou <b class="tabular-nums text-emerald-700">${e.brl(I.e)}</b></span><span>Saiu <b class="tabular-nums text-orange-700">${e.brl(I.v)}</b></span><span>Líquido <b class="tabular-nums">${e.brl(I.e-I.v)}</b></span></div>`)}
      ${y(`<div class="grid grid-cols-2 gap-2">
        <input id="mv-busca" type="search" class="input" placeholder="Buscar ticker…" value="${h(j.busca)}" aria-label="Buscar">
        <select id="mv-conta" class="input" aria-label="Conta">${b("","Todas as contas",j.conta)}${f().contasVisiveis().map(c=>b(c.id,c.nome,j.conta)).join("")}</select>
        ${r?`<button data-act="limpar-ativo" class="chip is-active">${h(a.get(r)?.ticker||"")} ✕</button>`:""}
      </div>`)}
      <div class="flex flex-wrap items-center gap-2 px-1">
        <p class="text-xs text-slate-500 flex-1">${m.length} movimentações${m.length>300?" (mostrando as 300 mais recentes; use os filtros)":""}</p>
        ${Ta()?'<button data-act="limpar-colunas" class="chip">Limpar filtros das colunas</button>':""}
        <button data-act="excluir-sel" class="btn btn-danger-ghost !py-1.5" hidden>Excluir selecionadas</button>
      </div>
      ${y(`<div class="table-wrap"><table class="w-full"><thead>
        <tr><th>Data</th><th>Tipo</th><th>Ativo / conta</th><th>Origem</th><th class="text-right">Qtd</th><th class="text-right">Preço</th><th class="text-right">Total</th><th class="text-right">Em R$</th>
          <th class="text-right sticky right-0 bg-white"><input type="checkbox" data-sel-todas class="accent-prim-600" aria-label="Selecionar todas as linhas mostradas"></th></tr>
        <tr><th>${v("data","data","w-24")}</th>
          <th><select data-mvf="tipo" class="input !py-1 !px-2 text-xs font-normal w-28" aria-label="Filtrar tipo">${b("","Todos",j.tipo)}${Object.entries(f().TIPOS).map(([c,g])=>b(c,g.nome,j.tipo)).join("")}</select></th>
          <th>${v("ativo","ativo ou conta","w-28")}</th>
          <th><select data-mvf="origem" class="input !py-1 !px-2 text-xs font-normal w-28" aria-label="Filtrar origem">${b("","Todas",j.origem)}${Object.entries(_).filter(([c])=>x.includes(c)||c===j.origem).map(([c,g])=>b(c,g,j.origem)).join("")}</select></th>
          <th class="text-right">${v("qtd","quantidade","w-16")}</th><th class="text-right">${v("preco","preço","w-20")}</th><th class="text-right">${v("total","total","w-20")}</th><th class="text-right">${v("brl","em reais","w-20")}</th>
          <th class="sticky right-0 bg-white"></th></tr></thead>
        <tbody>${m.length?m.slice(0,300).map(c=>{const g=$(c),q=f().TIPOS[c.tipo]||{nome:c.tipo,icone:""};return`<tr data-mov="${c.id}" class="cursor-pointer hover:bg-emerald-50/60">
            <td class="tabular-nums">${g.data}</td>
            <td>${q.icone} ${q.nome}</td>
            <td><span class="font-medium">${h(g.a?.ticker||g.c?.nome||"—")}</span>${g.a?` <span class="text-[11px] text-slate-400">${h(g.c?.nome||"")}</span>`:""}</td>
            <td><span class="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">${_[c.origem]||_.manual}</span></td>
            <td class="num">${g.qtd}</td><td class="num">${g.preco}</td><td class="num">${g.total}</td><td class="num">${g.brl}</td>
            <td data-sel-cel class="sticky right-0 bg-white text-right whitespace-nowrap"><input type="checkbox" data-sel="${c.id}" class="accent-prim-600 align-middle" aria-label="Selecionar linha">
              <button type="button" data-mov-del="${c.id}" class="ml-2 w-7 h-7 rounded-full text-rose-600 hover:bg-rose-50 align-middle" aria-label="Excluir esta movimentação" title="Excluir">✕</button></td></tr>`}).join(""):'<tr><td colspan="9" class="text-sm text-slate-500">Nenhuma movimentação com estes filtros.</td></tr>'}</tbody></table></div>`)}`}function Oa(a){const t=Fin.state.invObj||"metas",s=Fin.reserva.calcular(),o=Fin.caixinhas.lista(),r=f().metasVisiveis().map(n=>f().progressoMeta(n,a));return`
      <div class="grid grid-cols-3 gap-2 sm:gap-3">${[["metas","🎯","Metas",r.length?`${r.filter(n=>n.concluida).length} de ${r.length} concluídas`:"nenhuma ainda",r.length?r.reduce((n,i)=>n+i.pct,0)/r.length:0],["reserva","🛟","Reserva",s.janela?`${e.brl(s.atual)} de ${e.brl(s.ideal)}`:"faltam dados",s.ideal>0?s.atual/s.ideal:0],["caixinhas","🐷","Caixinhas",o.length?`${o.length} · ${e.brl(o.reduce((n,i)=>n+i.saldo,0))}`:"nenhuma ainda",o.filter(n=>n.alvo).length?o.filter(n=>n.alvo).reduce((n,i)=>n+i.pct,0)/o.filter(n=>n.alvo).length:0]].map(([n,i,$,d,x])=>`
        <button type="button" data-seg="obj" data-val="${n}" aria-pressed="${t===n}" class="kpi bg-white rounded-2xl shadow-sm p-3 text-left min-w-0 border-2 ${t===n?"border-prim-500":"border-transparent"}">
          <div class="flex items-center gap-2"><span class="text-xl" aria-hidden="true">${i}</span><span class="font-semibold text-sm truncate">${$}</span></div>
          <div class="text-[11.5px] text-slate-500 truncate mt-1 tabular-nums">${d}</div>
          <div class="mt-2">${B(x,x>=1?M.ganho:M.aplicado,"h-1.5")}</div></button>`).join("")}</div>
      ${t==="reserva"?Ha():t==="caixinhas"?Fin.caixinhas.html():Ua(a)}`}function Na(a){const t=a.cobertura;return t==null||!a.base?["○","bg-slate-100 text-slate-600","sem dados de despesas","#94a3b8"]:a.atual>=a.ideal?["✓","bg-emerald-50 text-emerald-800","reserva completa","#0ca30c"]:t>=3?["◐","bg-amber-50 text-amber-800","acima do mínimo (3 meses)","#fab219"]:["!","bg-rose-50 text-rose-700","abaixo do mínimo (3 meses)","#d03b3b"]}const Ba=a=>a==null?"—":`${a.toLocaleString("pt-BR",{maximumFractionDigits:1})} ${a>=.95&&a<1.05?"mês":"meses"}`;function Va(a){if(!Fin.finance.temCasal())return"";const t=Fin.membros,s=[{id:"casal",nome:"Dos dois",av:`<span class="w-7 h-7 rounded-full grid place-items-center bg-prim-600 text-white shrink-0">${Fin.icone("usuario","w-4 h-4")}</span>`},...Fin.cofre.pessoas().map(o=>({id:o.id,nome:`Só de ${t.primeiroNome(t.porId(o.id))||o.usuario}`,av:t.avatar(t.porId(o.id),{tam:"w-7 h-7",txt:"text-[10px]"})}))];return y(`
      <div class="text-sm font-medium mb-2">De quem é esta reserva?</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="De quem é a reserva">
        ${s.map(o=>`<label class="quem-opcao"><input type="radio" name="rv-dono" value="${h(o.id)}" ${a.dono===o.id?"checked":""}><span>${o.av}<span class="truncate">${h(o.nome)}</span></span></label>`).join("")}
      </div>
      <p class="text-xs text-slate-500 mt-2">${a.dono==="casal"?"Compartilhada: custo essencial da casa inteira e o que está guardado nas contas de reserva de vocês dois.":"Individual: só a parte desta pessoa nas despesas (o que ela pagou + a parte dela nas contas dos dois) e só as contas de reserva dela."}</p>`)}function Ha(){const a=Fin.reserva.calcular();if(!a.janela)return y(`${S("escudo","emerald","Reserva de emergência")}
        <p class="text-sm text-slate-500 mt-1">Ainda não há meses completos de despesas para calcular o valor ideal. Lance receitas e despesas de pelo menos um mês inteiro.</p>`);const[t,s,o,r]=Na(a),l=a.ideal>0?Math.min(1,a.atual/a.ideal):0,n=a.ideal>0?Math.min(1,a.minimo/a.ideal):0,i=a.prazo?e.monthLong(e.addMonths(e.currentYM(),a.prazo)).toLowerCase():"",$=Fin.reserva.PERFIS.map(m=>`
      <label class="flex items-start gap-3 rounded-xl border ${m.meses===a.mesesAlvo?"border-prim-500 bg-prim-50/50":"border-slate-200"} p-3 cursor-pointer">
        <input type="radio" name="rv-meses" value="${m.meses}" ${m.meses===a.mesesAlvo?"checked":""} class="accent-prim-600 mt-1">
        <span class="flex-1 min-w-0">
          <span class="block text-sm font-semibold">${m.meses} meses · ${m.nome}</span>
          <span class="block text-xs text-slate-500">${m.desc}</span>
        </span>
        <span class="text-sm font-semibold tabular-nums whitespace-nowrap">${e.brl(Math.ceil(a.base*m.meses/100)*100)}</span>
      </label>`).join(""),d={escolha:"sua escolha",essencial:"essencial",compromisso:"compromisso"},x=a.categorias.map(m=>`
      <tr class="${m.essencial?"":"text-slate-400"}">
        <td><label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" data-rv-cat="${h(m.nome)}" ${m.essencial?"checked":""} class="accent-prim-600 w-4 h-4">
          <span class="truncate max-w-[11rem]">${m.icone?`${m.icone} `:""}${h(m.nome)}</span></label></td>
        <td class="num">${e.brl(m.mediana)}</td>
        <td class="num">${e.brl(m.p75)}</td>
        <td>${m.variavel?"〰 variável":"▬ fixa"}</td>
        <td class="num">${m.pctCartao>=.05?`${Math.round(m.pctCartao*100)}%`:"—"}</td>
        <td class="text-xs">${m.motivo?d[m.motivo]:""}</td>
      </tr>`).join("");return`
      ${Va(a)}
      ${y(`
        <div class="flex items-start gap-3 flex-wrap">
          <div class="flex-1 min-w-[14rem]">
            <div class="text-sm text-slate-500">Reserva ideal · ${a.mesesAlvo} meses (${h(a.perfil.nome.toLowerCase())})</div>
            <div class="text-[40px] leading-tight font-semibold tracking-tight tabular-nums">${e.brl(a.ideal)}</div>
            <div class="text-sm text-slate-500">${a.mesesAlvo} × <b class="text-slate-700">${e.brl(a.base)}</b> de custo essencial por mês</div>
          </div>
          <div class="text-right">
            <div class="text-sm text-slate-500">Você tem</div>
            <div class="text-2xl font-semibold tabular-nums">${e.brl(a.atual)}</div>
            <span class="pill ${s}"><span aria-hidden="true">${t}</span>${Ba(a.cobertura)} · ${o}</span>
          </div>
        </div>
        <div class="relative mt-4" aria-label="Progresso da reserva: ${Math.round(l*100)}%">
          <div class="h-3 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full barra-cresce" style="width:${l*100}%;background:${r}"></div></div>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-700" style="left:${n*100}%" aria-hidden="true"></span>
        </div>
        <div class="flex justify-between text-xs text-slate-500 mt-1">
          <span>${Math.round(l*100)}% do ideal</span>
          <span style="margin-left:${Math.max(0,n*100-30)}%">▲ mínimo (3 meses): ${e.brl(a.minimo)}</span>
          <span>falta ${e.brl(a.falta)}</span>
        </div>
        <div class="flex flex-wrap gap-2 mt-4">
          <button data-act="rv-aporte" class="btn btn-primary">＋ Guardar na reserva</button>
          <button data-act="rv-saldo" class="btn btn-ghost">Atualizar saldo</button>
          <button data-act="rv-meta" class="btn btn-ghost">🎯 ${f().metas().some(m=>m.tipo==="classes"&&m.classes?.[0]==="reserva")?"Atualizar meta":"Criar meta"}</button>
        </div>`)}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${y(`
          ${S("relogio","amber","Quanto tempo a reserva deve cobrir?")}
          <p class="text-xs text-slate-500 mt-0.5 mb-3">Quanto menos estável a renda, mais meses. Escolha o que descreve a sua situação.</p>
          <div class="space-y-2">${$}</div>`)}
        ${y(`
          ${S("alvo","orange","Plano para chegar lá")}
          ${a.sobraMediana>0?`
            <p class="text-sm text-slate-600 mt-1">Nos meses analisados sobrou, em geral, <b class="tabular-nums">${e.brl(a.sobraMediana)}</b> por mês. Guardar metade disso é um bom começo.</p>`:`
            <div class="text-sm bg-amber-50 text-amber-900 rounded-xl px-3 py-2 mt-2"><span aria-hidden="true">!</span>
              Nos meses analisados as despesas passaram da renda (em geral <b class="tabular-nums">${e.brl(a.sobraMediana)}</b> por mês).
              Antes da reserva, é preciso abrir espaço: os gastos <b>não essenciais</b> somam cerca de <b class="tabular-nums">${e.brl(a.naoEssencialMediana)}</b> por mês — reduzir parte deles é o caminho mais rápido.</div>`}
          <label class="field mt-3"><span>Quanto vou guardar por mês (R$)</span>
            <input id="rv-aporte" class="input tabular-nums" inputmode="decimal" value="${a.aporte?e.decimalInput(a.aporte):""}" placeholder="${a.sugerido?e.decimalInput(a.sugerido):"0,00"}"></label>
          <p class="text-sm mt-3" id="rv-prazo">${a.falta<=0?'<span class="text-emerald-800">✓ Reserva completa. Agora é manter: reponha sempre que usar.</span>':a.prazo?`Guardando <b class="tabular-nums">${e.brl(a.aporte)}</b> por mês, você chega lá em <b>${a.prazo} ${a.prazo===1?"mês":"meses"}</b> (${i}).${a.prazo>36?' <span class="text-amber-800">Prazo longo: comece pelo mínimo de 3 meses.</span>':""}`:"Informe quanto pretende guardar por mês para ver o prazo."}</p>
          <p class="text-xs text-slate-500 mt-3"><b>Onde guardar:</b> aplicações de <b>baixo risco</b> e <b>resgate no mesmo dia</b>, separadas da conta do dia a dia — rendendo pelo menos perto da Selic/CDI. Rentabilidade alta não é o objetivo; ter o dinheiro na hora é.</p>`)}
      </div>

      ${y(`
        ${S("lista","blue",`Como chegamos em ${e.brl(a.base)} por mês`)}
        <dl class="text-sm grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 mt-2 tabular-nums">
          <dt>Custo essencial do mês <span class="text-slate-500">(percentil 75 de ${a.janela} ${a.janela===1?"mês":"meses"})</span></dt><dd class="text-right">${e.brl(a.p75)}</dd>
          <dt>+ Parcelas já assumidas <span class="text-slate-500">(média dos próximos 6 meses, fora do essencial)</span></dt><dd class="text-right">${e.brl(a.compromissos)}</dd>
          <dt class="font-semibold border-t border-slate-200 pt-1">= Custo essencial por mês</dt><dd class="font-semibold border-t border-slate-200 pt-1 text-right">${e.brl(a.base)}</dd>
        </dl>
        <p class="text-xs text-slate-500 mt-2">Para comparar: média ${e.brl(a.media)} · mediana ${e.brl(a.mediana)} do essencial; gasto total médio ${e.brl(a.totalMedia)}.</p>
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

      ${y(`
        ${S("etiqueta","amber","O que entra no custo essencial")}
        <p class="text-xs text-slate-500 mt-0.5 mb-2">Marque o que você continuaria pagando numa emergência. Valores por mês nos ${a.janela} meses analisados.</p>
        <div class="table-wrap -mx-4 px-4">
          <table>
            <thead><tr><th>Categoria</th><th class="text-right">Mediana</th><th class="text-right">Percentil 75</th><th>Tipo</th><th class="text-right">No cartão</th><th>Origem</th></tr></thead>
            <tbody>${x}</tbody>
          </table>
        </div>
        ${Object.keys(a.cfg.essenciais||{}).length?'<button data-act="rv-padrao" class="text-xs text-prim-700 font-medium hover:underline mt-2">Voltar à classificação das categorias</button>':""}`)}`}function Ua(a){const t=f().metasVisiveis().map(l=>f().progressoMeta(l,a)).sort((l,n)=>l.concluida-n.concluida||n.pct-l.pct),s=Fin.finance.temCasal(),o=l=>{if(!s)return"";const n=f().donoMeta(l);return n==="casal"?'<span class="text-[11px] px-1.5 py-0.5 rounded-full bg-prim-50 text-prim-800 shrink-0">dos dois</span>':`<span class="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">de ${h(Fin.membros.primeiroNome(Fin.membros.porId(n)))}</span>`},r={patrimonio:"alta",classes:"pizza",proventos:"planta",conta:"banco"};return`
      <div class="flex items-center justify-between px-1">${S("alvo","orange","Metas")}
        <button data-act="nova-meta" class="btn btn-primary !py-1.5">＋ Meta</button></div>
      ${t.length?`<div class="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">${t.map(l=>`
        <button data-meta="${l.meta.id}" class="kpi block w-full text-left bg-white rounded-2xl shadow-sm p-4 min-w-0 inv-entra">
          <div class="flex items-center gap-3">${Fin.icones.badge(r[l.meta.tipo]||"alvo",l.concluida?"emerald":"blue","w-9 h-9","w-5 h-5")}
            <span class="font-semibold truncate flex-1">${h(l.meta.nome)}</span>${o(l.meta)}
            <span class="text-sm font-semibold ${l.concluida?"text-emerald-700":""}">${l.concluida?"✓ ":""}${e.pct(l.pct)}</span></div>
          <div class="mt-3">${B(l.pct,l.concluida?M.ganho:M.aplicado,"h-2.5")}</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-xs tabular-nums">
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">${l.meta.tipo==="proventos"?"Média/mês":"Atual"}</span><b>${e.brl(l.atual)}</b></div>
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">Faltam</span><b>${e.brl(l.falta)}</b></div>
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">Aporte/mês</span><b>${l.meta.aporteMensal?e.brl(l.meta.aporteMensal):"—"}</b></div>
            <div class="rounded-lg bg-prim-50 px-2 py-1.5"><span class="block text-slate-500">${l.conclusao?"Chega em":"Objetivo"}</span><b>${l.conclusao?e.monthShort(l.conclusao):e.brl(l.alvo)}</b></div>
          </div>
        </button>`).join("")}</div>`:y('<p class="text-sm text-slate-500">Nenhuma meta ainda. Ex.: patrimônio de R$ 15 mil, R$ 100/mês de proventos, R$ 6 mil no exterior.</p>')}`}function Ga(){return`<div class="space-y-4">
      ${y(`<div class="text-4xl" aria-hidden="true">🌱</div>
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
    </div>`}function sa(a){return["reserva","caixinhas","metas"].includes(a)?(Fin.state.invObj=a,"objetivos"):K.some(([t])=>t===a)?a:"resumo"}function J(a,t,s){t();const o=new ResizeObserver(()=>requestAnimationFrame(t));o.observe(a),s.addEventListener("abort",()=>o.disconnect())}function _a(a,{signal:t}){if(!f().temDados()){a.innerHTML=Ga(),a.addEventListener("click",p=>{const u=p.target.closest("[data-act]")?.dataset.act;u==="comecar"&&(f().criarContasPadrao(),Fin.ui.toast("Contas criadas: Rico, Nomad e Reserva de emergência."),Fin.router.refresh()),u==="nova-conta"&&R().conta(),u==="nova-caixinha"&&(Fin.state.invAba="objetivos",Fin.state.invObj="caixinhas",Fin.caixinhas.nova()),u==="importar"&&Fin.importarInv.abrir()},{signal:t});return}f().garantirCategoria();const s=location.hash.match(/[?&]aba=(\w+)/);s&&(Fin.state.invAba=s[1],history.replaceState(null,"","#/investimentos"));const o=sa(Fin.state.invAba||"resumo");Fin.state.invAba=o;const r=f().resumo();f().salvarFoto(r);const l=f().historico(r),n={resumo:()=>ua(r,l),ativos:()=>ga(r),proventos:()=>ja(r),patrimonio:()=>Ca(r),rent:()=>qa(l),checkup:()=>Ea(r,l),radar:Da,movs:za,objetivos:()=>Oa(r)}[o];if(a.innerHTML=`<div class="space-y-4">${pa(o)}${n()}</div>`,a.querySelector(".inv-aba[aria-current]")?.scrollIntoView({block:"nearest",inline:"nearest"}),Fin.charts.ligarRosca(a),["resumo","rent","checkup","radar"].includes(o)&&l.length){const p=JSON.stringify(Fin.indices.mensal());Fin.indices.atualizar(e.addMonths(l[0].ym,-1)).then(u=>{t.aborted||JSON.stringify(u)===p||document.querySelector("#modal-root .modal-panel")||Fin.router.refresh()}).catch(u=>console.warn("[índices]",u))}const i=a.querySelector("#inv-evolucao");if(i){const p=i.dataset.meses,F=(p==="tudo"?l:l.slice(-Number(p))).map(w=>({ym:w.ym,aplicado:Math.max(0,Math.min(w.aplicado,w.patrimonio??w.aplicado)),ganho:w.patrimonio!=null?Math.max(0,w.patrimonio-w.aplicado):null,saldo:w.patrimonio,extra:w.patrimonio!=null&&w.patrimonio<w.aplicado?`Perda: ${e.brl(w.patrimonio-w.aplicado)}`:w.rent!=null?`Rentabilidade do mês: ${P(w.rent)}`:""}));J(i,()=>Fin.charts.columns(i,F.length?F:[{ym:e.currentYM(),aplicado:0,ganho:0}],{stacked:!0,totalLabel:"Patrimônio",label:"Evolução do patrimônio",series:[{key:"aplicado",label:"Valor aplicado",color:M.aplicado},{key:"ganho",label:"Ganho de capital",color:M.ganho}]}),t)}const $=a.querySelector("#inv-proventos");if($){const p=e.currentYM(),u=Array.from({length:12},(F,w)=>{const k=e.addMonths(p,w-11);return{ym:k,valor:r.proventos.porMes[k]||0}});J($,()=>Fin.charts.columns($,u,{label:"Proventos por mês",series:[{key:"valor",label:"Recebido",color:M.proventos}]}),t)}const d=a.querySelector("#inv-comparacao");d&&J(d,()=>Fin.charts.linhas(d,Ra(l),{label:"Carteira comparada ao CDI e à inflação"}),t);const x=a.querySelector("#inv-fluxos");if(x){const p=f().fluxos(),u=Array.from({length:12},(F,w)=>{const k=e.addMonths(e.currentYM(),w-11);return{ym:k,entra:p[k]?.entra||0,sai:p[k]?.sai||0}});J(x,()=>Fin.charts.columns(x,u,{label:"Aportes e retiradas por mês",series:[{key:"entra",label:"Compras e aportes",color:M.ganho},{key:"sai",label:"Vendas e resgates",color:M.vendas}]}),t)}const m=a.querySelector("#rv-grafico");if(m){const p=Fin.reserva.calcular();J(m,()=>Fin.charts.columns(m,p.meses.map(u=>({ym:u.ym,essencial:u.essencial,outros:u.outros,saldo:u.total})),{stacked:!0,totalLabel:"Total",label:"Gastos essenciais e não essenciais por mês",series:[{key:"essencial",label:"Essencial",color:"#2a78d6"},{key:"outros",label:"Não essencial",color:"#c3c2b7"}]}),t)}a.querySelectorAll('input[name="rv-dono"]').forEach(p=>p.addEventListener("change",u=>{Fin.reserva.salvar({dono:u.target.value}),Fin.router.refresh()})),a.querySelectorAll('input[name="rv-meses"]').forEach(p=>p.addEventListener("change",u=>{Fin.reserva.salvar({meses:Number(u.target.value)}),Fin.router.refresh()})),a.querySelector("#rv-aporte")?.addEventListener("change",p=>{const u=Fin.parsers.toNumber(p.target.value);Fin.reserva.salvar({aporteMensal:u>0?u:null}),Fin.router.refresh()}),a.querySelectorAll("[data-rv-cat]").forEach(p=>p.addEventListener("change",u=>{const F={...Fin.reserva.config().essenciais||{}};F[u.target.dataset.rvCat]=u.target.checked,Fin.reserva.salvar({essenciais:F}),Fin.router.refresh()})),a.querySelectorAll("details[data-classe]").forEach(p=>p.addEventListener("toggle",()=>{Fin.state.invClasses={...Fin.state.invClasses||{},[p.dataset.classe]:p.open}})),a.querySelector("details[data-sim]")?.addEventListener("toggle",p=>{Fin.state.invSimAberto=p.target.open});const b=a.querySelector("#sim-valor");if(b){const p=a.querySelector("#sim-resultado"),u=()=>{Fin.state.invSimValor=b.value,p.innerHTML=ya(Fin.parsers.toNumber(b.value)||0)};b.addEventListener("input",u),u()}a.querySelector("#mv-busca")?.addEventListener("input",p=>{j.busca=p.target.value;const u=p.target.selectionStart;Fin.router.refresh();const F=document.getElementById("mv-busca");F?.focus(),F?.setSelectionRange(u,u)}),a.querySelector("#mv-conta")?.addEventListener("change",p=>{j.conta=p.target.value,Fin.router.refresh()}),a.querySelectorAll("[data-mvf]").forEach(p=>p.addEventListener(p.tagName==="SELECT"?"change":"input",u=>{const F=p.dataset.mvf;j[F]=u.target.value;const w=u.target.selectionStart;Fin.router.refresh();const k=document.querySelector(`[data-mvf="${F}"]`);k?.focus(),k?.tagName==="INPUT"&&k.setSelectionRange(w,w)}));const v=()=>[...a.querySelectorAll("[data-sel]:checked")].map(p=>p.dataset.sel);a.querySelectorAll("[data-sel], [data-sel-todas]").forEach(p=>p.addEventListener("change",()=>{p.hasAttribute("data-sel-todas")&&a.querySelectorAll("[data-sel]").forEach(w=>{w.checked=p.checked});const u=v().length,F=a.querySelector('[data-act="excluir-sel"]');F&&(F.hidden=!u,F.textContent=`Excluir ${u} selecionada(s)`)}));const E={pv:"invPvVisao","pat-per":"invPatPer","pat-visao":"invPatVisao","rent-per":"invRentPer",obj:"invObj","radar-f":"invRadarF"};a.addEventListener("click",p=>{const u=p.target,F=u.closest("[data-cx]");if(F)return Fin.caixinhas.agir(F.dataset.cx,F.dataset.cxId);const w=u.closest("[data-seg]");if(w)return Fin.state[E[w.dataset.seg]]=w.dataset.val,Fin.router.refresh();const k=u.closest("[data-aba]");if(k)return Fin.state.invAba=sa(k.dataset.aba),k.dataset.obj&&(Fin.state.invObj=k.dataset.obj),Fin.router.refresh(),window.scrollTo({top:0,behavior:"smooth"});const V=u.closest('a[href^="#pilar-"]');if(V)return p.preventDefault(),a.querySelector(V.getAttribute("href"))?.scrollIntoView({behavior:"smooth",block:"start"});const oa=u.closest("[data-ativo]");if(oa)return R().ativo(oa.dataset.ativo);const na=u.closest("[data-mov-del]");if(na)return confirm("Excluir esta movimentação?")?(ea([na.dataset.movDel]),Fin.ui.toast("Movimentação excluída."),Fin.router.refresh()):void 0;if(u.closest("[data-sel-cel]")||u.closest("[data-sel-todas]"))return;const la=u.closest("[data-mov]");if(la)return R().mov({id:la.dataset.mov});const ra=u.closest("[data-conta]");if(ra)return R().conta(ra.dataset.conta);const ia=u.closest("[data-conta-saldo]");if(ia)return R().mov({conta:ia.dataset.contaSaldo,tipo:"saldo"});const ca=u.closest("[data-meta]");if(ca)return R().meta(ca.dataset.meta);const da=u.closest("[data-foto]");if(da)return R().foto(da.dataset.foto);const W=u.closest("[data-radar-rem]");if(W)return Fin.radar.esquecer(W.dataset.radarRem),Fin.ui.toast(`${W.dataset.radarRem} saiu do Radar.`),Fin.router.refresh();const A=u.closest("[data-act]")?.dataset.act;if(A)if(A==="novo-mov")R().mov();else if(A==="novo-provento")R().mov({tipo:"provento",conta:f().contas().find(T=>T.tipo==="corretora")?.id});else if(A==="precos")R().precos();else if(A==="radar-buscar")D(u.closest("[data-act]").dataset.forcar==="1",!0);else if(A==="importar")Fin.importarInv.abrir();else if(A==="ajuda")Fin.pages.educacao.ajuda(o==="objetivos"&&Fin.state.invObj==="reserva"?"reserva":"investimentos");else if(A==="chaves")R().cotacoes();else if(A==="carga")R().carga();else if(A==="nova-conta")R().conta();else if(A==="nova-meta")R().meta();else if(A==="alocacao")R().alocacao();else if(A==="foto")R().foto();else if(A==="ir-reserva")Fin.state.invAba="objetivos",Fin.state.invObj="reserva",Fin.router.refresh();else if(A==="todas-classes"){const T=[...a.querySelectorAll("details[data-classe]")],X=T.some(Z=>!Z.open);T.forEach(Z=>{Z.open=X})}else if(A==="limpar-ativo")Fin.state.invFiltroAtivo=null,Fin.router.refresh();else if(A==="limpar-colunas")Object.assign(j,{tipo:"",origem:"",data:"",ativo:"",qtd:"",preco:"",total:"",brl:""}),Fin.router.refresh();else if(A==="excluir-sel"){const T=[...a.querySelectorAll("[data-sel]:checked")].map(X=>X.dataset.sel);if(!T.length||!confirm(`Excluir ${T.length} movimentação(ões)? Não dá para desfazer pelo app; se tiver dúvida, faça um backup antes.`))return;ea(T),Fin.ui.toast(`${T.length} movimentação(ões) excluída(s).`),Fin.router.refresh()}else if(A==="dolar")Fin.plano.pode("cotacoes")||Fin.plano.usarHoje("dolar")?c(!0):Fin.plano.avisar("cotacoes");else if(A==="rv-aporte")R().mov({conta:Fin.reserva.garantirConta().id,tipo:"aporte"});else if(A==="rv-saldo")R().mov({conta:Fin.reserva.garantirConta().id,tipo:"saldo"});else if(A==="rv-meta"){Fin.reserva.garantirConta();const T=Fin.reserva.calcular();Fin.reserva.salvarMeta(T),Fin.ui.toast(`Meta “Reserva de emergência”: ${e.brl(T.ideal)}.`),Fin.router.refresh()}else A==="rv-padrao"&&(Fin.reserva.salvar({essenciais:{}}),Fin.router.refresh())},{signal:t});async function D(p,u=p){const F=a.querySelector("[data-radar-status]"),w=a.querySelector('[data-act="radar-buscar"]');w&&(w.disabled=!0);try{const k=await Fin.radar.atualizar({forcar:p,max:p?40:12,onProgress:V=>{F&&(F.textContent=V)}});if(t.aborted)return;if(u||k.ok){const V=k.falhas.length?`${k.ok} atualizado(s). Falhou: ${k.falhas.slice(0,2).join("; ")}`:k.ok?`${k.ok} ativo(s) atualizados.`:"Nada para buscar agora.";u&&Fin.ui.toast(V,k.falhas.length&&!k.ok?"error":void 0),document.querySelector("#modal-root .modal-panel")||Fin.router.refresh()}}catch(k){u&&Fin.ui.toast(`Não consegui buscar (${k.message}).`,"error")}finally{w&&(w.disabled=!1),F&&!t.aborted&&(F.textContent="")}}a.querySelector("[data-radar-form]")?.addEventListener("submit",p=>{p.preventDefault();const u=p.target,F=Fin.radar.observar(u.ticker.value,u.classe.value),w=a.querySelector("[data-radar-erro]");if(!F.ok){w.textContent=F.msg,w.hidden=!1;return}Fin.ui.toast(`${F.ticker} entrou no Radar.`),Fin.router.refresh(),D(!1)},{signal:t}),a.querySelector('[data-radar-form] input[name="ticker"]')?.addEventListener("input",p=>{const u=a.querySelector("[data-radar-erro]");u&&(u.hidden=!0);const F=p.target.value.trim().toUpperCase(),w=p.target.form.classe;w.value=/^[A-Z.]+$/.test(F)?"stock":/3[2-5]$/.test(F)?"bdr":/11$/.test(F)?"fii":"acao"},{signal:t}),o==="radar"&&Fin.plano.pode("radar")&&Date.now()-(Fin.state.radarAutoEm||0)>10*60*1e3&&Fin.radar.itens().some(p=>Fin.radar.velho(Fin.radar.dados(p.ticker))&&Fin.radar.pode(p))&&(Fin.state.radarAutoEm=Date.now(),D(!1));const I=r.abertas.some(p=>p.moeda==="USD");async function c(p=!1){const u=Fin.cotacoes.dolar()?.valor;try{const F=await Fin.cotacoes.atualizarDolar();if(t.aborted)return;const w=a.querySelector("[data-dolar]");w&&(w.innerHTML=aa()),p&&Fin.ui.toast(`Dólar: ${e.brl(F.valor)}`),I&&u!==F.valor&&!document.querySelector("#modal-root .modal-panel")&&Fin.router.refresh()}catch{p&&Fin.ui.toast("Não consegui atualizar o dólar (sem internet?).","error")}}const g=Fin.cotacoes.dolar(),q=Fin.plano.pode("cotacoes");q&&(!g||Date.now()-new Date(g.buscadoEm||g.em)>6e4)&&c();const C=Fin.storage.prefs().cotacoesUltima;q&&Fin.cotacoes.temChaves()&&(!C||Date.now()-new Date(C)>30*60*1e3)&&Fin.cotacoes.atualizarPrecos().then(p=>{t.aborted||!p.atualizados||(document.querySelector("#modal-root .modal-panel")||Fin.router.refresh(),p.falhas.length&&console.warn("[cotações]",p.falhas))}).catch(p=>console.warn("[cotações]",p));const L=setInterval(()=>{q&&document.visibilityState==="visible"&&c()},6e4);t.addEventListener("abort",()=>clearInterval(L))}return{title:"Investimentos",render:_a}})();
