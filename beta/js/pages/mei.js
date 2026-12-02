/*! © 2026 Valoris Financial Intelligence. Todos os direitos reservados. Software proprietário: proibido copiar, reutilizar ou criar obras derivadas (veja LICENSE e termos.html). */
window.Fin=window.Fin||{},Fin.pages=Fin.pages||{},Fin.mei=(()=>{const n=Fin.fmt,$=()=>Fin.finance,m=()=>Fin.storage,w="Faturamento MEI",S={limite:81e3,abertura:"",das:0},I=()=>m().list("categorias").find(t=>t.nome===w),h=()=>({...S,...m().prefs().mei||{},...I()?.meiCfg||{}}),z=t=>{const a=k();m().upsert("categorias",{id:a.id,meiCfg:{...h(),...t}})};function C(t,a=h()){const i=a.abertura||"";return i.slice(0,4)===String(t)?Math.round(a.limite/12*(13-Number(i.slice(5,7)))*100)/100:a.limite}const V=(t,a=h())=>a.abertura&&a.abertura.slice(0,4)===String(t)?Number(a.abertura.slice(5,7)):1,D=t=>(m().list("lancamentos")||[]).filter(a=>a.mei&&!a.mei.cancelada&&String(a.mei.emissao||a.data||"").slice(0,4)===String(t)).sort((a,i)=>String(i.mei.emissao||i.data).localeCompare(String(a.mei.emissao||a.data))),T=t=>t.mei.emissao||t.data,L=t=>Number(t.valorPrevisto)||0;function O(t){return t>1.2?"estouro":t>1?"acima":t>=.8?"atencao":"ok"}function j(t=Number(n.currentYM().slice(0,4))){const a=h(),i=D(t),s=i.reduce((M,E)=>M+L(E),0),c=C(t,a),p=n.currentYM(),u=Number(p.slice(0,4))===t?Number(p.slice(5,7)):Number(p.slice(0,4))>t?12:0,b=V(t,a),g=Math.max(0,u-b+1),y=Math.max(0,12-Math.max(u,b-1)),x=Array.from({length:12},()=>0),F=new Map;for(const M of i){const E=Number(String(T(M)).slice(5,7))-1;E>=0&&E<12&&(x[E]+=L(M));const X=(M.mei.cliente||"Sem cliente informado").trim();F.set(X,(F.get(X)||0)+L(M))}const f=g?s/g:0,v=t===Number(p.slice(0,4))?s+f*y:s,N=Math.max(0,c-s),Q=y?N/y:N;let U=null;if(f>0&&s<c&&t===Number(p.slice(0,4))){const M=Math.ceil((c-s)/f);u+M<=12&&(U=n.addMonths(p,M))}const G=[...F].sort((M,E)=>E[1]-M[1]).map(([M,E])=>({nome:M,v:E,pct:s?E/s:0})),J=c?s/c:0;return{ano:t,c:a,notas:i,total:s,limite:c,pct:J,faixa:O(J),media:f,projecao:v,falta:N,folga:Q,restantes:y,decorridos:g,porMes:x,ranking:G,cruza:U,tolerancia:c*1.2}}function q(t=n.todayISO()){let a=`${t.slice(0,7)}-20`;a<t&&(a=`${n.addMonths(t.slice(0,7),1)}-20`);const i=`das-mei-${a}`,s=m().list("lancamentos").find(c=>c.id===i)||null;return{venc:a,id:i,competencia:n.addMonths(a.slice(0,7),-1),l:s,pago:!!s&&s.status==="pago",dias:Math.round((new Date(`${a}T12:00`)-new Date(`${t}T12:00`))/864e5)}}function B(t,a){const i=`das-mei-${t}`,s=m().list("lancamentos").find(b=>b.id===i),c=n.addMonths(t.slice(0,7),-1),p=s?.valorPrevisto||h().das||0,u=m().list("categorias").find(b=>b.tipo==="despesa"&&/imposto/i.test(b.nome));return m().upsert("lancamentos",{id:i,...s?{}:{origem:"mei"},tipo:"despesa",descricao:`DAS MEI ${n.monthShort(c)}`,categoria:u?.nome||"Impostos e taxas",categoriaIcone:u?.icone||"🧾",valorPrevisto:p,valorPago:a?p:null,status:a?"pago":"aberto",vencimento:t,data:t,dataPagamento:a?n.todayISO():null,competencia:t.slice(0,7),meiDas:c})}function P(){if(!Fin.plano?.pode("mei")||!m().list("lancamentos").some(s=>s.mei))return"";const t=j(),a={ok:"bg-emerald-500",atencao:"bg-amber-500",acima:"bg-orange-500",estouro:"bg-rose-600"}[t.faixa],i=Math.min(100,Math.round(t.pct*100));return`
      <a href="#/mei" class="block bg-white rounded-2xl shadow-sm p-4 mb-4 hover:bg-slate-50">
        <div class="flex items-center gap-3">
          ${Fin.icones.badge("maleta","amber","w-10 h-10")}
          <div class="flex-1 min-w-0"><div class="text-sm font-semibold">MEI ${t.ano}</div>
            <div class="text-xs text-slate-500 truncate">${n.brl(t.total)} de ${n.brl(t.limite)} · ${t.falta>0?`faltam ${n.brl(t.falta)}`:"limite ultrapassado"}</div></div>
          <span class="text-lg font-semibold tabular-nums">${Math.round(t.pct*100)}%</span>
        </div>
        <div class="h-2 rounded-full bg-slate-100 mt-3 overflow-hidden"><div class="h-full rounded-full ${a}" style="width:${i}%"></div></div>
      </a>`}function W(){if(!Fin.plano?.pode("mei")||!m().list("lancamentos").some(c=>c.mei))return[];const t=[],a=q();!a.l&&a.dias>=0&&a.dias<=7&&t.push({id:`mei-das:${a.venc}`,grupo:"mei",nivel:a.dias<=2?"atencao":"info",icone:"🧾",titulo:"DAS do MEI",sub:`${a.dias===0?"vence hoje":a.dias===1?"vence amanhã":`vence em ${a.dias} dias`} · ${n.date(a.venc)}${h().das?` · ${n.brl(h().das)}`:""}`,acao:{href:"#/mei",rotulo:"Ver MEI"}});const i=n.todayISO(),s=Number(i.slice(0,4));return i>=`${s}-04-01`&&i<=`${s}-05-31`&&D(s-1).length&&t.push({id:`mei-dasn:${s}`,grupo:"mei",nivel:i>=`${s}-05-15`?"atencao":"info",icone:"📄",titulo:`Declaração anual do MEI (DASN-SIMEI ${s-1})`,sub:"prazo até 31 de maio · o resumo está pronto na tela do MEI",acao:{href:"#/mei",rotulo:"Ver resumo"}}),t.push(...Y()),t}function Y(){const t=j();if(!t.notas.length||t.faixa==="ok")return[];const a={grupo:"mei",acao:{href:"#/mei",rotulo:"Ver faturamento"}},i=Math.round(t.pct*100);return t.faixa==="atencao"?[{...a,id:`mei:${t.ano}:80`,nivel:"atencao",icone:"🧾",titulo:`MEI: ${i}% do limite de ${t.ano}`,sub:`faltam ${n.brl(t.falta)} para o limite anual`}]:t.faixa==="acima"?[{...a,id:`mei:${t.ano}:100`,nivel:"critico",icone:"⚠️",titulo:"MEI: limite anual ultrapassado",sub:`${n.brl(t.total-t.limite)} acima. Até ${n.brl(t.tolerancia)} (20%) paga só a diferença do DAS`}]:[{...a,id:`mei:${t.ano}:120`,nivel:"critico",icone:"⛔",titulo:"MEI: acima de 20% do limite",sub:"risco de desenquadramento: fale com um contador"}]}function k(){const t=m().list("categorias").find(a=>a.nome===w);return t?(t.foraEstatisticas||m().upsert("categorias",{id:t.id,foraEstatisticas:!0}),t):m().upsert("categorias",{id:"pad-faturamento-mei",nome:w,icone:"🧾",tipo:"receita",classificacao:"Receitas",orcamentoMensal:0,foraEstatisticas:!0})}const A=t=>String(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().replace(/\s+/g," ").trim(),H=t=>{const a=/(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2})/.exec(String(t||""));return a?Fin.parsers.toNumber(a[1]):null},R=t=>{const a=/(\d{2})\/(\d{2})\/(\d{4})/.exec(String(t||""))||/(\d{4})-(\d{2})-(\d{2})/.exec(String(t||""));return a?a[0].includes("/")?`${a[3]}-${a[2]}-${a[1]}`:`${a[1]}-${a[2]}-${a[3]}`:null};function e(t){const a=new DOMParser().parseFromString(t,"application/xml");if(a.getElementsByTagName("parsererror").length)return null;const i=(b,g=a)=>g.getElementsByTagNameNS("*",b)[0]?.textContent?.trim()||"",s=i("nNFSe"),c=Number(i("vServ")||i("vLiq"));if(!s||!(c>0))return null;const p=a.getElementsByTagNameNS("*","toma")[0],u=a.getElementsByTagNameNS("*","infNFSe")[0];return{numero:s,valor:c,data:R(i("dhEmi")||i("dCompet")||i("dhProc")),cliente:p?i("xNome",p):"",descricao:i("xDescServ"),chave:(/(\d{50})/.exec(u?.getAttribute("Id")||"")||[])[1]||""}}function o(t){const a=(g,y=null)=>{const x=t.filter(f=>g.test(A(f.str))&&(!y||f.page>y.page||f.y>y.y)).sort((f,v)=>f.page-v.page||f.y-v.y)[0];if(!x)return"";const F=t.filter(f=>f.page===x.page&&f.y>x.y+1&&f.y-x.y<28&&Math.abs(f.x-x.x)<18).sort((f,v)=>f.y-v.y)[0];return F?F.str:""},i=t.find(g=>/^TOMADOR/.test(A(g.str))),s=t.map(g=>g.str).join(" "),c=(a(/^NUMERO DA NFS-?E$/)||"").replace(/\D/g,"")||(/NUMERO DA NFS-?E\s*(\d+)/i.exec(A(s))||[])[1]||"",p=H(a(/^VALOR DA OPERACAO/))??H((/VALOR LIQUIDO DA NFS-?E[^0-9]{0,20}([\d.]+,\d{2})/i.exec(A(s))||[])[1]),u=R(a(/^DATA E HORA DA EMISSAO DA NFS-?E$/))||R((/EMISSAO DA NFS-?E\s*(\d{2}\/\d{2}\/\d{4})/i.exec(A(s))||[])[1]),b=i?a(/^NOME \/ NOME EMPRESARIAL$/,i):"";return!c||!(p>0)?null:{numero:c,valor:p,data:u,cliente:b,descricao:a(/^DESCRICAO DO SERVICO$/),chave:(/\b(\d{50})\b/.exec(s)||[])[1]||""}}async function l(t,a){try{if(t.size>8*1024*1024)return{erro:"Arquivo grande demais."};let i=null;if(/\.xml$/i.test(t.name)||/xml/.test(t.type))i=e(await t.text());else{const s=Fin.faturaLeitor;if(!s?.extrair)return{erro:"Leitor indisponível."};i=o(s.normalizarItens(await s.extrair(t,a)))}return i?{nota:i}:{erro:"Não reconheci os dados da nota (número e valor)."}}catch(i){return{erro:i?.message||"Não consegui ler o arquivo."}}}const r=t=>(m().list("lancamentos")||[]).some(a=>a.mei&&(t.chave&&a.mei.chave===t.chave||!t.chave&&a.mei.nf===t.numero&&Math.abs(L(a)-t.valor)<.005));function d({id:t,data:a,valor:i,cliente:s,nf:c,descricao:p,recebido:u,cancelada:b,chave:g,atividade:y}){const x=k(),F=a.slice(0,7);return m().upsert("lancamentos",{...t?{id:t}:{origem:"mei"},tipo:"receita",descricao:p||(s?`NF ${c||""} · ${s}`.replace("  "," "):`NF ${c||""}`.trim()),categoria:x.nome,categoriaIcone:x.icone,valorPrevisto:i,valorPago:u?i:null,status:u?"pago":"aberto",vencimento:a,data:a,dataPagamento:u?a:null,competencia:F,mei:{nf:c||"",cliente:s||"",emissao:a,cancelada:!!b,chave:g||"",atividade:y==="comercio"?"comercio":"servico"}})}return{CAT:w,cfg:h,salvarCfg:z,limiteDoAno:C,analise:j,avisos:W,cartaoHTML:P,proximoDAS:q,lancarDAS:B,lerArquivo:l,jaExiste:r,notasDoAno:D,salvarNota:d,garantirCategoria:k,faixa:O,emissao:T,valorNF:L}})(),Fin.pages.mei=(()=>{const n=Fin.fmt,$=n.esc,m=Fin.mei,w=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],S={ano:Number(n.currentYM().slice(0,4)),mes:n.currentYM()},I={ok:["bg-emerald-500","text-emerald-800","bg-emerald-50","Dentro do limite","Você está bem dentro do limite do ano."],atencao:["bg-amber-500","text-amber-800","bg-amber-50","Atenção: perto do limite","Passou de 80%. Planeje as próximas notas com cuidado."],acima:["bg-orange-500","text-orange-800","bg-orange-50","Limite ultrapassado","Até 20% acima do limite, você paga a diferença do DAS. Fale com um contador."],estouro:["bg-rose-600","text-rose-800","bg-rose-50","Acima de 20% do limite","Risco de desenquadramento do MEI. Procure um contador."]};function h(e,o,l=""){return`
      <div class="bg-white rounded-2xl shadow-sm p-4 min-w-0">
        <div class="text-xs text-slate-500">${e}</div>
        <div class="text-lg font-semibold mt-0.5 truncate tabular-nums">${o}</div>
        ${l?`<div class="text-xs text-slate-500 mt-0.5">${l}</div>`:""}
      </div>`}function z(e){const o=I[e.faixa],l=Math.max(e.total,e.limite*1.2)*1.02,r=d=>`${Math.min(100,d/l*100).toFixed(1)}%`;return`
      <section class="bg-white rounded-2xl shadow-sm p-5">
        <div class="flex items-baseline justify-between gap-3 flex-wrap">
          <div><div class="text-xs text-slate-500">Faturado em ${e.ano}</div>
            <div class="text-3xl font-semibold tabular-nums">${n.brl(e.total)}</div></div>
          <div class="text-right"><div class="text-xs text-slate-500">Limite${e.c.abertura&&e.c.abertura.slice(0,4)===String(e.ano)?" proporcional":" anual"}</div>
            <div class="text-lg font-medium tabular-nums">${n.brl(e.limite)}</div></div>
        </div>
        <div class="relative mt-4 h-4 rounded-full bg-slate-100 overflow-visible" role="meter" aria-valuemin="0" aria-valuemax="${Math.round(e.limite)}" aria-valuenow="${Math.round(e.total)}" aria-label="Faturamento do ano em relação ao limite">
          <div class="h-full rounded-full ${o[0]}" style="width:${r(e.total)}"></div>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-400" style="left:${r(e.limite*.8)}" title="80%"></span>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-slate-700" style="left:${r(e.limite)}" title="Limite"></span>
          <span class="absolute -top-1 -bottom-1 w-0.5 bg-rose-400" style="left:${r(e.limite*1.2)}" title="+20%"></span>
        </div>
        <div class="relative h-4 text-[10px] text-slate-500 mt-1">
          <span class="absolute -translate-x-1/2" style="left:${r(e.limite*.8)}">80%</span>
          <span class="absolute -translate-x-1/2 font-semibold text-slate-700" style="left:${r(e.limite)}">limite</span>
          <span class="absolute -translate-x-1/2" style="left:${r(e.limite*1.2)}">+20%</span>
        </div>
        <div class="mt-3 rounded-xl px-3 py-2.5 ${o[2]} ${o[1]}">
          <div class="text-sm font-semibold">${o[3]} · ${Math.round(e.pct*100)}% usado</div>
          <div class="text-sm">${o[4]}</div>
        </div>
      </section>`}function C(e){const o=e.ano===Number(n.currentYM().slice(0,4)),l=[];return e.falta>0&&o&&e.restantes>0&&l.push(`Para ficar dentro do limite, dá para faturar em média <b>${n.brl(e.folga)}/mês</b> até dezembro (${e.restantes} ${e.restantes===1?"mês":"meses"}).`),e.falta>0&&!o&&l.push(`Sobraram ${n.brl(e.falta)} do limite deste ano.`),e.cruza?l.push(`No ritmo atual (${n.brl(e.media)}/mês), você chega ao limite em <b>${n.monthLong(e.cruza)}</b>.`):o&&e.projecao>e.limite&&e.total<e.limite&&l.push("No ritmo atual, o ano termina acima do limite."),!l.length&&e.falta<=0&&l.push(`Passou ${n.brl(e.total-e.limite)} do limite. A tolerância de 20% vai até ${n.brl(e.tolerancia)}.`),`
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        ${h("Falta para o limite",n.brl(e.falta),e.falta>0?`${Math.round((1-e.pct)*100)}% livre`:"limite atingido")}
        ${h("Média por mês",n.brl(e.media),`${e.decorridos} ${e.decorridos===1?"mês":"meses"} no ano`)}
        ${h("Projeção do ano",n.brl(e.projecao),o?"se o ritmo continuar":"ano fechado")}
        ${h("Notas no ano",String(e.notas.length),e.notas.length?`maior: ${n.brl(Math.max(...e.notas.map(m.valorNF)))}`:"")}
      </div>
      ${l.length?`<div class="bg-white rounded-2xl shadow-sm p-4 text-sm text-slate-700 space-y-1.5">${l.map(r=>`<p>${r}</p>`).join("")}</div>`:""}`}function V(e){return`
      <section class="bg-white rounded-2xl shadow-sm p-4" aria-label="Simulador de nova nota">
        <h2 class="font-semibold">E se eu emitir uma nota de…?</h2>
        <p class="text-xs text-slate-500">Simule antes de emitir: veja onde você ficaria em relação ao limite.</p>
        <label class="field mt-2"><span>Valor da nota (R$)</span>
          <input data-sim class="input tabular-nums" inputmode="decimal" placeholder="Ex.: 3.500,00" /></label>
        <p data-sim-res class="text-sm mt-2 text-slate-600" aria-live="polite"></p>
      </section>`}function D(e){const i=n.currentYM(),s=Number(i.slice(0,4))===e.ano?Number(i.slice(5,7)):Number(i.slice(0,4))>e.ano?12:0,c=Math.max(e.limite*1.25,e.projecao,e.total)*1.03,p=v=>6+v*588/11,u=v=>12+138*(1-v/c);let b=0;const g=e.porMes.map((v,N)=>(b+=v,[p(N),u(b),b,N])).filter(v=>v[3]<s),y=g.map((v,N)=>`${N?"L":"M"}${v[0].toFixed(1)},${v[1].toFixed(1)}`).join(" "),x=g[g.length-1],F=x&&s<12&&e.media>0?`M${x[0].toFixed(1)},${x[1].toFixed(1)} L${p(11).toFixed(1)},${u(e.total+e.media*(12-s)).toFixed(1)}`:"",f=e.projecao>e.limite;return`
      <svg viewBox="0 0 600 170" class="w-full mt-2" role="img" aria-label="Faturamento acumulado do ano em relação ao limite">
        <rect x="6" y="${u(e.limite*1.2).toFixed(1)}" width="588" height="${(u(e.limite)-u(e.limite*1.2)).toFixed(1)}" fill="#fecdd3" opacity=".35"/>
        <line x1="6" x2="594" y1="${u(e.limite).toFixed(1)}" y2="${u(e.limite).toFixed(1)}" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/>
        <line x1="6" x2="594" y1="${u(e.limite*.8).toFixed(1)}" y2="${u(e.limite*.8).toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 4"/>
        <text x="594" y="${(u(e.limite)-4).toFixed(1)}" text-anchor="end" font-size="10" fill="#334155">limite ${n.brl(e.limite)}</text>
        <text x="594" y="${(u(e.limite*1.2)+10).toFixed(1)}" text-anchor="end" font-size="9" fill="#be123c">+20%</text>
        ${F?`<path d="${F}" fill="none" stroke="${f?"#e11d48":"#2a78d6"}" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/>`:""}
        ${y?`<path d="${y}" fill="none" stroke="#2a78d6" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`:""}
        ${x?`<circle cx="${x[0].toFixed(1)}" cy="${x[1].toFixed(1)}" r="4" fill="#2a78d6"/>`:""}
        ${w.map((v,N)=>`<text x="${p(N).toFixed(1)}" y="165" text-anchor="middle" font-size="9" fill="#64748b">${v}</text>`).join("")}
      </svg>
      <p class="text-xs text-slate-500">Linha azul = acumulado do ano${F?" · tracejado = se o ritmo atual continuar":""}.</p>`}function T(e){const o=Math.max(...e.porMes,1),l=n.currentYM();let r=0;return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <h2 class="font-semibold">Mês a mês</h2>
        <div class="mt-3 flex items-end gap-1.5 h-32" role="img" aria-label="Faturamento por mês">
          ${e.porMes.map((d,t)=>{r+=d;const s=`${e.ano}-${String(t+1).padStart(2,"0")}`>l?"bg-slate-100":r>e.limite?"bg-rose-500":r>=e.limite*.8?"bg-amber-500":"bg-prim-500";return`<div class="flex-1 min-w-0 flex flex-col items-center justify-end h-full">
              <div class="text-[10px] text-slate-500 tabular-nums h-3.5 truncate max-w-full">${d?Math.round(d/100)/10+"k":""}</div>
              <div class="w-full rounded-t ${s}" style="height:${Math.max(d?4:2,d/o*84)}%" title="${w[t]}: ${n.brl(d)} · acumulado ${n.brl(r)}"></div>
              <div class="text-[10px] text-slate-500 mt-1">${w[t]}</div></div>`}).join("")}
        </div>
        <p class="text-xs text-slate-500 mt-1">Barras em âmbar: meses em que o acumulado já passava de 80% do limite.</p>
        <h3 class="font-semibold mt-4">Acumulado × limite</h3>
        ${D(e)}
      </section>`}function L(e){if(!e.ranking.length)return"";const o=e.ranking[0],l=e.ranking.length>1&&o.pct>.5;return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <h2 class="font-semibold">Quem mais fatura</h2>
        <ul class="mt-2 space-y-2">
          ${e.ranking.slice(0,5).map(r=>`
            <li><div class="flex justify-between text-sm gap-2"><span class="truncate">${$(r.nome)}</span><span class="tabular-nums text-slate-600">${n.brl(r.v)} · ${Math.round(r.pct*100)}%</span></div>
              <div class="h-1.5 rounded-full bg-slate-100 mt-1"><div class="h-full rounded-full bg-prim-500" style="width:${Math.round(r.pct*100)}%"></div></div></li>`).join("")}
        </ul>
        ${l?`<p class="text-xs text-amber-800 bg-amber-50 rounded-lg px-3 py-2 mt-3">Mais da metade do faturamento vem de um só cliente (${$(o.nome)}). Vale ficar de olho na dependência.</p>`:""}
      </section>`}function O(e){const o=m.proximoDAS(),l=o.dias===0?"vence hoje":o.dias===1?"vence amanhã":`vence em ${o.dias} dias`,r=o.pago?'<span class="pill bg-emerald-50 text-emerald-800">✓ Pago</span>':o.l?'<span class="pill bg-amber-50 text-amber-800">Lançado · a pagar</span>':"";return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-start gap-3">
          <div class="flex-1 min-w-0"><h2 class="font-semibold">DAS de ${n.monthLong(o.competencia)} ${r}</h2>
            <p class="text-sm text-slate-600">Vencimento: <b>${n.date(o.venc)}</b>${o.pago?"":` · ${l}`}${e.c.das?` · ${n.brl(e.c.das)}`:""}</p>
            ${e.c.das?"":'<p class="text-xs text-slate-500">Informe o valor do DAS em “Ajustes” para lançar a conta e receber o lembrete.</p>'}</div>
          ${e.c.das&&!o.pago?`<div class="flex flex-col gap-1.5 shrink-0">
            ${o.l?"":`<button data-das="${o.venc}" class="btn btn-ghost !py-1.5 text-sm">Lançar conta</button>`}
            <button data-das-pago="${o.venc}" class="btn btn-primary !py-1.5 text-sm">Já paguei</button></div>`:""}
        </div>
      </section>`}function j(e){return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-center gap-2"><h2 class="font-semibold flex-1">Notas emitidas em ${e.ano}</h2>
          ${e.notas.length?'<button data-csv class="text-xs text-prim-700 font-medium hover:underline">Baixar planilha</button>':""}</div>
        ${e.notas.length?`<ul class="divide-y divide-slate-100 mt-1">
          ${e.notas.map(o=>`
            <li><button data-editar="${$(o.id)}" class="w-full text-left py-2.5 flex items-center gap-3 hover:bg-slate-50 rounded-lg px-1">
              <span class="text-xs text-slate-500 w-12 shrink-0 tabular-nums">${n.date(m.emissao(o)).slice(0,5)}</span>
              <span class="flex-1 min-w-0"><span class="block text-sm truncate">${$(o.mei.cliente||"Sem cliente")}</span>
                <span class="block text-xs text-slate-500 truncate">${o.mei.nf?`NF ${$(o.mei.nf)}`:"sem nº"}${o.status==="pago"?" · recebida":" · a receber"}</span></span>
              <span class="text-sm font-medium tabular-nums">${n.brl(m.valorNF(o))}</span></button></li>`).join("")}
        </ul>`:'<p class="text-sm text-slate-500 mt-2">Nenhuma nota ainda. Toque em “Registrar nota” quando emitir a primeira.</p>'}
      </section>`}function q(e){const o=S.mes,l=e.notas.filter(t=>String(m.emissao(t)).startsWith(o)),r=l.reduce((t,a)=>t+m.valorNF(a),0),d=l.filter(t=>t.mei.nf).reduce((t,a)=>t+m.valorNF(a),0);return{ym:o,doMes:l,tot:r,com:d,sem:r-d}}function B(e){const o=q(e);return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <div class="flex items-center gap-2"><h2 class="font-semibold flex-1">Relatório mensal de receitas</h2>
          <input type="month" data-mes value="${S.mes}" class="input !py-1 !w-auto text-sm" aria-label="Mês do relatório" /></div>
        <p class="text-sm text-slate-600 mt-2">Receita bruta de serviços em ${n.monthLong(o.ym)}: <b>${n.brl(o.tot)}</b>
          <span class="text-slate-500">(com nota ${n.brl(o.com)} · sem nº de nota ${n.brl(o.sem)})</span></p>
        <button data-copiar class="btn btn-ghost !py-2 mt-2">Copiar resumo do mês</button>
      </section>`}function P(e){const l=(r=>e.notas.filter(r).reduce((d,t)=>d+m.valorNF(t),0))(r=>r.mei.atividade==="comercio");return{total:e.total,servicos:e.total-l,comercio:l,qtd:e.notas.length}}function W(e){if(!e.notas.length)return"";const o=P(e);return`
      <section class="bg-white rounded-2xl shadow-sm p-4">
        <h2 class="font-semibold">Resumo para a declaração anual (DASN-SIMEI)</h2>
        <p class="text-xs text-slate-500">Dados de ${e.ano} para preencher no Portal do Empreendedor. Pelo que se sabe, o prazo é 31 de maio do ano seguinte: confira no portal.</p>
        <dl class="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm mt-3">
          <dt class="text-slate-500">Receita bruta total</dt><dd class="text-right font-semibold tabular-nums">${n.brl(o.total)}</dd>
          <dt class="text-slate-500">Comércio e indústria</dt><dd class="text-right tabular-nums">${n.brl(o.comercio)}</dd>
          <dt class="text-slate-500">Prestação de serviços</dt><dd class="text-right tabular-nums">${n.brl(o.servicos)}</dd>
          <dt class="text-slate-500">Notas no ano</dt><dd class="text-right tabular-nums">${o.qtd}</dd>
          <dt class="text-slate-500">Limite do ano</dt><dd class="text-right tabular-nums">${n.brl(e.limite)} ${e.total>e.limite?'<span class="text-rose-700">(ultrapassado)</span>':""}</dd>
        </dl>
        <p class="text-xs text-slate-500 mt-2">Lembre de informar também se teve funcionário contratado. Receitas sem nota fiscal precisam ser registradas aqui como notas para entrar no total.</p>
        <button data-copiar-ano class="btn btn-ghost !py-2 mt-2">Copiar resumo do ano</button>
      </section>`}async function Y(e){const o=[...e].slice(0,60),l=Fin.ui.openModal(`
      <div class="p-5 space-y-3">
        <div class="flex items-center gap-3"><h2 class="font-semibold text-lg flex-1">Ler notas</h2>
          <button type="button" data-fechar class="icon-btn" aria-label="Fechar">✕</button></div>
        <p data-prog class="text-sm text-slate-600">Lendo ${o.length} arquivo${o.length>1?"s":""}… Tudo acontece no seu aparelho.</p>
        <div data-corpo></div>
      </div>`,"Ler notas");l.querySelector("[data-fechar]").addEventListener("click",()=>Fin.ui.closeModal());const r=[];for(let s=0;s<o.length;s++){l.querySelector("[data-prog]").textContent=`Lendo ${s+1} de ${o.length}: ${o[s].name}`;const c=await m.lerArquivo(o[s],p=>{const u=l.querySelector("[data-prog]");u&&(u.textContent=`${s+1} de ${o.length}: ${p}`)});r.push({arquivo:o[s].name,...c})}const d=new Set;for(const s of r){if(!s.nota)continue;const c=s.nota.chave||`${s.nota.numero}|${s.nota.valor}`;s.repetida=d.has(c)||m.jaExiste(s.nota),d.add(c),s.ok=!s.repetida&&!!s.nota.data}l.querySelector("[data-prog]").remove();const t=(s,c)=>s.nota?`<li class="py-2.5"><label class="flex items-start gap-3 ${s.repetida||!s.nota.data?"opacity-60":"cursor-pointer"}">
          <input type="checkbox" data-nota="${c}" class="accent-prim-600 w-4 h-4 mt-1" ${s.ok?"checked":""} ${s.repetida||!s.nota.data?"disabled":""} />
          <span class="flex-1 min-w-0"><span class="flex justify-between gap-2 text-sm"><span class="truncate">${$(s.nota.cliente||"Cliente não lido")}</span><b class="tabular-nums">${n.brl(s.nota.valor)}</b></span>
            <span class="block text-xs text-slate-500">NF ${$(s.nota.numero)} · ${s.nota.data?n.date(s.nota.data):"data não lida"}${s.repetida?" · já registrada":""}</span></span></label></li>`:`<li class="py-2.5 text-sm"><span class="text-rose-700">✕</span> <span class="truncate">${$(s.arquivo)}</span><div class="text-xs text-slate-500">${$(s.erro)}</div></li>`,a=r.filter(s=>s.ok).length;l.querySelector("[data-corpo]").innerHTML=`
      <ul class="divide-y divide-slate-100 max-h-[50vh] overflow-y-auto">${r.map(t).join("")}</ul>
      <label class="flex items-center gap-3 bg-slate-50 rounded-xl p-3 cursor-pointer text-sm mt-3"><input type="checkbox" data-recebidas class="accent-prim-600 w-4 h-4" checked /> Já recebi estes valores</label>
      <p class="text-xs text-slate-500 mt-2">Confira os dados antes de importar. O que não foi lido com certeza fica de fora.</p>
      <button data-importar class="btn btn-primary w-full mt-3" ${a?"":"disabled"}>Importar ${a} nota${a===1?"":"s"}</button>`;const i=()=>{const s=l.querySelectorAll("[data-nota]:checked").length,c=l.querySelector("[data-importar]");c.disabled=!s,c.textContent=`Importar ${s} nota${s===1?"":"s"}`};l.addEventListener("change",s=>{s.target.matches("[data-nota]")&&i()}),l.querySelector("[data-importar]").addEventListener("click",()=>{const s=l.querySelector("[data-recebidas]").checked;let c=0;l.querySelectorAll("[data-nota]:checked").forEach(u=>{const b=r[Number(u.dataset.nota)].nota;m.salvarNota({data:b.data,valor:b.valor,cliente:b.cliente,nf:b.numero,descricao:b.descricao?b.descricao.slice(0,80):"",recebido:s,chave:b.chave,atividade:"servico"}),c++});const p=r.filter(u=>u.nota?.data).map(u=>Number(u.nota.data.slice(0,4)));p.length&&(S.ano=Math.max(...p)),Fin.ui.closeModal(),Fin.ui.toast(`${c} nota${c===1?"":"s"} importada${c===1?"":"s"}.`),Fin.router.refresh()})}function k(e){const o=n.todayISO(),l=e?.mei||{},r=Fin.ui.openModal(`
      <form class="p-5 space-y-3" novalidate>
        <div class="flex items-center gap-3"><h2 class="font-semibold text-lg flex-1">${e?"Editar nota":"Registrar nota"}</h2>
          <button type="button" data-fechar class="icon-btn" aria-label="Fechar">✕</button></div>
        <div class="grid grid-cols-2 gap-3">
          <label class="field"><span>Data de emissão</span><input name="data" type="date" class="input" value="${$(e?m.emissao(e):o)}" /></label>
          <label class="field"><span>Valor (R$) *</span><input name="valor" class="input tabular-nums" inputmode="decimal" value="${e?n.decimalInput(m.valorNF(e)):""}" placeholder="0,00" /></label>
        </div>
        <label class="field"><span>Cliente</span><input name="cliente" class="input" maxlength="60" value="${$(l.cliente||"")}" list="mei-clientes" placeholder="Quem contratou" />
          <datalist id="mei-clientes">${m.analise(S.ano).ranking.map(i=>`<option value="${$(i.nome)}"></option>`).join("")}</datalist></label>
        <div class="grid grid-cols-2 gap-3">
          <label class="field"><span>Nº da nota</span><input name="nf" class="input" maxlength="20" value="${$(l.nf||"")}" /></label>
          <label class="field"><span>Serviço</span><input name="descricao" class="input" maxlength="80" value="${$(e&&e.descricao&&!/^NF /.test(e.descricao)?e.descricao:"")}" placeholder="Opcional" /></label>
        </div>
        <label class="field"><span>Tipo de atividade</span>
          <select name="atividade" class="input"><option value="servico" ${l.atividade!=="comercio"?"selected":""}>Prestação de serviços</option><option value="comercio" ${l.atividade==="comercio"?"selected":""}>Comércio e indústria</option></select></label>
        <label class="flex items-center gap-3 bg-slate-50 rounded-xl p-3 cursor-pointer text-sm">
          <input type="checkbox" name="recebido" class="accent-prim-600 w-4 h-4" ${!e||e.status==="pago"?"checked":""} /> Já recebi este valor</label>
        <p class="text-xs text-slate-500">A nota fica em Lançamentos, na categoria “${m.CAT}”, fora das estatísticas da sua renda pessoal.</p>
        <p data-erro class="text-sm text-rose-700 hidden" role="alert"></p>
        <div class="flex gap-2 pt-1">
          ${e?'<button type="button" data-excluir class="btn btn-ghost text-rose-700">Excluir</button><button type="button" data-cancelar class="btn btn-ghost">Cancelada</button>':""}
          <button class="btn btn-primary flex-1">Salvar</button></div>
      </form>`,"Nota fiscal"),d=r.querySelector("form"),t=i=>{const s=r.querySelector("[data-erro]");s.textContent=i,s.classList.toggle("hidden",!i)},a=i=>{Fin.ui.closeModal(),Fin.ui.toast(i),Fin.router.refresh()};r.querySelector("[data-fechar]").addEventListener("click",()=>Fin.ui.closeModal()),d.addEventListener("submit",i=>{i.preventDefault();const s=Fin.calculo?.ehConta(d.valor.value)?Fin.calculo.avaliar(d.valor.value):Fin.parsers.toNumber(d.valor.value);if(!(s>0))return t("Informe o valor da nota.");if(!d.data.value)return t("Informe a data de emissão.");m.salvarNota({id:e?.id,data:d.data.value,valor:s,cliente:d.cliente.value.trim(),nf:d.nf.value.trim(),descricao:d.descricao.value.trim(),recebido:d.recebido.checked,chave:l.chave||"",atividade:d.atividade.value}),S.ano=Number(d.data.value.slice(0,4)),a(e?"Nota atualizada.":"Nota registrada.")}),r.querySelector("[data-excluir]")?.addEventListener("click",async()=>{await Fin.ui.confirmar({titulo:"Excluir esta nota?",intro:"Ela some do faturamento e dos Lançamentos.",botao:"Excluir"})&&(Fin.storage.remove("lancamentos",e.id),a("Nota excluída."))}),r.querySelector("[data-cancelar]")?.addEventListener("click",()=>{Fin.storage.upsert("lancamentos",{id:e.id,mei:{...e.mei,cancelada:!0}}),a("Nota marcada como cancelada: não conta mais no limite.")})}function A(){const e=m.cfg(),o=Fin.ui.openModal(`
      <form class="p-5 space-y-3" novalidate>
        <div class="flex items-center gap-3"><h2 class="font-semibold text-lg flex-1">Ajustes do MEI</h2>
          <button type="button" data-fechar class="icon-btn" aria-label="Fechar">✕</button></div>
        <label class="field"><span>Limite anual (R$)</span><input name="limite" class="input tabular-nums" inputmode="decimal" value="${n.decimalInput(e.limite)}" />
          <small class="text-slate-500">Confira o valor vigente no Portal do Empreendedor: a regra pode mudar.</small></label>
        <label class="field"><span>Data de abertura do MEI</span><input name="abertura" type="date" class="input" value="${$(e.abertura)}" />
          <small class="text-slate-500">Se abriu neste ano, o limite vira proporcional aos meses de atividade.</small></label>
        <label class="field"><span>Valor do DAS mensal (R$)</span><input name="das" class="input tabular-nums" inputmode="decimal" value="${e.das?n.decimalInput(e.das):""}" placeholder="Opcional" /></label>
        <button class="btn btn-primary w-full">Salvar</button>
      </form>`,"Ajustes do MEI");o.querySelector("[data-fechar]").addEventListener("click",()=>Fin.ui.closeModal()),o.querySelector("form").addEventListener("submit",l=>{l.preventDefault();const r=l.target,d=Fin.parsers.toNumber(r.limite.value);d>0&&(m.salvarCfg({limite:d,abertura:r.abertura.value||"",das:Fin.parsers.toNumber(r.das.value)||0}),Fin.ui.closeModal(),Fin.router.refresh())})}function H(e){const l="\uFEFF"+[["Data","Cliente","Nº da nota","Valor","Recebida"],...e.notas.slice().reverse().map(t=>[m.emissao(t),t.mei.cliente,t.mei.nf,String(m.valorNF(t)).replace(".",","),t.status==="pago"?"sim":"não"])].map(t=>t.map(a=>`"${String(a??"").replace(/"/g,'""')}"`).join(";")).join(`\r
`),r=URL.createObjectURL(new Blob([l],{type:"text/csv;charset=utf-8"})),d=Object.assign(document.createElement("a"),{href:r,download:`faturamento-mei-${e.ano}.csv`});document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(r),2e3)}function R(e){if(!Fin.plano.pode("mei")){e.innerHTML=Fin.plano.bloqueioHTML("mei");return}const o=m.analise(S.ano),l=[...new Set([Number(n.currentYM().slice(0,4)),...Fin.storage.list("lancamentos").filter(t=>t.mei).map(t=>Number(String(m.emissao(t)).slice(0,4)))])].sort((t,a)=>a-t);e.innerHTML=`
      <div class="max-w-3xl mx-auto space-y-4">
        <div class="flex items-center gap-2 flex-wrap">
          <select data-ano class="input !py-1.5 !w-auto" aria-label="Ano">${l.map(t=>`<option ${t===S.ano?"selected":""}>${t}</option>`).join("")}</select>
          <span class="flex-1"></span>
          <button data-ajustes class="btn btn-ghost !py-2">Ajustes</button>
          <button data-ler class="btn btn-ghost !py-2" title="Ler notas em XML, PDF ou foto">Ler notas</button>
          <input type="file" data-arquivos class="hidden" multiple accept=".xml,.pdf,image/*,application/pdf,text/xml,application/xml" />
          <button data-nova class="btn btn-primary !py-2">＋ Registrar nota</button>
        </div>
        ${z(o)}
        ${C(o)}
        ${V(o)}
        ${T(o)}
        ${L(o)}
        ${j(o)}
        ${B(o)}
        ${W(o)}
        ${O(o)}
        <p class="text-xs text-slate-500 px-1">O Valoris não emite nota fiscal nem substitui o contador: ele registra o que você emitiu no portal e avisa antes de o limite chegar. Confira sempre as regras vigentes no Portal do Empreendedor.</p>
      </div>`;const r=t=>e.querySelector(t);r("[data-nova]").addEventListener("click",()=>k()),r("[data-ajustes]").addEventListener("click",A),r("[data-ler]").addEventListener("click",()=>r("[data-arquivos]").click()),r("[data-arquivos]").addEventListener("change",t=>{t.target.files.length&&Y(t.target.files),t.target.value=""}),r("[data-copiar-ano]")?.addEventListener("click",async()=>{const t=P(o),a=`Resumo MEI ${o.ano} (DASN-SIMEI)
Receita bruta total: ${n.brl(t.total)}
Comércio e indústria: ${n.brl(t.comercio)}
Prestação de serviços: ${n.brl(t.servicos)}
Notas no ano: ${t.qtd}`;try{await navigator.clipboard.writeText(a),Fin.ui.toast("Resumo copiado.")}catch{Fin.ui.toast("Não foi possível copiar neste aparelho.","erro")}}),r("[data-ano]").addEventListener("change",t=>{S.ano=Number(t.target.value),Fin.router.refresh()}),e.querySelectorAll("[data-editar]").forEach(t=>t.addEventListener("click",()=>k(Fin.storage.list("lancamentos").find(a=>a.id===t.dataset.editar)))),r("[data-csv]")?.addEventListener("click",()=>H(o)),r("[data-mes]")?.addEventListener("change",t=>{t.target.value&&(S.mes=t.target.value,Fin.router.refresh())}),r("[data-copiar]")?.addEventListener("click",async()=>{const t=q(o),a=`Faturamento MEI — ${n.monthLong(t.ym)}
Receita bruta de serviços: ${n.brl(t.tot)}
Com nota fiscal: ${n.brl(t.com)}
Sem nº de nota: ${n.brl(t.sem)}
${t.doMes.slice().reverse().map(i=>`${n.date(m.emissao(i))} · ${i.mei.cliente||"—"} · NF ${i.mei.nf||"—"} · ${n.brl(m.valorNF(i))}`).join(`
`)}`;try{await navigator.clipboard.writeText(a),Fin.ui.toast("Resumo copiado.")}catch{Fin.ui.toast("Não foi possível copiar neste aparelho.","erro")}}),r("[data-das]")?.addEventListener("click",t=>{m.lancarDAS(t.currentTarget.dataset.das,!1),Fin.ui.toast("DAS lançado como conta a pagar."),Fin.router.refresh()}),r("[data-das-pago]")?.addEventListener("click",t=>{m.lancarDAS(t.currentTarget.dataset.dasPago,!0),Fin.ui.toast("DAS marcado como pago."),Fin.router.refresh()});const d=r("[data-sim]");d?.addEventListener("input",()=>{const t=Fin.calculo?.ehConta(d.value)?Fin.calculo.avaliar(d.value):Fin.parsers.toNumber(d.value),a=r("[data-sim-res]");if(!(t>0)){a.textContent="";return}const i=o.total+t,s=i/o.limite,c=m.faixa(s);a.innerHTML=`Você ficaria em <b>${n.brl(i)}</b> (${Math.round(s*100)}% do limite). <span class="font-semibold ${I[c][1]}">${I[c][3]}</span>${c==="ok"||c==="atencao"?` — sobrariam ${n.brl(Math.max(0,o.limite-i))}.`:"."}`})}return{title:"Faturamento MEI",render:R}})();
