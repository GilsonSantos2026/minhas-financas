/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.mei=(()=>{const i=Fin.fmt,f=()=>Fin.finance,m=()=>Fin.storage,$="Faturamento MEI",v={limite:81e3,abertura:"",das:0},x=()=>({...v,...m().prefs().mei||{}}),M=n=>m().setPref("mei",{...x(),...n});function y(n,r=x()){const u=r.abertura||"";return u.slice(0,4)===String(n)?Math.round(r.limite/12*(13-Number(u.slice(5,7)))*100)/100:r.limite}const A=(n,r=x())=>r.abertura&&r.abertura.slice(0,4)===String(n)?Number(r.abertura.slice(5,7)):1,w=n=>(m().list("lancamentos")||[]).filter(r=>r.mei&&!r.mei.cancelada&&String(r.mei.emissao||r.data||"").slice(0,4)===String(n)).sort((r,u)=>String(u.mei.emissao||u.data).localeCompare(String(r.mei.emissao||r.data))),N=n=>n.mei.emissao||n.data,F=n=>Number(n.valorPrevisto)||0;function S(n){return n>1.2?"estouro":n>1?"acima":n>=.8?"atencao":"ok"}function E(n=Number(i.currentYM().slice(0,4))){const r=x(),u=w(n),e=u.reduce((b,g)=>b+F(g),0),t=y(n,r),o=i.currentYM(),s=Number(o.slice(0,4))===n?Number(o.slice(5,7)):Number(o.slice(0,4))>n?12:0,l=A(n,r),a=Math.max(0,s-l+1),c=Math.max(0,12-Math.max(s,l-1)),d=Array.from({length:12},()=>0),p=new Map;for(const b of u){const g=Number(String(N(b)).slice(5,7))-1;g>=0&&g<12&&(d[g]+=F(b));const P=(b.mei.cliente||"Sem cliente informado").trim();p.set(P,(p.get(P)||0)+F(b))}const h=a?e/a:0,T=n===Number(o.slice(0,4))?e+h*c:e,I=Math.max(0,t-e),D=c?I/c:I;let R=null;if(h>0&&e<t&&n===Number(o.slice(0,4))){const b=Math.ceil((t-e)/h);s+b<=12&&(R=i.addMonths(o,b))}const q=[...p].sort((b,g)=>g[1]-b[1]).map(([b,g])=>({nome:b,v:g,pct:e?g/e:0})),C=t?e/t:0;return{ano:n,c:r,notas:u,total:e,limite:t,pct:C,faixa:S(C),media:h,projecao:T,falta:I,folga:D,restantes:c,decorridos:a,porMes:d,ranking:q,cruza:R,tolerancia:t*1.2}}function L(){if(!Fin.plano?.pode("mei")||!m().list("lancamentos").some(e=>e.mei))return[];const n=E();if(!n.notas.length||n.faixa==="ok")return[];const r={grupo:"mei",acao:{href:"#/mei",rotulo:"Ver faturamento"}},u=Math.round(n.pct*100);return n.faixa==="atencao"?[{...r,id:`mei:${n.ano}:80`,nivel:"atencao",icone:"🧾",titulo:`MEI: ${u}% do limite de ${n.ano}`,sub:`faltam ${i.brl(n.falta)} para o limite anual`}]:n.faixa==="acima"?[{...r,id:`mei:${n.ano}:100`,nivel:"critico",icone:"⚠️",titulo:"MEI: limite anual ultrapassado",sub:`${i.brl(n.total-n.limite)} acima. Até ${i.brl(n.tolerancia)} (20%) paga só a diferença do DAS`}]:[{...r,id:`mei:${n.ano}:120`,nivel:"critico",icone:"⛔",titulo:"MEI: acima de 20% do limite",sub:"risco de desenquadramento: fale com um contador"}]}function j(){const n=m().list("categorias").find(r=>r.nome===$);return n?(n.foraEstatisticas||m().upsert("categorias",{id:n.id,foraEstatisticas:!0}),n):m().upsert("categorias",{id:"pad-faturamento-mei",nome:$,icone:"🧾",tipo:"receita",classificacao:"Receitas",orcamentoMensal:0,foraEstatisticas:!0})}function k({id:n,data:r,valor:u,cliente:e,nf:t,descricao:o,recebido:s,cancelada:l}){const a=j(),c=r.slice(0,7);return m().upsert("lancamentos",{...n?{id:n}:{origem:"mei"},tipo:"receita",descricao:o||(e?`NF ${t||""} · ${e}`.replace("  "," "):`NF ${t||""}`.trim()),categoria:a.nome,categoriaIcone:a.icone,valorPrevisto:u,valorPago:s?u:null,status:s?"pago":"aberto",vencimento:r,data:r,dataPagamento:s?r:null,competencia:c,mei:{nf:t||"",cliente:e||"",emissao:r,cancelada:!!l}})}return{CAT:$,cfg:x,salvarCfg:M,limiteDoAno:y,analise:E,avisos:L,notasDoAno:w,salvarNota:k,garantirCategoria:j,faixa:S,emissao:N,valorNF:F}})(),Fin.pages.mei=(()=>{const i=Fin.fmt,f=i.esc,m=Fin.mei,$=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],v={ano:Number(i.currentYM().slice(0,4)),mes:i.currentYM()},x={ok:["bg-emerald-500","text-emerald-800","bg-emerald-50","Dentro do limite","Você está bem dentro do limite do ano."],atencao:["bg-amber-500","text-amber-800","bg-amber-50","Atenção: perto do limite","Passou de 80%. Planeje as próximas notas com cuidado."],acima:["bg-orange-500","text-orange-800","bg-orange-50","Limite ultrapassado","Até 20% acima do limite, você paga a diferença do DAS. Fale com um contador."],estouro:["bg-rose-600","text-rose-800","bg-rose-50","Acima de 20% do limite","Risco de desenquadramento do MEI. Procure um contador."]};function M(e,t,o=""){return`
      <div class="bg-white rounded-2xl shadow-sm p-4 min-w-0">
        <div class="text-xs text-slate-500">${e}</div>
        <div class="text-lg font-semibold mt-0.5 truncate tabular-nums">${t}</div>
        ${o?`<div class="text-xs text-slate-500 mt-0.5">${o}</div>`:""}
      </div>`}function y(e){const t=x[e.faixa],o=Math.max(e.total,e.limite*1.2)*1.02,s=l=>`${Math.min(100,l/o*100).toFixed(1)}%`;return`
      <section class="bg-white rounded-2xl shadow-sm p-5">
        <div class="flex items-baseline justify-between gap-3 flex-wrap">
          <div><div class="text-xs text-slate-500">Faturado em ${e.ano}</div>
            <div class="text-3xl font-semibold tabular-nums">${i.brl(e.total)}</div></div>
          <div class="text-right"><div class="text-xs text-slate-500">Limite${e.c.abertura&&e.c.abertura.slice(0,4)===String(e.ano)?" proporcional":" anual"}</div>
            <div class="text-lg font-medium tabular-nums">${i.brl(e.limite)}</div></div>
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
      </section>`}function A(e){const t=e.ano===Number(i.currentYM().slice(0,4)),o=[];return e.falta>0&&t&&e.restantes>0&&o.push(`Para ficar dentro do limite, dá para faturar em média <b>${i.brl(e.folga)}/mês</b> até dezembro (${e.restantes} ${e.restantes===1?"mês":"meses"}).`),e.falta>0&&!t&&o.push(`Sobraram ${i.brl(e.falta)} do limite deste ano.`),e.cruza?o.push(`No ritmo atual (${i.brl(e.media)}/mês), você chega ao limite em <b>${i.monthLong(e.cruza)}</b>.`):t&&e.projecao>e.limite&&e.total<e.limite&&o.push("No ritmo atual, o ano termina acima do limite."),!o.length&&e.falta<=0&&o.push(`Passou ${i.brl(e.total-e.limite)} do limite. A tolerância de 20% vai até ${i.brl(e.tolerancia)}.`),`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${M("Falta para o limite",i.brl(e.falta),e.falta>0?`${Math.round((1-e.pct)*100)}% livre`:"limite atingido")}
        ${M("Média por mês",i.brl(e.media),`${e.decorridos} ${e.decorridos===1?"mês":"meses"} no ano`)}
        ${M("Projeção do ano",i.brl(e.projecao),t?"se o ritmo continuar":"ano fechado")}
        ${M("Notas no ano",String(e.notas.length),e.notas.length?`maior: ${i.brl(Math.max(...e.notas.map(m.valorNF)))}`:"")}
      </div>
      ${o.length?`<div class="bg-white rounded-2xl shadow-sm p-4 text-sm text-slate-700 space-y-1.5">${o.map(s=>`<p>${s}</p>`).join("")}</div>`:""}`}function w(e){return`
      <section class="bg-white rounded-2xl shadow-sm p-4" aria-label="Simulador de nova nota">
        <h2 class="font-semibold">E se eu emitir uma nota de…?</h2>
        <p class="text-xs text-slate-500">Simule antes de emitir: veja onde você ficaria em relação ao limite.</p>
        <label class="field mt-2"><span>Valor da nota (R$)</span>
          <input data-sim class="input tabular-nums" inputmode="decimal" placeholder="Ex.: 3.500,00" /></label>
        <p data-sim-res class="text-sm mt-2 text-slate-600" aria-live="polite"></p>
      </section>`}function N(e){const t=Math.max(...e.porMes,1),o=i.currentYM();let s=0;return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <h2 class="font-semibold">Mês a mês</h2>
        <div class="mt-3 flex items-end gap-1.5 h-32" role="img" aria-label="Faturamento por mês">
          ${e.porMes.map((l,a)=>{s+=l;const d=`${e.ano}-${String(a+1).padStart(2,"0")}`>o;return`<div class="flex-1 min-w-0 flex flex-col items-center justify-end h-full">
              <div class="text-[10px] text-slate-500 tabular-nums h-3.5 truncate max-w-full">${l?Math.round(l/100)/10+"k":""}</div>
              <div class="w-full rounded-t ${d?"bg-slate-100":"bg-prim-500"}" style="height:${Math.max(l?4:2,l/t*84)}%" title="${$[a]}: ${i.brl(l)} · acumulado ${i.brl(s)}"></div>
              <div class="text-[10px] text-slate-500 mt-1">${$[a]}</div></div>`}).join("")}
        </div>
      </section>`}function F(e){if(!e.ranking.length)return"";const t=e.ranking[0],o=e.ranking.length>1&&t.pct>.5;return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <h2 class="font-semibold">Quem mais fatura</h2>
        <ul class="mt-2 space-y-2">
          ${e.ranking.slice(0,5).map(s=>`
            <li><div class="flex justify-between text-sm gap-2"><span class="truncate">${f(s.nome)}</span><span class="tabular-nums text-slate-600">${i.brl(s.v)} · ${Math.round(s.pct*100)}%</span></div>
              <div class="h-1.5 rounded-full bg-slate-100 mt-1"><div class="h-full rounded-full bg-prim-500" style="width:${Math.round(s.pct*100)}%"></div></div></li>`).join("")}
        </ul>
        ${o?`<p class="text-xs text-amber-800 bg-amber-50 rounded-lg px-3 py-2 mt-3">Mais da metade do faturamento vem de um só cliente (${f(t.nome)}). Vale ficar de olho na dependência.</p>`:""}
      </section>`}function S(e){const t=i.todayISO();let o=`${t.slice(0,7)}-20`;return o<t&&(o=`${i.addMonths(t.slice(0,7),1)}-20`),`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-start gap-3">
          <div class="flex-1"><h2 class="font-semibold">DAS mensal</h2>
            <p class="text-sm text-slate-600">Próximo vencimento: <b>${i.date(o)}</b>${e.c.das?` · ${i.brl(e.c.das)}`:""}</p>
            ${e.c.das?"":'<p class="text-xs text-slate-500">Informe o valor em “Ajustes” para lançar o DAS como conta a pagar.</p>'}</div>
          ${e.c.das?`<button data-das="${o}" class="btn btn-ghost !py-2 shrink-0">Lançar conta</button>`:""}
        </div>
      </section>`}function E(e){return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-center gap-2"><h2 class="font-semibold flex-1">Notas emitidas em ${e.ano}</h2>
          ${e.notas.length?'<button data-csv class="text-xs text-prim-700 font-medium hover:underline">Baixar planilha</button>':""}</div>
        ${e.notas.length?`<ul class="divide-y divide-slate-100 mt-1">
          ${e.notas.map(t=>`
            <li><button data-editar="${f(t.id)}" class="w-full text-left py-2.5 flex items-center gap-3 hover:bg-slate-50 rounded-lg px-1">
              <span class="text-xs text-slate-500 w-12 shrink-0 tabular-nums">${i.date(m.emissao(t)).slice(0,5)}</span>
              <span class="flex-1 min-w-0"><span class="block text-sm truncate">${f(t.mei.cliente||"Sem cliente")}</span>
                <span class="block text-xs text-slate-500 truncate">${t.mei.nf?`NF ${f(t.mei.nf)}`:"sem nº"}${t.status==="pago"?" · recebida":" · a receber"}</span></span>
              <span class="text-sm font-medium tabular-nums">${i.brl(m.valorNF(t))}</span></button></li>`).join("")}
        </ul>`:'<p class="text-sm text-slate-500 mt-2">Nenhuma nota ainda. Toque em “Registrar nota” quando emitir a primeira.</p>'}
      </section>`}function L(e){const t=v.mes,o=e.notas.filter(a=>String(m.emissao(a)).startsWith(t)),s=o.reduce((a,c)=>a+m.valorNF(c),0),l=o.filter(a=>a.mei.nf).reduce((a,c)=>a+m.valorNF(c),0);return{ym:t,doMes:o,tot:s,com:l,sem:s-l}}function j(e){const t=L(e);return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-center gap-2"><h2 class="font-semibold flex-1">Relatório mensal de receitas</h2>
          <input type="month" data-mes value="${v.mes}" class="input !py-1 !w-auto text-sm" aria-label="Mês do relatório" /></div>
        <p class="text-sm text-slate-600 mt-2">Receita bruta de serviços em ${i.monthLong(t.ym)}: <b>${i.brl(t.tot)}</b>
          <span class="text-slate-500">(com nota ${i.brl(t.com)} · sem nº de nota ${i.brl(t.sem)})</span></p>
        <button data-copiar class="btn btn-ghost !py-2 mt-2">Copiar resumo do mês</button>
      </section>`}function k(e){const t=i.todayISO(),o=e?.mei||{},s=Fin.ui.openModal(`
      <form class="p-5 space-y-3" novalidate>
        <div class="flex items-center gap-3"><h2 class="font-semibold text-lg flex-1">${e?"Editar nota":"Registrar nota"}</h2>
          <button type="button" data-fechar class="icon-btn" aria-label="Fechar">✕</button></div>
        <div class="grid grid-cols-2 gap-3">
          <label class="field"><span>Data de emissão</span><input name="data" type="date" class="input" value="${f(e?m.emissao(e):t)}" /></label>
          <label class="field"><span>Valor (R$) *</span><input name="valor" class="input tabular-nums" inputmode="decimal" value="${e?i.decimalInput(m.valorNF(e)):""}" placeholder="0,00" /></label>
        </div>
        <label class="field"><span>Cliente</span><input name="cliente" class="input" maxlength="60" value="${f(o.cliente||"")}" list="mei-clientes" placeholder="Quem contratou" />
          <datalist id="mei-clientes">${m.analise(v.ano).ranking.map(d=>`<option value="${f(d.nome)}"></option>`).join("")}</datalist></label>
        <div class="grid grid-cols-2 gap-3">
          <label class="field"><span>Nº da nota</span><input name="nf" class="input" maxlength="20" value="${f(o.nf||"")}" /></label>
          <label class="field"><span>Serviço</span><input name="descricao" class="input" maxlength="80" value="${f(e&&e.descricao&&!/^NF /.test(e.descricao)?e.descricao:"")}" placeholder="Opcional" /></label>
        </div>
        <label class="flex items-center gap-3 bg-slate-50 rounded-xl p-3 cursor-pointer text-sm">
          <input type="checkbox" name="recebido" class="accent-prim-600 w-4 h-4" ${!e||e.status==="pago"?"checked":""} /> Já recebi este valor</label>
        <p class="text-xs text-slate-500">A nota fica em Lançamentos, na categoria “${m.CAT}”, fora das estatísticas da sua renda pessoal.</p>
        <p data-erro class="text-sm text-rose-700 hidden" role="alert"></p>
        <div class="flex gap-2 pt-1">
          ${e?'<button type="button" data-excluir class="btn btn-ghost text-rose-700">Excluir</button><button type="button" data-cancelar class="btn btn-ghost">Cancelada</button>':""}
          <button class="btn btn-primary flex-1">Salvar</button></div>
      </form>`,"Nota fiscal"),l=s.querySelector("form"),a=d=>{const p=s.querySelector("[data-erro]");p.textContent=d,p.classList.toggle("hidden",!d)},c=d=>{Fin.ui.closeModal(),Fin.ui.toast(d),Fin.router.refresh()};s.querySelector("[data-fechar]").addEventListener("click",()=>Fin.ui.closeModal()),l.addEventListener("submit",d=>{d.preventDefault();const p=Fin.calculo?.ehConta(l.valor.value)?Fin.calculo.avaliar(l.valor.value):Fin.parsers.toNumber(l.valor.value);if(!(p>0))return a("Informe o valor da nota.");if(!l.data.value)return a("Informe a data de emissão.");m.salvarNota({id:e?.id,data:l.data.value,valor:p,cliente:l.cliente.value.trim(),nf:l.nf.value.trim(),descricao:l.descricao.value.trim(),recebido:l.recebido.checked}),v.ano=Number(l.data.value.slice(0,4)),c(e?"Nota atualizada.":"Nota registrada.")}),s.querySelector("[data-excluir]")?.addEventListener("click",async()=>{await Fin.ui.confirmar({titulo:"Excluir esta nota?",intro:"Ela some do faturamento e dos Lançamentos.",botao:"Excluir"})&&(Fin.storage.remove("lancamentos",e.id),c("Nota excluída."))}),s.querySelector("[data-cancelar]")?.addEventListener("click",()=>{Fin.storage.upsert("lancamentos",{id:e.id,mei:{...e.mei,cancelada:!0}}),c("Nota marcada como cancelada: não conta mais no limite.")})}function n(){const e=m.cfg(),t=Fin.ui.openModal(`
      <form class="p-5 space-y-3" novalidate>
        <div class="flex items-center gap-3"><h2 class="font-semibold text-lg flex-1">Ajustes do MEI</h2>
          <button type="button" data-fechar class="icon-btn" aria-label="Fechar">✕</button></div>
        <label class="field"><span>Limite anual (R$)</span><input name="limite" class="input tabular-nums" inputmode="decimal" value="${i.decimalInput(e.limite)}" />
          <small class="text-slate-500">Confira o valor vigente no Portal do Empreendedor: a regra pode mudar.</small></label>
        <label class="field"><span>Data de abertura do MEI</span><input name="abertura" type="date" class="input" value="${f(e.abertura)}" />
          <small class="text-slate-500">Se abriu neste ano, o limite vira proporcional aos meses de atividade.</small></label>
        <label class="field"><span>Valor do DAS mensal (R$)</span><input name="das" class="input tabular-nums" inputmode="decimal" value="${e.das?i.decimalInput(e.das):""}" placeholder="Opcional" /></label>
        <button class="btn btn-primary w-full">Salvar</button>
      </form>`,"Ajustes do MEI");t.querySelector("[data-fechar]").addEventListener("click",()=>Fin.ui.closeModal()),t.querySelector("form").addEventListener("submit",o=>{o.preventDefault();const s=o.target,l=Fin.parsers.toNumber(s.limite.value);l>0&&(m.salvarCfg({limite:l,abertura:s.abertura.value||"",das:Fin.parsers.toNumber(s.das.value)||0}),Fin.ui.closeModal(),Fin.router.refresh())})}function r(e){const o="\uFEFF"+[["Data","Cliente","Nº da nota","Valor","Recebida"],...e.notas.slice().reverse().map(a=>[m.emissao(a),a.mei.cliente,a.mei.nf,String(m.valorNF(a)).replace(".",","),a.status==="pago"?"sim":"não"])].map(a=>a.map(c=>`"${String(c??"").replace(/"/g,'""')}"`).join(";")).join(`\r
`),s=URL.createObjectURL(new Blob([o],{type:"text/csv;charset=utf-8"})),l=Object.assign(document.createElement("a"),{href:s,download:`faturamento-mei-${e.ano}.csv`});document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(s),2e3)}function u(e){if(!Fin.plano.pode("mei")){e.innerHTML=Fin.plano.bloqueioHTML("mei");return}const t=m.analise(v.ano),o=[...new Set([Number(i.currentYM().slice(0,4)),...Fin.storage.list("lancamentos").filter(a=>a.mei).map(a=>Number(String(m.emissao(a)).slice(0,4)))])].sort((a,c)=>c-a);e.innerHTML=`
      <div class="max-w-3xl mx-auto space-y-4">
        <div class="flex items-center gap-2 flex-wrap">
          <select data-ano class="input !py-1.5 !w-auto" aria-label="Ano">${o.map(a=>`<option ${a===v.ano?"selected":""}>${a}</option>`).join("")}</select>
          <span class="flex-1"></span>
          <button data-ajustes class="btn btn-ghost !py-2">Ajustes</button>
          <button data-nova class="btn btn-primary !py-2">＋ Registrar nota</button>
        </div>
        ${y(t)}
        ${A(t)}
        ${w(t)}
        ${N(t)}
        ${F(t)}
        ${E(t)}
        ${j(t)}
        ${S(t)}
        <p class="text-xs text-slate-500 px-1">O Valoris não emite nota fiscal nem substitui o contador: ele registra o que você emitiu no portal e avisa antes de o limite chegar. Confira sempre as regras vigentes no Portal do Empreendedor.</p>
      </div>`;const s=a=>e.querySelector(a);s("[data-nova]").addEventListener("click",()=>k()),s("[data-ajustes]").addEventListener("click",n),s("[data-ano]").addEventListener("change",a=>{v.ano=Number(a.target.value),Fin.router.refresh()}),e.querySelectorAll("[data-editar]").forEach(a=>a.addEventListener("click",()=>k(Fin.storage.list("lancamentos").find(c=>c.id===a.dataset.editar)))),s("[data-csv]")?.addEventListener("click",()=>r(t)),s("[data-mes]")?.addEventListener("change",a=>{a.target.value&&(v.mes=a.target.value,Fin.router.refresh())}),s("[data-copiar]")?.addEventListener("click",async()=>{const a=L(t),c=`Faturamento MEI — ${i.monthLong(a.ym)}
Receita bruta de serviços: ${i.brl(a.tot)}
Com nota fiscal: ${i.brl(a.com)}
Sem nº de nota: ${i.brl(a.sem)}
${a.doMes.slice().reverse().map(d=>`${i.date(m.emissao(d))} · ${d.mei.cliente||"—"} · NF ${d.mei.nf||"—"} · ${i.brl(m.valorNF(d))}`).join(`
`)}`;try{await navigator.clipboard.writeText(c),Fin.ui.toast("Resumo copiado.")}catch{Fin.ui.toast("Não foi possível copiar neste aparelho.","erro")}}),s("[data-das]")?.addEventListener("click",a=>{const c=a.currentTarget.dataset.das,d=Fin.storage.list("categorias").find(p=>p.tipo==="despesa"&&/imposto/i.test(p.nome));Fin.storage.upsert("lancamentos",{origem:"mei",tipo:"despesa",descricao:"DAS MEI",categoria:d?.nome||"Impostos e taxas",categoriaIcone:d?.icone||"🧾",valorPrevisto:t.c.das,valorPago:null,status:"aberto",vencimento:c,data:c,dataPagamento:null,competencia:c.slice(0,7)}),Fin.ui.toast("DAS lançado como conta a pagar.")});const l=s("[data-sim]");l?.addEventListener("input",()=>{const a=Fin.calculo?.ehConta(l.value)?Fin.calculo.avaliar(l.value):Fin.parsers.toNumber(l.value),c=s("[data-sim-res]");if(!(a>0)){c.textContent="";return}const d=t.total+a,p=d/t.limite,h=m.faixa(p);c.innerHTML=`Você ficaria em <b>${i.brl(d)}</b> (${Math.round(p*100)}% do limite). <span class="font-semibold ${x[h][1]}">${x[h][3]}</span>${h==="ok"||h==="atencao"?` — sobrariam ${i.brl(Math.max(0,t.limite-d))}.`:"."}`})}return{title:"Faturamento MEI",render:u}})();
