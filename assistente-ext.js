/* Assistente Assertiva - LinkedIn. Nunca envia mensagens: só escreve para você conferir. */
'use strict';
function assertivaRun(__modo){
var ID='assertiva-li-box';
var old=document.getElementById(ID);if(old)old.remove();
var COOPS=["Confederação Sicredi","Central Sicredi Brasil Central","Central Sicredi Centro Norte","Central Sicredi Nordeste","Central Sicredi PR/SP/RJ","Central Sicredi Sul/Sudeste","Sicredi Campo Grande MS/GO","Sicredi Celeiro Centro Oeste","Sicredi Centro-Sul MS/BA","Sicredi Cerrado GO","Sicredi União MS/TO e Oeste da BA","Sicredi Celeiro Centro Norte","Sicredi Grandes Rios e Biomas","Sicredi Integração MT/AP/PA","Sicredi Ouro Verde MT/PA","Sicredi Sudoeste Araxingu","Sicredi Univales MT/RO","Sicredi Alto Sertão Paraibano","Sicredi Centro Pernambucana PE","Sicredi Cooperjuris","Sicredi Evolução","Sicredi Expansão","Sicredi Integração Bahia","Sicredi Lençóis MA","Sicredi Nativa PE/BA","Sicredi Recife","Sicredi Rio Grande do Norte","Sicredi Serigy SE/BA","Sicredi Sul do Maranhão","Sicredi Veredas","Sicredi Agroempresarial PR/SP","Sicredi Aliança PR/SP","Sicredi Alta Noroeste SP","Sicredi Bandeirantes SP","Sicredi Campos Gerais e Grande Curitiba PR/SP","Sicredi Centro Oeste Paulista","Sicredi Centro Sul PR/SC/RJ","Sicredi Credenoreg PR","Sicredi Credjuris","Sicredi Dexis","Sicredi Empreendedores PR","Sicredi Fronteiras PR/SC/SP","Sicredi Grandes Lagos PR/SP","Sicredi Iguaçu PR/SC e Região Metropolitana de Campinas/SP","Sicredi Integração PR/SC","Sicredi Medicred PR","Sicredi Morada do Sol SP","Sicredi Noroeste SP","Sicredi Norte Sul","Sicredi Nossa Terra PR/SP","Sicredi Novos Horizontes PR/SP/RJ","Sicredi Paranapanema Serrana PR/SP/RJ","Sicredi Planalto das Águas PR/SP","Sicredi Progresso PR/SP","Sicredi Rio Paraná","Sicredi Rio RJ","Sicredi Soma","Sicredi Vale do Piquiri ABCD PR/SP","Sicredi Valor Sustentável PR/SP","Sicredi Vanguarda PR/SP/RJ","Sicredi Ajuris RS","Sicredi Aliança","Sicredi Altos da Serra RS/SC","Sicredi Botucaraí RS/MG","Sicredi Caminho das Águas RS","Sicredi Centro Serra RS","Sicredi Conexão","Sicredi Confiança","Sicredi Cooabcred RS","Sicredi Cooperação","Sicredi das Culturas RS/MG","Sicredi Educação RS","Sicredi Essência","Sicredi Gerações RS/MG","Sicredi Ibiraiaras RS/MG","Sicredi Integração de Estados RS/SC/MG","Sicredi Integração RS/MG","Sicredi Interestados","Sicredi Liberdade","Sicredi MP RS","Sicredi Norte SC","Sicredi Origens RS","Sicredi Ouro Branco RS/MG","Sicredi Pioneira RS","Sicredi Planalto RS/MG","Sicredi Pol RS/SC","Sicredi Raízes RS/SC/MG","Sicredi Região Centro RS/MG","Sicredi Região da Produção RS/SC/MG","Sicredi Região dos Vales RS","Sicredi Rota das Terras","Sicredi Sementes do Sul","Sicredi Serrana","Sicredi Sul Minas RS/MG","Sicredi Sul SC","Sicredi Tradição RS","Sicredi Uniao RS/ES","Sicredi Uniestados","Sicredi Vale do Jaguari e Zona da Mata RS/MG","Sicredi Vale do Rio Pardo RS","Sicredi Vale Litoral SC","Sicredi Planalto Central"];
var DIAS=['no domingo','na segunda','na terça','na quarta','na quinta','na sexta','no sábado'];
var MES={jan:0,fev:1,mar:2,abr:3,mai:4,jun:5,jul:6,ago:7,set:8,out:9,nov:10,dez:11};
var SEM={domingo:0,segunda:1,'terça':2,terca:2,quarta:3,quinta:4,sexta:5,'sábado':6,sabado:6,dom:0,seg:1,ter:2,qua:3,qui:4,sex:5,'sáb':6,sab:6};
var M1_MARK=/Obrigado pelo aceite/i, M2_MARK=/faça muito sentido pra gente como parceira/i;

function msg1(nome,cargo,coop){return 'Olá '+nome+', tudo bem? Obrigado pelo aceite\n\nVi que você é '+cargo+' na '+coop+' e quis entrar em contato por entender que pode ter fit com o que trabalhamos por aqui. \n\nSou sócio-fundador da Assertiva Recuperação de Crédito. Atuamos na recuperação de carteiras para instituições financeiras e empresas que trabalham com crédito e recebíveis, assumindo a operação de cobrança para que o time interno possa focar no negócio principal.\n\nJá temos experiências com cooperativas Sicredi. E em uma das operações, conseguimos mais que dobrar a recuperação de uma carteira.\n\nAchei que poderia fazer sentido conversarmos para entender como vocês trabalham essa frente hoje e se existe alguma oportunidade em que a Assertiva possa contribuir. O que acha?'}
function msg2(nome,dia,coop){return 'Olá '+nome+', tudo bem?\n\nEnviei essa primeira mensagem para você '+dia+' por acreditar que a '+coop+' faça muito sentido pra gente como parceira.\n\nCaso queria dar uma olhada no nosso site, é esse: https://assertivarc.com.br\nTambém posso te passar nossa apresentação se fizer sentido pra você.\n\nMas se caso entenda que não faz sentido pra vocês hoje, só me avisar que seguimos apenas conectados por aqui.\n\nAcha que faz sentido conversarmos melhor sobre?'}

function vis(el){if(!el)return false;var r=el.getBoundingClientRect();return r.width>0&&r.height>0}
function all(sel,root){return Array.prototype.slice.call((root||document).querySelectorAll(sel))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function primeiro(n){n=String(n||'').replace(/\(.*?\)/g,'').replace(/[^\p{L}\s'-]/gu,' ').trim().split(/\s+/)[0]||'';return n?n.charAt(0).toUpperCase()+n.slice(1).toLowerCase():''}

/* ---------- caixa de mensagem ativa (tela de mensagens ou janelinha) ---------- */
function editores(){return all('.msg-form__contenteditable,[contenteditable="true"][role="textbox"]').filter(vis)}
function threadDe(ed){return ed.closest('.msg-overlay-conversation-bubble,.msg-convo-wrapper,.scaffold-layout__detail,.msg-thread,[class*="conversation-bubble"]')||document}
function textoDe(el){return (el.innerText||el.textContent||'').replace(/ /g,' ').trim()}
function editorVazio(ed){return !textoDe(ed)}
function inserir(ed,txt){
  ed.focus();
  var ok=false;
  try{var dt=new DataTransfer();dt.setData('text/plain',txt);
    var ev=new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true});ed.dispatchEvent(ev);
    ok=textoDe(ed).replace(/\s+/g,' ').indexOf(txt.slice(0,30).replace(/\s+/g,' '))>=0}catch(e){}
  if(!ok&&textoDe(ed)){document.execCommand('selectAll');document.execCommand('delete')}
  if(!ok){var linhas=txt.split('\n');
    for(var i=0;i<linhas.length;i++){if(i)document.execCommand('insertLineBreak')||document.execCommand('insertParagraph');if(linhas[i])document.execCommand('insertText',false,linhas[i])}
    ok=textoDe(ed).replace(/\s+/g,' ').indexOf(txt.slice(0,30).replace(/\s+/g,' '))>=0}
  ed.dispatchEvent(new Event('input',{bubbles:true}));
  return ok}

/* ---------- nome do contato na conversa ---------- */
function cartao1grau(th){ // tela "Mensagem nova": "Nome · 1º" e o título logo abaixo
  var L=textoDe(th===document?document.body:th).split('\n').map(function(x){return x.trim()}).filter(Boolean);
  for(var i=0;i<L.length;i++){var m=/^(.+?)\s*[·•]\s*1º/.exec(L[i]);if(m)return {nome:m[1].trim(),headline:L[i+1]||''}}
  return null}
function nomeConversa(th){  var s=['.msg-overlay-bubble-header__title','.msg-entity-lockup__entity-title','#thread-detail-jump-target','.msg-thread__link-to-profile','h2.msg-entity-lockup__entity-title'];
  for(var i=0;i<s.length;i++){var e=th.querySelector(s[i])||document.querySelector(s[i]);if(e&&vis(e)&&textoDe(e))return textoDe(e).split('\n')[0]}
  var c=cartao1grau(th);return c?c.nome:''}
function headlineConversa(th){
  var s=['.msg-entity-lockup__entity-info','.msg-s-profile-card .t-14','.msg-s-profile-card','.artdeco-entity-lockup__subtitle'];
  for(var i=0;i<s.length;i++){var e=th.querySelector(s[i]);if(e&&vis(e)&&textoDe(e))return textoDe(e)}
  if(NO_PERFIL){var h=document.querySelector('.text-body-medium.break-words,.pv-text-details__left-panel .text-body-medium');if(h)return textoDe(h)}
  var c=cartao1grau(th);return c?c.headline:''}

/* ---------- lê a conversa: acha SUA mensagem 1, data dela, resposta, mensagem 2 ---------- */
function analisar(th){
  var base=th.querySelector('.msg-s-message-list,.msg-s-message-list-content,.msg-overlay-conversation-bubble__content-wrapper')||th;
  var itens=all('time.msg-s-message-list__time-heading,.msg-s-message-list__time-heading,.msg-s-event-listitem',base);
  var r={m1:null,m2:false,resposta:false,dia:'',nome:'',coop:'',fonte:''};
  var heading='';
  itens.forEach(function(el){
    if(/time-heading/.test(el.className)){heading=textoDe(el);return}
    var body=el.querySelector('.msg-s-event-listitem__body')||el;var t=textoDe(body);
    var outro=/msg-s-event-listitem--other/.test(el.className);
    if(!r.m1&&M1_MARK.test(t)&&!outro){r.m1=t;r.dia=heading;return}
    if(r.m1){if(M2_MARK.test(t)&&!outro)r.m2=true;else if(outro&&t)r.resposta=true}
  });
  if(!r.m1){ // plano B: pelo texto da conversa
    var linhas=textoDe(base).split('\n').map(function(x){return x.trim()}).filter(Boolean);
    for(var i=0;i<linhas.length;i++)if(M1_MARK.test(linhas[i])){
      r.m1=linhas.slice(i,i+4).join('\n');r.fonte='texto';
      for(var j=i;j>=0;j--)if(ehCabecalho(linhas[j])){r.dia=linhas[j];break}
      r.m2=linhas.slice(i).some(function(x){return M2_MARK.test(x)});break}
  }
  if(r.m1){
    var mn=/Olá\s+([^,\n]+),/i.exec(r.m1);r.nome=mn?mn[1].trim():'';
    var mc=/\bn[ao]\s+(Sicredi[^\n]*?|Central Sicredi[^\n]*?|Confedera[^\n]*?)\s+e quis entrar/i.exec(r.m1.replace(/\n/g,' '));r.coop=mc?mc[1].trim():'';
  }
  return r}
function ehCabecalho(s){s=String(s).toLowerCase().trim();return /^(hoje|ontem)$/.test(s)||/^(domingo|segunda|terça|terca|quarta|quinta|sexta|sábado|sabado)(-feira)?$/.test(s)||/^\d{1,2} de [a-zç]{3}\.?( de \d{4})?$/.test(s)||/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(s)}
function diaDaSemana(h){
  var s=String(h||'').toLowerCase().trim(),hoje=new Date(),d=null;
  if(s==='hoje')d=hoje;else if(s==='ontem'){d=new Date(hoje);d.setDate(d.getDate()-1)}
  else{var w=s.replace('-feira','');if(SEM.hasOwnProperty(w))return DIAS[SEM[w]];
    var m=/^(\d{1,2}) de ([a-zç]{3})\.?(?: de (\d{4}))?/.exec(s);
    if(m&&MES.hasOwnProperty(m[2])){d=new Date(m[3]?+m[3]:hoje.getFullYear(),MES[m[2]],+m[1]);if(!m[3]&&d>hoje)d.setFullYear(d.getFullYear()-1)}
    var b=/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/.exec(s);if(b){d=new Date(+(b[3].length==2?'20'+b[3]:b[3]),+b[2]-1,+b[1])}}
  return d?DIAS[d.getDay()]:''}

/* ---------- headline -> cargo e Sicredi ---------- */
function norm(s){return String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
function acharCoop(txt){
  var n=norm(txt),best='',len=0;
  COOPS.forEach(function(c){var k=norm(c).replace(/^sicredi\s+/,'');
    var curto=k.replace(/\s+[a-z]{2}(\/[a-z]{2})+$/,'').trim();
    [norm(c),k,curto].forEach(function(v){if(v.length>3&&n.indexOf(v)>=0&&v.length>len){best=c;len=v.length}})});
  if(best)return best;
  var m=/(Sicredi[\wÀ-ú\s\/-]*)/i.exec(txt);return m?m[1].replace(/\s+$/,'').trim():''}
function acharCoop2(txt){var n=norm(txt).replace(/^sicredi\s+/,'').replace(/\s+[a-z]{2}(\/[a-z]{2})+$/,'').trim();return COOPS.some(function(c){var k=norm(c).replace(/^sicredi\s+/,'');return k.indexOf(n)>=0||n.indexOf(k.replace(/\s+[a-z]{2}(\/[a-z]{2})+$/,'').trim())>=0})}
function separarHeadline(h){
  h=String(h||'').split('\n')[0];
  var partes=h.split(/\s+\|\s+|\s+[-–—•·]\s+|\s+@\s+|\s+(?:na|no|em|at)\s+(?=Sicredi|Central|Confedera)/i).map(function(x){return x.trim()}).filter(Boolean);
  var seg=partes.filter(function(p){return /sicredi|confedera/i.test(p)})[0]||'';var coop=seg?seg.replace(/^.*?\b(?=(Central |Confedera|Sicredi))/i,'').trim():acharCoop(h);
  if(!coop)return {cargo:'',coop:''};
  var cargo=(partes.filter(function(p){return !/sicredi|confedera/i.test(p)})[0]||'').replace(/\s+(na|no|em|at)$/i,'');
  return {cargo:cargo,coop:coop}}

/* ---------- diagnóstico: só nomes de classes, sem conteúdo das conversas ---------- */
function cls(el){return el?(el.tagName.toLowerCase()+'.'+String(el.className&&el.className.baseVal!==undefined?el.className.baseVal:el.className).trim().split(/\s+/).slice(0,4).join('.')):'-'}
function cadeia(el,n){var r=[];for(var i=0;i<n&&el&&el!==document.body;i++,el=el.parentElement)r.push(cls(el));return r.join(' < ')}
function diagnostico(){
  var o=['v3 '+location.pathname.replace(/\/in\/[^\/]+/,'/in/x').replace(/thread\/[^\/]+/,'thread/x')];
  var ce=all('[contenteditable="true"]');o.push('editaveis: '+ce.length+' | '+ce.slice(0,3).map(function(e){return cls(e)+(vis(e)?'(vis)':'')}).join(' ; '));
  var voce=all('li,div').filter(function(e){return e.children.length<40&&/^\s*Você:/m.test(textoDe(e))&&textoDe(e).length<300}).slice(-1)[0];o.push('item lista: '+cadeia(voce,5));
  var m1=all('p,span,div').filter(function(e){return M1_MARK.test(textoDe(e))&&textoDe(e).length<1500&&!e.querySelector('p,div')})[0];o.push('msg1: '+cadeia(m1,7));
  var hd=all('time,h3,li,span,div').filter(function(e){return !e.children.length&&ehCabecalho(textoDe(e))})[0];o.push('data: '+cadeia(hd,3)+' = '+(hd?textoDe(hd):''));
  var exp=document.getElementById('experience');o.push('experience: '+(exp?cadeia(exp.closest('section'),2)+' li:'+all('li',exp.closest('section')).length:'nao'));
  o.push('h1: '+cls(document.querySelector('h1'))+' | h2: '+all('h2').filter(vis).slice(0,3).map(cls).join(' ; '));
  o.push('fila: '+all('li.msg-conversation-listitem,li.msg-conversations-container__convo-item').length+' | eventos: '+all('.msg-s-event-listitem').length+' | --other: '+all('.msg-s-event-listitem--other').length);
  return o.join('\n')}
function botaoDiag(b){var d=document.createElement('p');d.innerHTML='<small><a href="#" data-diag style="color:#7fd9ff">Não funcionou como esperado? Copiar diagnóstico</a> e mandar para o Claude.</small>';b.appendChild(d);
  d.querySelector('[data-diag]').onclick=function(e){e.preventDefault();var t=diagnostico();var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();try{navigator.clipboard.writeText(t)}catch(x){}alert('Diagnóstico copiado. Cole na conversa com o Claude.\n\n'+t)}}
/* ---------- painel ---------- */
function painel(html){
  var b=document.createElement('div');b.id=ID;
  b.innerHTML='<style>#'+ID+'{position:fixed;z-index:2147483647;top:72px;right:24px;width:440px;max-height:80vh;overflow:auto;background:#0b1a2a;color:#eaf2f8;font:14px/1.45 system-ui,Segoe UI,Arial;border:1px solid #1fd17a;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.45);padding:16px}#'+ID+' h3{margin:0 0 8px;font-size:16px;color:#1fd17a}#'+ID+' label{display:block;margin:8px 0 2px;font-size:12px;color:#9fb3c8;text-transform:uppercase;letter-spacing:.04em}#'+ID+' input,#'+ID+' textarea,#'+ID+' select{width:100%;box-sizing:border-box;background:#11263b;color:#fff;border:1px solid #2b4560;border-radius:8px;padding:7px 9px;font:14px system-ui}#'+ID+' textarea{height:210px;resize:vertical}#'+ID+' .row{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}#'+ID+' button{border:0;border-radius:9px;padding:9px 13px;font-weight:700;cursor:pointer}#'+ID+' .ok{background:#1fd17a;color:#062}#'+ID+' .sec{background:#1d3550;color:#eaf2f8}#'+ID+' .warn{background:#3b2a0b;border:1px solid #f5b84b;color:#ffd98a;padding:9px;border-radius:9px;margin:8px 0}#'+ID+' .bad{background:#3b0b12;border:1px solid #ff5a6e;color:#ffc2ca;padding:9px;border-radius:9px;margin:8px 0}#'+ID+' .x{position:absolute;top:8px;right:10px;background:none;color:#9fb3c8;font-size:18px;padding:4px}#'+ID+' small{color:#9fb3c8}</style><button class="x" data-x title="Fechar">×</button>'+html;
  document.body.appendChild(b);b.querySelector('[data-x]').onclick=function(){b.remove()};botaoDiag(b);return b}
function finalizar(b,ed,obter){
  b.querySelector('[data-ins]').onclick=function(){
    var txt=obter();if(!txt)return;
    if(!ed||!document.contains(ed)){ed=editores()[0]}
    if(!ed){copiar(txt,b,'Não achei a caixa de mensagem aberta. Copiei o texto: clique na caixa e aperte Ctrl+V.');return}
    if(!editorVazio(ed)&&!confirm('A caixa de mensagem já tem texto. Substituir?'))return;
    if(!editorVazio(ed)){ed.focus();document.execCommand('selectAll');document.execCommand('delete')}
    var ok=inserir(ed,txt);
    if(ok){b.remove();var t=document.createElement('div');t.textContent='✓ Mensagem escrita. Confira e clique em Enviar.';t.style.cssText='position:fixed;z-index:2147483647;bottom:24px;right:24px;background:#1fd17a;color:#062;font:700 14px system-ui;padding:12px 16px;border-radius:10px';document.body.appendChild(t);setTimeout(function(){t.remove()},3500)}
    else copiar(txt,b,'O LinkedIn não aceitou a escrita automática. Copiei o texto: clique na caixa e aperte Ctrl+V.')};
  var c=b.querySelector('[data-copy]');if(c)c.onclick=function(){copiar(obter(),b,'Texto copiado. Clique na caixa de mensagem e aperte Ctrl+V.')}}
function copiar(txt,b,aviso){
  var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();
  try{navigator.clipboard.writeText(txt)}catch(e){}
  var w=b.querySelector('.aviso');if(w){w.className='warn aviso';w.textContent=aviso}else alert(aviso)}

/* ---------- 1) caixa de entrada: fila da mensagem 2 ---------- */
function marcarFila(){
  var itens=all('li.msg-conversation-listitem,li.msg-conversations-container__convo-item').filter(vis);
  if(!itens.length)return -1;
  var n=0;
  itens.forEach(function(li){
    li.style.outline='';var t=textoDe(li);var tm=li.querySelector('time');var quando=tm?textoDe(tm):'';
    var meu=/(^|\n)\s*Você:\s*Olá/i.test(t)&&M1_MARK.test(t);
    var deHoje=/^\d{1,2}:\d{2}/.test(quando);
    if(meu&&!deHoje){n++;li.style.outline='3px solid #1fd17a';li.style.outlineOffset='-3px';li.title='Assertiva: mandar mensagem 2'}
  });
  return n}
function textoFila(n){return !(n>0)?'':'<div class="warn" style="background:#0f2b1e;border-color:#1fd17a;color:#c9f5dd">Fila: <b>'+n+'</b> conversa'+(n===1?'':'s')+' em verde na lista '+(n===1?'precisa':'precisam')+' da mensagem 2.</div>'}
function fila(n){if(n<0)return false;
  painel('<h3>Fila da mensagem 2</h3><p><b>'+n+'</b> conversa'+(n===1?'':'s')+' em verde nesta lista: a última mensagem é a sua mensagem 1, enviada antes de hoje, e a pessoa não respondeu.</p><p><small>Abra cada uma e clique de novo no botão para escrever a mensagem 2. Role a lista para baixo e clique no botão outra vez para ver mais. Dica: buscar <b>Obrigado pelo aceite</b> na caixa de busca das mensagens mostra todas.</small></p>');
  return true}

/* ---------- perfil: seção Experiência (fonte preferida para cargo e Sicredi) ---------- */
var EMP=/sicredi|confedera|cooperativa de cr[ée]dito/i;var ATUAL=/o momento|atualmente|\batual\b|present/i;
function linhasDe(el){
  var sp=all('span[aria-hidden="true"]',el).map(textoDe).filter(Boolean);
  var l=sp.length?sp:textoDe(el).split('\n').map(function(x){return x.trim()}).filter(Boolean);
  return l.filter(function(x,i){return x!==l[i-1]})}
function experiencia(){
  var anc=document.getElementById('experience');var sec=anc?anc.closest('section'):null;
  if(!sec)sec=all('section').filter(function(s){var h=s.querySelector('h2');return h&&/experi[êe]ncia|experience/i.test(textoDe(h))})[0];
  if(!sec)return null;
  var tops=all('li',sec).filter(function(li){var p=li.parentElement&&li.parentElement.closest('li');return !p||!sec.contains(p)});
  var cand=[];
  tops.forEach(function(li){
    var subs=all('li',li).filter(function(x){return linhasDe(x).length});
    var L=linhasDe(li);if(!L.length)return;
    if(subs.length&&EMP.test(L[0])){ // vários cargos na mesma empresa
      var emp=L[0].split(' · ')[0];
      subs.forEach(function(s){var sl=linhasDe(s);if(sl.length)cand.push({cargo:sl[0],emp:emp,atual:ATUAL.test(sl.join(' '))})});
    }else if(L[1]&&EMP.test(L[1])){
      cand.push({cargo:L[0],emp:L[1].split(' · ')[0],atual:ATUAL.test(L.join(' '))});
    }
  });
  if(!cand.length)return {nada:true};
  var c=cand.filter(function(x){return x.atual})[0]||cand[0];
  return {cargo:c.cargo,coop:c.emp.trim(),emp:c.emp,atual:c.atual}}
function nomePerfil(){var h=document.querySelector('main h1,h1.text-heading-xlarge,h1');return h?textoDe(h):''}
var NO_PERFIL=/linkedin\.com\/in\//.test(location.href)||!!window.__ASSERTIVA_PERFIL;

/* ---------- 2) conversa aberta ---------- */function conversa(){
  var eds=editores();var ed=eds[eds.length-1];
  if(!ed&&!NO_PERFIL)return false;
  var th=ed?threadDe(ed):document;var a=ed?analisar(th):{m1:null};var F=textoFila(FILA);
  if(a.m1){
    var dia=diaDaSemana(a.dia);
    var probs=[];if(!a.nome)probs.push('nome');if(!a.coop)probs.push('Sicredi');if(!dia)probs.push('dia');
    var aviso='';
    if(a.m2)aviso='<div class="bad"><b>A mensagem 2 já foi enviada</b> nesta conversa. Não precisa mandar de novo.</div>';
    else if(a.resposta)aviso='<div class="bad"><b>A pessoa já respondeu.</b> Não mande a mensagem 2: responda a ela.</div>';
    var opts=DIAS.map(function(d){return '<option'+(d===dia?' selected':'')+'>'+d+'</option>'}).join('');
    var b=painel('<h3>Mensagem 2</h3>'+F+aviso+(a.fonte==='texto'&&!a.m2?'<div class="warn">Confira na conversa se a pessoa já respondeu.</div>':'')+(probs.length?'<div class="warn">Confira: não consegui ler '+probs.join(', ')+'.</div>':'')+
      '<label>Nome</label><input data-n value="'+esc(a.nome)+'"><label>Sicredi (igual à mensagem 1)</label><input data-c value="'+esc(a.coop)+'">'+
      '<label>Mensagem 1 enviada</label><select data-d>'+(dia?'':'<option value="">escolha o dia</option>')+opts+'</select>'+(a.dia?'<small>A conversa mostra: '+esc(a.dia)+'</small>':'')+
      '<label>Texto</label><textarea data-t></textarea><div class="aviso"></div>'+
      '<div class="row"><button class="ok" data-ins>Escrever na conversa</button><button class="sec" data-copy>Só copiar</button></div><p><small>Nada é enviado: você confere e clica em Enviar no LinkedIn.</small></p>');
    var upd=function(){b.querySelector('[data-t]').value=msg2(b.querySelector('[data-n]').value.trim(),b.querySelector('[data-d]').value,b.querySelector('[data-c]').value.trim())};
    ['[data-n]','[data-c]','[data-d]'].forEach(function(s){b.querySelector(s).addEventListener('input',upd);b.querySelector(s).addEventListener('change',upd)});upd();
    finalizar(b,ed,function(){var n=b.querySelector('[data-n]').value.trim(),c=b.querySelector('[data-c]').value.trim(),d=b.querySelector('[data-d]').value;
      if(!n||!c||!d){alert('Preencha nome, Sicredi e dia antes.');return ''}
      if((a.m2||a.resposta)&&!confirm('Tem certeza? '+(a.m2?'A mensagem 2 já foi enviada.':'A pessoa já respondeu.')))return '';
      return b.querySelector('[data-t]').value});
    return true}
  // conversa nova: mensagem 1
  var nome=primeiro((ed&&nomeConversa(th))||(NO_PERFIL&&nomePerfil())||'');var hl=headlineConversa(th);var sp=separarHeadline(hl);
  var ex=NO_PERFIL?experiencia():null,fonte;
  if(ex&&!ex.nada){sp={cargo:ex.cargo,coop:ex.coop};fonte='Cargo e Sicredi vêm da <b>Experiência</b> do perfil'+(ex.atual?' (cargo atual)':' (<b>não achei um cargo atual</b>: confira)')+': <i>'+esc(ex.cargo+' · '+ex.emp)+'</i>'}
  else if(NO_PERFIL)fonte=(ex&&ex.nada?'Não achei Sicredi na Experiência. ':'Não achei a seção Experiência (role a página até ela e clique de novo). ')+'Usei o título do perfil'+(hl?': <i>'+esc(hl.split('\n')[0])+'</i>':'')+'. Confira.';
  else fonte='Cargo e Sicredi vêm do <b>título</b> do perfil'+(hl?': <i>'+esc(hl.split('\n')[0])+'</i>':'')+'. Se o título não diz, abra o <b>perfil</b> da pessoa e clique no botão lá: eu leio a Experiência.';
  if(sp.coop&&!/^sicredi$/i.test(sp.coop)&&!acharCoop2(sp.coop))fonte+='<br><b>Atenção:</b> "'+esc(sp.coop)+'" não está entre as 102 cooperativas: confira o nome.';
  var jaTem=analisarTemMensagens(th);
  var lista='<datalist id="assertiva-coops">'+COOPS.map(function(c){return '<option value="'+esc(c)+'">'}).join('')+'<option value="Sicredi"></datalist>';
  var b=painel('<h3>Mensagem 1</h3>'+F+(jaTem?'<div class="warn">Esta conversa já tem mensagens. Confira se é mesmo o primeiro contato.</div>':'')+
    '<div class="warn" style="background:#11263b;border-color:#2b4560;color:#cfe0ef">'+fonte+'</div>'+(ed?'':'<div class="warn">Agora clique em <b>Mensagem</b> no perfil para abrir a conversa e depois em <b>Escrever na conversa</b> aqui.</div>')+
    '<label>Primeiro nome</label><input data-n value="'+esc(nome)+'"><label>Cargo (completa a frase "Vi que você é ...")</label><input data-g value="'+esc(sp.cargo)+'">'+
    '<label>Sicredi</label><input data-c list="assertiva-coops" value="'+esc(sp.coop)+'">'+lista+
    '<label>Texto</label><textarea data-t></textarea><div class="aviso"></div>'+
    '<div class="row"><button class="ok" data-ins>Escrever na conversa</button><button class="sec" data-copy>Só copiar</button></div><p><small>Nada é enviado: você confere e clica em Enviar no LinkedIn.</small></p>');
  var upd=function(){b.querySelector('[data-t]').value=msg1(b.querySelector('[data-n]').value.trim(),b.querySelector('[data-g]').value.trim(),b.querySelector('[data-c]').value.trim())};
  ['[data-n]','[data-g]','[data-c]'].forEach(function(s){b.querySelector(s).addEventListener('input',upd)});upd();
  finalizar(b,ed,function(){var n=b.querySelector('[data-n]').value.trim(),g=b.querySelector('[data-g]').value.trim(),c=b.querySelector('[data-c]').value.trim();
    if(!n||!g||!c){alert('Preencha nome, cargo e Sicredi antes.');return ''}return b.querySelector('[data-t]').value});
  return true}
function analisarTemMensagens(th){return all('.msg-s-event-listitem',th).length>0}

/* ---------- modo sequência: abre cada pessoa, escreve, você confere e clica "Enviar e próxima" ---------- */
var SK='assertivaSeq',FK='assertivaFeitos';
function lerSeq(){try{return JSON.parse(localStorage.getItem(SK)||'null')}catch(e){return null}}
function gravarSeq(s){if(s)localStorage.setItem(SK,JSON.stringify(s));else localStorage.removeItem(SK)}
function feitos(){try{return JSON.parse(localStorage.getItem(FK)||'{}')}catch(e){return {}}}
function marcarFeito(slug){var f=feitos();f[slug]=Date.now();localStorage.setItem(FK,JSON.stringify(f))}
function slugDe(u){var m=/\/in\/([^\/?#]+)/.exec(u||'');return m?decodeURIComponent(m[1]).toLowerCase():''}
function dormir(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function esperar(fn,ms){var t0=Date.now();while(Date.now()-t0<(ms||8000)){var v;try{v=fn()}catch(e){v=null}if(v)return v;await dormir(250)}return null}
function barra(html){
  var o=document.getElementById('assertiva-bar');if(o)o.remove();
  var b=document.createElement('div');b.id='assertiva-bar';
  b.style.cssText='position:fixed;z-index:2147483647;left:50%;transform:translateX(-50%);bottom:18px;background:#0b1a2a;color:#eaf2f8;border:2px solid #1fd17a;border-radius:14px;padding:10px 12px;font:14px system-ui,Segoe UI,Arial;box-shadow:0 10px 30px rgba(0,0,0,.4);display:flex;gap:8px;align-items:center;flex-wrap:wrap;max-width:92vw';
  b.innerHTML=html;document.body.appendChild(b);
  all('button',b).forEach(function(x){x.style.cssText='border:0;border-radius:9px;padding:9px 13px;font-weight:800;cursor:pointer;background:#1d3550;color:#eaf2f8'});
  var ok=b.querySelector('[data-env]');if(ok){ok.style.background='#1fd17a';ok.style.color='#062'}
  return b}
function botaoEnviar(ed){var f=ed&&(ed.closest('form')||ed.closest('.msg-form')||threadDe(ed));if(!f)return null;
  return f.querySelector('button.msg-form__send-button,button.msg-form__send-btn,button[type="submit"]')||all('button',f).filter(function(x){return /^enviar$/i.test(textoDe(x))})[0]||null}
async function enviarAgora(){
  var ed=editores().slice(-1)[0];if(!ed||!/^Olá /.test(textoDe(ed))){alert('A mensagem não está na caixa. Clique em "Escrever na conversa" no painel primeiro.');return false}
  var bt=botaoEnviar(ed);if(!bt){alert('Não achei o botão Enviar do LinkedIn. Envie você mesmo e clique em "Próxima".');return false}
  if(bt.disabled){await dormir(400)}
  bt.click();
  var ok=await esperar(function(){return editorVazio(ed)||!document.contains(ed)},6000);
  if(!ok){alert('O LinkedIn não confirmou o envio. Confira a conversa antes de seguir.');return false}
  return true}
function precisaConferir(){var p=document.getElementById(ID);if(!p)return true;
  if(p.querySelector('.bad'))return true;
  if(all('input,select',p).some(function(i){return !String(i.value||'').trim()}))return true;
  return /não achei|não consegui|Atenção|Confira na conversa|já tem mensagens|não está entre/i.test(textoDe(p))}
function autoEscrever(){var p=document.getElementById(ID);if(!p||precisaConferir())return false;var b=p.querySelector('[data-ins]');if(b){b.click();return true}return false}
function barraSeq(s,extra){
  var tot=s.tipo==='m1'?s.fila.length:'';var pos=s.tipo==='m1'?(s.i+1)+' de '+tot:'mensagem 2';
  var b=barra('<b style="color:#1fd17a">Sequência '+(s.tipo==='m1'?'mensagem 1':'mensagem 2')+'</b> <span>'+pos+'</span> '+(extra||'')+'<button data-env>Enviar e próxima ▶</button><button data-pul>Pular</button><button data-par>Parar</button>');
  b.querySelector('[data-par]').onclick=function(){gravarSeq(null);b.remove();var p=document.getElementById(ID);if(p)p.remove()};
  b.querySelector('[data-pul]').onclick=function(){proxima(s,false)};
  b.querySelector('[data-env]').onclick=async function(){this.disabled=true;var ok=await enviarAgora();this.disabled=false;if(ok)proxima(s,true)};
  return b}
async function proxima(s,enviou){
  var p=document.getElementById(ID);if(p)p.remove();
  if(s.tipo==='m1'){var it=s.fila[s.i];if(enviou&&it)marcarFeito(slugDe(it.url));s.i++;
    var fecha=all('button').filter(function(x){return /fechar|close/i.test(x.getAttribute('aria-label')||'')&&x.closest('.msg-overlay-conversation-bubble,.msg-overlay-bubble-header')});fecha.forEach(function(x){try{x.click()}catch(e){}});
    if(s.i>=s.fila.length){gravarSeq(null);barra('<b style="color:#1fd17a">Pronto!</b> Mensagem 1 enviada para a lista. <button data-ok>Fechar</button>').querySelector('[data-ok]').onclick=function(){document.getElementById('assertiva-bar').remove()};return}
    gravarSeq(s);location.href=s.fila[s.i].url;return}
  if(!enviou){var n=nomeConversa(document);if(n)s.pulados.push(n)}
  gravarSeq(s);await dormir(1200);passoM2(s)}

/* sequência da mensagem 2: na caixa de entrada */
async function passoM2(s){
  marcarFila();
  var itens=all('li.msg-conversation-listitem,li.msg-conversations-container__convo-item').filter(function(li){return li.style.outline&&s.pulados.indexOf(nomeItem(li))<0});
  if(!itens.length){gravarSeq(null);barra('<b style="color:#1fd17a">Fila da mensagem 2 vazia</b> nas conversas carregadas. Role a lista para baixo e comece de novo para ver mais. <button data-ok>Fechar</button>').querySelector('[data-ok]').onclick=function(){document.getElementById('assertiva-bar').remove()};return}
  var li=itens[0],nome=nomeItem(li);
  (li.querySelector('a,[role="button"],.msg-conversation-listitem__link')||li).click();
  await esperar(function(){var n=nomeConversa(document);return n&&nome&&norm(n).indexOf(norm(nome).split(' ')[0])>=0&&editores().length&&/Obrigado pelo aceite/i.test(textoDe(threadDe(editores().slice(-1)[0])))},8000);
  await dormir(500);
  conversa();
  var p=document.getElementById(ID);
  if(p&&p.querySelector('.bad')){s.pulados.push(nome);gravarSeq(s);p.remove();await dormir(400);return passoM2(s)}
  var escreveu=autoEscrever();
  barraSeq(s,escreveu?'<span style="color:#9fb3c8">Confira o texto na conversa.</span>':'<span style="color:#ffd98a">Complete o painel e clique em "Escrever na conversa".</span>')}
function nomeItem(li){var h=li.querySelector('h3,.msg-conversation-listitem__participant-names,.msg-conversation-card__participant-names');return h?textoDe(h).split('\n')[0]:''}

/* sequência da mensagem 1: lista de conexões recentes -> perfil de cada um */
function cartoesConexoes(){
  var vistos={},r=[];
  all('main a[href*="/in/"]').forEach(function(a){var s=slugDe(a.href);if(!s||vistos[s])return;var nome=textoDe(a).split('\n')[0].trim();if(!nome||nome.length<3||/^ver perfil/i.test(nome))return;vistos[s]=1;r.push({nome:nome,url:'https://www.linkedin.com/in/'+encodeURIComponent(s)+'/'})});
  return r}
function iniciarM1(){
  var cs=cartoesConexoes(),fz=feitos();var novos=cs.filter(function(c){return !fz[slugDe(c.url)]});
  if(!novos.length){painel('<h3>Mensagem 1 em sequência</h3><p>Não achei conexões novas nesta página.</p><p><small>Abra <b>Minha rede &gt; Conexões</b>, ordene por <b>Adicionados recentemente</b> e clique de novo.</small></p>');return}
  var b=painel('<h3>Mensagem 1 em sequência</h3><p>Achei <b>'+novos.length+'</b> conexões nesta lista (da mais recente para a mais antiga) que ainda não receberam a mensagem 1 por aqui.</p><label>Quantas pessoas agora?</label><input data-q type="number" min="1" max="'+novos.length+'" value="'+Math.min(10,novos.length)+'"><p><small>Vou abrir o perfil de cada uma, ler a Experiência, abrir a conversa e escrever a mensagem 1. Você confere e clica em <b>Enviar e próxima</b>. Quem já tiver conversa com você é pulado.</small></p><div class="row"><button class="ok" data-go>Começar</button></div>');
  b.querySelector('[data-go]').onclick=function(){var q=Math.max(1,Math.min(novos.length,+b.querySelector('[data-q]').value||1));var s={tipo:'m1',fila:novos.slice(0,q),i:0,pulados:[]};gravarSeq(s);location.href=s.fila[0].url}}
async function passoM1(s){
  var it=s.fila[s.i];if(!it||slugDe(location.href)!==slugDe(it.url)){barraSeq(s,'<span style="color:#ffd98a">Esta página não é a próxima da lista.</span>');return}
  await esperar(function(){return document.querySelector('main h1')},10000);
  window.scrollTo(0,1600);await esperar(function(){return document.getElementById('experience')},6000);await dormir(700);window.scrollTo(0,0);
  var bt=all('main button,main a').filter(function(x){var l=(x.getAttribute('aria-label')||'')+' '+textoDe(x);return /^\s*(Enviar mensagem|Mensagem|Message)\b/i.test(l)&&vis(x)})[0];
  if(!bt){barraSeq(s,'<span style="color:#ffd98a">Não achei o botão Mensagem neste perfil. Pule ou abra a conversa você mesmo.</span>');return}
  bt.click();
  var ed=await esperar(function(){return editores().slice(-1)[0]},8000);
  if(!ed){barraSeq(s,'<span style="color:#ffd98a">A conversa não abriu. Clique em Mensagem e depois no botão verde.</span>');return}
  await dormir(1500);
  if(analisarTemMensagens(threadDe(ed))||M1_MARK.test(textoDe(threadDe(ed)))){barra('Já existe conversa com '+esc(it.nome)+'. Pulando…');await dormir(1200);return proxima(s,false)}
  conversa();
  var escreveu=autoEscrever();
  barraSeq(s,escreveu?'<span style="color:#9fb3c8">Confira o texto na conversa.</span>':'<span style="color:#ffd98a">Confira os campos no painel e clique em "Escrever na conversa".</span>')}

/* ---------- início ---------- */
if(location.hostname.indexOf('linkedin.com')<0&&!window.__ASSERTIVA_TESTE){alert('Use este botão dentro do LinkedIn.');return}
var MODO=(typeof __modo!=='undefined'&&__modo)||'clique';
try{
var SEQ=lerSeq();
if(MODO==='auto'){ if(SEQ&&SEQ.tipo==='m1'&&NO_PERFIL)passoM1(SEQ); return }
if(SEQ&&SEQ.tipo==='m1'&&NO_PERFIL){passoM1(SEQ);return}
if(/\/mynetwork\/.*connections/.test(location.pathname)||window.__ASSERTIVA_CONEXOES){iniciarM1();return}
var FILA=marcarFila();
if(conversa()){
  if(FILA>0){var p0=document.getElementById(ID);var bx=document.createElement('div');bx.className='row';bx.innerHTML='<button class="sec" data-seq2>▶ Fazer a fila da mensagem 2 em sequência ('+FILA+')</button>';p0.insertBefore(bx,p0.querySelector('h3').nextSibling);bx.querySelector('[data-seq2]').onclick=function(){p0.remove();var s={tipo:'m2',pulados:[]};gravarSeq(s);passoM2(s)}}
  return}
if(FILA>=0){fila(FILA);var p1=document.getElementById(ID);if(FILA>0){var r1=document.createElement('div');r1.className='row';r1.innerHTML='<button class="ok" data-seq2>▶ Começar a sequência da mensagem 2</button>';p1.appendChild(r1);r1.querySelector('[data-seq2]').onclick=function(){p1.remove();var s={tipo:'m2',pulados:[]};gravarSeq(s);passoM2(s)}}return}
painel('<h3>Assistente Assertiva</h3><ul><li><b>Mensagem 2:</b> abra <b>Mensagens</b> e clique aqui: destaco a fila e faço em sequência.</li><li><b>Mensagem 1:</b> abra <b>Minha rede &gt; Conexões</b> (Adicionados recentemente) e clique aqui para fazer em sequência. Ou abra o <b>perfil</b> de uma pessoa e clique aqui.</li></ul>');
}catch(err){var t0='';try{t0=diagnostico()}catch(e2){}var msg='Assistente Assertiva: deu erro ('+(err&&err.message)+').\n\nO texto abaixo foi copiado: cole na conversa com o Claude.\n\n'+t0;try{var ta=document.createElement('textarea');ta.value='ERRO: '+(err&&err.message)+'\n'+t0;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}catch(e3){}alert(msg)}
}
(function(){
  function poe(){
    if(document.getElementById('assertiva-fab')||!document.body)return;
    var b=document.createElement('button');b.id='assertiva-fab';b.type='button';b.textContent='✉ Assertiva';
    b.title='Assistente Assertiva: mensagem 1, mensagem 2 e fila';
    b.style.cssText='position:fixed;z-index:2147483646;left:16px;bottom:16px;background:#1fd17a;color:#062;border:0;border-radius:999px;padding:11px 16px;font:800 14px system-ui,Segoe UI,Arial;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer';
    b.addEventListener('click',function(){try{assertivaRun('clique')}catch(e){alert('Assistente Assertiva: erro ('+e.message+')')}});
    document.body.appendChild(b)}
  poe();setInterval(poe,2000);
  setTimeout(function(){try{assertivaRun('auto')}catch(e){}},1500);
})();