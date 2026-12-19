/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.pages.dashboard=(()=>{const m=Fin.fmt,v=m.esc,r=Fin.finance,S=(a,t,e,n="")=>`<h2 class="font-semibold flex items-center gap-2 ${n}">${Fin.icones.badge(a,t,"w-7 h-7","w-4 h-4")}${e}</h2>`,k=(a,t="")=>`<section class="bg-white rounded-2xl shadow-sm p-4 sm:p-5 min-w-0 ${t}">${a}</section>`;function O(){const a=Fin.membros;if(!a)return"";const t=a.atual(),e=a.primeiroNome(t),n=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"}),s=!t.nome&&!t.foto;return`
      <div class="flex items-center gap-3">
        <a href="#/configuracoes" class="shrink-0 rounded-full hidden md:block" aria-label="Perfil e configurações">${a.avatar(t,{tam:"w-11 h-11",txt:"text-sm",anel:"ring-2 ring-white shadow-sm"})}</a>
        <div class="min-w-0 flex-1">
          <p class="text-[15px] md:text-lg font-semibold text-slate-800 leading-tight truncate">${a.saudacao()}${e?`, ${m.esc(e)}`:""}!</p>
          <p class="text-[12.5px] text-slate-500 saudacao-data">${n}${s?' · <a href="#/configuracoes" class="text-prim-700 font-medium hover:underline">Pôr seu nome e foto</a>':""}</p>
        </div>
        <span data-selo-plano class="shrink-0">${Fin.plano?.seloHTML?.()||""}</span>
      </div>`}function N(a){if(a.length<2)return"";const t=112,e=48,n=4,s=Math.min(...a),h=Math.max(...a),p=h-s||1,x=a.map((d,f)=>[n+f*(t-2*n)/(a.length-1),e-n-(d-s)/p*(e-2*n)]),u=s<0&&h>0?e-n-(0-s)/p*(e-2*n):null,[b,o]=x[x.length-1];return`<svg viewBox="0 0 ${t} ${e}" class="hero-spark w-24 h-11 sm:w-28 sm:h-12 shrink-0" aria-hidden="true" focusable="false">
      ${u!=null?`<line x1="${n}" x2="${t-n}" y1="${u}" y2="${u}" stroke="rgba(255,255,255,.35)" stroke-dasharray="3 3"/>`:""}
      <polyline points="${x.map(([d,f])=>`${d.toFixed(1)},${f.toFixed(1)}`).join(" ")}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
      ${x.slice(0,-1).map(([d,f])=>`<circle cx="${d.toFixed(1)}" cy="${f.toFixed(1)}" r="2" fill="currentColor" opacity=".75"/>`).join("")}
      <circle cx="${b.toFixed(1)}" cy="${o.toFixed(1)}" r="3.6" fill="currentColor"/>
    </svg>`}function V(a,t){const e=a.saldo<0,n=r.historico(t,6),s=n.length>1?n[n.length-2].saldo:null,h=s?(a.saldo-s)/Math.abs(s):null,p=Fin.state.heroAberto??Fin.modo?.completo?.()??!1,x=h==null||!Number.isFinite(h)?"":`<span class="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 font-medium">${h>=0?"▲":"▼"} ${Math.round(Math.abs(h)*100)}% vs. mês passado</span>`,u=a.receitas>0?a.despesas/a.receitas:null,b=u==null?"sem receitas lançadas no mês":u>1?"gastando mais do que ganha":`sobra ${Math.round((1-u)*100)}% da receita`,o=a.atrasadas?`${a.atrasadas} atrasada${a.atrasadas>1?"s":""}`:a.qtdAPagar?`${a.qtdAPagar} ${a.qtdAPagar===1?"conta":"contas"}`:"tudo pago",d=Fin.inv?.temDados()?Fin.inv.resumo().patrimonio:null,f=(i,$,F,A,M)=>`
      <a href="#/lancamentos" ${A} class="rounded-2xl bg-white/[.08] hover:bg-white/[.14] px-3 py-2.5 min-w-0 block">
        <span class="flex items-center gap-1.5 text-[12px] text-white/75"><span class="w-2 h-2 rounded-full shrink-0 ${F}" aria-hidden="true"></span>${i}</span>
        <span class="block text-[15px] font-semibold tabular-nums whitespace-nowrap mt-0.5">${$}</span>
        ${M?`<span class="block text-[11.5px] text-white/65 truncate">${M}</span>`:""}
      </a>`,l=(i,$)=>`<div class="flex items-center justify-between gap-3"><span class="text-white/75">${i}</span><b class="font-semibold tabular-nums text-right">${$}</b></div>`;return`
      <section class="hero-topo hero-onda text-white rounded-3xl shadow-sm min-w-0" data-hero>
        <button type="button" data-act="hero" aria-expanded="${p}" class="w-full text-left px-4 sm:px-5 pt-4 pb-1 flex items-start gap-3">
          <span class="flex-1 min-w-0">
            <span class="hero-rotulo block text-[12px] font-semibold uppercase tracking-wider text-white/75">${e?"Faltou este mês":"Sobrou este mês"}</span>
            <span data-hero-valor="${a.saldo}" class="block text-[2.4rem] leading-tight font-semibold tracking-tight tabular-nums mt-0.5 ${e?"text-rose-200":""}">${m.brl(a.saldo)}</span>
            <span class="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 text-[12.5px] text-white/80">${x}<span>${p?"toque para fechar":"toque para ver detalhes"}</span></span>
          </span>
          ${N(n.map(i=>i.saldo))}
        </button>
        <div class="grid grid-cols-3 gap-2 px-3 sm:px-5 pt-3 pb-4">
          ${f("Entrou",m.brl(a.receitas),"bg-emerald-300",'data-filtro-tipo="receita"',"")}
          ${f("Saiu",m.brl(a.despesas),"bg-rose-300",'data-filtro-tipo="despesa"',"")}
          ${f("A pagar",m.brl(a.aPagar),a.atrasadas?"bg-rose-400":"bg-amber-300",'data-filtro-status="pendentes"',o)}
        </div>
        ${p?`
        <div class="border-t border-white/10 mx-4 sm:mx-5 py-3 grid gap-2 text-[13.5px]">
          ${l("Recebido até agora",m.brl(a.recebido))}
          ${l("Pago até agora",m.brl(a.pago))}
          ${l("Realizado (recebido − pago)",m.brl(a.saldoRealizado))}
          ${l("Despesas sobre a receita",u==null?"—":`${Math.round(u*100)}% · ${b}`)}
          ${a.aportes>0?l("Investido no mês",m.brl(a.aportes)):""}
          ${d!=null?`<a href="#/investimentos" class="flex items-center justify-between gap-3 hover:underline"><span class="text-white/75">Patrimônio</span><b class="font-semibold tabular-nums">${m.brl(d)} →</b></a>`:""}
        </div>`:""}
      </section>`}function z(){const a=Fin.educacao;let t="";if(a){const n=new Set(Fin.storage.prefs().guiasLidos||[]),s=a.ARTIGOS.find(p=>!n.has(p.id)),h=a.ARTIGOS.filter(p=>n.has(p.id)).length;t=`
        <a href="#/educacao${s?`?artigo=${s.id}`:""}" data-aprender class="flex flex-col gap-1.5 bg-white rounded-2xl shadow-sm p-3 hover:ring-2 hover:ring-emerald-200 min-w-0">
          ${Fin.icones.badge("livro","emerald","w-9 h-9","w-5 h-5")}
          <span class="block text-[14px] font-semibold">Aprender <span class="text-[12px] font-normal text-slate-500">· ${h}/${a.ARTIGOS.length}</span></span>
          <span class="block text-[12.5px] leading-snug text-slate-500">${s?`${v(s.titulo)} · ${s.min} min`:"Todos os guias lidos ✓"}</span>
        </a>`}const e=Fin.ia?`
      <button type="button" data-act="perguntar-ia" class="flex flex-col gap-1.5 bg-white rounded-2xl shadow-sm p-3 hover:ring-2 hover:ring-violet-200 text-left min-w-0">
        ${Fin.icones.badge("mensagem","violet","w-9 h-9","w-5 h-5")}
        <span class="block text-[14px] font-semibold">Perguntar à IA</span>
        <span class="block text-[12.5px] leading-snug text-slate-500">Análise do mês no ChatGPT ou Gemini, sem custo</span>
      </button>`:"";return t||e?`<div class="grid grid-cols-2 gap-3">${t}${e}</div>`:""}function B(){const a=m.todayISO(),t=new Date;t.setDate(t.getDate()+30);const e=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,n=r.catsInvestimento(),s=r.lancamentos().filter(o=>o.tipo==="despesa"&&!r.isPago(o)&&!r.ehAporte(o,n)&&r.dataRef(o)&&r.dataRef(o)<=e).filter(o=>r.dataRef(o)>=a||r.statusEfetivo(o)==="atrasado").sort((o,d)=>r.dataRef(o).localeCompare(r.dataRef(d))),h=o=>Math.max(0,r.valor(o)-(o.status==="parcial"&&o.valorPago||0)),p=s.reduce((o,d)=>o+h(d),0),x=s.filter(o=>r.dataRef(o)<a),u=["JAN","FEV","MAR","ABR","MAI","JUN","JUL","AGO","SET","OUT","NOV","DEZ"],b=s.slice(0,5).map(o=>{const d=r.dataRef(o),f=d<a;return`
        <li class="flex items-center gap-3 py-2.5 cursor-pointer" data-edit="${o.id}" role="button" tabindex="0" aria-label="Editar ${v(o.descricao||o.categoria)}">
          <span class="w-11 shrink-0 rounded-xl text-center py-1 ${f?"bg-rose-50 text-rose-700":d===a?"bg-amber-50 text-amber-800":"bg-slate-50 text-slate-700"}">
            <span class="block text-base font-semibold leading-tight tabular-nums">${d.slice(8,10)}</span>
            <span class="block text-[10px] font-medium tracking-wide">${u[Number(d.slice(5,7))-1]}</span>
          </span>
          <span class="flex-1 min-w-0">
            <span class="flex items-center gap-1.5 text-sm font-medium min-w-0">${Fin.ui.autorMini(o)}<span class="truncate">${v(o.descricao||o.categoria)}</span></span>
            <span class="block text-xs ${f?"text-rose-700":"text-slate-500"} truncate">${f?`atrasada · ${v(o.categoria||"")}`:d===a?"vence hoje":v([o.categoria,o.formaPagamento].filter(Boolean).join(" · "))}</span>
          </span>
          <span class="text-sm font-semibold tabular-nums text-rose-700 shrink-0">− ${m.brl(h(o))}</span>
        </li>`}).join("");return k(`
      <div class="flex items-start justify-between gap-2 mb-1">
        <div>${S("calendario","amber","Próximos 30 dias")}
          <p class="text-xs text-slate-500 mt-0.5">compromissos já conhecidos${x.length?` · <span class="text-rose-700 font-medium">${x.length} atrasada${x.length>1?"s":""}</span>`:""}</p></div>
        ${s.length?`<div class="text-right shrink-0"><div class="text-[11px] text-slate-500">total</div><div class="text-sm font-semibold tabular-nums">${m.brl(p)}</div></div>`:""}
      </div>
      ${s.length?`<ul class="divide-y divide-slate-100">${b}</ul>
        ${s.length>5?`<a href="#/lancamentos" data-filtro-status="pendentes" class="block text-center text-sm text-prim-700 font-medium pt-3 hover:underline">Ver todas (${s.length})</a>`:""}`:'<p class="text-sm text-slate-500 py-3">Nada a pagar nos próximos 30 dias. 🎉</p>'}`)}function G(a,t){const e=m.todayISO(),n=new Date;n.setDate(n.getDate()+30);const s=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,h=r.catsInvestimento(),p=r.lancamentos().filter(l=>l.tipo==="despesa"&&!r.isPago(l)&&!r.ehAporte(l,h)&&r.dataRef(l)&&r.dataRef(l)<=s).filter(l=>r.dataRef(l)>=e||r.statusEfetivo(l)==="atrasado"),x=p.reduce((l,i)=>l+Math.max(0,r.valor(i)-(i.status==="parcial"&&i.valorPago||0)),0),u=p.filter(l=>r.dataRef(l)<e).length,b=r.faturas(a),o=b.reduce((l,i)=>l+i.total,0),d=(l,i,$,F,A,M,w="",D="",L="",y="")=>`
      <a href="${l}" ${D} class="anim-sobe bg-white rounded-2xl shadow-sm p-3.5 min-w-0 block active:scale-[.98] transition-transform ${L}">
        <span class="flex items-center gap-2 text-[13px] text-slate-600">${Fin.icones.badge(i,$,"w-7 h-7","w-4 h-4")}<span class="truncate flex-1">${F}</span>${y}</span>
        <span class="block text-[19px] font-semibold tabular-nums mt-2 truncate">${A}</span>
        <span class="block text-[12px] text-slate-500 truncate">${M}</span>${w}
      </a>`,f=[];if(f.push(d("#/lancamentos","calendario","amber","Próximos 30 dias",p.length?m.brl(x):"—",u?`<span class="text-rose-700 font-medium">${u} atrasada${u>1?"s":""}</span>`:p.length?`${p.length} ${p.length===1?"conta":"contas"} a vencer`:"nada a pagar 🎉","",'data-filtro-status="pendentes"',"md:hidden",u?'<span class="ponto-alerta" aria-hidden="true"></span>':"")),b.length&&f.push(d("#/cartoes","cartao","violet","Faturas de cartão",m.brl(o),`${b.length} ${b.length===1?"cartão":"cartões"} no mês`,"","","md:hidden")),t){const l=Math.max(0,Math.min(100,t.score)),i=`<svg viewBox="0 0 36 36" class="w-9 h-9 shrink-0 -my-1" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke="#e8ebf2" stroke-width="4"/><circle class="anel-saude" cx="18" cy="18" r="15" fill="none" stroke="${t.faixa.cor}" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="${l} 100" transform="rotate(-90 18 18)"/></svg>`;f.push(d("#/raiox","pulso","emerald","Saúde financeira",`${t.score}/100`,v(t.faixa.nome),"","","",i))}if(Fin.plano?.pode("mei")&&Fin.storage.list("lancamentos").some(l=>l.mei)){const l=Fin.mei.analise(),i=Math.min(100,Math.round(l.pct*100));f.push(d("#/mei","maleta","amber",`MEI ${l.ano}`,`${Math.round(l.pct*100)}%`,"do limite anual",`<span class="block h-1.5 rounded-full bg-slate-100 mt-1.5 overflow-hidden"><span class="block h-full rounded-full bg-amber-500" style="width:${i}%"></span></span>`))}return`<div class="grid grid-cols-2 gap-3">${f.join("")}</div>`}function U(a){const t=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,e=!Fin.state.inicioAnimado;Fin.state.inicioAnimado=!0,a.querySelectorAll(".anim-sobe").forEach((u,b)=>{if(!e||t){u.classList.remove("anim-sobe");return}u.style.animationDelay=`${b*70}ms`});const n=a.querySelector("[data-hero-valor]");if(!n||!e||t)return;const s=Number(n.dataset.heroValor);if(!Number.isFinite(s)||s===0)return;const h=performance.now(),p=800,x=u=>{if(!n.isConnected)return;const b=Math.min(1,(u-h)/p);n.textContent=m.brl(s*(1-Math.pow(1-b,3))),b<1?requestAnimationFrame(x):n.textContent=m.brl(s)};requestAnimationFrame(x)}function X(a,t){if(!a.length)return'<p class="text-sm text-slate-500 py-3">Nenhuma conta em aberto neste mês. 🎉</p>';const e=a.slice(0,6).map(s=>`
      <li class="flex items-center gap-3 py-2.5" data-edit="${s.id}" role="button" tabindex="0">
        ${Fin.ui.catIcon(s.categoriaIcone,s.categoria,s.tipo)}
        <div class="flex-1 min-w-0">
          <div class="text-sm font-medium truncate">${v(s.descricao||s.categoria)}</div>
          <div class="text-xs text-slate-500">vence ${m.date(r.dataRef(s))}</div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-sm font-semibold tabular-nums">${s.status==="parcial"?`<span class="text-xs font-normal text-slate-500">falta</span> ${m.brl(r.valor(s)-(s.valorPago||0))}`:m.brl(r.valor(s))}</div>
          ${Fin.ui.statusPill(s)}
        </div>
      </li>`).join(""),n=a.length>6?`<a href="#/lancamentos" data-filtro-status="pendentes" class="block text-center text-sm text-prim-700 font-medium pt-3 hover:underline">Ver todas (${a.length})</a>`:"";return`<ul class="divide-y divide-slate-100">${e}</ul>${n}`}function J(a){const t=Fin.state.detalharFaturas?r.porCategoriaDetalhada(a):r.porCategoria(a,"despesa");if(!t.length)return'<p class="text-sm text-slate-500 py-3">Sem despesas neste mês.</p>';const e=t.reduce((s,h)=>s+h.total,0);let n=t.map(s=>({label:s.categoria,icone:s.icone,total:s.total}));if(n.length>7){const s=n.slice(6).reduce((h,p)=>h+p.total,0);n=[...n.slice(0,6),{label:`Outras (${t.length-6})`,icone:"",total:s}]}return Fin.charts.hbars(n,{total:e})}function W(a){const t=r.faturas(a);return t.length?`
      <ul class="divide-y divide-slate-100">${t.map(e=>`
        <li><a href="#/cartoes" data-ir-cartao="${v(e.cartao)}" class="flex items-center gap-3 py-2.5 hover:bg-slate-50 rounded-lg">
          ${Fin.icones.badge("cartao","violet","w-10 h-10")}
          <div class="flex-1 min-w-0">
            <div class="text-sm font-medium truncate">${v(e.cartao)}</div>
            <div class="text-xs text-slate-500">${e.qtd} ${e.qtd===1?"compra":"compras"}</div>
          </div>
          <div class="text-sm font-semibold tabular-nums">${m.brl(e.total)}</div>
          <span class="text-slate-300" aria-hidden="true">›</span>
        </a></li>`).join("")}
      </ul>
      <p class="text-xs text-slate-400 mt-2">O valor já entra nas despesas pelo lançamento de pagamento da fatura.</p>`:'<p class="text-sm text-slate-500 py-3">Nenhuma compra no cartão com fatura neste mês.</p>'}function na(a){const t=r.orcamento(a);if(!t.itens.length)return k(`
        <div class="flex flex-wrap items-center gap-3">
          ${Fin.icones.badge("alvo","orange","w-10 h-10")}
          <div class="flex-1 min-w-[12rem]">
            <h2 class="font-semibold">Orçamento</h2>
            <p class="text-sm text-slate-500">Defina limites mensais por categoria e acompanhe aqui.</p>
          </div>
          <a href="#/orcamento" class="btn btn-ghost">Definir orçamentos</a>
        </div>`);const e=t.itens.slice(0,4);return k(`
      <div class="flex items-center justify-between gap-3 mb-1">
        ${S("alvo","orange","Orçamento do mês")}
        <a href="#/orcamento" class="text-sm text-prim-700 font-medium hover:underline">Ver tudo (${t.itens.length})</a>
      </div>
      <ul class="grid md:grid-cols-2 md:gap-x-8 divide-y md:divide-y-0 divide-slate-100">${e.map(Fin.pages.orcamento.linhaHTML).join("")}</ul>`)}const P=[{key:"parcCartao",label:"Parcelas no cartão",color:"#eb6834"},{key:"parcOutras",label:"Outras parcelas",color:"#f2a65a"},{key:"rotativo",label:"Rotativo do cartão",color:"#d03b3b"}];function Y(a,t=!1){if(!a.length)return"";const e=a[a.length-1],n=a[Math.max(0,a.length-4)],s=e.score-n.score,h=a.length-1-Math.max(0,a.length-4),p=h>0&&s!==0?`<span class="${s>0?"text-emerald-800":"text-rose-700"} font-medium">${s>0?"▲":"▼"} ${Math.abs(s)} ponto${Math.abs(s)>1?"s":""}</span> em ${h} ${h>1?"meses":"mês"}`:h>0?"estável nos últimos meses":"",x=e.faixa,u=Fin.state.saudeVista||"indice",b=e.dividas,o=e.pilares.map(i=>`
      <li class="py-2">
        <div class="flex items-center gap-2 text-sm">
          <span aria-hidden="true">${i.icone}</span>
          <span class="flex-1 min-w-0 font-medium truncate">${v(i.nome)}</span>
          <span class="pill ${i.faixa.classe}"><span aria-hidden="true">${i.faixa.icone}</span>${Math.round(i.pts)}/${Fin.saude.MAX}</span>
        </div>
        <div class="h-1.5 rounded-full bg-slate-100 mt-1.5 overflow-hidden" aria-hidden="true">
          <div class="h-full rounded-full" style="width:${i.pts/Fin.saude.MAX*100}%;background:${i.faixa.cor}"></div>
        </div>
        <div class="text-xs text-slate-500 mt-1">${i.texto}</div>
      </li>`).join(""),d=["gasto","contas","dividas","reserva"].filter(i=>!e.pilares.some($=>$.id===i)),f={gasto:"gasto × renda (sem receitas no mês)",contas:"contas em dia (nenhuma venceu ainda)",dividas:"dívidas (sem receitas no mês)",reserva:"reserva de emergência"},l=`
      <div class="flex items-start justify-between gap-3 flex-wrap">
        <div>
          ${t?"":S("pulso","emerald","Saúde financeira")}
          <p class="text-xs text-slate-500">Índice de 0 a 100 · ${m.monthLong(e.ym)}</p>
        </div>
        <div class="seg seg-neutro w-full sm:w-64" role="radiogroup" aria-label="Visão">
          <label><input type="radio" name="saude-vista" value="indice" ${u==="indice"?"checked":""}><span>Índice</span></label>
          <label><input type="radio" name="saude-vista" value="divida" ${u==="divida"?"checked":""}><span>Endividamento</span></label>
        </div>
      </div>

      ${u==="indice"?`
      <div class="grid grid-cols-1 md:grid-cols-[11rem_1fr] gap-4 mt-3 items-start">
        <div class="flex md:flex-col items-center md:items-start gap-3 md:gap-1">
          <div class="text-5xl font-semibold tracking-tight tabular-nums">${e.score}<span class="text-lg text-slate-400 font-normal">/100</span></div>
          <div class="space-y-1">
            <span class="pill ${x.classe} !text-xs"><span aria-hidden="true">${x.icone}</span>${x.nome}</span>
            ${p?`<div class="text-xs text-slate-500">${p}</div>`:""}
          </div>
        </div>
        <ul class="divide-y divide-slate-100 min-w-0">${o}</ul>
      </div>
      ${d.length?`<p class="text-xs text-slate-400 mt-1">Fora do cálculo neste mês: ${d.map(i=>f[i]).join(", ")}.${d.includes("reserva")?' <a href="#/investimentos?aba=reserva" class="text-prim-700 font-medium hover:underline">Criar reserva</a>':""}</p>`:""}
      <div id="chart-saude" class="w-full min-w-0 overflow-hidden mt-3"></div>
      <div class="flex flex-wrap gap-4 text-xs text-slate-600 mt-1">${Fin.saude.FAIXAS.map(i=>`
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm" style="background:${i.cor};opacity:.6"></span><span aria-hidden="true">${i.icone}</span>${i.nome} ${i.id==="bom"?"(80+)":i.id==="atencao"?"(40–79)":"(até 39)"}</span>`).join("")}
      </div>`:`
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3 text-sm">
        <div><div class="text-xs text-slate-500">Dívida a vencer</div><div class="text-lg font-semibold tabular-nums">${m.brl(b.estoque)}</div></div>
        <div><div class="text-xs text-slate-500">Parcelas + juros no mês</div><div class="text-lg font-semibold tabular-nums">${m.brl(b.servico)}</div></div>
        <div class="col-span-2 sm:col-span-1"><div class="text-xs text-slate-500">Comprometimento da renda</div>
          <div class="text-lg font-semibold tabular-nums ${e.comprometimento>.3?"text-rose-700":""}">${e.comprometimento==null?"—":`${Math.round(e.comprometimento*100)}%`}
          <span class="text-xs font-normal text-slate-500">${e.comprometimento==null?"":e.comprometimento>.3?"! acima de 30%":"✓ até 30%"}</span></div></div>
      </div>
      <div class="flex items-start justify-between gap-3 flex-wrap mt-3">${Fin.charts.legend(P)}</div>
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
      </details>`;return t?l:k(l)}function _(a,t){!a||!t.length||((Fin.state.saudeVista||"indice")==="indice"?Fin.charts.line(a,t.map(e=>({ym:e.ym,valor:e.score,cor:e.faixa.cor,extra:`${e.faixa.icone} ${e.faixa.nome}<br>${e.pilares.map(n=>`${n.icone} ${Math.round(n.pts)}/25`).join(" · ")}`})),{color:"#2a78d6",nome:"Índice",label:"Índice de saúde financeira nos últimos meses",pontos:!0,escala:{min:0,max:100,passo:25},formato:e=>String(Math.round(e)),faixas:[{de:80,ate:100,cor:"#0ca30c"},{de:40,ate:80,cor:"#fab219"},{de:0,ate:40,cor:"#d03b3b"}]}):Fin.charts.columns(a,t.map(e=>({ym:e.ym,parcCartao:e.dividas.futCartao,parcOutras:e.dividas.futOutras,rotativo:e.dividas.rotativo,saldo:e.dividas.estoque,extra:e.comprometimento==null?"":`Parcelas + juros no mês: ${Math.round(e.comprometimento*100)}% da renda`})),{series:P,stacked:!0,totalLabel:"Dívida a vencer",selected:t[t.length-1].ym,label:"Dívida a vencer no fim de cada mês",onSelect:e=>{Fin.state.mes=e,Fin.router.render()}}))}function Z(a){return`
      <details class="mt-3">
        <summary class="text-xs text-slate-500 flex items-center gap-1"><span class="chev">▸</span> Ver tabela</summary>
        <div class="table-wrap mt-2 border border-slate-200 rounded-xl">
          <table>
            <thead><tr><th>Mês</th><th class="num">Receitas</th><th class="num">Despesas</th><th class="num">Saldo</th></tr></thead>
            <tbody>${a.map(t=>`<tr><td>${m.monthShort(t.ym)}</td><td class="num">${m.brl(t.receitas)}</td><td class="num">${m.brl(t.despesas)}</td><td class="num">${m.brl(t.saldo)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </details>`}function K(a,{signal:t}){if(!Fin.storage.hasData()){a.innerHTML=Fin.ui.emptyState("📂","Nenhum dado ainda","Importe sua planilha antiga ou crie seu primeiro lançamento.",'<a href="#/dados" class="btn btn-primary">Importar planilha</a>');return}const e=Fin.state.mes,n=r.resumo(e),s=r.historico(e,6),h=r.contasAbertas(e),p=[{key:"receitas",label:"Receitas",color:Fin.charts.SERIES.receitas},{key:"despesas",label:"Despesas",color:Fin.charts.SERIES.despesas}];let x=[];try{x=Fin.saude.serie(e,12)}catch(c){console.warn("[saude]",c)}const u=Fin.storage.situacaoBackup(),b=u.lembrar&&!Fin.state.backupAdiado?`
      <div class="flex items-center gap-2 text-xs text-amber-900 bg-amber-50/70 border border-amber-100 rounded-xl px-3 py-1.5" role="status">
        ${Fin.icone("cofreDados","w-4 h-4 shrink-0 text-amber-700")}
        <span class="flex-1 min-w-0 truncate">${u.ultimo?`Último backup há <b>${u.dias} dias</b>`:"<b>Sem backup</b> ainda: os dados estão só neste aparelho"}</span>
        <a href="#/dados" class="font-semibold underline shrink-0">Fazer backup</a>
        <button data-act="adiar-backup" class="text-amber-900/60 hover:text-amber-900 shrink-0" aria-label="Esconder até reabrir o app" title="Esconder até reabrir o app">✕</button>
      </div>`:"",o=!!Fin.modo?.completo?.();Fin.state.dobrasInicio=Fin.state.dobrasInicio||{};const d=c=>Fin.state.dobrasInicio[c]??o,f=s.slice(0,-1).filter(c=>c.despesas>0),l=f.length?f.reduce((c,g)=>c+g.despesas,0)/f.length:0,i=l?(n.despesas-l)/l:null,$=i==null?"Últimos 6 meses":`Saídas ${Math.round(Math.abs(i)*100)}% ${i>=0?"acima":"abaixo"} da média dos meses anteriores`,F=Fin.state.detalharFaturas?r.porCategoriaDetalhada(e):r.porCategoria(e,"despesa"),A=F.reduce((c,g)=>c+g.total,0),M=F.length?`Maior gasto: ${v(F[0].categoria)} (${Math.round(F[0].total/A*100)}%)`:"Sem despesas neste mês",w=x[x.length-1],D=w?[...w.pilares].sort((c,g)=>c.pts-g.pts)[0]:null,L=w?`${w.faixa.nome}${D?` · ponto fraco: ${v(D.nome.toLowerCase())}`:""}`:"",y=r.orcamento(e),q=y.itens.filter(c=>c.pct>1).length,T=y.itens.filter(c=>c.pct>=.8&&c.pct<=1).length,Q=y.itens.length?q?`${q} categoria${q>1?"s":""} acima do limite`:T?`${T} perto do limite`:"Tudo dentro do limite ✓":"Defina limites por categoria",R=(c,g,E,ea,ta,sa)=>`
      <section class="bg-white rounded-2xl shadow-sm min-w-0 overflow-hidden" data-dobra-sec="${c}">
        <button type="button" data-dobra="${c}" aria-expanded="${d(c)}" class="w-full flex items-center gap-3 px-4 py-3.5 text-left min-h-[64px]">
          ${Fin.icones.badge(g,E,"w-9 h-9","w-[18px] h-[18px]")}
          <span class="flex-1 min-w-0"><span class="block text-[15px] font-semibold">${ea}</span><span class="block text-[13px] text-slate-500 truncate">${ta}</span></span>
          <span class="text-slate-400 transition-transform ${d(c)?"rotate-180":""}" aria-hidden="true">${Fin.icone("seta","w-5 h-5")}</span>
        </button>
        ${d(c)?`<div class="px-4 pb-4 min-w-0">${sa()}</div>`:""}
      </section>`,aa=y.itens.slice(0,4);a.innerHTML=`
      <div class="space-y-4">
        ${O()}
        ${Fin.ui.filtroPessoa()}
        ${Fin.ui.monthNav(e)}
        ${V(n,e)}
        ${Fin.mascote?.cartaoHTML(e)||""}
        ${G(e,w)}
        <div class="hidden md:block space-y-4">
        ${Fin.mei?.cartaoHTML()||""}
        ${e===m.currentYM()?B():k(`${S("calendario","amber","Contas a pagar","mb-1")}${X(h,e)}`)}
        ${k(`<div class="flex items-center justify-between gap-2 mb-1">${S("cartao","violet","Faturas do cartão")}<a href="#/cartoes" class="text-sm text-prim-700 font-medium hover:underline">Cartões</a></div>${W(e)}`)}
        </div>

        <div class="pt-1">
          <div class="flex items-center justify-between gap-2 mb-2 px-1">
            <h2 class="text-[15px] font-semibold text-slate-800">Análises do mês</h2>
            <a href="#/raiox" class="text-sm text-prim-700 font-medium hover:underline">Abrir Raio-X</a>
          </div>
          <div class="space-y-2.5">
            ${R("hist","barras","blue","Receitas × despesas",$,()=>`
              <div class="flex justify-end mb-2">${Fin.charts.legend(p)}</div>
              <div id="chart-hist" class="w-full min-w-0 overflow-hidden"></div>
              <p class="text-xs text-slate-500 mt-1">Últimos 6 meses · toque em um mês para abri-lo</p>
              ${Z(s)}`)}
            ${R("cats","pizza","orange","Despesas por categoria",M,()=>`
              <label class="inline-flex items-center gap-2 text-[13px] text-slate-600 cursor-pointer mb-2">
                <input type="checkbox" id="detalhar-faturas" class="accent-prim-600 w-4 h-4" ${Fin.state.detalharFaturas?"checked":""} />
                Detalhar faturas do cartão
              </label>
              ${J(e)}`)}
            ${w?R("saude","pulso","emerald",`Saúde financeira: ${w.score}/100`,L,()=>Y(x,!0)):""}
            ${R("orc","alvo","orange","Orçamento do mês",Q,()=>y.itens.length?`<ul class="grid md:grid-cols-2 md:gap-x-8 divide-y md:divide-y-0 divide-slate-100">${aa.map(Fin.pages.orcamento.linhaHTML).join("")}</ul>
                 <a href="#/orcamento" class="block text-sm text-prim-700 font-medium pt-2 hover:underline">Ver todo o orçamento (${y.itens.length})</a>`:'<p class="text-sm text-slate-500">Defina limites mensais por categoria e acompanhe aqui.</p><a href="#/orcamento" class="btn btn-ghost mt-2">Definir orçamentos</a>')}
          </div>
        </div>

        ${z()}
        ${b}
      </div>`,Fin.mascote?.montar(a),U(a),a.querySelector('[data-act="perguntar-ia"]')?.addEventListener("click",()=>Fin.ia.abrirAnalise()),a.querySelector('[data-act="adiar-backup"]')?.addEventListener("click",()=>{Fin.state.backupAdiado=!0,Fin.router.refresh()}),a.querySelector('[data-act="hero"]')?.addEventListener("click",()=>{Fin.state.heroAberto=!(Fin.state.heroAberto??o),Fin.router.refresh()}),a.querySelectorAll("[data-dobra]").forEach(c=>c.addEventListener("click",()=>{const g=c.dataset.dobra;Fin.state.dobrasInicio[g]=!d(g),Fin.router.refresh()})),a.querySelector("#detalhar-faturas")?.addEventListener("change",c=>{Fin.state.detalharFaturas=c.target.checked,Fin.router.refresh()}),a.querySelectorAll('input[name="saude-vista"]').forEach(c=>c.addEventListener("change",g=>{Fin.state.saudeVista=g.target.value,Fin.router.refresh()}));const I=a.querySelector("#chart-hist"),C=a.querySelector("#chart-saude"),H=()=>{I&&Fin.charts.columns(I,s,{series:p,selected:e,label:"Receitas e despesas dos últimos 6 meses",onSelect:c=>{Fin.state.mes=c,Fin.router.render()}}),C&&_(C,x)},j=I||C;if(H(),j){let c=j.clientWidth;const g=new ResizeObserver(()=>requestAnimationFrame(()=>{const E=j.clientWidth;Math.abs(E-c)>1&&(c=E,H())}));g.observe(j),t.addEventListener("abort",()=>g.disconnect())}}return{title:"Início",render:K}})();
