/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.mei=(()=>{const o=Fin.fmt,v=()=>Fin.finance,l=()=>Fin.storage,M="Faturamento MEI",x={limite:81e3,abertura:"",das:0},N=()=>l().list("categorias").find(t=>t.nome===M),p=()=>({...x,...l().prefs().mei||{},...N()?.meiCfg||{}}),q=t=>{const a=E();l().upsert("categorias",{id:a.id,meiCfg:{...p(),...t}})};function A(t,a=p()){const s=a.abertura||"";return s.slice(0,4)===String(t)?Math.round(a.limite/12*(13-Number(s.slice(5,7)))*100)/100:a.limite}const H=(t,a=p())=>a.abertura&&a.abertura.slice(0,4)===String(t)?Number(a.abertura.slice(5,7)):1,I=t=>(l().list("lancamentos")||[]).filter(a=>a.mei&&!a.mei.cancelada&&String(a.mei.emissao||a.data||"").slice(0,4)===String(t)).sort((a,s)=>String(s.mei.emissao||s.data).localeCompare(String(a.mei.emissao||a.data))),D=t=>t.mei.emissao||t.data,S=t=>Number(t.valorPrevisto)||0;function T(t){return t>1.2?"estouro":t>1?"acima":t>=.8?"atencao":"ok"}function L(t=Number(o.currentYM().slice(0,4))){const a=p(),s=I(t),n=s.reduce((f,h)=>f+S(h),0),i=A(t,a),c=o.currentYM(),r=Number(c.slice(0,4))===t?Number(c.slice(5,7)):Number(c.slice(0,4))>t?12:0,d=H(t,a),b=Math.max(0,r-d+1),g=Math.max(0,12-Math.max(r,d-1)),m=Array.from({length:12},()=>0),w=new Map;for(const f of s){const h=Number(String(D(f)).slice(5,7))-1;h>=0&&h<12&&(m[h]+=S(f));const W=(f.mei.cliente||"Sem cliente informado").trim();w.set(W,(w.get(W)||0)+S(f))}const y=b?n/b:0,R=t===Number(c.slice(0,4))?n+y*g:n,$=Math.max(0,i-n),j=g?$/g:$;let P=null;if(y>0&&n<i&&t===Number(c.slice(0,4))){const f=Math.ceil((i-n)/y);r+f<=12&&(P=o.addMonths(c,f))}const u=[...w].sort((f,h)=>h[1]-f[1]).map(([f,h])=>({nome:f,v:h,pct:n?h/n:0})),F=i?n/i:0;return{ano:t,c:a,notas:s,total:n,limite:i,pct:F,faixa:T(F),media:y,projecao:R,falta:$,folga:j,restantes:g,decorridos:b,porMes:m,ranking:u,cruza:P,tolerancia:i*1.2}}function k(t=o.todayISO()){let a=`${t.slice(0,7)}-20`;a<t&&(a=`${o.addMonths(t.slice(0,7),1)}-20`);const s=`das-mei-${a}`,n=l().list("lancamentos").find(i=>i.id===s)||null;return{venc:a,id:s,competencia:o.addMonths(a.slice(0,7),-1),l:n,pago:!!n&&n.status==="pago",dias:Math.round((new Date(`${a}T12:00`)-new Date(`${t}T12:00`))/864e5)}}function V(t,a){const s=`das-mei-${t}`,n=l().list("lancamentos").find(d=>d.id===s),i=o.addMonths(t.slice(0,7),-1),c=n?.valorPrevisto||p().das||0,r=l().list("categorias").find(d=>d.tipo==="despesa"&&/imposto/i.test(d.nome));return l().upsert("lancamentos",{id:s,...n?{}:{origem:"mei"},tipo:"despesa",descricao:`DAS MEI ${o.monthShort(i)}`,categoria:r?.nome||"Impostos e taxas",categoriaIcone:r?.icone||"🧾",valorPrevisto:c,valorPago:a?c:null,status:a?"pago":"aberto",vencimento:t,data:t,dataPagamento:a?o.todayISO():null,competencia:t.slice(0,7),meiDas:i})}function C(){if(!Fin.plano?.pode("mei")||!l().list("lancamentos").some(n=>n.mei))return"";const t=L(),a={ok:"bg-emerald-500",atencao:"bg-amber-500",acima:"bg-orange-500",estouro:"bg-rose-600"}[t.faixa],s=Math.min(100,Math.round(t.pct*100));return`
      <a href="#/mei" class="block bg-white rounded-2xl shadow-sm p-4 mb-4 hover:bg-slate-50">
        <div class="flex items-center gap-3">
          ${Fin.icones.badge("maleta","amber","w-10 h-10")}
          <div class="flex-1 min-w-0"><div class="text-sm font-semibold">MEI ${t.ano}</div>
            <div class="text-xs text-slate-500 truncate">${o.brl(t.total)} de ${o.brl(t.limite)} · ${t.falta>0?`faltam ${o.brl(t.falta)}`:"limite ultrapassado"}</div></div>
          <span class="text-lg font-semibold tabular-nums">${Math.round(t.pct*100)}%</span>
        </div>
        <div class="h-2 rounded-full bg-slate-100 mt-3 overflow-hidden"><div class="h-full rounded-full ${a}" style="width:${s}%"></div></div>
      </a>`}function O(){if(!Fin.plano?.pode("mei")||!l().list("lancamentos").some(s=>s.mei))return[];const t=[],a=k();return!a.l&&a.dias>=0&&a.dias<=7&&t.push({id:`mei-das:${a.venc}`,grupo:"mei",nivel:a.dias<=2?"atencao":"info",icone:"🧾",titulo:"DAS do MEI",sub:`${a.dias===0?"vence hoje":a.dias===1?"vence amanhã":`vence em ${a.dias} dias`} · ${o.date(a.venc)}${p().das?` · ${o.brl(p().das)}`:""}`,acao:{href:"#/mei",rotulo:"Ver MEI"}}),t.push(...z()),t}function z(){const t=L();if(!t.notas.length||t.faixa==="ok")return[];const a={grupo:"mei",acao:{href:"#/mei",rotulo:"Ver faturamento"}},s=Math.round(t.pct*100);return t.faixa==="atencao"?[{...a,id:`mei:${t.ano}:80`,nivel:"atencao",icone:"🧾",titulo:`MEI: ${s}% do limite de ${t.ano}`,sub:`faltam ${o.brl(t.falta)} para o limite anual`}]:t.faixa==="acima"?[{...a,id:`mei:${t.ano}:100`,nivel:"critico",icone:"⚠️",titulo:"MEI: limite anual ultrapassado",sub:`${o.brl(t.total-t.limite)} acima. Até ${o.brl(t.tolerancia)} (20%) paga só a diferença do DAS`}]:[{...a,id:`mei:${t.ano}:120`,nivel:"critico",icone:"⛔",titulo:"MEI: acima de 20% do limite",sub:"risco de desenquadramento: fale com um contador"}]}function E(){const t=l().list("categorias").find(a=>a.nome===M);return t?(t.foraEstatisticas||l().upsert("categorias",{id:t.id,foraEstatisticas:!0}),t):l().upsert("categorias",{id:"pad-faturamento-mei",nome:M,icone:"🧾",tipo:"receita",classificacao:"Receitas",orcamentoMensal:0,foraEstatisticas:!0})}function e({id:t,data:a,valor:s,cliente:n,nf:i,descricao:c,recebido:r,cancelada:d}){const b=E(),g=a.slice(0,7);return l().upsert("lancamentos",{...t?{id:t}:{origem:"mei"},tipo:"receita",descricao:c||(n?`NF ${i||""} · ${n}`.replace("  "," "):`NF ${i||""}`.trim()),categoria:b.nome,categoriaIcone:b.icone,valorPrevisto:s,valorPago:r?s:null,status:r?"pago":"aberto",vencimento:a,data:a,dataPagamento:r?a:null,competencia:g,mei:{nf:i||"",cliente:n||"",emissao:a,cancelada:!!d}})}return{CAT:M,cfg:p,salvarCfg:q,limiteDoAno:A,analise:L,avisos:O,cartaoHTML:C,proximoDAS:k,lancarDAS:V,notasDoAno:I,salvarNota:e,garantirCategoria:E,faixa:T,emissao:D,valorNF:S}})(),Fin.pages.mei=(()=>{const o=Fin.fmt,v=o.esc,l=Fin.mei,M=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],x={ano:Number(o.currentYM().slice(0,4)),mes:o.currentYM()},N={ok:["bg-emerald-500","text-emerald-800","bg-emerald-50","Dentro do limite","Você está bem dentro do limite do ano."],atencao:["bg-amber-500","text-amber-800","bg-amber-50","Atenção: perto do limite","Passou de 80%. Planeje as próximas notas com cuidado."],acima:["bg-orange-500","text-orange-800","bg-orange-50","Limite ultrapassado","Até 20% acima do limite, você paga a diferença do DAS. Fale com um contador."],estouro:["bg-rose-600","text-rose-800","bg-rose-50","Acima de 20% do limite","Risco de desenquadramento do MEI. Procure um contador."]};function p(e,t,a=""){return`
      <div class="bg-white rounded-2xl shadow-sm p-4 min-w-0">
        <div class="text-xs text-slate-500">${e}</div>
        <div class="text-lg font-semibold mt-0.5 truncate tabular-nums">${t}</div>
        ${a?`<div class="text-xs text-slate-500 mt-0.5">${a}</div>`:""}
      </div>`}function q(e){const t=N[e.faixa],a=Math.max(e.total,e.limite*1.2)*1.02,s=n=>`${Math.min(100,n/a*100).toFixed(1)}%`;return`
      <section class="bg-white rounded-2xl shadow-sm p-5">
        <div class="flex items-baseline justify-between gap-3 flex-wrap">
          <div><div class="text-xs text-slate-500">Faturado em ${e.ano}</div>
            <div class="text-3xl font-semibold tabular-nums">${o.brl(e.total)}</div></div>
          <div class="text-right"><div class="text-xs text-slate-500">Limite${e.c.abertura&&e.c.abertura.slice(0,4)===String(e.ano)?" proporcional":" anual"}</div>
            <div class="text-lg font-medium tabular-nums">${o.brl(e.limite)}</div></div>
        </div>
        <div class="relative mt-4 h-4 rounded-full bg-slate-100 overflow-visible" role="meter" aria-valuemin="0" aria-valuemax="${Math.round(e.limite)}" aria-valuenow="${Math.round(e.total)}" aria-label="Faturamento do ano em relação ao limite">
          <div class="h-full rounded-full ${t[0]}" style="width:${s(e.total)}"></div>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-400" style="left:${s(e.limite*.8)}" title="80%"></span>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-700" style="left:${s(e.limite)}" title="Limite"></span>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-rose-400" style="left:${s(e.limite*1.2)}" title="+20%"></span>
        </div>
        <div class="relative h-4 text-[10px] text-slate-500 mt-1">
          <span class="absolute -translate-x-1/2" style="left:${s(e.limite*.8)}">80%</span>
          <span class="absolute -translate-x-1/2 font-semibold text-slate-700" style="left:${s(e.limite)}">limite</span>
          <span class="absolute -translate-x-1/2" style="left:${s(e.limite*1.2)}">+20%</span>
        </div>
        <div class="mt-3 rounded-xl px-3 py-2.5 ${t[2]} ${t[1]}">
          <div class="text-sm font-semibold">${t[3]} · ${Math.round(e.pct*100)}% usado</div>
          <div class="text-sm">${t[4]}</div>
        </div>
      </section>`}function A(e){const t=e.ano===Number(o.currentYM().slice(0,4)),a=[];return e.falta>0&&t&&e.restantes>0&&a.push(`Para ficar dentro do limite, dá para faturar em média <b>${o.brl(e.folga)}/mês</b> até dezembro (${e.restantes} ${e.restantes===1?"mês":"meses"}).`),e.falta>0&&!t&&a.push(`Sobraram ${o.brl(e.falta)} do limite deste ano.`),e.cruza?a.push(`No ritmo atual (${o.brl(e.media)}/mês), você chega ao limite em <b>${o.monthLong(e.cruza)}</b>.`):t&&e.projecao>e.limite&&e.total<e.limite&&a.push("No ritmo atual, o ano termina acima do limite."),!a.length&&e.falta<=0&&a.push(`Passou ${o.brl(e.total-e.limite)} do limite. A tolerância de 20% vai até ${o.brl(e.tolerancia)}.`),`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${p("Falta para o limite",o.brl(e.falta),e.falta>0?`${Math.round((1-e.pct)*100)}% livre`:"limite atingido")}
        ${p("Média por mês",o.brl(e.media),`${e.decorridos} ${e.decorridos===1?"mês":"meses"} no ano`)}
        ${p("Projeção do ano",o.brl(e.projecao),t?"se o ritmo continuar":"ano fechado")}
        ${p("Notas no ano",String(e.notas.length),e.notas.length?`maior: ${o.brl(Math.max(...e.notas.map(l.valorNF)))}`:"")}
      </div>
      ${a.length?`<div class="bg-white rounded-2xl shadow-sm p-4 text-sm text-slate-700 space-y-1.5">${a.map(s=>`<p>${s}</p>`).join("")}</div>`:""}`}function H(e){return`
      <section class="bg-white rounded-2xl shadow-sm p-4" aria-label="Simulador de nova nota">
        <h2 class="font-semibold">E se eu emitir uma nota de…?</h2>
        <p class="text-xs text-slate-500">Simule antes de emitir: veja onde você ficaria em relação ao limite.</p>
        <label class="field mt-2"><span>Valor da nota (R$)</span>
          <input data-sim class="input tabular-nums" inputmode="decimal" placeholder="Ex.: 3.500,00" /></label>
        <p data-sim-res class="text-sm mt-2 text-slate-600" aria-live="polite"></p>
      </section>`}function I(e){const r=o.currentYM(),d=Number(r.slice(0,4))===e.ano?Number(r.slice(5,7)):Number(r.slice(0,4))>e.ano?12:0,b=Math.max(e.limite*1.25,e.projecao,e.total)*1.03,g=u=>6+u*588/11,m=u=>12+138*(1-u/b);let w=0;const y=e.porMes.map((u,F)=>(w+=u,[g(F),m(w),w,F])).filter(u=>u[3]<d),R=y.map((u,F)=>`${F?"L":"M"}${u[0].toFixed(1)},${u[1].toFixed(1)}`).join(" "),$=y[y.length-1],j=$&&d<12&&e.media>0?`M${$[0].toFixed(1)},${$[1].toFixed(1)} L${g(11).toFixed(1)},${m(e.total+e.media*(12-d)).toFixed(1)}`:"",P=e.projecao>e.limite;return`
      <svg viewBox="0 0 600 170" class="w-full mt-2" role="img" aria-label="Faturamento acumulado do ano em relação ao limite">
        <rect x="6" y="${m(e.limite*1.2).toFixed(1)}" width="588" height="${(m(e.limite)-m(e.limite*1.2)).toFixed(1)}" fill="#fecdd3" opacity=".35"/>
        <line x1="6" x2="594" y1="${m(e.limite).toFixed(1)}" y2="${m(e.limite).toFixed(1)}" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/>
        <line x1="6" x2="594" y1="${m(e.limite*.8).toFixed(1)}" y2="${m(e.limite*.8).toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 4"/>
        <text x="594" y="${(m(e.limite)-4).toFixed(1)}" text-anchor="end" font-size="10" fill="#334155">limite ${o.brl(e.limite)}</text>
        <text x="594" y="${(m(e.limite*1.2)+10).toFixed(1)}" text-anchor="end" font-size="9" fill="#be123c">+20%</text>
        ${j?`<path d="${j}" fill="none" stroke="${P?"#e11d48":"#2a78d6"}" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/>`:""}
        ${R?`<path d="${R}" fill="none" stroke="#2a78d6" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`:""}
        ${$?`<circle cx="${$[0].toFixed(1)}" cy="${$[1].toFixed(1)}" r="4" fill="#2a78d6"/>`:""}
        ${M.map((u,F)=>`<text x="${g(F).toFixed(1)}" y="165" text-anchor="middle" font-size="9" fill="#64748b">${u}</text>`).join("")}
      </svg>
      <p class="text-xs text-slate-500">Linha azul = acumulado do ano${j?" · tracejado = se o ritmo atual continuar":""}.</p>`}function D(e){const t=Math.max(...e.porMes,1),a=o.currentYM();let s=0;return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <h2 class="font-semibold">Mês a mês</h2>
        <div class="mt-3 flex items-end gap-1.5 h-32" role="img" aria-label="Faturamento por mês">
          ${e.porMes.map((n,i)=>{s+=n;const d=`${e.ano}-${String(i+1).padStart(2,"0")}`>a?"bg-slate-100":s>e.limite?"bg-rose-500":s>=e.limite*.8?"bg-amber-500":"bg-prim-500";return`<div class="flex-1 min-w-0 flex flex-col items-center justify-end h-full">
              <div class="text-[10px] text-slate-500 tabular-nums h-3.5 truncate max-w-full">${n?Math.round(n/100)/10+"k":""}</div>
              <div class="w-full rounded-t ${d}" style="height:${Math.max(n?4:2,n/t*84)}%" title="${M[i]}: ${o.brl(n)} · acumulado ${o.brl(s)}"></div>
              <div class="text-[10px] text-slate-500 mt-1">${M[i]}</div></div>`}).join("")}
        </div>
        <p class="text-xs text-slate-500 mt-1">Barras em âmbar: meses em que o acumulado já passava de 80% do limite.</p>
        <h3 class="font-semibold mt-4">Acumulado × limite</h3>
        ${I(e)}
      </section>`}function S(e){if(!e.ranking.length)return"";const t=e.ranking[0],a=e.ranking.length>1&&t.pct>.5;return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <h2 class="font-semibold">Quem mais fatura</h2>
        <ul class="mt-2 space-y-2">
          ${e.ranking.slice(0,5).map(s=>`
            <li><div class="flex justify-between text-sm gap-2"><span class="truncate">${v(s.nome)}</span><span class="tabular-nums text-slate-600">${o.brl(s.v)} · ${Math.round(s.pct*100)}%</span></div>
              <div class="h-1.5 rounded-full bg-slate-100 mt-1"><div class="h-full rounded-full bg-prim-500" style="width:${Math.round(s.pct*100)}%"></div></div></li>`).join("")}
        </ul>
        ${a?`<p class="text-xs text-amber-800 bg-amber-50 rounded-lg px-3 py-2 mt-3">Mais da metade do faturamento vem de um só cliente (${v(t.nome)}). Vale ficar de olho na dependência.</p>`:""}
      </section>`}function T(e){const t=l.proximoDAS(),a=t.dias===0?"vence hoje":t.dias===1?"vence amanhã":`vence em ${t.dias} dias`,s=t.pago?'<span class="pill bg-emerald-50 text-emerald-800">✓ Pago</span>':t.l?'<span class="pill bg-amber-50 text-amber-800">Lançado · a pagar</span>':"";return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-start gap-3">
          <div class="flex-1 min-w-0"><h2 class="font-semibold">DAS de ${o.monthLong(t.competencia)} ${s}</h2>
            <p class="text-sm text-slate-600">Vencimento: <b>${o.date(t.venc)}</b>${t.pago?"":` · ${a}`}${e.c.das?` · ${o.brl(e.c.das)}`:""}</p>
            ${e.c.das?"":'<p class="text-xs text-slate-500">Informe o valor do DAS em “Ajustes” para lançar a conta e receber o lembrete.</p>'}</div>
          ${e.c.das&&!t.pago?`<div class="flex flex-col gap-1.5 shrink-0">
            ${t.l?"":`<button data-das="${t.venc}" class="btn btn-ghost !py-1.5 text-sm">Lançar conta</button>`}
            <button data-das-pago="${t.venc}" class="btn btn-primary !py-1.5 text-sm">Já paguei</button></div>`:""}
        </div>
      </section>`}function L(e){return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-center gap-2"><h2 class="font-semibold flex-1">Notas emitidas em ${e.ano}</h2>
          ${e.notas.length?'<button data-csv class="text-xs text-prim-700 font-medium hover:underline">Baixar planilha</button>':""}</div>
        ${e.notas.length?`<ul class="divide-y divide-slate-100 mt-1">
          ${e.notas.map(t=>`
            <li><button data-editar="${v(t.id)}" class="w-full text-left py-2.5 flex items-center gap-3 hover:bg-slate-50 rounded-lg px-1">
              <span class="text-xs text-slate-500 w-12 shrink-0 tabular-nums">${o.date(l.emissao(t)).slice(0,5)}</span>
              <span class="flex-1 min-w-0"><span class="block text-sm truncate">${v(t.mei.cliente||"Sem cliente")}</span>
                <span class="block text-xs text-slate-500 truncate">${t.mei.nf?`NF ${v(t.mei.nf)}`:"sem nº"}${t.status==="pago"?" · recebida":" · a receber"}</span></span>
              <span class="text-sm font-medium tabular-nums">${o.brl(l.valorNF(t))}</span></button></li>`).join("")}
        </ul>`:'<p class="text-sm text-slate-500 mt-2">Nenhuma nota ainda. Toque em “Registrar nota” quando emitir a primeira.</p>'}
      </section>`}function k(e){const t=x.mes,a=e.notas.filter(i=>String(l.emissao(i)).startsWith(t)),s=a.reduce((i,c)=>i+l.valorNF(c),0),n=a.filter(i=>i.mei.nf).reduce((i,c)=>i+l.valorNF(c),0);return{ym:t,doMes:a,tot:s,com:n,sem:s-n}}function V(e){const t=k(e);return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-center gap-2"><h2 class="font-semibold flex-1">Relatório mensal de receitas</h2>
          <input type="month" data-mes value="${x.mes}" class="input !py-1 !w-auto text-sm" aria-label="Mês do relatório" /></div>
        <p class="text-sm text-slate-600 mt-2">Receita bruta de serviços em ${o.monthLong(t.ym)}: <b>${o.brl(t.tot)}</b>
          <span class="text-slate-500">(com nota ${o.brl(t.com)} · sem nº de nota ${o.brl(t.sem)})</span></p>
        <button data-copiar class="btn btn-ghost !py-2 mt-2">Copiar resumo do mês</button>
      </section>`}function C(e){const t=o.todayISO(),a=e?.mei||{},s=Fin.ui.openModal(`
      <form class="p-5 space-y-3" novalidate>
        <div class="flex items-center gap-3"><h2 class="font-semibold text-lg flex-1">${e?"Editar nota":"Registrar nota"}</h2>
          <button type="button" data-fechar class="icon-btn" aria-label="Fechar">✕</button></div>
        <div class="grid grid-cols-2 gap-3">
          <label class="field"><span>Data de emissão</span><input name="data" type="date" class="input" value="${v(e?l.emissao(e):t)}" /></label>
          <label class="field"><span>Valor (R$) *</span><input name="valor" class="input tabular-nums" inputmode="decimal" value="${e?o.decimalInput(l.valorNF(e)):""}" placeholder="0,00" /></label>
        </div>
        <label class="field"><span>Cliente</span><input name="cliente" class="input" maxlength="60" value="${v(a.cliente||"")}" list="mei-clientes" placeholder="Quem contratou" />
          <datalist id="mei-clientes">${l.analise(x.ano).ranking.map(r=>`<option value="${v(r.nome)}"></option>`).join("")}</datalist></label>
        <div class="grid grid-cols-2 gap-3">
          <label class="field"><span>Nº da nota</span><input name="nf" class="input" maxlength="20" value="${v(a.nf||"")}" /></label>
          <label class="field"><span>Serviço</span><input name="descricao" class="input" maxlength="80" value="${v(e&&e.descricao&&!/^NF /.test(e.descricao)?e.descricao:"")}" placeholder="Opcional" /></label>
        </div>
        <label class="flex items-center gap-3 bg-slate-50 rounded-xl p-3 cursor-pointer text-sm">
          <input type="checkbox" name="recebido" class="accent-prim-600 w-4 h-4" ${!e||e.status==="pago"?"checked":""} /> Já recebi este valor</label>
        <p class="text-xs text-slate-500">A nota fica em Lançamentos, na categoria “${l.CAT}”, fora das estatísticas da sua renda pessoal.</p>
        <p data-erro class="text-sm text-rose-700 hidden" role="alert"></p>
        <div class="flex gap-2 pt-1">
          ${e?'<button type="button" data-excluir class="btn btn-ghost text-rose-700">Excluir</button><button type="button" data-cancelar class="btn btn-ghost">Cancelada</button>':""}
          <button class="btn btn-primary flex-1">Salvar</button></div>
      </form>`,"Nota fiscal"),n=s.querySelector("form"),i=r=>{const d=s.querySelector("[data-erro]");d.textContent=r,d.classList.toggle("hidden",!r)},c=r=>{Fin.ui.closeModal(),Fin.ui.toast(r),Fin.router.refresh()};s.querySelector("[data-fechar]").addEventListener("click",()=>Fin.ui.closeModal()),n.addEventListener("submit",r=>{r.preventDefault();const d=Fin.calculo?.ehConta(n.valor.value)?Fin.calculo.avaliar(n.valor.value):Fin.parsers.toNumber(n.valor.value);if(!(d>0))return i("Informe o valor da nota.");if(!n.data.value)return i("Informe a data de emissão.");l.salvarNota({id:e?.id,data:n.data.value,valor:d,cliente:n.cliente.value.trim(),nf:n.nf.value.trim(),descricao:n.descricao.value.trim(),recebido:n.recebido.checked}),x.ano=Number(n.data.value.slice(0,4)),c(e?"Nota atualizada.":"Nota registrada.")}),s.querySelector("[data-excluir]")?.addEventListener("click",async()=>{await Fin.ui.confirmar({titulo:"Excluir esta nota?",intro:"Ela some do faturamento e dos Lançamentos.",botao:"Excluir"})&&(Fin.storage.remove("lancamentos",e.id),c("Nota excluída."))}),s.querySelector("[data-cancelar]")?.addEventListener("click",()=>{Fin.storage.upsert("lancamentos",{id:e.id,mei:{...e.mei,cancelada:!0}}),c("Nota marcada como cancelada: não conta mais no limite.")})}function O(){const e=l.cfg(),t=Fin.ui.openModal(`
      <form class="p-5 space-y-3" novalidate>
        <div class="flex items-center gap-3"><h2 class="font-semibold text-lg flex-1">Ajustes do MEI</h2>
          <button type="button" data-fechar class="icon-btn" aria-label="Fechar">✕</button></div>
        <label class="field"><span>Limite anual (R$)</span><input name="limite" class="input tabular-nums" inputmode="decimal" value="${o.decimalInput(e.limite)}" />
          <small class="text-slate-500">Confira o valor vigente no Portal do Empreendedor: a regra pode mudar.</small></label>
        <label class="field"><span>Data de abertura do MEI</span><input name="abertura" type="date" class="input" value="${v(e.abertura)}" />
          <small class="text-slate-500">Se abriu neste ano, o limite vira proporcional aos meses de atividade.</small></label>
        <label class="field"><span>Valor do DAS mensal (R$)</span><input name="das" class="input tabular-nums" inputmode="decimal" value="${e.das?o.decimalInput(e.das):""}" placeholder="Opcional" /></label>
        <button class="btn btn-primary w-full">Salvar</button>
      </form>`,"Ajustes do MEI");t.querySelector("[data-fechar]").addEventListener("click",()=>Fin.ui.closeModal()),t.querySelector("form").addEventListener("submit",a=>{a.preventDefault();const s=a.target,n=Fin.parsers.toNumber(s.limite.value);n>0&&(l.salvarCfg({limite:n,abertura:s.abertura.value||"",das:Fin.parsers.toNumber(s.das.value)||0}),Fin.ui.closeModal(),Fin.router.refresh())})}function z(e){const a="\uFEFF"+[["Data","Cliente","Nº da nota","Valor","Recebida"],...e.notas.slice().reverse().map(i=>[l.emissao(i),i.mei.cliente,i.mei.nf,String(l.valorNF(i)).replace(".",","),i.status==="pago"?"sim":"não"])].map(i=>i.map(c=>`"${String(c??"").replace(/"/g,'""')}"`).join(";")).join(`\r
`),s=URL.createObjectURL(new Blob([a],{type:"text/csv;charset=utf-8"})),n=Object.assign(document.createElement("a"),{href:s,download:`faturamento-mei-${e.ano}.csv`});document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(s),2e3)}function E(e){if(!Fin.plano.pode("mei")){e.innerHTML=Fin.plano.bloqueioHTML("mei");return}const t=l.analise(x.ano),a=[...new Set([Number(o.currentYM().slice(0,4)),...Fin.storage.list("lancamentos").filter(i=>i.mei).map(i=>Number(String(l.emissao(i)).slice(0,4)))])].sort((i,c)=>c-i);e.innerHTML=`
      <div class="max-w-3xl mx-auto space-y-4">
        <div class="flex items-center gap-2 flex-wrap">
          <select data-ano class="input !py-1.5 !w-auto" aria-label="Ano">${a.map(i=>`<option ${i===x.ano?"selected":""}>${i}</option>`).join("")}</select>
          <span class="flex-1"></span>
          <button data-ajustes class="btn btn-ghost !py-2">Ajustes</button>
          <button data-nova class="btn btn-primary !py-2">＋ Registrar nota</button>
        </div>
        ${q(t)}
        ${A(t)}
        ${H(t)}
        ${D(t)}
        ${S(t)}
        ${L(t)}
        ${V(t)}
        ${T(t)}
        <p class="text-xs text-slate-500 px-1">O Valoris não emite nota fiscal nem substitui o contador: ele registra o que você emitiu no portal e avisa antes de o limite chegar. Confira sempre as regras vigentes no Portal do Empreendedor.</p>
      </div>`;const s=i=>e.querySelector(i);s("[data-nova]").addEventListener("click",()=>C()),s("[data-ajustes]").addEventListener("click",O),s("[data-ano]").addEventListener("change",i=>{x.ano=Number(i.target.value),Fin.router.refresh()}),e.querySelectorAll("[data-editar]").forEach(i=>i.addEventListener("click",()=>C(Fin.storage.list("lancamentos").find(c=>c.id===i.dataset.editar)))),s("[data-csv]")?.addEventListener("click",()=>z(t)),s("[data-mes]")?.addEventListener("change",i=>{i.target.value&&(x.mes=i.target.value,Fin.router.refresh())}),s("[data-copiar]")?.addEventListener("click",async()=>{const i=k(t),c=`Faturamento MEI — ${o.monthLong(i.ym)}
Receita bruta de serviços: ${o.brl(i.tot)}
Com nota fiscal: ${o.brl(i.com)}
Sem nº de nota: ${o.brl(i.sem)}
${i.doMes.slice().reverse().map(r=>`${o.date(l.emissao(r))} · ${r.mei.cliente||"—"} · NF ${r.mei.nf||"—"} · ${o.brl(l.valorNF(r))}`).join(`
`)}`;try{await navigator.clipboard.writeText(c),Fin.ui.toast("Resumo copiado.")}catch{Fin.ui.toast("Não foi possível copiar neste aparelho.","erro")}}),s("[data-das]")?.addEventListener("click",i=>{l.lancarDAS(i.currentTarget.dataset.das,!1),Fin.ui.toast("DAS lançado como conta a pagar."),Fin.router.refresh()}),s("[data-das-pago]")?.addEventListener("click",i=>{l.lancarDAS(i.currentTarget.dataset.dasPago,!0),Fin.ui.toast("DAS marcado como pago."),Fin.router.refresh()});const n=s("[data-sim]");n?.addEventListener("input",()=>{const i=Fin.calculo?.ehConta(n.value)?Fin.calculo.avaliar(n.value):Fin.parsers.toNumber(n.value),c=s("[data-sim-res]");if(!(i>0)){c.textContent="";return}const r=t.total+i,d=r/t.limite,b=l.faixa(d);c.innerHTML=`Você ficaria em <b>${o.brl(r)}</b> (${Math.round(d*100)}% do limite). <span class="font-semibold ${N[b][1]}">${N[b][3]}</span>${b==="ok"||b==="atencao"?` — sobrariam ${o.brl(Math.max(0,t.limite-r))}.`:"."}`})}return{title:"Faturamento MEI",render:E}})();
