/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.investimentos=(()=>{const t=Fin.fmt,g=t.esc,h=()=>Fin.inv,L=()=>Fin.forms.inv,ea=[["resumo","Visão geral","casa"],["ativos","Ativos","maleta"],["proventos","Proventos","moedas"],["patrimonio","Patrimônio","pizza"],["rent","Rentabilidade","linha"],["checkup","Check-up","bussola"],["radar","Radar","lupa"],["movs","Histórico","lista"],["objetivos","Objetivos","alvo"]],Ya=[["metas","Metas"],["reserva","Reserva"],["caixinhas","Caixinhas"]],M={aplicado:"#2a78d6",ganho:"#0ca30c",proventos:"#0ca30c",cdi:"#f59e0b",ipca:"#94a3b8",vendas:"#eb6834"},B={acao:"#2a78d6",fii:"#10a37f","etf-br":"#6d5dd3",bdr:"#0ea5e9",stock:"#f59e0b",reit:"#eb6834",etf:"#8b5cf6",cripto:"#eab308","renda-fixa":"#14b8a6",tesouro:"#0f766e",reserva:"#22c55e",previdencia:"#64748b",caixinha:"#ec4899",outro:"#94a3b8"},W=["#2a78d6","#10a37f","#f59e0b","#8b5cf6","#eb6834","#0ea5e9","#ec4899","#14b8a6","#eab308","#6d5dd3","#64748b","#22c55e"],X=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],k={conta:"",tipo:"",busca:"",origem:"",data:"",ativo:"",qtd:"",preco:"",total:"",brl:"",periodo:"tudo",limite:300};function ta(){const a=h().fluxos(),e=t.currentYM(),s=k.periodo;if(s==="tudo"){const i=Math.min(Number(e.slice(0,4)),...Object.keys(a).map(n=>Number(n.slice(0,4))));return Array.from({length:Number(e.slice(0,4))-i+1},(n,r)=>{const c=String(i+r),f=Object.keys(a).filter(m=>m.startsWith(c)&&m<=e);return{ym:`${c}-01`,entra:f.reduce((m,x)=>m+a[x].entra,0),sai:f.reduce((m,x)=>m+a[x].sai,0)}})}return(s==="12m"?Array.from({length:12},(i,n)=>t.addMonths(e,n-11)):Array.from({length:12},(i,n)=>`${s}-${String(n+1).padStart(2,"0")}`)).map(i=>({ym:i,entra:a[i]?.entra||0,sai:a[i]?.sai||0}))}const S=(a,e,s,o="")=>Fin.icones.titulo(a,e,s,{tag:"h3",cls:o}),y=(a,e="")=>`<section class="bg-white rounded-2xl shadow-sm p-4 min-w-0 ${e}">${a}</section>`,z=a=>a>0?"text-emerald-700":a<0?"text-rose-700":"text-slate-600",P=a=>a==null?"—":`${a>0?"▲ ":a<0?"▼ ":""}${t.pct(Math.abs(a))}`,G=(a,e,s)=>`<div class="inv-sub" role="group">${s.map(([o,i])=>`<button type="button" data-seg="${a}" data-val="${o}" aria-pressed="${e===o}">${i}</button>`).join("")}</div>`;function O({ic:a,cor:e,rot:s,valor:o,sub:i="",cls:n="",aba:r=""}){const c=r?"button":"div";return`<${c} ${r?`type="button" data-aba="${r}"`:""} class="kpi inv-entra bg-white rounded-2xl shadow-sm p-3.5 min-w-0 text-left w-full">
      <div class="flex items-center gap-2">${Fin.icones.badge(a,e,"w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500 leading-tight">${s}</span></div>
      <div class="text-lg font-semibold tabular-nums truncate mt-2 ${n}">${o}</div>
      <div class="text-[11.5px] text-slate-500 truncate">${i}</div></${c}>`}const V=(a,e,s="h-2")=>`<div class="${s} bg-slate-100 rounded-full overflow-hidden" aria-hidden="true"><div class="h-full rounded-full barra-cresce" style="width:${Math.max(0,Math.min(1,a))*100}%;background:${e}"></div></div>`;function _(a,e,s,o=64,i=7){const n=(o-i)/2,r=2*Math.PI*n;return`<span class="relative inline-grid place-items-center shrink-0" style="width:${o}px;height:${o}px">
      <svg width="${o}" height="${o}" style="transform:rotate(-90deg)" aria-hidden="true">
        <circle cx="${o/2}" cy="${o/2}" r="${n}" fill="none" stroke-width="${i}" class="anel-fundo"/>
        <circle cx="${o/2}" cy="${o/2}" r="${n}" fill="none" stroke="${e}" stroke-width="${i}" stroke-linecap="round"
          stroke-dasharray="${r}" stroke-dashoffset="${r*(1-Math.max(0,Math.min(1,a)))}" class="nota-anel"/>
      </svg><span class="absolute text-sm font-semibold tabular-nums">${s}</span></span>`}function pa(a,e){if(a==null||e==null||e<=0)return"";const s=a/e,o=a>=e;return`<span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-medium ${o?"bg-emerald-50 text-emerald-800":"bg-amber-50 text-amber-800"}">
      <span aria-hidden="true">${o?"▲":"▼"}</span>${Math.round(s*100)}% do CDI</span>`}function J(a){const e=Fin.indices.mensal().cdi,s=a.filter(o=>o.rent!=null&&e[o.ym]!=null);return s.length?{rent:h().acumulada(s),cdi:Fin.indices.acumulado("cdi",s.map(o=>o.ym)),ate:s[s.length-1].ym}:null}function sa(){const a=Fin.cotacoes.dolar();return`<button type="button" data-act="dolar" class="inline-flex items-center gap-2 bg-white rounded-full shadow-sm px-3 py-1.5 text-sm" title="Atualizar dólar">
      <span aria-hidden="true">💵</span><span class="tabular-nums">US$ 1 = <b>${a?t.brl(a.valor):"—"}</b></span>
      <span class="text-xs text-slate-400" data-dolar-idade>${a?Fin.cotacoes.idade(a.em):"sem cotação"}</span><span aria-hidden="true" class="text-slate-400">↻</span></button>`}function ua(a){return`
      ${Fin.ui.filtroPessoa()}
      <div class="flex flex-wrap items-center gap-2">
        <div class="mr-auto hidden md:block">${Fin.icones.titulo("alta","emerald","Investimentos",{cls:"text-xl",tam:"w-9 h-9",ic:"w-5 h-5"})}</div>
        <span data-dolar class="mr-auto md:mr-0">${sa()}</span>
        <button data-act="ajuda" class="btn btn-ghost !py-1.5 !px-2.5 bg-white shadow-sm min-h-[40px]" aria-label="Guias: o que são ações, FIIs, renda fixa e reserva" title="Guias rápidos">${Fin.icone("livro","w-4 h-4")}<span class="font-bold">?</span></button>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <button data-act="novo-mov" class="btn btn-primary min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("mais","w-4 h-4")} Lançar</button>
        <button data-act="importar" class="btn btn-ghost bg-white shadow-sm min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("upload","w-4 h-4")} Importar</button>
        <button data-act="precos" class="btn btn-ghost bg-white shadow-sm min-h-[46px] !px-2 text-[13px] sm:text-sm">${Fin.icone("etiqueta","w-4 h-4")} Preços</button>
      </div>
      <nav class="inv-abas" aria-label="Seções de investimentos">
        ${ea.map(([e,s,o])=>`<button type="button" data-aba="${e}" class="inv-aba" ${a===e?'aria-current="page"':""}><span class="inv-aba-ic">${Fin.icone(o,"w-4 h-4")}</span>${s}</button>`).join("")}
      </nav>`}function ba(a,e){const s=h().acumulada(e.slice(-12)),o=J(e.slice(-12)),i=a.abertas.filter(c=>c.rent!=null),n=i.filter(c=>c.rent>0).length,r=a.proventos;return`
      ${a.semCotacao?`<p class="text-sm bg-amber-50 text-amber-900 rounded-xl px-3 py-2"><span aria-hidden="true">!</span> ${a.semCotacao} ativo(s) sem preço — usando o preço médio. <button data-act="precos" class="underline font-medium">Atualizar preços</button></p>`:""}
      ${!Fin.cotacoes.temChaves()&&a.abertas.length?'<p class="text-sm bg-sky-50 text-sky-900 rounded-xl px-3 py-2"><span aria-hidden="true">ⓘ</span> Preços informados à mão. <button data-act="chaves" class="underline font-medium">Ligar cotações automáticas</button> (brapi para B3, Finnhub para EUA).</p>':""}
      <div class="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
        ${va(a,e,s)}
        <div class="grid grid-cols-2 gap-3">
          ${O({ic:"trofeu",cor:"emerald",rot:"Lucro total",valor:t.brl(a.lucro),cls:z(a.lucro),sub:`capital ${t.brl(a.ganho)} · proventos ${t.brl(r.total)}`})}
          ${O({ic:"planta",cor:"amber",rot:"Renda passiva (12 meses)",valor:t.brl(r.doze),sub:`≈ ${t.brl(r.mediaMensal)} por mês`,aba:"proventos"})}
          ${O({ic:"linha",cor:"blue",rot:"Rentabilidade 12 meses",valor:s!=null?P(s):"—",cls:z(s),sub:o&&o.cdi>0?`${Math.round(o.rent/o.cdi*100)}% do CDI (até ${t.monthShort(o.ate)})`:"compare em Rentabilidade",aba:"rent"})}
          ${O({ic:"pulso",cor:"violet",rot:"Posições no lucro",valor:i.length?`${n} de ${i.length}`:"—",sub:i.length?`${Math.round(n/i.length*100)}% dos ativos`:"sem ativos com preço",aba:"ativos"})}
        </div>
      </div>
      ${xa(a,e)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4 items-start">
        ${y(`<div class="flex items-start justify-between gap-3 flex-wrap mb-2">${S("alta","emerald","Evolução do patrimônio")}
          ${Fin.charts.legend([{label:"Aplicado",color:M.aplicado},{label:"Ganho",color:M.ganho}])}</div>
          <div id="inv-evolucao" data-meses="12" class="w-full min-w-0 overflow-hidden"></div>
          <button data-aba="patrimonio" class="text-xs text-prim-700 font-medium hover:underline mt-1">Ver patrimônio completo →</button>`)}
        ${y(`<div class="flex items-center justify-between mb-3">${S("pizza","violet","Onde está seu dinheiro")}
          <button data-aba="patrimonio" class="text-xs text-prim-700 font-medium hover:underline">Detalhar</button></div>
          ${ha(a)}`)}
      </div>
      ${fa(a)}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${y(ga(a))}
        ${y($a(h().conferenciaAportes(Fin.state.mes)))}
      </div>`}function va(a,e,s){const o=c=>c>0?"text-emerald-200":c<0?"text-rose-200":"",i=e.slice(-12).map(c=>c.patrimonio).filter(c=>c!=null);let n="";if(i.length>1){const c=Math.max(...i),f=Math.min(...i),m=300,x=54,l=i.map((b,v)=>`${(v/(i.length-1)*m).toFixed(1)},${(x-4-(b-f)/(c-f||1)*(x-8)).toFixed(1)}`);n=`<svg viewBox="0 0 ${m} ${x}" preserveAspectRatio="none" class="w-full h-12 mt-2" aria-hidden="true">
        <path d="M0,${x}L${l.join("L")}L${m},${x}Z" fill="rgb(255 255 255 / 0.12)"/>
        <path d="M${l.join("L")}" fill="none" stroke="rgb(255 255 255 / 0.85)" stroke-width="2" vector-effect="non-scaling-stroke" class="linha-anim" pathLength="1"/></svg>`}const r=[...e].reverse().find(c=>c.rent!=null);return`
      <section class="hero-topo text-white rounded-3xl shadow-sm p-4 sm:p-5 min-w-0 flex flex-col">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="text-[12px] font-semibold uppercase tracking-wider text-white/75">Patrimônio investido</div>
            <div class="text-[2.3rem] leading-tight font-semibold tracking-tight tabular-nums mt-0.5">${t.brl(a.patrimonio)}</div>
          </div>
          <span class="w-11 h-11 rounded-2xl bg-white/15 grid place-items-center shrink-0" aria-hidden="true">${Fin.icone("alta","w-6 h-6")}</span>
        </div>
        <div class="flex flex-wrap gap-1.5 mt-1.5">
          <span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[12.5px] font-medium ${o(a.variacao)}">${P(a.variacao)} sobre o aplicado</span>
          ${s!=null?`<span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[12.5px] font-medium ${o(s)}">12 meses ${P(s)}</span>`:""}
        </div>
        ${n}
        <div class="grid grid-cols-2 gap-2 mt-auto pt-3 text-[12.5px]">
          <div class="rounded-xl bg-white/[.08] px-3 py-2"><span class="block text-white/70">Você aplicou</span><b class="tabular-nums">${t.brl(a.investido)}</b></div>
          <div class="rounded-xl bg-white/[.08] px-3 py-2"><span class="block text-white/70">Neste mês</span><b class="tabular-nums ${o(r?.rent)}">${r?P(r.rent):"—"}</b></div>
        </div>
      </section>`}function xa(a,e){const s=[],o=a.proventos,i=Fin.reserva.calcular();if(o.mediaMensal>0&&i.base>0){const m=o.mediaMensal/i.base;s.push(["planta","amber",`Sua renda passiva já paga <b>${t.pct(m)}</b> do seu custo essencial do mês.`,m<1?`Faltam ${t.brl(i.base-o.mediaMensal)}/mês para a carteira pagar o essencial sozinha.`:"A carteira já paga o essencial. 🎉","proventos"])}const n=o.aReceber[0];n&&s.push(["calendario","sky",`Próximo provento: <b>${g(n.ativo?.ticker||"—")}</b> em ${t.date(n.data).slice(0,5)}.`,`${t.brl(n.valor)} · ${o.aReceber.length} pagamento(s) a receber somam ${t.brl(o.totalAReceber)}.`,"proventos"]);const r=h().alocacao(a).filter(m=>m.ideal!=null),c=r.map(m=>({...m,gap:m.ideal-m.atual})).sort((m,x)=>x.gap-m.gap)[0];c&&c.gap>=.03?s.push(["alvo","orange",`<b>${g(c.classe.nome)}</b> está ${Math.round(c.gap*100)} pontos abaixo do seu ideal.`,"Um bom destino para o próximo aporte. Use o simulador em Ativos.","ativos"]):!r.length&&a.abertas.length&&s.push(["alvo","orange","Defina quanto quer ter em cada tipo de investimento.","Com o % ideal, o app diz para onde mandar o próximo aporte.","act:alocacao"]);const f=Fin.invDiag.avaliar(a,e);return s.push(["bussola",f.nivel.cor==="emerald"?"emerald":f.nivel.cor==="rose"?"rose":f.nivel.cor==="amber"?"amber":"sky",`Check-up da carteira: <b>${f.nota}/100</b> — ${f.nivel.nome.toLowerCase()}.`,`${f.pilares.reduce((m,x)=>m+x.pendentes,0)} ponto(s) para melhorar.`,"checkup"]),s.length?`<div class="flex sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-3 overflow-x-auto sm:overflow-visible -mx-1 px-1 pb-1 sm:pb-0 snap-x snap-mandatory" style="scrollbar-width:none">${s.slice(0,4).map(([m,x,l,b,v])=>`
      <button type="button" ${v.startsWith("act:")?`data-act="${v.slice(4)}"`:`data-aba="${v}"`} class="kpi inv-entra bg-white rounded-2xl shadow-sm p-3.5 text-left flex gap-3 min-w-[82%] sm:min-w-0 snap-start">
        ${Fin.icones.badge(m,x,"w-9 h-9","w-5 h-5")}
        <span class="min-w-0"><span class="block text-sm leading-snug">${l}</span><span class="block text-xs text-slate-500 mt-0.5">${b}</span></span>
      </button>`).join("")}</div>`:""}function ha(a,e){const s=h().alocacao(a).filter(o=>o.valor>.005);return s.length?Fin.charts.rosca(s.map(o=>({label:o.classe.nome,icone:o.classe.icone,valor:o.valor,cor:B[o.classe.id]||"#94a3b8"})),{tam:e,label:"Patrimônio por tipo de investimento",centro:{rotulo:"Patrimônio",valor:t.brl(a.patrimonio)}}):'<p class="text-sm text-slate-500">Sem ativos ainda.</p>'}function fa(a){const e=[],s=Fin.reserva.calcular();s.janela&&s.ideal>0&&e.push({nome:"Reserva de emergência",ic:"🛟",p:s.atual/s.ideal,sub:`${t.brl(s.atual)} de ${t.brl(s.ideal)}`,sub2:"reserva"});for(const i of Fin.caixinhas.lista().filter(n=>n.alvo).slice(0,3))e.push({nome:i.conta.nome,ic:i.conta.icone||"🐷",p:i.pct,sub:`${t.brl(i.saldo)} de ${t.brl(i.alvo)}`,sub2:"caixinhas"});for(const i of h().metasVisiveis().map(n=>h().progressoMeta(n,a)).filter(n=>!n.concluida).slice(0,3))e.push({nome:i.meta.nome,ic:"🎯",p:i.pct,sub:i.conclusao?`chega em ${t.monthShort(i.conclusao)}`:`faltam ${t.brl(i.falta)}`,sub2:"metas"});const o=`<div class="flex items-center justify-between px-1 mb-2">${S("alvo","orange","Seus objetivos")}
      <button data-aba="objetivos" class="text-sm text-prim-700 font-medium hover:underline">Ver todos →</button></div>`;return e.length?`<section>${o}<div class="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1" style="scrollbar-width:thin">${e.slice(0,6).map(i=>`
      <button type="button" data-aba="objetivos" data-obj="${i.sub2}" class="kpi bg-white rounded-2xl shadow-sm p-3 flex items-center gap-3 min-w-[15rem] text-left">
        ${_(i.p,i.p>=1?M.ganho:M.aplicado,`${Math.round(Math.min(1,i.p)*100)}%`,56,6)}
        <span class="min-w-0"><span class="block text-sm font-medium truncate"><span aria-hidden="true">${i.ic}</span> ${g(i.nome)}</span>
        <span class="block text-xs text-slate-500 truncate tabular-nums">${i.sub}</span></span></button>`).join("")}</div></section>`:`<section>${o}${y(`<div class="flex flex-wrap items-center gap-3"><span class="text-3xl" aria-hidden="true">🎯</span>
        <p class="text-sm text-slate-600 flex-1 min-w-[12rem]">Dê um destino ao seu dinheiro: uma meta de patrimônio, uma caixinha para a viagem ou a reserva de emergência.</p>
        <button data-act="nova-meta" class="btn btn-ghost">＋ Meta</button><button data-cx="nova" class="btn btn-ghost">🐷 Caixinha</button></div>`)}</section>`}function ga(a){const e=h().contasVisiveis(),s=a.patrimonio||1,o=Fin.finance.temCasal(),i=n=>{if(!o)return"";const r=h().donoDe(n);if(r==="casal")return`<span class="autor-mini rounded-full grid place-items-center bg-prim-600 text-white shrink-0" title="Conta dos dois">${Fin.icone("usuario","w-2.5 h-2.5")}</span>`;const c=Fin.membros.porId(r);return`<span class="inline-flex shrink-0" title="Conta de ${g(Fin.membros.nome(c)||c.usuario)}">${Fin.membros.avatar(c,{tam:"autor-mini",txt:""})}</span>`};return`
      <div class="flex items-center justify-between mb-2">${S("banco","sky","Por conta")}
        <button data-act="nova-conta" class="text-sm text-prim-700 font-medium hover:underline">＋ Conta</button></div>
      <ul class="divide-y divide-slate-100">${e.map(n=>`
        <li><button data-conta="${n.id}" class="w-full flex items-center gap-2 py-2 text-left text-sm hover:bg-slate-50 rounded">
          <span aria-hidden="true">${n.icone||"🏦"}</span>${i(n)}<span class="flex-1 truncate">${g(n.nome)}
            <span class="text-xs text-slate-400">${n.tipo==="saldo"?"saldo":n.moeda==="USD"?"US$":"R$"}</span></span>
          <span class="tabular-nums">${t.brl(a.porConta[n.id]||0)}</span>
          <span class="text-xs text-slate-400 w-12 text-right">${t.pct((a.porConta[n.id]||0)/s)}</span>
        </button></li>`).join("")}</ul>`}function $a(a){const e=Math.abs(a.diferenca)<.01;return`
      ${S("cofrinho","emerald",`Aportes de ${t.monthShort(Fin.state.mes)}`,"mb-1")}
      <p class="text-xs text-slate-500 mb-2">Conferência: Lançamentos (categorias de investimento) × carteira.</p>
      <dl class="text-sm grid grid-cols-[1fr_auto] gap-y-1 tabular-nums">
        <dt class="text-slate-500">Lançado nos Lançamentos</dt><dd>${t.brl(a.lancado)}</dd>
        <dt class="text-slate-500">Registrado na carteira</dt><dd>${t.brl(a.registrado)}</dd>
        <dt class="font-medium">Diferença</dt><dd class="font-medium ${e?"text-emerald-700":"text-amber-800"}">${e?"✓ ":"! "}${t.brl(a.diferenca)}</dd>
      </dl>
      <p class="text-xs text-slate-500 mt-2">${a.lancamentos.length} lançamento(s) de aporte · compras ${t.brl(a.entra)} · vendas/resgates ${t.brl(a.sai)}</p>`}function wa(a){const e=a.patrimonio||1,s=h().config("alocacao")?.ideal||{},o=new Map;for(const b of a.abertas){const v=o.get(b.classe)||[];v.push({tipo:"ativo",p:b}),o.set(b.classe,v)}for(const b of a.contasSaldo){const v=o.get(b.classe)||[];v.push({tipo:"saldo",c:b}),o.set(b.classe,v)}const i=a.posicoes.filter(b=>b.qtd===0&&b.ops>0);if(!o.size)return y(`<div class="text-4xl" aria-hidden="true">🌱</div><p class="text-sm text-slate-600 mt-2">Nenhum ativo ainda. Lance uma <b>compra</b>, importe o <b>extrato da B3</b> ou cole sua <b>posição atual</b> (ticker, quantidade e preço médio).</p>
        <div class="flex flex-wrap gap-2 mt-3"><button data-act="importar" class="btn btn-primary">📥 Importar</button><button data-act="carga" class="btn btn-ghost">Colar posição</button>
        <button data-act="novo-mov" class="btn btn-ghost">＋ Lançar</button></div>`);const n=a.abertas.filter(b=>b.rent!=null).sort((b,v)=>v.rent-b.rent),r=n[0],c=n.length>1?n[n.length-1]:null,f=n.filter(b=>b.rent>0).length,m=h().alocacao(a).filter(b=>b.ideal!=null).map(b=>({...b,gap:b.ideal-b.atual})).sort((b,v)=>v.gap-b.gap),x=h().CLASSES.map(b=>b.id),l=[...o.entries()].sort((b,v)=>x.indexOf(b[0])-x.indexOf(v[0])).map(([b,v])=>{const E=h().classe(b),R=v.reduce((d,$)=>d+($.p?$.p.valor:$.c.valor),0),q=v.reduce((d,$)=>d+($.p?$.p.custoBRL:Math.max(0,$.c.investido)),0),C=q>0?(R-q)/q:null,I=s[b]?s[b]/100:null,U=Fin.state.invClasses||{};return v.sort((d,$)=>($.p?.valor??$.c.valor)-(d.p?.valor??d.c.valor)),`
        <details class="inv-acc bg-white rounded-2xl shadow-sm min-w-0 overflow-hidden inv-entra" data-classe="${b}" ${U[b]!==!1?"open":""}>
          <summary class="px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="inv-acc-chev text-slate-400" aria-hidden="true">▸</span>
            <span class="w-9 h-9 rounded-xl grid place-items-center text-lg shrink-0" style="background:${B[b]||"#94a3b8"}1f" aria-hidden="true">${E.icone}</span>
            <span class="mr-auto min-w-0"><span class="block font-semibold">${g(E.nome)}</span><span class="block text-xs text-slate-500">${v.length} ${v.length===1?"item":"itens"}</span></span>
            <span class="text-right"><span class="block text-[11px] text-slate-500">Valor</span><span class="block text-sm font-semibold tabular-nums">${t.brl(R)}</span></span>
            <span class="text-right"><span class="block text-[11px] text-slate-500">Rentab.</span><span class="block text-sm font-medium tabular-nums ${z(C)}">${P(C)}</span></span>
            <span class="w-full sm:w-36"><span class="flex justify-between text-[11px] text-slate-500"><span>${t.pct(R/e)}</span><span>${I!=null?`ideal ${t.pct(I)}`:"sem ideal"}</span></span>
              <span class="relative block mt-1">${V(R/e,B[b]||M.aplicado,"h-1.5")}${I!=null?`<span class="absolute -top-0.5 -bottom-0.5 w-0.5 bg-slate-700" style="left:${Math.min(100,I*100)}%"></span>`:""}</span></span>
          </summary>
          <div class="hidden md:block table-wrap border-t border-slate-100">
            <table class="w-full">
              <thead><tr><th>Ativo</th><th class="text-right">Qtd</th><th class="text-right">Preço médio</th><th class="text-right">Preço atual</th><th class="text-right">Valor</th><th class="text-right">Rentab.</th><th class="text-right">% carteira</th></tr></thead>
              <tbody>${v.map(d=>d.p?ka(d.p,e):Ma(d.c,e)).join("")}</tbody>
            </table>
          </div>
          <ul class="md:hidden divide-y divide-slate-100 border-t border-slate-100">${v.map(d=>d.p?Sa(d.p,e):ja(d.c,e)).join("")}</ul>
        </details>`}).join("");return`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${O({ic:"trofeu",cor:"emerald",rot:"Melhor posição",valor:r?g(r.ativo.ticker):"—",sub:r?`${P(r.rent)} · ${t.brl(r.valor)}`:""})}
        ${O({ic:"alerta",cor:"rose",rot:"Pior posição",valor:c?g(c.ativo.ticker):"—",sub:c?`${P(c.rent)} · ${t.brl(c.valor)}`:""})}
        <div class="kpi bg-white rounded-2xl shadow-sm p-3.5 min-w-0">
          <div class="flex items-center gap-2">${Fin.icones.badge("pulso","violet","w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500">No lucro</span></div>
          <div class="text-lg font-semibold tabular-nums mt-2">${f} de ${n.length}</div>
          <div class="flex h-1.5 rounded-full overflow-hidden mt-1.5 bg-rose-200" aria-hidden="true"><div class="barra-cresce bg-emerald-500" style="width:${n.length?f/n.length*100:0}%"></div></div>
          <div class="flex justify-between text-[11px] mt-1"><span class="text-emerald-700">▲ ${f} lucro</span><span class="text-rose-700">▼ ${n.length-f} prejuízo</span></div>
        </div>
        ${O({ic:"alvo",cor:"orange",rot:"Próximo aporte",valor:m[0]&&m[0].gap>.005?g(m[0].classe.nome):m.length?"No alvo ✓":"Defina o ideal",sub:m[0]&&m[0].gap>.005?`${Math.round(m[0].gap*100)} pontos abaixo do ideal`:"simulador logo abaixo"})}
      </div>
      ${ya(m)}
      <div class="flex flex-wrap items-center gap-3 text-sm px-1">
        <span class="text-slate-500 mr-auto">${a.abertas.length} ${a.abertas.length===1?"ativo":"ativos"} · ${a.contasSaldo.length} ${a.contasSaldo.length===1?"conta":"contas"} por saldo</span>
        <button data-act="todas-classes" class="text-prim-700 font-semibold hover:underline">Abrir/fechar tudo</button>
        <button data-act="carga" class="text-prim-700 font-semibold hover:underline">📥 Colar posição</button>
      </div>
      ${l}
      ${i.length?`<details class="bg-white rounded-2xl shadow-sm p-4"><summary class="cursor-pointer text-sm font-medium">Posições encerradas (${i.length})</summary>
        <ul class="mt-2 text-sm divide-y divide-slate-100">${i.map(b=>`<li><button data-ativo="${b.ativo.id}" class="w-full flex justify-between gap-2 py-1.5 hover:bg-slate-50 text-left">
          <span>${g(b.ativo.ticker)} <span class="text-xs text-slate-400">${g(b.conta?.nome||"")}</span></span>
          <span class="tabular-nums text-right ${z(b.realizado)}">realizado ${t.brl(b.realizado)} · proventos ${t.brl(b.proventos)}</span></button></li>`).join("")}</ul></details>`:""}`}function ya(a){return a.length?`<details class="inv-acc bg-white rounded-2xl shadow-sm min-w-0" ${Fin.state.invSimAberto?"open":""} data-sim>
      <summary class="px-4 py-3 flex items-center gap-3">${Fin.icones.badge("planta","emerald","w-9 h-9","w-5 h-5")}
        <span class="flex-1 min-w-0"><span class="block font-semibold">Para onde vai o próximo aporte?</span><span class="block text-xs text-slate-500">Digite o valor: o app divide pelo seu % ideal.</span></span>
        <span class="inv-acc-chev text-slate-400" aria-hidden="true">▸</span></summary>
      <div class="px-4 pb-4 border-t border-slate-100 pt-3 space-y-3">
        <label class="field max-w-xs"><span>Vou investir (R$)</span><input id="sim-valor" class="input tabular-nums" inputmode="decimal" placeholder="1.000,00" value="${g(Fin.state.invSimValor||"")}"></label>
        <div id="sim-resultado" class="text-sm"></div>
        <p class="text-[11px] text-slate-500">Conta só o rebalanceamento pelo seu % ideal. Não é recomendação de investimento: a escolha dos ativos é sua.</p>
      </div></details>`:y(`<div class="flex flex-wrap items-center gap-3">${Fin.icones.badge("planta","emerald","w-10 h-10","w-5 h-5")}
        <p class="text-sm text-slate-600 flex-1 min-w-[12rem]"><b>Simulador de aporte:</b> diga quanto quer ter em cada tipo de investimento e o app mostra para onde mandar cada real do próximo aporte.</p>
        <button data-act="alocacao" class="btn btn-ghost">Definir % ideal</button></div>`)}function Fa(a){const e=h().resumo(),s=h().alocacao(e).filter(c=>c.ideal!=null),o=e.patrimonio+a,i=s.map(c=>({a:c,falta:Math.max(0,c.ideal*o-c.valor)})),n=i.reduce((c,f)=>c+f.falta,0);return a>0?`<ul class="space-y-2.5">${i.map(c=>({...c,vai:n>0?c.falta/n*Math.min(a,n)+(a>n?(a-n)*c.a.ideal:0):a*c.a.ideal})).filter(c=>c.vai>=.5).sort((c,f)=>f.vai-c.vai).map(c=>`<li>
      <div class="flex items-center gap-2"><span class="flex-1 truncate">${c.a.classe.icone} ${g(c.a.classe.nome)}</span><b class="tabular-nums">${t.brl(c.vai)}</b><span class="text-xs text-slate-500 w-10 text-right">${Math.round(c.vai/a*100)}%</span></div>
      <div class="mt-1">${V(c.vai/a,B[c.a.classe.id]||M.aplicado,"h-1.5")}</div></li>`).join("")}</ul>`:'<p class="text-slate-500">Informe um valor para ver a divisão.</p>'}function ka(a,e){const s=a.ativo;return`<tr data-ativo="${s.id}" class="cursor-pointer hover:bg-emerald-50/60">
      <td><div class="font-medium">${g(s.ticker)}</div><div class="text-[11px] text-slate-400">${g(a.conta?.nome||"")}${s.nome?` · ${g(s.nome)}`:""}</div></td>
      <td class="num">${t.qtd(a.qtd)}</td>
      <td class="num">${t.moeda(a.pm,a.moeda)}</td>
      <td class="num">${a.semCotacao?'<span class="text-amber-800">! sem preço</span>':`${t.moeda(s.preco,a.moeda)}<div class="text-[11px] text-slate-400">${t.date(s.precoEm).slice(0,5)}</div>`}</td>
      <td class="num font-medium">${t.brl(a.valor)}${a.moeda==="USD"?`<div class="text-[11px] text-slate-400">${t.moeda(a.valorMoeda,"USD")}</div>`:""}</td>
      <td class="num ${z(a.rent)}">${P(a.rent)}</td>
      <td class="num text-slate-500">${t.pct(a.valor/e)}</td>
    </tr>`}function Ma(a,e){return`<tr data-conta-saldo="${a.conta.id}" class="cursor-pointer hover:bg-emerald-50/60">
      <td><div class="font-medium">${a.conta.icone||"🏦"} ${g(a.conta.nome)}</div><div class="text-[11px] text-slate-400">${a.ultimoSaldo?`saldo em ${t.date(a.ultimoSaldo)}`:"aportes − resgates"}</div></td>
      <td class="num">—</td><td class="num text-slate-500">aplicado<br>${t.brl(a.investido)}</td><td class="num">—</td>
      <td class="num font-medium">${t.brl(a.valor)}</td>
      <td class="num ${z(a.rent)}">${P(a.rent)}</td>
      <td class="num text-slate-500">${t.pct(a.valor/e)}</td>
    </tr>`}function Sa(a,e){const s=a.ativo;return`<li><button data-ativo="${s.id}" class="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50">
      <span class="min-w-0 flex-1"><span class="block font-medium">${g(s.ticker)} <span class="text-[11px] text-slate-400 font-normal">${t.pct(a.valor/e)}</span></span>
        <span class="block text-[11.5px] text-slate-500 truncate">${t.qtd(a.qtd)} × ${t.moeda(a.pm,a.moeda)} · ${a.semCotacao?'<span class="text-amber-800">sem preço</span>':`hoje ${t.moeda(s.preco,a.moeda)}`}</span></span>
      <span class="text-right shrink-0"><span class="block text-sm font-semibold tabular-nums">${t.brl(a.valor)}</span><span class="block text-xs tabular-nums ${z(a.rent)}">${P(a.rent)}</span></span></button></li>`}function ja(a,e){return`<li><button data-conta-saldo="${a.conta.id}" class="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-50">
      <span class="min-w-0 flex-1"><span class="block font-medium truncate">${a.conta.icone||"🏦"} ${g(a.conta.nome)} <span class="text-[11px] text-slate-400 font-normal">${t.pct(a.valor/e)}</span></span>
        <span class="block text-[11.5px] text-slate-500">aplicado ${t.brl(a.investido)}</span></span>
      <span class="text-right shrink-0"><span class="block text-sm font-semibold tabular-nums">${t.brl(a.valor)}</span><span class="block text-xs tabular-nums ${z(a.rent)}">${P(a.rent)}</span></span></button></li>`}function Aa(a){const e=a.proventos,s=h().metas().find(m=>m.tipo==="proventos"),o=Fin.reserva.calcular(),i=Fin.state.invPvVisao||"mensal",n=[...new Set(Object.keys(e.porMes).map(m=>m.slice(0,4)))].sort().reverse(),r=Math.max(0,...Object.values(e.porMes)),c=m=>m?`<td class="num" style="background:rgba(12,163,12,${(.06+m/(r||1)*.34).toFixed(2)})">${t.brl(m).replace("R$","").trim()}</td>`:'<td class="num text-slate-300">—</td>',f=m=>Object.entries(e.porMes).filter(([x])=>x.startsWith(m)).reduce((x,[,l])=>x+l,0);return`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${O({ic:"moedas",cor:"emerald",rot:"Total recebido",valor:t.brl(e.total),sub:"desde o início"})}
        ${O({ic:"planta",cor:"amber",rot:"Últimos 12 meses",valor:t.brl(e.doze),sub:`média ${t.brl(e.mediaMensal)}/mês`})}
        ${O({ic:"calendario",cor:"sky",rot:`Em ${t.monthShort(t.currentYM())}`,valor:t.brl(e.mes),sub:"recebido neste mês"})}
        ${O({ic:"relogio",cor:"violet",rot:"A receber",valor:t.brl(e.totalAReceber),sub:`${e.aReceber.length} pagamento(s) anunciado(s)`})}
      </div>
      ${y(`<div class="flex flex-wrap items-center gap-4">
        ${_(s?e.mediaMensal/(s.alvo||1):o.base?e.mediaMensal/o.base:0,M.proventos,s?`${Math.round(Math.min(1,e.mediaMensal/(s.alvo||1))*100)}%`:o.base?`${Math.round(Math.min(1,e.mediaMensal/o.base)*100)}%`:"—",72,8)}
        <div class="flex-1 min-w-[14rem]">
          <div class="font-semibold">${s?`Meta de renda passiva: ${t.brl(s.alvo)}/mês`:"Rumo à independência"}</div>
          <p class="text-sm text-slate-600">${s?`Você recebe em média <b>${t.brl(e.mediaMensal)}</b> por mês${e.mediaMensal<s.alvo?`; faltam <b>${t.brl(s.alvo-e.mediaMensal)}</b>.`:". Meta alcançada! 🎉"}`:o.base?`A média de <b>${t.brl(e.mediaMensal)}</b> por mês paga ${t.pct(e.mediaMensal/o.base)} do seu custo essencial (${t.brl(o.base)}).`:`Média de <b>${t.brl(e.mediaMensal)}</b> por mês nos últimos 12 meses.`}</p>
        </div>
        ${s?"":'<button data-act="nova-meta" class="btn btn-ghost">🎯 Criar meta de renda</button>'}</div>`)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-4 items-start">
        ${y(`<div class="flex items-center justify-between gap-3 flex-wrap mb-3">${S("barras","emerald","Proventos recebidos")}${G("pv",i,[["mensal","12 meses"],["anual","Por ano"]])}</div>
          ${i==="anual"?n.length?`<ul class="space-y-2.5">${n.map(m=>{const x=f(m),l=Math.max(...n.map(f))||1;return`<li class="text-sm"><div class="flex justify-between"><span class="font-medium">${m}</span><span class="tabular-nums">${t.brl(x)}</span></div><div class="mt-1">${V(x/l,M.proventos,"h-2.5")}</div></li>`}).join("")}</ul>`:'<p class="text-sm text-slate-500">Nenhum provento ainda.</p>':'<div id="inv-proventos" class="w-full min-w-0 overflow-hidden"></div>'}`)}
        <div class="space-y-4 min-w-0">${y(`${S("calendario","sky","Próximos pagamentos","mb-3")}
          ${e.aReceber.length?`<ol class="relative border-l-2 border-slate-100 ml-2 space-y-3">${e.aReceber.slice(0,8).map(m=>`
            <li class="pl-4 relative"><span class="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-sky-500 ring-4 ring-white" aria-hidden="true"></span>
              <button data-mov="${m.mov.id}" class="w-full flex justify-between gap-2 text-left text-sm hover:underline"><span><b>${g(m.ativo?.ticker||"—")}</b> <span class="text-slate-500">${t.date(m.data)}</span></span><span class="tabular-nums">${t.brl(m.valor)}</span></button></li>`).join("")}</ol>`:'<p class="text-sm text-slate-500">Nenhum pagamento anunciado. Quando a empresa anunciar, lance o provento com a data de pagamento futura.</p>'}`)}
        ${y(`${S("trofeu","amber","Quem mais paga (12 meses)","mb-3")}${e.porAtivo.length?Fin.charts.hbars(e.porAtivo.slice(0,6)):'<p class="text-sm text-slate-500">Nenhum provento nos últimos 12 meses.</p>'}`)}</div>
      </div>
        ${y(`${S("tabela","slate","Mês a mês","mb-2")}${n.length?`<div class="table-wrap"><table class="w-full text-xs"><thead><tr><th>Ano</th>${X.map(m=>`<th class="text-right">${m}</th>`).join("")}<th class="text-right">Total</th></tr></thead>
          <tbody>${n.map(m=>`<tr><td class="font-medium">${m}</td>${X.map((x,l)=>c(e.porMes[`${m}-${String(l+1).padStart(2,"0")}`])).join("")}<td class="num font-semibold">${t.brl(f(m))}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Sem dados.</p>'}`)}
      ${y(`<div class="flex items-center justify-between mb-2">${S("lista","slate","Meus proventos")}
        <button data-act="novo-provento" class="text-sm text-prim-700 font-semibold hover:underline">＋ Provento</button></div>
        ${e.lista.length?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Data</th><th>Ativo</th><th>Tipo</th><th class="text-right">Valor</th><th class="text-right">Em R$</th><th>Situação</th></tr></thead>
        <tbody>${e.lista.slice(0,60).map(m=>`<tr data-mov="${m.mov.id}" class="cursor-pointer hover:bg-emerald-50/60">
          <td class="tabular-nums">${t.date(m.data)}</td><td class="font-medium">${g(m.ativo?.ticker||"—")}</td>
          <td>${g({dividendo:"Dividendo",jcp:"JCP",rendimento:"Rendimento",outro:"Outro"}[m.mov.subtipo]||"Provento")}</td>
          <td class="num">${t.moeda(m.valorMoeda,m.moeda)}</td><td class="num">${t.brl(m.valor)}</td>
          <td>${m.futuro?'<span class="text-sky-700">○ A receber</span>':'<span class="text-emerald-700">✓ Recebido</span>'}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">Nenhum provento registrado. Use “＋ Provento” ou importe o extrato da B3.</p>'}`)}`}function Ca(a){const e=Fin.state.invPatPer||"12",s=Fin.state.invPatVisao||"classe",o=a.patrimonio||0;let i;if(s==="ativo"){const r=[...a.abertas.map(m=>({label:m.ativo.ticker,valor:m.valor*m.peso})),...a.contasSaldo.map(m=>({label:m.conta.nome,valor:m.valor*m.peso}))].filter(m=>m.valor>.005).sort((m,x)=>x.valor-m.valor),c=r.slice(0,11),f=r.slice(11).reduce((m,x)=>m+x.valor,0);i=[...c,...f>0?[{label:`Outros (${r.length-11})`,valor:f}]:[]].map((m,x)=>({...m,cor:W[x%W.length]}))}else s==="conta"?i=h().contasVisiveis().map((r,c)=>({label:r.nome,icone:r.icone||"🏦",valor:a.porConta[r.id]||0,cor:W[c%W.length]})).filter(r=>r.valor>.005).sort((r,c)=>c.valor-r.valor):i=h().alocacao(a).filter(r=>r.valor>.005).map(r=>({label:r.classe.nome,icone:r.classe.icone,valor:r.valor,cor:B[r.classe.id]||"#94a3b8"}));const n=o?a.exterior/o:0;return`
      ${y(`<div class="flex items-center justify-between gap-3 flex-wrap mb-2">${S("alta","emerald","Evolução do patrimônio")}
        ${G("pat-per",e,[["12","12 meses"],["24","2 anos"],["tudo","Tudo"]])}</div>
        <div class="mb-2">${Fin.charts.legend([{label:"Valor aplicado",color:M.aplicado},{label:"Ganho de capital",color:M.ganho}])}</div>
        <div id="inv-evolucao" data-meses="${e}" class="w-full min-w-0 overflow-hidden"></div>
        <p class="text-xs text-slate-400 mt-1">Meses sem patrimônio registrado mostram só o aplicado · <button data-act="foto" class="text-prim-700 font-medium hover:underline">informar mês passado</button></p>`)}
      <div class="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-4 items-start">
        ${y(`<div class="flex items-center justify-between gap-3 flex-wrap mb-3">${S("pizza","violet","Composição")}
          ${G("pat-visao",s,[["classe","Tipo"],["ativo","Ativo"],["conta","Conta"]])}</div>
          ${i.length?Fin.charts.rosca(i,{tam:190,label:"Composição do patrimônio",centro:{rotulo:"Patrimônio",valor:t.brl(o)}}):'<p class="text-sm text-slate-500">Sem dados.</p>'}`)}
        <div class="space-y-4">
          ${y(`${S("globo","sky","Brasil × exterior","mb-3")}
            <div class="flex h-3 rounded-full overflow-hidden" aria-hidden="true"><div class="barra-cresce" style="width:${(1-n)*100}%;background:#10a37f"></div><div style="width:${n*100}%;background:#2a78d6"></div></div>
            <div class="flex justify-between text-sm mt-2"><span><span class="inline-block w-2.5 h-2.5 rounded-full mr-1" style="background:#10a37f"></span>Brasil <b class="tabular-nums">${t.pct(1-n)}</b></span>
              <span><span class="inline-block w-2.5 h-2.5 rounded-full mr-1" style="background:#2a78d6"></span>Exterior <b class="tabular-nums">${t.pct(n)}</b></span></div>
            <p class="text-xs text-slate-500 mt-1">Exterior: stocks, REITs e ETFs internacionais (${t.brl(a.exterior)}).</p>`)}
          ${y(`<div class="flex items-center justify-between mb-3">${S("alvo","orange","Atual × ideal")}
            <button data-act="alocacao" class="text-sm text-prim-700 font-medium hover:underline">Definir % ideal</button></div>${qa(h().alocacao(a))}`)}
        </div>
      </div>`}function qa(a){return a.length?`<ul class="space-y-3">${a.map(e=>{const s=e.ideal!=null?e.atual-e.ideal:null,o=s!=null&&Math.abs(s)>=.05?`<span class="text-amber-800">${s>0?"▲ acima":"▼ abaixo"} do ideal</span>`:s!=null?'<span class="text-emerald-700">✓ no alvo</span>':"";return`<li class="text-sm">
        <div class="flex items-center gap-2"><span class="truncate flex-1">${e.classe.icone} ${g(e.classe.nome)}</span>
          <span class="tabular-nums">${t.brl(e.valor)}</span></div>
        <div class="relative mt-1">${V(e.atual,B[e.classe.id]||M.aplicado,"h-2.5")}
          ${e.ideal!=null?`<span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-800" style="left:${Math.min(100,e.ideal*100)}%"></span>`:""}</div>
        <div class="flex justify-between text-xs text-slate-500 mt-0.5"><span>${t.pct(e.atual)}${e.ideal!=null?` / ideal ${t.pct(e.ideal)}`:""}</span>${o}</div>
      </li>`}).join("")}</ul>`:'<p class="text-sm text-slate-500">Sem ativos ainda.</p>'}function Ra(a){const e=h().acumulada(a.slice(-12)),s=h().acumulada(a),o=[...a].reverse().find(v=>v.rent!=null),i=J(a),n=J(a.slice(-12)),r=o?J([o]):null,c=Fin.state.invRentPer||"12",f=[...new Set(a.map(v=>v.ym.slice(0,4)))].sort().reverse(),m=new Map(a.map(v=>[v.ym,v])),x=v=>{if(v==null)return'<td class="num text-slate-300">—</td>';const E=Math.min(1,Math.abs(v)/.06);return`<td class="num" style="background:${v>=0?`rgba(12,163,12,${.08+E*.3})`:`rgba(208,59,59,${.08+E*.3})`}">${v<0?"−":""}${t.pct(Math.abs(v))}</td>`},l=Fin.storage.list("invHist").filter(v=>v.informado&&!v.fonte).sort((v,E)=>E.id.localeCompare(v.id)),b=(v,E,R,q,C,I)=>`<div class="kpi bg-white rounded-2xl shadow-sm p-3.5 min-w-0">
      <div class="flex items-center gap-2">${Fin.icones.badge(v,E,"w-8 h-8","w-4 h-4")}<span class="text-xs text-slate-500">${R}</span></div>
      <div class="text-xl font-semibold tabular-nums mt-2 ${z(q)}">${q!=null?P(q):"—"}</div>
      <div class="flex flex-wrap items-center gap-1.5 mt-1">${C?`${pa(C.rent,C.cdi)}<span class="text-[11.5px] text-slate-500">até ${t.monthShort(C.ate)}: ${t.pct(C.rent)} × CDI ${t.pct(C.cdi)}</span>`:`<span class="text-[11.5px] text-slate-500">${I}</span>`}</div></div>`;return`
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        ${b("trofeu","emerald","Desde o início",s,i,"acumulada")}
        ${b("calendario","blue","Últimos 12 meses",e,n,"composta mês a mês")}
        ${b("relogio","violet",o?`Último mês (${t.monthShort(o.ym)})`:"Último mês",o?.rent??null,r,"CDI do mês ainda não publicado")}
      </div>
      ${y(`<div class="flex items-center justify-between gap-3 flex-wrap mb-2">${S("linha","blue","Sua carteira × CDI × inflação")}
        ${G("rent-per",c,[["12","12 meses"],["24","2 anos"],["tudo","Tudo"]])}</div>
        <div class="mb-2">${Fin.charts.legend([{label:"Carteira",color:M.aplicado},{label:"CDI",color:M.cdi},{label:"Inflação (IPCA)",color:M.ipca}])}</div>
        <div id="inv-comparacao" class="w-full min-w-0 overflow-hidden"></div>
        <p class="text-xs text-slate-500 mt-1">Rentabilidade acumulada no período. CDI e IPCA: Banco Central do Brasil (atualizados uma vez por dia).</p>`)}
      ${y(`<div class="flex items-center justify-between gap-2 mb-2 flex-wrap">${S("tabela","emerald","Mês a mês")}
        <button data-act="foto" class="text-sm text-prim-700 font-semibold hover:underline">＋ Patrimônio de mês passado</button></div>
        ${a.some(v=>v.rent!=null)?`<div class="table-wrap"><table class="w-full"><thead><tr><th>Ano</th>${X.map(v=>`<th class="text-right">${v}</th>`).join("")}<th class="text-right">Ano</th><th class="text-right">CDI</th></tr></thead>
          <tbody>${f.map(v=>{const E=Array.from({length:12},(C,I)=>m.get(`${v}-${String(I+1).padStart(2,"0")}`)),R=h().acumulada(E.filter(Boolean)),q=J(E.filter(Boolean));return`<tr><td class="font-medium">${v}</td>${E.map(C=>x(C?.rent??null)).join("")}${x(R)}<td class="num text-slate-500">${q?t.pct(q.cdi):"—"}</td></tr>`}).join("")}</tbody></table></div>`:'<p class="text-sm text-slate-500">A rentabilidade aparece quando houver o patrimônio de dois meses seguidos. O app guarda o deste mês sozinho; para os anteriores, informe o patrimônio.</p>'}
        <p class="text-xs text-slate-500 mt-2">Cálculo: (patrimônio final − inicial − aportes líquidos + proventos) ÷ (patrimônio inicial + metade dos aportes). Acumulado = composto. A coluna CDI soma os mesmos meses da carteira que já têm CDI publicado.</p>`)}
      ${l.length?y(`${S("calendario","slate","Meses informados","mb-2")}<ul class="text-sm divide-y divide-slate-100">${l.map(v=>`
        <li><button data-foto="${v.id}" class="w-full flex justify-between py-1.5 hover:bg-slate-50"><span>${t.monthLong(v.id)}</span>
          <span class="tabular-nums">${t.brl(v.patrimonio)}${v.manual?` <span class="text-xs text-slate-400">aplicado ${t.brl(v.investido)}</span>`:""}</span></button></li>`).join("")}</ul>`):""}`}function Ea(a){const e=Fin.state.invRentPer||"12";let s=a.filter(r=>r.rent!=null);e!=="tudo"&&(s=s.slice(-Number(e)));const o=Fin.indices.mensal(),i=s.length?[t.addMonths(s[0].ym,-1),...s.map(r=>r.ym)]:[],n=r=>{let c=1,f=!1;return i.map((m,x)=>{if(x===0)return{ym:m,valor:0};const l=r(m,x);return l==null||f?(f=f||m!==t.currentYM(),{ym:m,valor:null}):(c*=1+l,{ym:m,valor:c-1})})};return[{label:"Carteira",color:M.aplicado,grossa:!0,valores:n((r,c)=>s[c-1].rent)},{label:"CDI",color:M.cdi,valores:n(r=>o.cdi[r]??null)},{label:"Inflação (IPCA)",color:M.ipca,tracejada:!0,valores:n(r=>o.ipca[r]??null)}]}function La(a,e){const s=Fin.invDiag.avaliar(a,e),o={emerald:"#0ca30c",sky:"#0ea5e9",amber:"#fab219",rose:"#d03b3b"}[s.nivel.cor],i=s.nota>=80?"Sua carteira cumpre quase todos os pontos. Mantenha a rotina de aportes e o check-up em dia.":s.nota>=60?"Boa base. Os pontos pendentes abaixo mostram onde ajustar.":"Alguns pontos importantes estão pendentes. Comece pelos de Proteção: a reserva vem antes de buscar rentabilidade.",n=r=>`<li><button data-ativo="${r.ativo.id}" class="w-full flex justify-between gap-2 py-1.5 text-sm hover:bg-slate-50 rounded text-left"><span class="font-medium">${g(r.ativo.ticker)}</span><span class="tabular-nums ${z(r.rent)}">${P(r.rent)}</span></button></li>`;return`
      ${y(`<div class="flex flex-wrap items-center gap-5">
        ${_(s.nota/100,o,`<span class="text-2xl">${s.nota}</span>`,112,11)}
        <div class="flex-1 min-w-[14rem]">
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500">Check-up da carteira</div>
          <div class="text-2xl font-semibold mt-0.5">${s.nivel.nome}</div>
          <p class="text-sm text-slate-600 mt-1">${i}</p>
        </div>
        <div class="grid grid-cols-5 gap-1 sm:gap-2 w-full lg:w-auto">${s.pilares.map(r=>`
          <a href="#pilar-${r.id}" class="flex flex-col items-center gap-1 text-center rounded-xl hover:bg-slate-50 p-1.5" title="${r.nome}">
            ${_((r.nota??0)/100,r.nota==null?"#cbd5e1":r.nota>=80?"#0ca30c":r.nota>=50?"#fab219":"#d03b3b",r.nota==null?"—":r.nota,48,5)}
            <span class="text-[10px] sm:text-[11px] text-slate-600 leading-tight break-words max-w-full">${r.nome}</span></a>`).join("")}</div>
      </div>`)}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        ${s.pilares.map(r=>`<section id="pilar-${r.id}" class="bg-white rounded-2xl shadow-sm p-4 min-w-0 inv-entra">
          <div class="flex items-center justify-between gap-2 mb-2">${S(r.icone,r.cor,r.nome)}
            <span class="text-xs text-slate-500">${r.nota==null?"sem dados":`${r.cumpridas} de ${r.cumpridas+r.pendentes} ✓`}</span></div>
          <ul class="divide-y divide-slate-100">${r.itens.map(c=>`
            <li class="py-2.5 flex gap-3">
              <span class="w-6 h-6 rounded-full grid place-items-center text-xs font-bold shrink-0 ${c.ok==null?"bg-slate-100 text-slate-400":c.ok?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-800"}" aria-label="${c.ok==null?"sem dados":c.ok?"cumpre":"pendente"}">${c.ok==null?"–":c.ok?"✓":"!"}</span>
              <span class="min-w-0 flex-1"><span class="block text-sm ${c.ok==null?"text-slate-500":"font-medium"}">${c.titulo}</span>
                <span class="block text-xs text-slate-500">${g(c.detalhe).replace(/&lt;b&gt;|&lt;\/b&gt;/g,"")}</span>
                ${c.acao&&c.ok===!1?`<button data-act="${c.acao[1]}" class="text-xs text-prim-700 font-semibold hover:underline mt-0.5">${c.acao[0]} →</button>`:""}</span>
            </li>`).join("")}</ul></section>`).join("")}
        ${y(`${S("trofeu","emerald","Destaques de desempenho","mb-2")}
          <div class="grid grid-cols-2 gap-4">
            <div><div class="text-xs font-semibold text-emerald-700 mb-1">▲ Melhores</div><ul>${s.melhores.map(n).join("")||'<li class="text-sm text-slate-400">—</li>'}</ul></div>
            <div><div class="text-xs font-semibold text-rose-700 mb-1">▼ Piores</div><ul>${s.piores.map(n).join("")||'<li class="text-sm text-slate-400">—</li>'}</ul></div>
          </div><p class="text-[11px] text-slate-500 mt-2">Rentabilidade sobre o preço médio de cada posição.</p>`)}
      </div>
      <p class="text-xs text-slate-500 px-1">O check-up usa regras gerais de educação financeira e só os dados do app. Não é recomendação de investimento.</p>`}const Ia=[["acao","Ação (B3)"],["fii","FII (B3)"],["bdr","BDR (B3)"],["stock","Ação EUA"],["reit","REIT (EUA)"]],Pa={acao:"Ação",bdr:"BDR",fii:"FII",stock:"Ação EUA",reit:"REIT"};function Da(a){const e=a.item,s=a.d,o=`
      <div class="flex items-start gap-3">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-semibold text-[15px]">${g(e.ticker)}</span>
            <span class="text-[11px] px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600">${Pa[e.classe]||e.classe}</span>
            ${e.naCarteira?'<span class="text-[11px] px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800">na carteira</span>':`<span class="text-[11px] px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-800">acompanhando</span>
                 <button type="button" data-radar-rem="${g(e.ticker)}" class="text-[11px] text-slate-500 hover:text-rose-700 underline" aria-label="Parar de acompanhar ${g(e.ticker)}">remover</button>`}
          </div>
          <div class="text-xs text-slate-500 truncate mt-0.5">${s?`${g(s.nome||"")}${s.nome?" · ":""}${s.moeda==="USD"?"US$ ":"R$ "}${(a.preco??0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}`:"ainda sem dados"}</div>
        </div>
        ${a.total?_(a.atende/a.total,a.atende===a.total?"#0ca30c":a.atende?"#2a78d6":"#94a3b8",`${a.atende}/${a.total}`,46,5):""}
      </div>`;return y(s?`${o}
      <ul class="mt-3 divide-y divide-slate-100">${a.criterios.map(i=>`
        <li class="py-2 flex gap-2.5">
          <span class="w-6 h-6 rounded-full grid place-items-center text-xs font-bold shrink-0 ${i.ok==null?"bg-slate-100 text-slate-400":i.ok?"bg-emerald-50 text-emerald-700":"bg-slate-100 text-slate-500"}" aria-label="${i.ok==null?"sem dados":i.ok?"atende":"não atende"}">${i.ok==null?"–":i.ok?"✓":"○"}</span>
          <div class="min-w-0 flex-1">
            <div class="text-sm"><span class="font-medium">${i.nome}</span> <span class="text-slate-600">· ${g(i.valor)}</span></div>
            <div class="text-[11.5px] text-slate-500 break-words">${g(i.conta)}</div>
          </div>
        </li>`).join("")}
      </ul>
      <p class="text-[11px] text-slate-400 mt-2">Dados de ${t.date(s.em.slice(0,10)).slice(0,5)} · ${s.fonte}${s.trimestre?` · balanço de ${t.date(s.trimestre).slice(3)}`:""}</p>`:`${o}<p class="text-sm text-slate-500 mt-3">${Fin.radar.pode(e)?"Toque em <b>Buscar dados</b> para calcular.":e.classe==="stock"||e.classe==="reit"?"Precisa da chave da Finnhub (cotações dos EUA).":"Precisa da chave da brapi (cotações da B3)."}</p>`,"inv-entra")}function Oa(){if(!Fin.plano.pode("radar"))return Fin.plano.bloqueioHTML("radar");const a=Fin.radar,e=a.itens().map(l=>a.avaliar(l)),s=Fin.state.invRadarF||"todos",o=e.filter(l=>s==="todos"||(s==="acoes"?["acao","bdr"].includes(l.item.classe):s==="fiis"?l.item.classe==="fii":["stock","reit"].includes(l.item.classe))),i=l=>l.total?-l.atende/l.total:1;o.sort((l,b)=>i(l)-i(b)||l.item.ticker.localeCompare(b.item.ticker));const n=e.filter(l=>a.velho(l.d)&&a.pode(l.item)).length,r=e.filter(l=>!a.pode(l.item)).length,c=a.ultimaBusca(),f=Fin.cotacoes.usoBrapi(),m=a.formulaMagica(e),x={acoes:e.filter(l=>["acao","bdr"].includes(l.item.classe)).length,fiis:e.filter(l=>l.item.classe==="fii").length,eua:e.filter(l=>["stock","reit"].includes(l.item.classe)).length};return`
      ${y(`<div class="flex flex-wrap items-start gap-4">
        <span class="w-12 h-12 rounded-2xl grid place-items-center bg-sky-50 text-sky-700 shrink-0" aria-hidden="true">${Fin.icone("lupa","w-6 h-6")}</span>
        <div class="flex-1 min-w-[14rem]">
          <div class="text-lg font-semibold">Radar da carteira</div>
          <p class="text-sm text-slate-600 mt-0.5">Aplica métodos conhecidos do mercado (Graham, Bazin, Greenblatt e indicadores de FIIs) aos seus ativos e aos que você quiser acompanhar. Mostra a conta de cada um: a decisão é sua.</p>
          <p class="text-xs text-slate-500 mt-1.5">${c?`Última busca ${Fin.cotacoes.idade(c)}`:"Nenhuma busca ainda"} · os dados valem 7 dias (balanços mudam a cada trimestre) · brapi este mês: ${f.n} de ${f.limite} consultas</p>
        </div>
        <div class="flex flex-col gap-2 w-full sm:w-auto">
          <button data-act="radar-buscar" data-forcar="${n?"0":"1"}" class="btn btn-primary min-h-[44px]">${Fin.icone("reciclar","w-4 h-4")} ${n?`Buscar dados (${n})`:"Buscar de novo"}</button>
          <span data-radar-status class="text-xs text-slate-500 text-center min-h-[1rem]"></span>
        </div>
      </div>
      ${r?`<p class="text-sm bg-sky-50 text-sky-900 rounded-xl px-3 py-2 mt-3"><span aria-hidden="true">ⓘ</span> ${r} ativo(s) precisam da sua chave gratuita de cotações. <button data-act="chaves" class="underline font-medium">Ligar em 3 passos</button></p>`:""}`)}

      ${e.length?`<div class="flex flex-wrap items-center gap-2">
        ${G("radar-f",s,[["todos",`Todos (${e.length})`],...x.acoes?[["acoes",`Ações (${x.acoes})`]]:[],...x.fiis?[["fiis",`FIIs (${x.fiis})`]]:[],...x.eua?[["eua",`Exterior (${x.eua})`]]:[]])}
      </div>`:""}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        ${o.map(Da).join("")||y('<p class="text-sm text-slate-500">Nenhuma ação, FII, stock ou REIT na carteira ainda. Acompanhe um ativo abaixo para ver como o Radar funciona.</p>')}
      </div>

      ${m.length&&(s==="todos"||s==="acoes"||s==="eua")?y(`${S("trofeu","amber","Fórmula Mágica entre os seus ativos","mb-1")}
        <p class="text-xs text-slate-500 mb-2">Ordem de Joel Greenblatt: soma da posição em <b>lucro ÷ preço</b> com a posição em <b>retorno sobre o capital</b>. Compara só as ações do seu Radar, não o mercado.</p>
        <ol class="divide-y divide-slate-100">${m.map((l,b)=>`
          <li class="py-2 flex items-center gap-3 text-sm">
            <span class="w-6 text-center font-semibold text-slate-500">${b+1}º</span>
            <span class="font-medium w-16">${g(l.a.item.ticker)}</span>
            <span class="flex-1 text-xs text-slate-500">lucro/preço ${(l.ey*100).toFixed(1).replace(".",",")}% (${l.pEy}º) · ${l.a.d.roic!=null?"ROIC":"ROE"} ${(l.ret*100).toFixed(1).replace(".",",")}% (${l.pRet}º)</span>
          </li>`).join("")}
        </ol>`):""}

      ${y(`${S("mais","sky","Acompanhar outro ativo","mb-1")}
        <p class="text-xs text-slate-500 mb-3">Coloque no Radar um ativo que você ainda não tem (até 30). Cada um usa 1 consulta da sua chave por semana.</p>
        <form data-radar-form class="flex flex-wrap gap-2 items-end">
          <label class="field flex-1 min-w-[8rem]"><span>Código</span><input name="ticker" class="input uppercase" placeholder="ITSA4" autocomplete="off" maxlength="12" required></label>
          <label class="field w-40"><span>Tipo</span><select name="classe" class="input">${Ia.map(([l,b])=>`<option value="${l}">${b}</option>`).join("")}</select></label>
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
      <p class="text-xs text-slate-500 px-1">O Radar aplica fórmulas públicas aos dados de cada ativo. <b>Não é recomendação de compra ou venda</b> nem análise de valores mobiliários; resultados passados não garantem os futuros.</p>`}const N={b3:"B3",i10:"Investidor 10",nota:"Nota",nomad:"Nomad",caixinha:"Caixinha",manual:"Manual"},oa=["data","ativo","qtd","preco","total","brl"],za=()=>!!(k.tipo||k.origem||oa.some(a=>k[a]));function na(a){const e=new Set(a),s=new Date().toISOString();Fin.storage.set("invMovs",Fin.storage.list("invMovs").flatMap(o=>e.has(o.id)?o.ext?[{...o,substituido:!0,excluido:!0,atualizadoEm:s}]:[]:[o]))}async function Ta(){const a=h().contas().length===h().contasVisiveis().length,e=new Set(h().contasVisiveis().map(l=>l.id)),s=new Map(h().ativos().map(l=>[l.id,l.conta])),o=l=>a||e.has(l.conta||s.get(l.ativo)),i=l=>N[l.origem]?l.origem:"manual",n=new Map;for(const l of h().movs().filter(o))n.set(i(l),(n.get(i(l))||0)+1);const r=l=>[...l.querySelectorAll("[data-fonte]:checked")].map(b=>b.dataset.fonte);let c=new Set;if(!await Fin.ui.confirmar({titulo:"Apagar lançamentos de investimentos?",icone:"alerta",cor:"rose",intro:`Escolha de quais fontes apagar${a?"":" (somente contas desta pessoa)"}. <b>Não dá para desfazer</b> sem um backup.`,resumo:`<fieldset class="rounded-xl border border-slate-200 px-3 py-2.5 space-y-1.5"><legend class="text-xs font-semibold uppercase tracking-wide text-slate-500 px-1">Fontes (coluna Origem)</legend>
        ${Object.entries(N).filter(([l])=>n.has(l)).map(([l,b])=>`<label class="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" data-fonte="${l}" class="accent-rose-600 w-4 h-4"><span class="flex-1">${b}</span><span class="tabular-nums text-slate-500">${n.get(l)}</span></label>`).join("")}
        <p class="text-sm font-medium pt-1 border-t border-slate-100" data-total>Nenhuma fonte marcada.</p></fieldset>`,valido:l=>{c=new Set(r(l));const b=[...c].reduce((v,E)=>v+n.get(E),0);return l.querySelector("[data-total]").textContent=c.size?`${b} lançamento(s) serão apagados.`:"Nenhuma fonte marcada.",c.size>0},perde:["Os lançamentos das fontes marcadas: a carteira, o preço médio e os proventos deixam de contá-los.","Com o Google Drive ligado, a exclusão vai também para os outros aparelhos."],mantem:["Fontes não marcadas, contas, ativos, metas e o restante do app.","Depois dá para importar os extratos de novo."],backup:async()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([await Fin.storage.exportBackup()],{type:"application/json"})),l.download=`financas-backup-${t.todayISO()}.json`,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),1e3),Fin.storage.registrarBackup()},ciente:"Entendi que os lançamentos serão apagados.",palavra:"APAGAR",botao:"Apagar lançamentos"})||!c.size)return;const m=l=>c.has(i(l))&&o(l),x=h().movs().filter(m).length;Fin.storage.set("invMovs",Fin.storage.list("invMovs").filter(l=>!m(l))),Fin.ui.toast(`${x} lançamento(s) apagado(s).`),Fin.router.refresh()}function Na(){const a=new Map(h().ativos().map(d=>[d.id,d])),e=new Map(h().contas().map(d=>[d.id,d])),s=Fin.parsers.normalize,o=s(k.busca),i=Fin.state.invFiltroAtivo||"",n=new Set(h().contasVisiveis().map(d=>d.id)),r=d=>s(d).replace(/\s/g,""),c=oa.filter(d=>k[d]).map(d=>[d,r(k[d])]),f=d=>{const $=a.get(d.ativo),p=e.get(d.conta),u=$?.moeda||p?.moeda||"BRL",F=Number(d.qtd)||0,w=Number(d.preco)||0,j=d.valor!=null?Number(d.valor):d.tipo==="venda"?F*w-(d.taxas||0):F*w+(d.taxas||0),T=u==="USD"?d.cambio||h().dolarAtual()||0:1,H=d.tipo==="desdobramento"||d.tipo==="grupamento",Y=d.tipo==="provento"||!d.ativo;return{m:d,a:$,c:p,data:t.date(d.data),ativo:`${$?.ticker||p?.nome||"—"} ${$&&p?.nome||""}`,qtd:H?`1 → ${t.qtd(d.fator)}`:!Y&&d.qtd!=null?t.qtd(d.qtd):"",preco:!Y&&d.preco!=null?t.moeda(d.preco,u):"",total:H?"":t.moeda(j,u),brl:H||u!=="USD"?"":t.brl(j*T)}},m=h().movs().filter(d=>!(!n.has(d.conta||a.get(d.ativo)?.conta)||k.conta&&d.conta!==k.conta||i&&d.ativo!==i||o&&!s(`${a.get(d.ativo)?.ticker||""} ${d.obs||""} ${e.get(d.conta)?.nome||""}`).includes(o))),x=[...new Set(h().movs().map(d=>(d.data||"").slice(0,4)).filter(Boolean))].sort().reverse(),l=k.periodo,b=`${t.addMonths(t.currentYM(),-11)}-01`,v=d=>l==="tudo"||(l==="12m"?(d.data||"")>=b:(d.data||"").startsWith(l)),E=[...new Set(m.map(d=>N[d.origem]?d.origem:"manual"))],R=m.filter(d=>{if(!v(d)||k.tipo&&d.tipo!==k.tipo||k.origem&&(N[d.origem]?d.origem:"manual")!==k.origem)return!1;if(!c.length)return!0;const $=f(d);return c.every(([p,u])=>r($[p]).includes(u))}).sort((d,$)=>($.data||"").localeCompare(d.data||"")||($.criadoEm||"").localeCompare(d.criadoEm||"")),q=(d,$,p)=>`<option value="${g(d)}" ${d===p?"selected":""}>${g($)}</option>`,C=(d,$,p)=>`<input data-mvf="${d}" class="input !py-1 !px-2 text-xs font-normal ${p}" value="${g(k[d])}" placeholder="filtrar" aria-label="Filtrar ${$}">`,I=ta().reduce((d,$)=>({e:d.e+$.entra,v:d.v+$.sai}),{e:0,v:0});return`
      ${y(`<div class="flex items-start justify-between gap-3 flex-wrap mb-2">${S("barras","emerald",`Aportes e retiradas (${l==="tudo"?"por ano":l==="12m"?"12 meses":l})`)}
        ${Fin.charts.legend([{label:"Compras e aportes",color:M.ganho},{label:"Vendas e resgates",color:M.vendas}])}</div>
        <div id="inv-fluxos" class="w-full min-w-0 overflow-hidden"></div>
        <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm mt-2"><span>Entrou <b class="tabular-nums text-emerald-700">${t.brl(I.e)}</b></span><span>Saiu <b class="tabular-nums text-orange-700">${t.brl(I.v)}</b></span><span>Líquido <b class="tabular-nums">${t.brl(I.e-I.v)}</b></span></div>`)}
      ${y(`<div class="grid grid-cols-2 gap-2">
        <select id="mv-periodo" class="input col-span-2" aria-label="Período">${q("tudo","Todo o histórico",l)}${q("12m","Últimos 12 meses",l)}${x.map(d=>q(d,`Ano de ${d}`,l)).join("")}</select>
        <input id="mv-busca" type="search" class="input" placeholder="Buscar ticker…" value="${g(k.busca)}" aria-label="Buscar">
        <select id="mv-conta" class="input" aria-label="Conta">${q("","Todas as contas",k.conta)}${h().contasVisiveis().map(d=>q(d.id,d.nome,k.conta)).join("")}</select>
        ${i?`<button data-act="limpar-ativo" class="chip is-active">${g(a.get(i)?.ticker||"")} ✕</button>`:""}
      </div>`)}
      <div class="flex flex-wrap items-center gap-2 px-1">
        <p class="text-xs text-slate-500 flex-1">${R.length} movimentações${R.length>k.limite?` (mostrando ${k.limite})`:""}</p>
        ${za()?'<button data-act="limpar-colunas" class="chip">Limpar filtros das colunas</button>':""}
        <button data-act="excluir-sel" class="btn btn-danger-ghost !py-1.5" hidden>Excluir selecionadas</button>
        ${h().movs().length?'<button data-act="apagar-movs" class="btn btn-danger-ghost !py-1.5">Apagar lançamentos…</button>':""}
      </div>
      ${y(`<div class="table-wrap"><table class="w-full"><thead>
        <tr><th>Data</th><th>Tipo</th><th>Ativo / conta</th><th>Origem</th><th class="text-right">Qtd</th><th class="text-right">Preço</th><th class="text-right">Total</th><th class="text-right">Em R$</th>
          <th class="text-right sticky right-0 bg-white"><input type="checkbox" data-sel-todas class="accent-prim-600" aria-label="Selecionar todas as linhas mostradas"></th></tr>
        <tr><th>${C("data","data","w-24")}</th>
          <th><select data-mvf="tipo" class="input !py-1 !px-2 text-xs font-normal w-28" aria-label="Filtrar tipo">${q("","Todos",k.tipo)}${Object.entries(h().TIPOS).map(([d,$])=>q(d,$.nome,k.tipo)).join("")}</select></th>
          <th>${C("ativo","ativo ou conta","w-28")}</th>
          <th><select data-mvf="origem" class="input !py-1 !px-2 text-xs font-normal w-28" aria-label="Filtrar origem">${q("","Todas",k.origem)}${Object.entries(N).filter(([d])=>E.includes(d)||d===k.origem).map(([d,$])=>q(d,$,k.origem)).join("")}</select></th>
          <th class="text-right">${C("qtd","quantidade","w-16")}</th><th class="text-right">${C("preco","preço","w-20")}</th><th class="text-right">${C("total","total","w-20")}</th><th class="text-right">${C("brl","em reais","w-20")}</th>
          <th class="sticky right-0 bg-white"></th></tr></thead>
        <tbody>${R.length?R.slice(0,k.limite).map(d=>{const $=f(d),p=h().TIPOS[d.tipo]||{nome:d.tipo,icone:""};return`<tr data-mov="${d.id}" class="cursor-pointer hover:bg-emerald-50/60">
            <td class="tabular-nums">${$.data}</td>
            <td>${p.icone} ${p.nome}</td>
            <td><span class="font-medium">${g($.a?.ticker||$.c?.nome||"—")}</span>${$.a?` <span class="text-[11px] text-slate-400">${g($.c?.nome||"")}</span>`:""}</td>
            <td><span class="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">${N[d.origem]||N.manual}</span></td>
            <td class="num">${$.qtd}</td><td class="num">${$.preco}</td><td class="num">${$.total}</td><td class="num">${$.brl}</td>
            <td data-sel-cel class="sticky right-0 bg-white text-right whitespace-nowrap"><input type="checkbox" data-sel="${d.id}" class="accent-prim-600 align-middle" aria-label="Selecionar linha">
              <button type="button" data-mov-del="${d.id}" class="ml-2 w-7 h-7 rounded-full text-rose-600 hover:bg-rose-50 align-middle" aria-label="Excluir esta movimentação" title="Excluir">✕</button></td></tr>`}).join(""):'<tr><td colspan="9" class="text-sm text-slate-500">Nenhuma movimentação com estes filtros.</td></tr>'}</tbody></table></div>
        ${R.length>k.limite?`<div class="text-center mt-3"><button data-act="mais-movs" class="btn btn-ghost">Mostrar mais ${Math.min(300,R.length-k.limite)}</button></div>`:""}`)}`}function Ba(a){const e=Fin.state.invObj||"metas",s=Fin.reserva.calcular(),o=Fin.caixinhas.lista(),i=h().metasVisiveis().map(r=>h().progressoMeta(r,a));return`
      <div class="grid grid-cols-3 gap-2 sm:gap-3">${[["metas","🎯","Metas",i.length?`${i.filter(r=>r.concluida).length} de ${i.length} concluídas`:"nenhuma ainda",i.length?i.reduce((r,c)=>r+c.pct,0)/i.length:0],["reserva","🛟","Reserva",s.janela?`${t.brl(s.atual)} de ${t.brl(s.ideal)}`:"faltam dados",s.ideal>0?s.atual/s.ideal:0],["caixinhas","🐷","Caixinhas",o.length?`${o.length} · ${t.brl(o.reduce((r,c)=>r+c.saldo,0))}`:"nenhuma ainda",o.filter(r=>r.alvo).length?o.filter(r=>r.alvo).reduce((r,c)=>r+c.pct,0)/o.filter(r=>r.alvo).length:0]].map(([r,c,f,m,x])=>`
        <button type="button" data-seg="obj" data-val="${r}" aria-pressed="${e===r}" class="kpi bg-white rounded-2xl shadow-sm p-3 text-left min-w-0 border-2 ${e===r?"border-prim-500":"border-transparent"}">
          <div class="flex items-center gap-2"><span class="text-xl" aria-hidden="true">${c}</span><span class="font-semibold text-sm truncate">${f}</span></div>
          <div class="text-[11.5px] text-slate-500 truncate mt-1 tabular-nums">${m}</div>
          <div class="mt-2">${V(x,x>=1?M.ganho:M.aplicado,"h-1.5")}</div></button>`).join("")}</div>
      ${e==="reserva"?Ga():e==="caixinhas"?Fin.caixinhas.html():_a(a)}`}function Va(a){const e=a.cobertura;return e==null||!a.base?["○","bg-slate-100 text-slate-600","sem dados de despesas","#94a3b8"]:a.atual>=a.ideal?["✓","bg-emerald-50 text-emerald-800","reserva completa","#0ca30c"]:e>=3?["◐","bg-amber-50 text-amber-800","acima do mínimo (3 meses)","#fab219"]:["!","bg-rose-50 text-rose-700","abaixo do mínimo (3 meses)","#d03b3b"]}const Ua=a=>a==null?"—":`${a.toLocaleString("pt-BR",{maximumFractionDigits:1})} ${a>=.95&&a<1.05?"mês":"meses"}`;function Ha(a){if(!Fin.finance.temCasal())return"";const e=Fin.membros,s=[{id:"casal",nome:"Dos dois",av:`<span class="w-7 h-7 rounded-full grid place-items-center bg-prim-600 text-white shrink-0">${Fin.icone("usuario","w-4 h-4")}</span>`},...Fin.cofre.pessoas().map(o=>({id:o.id,nome:`Só de ${e.primeiroNome(e.porId(o.id))||o.usuario}`,av:e.avatar(e.porId(o.id),{tam:"w-7 h-7",txt:"text-[10px]"})}))];return y(`
      <div class="text-sm font-medium mb-2">De quem é esta reserva?</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="De quem é a reserva">
        ${s.map(o=>`<label class="quem-opcao"><input type="radio" name="rv-dono" value="${g(o.id)}" ${a.dono===o.id?"checked":""}><span>${o.av}<span class="truncate">${g(o.nome)}</span></span></label>`).join("")}
      </div>
      <p class="text-xs text-slate-500 mt-2">${a.dono==="casal"?"Compartilhada: custo essencial da casa inteira e o que está guardado nas contas de reserva de vocês dois.":"Individual: só a parte desta pessoa nas despesas (o que ela pagou + a parte dela nas contas dos dois) e só as contas de reserva dela."}</p>`)}function Ga(){const a=Fin.reserva.calcular();if(!a.janela)return y(`${S("escudo","emerald","Reserva de emergência")}
        <p class="text-sm text-slate-500 mt-1">Ainda não há meses completos de despesas para calcular o valor ideal. Lance receitas e despesas de pelo menos um mês inteiro.</p>`);const[e,s,o,i]=Va(a),n=a.ideal>0?Math.min(1,a.atual/a.ideal):0,r=a.ideal>0?Math.min(1,a.minimo/a.ideal):0,c=a.prazo?t.monthLong(t.addMonths(t.currentYM(),a.prazo)).toLowerCase():"",f=Fin.reserva.PERFIS.map(l=>`
      <label class="flex items-start gap-3 rounded-xl border ${l.meses===a.mesesAlvo?"border-prim-500 bg-prim-50/50":"border-slate-200"} p-3 cursor-pointer">
        <input type="radio" name="rv-meses" value="${l.meses}" ${l.meses===a.mesesAlvo?"checked":""} class="accent-prim-600 mt-1">
        <span class="flex-1 min-w-0">
          <span class="block text-sm font-semibold">${l.meses} meses · ${l.nome}</span>
          <span class="block text-xs text-slate-500">${l.desc}</span>
        </span>
        <span class="text-sm font-semibold tabular-nums whitespace-nowrap">${t.brl(Math.ceil(a.base*l.meses/100)*100)}</span>
      </label>`).join(""),m={escolha:"sua escolha",essencial:"essencial",compromisso:"compromisso"},x=a.categorias.map(l=>`
      <tr class="${l.essencial?"":"text-slate-400"}">
        <td><label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="checkbox" data-rv-cat="${g(l.nome)}" ${l.essencial?"checked":""} class="accent-prim-600 w-4 h-4">
          <span class="truncate max-w-[11rem]">${l.icone?`${l.icone} `:""}${g(l.nome)}</span></label></td>
        <td class="num">${t.brl(l.mediana)}</td>
        <td class="num">${t.brl(l.p75)}</td>
        <td>${l.variavel?"〰 variável":"▬ fixa"}</td>
        <td class="num">${l.pctCartao>=.05?`${Math.round(l.pctCartao*100)}%`:"—"}</td>
        <td class="text-xs">${l.motivo?m[l.motivo]:""}</td>
      </tr>`).join("");return`
      ${Ha(a)}
      ${y(`
        <div class="flex items-start gap-3 flex-wrap">
          <div class="flex-1 min-w-[14rem]">
            <div class="text-sm text-slate-500">Reserva ideal · ${a.mesesAlvo} meses (${g(a.perfil.nome.toLowerCase())})</div>
            <div class="text-[40px] leading-tight font-semibold tracking-tight tabular-nums">${t.brl(a.ideal)}</div>
            <div class="text-sm text-slate-500">${a.mesesAlvo} × <b class="text-slate-700">${t.brl(a.base)}</b> de custo essencial por mês</div>
          </div>
          <div class="text-right">
            <div class="text-sm text-slate-500">Você tem</div>
            <div class="text-2xl font-semibold tabular-nums">${t.brl(a.atual)}</div>
            <span class="pill ${s}"><span aria-hidden="true">${e}</span>${Ua(a.cobertura)} · ${o}</span>
          </div>
        </div>
        <div class="relative mt-4" aria-label="Progresso da reserva: ${Math.round(n*100)}%">
          <div class="h-3 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full barra-cresce" style="width:${n*100}%;background:${i}"></div></div>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-700" style="left:${r*100}%" aria-hidden="true"></span>
        </div>
        <div class="flex justify-between text-xs text-slate-500 mt-1">
          <span>${Math.round(n*100)}% do ideal</span>
          <span style="margin-left:${Math.max(0,r*100-30)}%">▲ mínimo (3 meses): ${t.brl(a.minimo)}</span>
          <span>falta ${t.brl(a.falta)}</span>
        </div>
        <div class="flex flex-wrap gap-2 mt-4">
          <button data-act="rv-aporte" class="btn btn-primary">＋ Guardar na reserva</button>
          <button data-act="rv-saldo" class="btn btn-ghost">Atualizar saldo</button>
          <button data-act="rv-meta" class="btn btn-ghost">🎯 ${h().metas().some(l=>l.tipo==="classes"&&l.classes?.[0]==="reserva")?"Atualizar meta":"Criar meta"}</button>
        </div>`)}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${y(`
          ${S("relogio","amber","Quanto tempo a reserva deve cobrir?")}
          <p class="text-xs text-slate-500 mt-0.5 mb-3">Quanto menos estável a renda, mais meses. Escolha o que descreve a sua situação.</p>
          <div class="space-y-2">${f}</div>`)}
        ${y(`
          ${S("alvo","orange","Plano para chegar lá")}
          ${a.sobraMediana>0?`
            <p class="text-sm text-slate-600 mt-1">Nos meses analisados sobrou, em geral, <b class="tabular-nums">${t.brl(a.sobraMediana)}</b> por mês. Guardar metade disso é um bom começo.</p>`:`
            <div class="text-sm bg-amber-50 text-amber-900 rounded-xl px-3 py-2 mt-2"><span aria-hidden="true">!</span>
              Nos meses analisados as despesas passaram da renda (em geral <b class="tabular-nums">${t.brl(a.sobraMediana)}</b> por mês).
              Antes da reserva, é preciso abrir espaço: os gastos <b>não essenciais</b> somam cerca de <b class="tabular-nums">${t.brl(a.naoEssencialMediana)}</b> por mês — reduzir parte deles é o caminho mais rápido.</div>`}
          <label class="field mt-3"><span>Quanto vou guardar por mês (R$)</span>
            <input id="rv-aporte" class="input tabular-nums" inputmode="decimal" value="${a.aporte?t.decimalInput(a.aporte):""}" placeholder="${a.sugerido?t.decimalInput(a.sugerido):"0,00"}"></label>
          <p class="text-sm mt-3" id="rv-prazo">${a.falta<=0?'<span class="text-emerald-800">✓ Reserva completa. Agora é manter: reponha sempre que usar.</span>':a.prazo?`Guardando <b class="tabular-nums">${t.brl(a.aporte)}</b> por mês, você chega lá em <b>${a.prazo} ${a.prazo===1?"mês":"meses"}</b> (${c}).${a.prazo>36?' <span class="text-amber-800">Prazo longo: comece pelo mínimo de 3 meses.</span>':""}`:"Informe quanto pretende guardar por mês para ver o prazo."}</p>
          <p class="text-xs text-slate-500 mt-3"><b>Onde guardar:</b> aplicações de <b>baixo risco</b> e <b>resgate no mesmo dia</b>, separadas da conta do dia a dia — rendendo pelo menos perto da Selic/CDI. Rentabilidade alta não é o objetivo; ter o dinheiro na hora é.</p>`)}
      </div>

      ${y(`
        ${S("lista","blue",`Como chegamos em ${t.brl(a.base)} por mês`)}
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

      ${y(`
        ${S("etiqueta","amber","O que entra no custo essencial")}
        <p class="text-xs text-slate-500 mt-0.5 mb-2">Marque o que você continuaria pagando numa emergência. Valores por mês nos ${a.janela} meses analisados.</p>
        <div class="table-wrap -mx-4 px-4">
          <table>
            <thead><tr><th>Categoria</th><th class="text-right">Mediana</th><th class="text-right">Percentil 75</th><th>Tipo</th><th class="text-right">No cartão</th><th>Origem</th></tr></thead>
            <tbody>${x}</tbody>
          </table>
        </div>
        ${Object.keys(a.cfg.essenciais||{}).length?'<button data-act="rv-padrao" class="text-xs text-prim-700 font-medium hover:underline mt-2">Voltar à classificação das categorias</button>':""}`)}`}function _a(a){const e=h().metasVisiveis().map(n=>h().progressoMeta(n,a)).sort((n,r)=>n.concluida-r.concluida||r.pct-n.pct),s=Fin.finance.temCasal(),o=n=>{if(!s)return"";const r=h().donoMeta(n);return r==="casal"?'<span class="text-[11px] px-1.5 py-0.5 rounded-full bg-prim-50 text-prim-800 shrink-0">dos dois</span>':`<span class="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">de ${g(Fin.membros.primeiroNome(Fin.membros.porId(r)))}</span>`},i={patrimonio:"alta",classes:"pizza",proventos:"planta",conta:"banco"};return`
      <div class="flex items-center justify-between px-1">${S("alvo","orange","Metas")}
        <button data-act="nova-meta" class="btn btn-primary !py-1.5">＋ Meta</button></div>
      ${e.length?`<div class="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">${e.map(n=>`
        <button data-meta="${n.meta.id}" class="kpi block w-full text-left bg-white rounded-2xl shadow-sm p-4 min-w-0 inv-entra">
          <div class="flex items-center gap-3">${Fin.icones.badge(i[n.meta.tipo]||"alvo",n.concluida?"emerald":"blue","w-9 h-9","w-5 h-5")}
            <span class="font-semibold truncate flex-1">${g(n.meta.nome)}</span>${o(n.meta)}
            <span class="text-sm font-semibold ${n.concluida?"text-emerald-700":""}">${n.concluida?"✓ ":""}${t.pct(n.pct)}</span></div>
          <div class="mt-3">${V(n.pct,n.concluida?M.ganho:M.aplicado,"h-2.5")}</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-xs tabular-nums">
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">${n.meta.tipo==="proventos"?"Média/mês":"Atual"}</span><b>${t.brl(n.atual)}</b></div>
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">Faltam</span><b>${t.brl(n.falta)}</b></div>
            <div class="rounded-lg bg-slate-50 px-2 py-1.5"><span class="block text-slate-500">Aporte/mês</span><b>${n.meta.aporteMensal?t.brl(n.meta.aporteMensal):"—"}</b></div>
            <div class="rounded-lg bg-prim-50 px-2 py-1.5"><span class="block text-slate-500">${n.conclusao?"Chega em":"Objetivo"}</span><b>${n.conclusao?t.monthShort(n.conclusao):t.brl(n.alvo)}</b></div>
          </div>
        </button>`).join("")}</div>`:y('<p class="text-sm text-slate-500">Nenhuma meta ainda. Ex.: patrimônio de R$ 15 mil, R$ 100/mês de proventos, R$ 6 mil no exterior.</p>')}`}function Ja(){return`<div class="space-y-4">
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
    </div>`}function ra(a){return["reserva","caixinhas","metas"].includes(a)?(Fin.state.invObj=a,"objetivos"):ea.some(([e])=>e===a)?a:"resumo"}function Q(a,e,s){e();const o=new ResizeObserver(()=>requestAnimationFrame(e));o.observe(a),s.addEventListener("abort",()=>o.disconnect())}function Qa(a,{signal:e}){if(!h().temDados()){a.innerHTML=Ja(),a.addEventListener("click",p=>{const u=p.target.closest("[data-act]")?.dataset.act;u==="comecar"&&(h().criarContasPadrao(),Fin.ui.toast("Contas criadas: Rico, Nomad e Reserva de emergência."),Fin.router.refresh()),u==="nova-conta"&&L().conta(),u==="nova-caixinha"&&(Fin.state.invAba="objetivos",Fin.state.invObj="caixinhas",Fin.caixinhas.nova()),u==="importar"&&Fin.importarInv.abrir()},{signal:e});return}h().garantirCategoria();const s=location.hash.match(/[?&]aba=(\w+)/);s&&(Fin.state.invAba=s[1],history.replaceState(null,"","#/investimentos"));const o=ra(Fin.state.invAba||"resumo");Fin.state.invAba=o;const i=h().resumo();h().salvarFoto(i);const n=h().historico(i),r={resumo:()=>ba(i,n),ativos:()=>wa(i),proventos:()=>Aa(i),patrimonio:()=>Ca(i),rent:()=>Ra(n),checkup:()=>La(i,n),radar:Oa,movs:Na,objetivos:()=>Ba(i)}[o];if(a.innerHTML=`<div class="space-y-4">${ua(o)}${r()}</div>`,a.querySelector(".inv-aba[aria-current]")?.scrollIntoView({block:"nearest",inline:"nearest"}),Fin.charts.ligarRosca(a),["resumo","rent","checkup","radar"].includes(o)&&n.length){const p=JSON.stringify(Fin.indices.mensal());Fin.indices.atualizar(t.addMonths(n[0].ym,-1)).then(u=>{e.aborted||JSON.stringify(u)===p||document.querySelector("#modal-root .modal-panel")||Fin.router.refresh()}).catch(u=>console.warn("[índices]",u))}const c=a.querySelector("#inv-evolucao");if(c){const p=c.dataset.meses,F=(p==="tudo"?n:n.slice(-Number(p))).map(w=>({ym:w.ym,aplicado:Math.max(0,Math.min(w.aplicado,w.patrimonio??w.aplicado)),ganho:w.patrimonio!=null?Math.max(0,w.patrimonio-w.aplicado):null,saldo:w.patrimonio,extra:w.patrimonio!=null&&w.patrimonio<w.aplicado?`Perda: ${t.brl(w.patrimonio-w.aplicado)}`:w.rent!=null?`Rentabilidade do mês: ${P(w.rent)}`:""}));Q(c,()=>Fin.charts.columns(c,F.length?F:[{ym:t.currentYM(),aplicado:0,ganho:0}],{stacked:!0,totalLabel:"Patrimônio",label:"Evolução do patrimônio",series:[{key:"aplicado",label:"Valor aplicado",color:M.aplicado},{key:"ganho",label:"Ganho de capital",color:M.ganho}]}),e)}const f=a.querySelector("#inv-proventos");if(f){const p=t.currentYM(),u=Array.from({length:12},(F,w)=>{const j=t.addMonths(p,w-11);return{ym:j,valor:i.proventos.porMes[j]||0}});Q(f,()=>Fin.charts.columns(f,u,{label:"Proventos por mês",series:[{key:"valor",label:"Recebido",color:M.proventos}]}),e)}const m=a.querySelector("#inv-comparacao");m&&Q(m,()=>Fin.charts.linhas(m,Ea(n),{label:"Carteira comparada ao CDI e à inflação"}),e);const x=a.querySelector("#inv-fluxos");if(x){const p=ta();Q(x,()=>Fin.charts.columns(x,p,{porAno:k.periodo==="tudo",label:"Aportes e retiradas",series:[{key:"entra",label:"Compras e aportes",color:M.ganho},{key:"sai",label:"Vendas e resgates",color:M.vendas}]}),e)}const l=a.querySelector("#rv-grafico");if(l){const p=Fin.reserva.calcular();Q(l,()=>Fin.charts.columns(l,p.meses.map(u=>({ym:u.ym,essencial:u.essencial,outros:u.outros,saldo:u.total})),{stacked:!0,totalLabel:"Total",label:"Gastos essenciais e não essenciais por mês",series:[{key:"essencial",label:"Essencial",color:"#2a78d6"},{key:"outros",label:"Não essencial",color:"#c3c2b7"}]}),e)}a.querySelectorAll('input[name="rv-dono"]').forEach(p=>p.addEventListener("change",u=>{Fin.reserva.salvar({dono:u.target.value}),Fin.router.refresh()})),a.querySelectorAll('input[name="rv-meses"]').forEach(p=>p.addEventListener("change",u=>{Fin.reserva.salvar({meses:Number(u.target.value)}),Fin.router.refresh()})),a.querySelector("#rv-aporte")?.addEventListener("change",p=>{const u=Fin.parsers.toNumber(p.target.value);Fin.reserva.salvar({aporteMensal:u>0?u:null}),Fin.router.refresh()}),a.querySelectorAll("[data-rv-cat]").forEach(p=>p.addEventListener("change",u=>{const F={...Fin.reserva.config().essenciais||{}};F[u.target.dataset.rvCat]=u.target.checked,Fin.reserva.salvar({essenciais:F}),Fin.router.refresh()})),a.querySelectorAll("details[data-classe]").forEach(p=>p.addEventListener("toggle",()=>{Fin.state.invClasses={...Fin.state.invClasses||{},[p.dataset.classe]:p.open}})),a.querySelector("details[data-sim]")?.addEventListener("toggle",p=>{Fin.state.invSimAberto=p.target.open});const b=a.querySelector("#sim-valor");if(b){const p=a.querySelector("#sim-resultado"),u=()=>{Fin.state.invSimValor=b.value,p.innerHTML=Fa(Fin.parsers.toNumber(b.value)||0)};b.addEventListener("input",u),u()}a.querySelector("#mv-busca")?.addEventListener("input",p=>{k.busca=p.target.value;const u=p.target.selectionStart;Fin.router.refresh();const F=document.getElementById("mv-busca");F?.focus(),F?.setSelectionRange(u,u)}),a.querySelector("#mv-conta")?.addEventListener("change",p=>{k.conta=p.target.value,Fin.router.refresh()}),a.querySelector("#mv-periodo")?.addEventListener("change",p=>{k.periodo=p.target.value,k.limite=300,Fin.router.refresh()}),a.querySelectorAll("[data-mvf]").forEach(p=>p.addEventListener(p.tagName==="SELECT"?"change":"input",u=>{const F=p.dataset.mvf;k[F]=u.target.value;const w=u.target.selectionStart;Fin.router.refresh();const j=document.querySelector(`[data-mvf="${F}"]`);j?.focus(),j?.tagName==="INPUT"&&j.setSelectionRange(w,w)}));const v=()=>[...a.querySelectorAll("[data-sel]:checked")].map(p=>p.dataset.sel);a.querySelectorAll("[data-sel], [data-sel-todas]").forEach(p=>p.addEventListener("change",()=>{p.hasAttribute("data-sel-todas")&&a.querySelectorAll("[data-sel]").forEach(w=>{w.checked=p.checked});const u=v().length,F=a.querySelector('[data-act="excluir-sel"]');F&&(F.hidden=!u,F.textContent=`Excluir ${u} selecionada(s)`)}));const E={pv:"invPvVisao","pat-per":"invPatPer","pat-visao":"invPatVisao","rent-per":"invRentPer",obj:"invObj","radar-f":"invRadarF"};a.addEventListener("click",p=>{const u=p.target,F=u.closest("[data-cx]");if(F)return Fin.caixinhas.agir(F.dataset.cx,F.dataset.cxId);const w=u.closest("[data-seg]");if(w)return Fin.state[E[w.dataset.seg]]=w.dataset.val,Fin.router.refresh();const j=u.closest("[data-aba]");if(j)return Fin.state.invAba=ra(j.dataset.aba),j.dataset.obj&&(Fin.state.invObj=j.dataset.obj),Fin.router.refresh(),window.scrollTo({top:0,behavior:"smooth"});const T=u.closest('a[href^="#pilar-"]');if(T)return p.preventDefault(),a.querySelector(T.getAttribute("href"))?.scrollIntoView({behavior:"smooth",block:"start"});const H=u.closest("[data-ativo]");if(H)return L().ativo(H.dataset.ativo);const Y=u.closest("[data-mov-del]");if(Y)return confirm("Excluir esta movimentação?")?(na([Y.dataset.movDel]),Fin.ui.toast("Movimentação excluída."),Fin.router.refresh()):void 0;if(u.closest("[data-sel-cel]")||u.closest("[data-sel-todas]"))return;const la=u.closest("[data-mov]");if(la)return L().mov({id:la.dataset.mov});const ia=u.closest("[data-conta]");if(ia)return L().conta(ia.dataset.conta);const ca=u.closest("[data-conta-saldo]");if(ca)return L().mov({conta:ca.dataset.contaSaldo,tipo:"saldo"});const da=u.closest("[data-meta]");if(da)return L().meta(da.dataset.meta);const ma=u.closest("[data-foto]");if(ma)return L().foto(ma.dataset.foto);const Z=u.closest("[data-radar-rem]");if(Z)return Fin.radar.esquecer(Z.dataset.radarRem),Fin.ui.toast(`${Z.dataset.radarRem} saiu do Radar.`),Fin.router.refresh();const A=u.closest("[data-act]")?.dataset.act;if(A)if(A==="novo-mov")L().mov();else if(A==="novo-provento")L().mov({tipo:"provento",conta:h().contas().find(D=>D.tipo==="corretora")?.id});else if(A==="precos")L().precos();else if(A==="radar-buscar")R(u.closest("[data-act]").dataset.forcar==="1",!0);else if(A==="importar")Fin.importarInv.abrir();else if(A==="ajuda")Fin.pages.educacao.ajuda(o==="objetivos"&&Fin.state.invObj==="reserva"?"reserva":"investimentos");else if(A==="chaves")L().cotacoes();else if(A==="carga")L().carga();else if(A==="nova-conta")L().conta();else if(A==="nova-meta")L().meta();else if(A==="alocacao")L().alocacao();else if(A==="foto")L().foto();else if(A==="ir-reserva")Fin.state.invAba="objetivos",Fin.state.invObj="reserva",Fin.router.refresh();else if(A==="todas-classes"){const D=[...a.querySelectorAll("details[data-classe]")],K=D.some(aa=>!aa.open);D.forEach(aa=>{aa.open=K})}else if(A==="limpar-ativo")Fin.state.invFiltroAtivo=null,Fin.router.refresh();else if(A==="apagar-movs")Ta();else if(A==="mais-movs")k.limite+=300,Fin.router.refresh();else if(A==="limpar-colunas")Object.assign(k,{tipo:"",origem:"",data:"",ativo:"",qtd:"",preco:"",total:"",brl:""}),Fin.router.refresh();else if(A==="excluir-sel"){const D=[...a.querySelectorAll("[data-sel]:checked")].map(K=>K.dataset.sel);if(!D.length||!confirm(`Excluir ${D.length} movimentação(ões)? Não dá para desfazer pelo app; se tiver dúvida, faça um backup antes.`))return;na(D),Fin.ui.toast(`${D.length} movimentação(ões) excluída(s).`),Fin.router.refresh()}else if(A==="dolar")Fin.plano.pode("cotacoes")||Fin.plano.usarHoje("dolar")?C(!0):Fin.plano.avisar("cotacoes");else if(A==="rv-aporte")L().mov({conta:Fin.reserva.garantirConta().id,tipo:"aporte"});else if(A==="rv-saldo")L().mov({conta:Fin.reserva.garantirConta().id,tipo:"saldo"});else if(A==="rv-meta"){Fin.reserva.garantirConta();const D=Fin.reserva.calcular();Fin.reserva.salvarMeta(D),Fin.ui.toast(`Meta “Reserva de emergência”: ${t.brl(D.ideal)}.`),Fin.router.refresh()}else A==="rv-padrao"&&(Fin.reserva.salvar({essenciais:{}}),Fin.router.refresh())},{signal:e});async function R(p,u=p){const F=a.querySelector("[data-radar-status]"),w=a.querySelector('[data-act="radar-buscar"]');w&&(w.disabled=!0);try{const j=await Fin.radar.atualizar({forcar:p,max:p?40:12,onProgress:T=>{F&&(F.textContent=T)}});if(e.aborted)return;if(u||j.ok){const T=j.falhas.length?`${j.ok} atualizado(s). Falhou: ${j.falhas.slice(0,2).join("; ")}`:j.ok?`${j.ok} ativo(s) atualizados.`:"Nada para buscar agora.";u&&Fin.ui.toast(T,j.falhas.length&&!j.ok?"error":void 0),document.querySelector("#modal-root .modal-panel")||Fin.router.refresh()}}catch(j){u&&Fin.ui.toast(`Não consegui buscar (${j.message}).`,"error")}finally{w&&(w.disabled=!1),F&&!e.aborted&&(F.textContent="")}}a.querySelector("[data-radar-form]")?.addEventListener("submit",p=>{p.preventDefault();const u=p.target,F=Fin.radar.observar(u.ticker.value,u.classe.value),w=a.querySelector("[data-radar-erro]");if(!F.ok){w.textContent=F.msg,w.hidden=!1;return}Fin.ui.toast(`${F.ticker} entrou no Radar.`),Fin.router.refresh(),R(!1)},{signal:e}),a.querySelector('[data-radar-form] input[name="ticker"]')?.addEventListener("input",p=>{const u=a.querySelector("[data-radar-erro]");u&&(u.hidden=!0);const F=p.target.value.trim().toUpperCase(),w=p.target.form.classe;w.value=/^[A-Z.]+$/.test(F)?"stock":/3[2-5]$/.test(F)?"bdr":/11$/.test(F)?"fii":"acao"},{signal:e}),o==="radar"&&Fin.plano.pode("radar")&&Date.now()-(Fin.state.radarAutoEm||0)>10*60*1e3&&Fin.radar.itens().some(p=>Fin.radar.velho(Fin.radar.dados(p.ticker))&&Fin.radar.pode(p))&&(Fin.state.radarAutoEm=Date.now(),R(!1));const q=i.abertas.some(p=>p.moeda==="USD");async function C(p=!1){const u=Fin.cotacoes.dolar()?.valor;try{const F=await Fin.cotacoes.atualizarDolar();if(e.aborted)return;const w=a.querySelector("[data-dolar]");w&&(w.innerHTML=sa()),p&&Fin.ui.toast(`Dólar: ${t.brl(F.valor)}`),q&&u!==F.valor&&!document.querySelector("#modal-root .modal-panel")&&Fin.router.refresh()}catch{p&&Fin.ui.toast("Não consegui atualizar o dólar (sem internet?).","error")}}const I=Fin.cotacoes.dolar(),U=Fin.plano.pode("cotacoes");U&&(!I||Date.now()-new Date(I.buscadoEm||I.em)>6e4)&&C();const d=Fin.storage.prefs().cotacoesUltima;U&&Fin.cotacoes.temChaves()&&(!d||Date.now()-new Date(d)>30*60*1e3)&&Fin.cotacoes.atualizarPrecos().then(p=>{e.aborted||!p.atualizados||(document.querySelector("#modal-root .modal-panel")||Fin.router.refresh(),p.falhas.length&&console.warn("[cotações]",p.falhas))}).catch(p=>console.warn("[cotações]",p));const $=setInterval(()=>{U&&document.visibilityState==="visible"&&C()},6e4);e.addEventListener("abort",()=>clearInterval($))}return{title:"Investimentos",render:Qa}})();
