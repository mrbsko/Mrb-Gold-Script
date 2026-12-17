// ==UserScript==
// @name         MRB Gold PT TEST8 OBAY SELL
// @version      6.0.0-pt-test8-obay-sell
// @description  PT/BR testport van COM TEST31 voor omerta.pt; Nederlands MRB-menu; Portugese selectors nog in de praktijk te valideren.
// @author       Mrb
// @include      http://*.omerta.pt/*
// @include      https://*.omerta.pt/*
// @include      http://omerta.pt/*
// @include      https://omerta.pt/*
// @grant        unsafeWindow
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_xmlhttpRequest
// @connect      maker.ifttt.com
// @connect      script.google.com
// @connect      script.googleusercontent.com
// @run-at       document-end
// ==/UserScript==

// PT TEST6: compatibilidade de leitura PT/BR; no DOM writes, network requests or extra timers.
// The COM action/scheduler code continues to consume its original English/NL tokens.
// Only explicit UI labels, timer values and contextual game messages are normalized.
const MRB_PT_LOCALE = (() => {
  const clean = v => String(v ?? '').replace(/\s+/g,' ').trim();
  const fold = v => clean(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const labels = new Map();
  const add = (canonical,...aliases) => aliases.forEach(a=>labels.set(fold(a),canonical));
  add('Next crime attempt','Próxima tentativa de crime','Próxima tentativa de cometer um crime','Próximo crime','Próxima ação criminosa');
  add('Next car theft attempt','Próximo Assalto a Carro','Próximo roubo de carros','Próxima tentativa de roubo','Próxima tentativa de roubo de carro','Próxima tentativa de roubar um carro','Próxima tentativa de roubo de carros','Próximo roubo de carro','Próximo roubo de automóvel','Próximo roubo de viatura','Próxima tentativa de roubo de automóvel','Próxima tentativa de roubar carro');
  add('Next car race','Próxima corrida de rua','Próxima corrida de carro','Próxima corrida','Próxima corrida de carros','Próxima corrida de automóveis','Próxima corrida automóvel');
  add('Next heist','Próximo heist','Próximo assalto','Próximo grande assalto','Próximo assalto em grupo','Próximo assalto a banco');
  add('Next spot raid','Próximo assalto de estabelecimento','Próximo assalto a estabelecimento','Próximo assalto a um estabelecimento','Próximo assalto a loja','Próximo assalto a uma loja','Próximo assalto a negócio','Próximo assalto a um negócio','Próximo ataque a um estabelecimento','Próximo raid','Próximo assalto a spot','Próximo ataque a spot');
  add('Next flight','Próxima tentativa de viajar','Próxima viagem aérea','Próximo voo','Próximo vôo','Próxima viagem','Próxima viagem de avião','Próximo voo de avião');
  add('My Account','Minha conta','A minha conta','Meu perfil','Minha personagem');
  add('Wachttijden','Tempos de espera','Tempo de espera','Tempos de recuperação','Temporizadores');
  add('Crimes','Crimes','Crime');
  add('Car theft','Roubar um carro','Roubar carro','Roubo de carros','Roubo de carro','Roubar automóvel','Roubo de automóveis');
  add('Group Crimes','Crimes de grupo','Crimes em grupo','Crimes colectivos','Crimes coletivos','Criminalidade em grupo');
  add('Travel','Viajar','Viagem','Viagens','Viaje','Voo');
  add('City','Cidade');
  add('Current City','Cidade atual','Cidade actual');
  add('Family','Família');
  add('Name','Nome');
  add('Pocket','No bolso','Dinheiro no bolso','Dinheiro em mãos','Dinheiro na mão','Dinheiro disponível','Bolso');
  add('Bank','Banco','Dinheiro no banco');
  add('Rank Progress','Progresso de rank','Progresso de nível','Progresso de patente','Progresso da patente');
  add('Booze','Estatuto com Álcool','Próximo contrabando de bebidas','Próxima tentativa de contrabando de bebidas','Próxima venda de bebidas','Bebida','Bebidas','Bebidas alcoólicas','Álcool');
  add('Narcs','Estatuto com Narcóticos','Próximo contrabando de drogas','Próxima tentativa de contrabando de drogas','Próxima venda de drogas','Drogas','Narcóticos');
  add('Type','Tipo');
  add('Owner','Dono','Proprietário');
  add('Profit','Lucro');
  add('Next spot raid','Próximo ataque','Próximo assalto ao estabelecimento');
  add('Invite','Convidar','Convite');
  add('Current Driver','Motorista atual','Motorista actual','Condutor atual','Condutor actual','Piloto atual','Piloto actual');
  add('Driver','Motorista','Condutor','Piloto');
  add('Car','Carro','Automóvel','Viatura');
  add('Local Mob','Máfia local','Gangue local','Mafia local');
  add('None','Nenhum','Nenhuma','Ninguém','Ainda nenhum','Ainda nenhuma','Sem motorista','Sem condutor');
  add('No car','Sem carro','Nenhum carro','Nenhum automóvel');
  add('Now','Agora','Já','Disponível');
  add('Accept','Aceitar','Aceite','Aceita');
  add('Accept invitation','Aceitar convite','Aceite o convite','Aceitar o convite','Aceitar a corrida');
  add('Decline','Recusar','Rejeitar');
  add('Cancel','Cancelar','Anular');
  add('Remove','Remover','Retirar');
  add('Back','Voltar','Retroceder');
  add('Close','Fechar');
  add('Go','Ir','Vai','Avançar','Continuar');
  add('Go for it','Fazer','Faz isso','Vai em frente','Tentar','Cometer crime');
  add('Start','Iniciar','Começar','Iniciar!','Começar!');
  add('Start Race','Iniciar corrida','Começar corrida','Iniciar a corrida','Começar a corrida');
  add('Race!!!','Corrida!!!','Correr!!!');
  add('Race','Corrida','Correr');
  add('Go to Invites','Ver os convites','Ir aos convites','Ir para os convites','Ir para convites','Ver convites','Ir para os convites');
  add('Send Invite','Enviar convites','Enviar convite(s)','Enviar convite','Enviar o convite');
  add('Lead a Heist','Liderar assalto','Liderar um assalto','Organizar assalto','Organizar um assalto','Chefiar um assalto','Liderar heist');
  add('Start Heist','Iniciar assalto','Iniciar o assalto','Começar assalto','Começar o assalto','Iniciar heist');
  add('Start Raid','Iniciar raid','Iniciar ataque','Iniciar o ataque','Iniciar assalto ao estabelecimento','Iniciar assalto a estabelecimento');
  add('Start / Update Raid','Iniciar / Atualizar assalto','Iniciar/Atualizar ataque','Iniciar / Actualizar assalto','Iniciar/Actualizar ataque','Iniciar / Atualizar raid');
  add('Ready','Pronto','Pronta','Preparado','Preparada','Estou pronto','Estou pronta');
  add('Confirm','Confirmar','Confirme');
  add('Select car','Escolha um carro','Selecione um carro','Selecciona um carro','Seleciona um carro','Selecionar carro','Seleccionar carro','Escolher carro','Escolher automóvel','Selecionar automóvel');
  add('Buy/Sell','Comprar/Vender','Comprar / Vender','Compra/Venda','Compra / Venda');
  add('Buy','Comprar','Compra');
  add('Sell','Vender','Venda');
  add('Go','Executar');
  add('Buy bullets','Comprar balas','Comprar munições');
  add('Next bullet deal','Próxima Compra de Bala','Próxima compra de balas','Próxima compra de munições','Próxima transação de balas');
  add('Bullets bought in Local Bulletfactory','Balas compradas na fábrica local','Balas compradas na fábrica local de balas');
  add('Hire','Contratar','Recrutar');
  add('Fire','Despedir','Demitir');
  add('Fire All','Despedir todos','Demitir todos');
  add('Add extra credits','Adicionar créditos extra','Adicionar mais créditos');
  add('Send','Enviar');
  add('Transfer to garage','Transferir para garagem','Transferir para a garagem');
  add('Pull Handle','Puxar a alavanca','Puxar alavanca','Puxe a alavanca','Puxar manípulo','Puxar o manípulo');
  add('Spin','Girar','Rodar','Gire','Rodar os rolos');
  add('View Milestones','Ver conquistas','Ver marcos','Ver objetivos','Ver objectivos');
  add('Collect','Recolher','Coletar','Resgatar');
  add('Bid Anonymously','Licitar anonimamente','Dar lance anonimamente','Fazer lance anónimo','Fazer lance anônimo');
  add('Hired','Contratado','Contratada');
  add('Level','Nível');
  add('Damage','Dano','Danos');
  add('Attack','Ataque');
  add('Defense','Defesa');
  add('Wine','Vinho'); add('Beer','Cerveja'); add('Cocaine','Cocaína'); add('Marijuana','Maconha','Cannabis','Canábis'); add('Morphine','Morfina'); add('Heroine','Heroína'); add('Opium','Ópio'); add('Tobacco','Tabaco'); add('Glue','Cola'); add('Port','Vinho do Porto'); add('Cognac','Conhaque');
  const label = v => {
    const raw=clean(v), key=fold(raw.replace(/\s*[:?]+$/,''));
    // Keep distinct timer and Raid table headings; "Próximo raid" is handled
    // specially in header context, not guessed from a partial match.
    return labels.get(key) || raw;
  };
  const time = v => {
    const raw=clean(v);
    if(/^(?:agora|já|ja|disponível|disponivel|pronto|pronta|ready|now|nu)$/i.test(raw))return 'Now';
    const colon=raw.match(/^(\d+):(\d{2})(?::(\d{2}))?$/);
    if(colon)return colon[3]!==undefined?colon[1]+'H '+colon[2]+'M '+colon[3]+'S':colon[1]+'M '+colon[2]+'S';
    const units={d:'D',dia:'D',dias:'D',dag:'D',dagen:'D',day:'D',days:'D',h:'H',hora:'H',horas:'H',uur:'H',uren:'H',hour:'H',hours:'H',m:'M',min:'M',mins:'M',minuto:'M',minutos:'M',minuut:'M',minuten:'M',minute:'M',minutes:'M',s:'S',sec:'S',secs:'S',seg:'S',segs:'S',segundo:'S',segundos:'S',seconde:'S',seconden:'S',second:'S',seconds:'S'};
    const re=/(\d+)\s*(dias?|dagen?|days?|horas?|uur|uren|hours?|minutos?|minuut|minuten|minutes?|segundos?|seconden?|seconds?|mins?|segs?|secs?|[dhms])(?=\s|\d|[,;]|$)/gi;
    const matches=[...raw.matchAll(re)];
    if(!matches.length)return raw;
    const rest=raw.replace(re,'').replace(/(?:\s|[,;]|\be\b|\band\b)/gi,'');
    if(rest)return raw;
    return matches.map(m=>m[1]+units[m[2].toLowerCase()]).join(' ');
  };
  const city = v => {
    const raw=clean(v);
    return ({'nova iorque':'New York','nova york':'New York','nova iork':'New York','filadelfia':'Philadelphia'})[fold(raw)]||raw;
  };
  // Only phrases with contextual meaning; no replacement of generic player names.
  const phrases = [
    [/\b(?:verificando se (?:você|és|é) humano|verifique se (?:você|é) (?:um )?humano|a verificar se é humano)\b/giu,'Verifying you are human'],
    [/\b(?:atingiu|atingiste|alcançou|alcançaste|você atingiu|você alcançou) (?:o |seu |o seu )?limite de cliques\b\.?/giu,'You reached your click limit.'],
    [/\b(?:a minha conta|minha conta)\b/giu,'MIJN ACCOUNT'],
    [/\b(?:tempos? de espera|tempos? de recuperação)\b/giu,'Wachttijden'],
    [/\b(?:crimes de grupo|crimes em grupo|crimes collectivos|crimes coletivos)\b/giu,'GROUP CRIMES'],
    [/\b(?:preços de contrabando|preços do contrabando)\b/giu,'Smokkel Prijzen'],
    [/\b(?:selecione|selecciona|seleccionar|seleciona|seleccion[eé]|escolha|escolhe|escolher) (?:o teu |o seu |um |o )?(?:carro|automóvel|viatura) (?:para (?:a |esta )?(?:corrida|competi[cç][aã]o)|para correr)\b/giu,'Select your car for the race'],
    [/\b(?:escolhe|escolha|seleciona|seleccione) (?:o |um )?(?:carro|automóvel) aleatório\b/giu,'Random car'],
    [/\b(?:carro|automóvel|viatura) aleatóri[oa]\b/giu,'Random car'],
    [/\b(?:escolher|escolha|escolhe|selecione|selecciona|selecionar|seleccionar) (?:um |o )?(?:carro|automóvel|viatura)\b/giu,'Choose car'],
    [/\b(?:viaja|viaje|viajar) para (?:esta|essa) cidade (?:para |a fim de )aceitar\b/giu,'travel to this city to accept'],
    [/\b(?:viaja|viaje|viajar) para\b/giu,'travel to'],
    [/\b(?:não (?:estás|está|estou) na cidade correta|não (?:estás|está|estou) na cidade certa)\b/giu,'not in the right city'],
    [/\b(?:estás|está|você está) (?:pronto|preparado) para a (?:corrida|competi[cç][aã]o)\b/giu,"You're ready for the race"],
    [/\b(?:selecionaste|seleccionaste|selecionou|escolheste|escolheu) (?:um |o )?carro para (?:a corrida|a competi[cç][aã]o|correr)\b/giu,'Je hebt een auto geselecteerd om mee te racen'],
    [/\b(?:aguarda|aguarde|espera|espere) (?:até (?:a corrida terminar|ao fim da corrida)|o fim da corrida|a corrida terminar)\b/giu,'wait for the race to end'],
    [/\b(?:a corrida (?:acabou|terminou)|corrida (?:encerrada|terminada))\b/giu,'The Race has ended'],
    [/\b(?:verifica|verifique|consulta|consulte) (?:a tua |a sua |a )?(?:caixa de correio|caixa de entrada|mensagens) (?:para|pelos) (?:os )?resultados\b/giu,'check your inbox for results'],
    [/\b(?:ainda (?:estás|está) cansado da (?:tua |sua |última )?(?:última |anterior )?corrida)\b/giu,"You're still tired from your last race"],
    [/\b(?:podes|pode) iniciar (?:uma |a )?corrida aqui\b/giu,'you can start a race'],
    [/\b(?:podes|pode) (?:começar|iniciar) (?:uma |a )?corrida\b/giu,'you can start a race'],
    [/\b(?:só podes|só pode|poderás|poderá) viajar (?:novamente|de novo) (?:em|daqui a)\b/giu,'you can travel again in'],
    [/\b(?:ainda não podes|ainda não pode) viajar\b/giu,'travel cooldown'],
    [/\b(?:selecione|selecciona|seleccionar|seleciona|escolhe|escolha) (?:o teu |o seu |um |o )?(?:carro|automóvel|viatura) (?:com que (?:queres|quer) correr|com o qual (?:queres|quer) correr)\b/giu,'Select your car for the race'],
    [/\btodos\s+os\s+pilotos\s+est[aã]o\s+prontos\s+para\s+arrancar\b/giu,'All racers are ready for the race'],
    [/\bpor\s+favor\s+preenche\s+os\s+nomes\s+com\s+quem\s+tu\s+gostavas\s+de\s+competir\b/giu,'Please fill in the names'],
    [/\b(?:convidado|convidada)\b/giu,'Invited'],
    [/\b(?:a aguardar|aguardando|à espera) (?:do |pelo )?(?:motorista|condutor|piloto)\b/giu,'waiting for driver'],
    [/\b(?:a aguardar|aguardando|à espera) (?:do |pelo )?líder\b/giu,'wait for the leader'],
    [/\b(?:aceitar (?:o )?convite|aceite (?:o )?convite)\b/giu,'accept invitation'],
    [/\b(?:detalhes (?:do |de )?(?:assalto a estabelecimento|raid|ataque))\b/giu,'raid details'],
    [/\b(?:motorista|condutor|piloto) (?:atual|actual)\b/giu,'current driver'],
    [/\b(?:estás|está|você está) (?:agora )?a participar (?:neste|no) (?:assalto|raid|ataque)\b/giu,'you are now participating'],
    [/\b(?:iniciar|começar) (?:a )?(?:assaltar|atacar) em\b/giu,'start raiding in'],
    [/\b(?:podes|pode) (?:fazer|realizar) (?:outro|um novo) (?:raid|assalto a estabelecimento|ataque) (?:em|daqui a)\b/giu,'You can do another raid in'],
    [/\b(?:podes|pode) (?:fazer|realizar) (?:outro|um novo) (?:heist|assalto) (?:em|daqui a)\b/giu,'You can do another heist in'],
    [/\b(?:talvez queiras|talvez queira|poderás|poderá) tentar (?:a tua |a sua |a )?sorte em\b/giu,'You might want to try your luck in'],
    [/\b(?:podes|pode) tentar (?:a tua |a sua |a )?sorte em\b/giu,'You might want to try your luck in'],
    [/\b(?:não (?:podes|pode) (?:fazer|realizar|planear|planejar) (?:um )?(?:heist|assalto) nas seguintes cidades)\b/giu,'may not do a heist in the following cities'],
    [/\b(?:não (?:deves|deve|podes|pode) (?:fazer|realizar|planear|planejar) (?:outro|um novo) (?:heist|assalto) nesta cidade)\b/giu,"shouldn't plan another heist in this town"],
    [/\b(?:crime organizado|crimes organizados)\b/giu,'Georganiseerde Misdaad'],
    [/\b(?:mega crime organizado|mega crime)\b/giu,'Mega OC'],
    [/\b(?:podes|pode) viajar (?:novamente|de novo) (?:em|daqui a)\b/giu,'you can travel again in'],
    [/\b(?:podes|pode) viajar agora\b/giu,'you can travel now'],
    [/\b(?:parabéns|bem feito|muito bem)\b/giu,'WELL DONE'],
    [/\b(?:tentativa falhou|tentativa falhada|tentativa fracassada|falhaste a tentativa)\b!?/giu,'ATTEMPT FAILED!'],
    [/\b(?:demasiado cansado|muito cansado)\b/giu,'Too tired'],
    [/\b(?:roubaste|você roubou)\b/giu,'You Stole'],
    [/\b(?:tens|tem|possui) (?:uma |um )?arma\b/giu,'has a weapon'],
    [/\b(?:tens|tem|possui) (?:um )?colete\b/giu,'has a vest'],
    [/\b(?:ganhaste|ganhou|você ganhou) (?:o )?jackpot\b/giu,'YOU WON THE JACKPOT'],
    [/\b(?:o jackpot (?:é|está) (?:atualmente|actualmente|agora)|jackpot (?:atual|actual)|prémio acumulado atual|prêmio acumulado atual)\b/giu,'Current Jackpot'],
    [/\b(?:pacote|pack) de (?:balas|munições)\b/giu,'pack of bullets'],
    [/\b(?:aumentar (?:o )?lance para|aumentar (?:a )?licitação para)\b/giu,'Raise bid to'],
    [/\b(?:licitar como|dar lance como)\b/giu,'Bid as'],
    [/\b(?:ver (?:os )?marcos|ver (?:as )?conquistas)\b/giu,'VIEW MILESTONES'],
    [/\b(?:recolher|coletar|resgatar) (?:um )?(?:marco|conquista)\b/giu,'COLLECT MILESTONE'],
    [/\b(?:comprar\s*\/\s*vender|compra\s*\/\s*venda)\b/giu,'Buy/Sell'],
    [/\b(?:bebidas|bebidas alcoólicas|álcool)\s*:/giu,'Booze:'],
    [/\b(?:drogas|narcóticos)\s*:/giu,'Narcs:'],
    [/\b(?:dinheiro no bolso|no bolso|bolso)\s*:/giu,'Pocket:'],
    [/\b(?:quantidade)\s*:/giu,'Quantity:'],
    [/\b(?:nova iorque|nova york)\b/giu,'New York'],
    [/\bfiladélfia\b/giu,'Philadelphia']
  ];
  const cache=new Map();
  const text = v => {
    let raw=String(v??'');
    const original=raw;
    if(cache.has(original))return cache.get(original);
    for(const [re,replacement] of phrases) raw=raw.replace(re,replacement);
    // Timer labels can occur in full game text as well as a separate table cell.
    // Avoid replacing arbitrary short labels, e.g. a player named "Nome".
    raw=raw.replace(/(?:próxim[oa]|proxim[oa])(?:[ \t]+[\p{L}]+){1,12}(?=[ \t]*[:?]?\s*(?:\d|agora\b|já\b|disponível\b|now\b|nu\b|$))/giu, match=>{
      return label(match);
    });
    raw=raw.replace(/(?:Next (?:crime attempt|car theft attempt|car race|heist|spot raid|flight))\s*[:?]?\s*(?:agora|já|ja|disponível|disponivel)\b/giu, match=>match.replace(/(?:agora|já|ja|disponível|disponivel)\b/giu,'Now'));
    raw=raw.replace(/(\d+)\s*(?:dias?|horas?|minutos?|segundos?|mins?|segs?)\b/gi, part=>time(part));
    if(cache.size>=8)cache.delete(cache.keys().next().value);
    cache.set(original,raw);
    return raw;
  };
  const durationMs = v => {
    const value=time(v);
    if(value==='Now'||/^(?:ready|now|nu|klaar)$/i.test(value))return 0;
    if(!/^(?:\d+[DHMS]\s*)+$/i.test(value))return null;
    const units={D:86400000,H:3600000,M:60000,S:1000};
    const result=[...value.matchAll(/(\d+)([DHMS])/gi)].reduce((a,m)=>a+Number(m[1])*units[m[2].toUpperCase()],0);
    return Number.isSafeInteger(result)&&result>=0?result:null;
  };
  return Object.freeze({label,time,city,text,durationMs});
})();
const mrbPtLabel = MRB_PT_LOCALE.label;
const mrbPtTime = MRB_PT_LOCALE.time;
const mrbPtCity = MRB_PT_LOCALE.city;
const mrbPtText = MRB_PT_LOCALE.text;
const mrbPtDurationMs = MRB_PT_LOCALE.durationMs;


// PT TEST6: distinguish the actual game DOM from the SPA URL. A jail
// countdown at Now is only a reason to refresh information, not proof of release.
function mrbPtJailSnapshot(root=document.querySelector('#game_container')){
  const raw=String(root?.innerText||root?.textContent||'').replace(/\s+/g,' ').trim();
  const heading=/\b(?:est[aá]s|est[aá])\s+na\s+cadeia\s+pelos\s+pr[oó]ximos\b/i.exec(raw);
  const visible=!!heading||(/os\s+policias\s+est[aã]o\s+em\s+cima\s+de\s+ti/i.test(raw)&&/ala\s+de\s+seguran[cç]a\s+m[aá]xima\s+da\s+pris[aã]o/i.test(raw));
  const tail=heading?raw.slice(heading.index+heading[0].length).trim():'';
  const expired=!!heading&&/^(?:Now|Agora|Nu|J[aá]|0\s*(?:s|seg(?:undo)?s?))(?=\s|$)/i.test(tail);
  return {visible,expired};
}
function mrbPtInfoTimerRows(root=document.querySelector('#game_container')){
  const rows={crimes:null,cars:null};
  if(!root)return rows;
  for(const row of root.querySelectorAll('tr')){
    const cells=row.querySelectorAll(':scope > th,:scope > td');
    if(cells.length<2)continue;
    const label=String(mrbPtLabel(cells[0].textContent||'')).trim();
    if(/^(?:Volgende\s+misdaadpoging|Next\s+crime\s+attempt)\b/i.test(label))rows.crimes=row;
    if(/^(?:Volgende\s+autojatpoging|Next\s+car\s+(?:theft\s+)?attempt)\b/i.test(label))rows.cars=row;
    if(rows.crimes&&rows.cars)break;
  }
  return rows;
}
function mrbPtHasAccountTimers(root=document.querySelector('#game_container')){
  if(!root||mrbPtJailSnapshot(root).visible)return false;
  const rows=mrbPtInfoTimerRows(root);
  const known=row=>{
    if(!row)return false;
    const cells=row.querySelectorAll(':scope > th,:scope > td');
    return mrbPtDurationMs(cells[cells.length-1]?.textContent||'')!==null;
  };
  return known(rows.crimes)&&known(rows.cars);
}
function mrbPtJailBuyoutButton(root){
  if(!root||!mrbPtJailSnapshot(root).visible)return null;
  return [...root.querySelectorAll('input[type="submit"],input[type="button"],button')].find(el=>
    !el.disabled&&el.isConnected&&el.offsetParent!==null&&
    el.getAttribute('aria-disabled')!=='true'&&
    /^paga\s+a\s+tua\s+sa[ií]da\s+por\s+\$\s*[\d.,]+$/i.test(String(el.value||el.textContent||'').replace(/\s+/g,' ').trim()))||null;
}

// Optional, explicitly invoked read-only PT locale diagnostic.
try {
  unsafeWindow.mrbPtDiag = () => {
    const root=document.querySelector('#game_container');
    if(!root) return {version:'PT TEST8',host:location.hostname,gameContainer:false};
    const visible=e=>!e.closest('#mrbGoldMenu,#geneoSuperMenu') && (e.offsetParent!==null||e.getClientRects?.().length);
    const short=v=>String(v??'').replace(/\s+/g,' ').trim().slice(0,120);
    const rows=[...root.querySelectorAll('tr')].map(r=>[...r.querySelectorAll(':scope > th,:scope > td')]).filter(c=>c.length>=2);
    const timers=rows.map(c=>({label:short(c[0].textContent),canonical:mrbPtLabel(c[0].textContent),raw:short(c[c.length-1].textContent)}))
      .filter(x=>/^(?:próxim[oa]|proxim[oa]|next|volgende)/i.test(x.label))
      .map(x=>({label:x.label,canonical:x.canonical,raw:/^(?:[\d\s:dhms.,;]+|agora|já|ja|now|nu|ready|pront[oa]|disponível|disponivel)$/i.test(x.raw)||/^(?:\d+[DHMS]\s*)+$/i.test(mrbPtTime(x.raw))?x.raw:'(onbekend)',normalized:mrbPtDurationMs(x.raw)===null?'(onbekend)':mrbPtTime(x.raw)}));
    const buttons=[...root.querySelectorAll('button,input[type="submit"],input[type="button"]')].filter(visible)
      .map(e=>{let label=short(e.value||e.textContent);if(/^(?:bid as|licitar como|dar lance como)\b/i.test(label))label='Bid as (naam verborgen)';return {label,canonical:mrbPtLabel(label)};}).slice(0,35);
    return {version:'PT TEST8',host:location.hostname,moduleClass:short(root.className),timers,buttons};
  };
}catch(_){}


// Release 6.0.0-test30O: Heist Leader fast-start. Zodra een verzonden Heist-uitnodiging actief is, mag de Leader-wachtflow niet meer door Session Manager batch-gates minutenlang worden uitgesteld. De Leader controleert acceptatie elke 8-12s. Op GroupCrimes krijgt een zichtbare finale Start Heist-knop absolute voorrang: Heist claimt ownership en start direct, voordat Race-wachtlogica wordt toegepast. Passief wachten blijft op Mijn Account zodat Crimes/Cars tussendoor kunnen blijven werken.
// Release 6.0.0-test30N: Spot Leader second-pass structureel hersteld. Na de eerste Start/Update blijft de verplichte tweede doorgang actief, ook wanneer de server al cooldown toont of op de tweede detailweergave Driver/Auto niet meer wordt herhaald. Dispatcher kan een verse second-pass wakker houden zonder Spot=Nu te vereisen. Geen wijzigingen aan Driver-selectie, doelkeuze of Obay.
// Release 6.0.0-test30M: Obay-biedbevestiging schoon herschreven. De zichtbare JQI-popup kiest exact 'Bid Anonymously' of de default/naamgebonden 'Bid as <speler>'-knop. Native klik wordt eerst gebruikt; alleen als modal en serverrow aantoonbaar ongewijzigd blijven volgt maximaal één delegated jQuery-click op dezelfde knop. Een bod telt pas na echte UI/serverstate-wijziging. Scan-, budget-, scheduler- en 403-logica blijven verder ongewijzigd.
// Release 6.0.0-test30L: Global 403 Recovery herschreven. De eerste echte 403 opent exact een vaste 120s serverpauze; vervolg-403s verlengen die deadline niet meer. Tijdens backoff geeft mrbNavigate false terug zodat modules een geblokkeerde navigatie niet als succes behandelen. Race/group/CC ownership wordt vrijgegeven en na de oorspronkelijke deadline volgt exact een harde full-page recovery naar Mijn Account. Hiermee kan een requeststorm de 120s niet meer eindeloos vooruit schuiven.
// Release 6.0.0-test30K: Freeze Recovery schoon herschreven. Een stabiele grijze overlay / zichtbare modal die 20s geen DOM-voortgang toont mag nu herstellen, ook wanneer een stale popup- of module-busy state actief blijft. Normale cooldown-popups en recente handmatige invoer blijven beschermd; aparte 30s freeze-refresh guard voorkomt reload-loops.
// Release 6.0.0-test30J: Obay Kogels volledig schoon herschreven. Geen 30C-I patchketen meer: live DOM is bron van waarheid, exact 1 listing tegelijk, exact de geopende modal afhandelen, geen lokale bod-reservering, alleen werkelijk huidig saldo/startsaldo voor totaalbudget, en na elk bevestigd bod een volledig verse scan.
// Release 6.0.0-test30B: TESTVERSIE orchestrator-cleanup. Crimes/Cars behouden absolute server-Nu-prioriteit. Race en Groepsmisdaden worden daarna om-en-om centraal gecontroleerd; passieve wachtfases geven group-ownership direct vrij. Race lokale 2s-watcher uitgeschakeld. Race Leider keert na invite/wachtcontrole terug naar Mijn Account in plaats van Race te blijven pollen. Spot Driver met reeds ingezette auto doet alleen nog een centraal vergunde single-flight controle en houdt GroupCrimes niet vast. Heist Leider geeft ownership vrij tijdens wachten op Driver. Geen actie-selectors/formulieren inhoudelijk gewijzigd.
// Release 6.0.0-test30A: Crimes/Cars 403-recovery root-cause fix. Een HTTP-403 server-backoff breekt nu een lopende CC-cyclus atomair af: waiters/confirm/pending-click/nav-lease worden vrijgegeven, busy/current gaan terug naar idle en de bestaande Unified Dispatcher wordt exact na de backoff opnieuw gewekt. De globale navigatiegate blijft andere modules tijdens backoff stilhouden; geen extra poller/watchdog toegevoegd.
// Release 6.0.0-test29Y: bovenop TEST29X uitsluitend Spot Leider submit gecorrigeerd. Na Driver/0 kogels wordt exact hetzelfde gekozen target opnieuw in de live DOM gevonden en de actuele Go-knop weer via de bewezen native .click()-route bediend. requestSubmit is verwijderd omdat dit Omerta-knoplogica kan omzeilen en ten onrechte "Spot bestaat niet" kan opleveren. Target-selectie en TEST29X second-pass blijven ongewijzigd.
// Release 6.0.0-test29X: exact TEST29F als functionele basis behouden. Alleen twee Spot-Leiderproblemen aangepast: (1) na Driver/0 kogels wordt het gekozen doel opnieuw uit de live DOM opgezocht en via de actuele verbonden Go/form verstuurd, zodat een SPA-rerender de invite niet verliest; (2) de eerste Spot-uitkomst blijft verplicht dezelfde cyclus hervatten via GroupCrimes -> actieve Spot -> tweede Start/Update voordat COMPLETE/Mijn Account is toegestaan. Target-selectie, Driver-flow en overige modules zijn verder ongewijzigd.
// Release 6.0.0-test29F: Bodyguard Trainer herstelt stale needsWork=false. Ook bij eerder bereikte doelen plant hij elke 15 minuten een echte Bodyguards-herinspectie; oude false/nextCheck=0 state wordt na update direct opnieuw gevalideerd. Geen wijzigingen aan Race/Heist/Spot/Crimes/Cars/D&D.
// Release 6.0.0-test29E: uitsluitend bron-diagnose bovenop TEST29D. MutationObservers tonen nu eerste echte aanmaakframe + moduleclassificatie; centrale scheduler bewaart per task een bronframe/perfLabel zodat zware timeout/interval-callbacks niet meer als generieke dnd:timeout-ID verschijnen. Geen navigatie-, Spot-, Heist-, Race-, Crimes/Cars- of timerflow gewijzigd. Gebruik mrbPerfDiag(true), mrbObserverDiag() en mrbTaskSourceDiag().
// Release 6.0.0-test29D: Spot Leider second-pass structureel hersteld. Na de eerste Start/Update blijft dezelfde actieve Spot-cyclus eigenaar van zijn bestaande timeout-state en wordt de verplichte tweede doorgang direct hervat: kort settlen -> Groepsmisdaden -> actieve Spot -> tweede Start/Update -> Mijn Account. Geen nieuwe watcher/loop toegevoegd. Leader zonder Crimes/Cars wacht niet meer op de langzame 35s achtergrond-hercontrole voor deze verplichte tweede pass.
// Release 6.0.0-test29C: Spot Driver passieve invite-probes zijn volledig onder de Unified Dispatcher gebracht. De eigen Spot-tick mag bij Spot=Nu niet meer zelfstandig naar Groepsmisdaden navigeren; alleen een centrale Spot-wake geeft exact één probe-permit. Crimes/Cars, Race en Heist houden daardoor hun dispatcher-prioriteit. Na een lege probe keert Driver terug naar Mijn Account en wacht op een nieuwe centrale wake. Actieve Spot-flow na echte uitnodiging/acceptatie blijft ongewijzigd. Performance/observer-diagnose uit TEST29B blijft behouden.
// Release 6.0.0-test29B: performance-diagnose uitgebreid met bronlabels/stacks voor iedere MutationObserver. Geen moduleflow gewijzigd. Gebruik mrbPerfDiag() of mrbPerfDiag(true).


// TEST29E OBSERVER SOURCE LABELS - READ ONLY
(function installMRBObserverSourceDiag29E(){
  'use strict';
  try {
    const root = unsafeWindow || window;
    if (root.__mrbObserverSourceDiag29EInstalled) return;
    root.__mrbObserverSourceDiag29EInstalled = true;
    const NativeMO = root.MutationObserver || window.MutationObserver;
    if (!NativeMO || NativeMO.__mrb29eWrapped) return;
    const obsStats = new Map();
    let seq = 0;
    function lines(st){ return String(st||'').split('\n').map(x=>x.trim()).filter(Boolean); }
    function meaningfulFrame(st){
      const ls=lines(st).slice(1);
      const skip=/installMRBObserverSourceDiag29E|WrappedMutationObserver|MRBPerfMutationObserver|new Error|userscript\.html\?name=.*:(?:4[0-9]|5[0-9]|6[0-9]|7[0-9]):/i;
      return ls.find(x=>!skip.test(x)) || ls[0] || 'unknown';
    }
    function moduleFrom(st){
      const x=String(st||'').toLowerCase();
      if(/spot|raid|groupcrimes|mrbspotoverval/.test(x)) return 'spot';
      if(/heist/.test(x)) return 'heist';
      if(/crimes|cars|autojat/.test(x)) return 'crimes-cars';
      if(/race/.test(x)) return 'race';
      if(/smuggl|dnd|d&d|drugs|booze/.test(x)) return 'dnd';
      if(/captcha/.test(x)) return 'captcha';
      if(/goldmenu|menu|ui|panel/.test(x)) return 'menu';
      if(/bodyguard/.test(x)) return 'bodyguard';
      if(/bullet/.test(x)) return 'bullets';
      if(/lackey/.test(x)) return 'lackey';
      return 'other';
    }
    function callbackName(cb){ return (cb && cb.name) ? String(cb.name) : 'anonymous'; }
    function WrappedMutationObserver(cb){
      const rawStack = String(new Error().stack||'');
      const sourceFrame = meaningfulFrame(rawStack);
      const module = moduleFrom(rawStack+' '+sourceFrame+' '+callbackName(cb));
      const id = ++seq;
      const stat = {id,module,callback:callbackName(cb),sourceFrame,sourceStack:lines(rawStack).slice(1,10).join(' <- '),callbacks:0,records:0,totalMs:0,maxMs:0,lastMs:0,lastAt:0,observeCalls:0,targets:[]};
      obsStats.set(id,stat);
      const wrapped = function(records, observer){
        const t0 = performance.now();
        try { return cb.call(this,records,observer); }
        finally {
          const ms = performance.now()-t0;
          stat.callbacks++; stat.records += records?.length||0; stat.totalMs += ms; stat.maxMs=Math.max(stat.maxMs,ms); stat.lastMs=ms; stat.lastAt=Date.now();
          try{ root.__mrbPerf29A?.recordObserver?.(`${module}:${sourceFrame}`,ms,records?.length||1); }catch(_){}
        }
      };
      const inst = new NativeMO(wrapped);
      const nativeObserve = inst.observe.bind(inst);
      inst.observe = function(target,options){
        stat.observeCalls++;
        try { stat.targets.push({tag:target?.tagName||'',id:target?.id||'',className:String(target?.className||'').slice(0,100),subtree:!!options?.subtree,childList:!!options?.childList,characterData:!!options?.characterData,attributes:!!options?.attributes}); } catch(_) {}
        return nativeObserve(target,options);
      };
      return inst;
    }
    WrappedMutationObserver.prototype = NativeMO.prototype;
    Object.setPrototypeOf(WrappedMutationObserver, NativeMO);
    WrappedMutationObserver.__mrb29eWrapped = true;
    try { root.MutationObserver = WrappedMutationObserver; } catch(_) {}
    try { window.MutationObserver = WrappedMutationObserver; } catch(_) {}
    root.mrbObserverDiag = function(){
      const rows=[...obsStats.values()].map(x=>({id:x.id,module:x.module,callback:x.callback,records:x.records,callbacks:x.callbacks,totalMs:+x.totalMs.toFixed(1),maxMs:+x.maxMs.toFixed(1),avgMs:+(x.totalMs/Math.max(1,x.callbacks)).toFixed(3),lastMs:+x.lastMs.toFixed(1),sourceFrame:x.sourceFrame,targets:x.targets})).sort((a,b)=>b.records-a.records);
      console.table(rows);
      return rows;
    };
    root.mrbObserverSourceFull = id => obsStats.get(Number(id)) || null;
    try{ window.mrbObserverDiag=root.mrbObserverDiag; window.mrbObserverSourceFull=root.mrbObserverSourceFull; }catch(_){}
    console.info('[MRB PERF 29E] MutationObserver bronframes actief');
  } catch(e) { console.warn('[MRB PERF 29E] observer bronlabels fout',e); }
})();

// =========================================================
// TEST29A PERFORMANCE DIAG - READ ONLY
// =========================================================
(function installMRBPerf29A(){
  'use strict';
  try {
    const root = unsafeWindow || window;
    const now = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
    const wall = () => Date.now();
    const prevCount = Number(root.__mrbGoldInstanceCount || 0);
    const instanceCount = prevCount + 1;
    root.__mrbGoldInstanceCount = instanceCount;
    const startedAt = wall();
    const taskStats = new Map();
    const observerStats = new Map();
    const longTasks = [];
    const lagSamples = [];
    const snapshots = [];
    let maxLag = 0;

    function stat(map,key){
      key=String(key||'anonymous');
      let x=map.get(key);
      if(!x){ x={count:0,totalMs:0,maxMs:0,lastMs:0,lastAt:0}; map.set(key,x); }
      return x;
    }
    function record(map,key,ms,extraCount=1){
      const x=stat(map,key);
      x.count += Math.max(1,Number(extraCount)||1);
      x.totalMs += Math.max(0,Number(ms)||0);
      x.lastMs = Math.max(0,Number(ms)||0);
      x.maxMs = Math.max(x.maxMs,x.lastMs);
      x.lastAt = wall();
    }
    function trim(arr,max){ if(arr.length>max) arr.splice(0,arr.length-max); }
    function top(map,n=15){
      return [...map.entries()].map(([name,x])=>({
        name,count:x.count,totalMs:+x.totalMs.toFixed(1),maxMs:+x.maxMs.toFixed(1),
        avgMs:+(x.totalMs/Math.max(1,x.count)).toFixed(2),lastMs:+x.lastMs.toFixed(1),lastAt:x.lastAt
      })).sort((a,b)=>b.totalMs-a.totalMs).slice(0,n);
    }
    function snapshot(){
      let sched=null, group=null, cc=null, spot=null, race=null, heist=null;
      try{ sched=root.mrbCentralPulse?.state?.()||null; }catch(_){}
      try{ group=root.mrbGroupTransaction?.state?.()||null; }catch(_){}
      try{ cc=root.mrbV9CrimesCars?.state?.()||null; }catch(_){}
      try{ spot=root.mrbSpotRaidCoreV3?.getState?.()||null; }catch(_){}
      try{ race=root.mrbModuleStateRegistry?.get?.('Race')||root.mrbModuleStateRegistry?.get?.('race')||null; }catch(_){}
      try{ heist=root.mrbHeistCoreControl?.getState?.()||null; }catch(_){}
      const x={at:wall(),href:String(location.href||''),hidden:!!document.hidden,
        sched:sched?{activeTasks:sched.activeTasks,runningTasks:sched.runningTasks}:null,group,
        cc:cc?{busy:!!cc.busy,current:cc.current||'',confirmPendingKind:cc.confirmPendingKind||'',forcedRetryKind:cc.forcedRetryKind||''}:null,
        spot:spot?{role:spot.role,state:spot.state,nextAt:spot.nextAt}:null,
        race:race?{phase:race.phase||race.state||'',running:race.running}:null,
        heist:heist?{phase:heist.phase||heist.state||'',role:heist.role||''}:null};
      snapshots.push(x); trim(snapshots,40);
      return x;
    }

    const api={
      version:'29E',instanceCount,startedAt,
      recordTask:(label,ms)=>record(taskStats,label,ms),
      recordObserver:(label,ms,mutationCount)=>record(observerStats,label,ms,mutationCount||1),
      noteLag:(lag)=>{ lag=Math.max(0,Number(lag)||0); maxLag=Math.max(maxLag,lag); lagSamples.push({at:wall(),lag:+lag.toFixed(1)}); trim(lagSamples,120); },
      snapshot,
      report:(verbose=false)=>{
        const report={version:'29E',instanceCount,uptimeSec:Math.round((wall()-startedAt)/1000),
          maxEventLoopLagMs:+maxLag.toFixed(1),recentLag:lagSamples.slice(-20),
          topSchedulerCallbacks:top(taskStats,verbose?30:12),
          topMutationObservers:top(observerStats,verbose?30:12),
          longTasks:longTasks.slice(verbose?-30:-12),latestSnapshot:snapshot(),
          recentSnapshots:verbose?snapshots.slice(-20):undefined};
        try{ console.group(`[MRB PERF 29E] instances=${instanceCount} maxLag=${report.maxEventLoopLagMs}ms`); console.log(report); console.table(report.topSchedulerCallbacks); console.table(report.topMutationObservers); console.groupEnd(); }catch(_){}
        return report;
      }
    };
    root.__mrbPerf29A=api;
    root.mrbPerfDiag=(verbose=false)=>api.report(verbose===true);
    try{ window.mrbPerfDiag=root.mrbPerfDiag; globalThis.mrbPerfDiag=root.mrbPerfDiag; }catch(_){}

    if(instanceCount>1) console.warn(`[MRB PERF 29E] LET OP: ${instanceCount} Gold-instanties in dezelfde pagina-context.`);
    else console.info('[MRB PERF 29E] runtime instance #1');

    try{
      if(typeof PerformanceObserver==='function' && PerformanceObserver.supportedEntryTypes?.includes?.('longtask')){
        const po=new PerformanceObserver(list=>{ for(const e of list.getEntries()){ longTasks.push({at:wall(),duration:+e.duration.toFixed(1),name:e.name||'longtask'}); trim(longTasks,80); } });
        po.observe({entryTypes:['longtask']});
      }
    }catch(_){}

    const nativeSetTimeout = root.setTimeout?.bind(root) || setTimeout;
    let expected=now()+2000;
    function lagTick(){
      const t=now(); api.noteLag(Math.max(0,t-expected)); expected=t+2000;
      nativeSetTimeout(lagTick,2000);
    }
    nativeSetTimeout(lagTick,2000);
    function sampleTick(){ snapshot(); nativeSetTimeout(sampleTick,10000); }
    nativeSetTimeout(sampleTick,10000);
  } catch(e) { try{ console.warn('[MRB PERF 29A] init fout',e); }catch(_){} }
})();

class MRBPerfMutationObserver extends MutationObserver {
  constructor(callback){
    const label=(callback&&callback.name)||'anonymous-observer';
    super((mutations,observer)=>{
      const t0=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
      try { return callback(mutations,observer); }
      finally {
        const t1=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
        try{ unsafeWindow.__mrbPerf29A?.recordObserver?.(label,t1-t0,mutations?.length||1); }catch(_){}
      }
    });
  }
}

// Release 6.0.0-test27Z-CCSPOT-BACKOFFFIX: CC-bevestiging aangescherpt: DOM-knopverdwijnen/module-overgang gelden niet langer als bewijs van een uitgevoerde actie; bij ontbreken van echt resultaat/cooldown volgt serververificatie via Mijn Account. Globale HTTP-403 backoff negeert bekende passieve/diagnostische requests (ntp.php, ajax_debug.php, Statistics/global_stats, Services.Account) maar blijft actief voor echte game/module-requests. mrbLogoutDiag wordt ook via window/globalThis gepubliceerd. Overige moduleflows ongewijzigd.
// Release 6.0.0-test27Z-CCSPOT-LOGOUTDIAG: read-only persistente logout-diagnose toegevoegd bovenop de bestaande Flight Recorder. Geen navigatie, clicks, timers of module-state gewijzigd. Gebruik mrbLogoutDiag() na onverwachte logout; mrbLogoutDiag(true) toont ruimer eventdetail.

// Release 6.0.0-test27Z-CC-SPOTFIX: gerichte Spot root-cause fix bovenop de bewezen CC-fix. Een live Mijn Account Spot=Nu wist nu direct een stale COOLDOWN-state voordat de Leader-cooldownguard draait. Driver-probes mogen geen group-owner claimen en openen vanaf Groepsmisdaden alleen nog een Spot-entry met expliciete uitnodiging/acceptatie-indicatie; een generieke Spot-link wordt niet meer geopend. Geen wijzigingen aan Race/Heist/Travel/captcha/Session Manager.
// Release 6.0.0-test27Z-CCFIX: gerichte Crimes/Cars root-cause fix bovenop exact TEST27Z. Travel/captcha/Race/Heist/Session Manager ongewijzigd. Crimes kiest altijd de laatste optie; Cars behoudt hoogste %. Een CC-klik wordt pas als echte poging geregistreerd na zichtbare outcome of serverbevestigde toekomstige cooldown. Bij een niet-bevestigde klik keert CC eenmalig terug naar Mijn Account: server=toekomst bevestigt de poging, server=Nu laat dezelfde actie veilig opnieuw starten. Extra read-only CC-navigatielogging toegevoegd.
// Release 6.0.0-test27Z: Travel-herstel en legacy-cleanup. Travel gebruikt nu DOM-first pagina-detectie zodat een stale SPA-URL na een eerdere reis de tweede/volgende reis niet meer kan vasthouden. Travel wacht bovendien zolang een echte Race/Heist/Spot group-transaction actief is. Freeze Recovery mag na 15s bevestigde verweesde overlay een veilige force-refresh doen zonder door een stale planner/module-busy state te worden tegengehouden. Oude MasterControl_GAS polling, Opt-out Master UI en Master-only shop/travel hooks verwijderd; raceSet/ocSet blijven als compatibele externe hooks bestaan.
// Release 6.0.0-test27Y: Travel Mijn Account-herkenning structureel hersteld. Alleen Travel onInfo() is aangepast: URL route (pathname/search/hash/href) plus zichtbare Mijn Account-DOM/timerlabels zijn nu geldig, terwijl een zichtbare Travelmodule expliciet geen Mijn Account is. Geen Heist-, bestemmings-, scheduler-, interval- of navigatielogica gewijzigd.
// Release 6.0.0-test27W: Travel-Heist voorbereiding gebruikt nu echte Heist-stadbeschikbaarheid uit Groepsmisdaden. Binnen de Heistbuffer doet Travel, zodra de vluchttimer vrij is, eerst een begrensde GroupCrimes-probe om geblokkeerde/beschikbare steden te lezen. Staat de Leider in een ongeschikte stad (zoals Chicago wanneer Feds die blokkeren), dan kiest Travel direct een toegestane beschikbare Heiststad in plaats van de volledige 30 minuten te blijven staan. De probe wordt kort gecachet en na gebruik teruggegeven aan Mijn Account; geen extra loop toegevoegd.
// Release 6.0.0-test27V: Travel las de verkeerde timerlabels. Mijn Account toont in NL 'Volgende vlucht', terwijl de Travel-module alleen 'Reis/Travel/Volgende reis' accepteerde. Daardoor bleef readTravelTimer() leeg en werd de reis nooit uitgevoerd, ook al stond de serverwaarde zichtbaar op Nu. De timerherkenning gebruikt nu expliciet Volgende vlucht/Next flight naast de oude labels. Geen nieuwe loop of scheduler toegevoegd.
// Release 6.0.0-test27U: Travel-wake structureel hersteld. Een live Mijn Account-serverwaarde Volgende vlucht=Nu doorbreekt nu een eventueel stale lokale nextCheck-deadline. Zodra een reis werkelijk uitvoerbaar is wordt de gekozen stad als pending handoff opgeslagen; de bestaande Travel-tick verifieert vervolgens dat de Travelpagina echt zichtbaar is voordat de stad wordt aangeklikt. mrbNavigate-return=true wordt dus niet meer als bewijs gezien dat de SPA daadwerkelijk is overgegaan. Geen extra loop toegevoegd; bestaande 1s Travel-task blijft de enige runtime-aansturing.
// Release 6.0.0-test27T: Travel is uitgebreid met een 30-minuten Heist-voorbereidingsmodus en optionele Leader/Driver lockstep-bestemming. Buiten de buffer blijft rank-Travel actief; binnen 30 minuten voor Heist reist Travel alleen nog naar een Heist-toegestane stad of blijft staan wanneer de huidige stad al geschikt is. In lockstep-modus kiezen beide accounts deterministisch dezelfde routestad per halfuurslot, zonder extra server-endpoint. Bestaande Travel-module hergebruikt; geen tweede Travel-loop toegevoegd.
// Release 6.0.0-test27S: structurele Race wake/ownership-fix. Een verlopen opgeslagen Race-startplan wordt nu uitgevoerd i.p.v. opnieuw vooruit gepland; de Unified Dispatcher beschouwt een ontbrekende Race-wake niet langer als succes; Race exporteert daarom een echte centrale wake-functie. WAITING_DRIVER is passief en geeft de group-owner vrij. Session Manager beschouwt uitsluitend passieve Race-wachtstaten als refresh-veilig, zodat een stale Race de Smart Idle Refresh niet meer onbeperkt blokkeert. Geen extra Race-loop toegevoegd.
// Release 6.0.0-test27R: minimale Race-responsivenessfix op de teruggerolde stabiele Race-basis. Driver startplan verkort van 25-30s naar 8-12s zodat een verse uitnodiging ook zonder Crimes/Cars snel wordt geopend. Leider herkent nu ook de Nederlandse eindtekst 'De Race is afgelopen, controleer je postbus voor de resultaten' en verlaat een afgeronde Race binnen circa 1-2s naar Mijn Account, zodat andere modules direct weer timers kunnen lezen. Geen nieuwe Race-state-machine, watchdog of extra moduleloop toegevoegd. Zichtbare scriptnaam is MRB Gold Edition.
// Release 6.0.0-test27Q: Race-module volledig teruggezet naar de bewezen 5.8.52/5.8.12-basis in plaats van verder te patchen op 27N-27P. Hiermee verdwijnen de nieuwe Race-state/inspect/verify-lagen die Leader, Driver en post-race konden vasthouden. De structurele TEST27M Crimes/Cars jail-release fix en overige modules blijven behouden. Zichtbare menuheader opgeschoond naar 'MRB Gold Edition'.
// Release 6.0.0-test27P: Leader partner-check is nu een strikt begrensde inspectie. Na het openen van /races.php geldt alleen een aantoonbare Start-knop/ready-status als reden om op Race te blijven; elke andere geldige niet-ready toestand (zoals Accepted zonder ingestelde auto) wordt direct WAITING_DRIVER en yieldt naar Mijn Account. De oude tekstafhankelijke fallback naar leader_raceFlow is verwijderd, zodat een onbekende/wijzigende status nooit meer de Racepagina kan vasthouden en Crimes/Cars blokkeren.
// Release 6.0.0-test27O: Race Leider geeft direct na het versturen van de uitnodiging de atomaire LEADER_INVITE-fase vrij. De uitnodiging blijft persistent pending, maar de Leider gaat meteen naar Mijn Account en plant exact één partner-hercontrole. Hierdoor kunnen Crimes/Cars tijdens het wachten op de Driver gewoon doorlopen. Pas de korte LEADER_INSPECT en STARTING-fasen zijn atomair. Geen extra loop toegevoegd.
// Release 6.0.0-test27N: structurele Race-state cleanup voor Leider + Driver. Eén gedeelde atomic/passive fase-definitie is nu leidend voor group ownership en preemption. Leider inspecteert /races.php kort atomair (LEADER_INSPECT) zodat Crimes/Cars de DOM niet tussen laden en Start-detectie kunnen vervangen; pas echte WAITING_DRIVER yieldt. De Race-yield watchdog mag atomaire Race-fasen niet meer naar IDLE herschrijven. Driver opent een verse Race sneller (8-12s na server-Nu i.p.v. 25-30s) en een bestaande DRIVER_READY wordt bij server-Nu begrensd op de Racepagina geverifieerd in plaats van tot 90s passief te blokkeren. Geen extra moduleloop toegevoegd; Unified Dispatcher blijft enige externe wake-owner.
// Release 6.0.0-test27M: WAIT_JAIL_RELEASE wordt nu daadwerkelijk door de bestaande Unified Dispatcher voortgezet. De dispatcher roept de centrale Crimes/Cars-task elke 250ms wakker zolang jailReleasePending actief is; er is geen extra timer/loop toegevoegd. Hierdoor kan de flow na Buy out door naar vrij-status -> Mijn Account -> verse timer-sync.
// Release 6.0.0-test27L: post-buyout Mijn Account recovery. De borgsom-resultaatpagina gebruikt dezelfde /information.php-route en werd daardoor ten onrechte als volledig Mijn Account gezien. sameRouteRecovery kan nu bewust een zichtbare gelijknamige resultaatroute herladen; WAIT_JAIL_RELEASE doet dit single-flight wanneer timers ontbreken en de borgsom/vrijmelding zichtbaar is. Geen extra poller of watchdog.
// Release 6.0.0-test27K: structurele Crimes/Cars jail-lifecycle. Buy out leidt niet meer direct naar scheduleCooldown/module-reload. De CC-runner houdt ownership in WAIT_JAIL_RELEASE, wacht op stabiele server/DOM-bevestiging dat jail weg is, gaat daarna eerst naar Mijn Account, leest Crimes+Cars timers opnieuw server-side en geeft pas dan de Unified Scheduler vrij. Geen extra watchdog/losse retry-loop; dezelfde centrale CC-task bezit de volledige jail-overgang.
// Release 6.0.0-test27J: structurele Heist Driver scheduler-cleanup. Een passieve Driver-probe claimt geen group-owner meer, wordt uitsluitend door de Unified Dispatcher opnieuw gewekt en plant na een lege GroupCrimes-controle geen eigen driverStart-callback meer. Pas bij een echte Heist-uitnodiging claimt de Driver ownership. Race kan daardoor tijdens een passieve Heist-probe direct preempten/accepten.
// Release 6.0.0-test27I: Garage Quick Actions heeft opnieuw een aparte 'Heist Auto'-knop. Gebruikt dezelfde bestaande garage-submitroute als OC/MOC, Spotoverval en Repareer; overige moduleflows ongewijzigd.
// Release 6.0.0-test27H: Spot Driver-probes claimen geen centrale group-owner meer. Alleen een echte Spot-uitnodiging/acceptatie/auto-ready fase bezit Spot; passieve GroupCrimes-probes geven ownership expliciet vrij zodat een al verzonden Race direct door de Driver kan worden afgehandeld.
// Release 6.0.0-test27c: Race Driver stale DRIVER_READY guard. Een bevestigde Driver-ready krijgt een maximale levensduur van 90s zolang geen echte servercooldown wordt gezien. Daarna worden oude driver-watch, Race-plan en group-owner vrijgegeven en mag een verse Race=Nu een nieuwe invite-cyclus starten. Binnen 90s blijft de anti-dubbelstart intact. Geen Leider-, Crimes/Cars-, Heist- of Spot-flow gewijzigd.
// Release 6.0.0-test27: centrale Crimes/Cars stabiliteitsfix. Na een eigen CC-poging wordt een nog stale Nu/Now serverwaarde niet opnieuw als nieuwe execute-permission geaccepteerd totdat de server eerst een echte toekomstige cooldown heeft bevestigd. CC confirm-wachten blokkeert Race/Heist/Spot niet meer zonder server-ready actie. Unified preemption/dispatcher respecteert nu ook de globale HTTP-403 server-backoff. Geen Race-, Heist- of Spot-actielogica gewijzigd.

// Release 6.0.0-test26: final audit / Gold candidate. Tijdelijke Navigation Audit verwijderd; bewezen modules gebruiken waar veilig alleen de centrale mrbNavigate-owner als navigatiepad. Dode directe GUI/location fallbacks uit Spot, Bodyguard, D&D, Boozen, Bullets, Travel en Fill Lackey verwijderd. Milestones bewust volledig ongemoeid gelaten. Geen actieflow of prioriteitsvolgorde gewijzigd.
// Release 6.0.0-test25b: D&D wacht op een volledige, tweemaal stabiel gelezen Travel-prijsmatrix voordat hoogste/laagste Cocaine-stad wordt gekozen. Geen lokale verkoop op basis van gedeeltelijk gerenderde SPA-tabel.

// Release 6.0.0-test25: performance root-cause cleanup op basis van DevTools-profiel. Session-safe active() is nu een goedkope cached state-read in plaats van een volledige DOM-scan per guard-call; login/Cloudflare/shell-detectie vermijdt innerText/layout-scans op een bewezen game-shell. Flight Recorder gebruikt lichte textContent snapshots. Unified Dispatcher scant Mijn Account-timers in één pass en gebruikt adaptieve deadlines (250ms alleen vlak rond Crimes/Cars-due/actieve transacties, 1s idle). Functionele moduleflows en Milestones inhoudelijk ongemoeid.
// Release 6.0.0-test24: centrale timerkernel deadline-driven gemaakt (geen vaste 100ms poll meer). Session Manager/Refresh plannerManaged/V9-bridge en legacy self-timeout verwijderd; één Unified task beheert alleen unieke refresh/freeze-functies. Dubbele timer-sync vanuit Session Manager verwijderd. Milestones inhoudelijk ongemoeid.
// Release 6.0.0-test20d: Bodyguard de-train gebruikt de zichtbare Attack/Defence-rij als bron van waarheid voor de Untrain-knop, in plaats van te vertrouwen op de interne action-naam.
// Release 6.0.0-test20e: Bodyguard train/de-train gescheiden binnen dezelfde Unified task. Untrain negeert de 1-minuut trainingstimer; train respecteert die timer en krijgt zodra hij vrij is een actie-slot, waarna de-trainen tijdens de nieuwe cooldown direct doorgaat. Geen tweede loop.
// Release 6.0.0-test23d: D&D valideert voor ELKE nieuwe marktbeslissing eerst live de volledige smokkelvoorraad. De inventory-snapshot is alleen nog korte overdracht Smokkelen -> Travel binnen dezelfde marktcyclus; een oude lege snapshot kan nooit meer direct een koopreis starten.
// Release 6.0.0-test23c: D&D pending marktstad wordt alleen als aankomstdoel vertrouwd na een daadwerkelijk geslaagde reis. Oude/stale pending koop/verkoopsteden worden eerst via actuele Travel-prijzen opnieuw gevalideerd.
// Release 6.0.0-test23b: Small modules cleanup opnieuw vanaf TEST22. Fill Lackey gebruikt geen eigen 6-uurs timeout-owner meer maar een enkele Unified timerkernel-task met persistente nextAt. Milestones is volledig behouden en wordt pas later apart getest/opgeschoond.
// Release 6.0.0-test22: OC cleanup. Oude V9 planner/task-wrapper en nep-cooldown polling verwijderd; OC blijft bewust PREP-only totdat actuele HTML-selectors zijn gekoppeld. Toggle/rol/state registry en legacy-flow blokkade blijven behouden via een kleine compatibele controller.
// Release 6.0.0-test21: Bullets cleanup. Oude plannerManaged/V9-plannerbridge en dubbele legacy-mainLoop verwijderd; Bullets draait via één Unified task. Lokale prijscheck, maxprijs, kooplimieten en Sluggs-flow blijven behouden.
// Release 6.0.0-test20c: Bodyguard exact-target omtraining. Stats boven het ingestelde doel worden eerst via untrain_attack/untrain_defense afgebouwd (confirm automatisch akkoord), daarna worden tekorten naar het exacte Attack/Defence-doel getraind. Zelfde Unified task/cooldowns; geen tweede de-trainer-loop.
// Release 6.0.0-test20b: centrale Group Transaction Owner voor Race/Heist/Spot. Een eenmaal gestarte groepsflow houdt exclusief ownership totdat de eigen module cooldown/idle bevestigt; nieuwe groepsflows blijven geparkeerd. Crimes/Cars mogen veilig preempten zonder ownership te wissen.
// Release 6.0.0-test20: Bodyguard Trainer cleanup. Dode plannerManaged/V9-plannerbridge en fallback-dualiteit verwijderd; Bodyguard draait via een enkele benoemde Unified Scheduler-task. Trainingslogica, presets, aankopen en prioriteitsinstelling inhoudelijk ongewijzigd.
// Release 6.0.0-test19b: gedeelde Jail Buyout-controller voor Boozen en D&D. Beide blijven, wanneer cc_buyout actief is, gecontroleerd uitkopen totdat de gevangenisstatus echt weg is en hervatten daarna hun eigen flow. Geen aparte jail-fixloops per module.
// Release 6.0.0-test19f: Boozen same-route form recovery. Een /smuggling.php-resultaat zonder formulier wordt via de centrale navigator exact eenmaal als same-route herstel geladen; geen parkeerroute via Mijn Account en geen directe GUI-bypass.
// Release 6.0.0-test19e: Boozen buyout/result recovery. Een /smuggling.php-resultaat zonder echt formulier wordt niet meer als actieve Smokkelen-pagina behandeld: Boozen parkeert eenmalig via Mijn Account en laat de volgende hoofdloop schoon terugkeren naar Smokkelen. Geen extra watchdog of directe GUI-bypass.
// Release 6.0.0-test19d: Boozen continuous transaction. Na jail/resultaat wordt het echte Smokkelen-formulier single-flight hersteld; zolang Boozen actief is blijft de cyclus verkopen -> kopen herhalen. Vaste 3.5s waits vervangen door korte server-settle zonder extra watchdog.
// Release 6.0.0-test18g: D&D Smokkelen-overgang single-flight. Per D&D-transactie maximaal een /smuggling.php-aanvraag; daarna passief wachten op het echte formulier. Een overgenomen SPA-route wordt yield, geen hernavigatiestorm. Koop/verkoopdoelen en Race-fix uit TEST18F blijven behouden.
// Release 6.0.0-test18e: D&D transaction travel-gate + local optimal action.
// Release 6.0.0-test18d: D&D flight-deadline parking. Zichtbare Travel-cooldown wordt als serverwaarheid opgeslagen; D&D verlaat Travel en plant geen nieuwe Travel-request voor de opgeslagen vluchtdeadline. Geen polling van Travel tijdens cooldown.
// Release 6.0.0-test18c: D&D page-ownership root-cause fix. Een Travel-navigatie geldt pas als geslaagd zodra de Travel DOM/prijstabel werkelijk zichtbaar is; Crimes/Cars-preemption wordt als yield behandeld, niet als prijsleesfout.
// Release 6.0.0-test18: D&D cleanup: dode plannerManaged/V9-planner-dualiteit en orphaned plannerStep verwijderd. Werkende trade-core, koop/verkoop/reislogica en centrale mrbSetTimeout scheduling blijven inhoudelijk ongewijzigd.

// Release 6.0.0-test17-heist-clean: Heist cleanup: dode heistCrimesCarsOwnPriority()-checks en de laatste handmatige mrbResumePriorityTimers-handoff verwijderd; Unified Dispatcher is nu de enige Crimes/Cars-prioriteitsarbiter voor Heist. Leider/Driver-flow, steden, reizen, invite, auto, Race-ownership, start, winst en cooldown inhoudelijk ongewijzigd.
// Release 6.0.0-test15b-cc-observer-single-flight: Crimes/Cars root-cause fix: waitAndClick MutationObserver is one-shot zodra een DOM-trigger een volgende actie/overgang claimt. Voorkomt herhaald klikken op #popupButtonNow en meerdere identieke GUI.loadPage-calls tijdens dezelfde SPA-overgang. Geen scheduler-, selectie- of actieflow gewijzigd.
// Release 6.0.0-test15-race-clean: Race cleanup: dode Crimes/Cars-priority/yieldpaden en lokale 2s Race-watcher verwijderd; Unified Scheduler is de enige externe Race-wake. Leider/Driver-acties, auto, invite, resultaat en Info single-flight zijn inhoudelijk ongewijzigd.
// Release 6.0.0-test16-spot-clean: Spot cleanup: dode Crimes/Cars-prioriteitscheck en handmatige mrbResumePriorityTimers-handoff verwijderd; Unified Dispatcher is nu de enige cross-module arbiter voor Spot. Leider/Driver-flow, invite-probe, auto, second-pass, Heist-prioriteit en resultaatflow ongewijzigd.
// Release 6.0.0-test17b: Heist wake single-flight: Unified wake mag een reeds geplande Leider/Driver-callback niet meer annuleren. Expliciete Heist-fasen voorkomen scheduler-starvation terwijl server Heist op Nu blijft staan.
// Release 6.0.0-test17c: Spot shared-page ownership: een passieve/cooldown Spot mag GroupCrimes niet meer wegtrekken wanneer Heist die gedeelde pagina heeft geopend. Spot wist zijn cooldown-state wel, maar navigeert alleen terug naar Mijn Account als de actuele GroupCrimes-pagina aantoonbaar door een actieve Spot-flow wordt bezeten.
// Release 6.0.0-test14b-cc-clean: Unified Dispatcher scope-fix: mrbResumePriorityTimers sluit nu vóór de dispatcher; hierdoor wordt de centrale dispatcher daadwerkelijk geinstalleerd.
// Release 6.0.0-test14-cc-clean: Crimes/Cars cleanup: lokale 1s-runner en V9 planner-mode verwijderd; alleen de Unified Scheduler mag CC wakker maken. Actieflow, server-confirmatie, page-owner guards en recovery blijven ongewijzigd.
// Release 6.0.0-test13: Centrale Idle Home Watchdog: na 2 minuten echte inactiviteit op een niet-homepagina keert de Unified Scheduler veilig terug naar Mijn Account voor verse timers; atomaire acties, handmatige bediening, Safe Mode en server-backoff blokkeren dit.
// Release 6.0.0-test12: Crimes/Cars foreign-result recovery. Een achtergebleven Race-resultaat op de Crimes/Cars-route wordt als interstitial behandeld: owner vrij, terug Mijn Account, server opnieuw bevestigen en begrensd retryen zonder navigatielus.
// Release 6.0.0-test11: Spot Driver invite-probe single-flight + Heist-priority yield; handmatige gamebediening pauzeert ook op click/change zodat garagekeuzes niet door automation worden weggehaald.
// Release 6.0.0-test10: Race single-flight terugkeer naar Mijn Account; globale route-circuitbreaker over alle modules; HTTP 403 zet automation 2 minuten in server-backoff zodat retries juist afnemen.
// Release 6.0.0-test9: Crimes/Cars action-owner hardening. Geen game_container/generieke submit fallback meer; vlak voor elke CC-actie wordt de exacte modulepagina en handmatige pauze opnieuw gevalideerd. Verkeerde-pagina clicks worden geblokkeerd en gelogd.
// Release 6.0.0-test7: diagnostieklaag bovenop test6. Unified Scheduler logt runnable/preempt/wake/block-beslissingen, Leider/Driver-state en bewaart automatisch een anomaly-checkpoint bij langdurig blokkeren. Moduleflow zelf is ongewijzigd.
// Release 6.0.0-test6: Crimes/Cars deadlines preempten veilige Race/Heist/Spot-wachtfases: bij lokaal verlopen serverdeadline eerst geforceerd Mijn Account bevestigen en daarna direct CC uitvoeren. Leider en Driver gebruiken dezelfde preemption.
// Release 6.0.0-test8: Race Driver-wake is nu een echte centrale job (geen ontbrekende bridge meer); stale Race-info-plannen worden bij server-Nu overschreven. Crimes/Cars krijgt een korte navigatielease tegen dubbele identieke SPA-loads.
// Release 6.0.0-test5: WAIT/yield-fasen zijn niet langer exclusief. Unified Scheduler verlaagt Race/Heist/Spot tijdens wachtfasen dynamisch in prioriteit; cross-module legacy-prioritychecks bepalen niet meer wie blokkeert.
// Release 6.0.0-test3: Unified Scheduler gebruikt voor Crimes/Cars uitsluitend server-bevestigde Mijn Account timers als runnable-signaal. Lokale deadlines mogen geen vroege navigatie meer starten; Too Early herstelt via timersync in plaats van een 1s navigatieretry.
// Release 6.0.0-test1: experimentele Unified Scheduler-build. Alle MRB-module timeouts/intervals na core lopen via een centrale timerkernel; directe module-navigatie wordt via mrbNavigate geleid; navigatie-retrystormen krijgen een circuitbreaker; D&D/Boozen/Lackeys krijgen striktere action guards. TESTBUILD - niet bedoeld als nieuwe stabiele Gold-basis.
// Release 5.8.55: lichte Flight Recorder bewaart de laatste 2 minuten van navigatie, route/state-wijzigingen, errors, click-limit en sessieverlies; bevriest een incident-snapshot bij Safe Mode. Geen moduleflow gewijzigd.
// Release 5.8.54: centrale Logged-Out Safe Mode bevriest navigatie, callbacks en synthetische acties zodra de sessie wegvalt; hervat pas na stabiel ingelogde game-shell.
// Release 5.8.53: Race start pas nadat echt gereedstaande Crimes/Cars zijn afgehandeld; eenmaal gestart houdt Race transaction ownership tot bewuste vrijgave.
// Release 5.8.51: Captcha Alert, Lackey Timer en ingebouwde Heist Sessie Manager schoon verwijderd. Centrale captcha/gate-beveiliging blijft behouden.
// Release 5.8.50: Race Driver krijgt na auto-bevestiging een onafhankelijke gegarandeerde terugkeer naar Mijn Account; deze kan niet door andere Race-callbacks worden overschreven.
// Release 5.8.49: Race Leader verlaat na maximaal drie resultaatcontroles altijd de racepagina en keert terug naar Mijn Account; voorkomt vastlopen wanneer de eindtekst niet wordt herkend.
// Release 5.8.48: Heist Driver wacht passief op Mijn Account wanneer nog geen uitnodiging zichtbaar is; voorkomt vaststaan op Groepsmisdaden.
// ==========================================================
// 5.8.47 HEIST COOLDOWN SCOPE FIX
// - readGroupHeistCooldown en hardStopHeistCooldown staan nu in de Heist-core scope.
// - Voorkomt ReferenceError tijdens inspectLeaderGroup op Groepsmisdaden.
// - Race/Spot logica blijft verder ongewijzigd.
// ==========================================================

// ==========================================================
// 5.8.45 SPOT SECOND-PASS COOLDOWN GUARD
// - Spot second-pass mag nooit GroupCrimes openen als een server/local cooldown bekend is.
// - LeaderTick controleert cooldown VOOR second-pass herstel/navigatie.
// - Stale secondPass/startCount/leaderGo wordt bij cooldown hard gewist.
// - Navigation Audit blijft actief om de fix te verifieren.
// ==========================================================

// ==========================================================
// 5.8.55 FLIGHT RECORDER - DIAGNOSTIEK ZONDER MODULEFLOW-WIJZIGING
// - Houdt alleen de laatste 2 minuten / max 260 compacte events bij.
// - Logt navigatie-audit, route/state-wijzigingen, click-limit/Cloudflare/login-signalen en JS-errors.
// - Bij Logged-Out Safe Mode wordt een incident-snapshot persistent bewaard.
// - Slaat NOOIT invoervelden, wachtwoorden of formulierwaarden op.
// - Console: mrbFlightRecorder.report() / .lastIncident() / .clearIncident()
// ==========================================================
(function MRBFlightRecorder5855(){
  'use strict';
  if (unsafeWindow.__mrbFlightRecorder5855Installed) return;
  unsafeWindow.__mrbFlightRecorder5855Installed = true;

  const KEY_LIVE = 'mrb_flight_recorder_live_v1';
  const KEY_INCIDENT = 'mrb_flight_recorder_last_incident_v1';
  const WINDOW_MS = 2 * 60 * 1000;
  const MAX_EVENTS = 260;
  const PERSIST_MS = 4000;
  const SAMPLE_MS = 1000;
  let events = [];
  let frozen = false;
  let dirty = false;
  let lastPersist = 0;
  let lastEnvSig = '';
  let lastModuleSig = '';

  const gmGet=(k,d)=>{try{return GM_getValue(k,d);}catch(_){return d;}};
  const gmSet=(k,v)=>{try{GM_setValue(k,v);}catch(_){}};
  const clean=v=>String(v==null?'':v).replace(/\s+/g,' ').trim().slice(0,420);
  const route=()=>clean((location.pathname||'')+(location.search||'')+(location.hash||''));
  const pageClass=()=>clean(document.querySelector('#game_container')?.className||'').slice(0,160);

  function trim(){
    const cutoff=Date.now()-WINDOW_MS;
    events=events.filter(e=>Number(e.ts)>=cutoff);
    if(events.length>MAX_EVENTS) events=events.slice(-MAX_EVENTS);
  }
  function add(kind, detail={}){
    if(frozen && kind!=='RECORDER_RESUME') return null;
    const row={
      ts:Date.now(), time:new Date().toISOString(), kind:clean(kind)||'event',
      route:route(), pageClass:pageClass(),
      ...Object.fromEntries(Object.entries(detail||{}).map(([k,v])=>[k, typeof v==='number'||typeof v==='boolean'?v:clean(v)]))
    };
    events.push(row); trim(); dirty=true;
    return row;
  }
  function persist(force=false){
    const now=Date.now();
    if(!dirty && !force) return;
    if(!force && now-lastPersist<PERSIST_MS) return;
    trim();
    gmSet(KEY_LIVE, JSON.stringify({version:'5.8.55',savedAt:now,frozen,events}));
    dirty=false; lastPersist=now;
  }
  function freeze(reason='session-safe'){
    if(frozen) return;
    add('INCIDENT_FREEZE',{reason});
    frozen=true; trim();
    gmSet(KEY_INCIDENT, JSON.stringify({version:'5.8.55',frozenAt:Date.now(),reason:clean(reason),events:[...events]}));
    dirty=true; persist(true);
    try{console.warn(`[MRB FLIGHT] Incident bewaard (${events.length} events):`, reason);}catch(_){}
  }
  function resume(reason='session-restored'){
    frozen=false; events=[];
    add('RECORDER_RESUME',{reason});
    persist(true);
  }
  function parse(raw){try{return raw?JSON.parse(raw):null;}catch(_){return null;}}
  function lastIncident(){return parse(gmGet(KEY_INCIDENT,''));}
  function live(){trim(); return [...events];}
  function report(){
    const incident=lastIncident();
    const rows=incident?.events?.length?incident.events:live();
    try{console.table(rows);}catch(_){console.log(rows);}
    return {source:incident?.events?.length?'lastIncident':'live', incident, events:rows};
  }
  function clearIncident(){gmSet(KEY_INCIDENT,''); return true;}

  window.addEventListener('error',e=>add('JS_ERROR',{message:e?.message||e?.error?.message||'error',source:e?.filename||'',line:Number(e?.lineno||0),col:Number(e?.colno||0)}),true);
  window.addEventListener('unhandledrejection',e=>add('UNHANDLED_REJECTION',{message:e?.reason?.message||e?.reason||'promise rejection'}),true);
  window.addEventListener('hashchange',()=>add('ROUTE_HASHCHANGE'),true);
  window.addEventListener('popstate',()=>add('ROUTE_POPSTATE'),true);
  window.addEventListener('pagehide',()=>persist(true),true);

  function envSnapshot(){
    try{
      // TEST25: textContent vermijdt de layout/style-flush die innerText iedere seconde kan veroorzaken.
      const body=clean(mrbPtText(document.body?.textContent||'')).slice(0,2200);
      const clickLimit=/You reached your click limit\./i.test(body);
      const cloudflare=/Verifying you are human|Verify you are human|Verifieer dat u een mens bent|This may take a few seconds|Dit kan enkele seconden duren/i.test(body) || !!document.querySelector('form[action*="cdn-cgi"],#cf-challenge-running,#challenge-running,#challenge-form,iframe[src*="challenges.cloudflare.com"]');
      const login=!!([...document.querySelectorAll('a[data-bs-target="#signupModal"],a[data-bs-target="#loginModal"],input[type="password"],form[action*="login" i],#loginModal,#signupModal')].find(el=>{try{const cs=getComputedStyle(el);return cs.display!=='none'&&cs.visibility!=='hidden'&&(el.offsetWidth||el.offsetHeight||el.getClientRects?.().length);}catch(_){return true;}}));
      const shell=!!document.querySelector('#game_container');
      const nav=unsafeWindow.mrbNavigationState||{};
      const safe=unsafeWindow.mrbSessionSafeMode?.state?.()||{};
      const sig=JSON.stringify([route(),pageClass(),clickLimit,cloudflare,login,shell,clean(nav.source),clean(nav.target),!!safe.active,clean(safe.reason)]);
      if(sig!==lastEnvSig){
        lastEnvSig=sig;
        add('ENV_CHANGE',{clickLimit,cloudflare,login,shell,navSource:nav.source||'',navTarget:nav.target||'',sessionSafe:!!safe.active,safeReason:safe.reason||''});
      }
      const reg=unsafeWindow.mrbModuleStateRegistry?.list?.();
      if(Array.isArray(reg)){
        const compact=reg.map(x=>({name:clean(x?.name||x?.id||x?.module||''),enabled:!!(x?.enabled||x?.running||x?.requestedEnabled),state:clean(x?.state||x?.phase||'')})).filter(x=>x.name||x.state);
        const msig=JSON.stringify(compact);
        if(msig!==lastModuleSig){lastModuleSig=msig;add('MODULE_STATES',{states:msig.slice(0,1800)});}
      }
    }catch(_){}
    persist(false);
  }

  unsafeWindow.mrbFlightRecorder=Object.freeze({
    version:'5.8.55', add, freeze, resume, live, lastIncident, report, clearIncident,
    state:()=>({frozen,count:events.length,lastIncident:!!lastIncident()})
  });
  add('RECORDER_START',{priorIncident:!!lastIncident()});
  setInterval(envSnapshot,SAMPLE_MS);
  setInterval(()=>persist(false),PERSIST_MS);
  setTimeout(envSnapshot,250);
})();

// ==========================================================
// TEST26: tijdelijke Navigation Audit verwijderd na clean-base validatie.
// Flight Recorder blijft behouden voor incidentanalyse.
// ==========================================================

// ==========================================================
// 5.8.42 SPOT COOLDOWN HARD STOP
// - Een zichtbare Spot-cooldown op Groepsmisdaden stopt direct een stale Spot-flow.
// - Een servercooldown op Mijn Account wist ALTIJD leaderGo/driverAccepted/start-state.
// - Een verlopen lokale Spot-timer mag niet zelfstandig naar GroupCrimes; eerst verse Mijn Account-bevestiging.
// ==========================================================

// ==========================================================
// 5.8.41 HEIST COOLDOWN HARD STOP
// - Heist herbevestigt de echte timer voordat Leider GroupCrimes opent.
// - Zichtbare GroupCrimes-cooldown stopt direct elke stale Heist Leider-flow.
// - Tijdens cooldown geen Heist-hercontrole of GroupCrimes-renavigatie.
// ==========================================================

// ==========================================================
// 5.8.40 STABILITY RESET
// - Herstelt ontbrekende Race release-helper zodat Race zijn actieve status echt vrijgeeft.
// - Heist gebruikt zichtbare SPA-module als bron van waarheid i.p.v. een verouderde URL.
// - GroupCrimes-detectie aangescherpt om herhaald laden van dezelfde pagina te voorkomen.
// - Geen nieuwe modulefunctionaliteit toegevoegd.
// ==========================================================

// ==========================================================
// Release 5.8.39: Driver-ready gebruikt een onafhankelijke hard-exit naar Mijn Account zodat de oude Race-pagina niet kan blijven hangen.
// Release 5.8.38: Driver verlaat na auto-ready de Race-pagina, volgt opnieuw de Race-timer op Mijn Account en opent Race opnieuw zodra die op Nu staat.
// Release 5.8.34: Fill lackey wacht op een volledig geladen Lackeys-pagina, bevestigt de vulactie en herprobeert kort bij een mislukte navigatie.
// Release 5.8.35: Race herkent een achtergebleven gestarte-race melding, annuleert die gecontroleerd en synchroniseert daarna opnieuw via Mijn Account.
// Release 5.8.36: Driver herkent dat een eerder geaccepteerde Race door de Leider is geannuleerd, synchroniseert direct de racetimer en opent een nieuwe uitnodiging zodra Race nog beschikbaar is.
// Release 5.8.37: Driver herkent ook de Nederlandse Race-ready pagina en annuleert een stale ready-status na 90 seconden.
// Release 5.8.33: de Heisttimer logt één keer in voor Race, Spot Overval en Heist; pas na alle drie volgt uitloggen.
// Release 5.8.32: instelbare willekeurige seconden worden per Heist-cyclus één keer gekozen en persistent bij de geplande login opgeslagen.
// Release 5.8.31: Leider kan geen Heist meer openen of reis bevestigen in een uitgevinkte stad; verouderde reisdoelen worden direct gewist.
// TEST 6.0.0-test5: echte Unified arbitration: WAIT-fasen yielden, cross-module legacy-prioritychecks uit, Race-yield naar Mijn Account is force-safe.
// TEST 6.0.0-test3: Race WAITING_DRIVER yields to Mijn Account/Crimes-Cars; appended Heist-core uses unified timerkernel without ReferenceError.
// Release 5.8.30: volledige Race-module teruggezet naar de bewezen 5.8.12-flow van vóór de WAITING_DRIVER-hoofdmenuregressie.
// Release 5.8.29: een reeds verlopen Crimes/Cars-deadline mag pas vooruit na een aantoonbare poging; navigatieprioriteit blijft tot en met de timerbevestiging actief.
// Release 5.8.28: Driver herkent de autostap robuuster, behandelt "ready" als geslaagde acceptatie en controleert uitnodigingen sneller. Een actieve Race-transactie blokkeert Heist-reizen totdat de racecooldown is bevestigd.
// Release 5.8.27: zichtbare Sessie Manager-inlogvelden worden per account betrouwbaar opgeslagen en bij de loginpoging herlezen.
// Release 5.8.26: de exacte Familie-rij en zowel basisnaam als haakjesnaam van een Spot-eigenaar worden veilig vergeleken.
// Release 5.8.25: Spot krijgt navigatierust, verzendt de uitnodiging atomair en sluit bij doelkeuze uitsluitend de eigen familie uit.
// Release 5.8.24: Heist Sessie Manager-kopbadge is rechtstreeks gekoppeld aan zijn werkelijke aan/uit-sleutel.
// Release 5.8.23: vertrouwde handmatige bediening activeert centraal 60 seconden navigatierust met automatische hervatting.
// Release 5.8.22: Spot bewaart een absolute deadline, telt lokaal af en laat Mijn Account de deadline corrigeren.
// Release 5.8.21: Spot Driver controleert begrensd op opnieuw verstuurde uitnodigingen en herstelt zijn oude acceptatiestatus.
// Release 5.8.20: Heist Sessie Manager opent en verwerkt het echte loginformulier zelfstandig.
// Release 5.8.19: stabiele GitHub-build.
// Sprint 5.7.0: Spot Overval clean rebuild volgens de stabiele COM-opbouw.
// Sprint 5.8.52: vaste periodieke refresh staat standaard UIT en de checkbox wordt direct/persistent opgeslagen; geen wijziging aan moduleflows.
// Sprint 5.8.10: Heist Sessie Manager negeert zijn eigen actieve kaart bij de exclusiviteitscontrole; Heist mag actief blijven terwijl alle overige modules uit moeten staan.
// Sprint 5.8.11: Driver herkent de uitnodigingsstad en reist erheen; Leider keert tussen gereedcontroles terug naar Mijn Account en sluit verwijder/annuleerlinks uit.
// Sprint 5.8.12: een verstuurde Leider-uitnodiging blijft persistent pending; niet-Heistpagina’s wissen de flow niet en de 5-minutenfallback is verwijderd.
// Sprint 5.8.13: Race WAITING_DRIVER keert terug naar Mijn Account en wijkt vóór elke 15s-hercontrole voor gereed/bezig Crimes en Cars.
// Sprint 5.8.14: Heist/Spot dragen Mijn Account eerst over aan Crimes, Cars en Race; verlopen prioriteitstimers worden direct hervat.
// Sprint 5.8.15: Spot Leider voert expliciet GroupCrimes -> Spot -> tweede Start/Update uit om de serverbug na afronding op te ruimen.
// Sprint 5.8.16: Driver verwerkt 'Reis naar [stad]' binnen moduleHeist vóór driverFinalize en reist ook wanneer de huidige stad niet kon worden gelezen.
// Sprint 5.8.17: Spot WAIT_TIMER opent zelfstandig Mijn Account; handmatige startpaginanavigatie is niet meer nodig.
// Sprint 5.8.18: GroupCrimes dat direct het actieve Spot-detail opent geldt als geldige tweede doorgang; reloadlus verwijderd.
// Sprint 5.8.19: onderbroken Crimes/Cars-navigatie blijft herproberen; Mijn Account wordt ook via DOM herkend en verdwenen actieknoppen worden nooit geklikt.
// Oude centrale Spot-pulse verwijderd; Spot bezit nog maar één eigen timeout.
// Leider controleert Driver rustig (35s), Driver keert na auto-inzet terug naar Mijn Account,
// en servercooldown wist alle tijdelijke cyclusstatus zodat het hoofdscript passief blijft.
// Heist 5.6.0 is inhoudelijk ongemoeid gelaten.
// ==========================================================

// ==========================================================
// Sprint 5.5.2: zichtbare Leid een heist-link gebruikt directe Omerta module-navigatie; geen gewone DOM-click meer.
// Sprint 5.5.4: Leider WAIT_DRIVER_READY controleert maximaal 1x per 15 seconden en wijkt voor Crimes/Cars.
// Tussen controles navigeert Heist niet en blokkeert hij andere modules niet.
// Formulier-, Driver-, Start- en winstflow uit 5.3.18 blijven ongewijzigd.
// ==========================================================

// ==========================================================
// MRB Gold Recovery - Sprint 5.1.4 Clean Base Race Role Guard TEST
// Functionele basis: Sprint 3.2 D&D Inventory/Price Hotfix.
// Centrale intervalregistratie toegevoegd; modulecallbacks en functionele flows behouden.
// Race, Crimes, Cars, D&D, Spot Overval en navigatie blijven behouden.
// Sprint 5.1.9: één SPA-navigatie tegelijk; Crimes/Cars voorrang; Race wacht.
// Sprint 5.2.1: Crimes/Cars verwerkt de echte #popupButtonNow vóór de Te-moe-retry.
// - Crimes: onclick naar .menu-item-crimes-crimes a.
// - Cars: onclick naar .menu-item-crimes-cars a.
// - Geen tekst- of leestekenafhankelijkheid; geen hernavigatie bij Now.
// ==========================================================


// ==========================================================
// Sprint 5.2.1 CLEAN BASE - PROVEN CRIMES/CARS CORE
// - Crimes/Cars-core letterlijk hersteld uit de door gebruiker bevestigde v11.12.23.
// - Recovery-, visible-Now-, single-heartbeat- en extra navigatiepatches uit 5.1.5-5.1.9 verwijderd.
// - Race is niet meer afhankelijk van de latere crimesCarsPriority-berekening.
// - Vaste periodieke refresh blijft zelfstandig actief en wijzigt geen Crimes/Cars-state.
// - Heist blijft volledig verwijderd.
// ==========================================================
(function(){
  'use strict';

  // =====================================================================
  // MRB GOLD EDITION v10.1.6 - BODYGUARD TRAINER
  // - Ontbrekende bodyguards worden automatisch aangenomen.
  // - Bodyguards worden nooit automatisch ontslagen.
  // - Presets en aangepaste aanval/verdediging-doelen van niveau 0 t/m 10.
  // - Benodigde wapens/vesten kunnen automatisch worden aangeschaft.
  // - Gate-, Cloudflare-, login- en click-limitveilig.
  // =====================================================================

  // ---------- GM helpers ----------
  function GM_Get(k, def){ try{ return GM_getValue(k, def);}catch{ return def; } }
  function GM_Set(k, v){ try{ GM_setValue(k, v);}catch{} }

  // ---------- 5.8.54: CENTRALE LOGGED-OUT SAFE MODE ----------
  // Eén sessie-owner voor heel Gold. Zodra de echte loginbediening zichtbaar is
  // (of een eerder bevestigde game-shell langere tijd verdwijnt), bevriest Gold
  // alle automatisering. Instellingen blijven aan; alleen uitvoering wordt gepauzeerd.
  (function installLoggedOutSafeMode(){
    // TEST25: guards vragen active() zeer vaak op. Detectie zelf gebeurt centraal;
    // active() leest alleen de laatst bevestigde state en triggert geen DOM-scan meer.
    const CHECK_MS = 1000;
    const SHELL_MISSING_CONFIRM_MS = 1800;
    const LOGIN_STABLE_RESUME_MS = 5000;
    let active = false;
    let reason = '';
    let enteredAt = 0;
    let healthySince = 0;
    let missingSince = 0;
    let everAuthenticated = false;
    let hiddenMenuDisplay = null;

    const visible = el => {
      if (!el || el.closest?.('#geneoSuperMenu,#mrbGoldMenu')) return false;
      try {
        const cs = getComputedStyle(el);
        return cs.visibility !== 'hidden' && cs.display !== 'none' && !!(el.offsetWidth || el.offsetHeight || el.getClientRects?.().length);
      } catch(_) { return true; }
    };

    function loginVisible(){
      try {
        if ([...document.querySelectorAll('a[data-bs-target="#signupModal"],a[data-bs-target="#loginModal"]')].some(visible)) return true;
        if ([...document.querySelectorAll('input[type="password"],form[action*="login" i],#loginModal,#signupModal')].some(visible)) return true;
        const nav = document.querySelector('.navbar-brand');
        const navTxt = visible(nav) ? String(nav.textContent || '').toUpperCase() : '';
        if (navTxt.includes('LOGIN') || navTxt.includes('SIGNUP')) return true;
        // Een bewezen game-shell is voldoende om de dure body-scan over te slaan.
        if (document.querySelector('#game_container')) return false;
        const body = String(mrbPtText(document.body?.textContent || '')).replace(/\s+/g,' ').trim();
        if (/\b(?:login|log in|inloggen|sign up|aanmelden)\b/i.test(body)) {
          return !!document.querySelector('form,input[type="password"],button,input[type="submit"]');
        }
      } catch(_) {}
      return false;
    }

    function cloudflareVisible(){
      try {
        const selectorHit=!!document.querySelector('form[action*="cdn-cgi"],script[src*="cdn-cgi/challenge-platform"],[data-cf-beacon],.cf-browser-verification,#cf-challenge-running,#challenge-running,#challenge-form,iframe[src*="challenges.cloudflare.com"]');
        if (selectorHit) return true;
        // Normale ingelogde gamepagina: geen volledige bodytekst scannen.
        if (document.querySelector('#game_container')) return false;
        const t=String(mrbPtText(document.body?.textContent||'')).replace(/\s+/g,' ').trim();
        return /Verifying you are human|Verify you are human|Verifieer dat u een mens bent|This may take a few seconds|Dit kan enkele seconden duren/i.test(t);
      } catch(_) { return false; }
    }

    function authenticatedShell(login=false, cloudflare=false){
      if (login || cloudflare) return false;
      try {
        const gc = document.querySelector('#game_container');
        if (!gc) return false;
        const gui = unsafeWindow?.omerta?.GUI?.container;
        const infoHint = document.querySelector('a[href*="information.php"],.moduleInformation,#module_Information,#game_container.moduleInformation');
        return !!(gui || infoHint || gc.childElementCount > 0);
      } catch(_) { return false; }
    }

    function setMenuHidden(hide){
      try {
        const menu = document.getElementById('mrbGoldMenu');
        if (!menu) return;
        if (hide) {
          if (hiddenMenuDisplay === null) hiddenMenuDisplay = menu.style.display || '';
          menu.style.display = 'none';
        } else {
          menu.style.display = hiddenMenuDisplay === null ? '' : hiddenMenuDisplay;
          hiddenMenuDisplay = null;
        }
      } catch(_) {}
    }

    function enter(why='Uitgelogd'){
      if (!active) {
        active = true; enteredAt = Date.now(); reason = String(why || 'Uitgelogd');
        try { console.warn('[MRB SESSION SAFE] Automatisering bevroren:', reason); } catch(_) {}
        try { unsafeWindow.mrbFlightRecorder?.freeze?.(reason); } catch(_) {}
        try { unsafeWindow.mrbNavigationGate?.reset?.(); } catch(_) {}
        try { unsafeWindow.mrbRaceTransaction?.release?.('session-safe'); } catch(_) {}
        try { window.dispatchEvent(new CustomEvent('mrb:session-safe-change',{detail:state()})); } catch(_) {}
      } else if (why) reason = String(why);
      setMenuHidden(true);
    }

    function leave(){
      if (!active) return;
      active = false; reason = ''; enteredAt = 0; healthySince = 0; missingSince = 0;
      setMenuHidden(false);
      try { unsafeWindow.mrbNavigationGate?.reset?.(); } catch(_) {}
      try { console.info('[MRB SESSION SAFE] Ingelogde sessie stabiel; Gold hervat.'); } catch(_) {}
      try { unsafeWindow.mrbFlightRecorder?.resume?.('sessie stabiel hersteld'); } catch(_) {}
      try { window.dispatchEvent(new CustomEvent('mrb:session-safe-change',{detail:state()})); } catch(_) {}
    }

    function sample(){
      const login = loginVisible();
      const cloudflare = cloudflareVisible();
      const shell = authenticatedShell(login, cloudflare);
      if (shell) { everAuthenticated = true; missingSince = 0; }

      if (login) {
        healthySince = 0; missingSince = 0; enter('Login/Signup zichtbaar'); return true;
      }

      // Alleen na een eerder bewezen ingelogde sessie is een verdwenen game-shell
      // een logoutsignaal. De korte bevestiging voorkomt false positives tijdens SPA-rendering.
      if (!active && everAuthenticated && !shell && !cloudflare) {
        if (!missingSince) missingSince = Date.now();
        if (Date.now() - missingSince >= SHELL_MISSING_CONFIRM_MS) {
          enter('Ingelogde game-shell verdwenen'); return true;
        }
      } else if (!active) {
        missingSince = 0;
      }

      if (active) {
        setMenuHidden(true);
        if (shell) {
          if (!healthySince) healthySince = Date.now();
          if (Date.now() - healthySince >= LOGIN_STABLE_RESUME_MS) leave();
        } else {
          healthySince = 0;
        }
      }
      return active;
    }

    function state(){ return {active, reason, enteredAt, healthySince, everAuthenticated}; }
    unsafeWindow.mrbSessionSafeMode = Object.freeze({ active:()=>active, state, sample, loginVisible, authenticatedShell });

    // Synthetische moduleklikken worden tijdens logout centraal geneutraliseerd.
    // Echte gebruikersklikken blijven ongemoeid zodat handmatig inloggen altijd kan.
    document.addEventListener('click', e=>{
      if (!active || e.isTrusted) return;
      try { e.preventDefault(); e.stopImmediatePropagation(); } catch(_) {}
    }, true);
    document.addEventListener('submit', e=>{
      if (!active) return;
      const form=e.target;
      const isLogin=!!form?.matches?.('form[action*="login" i],#loginModal form,#signupModal form') || !!form?.querySelector?.('input[type="password"]');
      if (isLogin) return;
      try { e.preventDefault(); e.stopImmediatePropagation(); } catch(_) {}
    }, true);

    sample();
    window.setInterval(sample, CHECK_MS);
  })();


  // ---------- 6.0.0 TEST: UNIFIED TIMER SCHEDULER ----------
  // Alle MRB-module intervals EN timeouts lopen vanaf hier via één deadline-queue.
  // Er is geen vaste poll-heartbeat: de kernel slaapt tot de eerstvolgende echte deadline.
  const mrbCentralPulse = (() => {
    const nativeSetTimeout = window.setTimeout.bind(window);
    const nativeClearTimeout = window.clearTimeout.bind(window);
    const MIN_WAKE_MS = 50;
    const tasks = new Map();
    let sequence = 0;
    let pulseHandle = null;
    let armedFor = 0;

    function normalizeDelay(value, minimum=MIN_WAKE_MS){
      const n = Number(value);
      return Number.isFinite(n) ? Math.max(minimum, Math.floor(n)) : minimum;
    }
    function inferPriority(stack='', label=''){
      const hay=(String(stack)+' '+String(label)).toLowerCase();
      if(/crimes|cars|autojat/.test(hay)) return 100;
      if(/race/.test(hay)) return 90;
      if(/heist/.test(hay)) return 80;
      if(/spot|raid|groupcrimes/.test(hay)) return 75;
      if(/d&d|dnd|smugglingcore/.test(hay)) return 60;
      if(/bullets/.test(hay)) return 55;
      if(/travel/.test(hay)) return 45;
      if(/filllackey|lackey/.test(hay)) return 35;
      if(/bodyguard/.test(hay)) return 74;
      if(/boozen/.test(hay)) return 25;
      if(/sessionmanager|refresh/.test(hay)) return 15;
      return 10;
    }
    function inferModule(stack='', label=''){
      const hay=(String(stack)+' '+String(label)).toLowerCase();
      if(/crimes|cars|autojat/.test(hay)) return 'crimes-cars';
      if(/race/.test(hay)) return 'race';
      if(/heist/.test(hay)) return 'heist';
      if(/spot|raid|groupcrimes/.test(hay)) return 'spot';
      if(/d&d|dnd|smugglingcore/.test(hay)) return 'dnd';
      if(/bullets/.test(hay)) return 'bullets';
      if(/filllackey|lackey/.test(hay)) return 'lackey';
      if(/bodyguard/.test(hay)) return 'bodyguard';
      if(/boozen/.test(hay)) return 'boozen';
      if(/travel/.test(hay)) return 'travel';
      return 'other';
    }
    function dynamicPriority(task){
      let p=task.priority;
      try {
        if(task.module==='race'){
          const r=unsafeWindow.mrbModuleStateRegistry?.get?.('race');
          const phase=String(r?.phase||r?.state||'').toUpperCase();
          if(/^(?:WAITING_DRIVER|IDLE|COOLDOWN|DRIVER_READY|LEADER_WAIT_DRIVER)$/.test(phase)) p=40;
        } else if(task.module==='heist'){
          const h=unsafeWindow.mrbModuleStateRegistry?.get?.('heist');
          const phase=String(h?.phase||h?.state||'').toUpperCase();
          if(/(?:WAIT.*DRIVER|WAIT.*LEADER|IDLE|COOLDOWN)/.test(phase)) p=38;
        } else if(task.module==='spot'){
          const st=unsafeWindow.mrbSpotRaidCoreV3?.getState?.();
          const phase=String(st?.state||'').toUpperCase();
          if(/(?:WAIT.*DRIVER|WAIT.*LEADER|IDLE|COOLDOWN|DRIVER_READY)/.test(phase)) p=36;
        } else if(task.module==='bodyguard'){
          const st=unsafeWindow.mrbV10BodyguardTrainer?.state?.();
          p=String(st?.priorityMode||'normal')==='strict'?99:74;
        }
      }catch(_){ }
      return p;
    }
    function nextWakeAt(){
      let at=Infinity;
      for(const task of tasks.values()){
        if(task.running) continue;
        if(task.nextAt<at) at=task.nextAt;
      }
      return Number.isFinite(at)?at:0;
    }
    function cancelPulse(){
      if(pulseHandle!==null) nativeClearTimeout(pulseHandle);
      pulseHandle=null; armedFor=0;
    }
    function ensurePulse(){
      const at=nextWakeAt();
      if(!at){ cancelPulse(); return; }
      // Alleen opnieuw armeren wanneer een nieuw task eerder afloopt dan de
      // reeds geplande deadline. Geen permanente 100ms heartbeat meer.
      if(pulseHandle!==null && armedFor && armedFor<=at) return;
      cancelPulse();
      armedFor=at;
      pulseHandle=nativeSetTimeout(()=>{ pulseHandle=null; armedFor=0; runDueTasks(); }, Math.max(MIN_WAKE_MS,at-Date.now()));
    }
    function stopPulseWhenIdle(){ if(!tasks.size) cancelPulse(); }
    function finishInterval(task){
      if (!tasks.has(task.id)) return;
      try { unsafeWindow.mrbSchedulerTrace?.('INTERVAL_FINISH',{id:task.id,module:task.module,label:task.label}); }catch(_){}
      task.running=false;
      task.nextAt=Date.now()+task.delay;
      ensurePulse();
    }
    function runTask(task){
      if (!tasks.has(task.id) || task.running) return;
      if (task.once) tasks.delete(task.id);
      else task.running=true;
      try { unsafeWindow.mrbSchedulerTrace?.('TASK_START',{id:task.id,module:task.module,label:task.label,lateMs:Math.max(0,Date.now()-task.nextAt)}); }catch(_){}
      const __perfT0=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
      try {
        const result=task.callback(...task.args);
        if (result && typeof result.then === 'function') {
          Promise.resolve(result)
            .catch(error=>console.error('[MRB Unified Scheduler]',task.label,error))
            .finally(()=>{
              try{ const __perfT1=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now(); unsafeWindow.__mrbPerf29A?.recordTask?.(`${task.module||'other'}:${task.perfLabel||task.label}`,__perfT1-__perfT0); }catch(_){}
              if(!task.once) finishInterval(task);
            });
        } else {
          try{ const __perfT1=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now(); unsafeWindow.__mrbPerf29A?.recordTask?.(`${task.module||'other'}:${task.perfLabel||task.label}`,__perfT1-__perfT0); }catch(_){}
          if (!task.once) finishInterval(task);
        }
      } catch(error) {
        try{ const __perfT1=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now(); unsafeWindow.__mrbPerf29A?.recordTask?.(`${task.module||'other'}:${task.perfLabel||task.label}`,__perfT1-__perfT0); }catch(_){}
        console.error('[MRB Unified Scheduler]',task.label,error);
        if (!task.once) finishInterval(task);
      }
    }
    function runDueTasks(){
      try { if (unsafeWindow.mrbSessionSafeMode?.active?.()) { ensurePulse(); return; } } catch(_) {}
      const now=Date.now();
      const due=Array.from(tasks.values())
        .filter(t=>!t.running && now>=t.nextAt)
        .sort((a,b)=>(dynamicPriority(b)-dynamicPriority(a))||(a.nextAt-b.nextAt)||(a.id-b.id));
      // Bewust begrensd per heartbeat: geen callback-storm na een lange tab-slaap.
      for (const task of due.slice(0,8)) runTask(task);
      stopPulseWhenIdle();
      ensurePulse();
    }
    function taskPerfSource(stack,label=''){
      const ls=String(stack||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(1);
      const skip=/taskPerfSource|\badd\s*\(|addTimeout|addInterval|mrbSetTimeout|mrbSetInterval|mrbUnifiedTimers/i;
      const frame=ls.find(x=>!skip.test(x)) || ls[0] || 'unknown';
      const fn=(frame.match(/at\s+([^\s(]+)/)||[])[1] || String(label||'callback');
      const loc=(frame.match(/([^/\\\s]+:\d+:\d+)\)?$/)||[])[1] || frame;
      return {frame,perfLabel:`${fn}@${loc}`};
    }
    function add(callback, delay, args, once){
      if (typeof callback!=='function') return 0;
      const id=++sequence;
      const normalized=normalizeDelay(delay, once?0:MIN_WAKE_MS);
      let stack=''; try{ stack=new Error().stack||''; }catch(_){}
      const label=callback.name || `${once?'timeout':'interval'}-${id}`;
      const perf=taskPerfSource(stack,label);
      tasks.set(id,{id,callback,args,delay:normalized,nextAt:Date.now()+normalized,running:false,once:!!once,label,perfLabel:perf.perfLabel,source:perf.frame,module:inferModule(stack,label),priority:inferPriority(stack,label)});
      ensurePulse();
      return id;
    }
    function addInterval(callback,delay,...args){ return add(callback,delay,args,false); }
    function addTimeout(callback,delay,...args){ return add(callback,delay,args,true); }
    function remove(id){ tasks.delete(Number(id)); stopPulseWhenIdle(); }
    function state(){
      return {mode:'deadline',minWakeMs:MIN_WAKE_MS,activeTasks:tasks.size,runningTasks:Array.from(tasks.values()).filter(t=>t.running).length,
        tasks:Array.from(tasks.values()).map(t=>({id:t.id,label:t.label,perfLabel:t.perfLabel,source:t.source,module:t.module,kind:t.once?'timeout':'interval',priority:t.priority,effectivePriority:dynamicPriority(t),delay:t.delay,nextAt:t.nextAt,running:t.running}))};
    }
    return {addInterval,addTimeout,remove,state};
  })();

  const mrbSetInterval=(callback,delay,...args)=>mrbCentralPulse.addInterval(callback,delay,...args);
  const mrbClearInterval=id=>mrbCentralPulse.remove(id);
  const mrbSetTimeout=(callback,delay,...args)=>mrbCentralPulse.addTimeout(callback,delay,...args);
  const mrbClearTimeout=id=>mrbCentralPulse.remove(id);
  unsafeWindow.mrbCentralPulse={state:()=>mrbCentralPulse.state()};
  unsafeWindow.mrbTaskSourceDiag=()=>{ const rows=(mrbCentralPulse.state()?.tasks||[]).map(t=>({id:t.id,module:t.module,kind:t.kind,label:t.label,perfLabel:t.perfLabel,delay:t.delay,running:t.running,nextInMs:Math.max(0,Number(t.nextAt||0)-Date.now()),source:t.source})); try{console.table(rows);}catch(_){} return rows; };
  try{window.mrbTaskSourceDiag=unsafeWindow.mrbTaskSourceDiag;}catch(_){}
  unsafeWindow.mrbUnifiedScheduler={version:'6.0.0-test25',state:()=>mrbCentralPulse.state()};
  // TEST3: ook later aangeplakte modules (zoals de Heist-core) gebruiken exact
  // dezelfde centrale timerkernel; geen native/losse timers buiten de scheduler.
  unsafeWindow.mrbUnifiedTimers=Object.freeze({
    setInterval:mrbSetInterval, clearInterval:mrbClearInterval,
    setTimeout:mrbSetTimeout, clearTimeout:mrbClearTimeout
  });


  // ---------- TEST20B: CENTRALE GROUP TRANSACTION OWNER ----------
  // Race, Heist en Spot mogen niet tegelijk een nieuwe groepsflow starten.
  // De eerste echte groepsflow houdt ownership tot de eigen module expliciet
  // cooldown/idle bevestigt. Crimes/Cars mogen tussendoor preempten, maar wissen
  // deze owner nooit. Hierdoor blijft een uitnodiging/start in dezelfde stad/flow.
  (function installGroupTransactionOwner(){
    let owner='';
    let phase='';
    let since=0;
    let updatedAt=0;
    const normOwner=v=>{v=String(v||'').toLowerCase();return /^(?:race|heist|spot)$/.test(v)?v:'';};
    function snapshot(){return {active:!!owner,owner,phase,since,updatedAt};}
    function acquire(who,nextPhase='starting'){
      who=normOwner(who);
      if(!who)return false;
      if(owner && owner!==who)return false;
      const now=Date.now();
      if(!owner){owner=who;since=now; try { unsafeWindow.mrbSchedulerTrace?.('OWNER_ACQUIRE',{owner,phase:nextPhase}); }catch(_){} }
      phase=String(nextPhase||phase||'active');updatedAt=now;
      try{unsafeWindow.mrbFlightRecorder?.add?.('GROUP_OWNER_ACQUIRE',{owner,phase,since});}catch(_){}
      return true;
    }
    function touch(who,nextPhase='active'){
      who=normOwner(who);
      if(owner!==who)return false;
      phase=String(nextPhase||phase||'active');updatedAt=Date.now();
      return true;
    }
    function release(who,reason='completed'){
      who=normOwner(who);
      if(!owner || (who && owner!==who))return false;
      const old=owner,oldPhase=phase;
      try { unsafeWindow.mrbSchedulerTrace?.('OWNER_RELEASE',{owner,phase,reason,heldMs:Date.now()-since}); }catch(_){}
      owner='';phase='';since=0;updatedAt=Date.now();
      try{unsafeWindow.mrbFlightRecorder?.add?.('GROUP_OWNER_RELEASE',{owner:old,phase:oldPhase,reason:String(reason||'')});}catch(_){}
      return true;
    }
    function canStart(who){who=normOwner(who);return !!who && (!owner || owner===who);}
    function blocked(who){who=normOwner(who);return !!owner && owner!==who;}
    unsafeWindow.mrbGroupTransaction=Object.freeze({
      version:'6.0.0-test20b', acquire,touch,release,canStart,blocked,
      owner:()=>owner, active:()=>!!owner, state:snapshot
    });
  })();

  // ---------- SPRINT 5.8.23: CENTRALE HANDMATIGE BEDIENINGSPAUZE ----------
  // Een echte gebruikersactie buiten het MRB-menu geeft de speler 60 seconden
  // volledige navigatierust. Nieuwe acties verlengen de pauze. Timers blijven
  // doorlopen en na afloop hervatten de modules vanzelf volgens hun prioriteit.
  (function installManualControlPause(){
    const KEY = 'mrb_manual_control_pause_until_v1';
    const PAUSE_MS = 60000;
    let until = Math.max(0, Number(GM_Get(KEY, 0) || 0));
    let panel = null;
    let statusEl = null;
    let pauseBtn = null;
    let resumeBtn = null;
    let lastSignalAt = 0;

    function remaining(){ return Math.max(0, until - Date.now()); }
    function isPaused(){
      const active = remaining() > 0;
      if (!active && until) { until = 0; GM_Set(KEY, 0); }
      return active;
    }
    function notify(){
      try { window.dispatchEvent(new CustomEvent('mrb:manual-pause-change', { detail: state() })); } catch(_) {}
      render();
    }
    function pause(reason='Handmatige bediening', duration=PAUSE_MS){
      const nextUntil = Date.now() + Math.max(1000, Number(duration) || PAUSE_MS);
      if (nextUntil > until) until = nextUntil;
      GM_Set(KEY, until);
      try { unsafeWindow.mrbManualPauseReason = String(reason || 'Handmatige bediening'); } catch(_) {}
      notify();
      return until;
    }
    function resume(){ until = 0; GM_Set(KEY, 0); notify(); }
    function state(){ return { paused:isPaused(), until, remainingMs:remaining(), reason:String(unsafeWindow.mrbManualPauseReason || '') }; }
    function ignoredTarget(target){ return !!target?.closest?.('#mrbGoldMenu,#geneoSuperMenu,#mrbManualPauseControl'); }
    function trustedActivity(event){
      if (!event.isTrusted || ignoredTarget(event.target)) return;
      const now = Date.now();
      if (now - lastSignalAt < 250) return;
      lastSignalAt = now;
      pause(event.type === 'keydown' ? 'Handmatig typen' : 'Handmatige spelbediening');
    }

    function mount(){
      if (panel?.isConnected) return;
      try {
        panel = addBlock(`
          <h4>Handmatige pauze</h4>
          <div id="mrbManualPauseStatus" style="font-size:11px;line-height:1.35;margin-bottom:7px">Automatisering actief</div>
          <div class="gm-row" style="gap:6px">
            <button id="mrbManualPauseStart" class="gm-btn">Pauzeer 60s</button>
            <button id="mrbManualPauseResume" class="gm-btn">Hervat nu</button>
          </div>
        `, '00e-manual-pause');
        panel.id = 'mrbManualPauseControl';
        statusEl = panel.querySelector('#mrbManualPauseStatus');
        pauseBtn = panel.querySelector('#mrbManualPauseStart');
        resumeBtn = panel.querySelector('#mrbManualPauseResume');
        pauseBtn.addEventListener('click', ()=>pause('Handmatig gepauzeerd via MRB-menu'));
        resumeBtn.addEventListener('click', resume);
        render();
      } catch(_) { panel = null; mrbSetTimeout(mount, 1000); }
    }
    function render(){
      if (!panel?.isConnected) return;
      const seconds = Math.ceil(remaining() / 1000);
      const active = seconds > 0;
      statusEl.textContent = active ? `Handmatige bediening · automatisch hervatten over ${seconds}s` : 'Automatisering actief';
      resumeBtn.disabled = !active;
      panel.classList.toggle('gm-block-active', active);
    }

    document.addEventListener('pointerdown', trustedActivity, true);
    document.addEventListener('click', trustedActivity, true);
    document.addEventListener('change', trustedActivity, true);
    document.addEventListener('keydown', trustedActivity, true);
    document.addEventListener('input', trustedActivity, true);
    mrbSetInterval(()=>{ render(); isPaused(); }, 500);
    mrbSetTimeout(mount, 250);

    unsafeWindow.mrbManualControl = Object.freeze({
      version:'5.8.23', pause, resume, isPaused, remaining, state
    });
  })();


  // TEST11: Enteren/Slots are continuous page-bound activities.
  // A scheduled refresh or idle-home return must never interrupt them.
  function mrbContinuousPageActivity(){
    try { return GM_Get('enteren_on',false)===true || GM_Get('slots_auto_on',false)===true; }
    catch(_) { return false; }
  }
  unsafeWindow.mrbContinuousPageActivity=mrbContinuousPageActivity;

  // ---------- SPRINT 4.9: CENTRALE NAVIGATIEPOORT ----------
  // Alle modules die mrbNavigate gebruiken komen eerst langs deze poort.
  // De poort verandert geen moduleflow; hij voorkomt alleen navigatie wanneer
  // de doelpagina al open staat, dezelfde route net is aangevraagd of een
  // bekende modulecooldown aantoonbaar nog loopt.
  (function installCentralNavigationGate(){
    const NAV_MIN_GAP_MS = 2600;
    const SAME_TARGET_GAP_MS = 10000;
    const NAV_IN_FLIGHT_MS = 6500;
    let lastNavigationAt = 0;
    let lastTarget = '';
    let lastTargetAt = 0;
    let activeSource = '';
    let activeUntil = 0;
    const navAttempts = new Map();
    const globalRouteAttempts = new Map();
    const NAV_BURST_WINDOW_MS = 30000;
    const NAV_BURST_MAX = 3;
    const NAV_CIRCUIT_COOLDOWN_MS = 60000;
    const GLOBAL_ROUTE_COOLDOWN_MS = 120000;

    // TEST10: server-backoff is globaal. Zodra een 403 wordt gezien, doet Gold
    // juist MINDER: twee minuten geen automatische navigatie/background-sync.
    // Handmatige browsernavigatie blijft van de gebruiker zelf.
    let serverBackoffUntil = Number(sessionStorage.getItem('mrb_server_backoff_until_test10') || 0) || 0;
    let serverBackoffReason = String(sessionStorage.getItem('mrb_server_backoff_reason_test10') || '');
    let serverRecoveryTimer = 0;
    let serverRecoveryRunning = false;

    function clearServerRecoveryTimer(){
      if (!serverRecoveryTimer) return;
      try { clearTimeout(serverRecoveryTimer); } catch(_) {}
      serverRecoveryTimer = 0;
    }
    function releaseAutomationForServerBackoff(until, reason){
      // Een 403 is een globale yield: geen module mag ownership vasthouden alsof
      // zijn laatste request nog succesvol onderweg is.
      try { unsafeWindow.mrbV9CrimesCars?.onServerBackoff?.({until,reason}); } catch(_) {}
      try { unsafeWindow.mrbRaceTransaction?.release?.(); } catch(_) {}
      try {
        const owner=unsafeWindow.mrbGroupTransaction?.owner?.();
        if(owner) unsafeWindow.mrbGroupTransaction?.release?.(owner,'server-403-backoff');
      } catch(_) {}
      try { unsafeWindow.mrbFlightRecorder?.add?.('SERVER_BACKOFF_RELEASE',{reason,until}); } catch(_) {}
    }
    function hardRecoverAfterServerBackoff(){
      if (serverRecoveryRunning) return false;
      if (Date.now() < serverBackoffUntil) { scheduleServerRecovery(); return false; }
      serverRecoveryRunning = true;
      const reason=serverBackoffReason || 'HTTP 403';
      try { console.warn('[MRB TEST30L] 403-pauze afgelopen; harde recovery naar Mijn Account', reason); } catch(_) {}
      try { unsafeWindow.mrbFlightRecorder?.add?.('SERVER_BACKOFF_RECOVER',{reason}); } catch(_) {}
      serverBackoffUntil=0; serverBackoffReason='';
      try { sessionStorage.removeItem('mrb_server_backoff_until_test10'); sessionStorage.removeItem('mrb_server_backoff_reason_test10'); } catch(_) {}
      // Bewust GEEN SPA-load/mrbNavigate: na een 403-storm willen we alle oude
      // callbacks, overlays en half geladen module-DOM in een keer kwijt.
      try { location.replace('/information.php'); }
      catch(_) { try { location.href='/information.php'; } catch(__) { serverRecoveryRunning=false; } }
      return true;
    }
    function scheduleServerRecovery(){
      clearServerRecoveryTimer();
      if (!serverBackoffUntil) return false;
      const delay=Math.max(250, serverBackoffUntil-Date.now()+250);
      serverRecoveryTimer=setTimeout(()=>{ serverRecoveryTimer=0; hardRecoverAfterServerBackoff(); },delay);
      return true;
    }
    function tripServerBackoff(reason='HTTP 403', ms=120000){
      const now=Date.now();
      // TEST30L root cause: oude code schoof bij IEDERE vervolg-403 de deadline
      // opnieuw 120s vooruit. Bij een requeststorm kon de 120s dus nooit aflopen.
      if (serverBackoffUntil > now) {
        try { console.warn('[MRB TEST30L] extra 403 tijdens bestaande serverpauze; deadline blijft staan', Math.ceil((serverBackoffUntil-now)/1000)+'s'); } catch(_) {}
        try { unsafeWindow.mrbFlightRecorder?.add?.('SERVER_403_DURING_BACKOFF',{reason:String(reason||''),until:serverBackoffUntil}); } catch(_) {}
        return serverBackoffUntil;
      }
      const until = now + Math.max(30000, Number(ms)||120000);
      serverBackoffUntil = until;
      serverBackoffReason = String(reason||'server backoff');
      serverRecoveryRunning=false;
      try { sessionStorage.setItem('mrb_server_backoff_until_test10', String(until)); sessionStorage.setItem('mrb_server_backoff_reason_test10', serverBackoffReason); } catch(_) {}
      try { console.warn('[MRB TEST30L] SERVER BACKOFF', serverBackoffReason, Math.ceil((until-now)/1000)+'s'); } catch(_) {}
      try { unsafeWindow.mrbFlightRecorder?.add?.('SERVER_BACKOFF',{reason:serverBackoffReason,until}); } catch(_) {}
      releaseAutomationForServerBackoff(until,serverBackoffReason);
      scheduleServerRecovery();
      return until;
    }
    function serverBackoffActive(){ return Date.now() < serverBackoffUntil; }
    unsafeWindow.mrbServerBackoff = Object.freeze({
      trip:tripServerBackoff,
      active:serverBackoffActive,
      state:()=>({active:serverBackoffActive(),until:serverBackoffUntil,remainingMs:Math.max(0,serverBackoffUntil-Date.now()),reason:serverBackoffReason,recoveryScheduled:!!serverRecoveryTimer}),
      clear:()=>{clearServerRecoveryTimer();serverBackoffUntil=0;serverBackoffReason='';serverRecoveryRunning=false;try{sessionStorage.removeItem('mrb_server_backoff_until_test10');sessionStorage.removeItem('mrb_server_backoff_reason_test10');}catch(_){} return true;}
    });
    // Backoff overleeft een gewone SPA/page reload via sessionStorage. Arme de
    // recovery daarom ook direct opnieuw wanneer Gold tijdens de pauze start.
    if (serverBackoffUntil > Date.now()) {
      releaseAutomationForServerBackoff(serverBackoffUntil,serverBackoffReason||'bestaande 403-pauze');
      scheduleServerRecovery();
    } else if (serverBackoffUntil) {
      hardRecoverAfterServerBackoff();
    }

    function navCircuitAllows(source,wanted){
      const now=Date.now();
      const key=String(source||'onbekend').toLowerCase()+'|'+String(wanted||'');
      let st=navAttempts.get(key);
      if(!st || now-st.windowStart>NAV_BURST_WINDOW_MS) st={windowStart:now,count:0,blockedUntil:0};
      if(st.blockedUntil>now){ navAttempts.set(key,st); return false; }
      st.count+=1;
      if(st.count>NAV_BURST_MAX){ st.blockedUntil=now+NAV_CIRCUIT_COOLDOWN_MS; navAttempts.set(key,st); try{console.warn('[MRB Unified] navigation circuit open',source,wanted);}catch(_){} return false; }
      navAttempts.set(key,st);

      // Bron-onafhankelijk: Race + Heist + CC samen kunnen dezelfde route niet
      // alsnog overspoelen. Dit was bij /information.php de ontbrekende bescherming.
      const routeKey=String(wanted||'');
      let rt=globalRouteAttempts.get(routeKey);
      if(!rt || now-rt.windowStart>NAV_BURST_WINDOW_MS) rt={windowStart:now,count:0,blockedUntil:0};
      if(rt.blockedUntil>now){ globalRouteAttempts.set(routeKey,rt); return false; }
      rt.count+=1;
      if(rt.count>NAV_BURST_MAX){
        rt.blockedUntil=now+GLOBAL_ROUTE_COOLDOWN_MS;
        globalRouteAttempts.set(routeKey,rt);
        try{console.warn('[MRB Unified TEST10] global route circuit open',wanted);}catch(_){}
        try{unsafeWindow.mrbFlightRecorder?.add?.('GLOBAL_ROUTE_CIRCUIT',{target:wanted,until:rt.blockedUntil});}catch(_){}
        return false;
      }
      globalRouteAttempts.set(routeKey,rt);
      return true;
    }

    // Vang 403's van Omerta/jQuery SPA-loads af. Niet iedere passieve pagina-request
    // mag heel Gold twee minuten bevriezen. Bekende klok/debug/statistiek/account-polls
    // worden alleen gelogd; echte game/module-requests behouden de bestaande backoff.
    function ignorableAjax403(rawUrl=''){
      const u=String(rawUrl||'').toLowerCase();
      if(!u) return false;
      if(/(?:^|\/)ntp\.php(?:[?#]|$)/i.test(u)) return true;
      if(/(?:^|\/)ajax_debug\.php(?:[?#]|$)/i.test(u)) return true;
      if(/[?&]module=statistics(?:&|$)/i.test(u)) return true;
      if(/[?&]action=global_stats(?:&|$)/i.test(u) && /module=statistics/i.test(u)) return true;
      if(/[?&]module=services\.account(?:&|$)/i.test(u)) return true;
      return false;
    }
    let ajaxWatchInstalled=false;
    const installAjax403Watch=()=>{
      if(ajaxWatchInstalled) return true;
      try{
        const jq=unsafeWindow.jQuery||unsafeWindow.$;
        if(!jq?.fn?.jquery) return false;
        jq(document).ajaxError((_e,xhr,settings)=>{
          if(Number(xhr?.status)!==403) return;
          const url=String(settings?.url||'');
          if(ignorableAjax403(url)){
            try { console.debug('[MRB Unified TEST10] 403 genegeerd voor globale backoff', url); } catch(_) {}
            try { unsafeWindow.mrbFlightRecorder?.add?.('SERVER_403_IGNORED',{url:url.slice(0,160)}); } catch(_) {}
            return;
          }
          tripServerBackoff(`HTTP 403 AJAX ${url.slice(0,120)}`,120000);
        });
        ajaxWatchInstalled=true;
        return true;
      }catch(_){return false;}
    };
    installAjax403Watch();
    mrbSetInterval(()=>{ if(!ajaxWatchInstalled) installAjax403Watch(); },5000);

    const clean = value => String(value || '').trim();
    function canonical(raw){
      const value = clean(raw);
      try {
        const u = new URL(value, location.href);
        const hash = clean(u.hash).replace(/^#/, '');
        const route = hash && /(?:^\/?\?|module=|\.php)/i.test(hash) ? hash : (u.pathname + u.search);
        return route.replace(/^\/?index\.php#?/, '').replace(/^#/, '').replace(/\/$/, '').toLowerCase();
      } catch(_) {
        return value.toLowerCase();
      }
    }
    function currentCanonical(){
      const hash = clean(location.hash).replace(/^#/, '');
      return canonical(hash && /(?:^\/?\?|module=|\.php)/i.test(hash) ? hash : (location.pathname + location.search));
    }
    function visibleText(value){
      return clean(value).replace(/\s+/g, ' ');
    }
    function targetAlreadyVisible(wanted){
      const gc = document.querySelector('#game_container');
      const cls = clean(gc?.className).toLowerCase();
      const heading = visibleText(mrbPtLabel(gc?.querySelector('h1,h2,h3,.title,.moduleTitle')?.textContent || ''));
      const body = visibleText(mrbPtText(gc?.innerText || '')).slice(0, 500);
      if (/module=crimes/.test(wanted)) {
        const exactCrimeModule = /\bmodule(?:legacy)?crimes?\b/.test(cls) && !/groupcrimes|orgcrime/.test(cls);
        return exactCrimeModule || /^(misdaden|crimes)$/i.test(heading);
      }
      if (/module=cars/.test(wanted)) {
        const exactCarsModule = /\bmodule(?:legacy)?(?:cars|autotheft)\b/.test(cls);
        return exactCarsModule || /^(steel een auto|cars|car theft)$/i.test(heading);
      }
      if (/races\.php/.test(wanted)) return /race/.test(cls) || /autoraces|auto races/i.test(heading + ' ' + body);
      if (/information\.php/.test(wanted)) return mrbPtHasAccountTimers(gc);
      return false;
    }
    function navigationLoading(){
      const el = document.querySelector('#game_loading, .game_loading, .loading, [data-loading="true"]');
      if (!el) return false;
      try { return el.offsetParent !== null && getComputedStyle(el).display !== 'none'; }
      catch(_) { return false; }
    }
    function normalizeFixedDue(){
    if(!fixedRefreshOn){ fixedRefreshDue=0; fixedRefreshPendingSince=0; GM_Set(K_FIXED_DUE,0); return; }
    if(!fixedRefreshDue) fixedRefreshDue=Date.now()+fixedRefreshMinutes*60_000;
    GM_Set(K_FIXED_DUE,fixedRefreshDue);
  }
  function gateVisible(){
      try { return typeof gm_isGateVisible === 'function' && gm_isGateVisible(); } catch(_) { return false; }
    }
    function captchaVisible(){
      return !!document.querySelector('#recaptcha-popup, .g-recaptcha, iframe[src*="recaptcha"], iframe[src*="hcaptcha"], iframe[src*="challenges.cloudflare.com"]');
    }
    function future(ts, margin=1500){
      const n = Number(ts || 0);
      return Number.isFinite(n) && n > Date.now() + margin;
    }
    function cooldownBlocks(source, target){
      source = clean(source).toLowerCase();
      target = clean(target).toLowerCase();

      if (source.includes('crimes-cars')) {
        try {
          const st = unsafeWindow.mrbV9CrimesCars?.state?.();
          if (st && !st.busy) {
            if (/module=cars/.test(target) && future(st.carsNext)) return true;
            if (/module=crimes/.test(target) && future(st.crimesNext)) return true;
          }
        } catch(_) {}
      }

      if (source.includes('spot')) {
        try {
          const st = unsafeWindow.mrbSpotRaidCoreV3?.getState?.();
          if (st && future(st.nextAt) && /^(CHECK_TIMER|WAIT_TIMER|COOLDOWN|IDLE)$/.test(String(st.state || ''))) return true;
        } catch(_) {}
      }

      if (source.includes('bodyguard')) {
        try {
          const api = unsafeWindow.mrbV10BodyguardTrainer || unsafeWindow.mrbBodyguardTrainer;
          const st = api?.state?.() || api?.getState?.();
          if (st && !st.busy && future(st.nextAt)) return true;
        } catch(_) {}
      }

      // D&D wordt bewust niet op generieke cooldownvelden geblokkeerd. De 4.8
      // state-machine bepaalt zelf of kopen, verkopen of reizen binnen het
      // toegestane venster nodig is.
      return false;
    }
    function perform(target){
      try {
        const gui = unsafeWindow?.omerta?.GUI?.container;
        if (gui && typeof gui.loadPage === 'function') { gui.loadPage(target); return true; }
      } catch(_) {}
      try {
        if (String(target).startsWith('/?module=')) location.href = '/index.php#' + target;
        else location.href = target;
        return true;
      } catch(_) { return false; }
    }

    // COM TEST16: bounded read-only diagnostic buffer, no additional timer.
    const navDiagRows=[];
    function navDiag(kind, detail={}){
      try {
        const row={at:Date.now(),kind,...detail};
        navDiagRows.push(row); if(navDiagRows.length>1500) navDiagRows.shift();
      } catch(_) {}
    }
    unsafeWindow.mrbSchedulerTrace=navDiag;
    unsafeWindow.mrbSchedulerDiag=()=>{
      const rows=navDiagRows.slice();
      const result={version:'COM TEST16',events:rows,tasks:unsafeWindow.mrbCentralPulse?.state?.(),flight:unsafeWindow.mrbFlightRecorder?.live?.()};
      console.table(rows.slice(-150)); return result;
    };
    unsafeWindow.mrbSchedulerDiagClear=()=>{navDiagRows.length=0;};
    unsafeWindow.mrbNavigate = function(target, meta={}){
      const trace=(reason,result)=>{
        try { navDiag('NAV',{source:String(meta?.source||meta?.owner||'onbekend'),target:canonical(target),reason,result,activeSource,leaseRemainingMs:Math.max(0,activeUntil-Date.now()),groupOwner:unsafeWindow.mrbGroupTransaction?.owner?.()||''}); }catch(_){}
        return result;
      };
      // 5.8.54: loginpagina is exclusief van de gebruiker; Gold navigeert daar nooit.
      try { if (unsafeWindow.mrbSessionSafeMode?.active?.()) return trace('session-safe',true); } catch(_) {}
      const now = Date.now();
      const source = clean(meta?.source || meta?.owner || 'onbekend');
      if (mrbContinuousPageActivity() && source==='unified-idle-home') return trace('continuous-activity',false);
      const crimesCarsPriority = source.toLowerCase().includes('crimes-cars');
      const yieldNavigation = meta?.yield === true && /information\.php/i.test(String(target||''));
      const wanted = canonical(target);
      try { if (!meta?.serverBackoffBypass && unsafeWindow.mrbSlotsOwnsPage?.()) return false; } catch(_) {}
      const current = currentCanonical();

      // TEST10: na een server-403 geen automatische requeststorm. De bestaande
      // modulecallbacks mogen blijven leven, maar krijgen tijdelijk geen navigatie.
      if (!meta?.serverBackoffBypass && serverBackoffActive()) return trace('server-backoff',false);

      // Tijdens handmatige bediening blijven timers actief, maar geen enkele
      // gewone module mag de door de speler gekozen pagina vervangen.
      if (!meta?.manualPauseBypass && unsafeWindow.mrbManualControl?.isPaused?.()) return trace('manual-pause',true);
      // Verkoop bezit de pagina alleen bij het invullen en verzenden van het formulier.
      try { if (!source.startsWith('obay-sell') && unsafeWindow.mrbObaySeller?.active?.()) return true; } catch(_) {}


      // TEST5: Race bezit de pagina uitsluitend tijdens de korte eigen klikstap.
      // Crimes/Cars mag nooit door een stale Race-state worden tegengehouden.
      let raceOwnsTransaction = false;
      try { raceOwnsTransaction = !!unsafeWindow.mrbRaceTransaction?.active?.(); } catch(_) {}

      // Een reeds lopende Crimes/Cars-cyclus blijft atomair. Andere modules
      // wachten tot die cyclus is afgerond; Race-wachtstatus is hiervoor irrelevant.
      if (!yieldNavigation && !crimesCarsPriority) {
        try {
          const st = unsafeWindow.mrbV9CrimesCars?.state?.();
          const ccOwnsPage = !!st?.running && (!!st.busy || !!st.confirmPendingKind || !!st.forcedRetryKind);
          if (ccOwnsPage) return trace('crimes-cars-owner',true);
        } catch(_) {}
      }

      // TEST27L: sameRouteRecovery moet vóór de zichtbaarheidsguard bekend zijn.
      // Een server-resultaat kan dezelfde route én dezelfde kop ('Mijn Account') houden
      // terwijl de echte timer-DOM ontbreekt. Alleen een expliciete recovery mag dan
      // dezelfde route opnieuw laden; gewone navigatie blijft beschermd tegen dubbel laden.
      const sameRouteRecovery = meta?.sameRouteRecovery === true;
      // URL en zichtbare module worden beide gecontroleerd. Bij een SPA-wissel
      // loopt de URL soms voor op de DOM; opnieuw laden veroorzaakt dan de witte/raw pagina.
      if (!sameRouteRecovery && targetAlreadyVisible(wanted)) return trace('already-visible',true);
      // TEST19F: sommige SPA-resultaatpagina's houden exact dezelfde route terwijl
      // het eigenlijke formulier/module-DOM verdwenen is. Alleen een expliciete
      // sameRouteRecovery mag in dat geval dezelfde route opnieuw claimen.
      // Voor Crimes/Cars is de zichtbare DOM hierboven leidend. Een oude URL
      // kan na een SPA-onderbreking nog Crimes/Cars tonen terwijl Heist, Spot,
      // Race of een handmatige pagina daadwerkelijk in de container staat.
      if (!sameRouteRecovery && !crimesCarsPriority && wanted && current && (wanted === current || current.endsWith(wanted) || wanted.endsWith(current))) return trace('same-route',true);
      if (gateVisible() || captchaVisible()) return trace('gate-or-captcha',true);
      if (!meta?.force && cooldownBlocks(source, wanted)) return trace('cooldown',true);


      // Laat nooit twee verschillende modules tegelijk de SPA-container vervangen.
      if (!meta?.force && !yieldNavigation && now < activeUntil && activeSource && activeSource !== source) {
        if (!source.includes('crimes-cars')) return trace('navigation-owner',true);
      }
      if (!meta?.force && !yieldNavigation && navigationLoading() && !source.includes('crimes-cars')) return trace('loading',true);
      // Een onderbroken Crimes/Cars-actie moet dezelfde doelpagina opnieuw
      // kunnen openen. De zichtbaarheidstest hierboven voorkomt dubbel laden
      // wanneer de juiste module al werkelijk in de container staat.
      if (!meta?.force && !sameRouteRecovery && !crimesCarsPriority && wanted === lastTarget && now - lastTargetAt < SAME_TARGET_GAP_MS) return trace('same-target-gap',true);
      if (!meta?.force && !crimesCarsPriority && now - lastNavigationAt < NAV_MIN_GAP_MS) return trace('minimum-gap',true);
      if (!meta?.force && !navCircuitAllows(source,wanted)) return trace('circuit-breaker',true);

      lastNavigationAt = now;
      lastTarget = wanted;
      lastTargetAt = now;
      activeSource = source;
      activeUntil = now + NAV_IN_FLIGHT_MS;
      try {
        unsafeWindow.mrbNavigationState = { source, target:wanted, at:now, activeUntil };
      } catch(_) {}
      return trace('perform',perform(target));
    };

    unsafeWindow.mrbNavigationGate = {
      version:'4.10',
      state:()=>({lastNavigationAt,lastTarget,lastTargetAt,activeSource,activeUntil,serverBackoff:unsafeWindow.mrbServerBackoff?.state?.()||null}),
      reset:()=>{lastNavigationAt=0;lastTarget='';lastTargetAt=0;activeSource='';activeUntil=0;}
    };
  })();

  // ---------- V10.1.5 CLOUDFLARE HERSTELMODUS ----------
  // Tijdens de beveiligingscontrole wordt de normale module-opstart volledig
  // overgeslagen. Daardoor kunnen menu-observers, planners en automatische
  // navigatie de Cloudflare-pagina niet blijven belasten.
  function mrbEarlyCloudflareVisible(){
    try {
      const selectorHit=!!(
        document.querySelector('form[action*="cdn-cgi"]') ||
        document.querySelector('script[src*="cdn-cgi/challenge-platform"]') ||
        document.querySelector('[data-cf-beacon], .cf-browser-verification, #cf-challenge-running, #challenge-running, #challenge-form') ||
        document.querySelector('iframe[src*="challenges.cloudflare.com"]')
      );
      if (selectorHit) return true;
      if (document.querySelector('#game_container')) return false;
      const t = String(mrbPtText(document.body?.textContent || '')).replace(/\s+/g, ' ').trim();
      return /Beveiliging wordt geverifieerd|Verifying you are human|Verify you are human|beveiligingsservice om zich te beschermen tegen schadelijke bots|security of your connection|Dit kan enkele seconden duren|This may take a few seconds/i.test(t);
    } catch(e) {
      return false;
    }
  }

  function mrbCloudflareRecoveryOnly(){
    try { document.getElementById('mrbGoldMenu')?.remove(); } catch(e) {}
    try { unsafeWindow.__mrbCloudflareRecovery = true; } catch(e) {}

    const started = Date.now();
    const retryKey = 'mrb_cf_last_recovery_reload_v1015';
    const timer = mrbSetInterval(() => {
      const active = mrbEarlyCloudflareVisible();

      // Als Cloudflare klaar is maar de SPA niet vanzelf terugkeert, volgt
      // één schone herstart zodat alle modules normaal opnieuw beginnen.
      if (!active) {
        mrbClearInterval(timer);
        try { location.reload(); } catch(e) {}
        return;
      }

      // Alleen bij een echt vastgelopen controle: na 60 seconden en maximaal
      // eenmaal per 2 minuten herladen. Tijdens deze fase blijft MRB uit.
      if (Date.now() - started >= 60_000) {
        const last = Number(sessionStorage.getItem(retryKey) || 0);
        if (!last || Date.now() - last >= 120_000) {
          sessionStorage.setItem(retryKey, String(Date.now()));
          mrbClearInterval(timer);
          try { location.reload(); } catch(e) {}
        }
      }
    }, 1000);
  }

  // Staat Cloudflare al open wanneer Tampermonkey start, laad dan uitsluitend
  // de lichte herstelcontrole en initialiseer geen enkele spelmodule.
  if (mrbEarlyCloudflareVisible()) {
    mrbCloudflareRecoveryOnly();
    return;
  }

  // Verschijnt Cloudflare later vanuit een actieve spelpagina, verwijder het
  // menu en herlaad eenmaal. Daarna start bovenstaande veilige modus.
  (function mrbWatchForLateCloudflare(){
    let triggered = false;
    mrbSetInterval(() => {
      if (triggered || !mrbEarlyCloudflareVisible()) return;
      triggered = true;
      try { unsafeWindow.__mrbCloudflareRecovery = true; } catch(e) {}
      try { document.getElementById('mrbGoldMenu')?.remove(); } catch(e) {}
      mrbSetTimeout(() => {
        try { location.reload(); } catch(e) {}
      }, 500);
    }, 1000);
  })();


  // =====================================================================
  // MRB GOLD EDITION v10.0.4.28 - CLOUDFLARE RUSTPAUZE
  // - Zodra de beveiligingscontrole zichtbaar is, stopt automatische navigatie.
  // - Na verdwijnen blijft een extra afkoelperiode actief om herhaling te voorkomen.
  // =====================================================================
  const MRB_CF_COOLDOWN_KEY = 'mrb_cloudflare_cooldown_until_v10428';
  const MRB_CF_COOLDOWN_MS = 2 * 60 * 1000;

  function mrbCloudflareCooldownUntil(){
    const v = Number(GM_Get(MRB_CF_COOLDOWN_KEY, 0));
    return Number.isFinite(v) ? v : 0;
  }

  function mrbStartCloudflareCooldown(){
    const until = Date.now() + MRB_CF_COOLDOWN_MS;
    if (until > mrbCloudflareCooldownUntil()) GM_Set(MRB_CF_COOLDOWN_KEY, until);
    return until;
  }

  function mrbCloudflareCoolingDown(){
    return Date.now() < mrbCloudflareCooldownUntil();
  }

  // ---------- Global Login / Cloudflare gate helper ----------
  // Doel: alle headers kunnen "pauzeren" als je niet ingelogd bent of als Cloudflare check actief is.
  function gm_isCloudflareCheck(){
const t = (mrbPtText(document.body?.innerText || '')).replace(/\s+/g,' ').trim();
if (!t) {
  // Soms heeft Cloudflare weinig tekst; check dan op structurele hints
  return !!(
    document.querySelector('form[action*="cdn-cgi"]') ||
    document.querySelector('script[src*="cdn-cgi/challenge-platform"]') ||
    document.querySelector('[data-cf-beacon], .cf-browser-verification, #cf-challenge-running')
  );
}

// NL / EN varianten die jij noemde (en een paar veelvoorkomende Cloudflare regels)
const textHit = /Verifying you are human|Verify you are human|Verifieer dat u een mens bent|needs to review the security of your connection|beveiliging van uw verbinding beoordelen|This may take a few seconds|Dit kan enkele seconden duren/i.test(t);
if (textHit) return true;

// Structurele hints (voor als tekst wijzigt / niet in bodyText staat)
if (document.querySelector('form[action*="cdn-cgi"]')) return true;
if (document.querySelector('script[src*="cdn-cgi/challenge-platform"]')) return true;
if (document.querySelector('[data-cf-beacon], .cf-browser-verification, #cf-challenge-running')) return true;

return false;
  }

  function gm_isLoginVisible(){
    const visible = el => !!el && !el.closest('#geneoSuperMenu,#mrbGoldMenu') &&
      (el.offsetWidth || el.offsetHeight || el.getClientRects().length) &&
      getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).display !== 'none';

    // Alleen echte, zichtbare BaraFranca-loginbediening telt als gate.
    // Het wachtwoordveld van de Heist Sessie Manager staat in het MRB-menu
    // en mag Crimes/Cars nooit als uitgelogd markeren.
    if ([...document.querySelectorAll('a[data-bs-target="#signupModal"],a[data-bs-target="#loginModal"]')].some(visible)) return true;
    if ([...document.querySelectorAll('input[type="password"],form[action*="login" i],#loginModal,#signupModal')].some(visible)) return true;

    const nav = document.querySelector('.navbar-brand');
    const navTxt = visible(nav) ? (nav.innerText || '').toUpperCase() : '';
    return navTxt.includes('LOGIN') || navTxt.includes('SIGNUP');
  }

  // ---------- Click-limit guard ----------
  // Als je te vaak (URL) requests doet krijg je: "You reached your click limit."
  // Gewenst gedrag: 60s pauze, daarna doorgaan (meestal door naar information.php te navigeren).
  const GM_CLICKLIMIT_KEY = 'gm_clicklimit_until'; // >now = actief; -1 = cooldown klaar maar tekst nog zichtbaar; 0 = idle

  function gm_isClickLimitMessageVisible(){
    const t = (mrbPtText(document.body?.innerText || '')).replace(/\s+/g,' ').trim();
    return /You reached your click limit\./i.test(t);
  }

  function gm_getClickLimitState(){
    const v = Number(GM_Get(GM_CLICKLIMIT_KEY, 0));
    return Number.isFinite(v) ? v : 0;
  }

  function gm_setClickLimitState(v){
    GM_Set(GM_CLICKLIMIT_KEY, v);
  }

  // True = we moeten pauzeren (60s cooldown)
  function gm_isClickLimitBlocking(){
    const msg = gm_isClickLimitMessageVisible();
    const st  = gm_getClickLimitState();

    // Als de melding weg is, en we stonden op "cooldown klaar maar melding nog zichtbaar" => reset
    if (!msg){
      if (st === -1) gm_setClickLimitState(0);
      return false;
    }

    // Melding is zichtbaar:
    // - nog nooit geactiveerd => start 60s cooldown
    if (st === 0){
      try { unsafeWindow.mrbFlightRecorder?.add?.('CLICK_LIMIT_START',{until:Date.now()+60_000}); } catch(_) {}
      gm_setClickLimitState(Date.now() + 60_000);
      return true;
    }

    // - cooldown loopt nog
    if (st > 0 && Date.now() < st){
      return true;
    }

    // - cooldown is voorbij, maar melding staat nog op scherm:
    //   markeer als klaar (-1) en laat scripts weer doorlopen zodat ze kunnen weg navigeren.
    if (st > 0 && Date.now() >= st){
      try { unsafeWindow.mrbFlightRecorder?.add?.('CLICK_LIMIT_COOLDOWN_DONE'); } catch(_) {}
      gm_setClickLimitState(-1);
      return false;
    }

    // - st === -1: cooldown al klaar, melding nog zichtbaar => niet blokkeren
    return false;
  }


  function gm_isGateVisible(){
    if (gm_isClickLimitBlocking()) return true;
    if (gm_isCloudflareCheck()) {
      mrbStartCloudflareCooldown();
      return true;
    }
    if (mrbCloudflareCoolingDown()) return true;
    return gm_isLoginVisible();
  }

  function gm_gateReason(){
    if (gm_isClickLimitBlocking() || gm_getClickLimitState() > 0 || gm_getClickLimitState() === -1) return 'Click limit (60s pauze)';
    if (gm_isCloudflareCheck()) return 'Cloudflare check';
    if (mrbCloudflareCoolingDown()) return 'Cloudflare afkoelperiode';
    if (gm_isLoginVisible()) return 'Login/Signup zichtbaar';
    return '';
  }


  // ---------- SUPERMENU SHELL ----------
  const MENU_KEY_POS = 'gm_supermenu_pos';
  function q(sel,root=document){ return root.querySelector(sel); }
  function ce(tag,props={}){ const el=document.createElement(tag); Object.assign(el,props); return el; }
  function clampPos(pos){
    const margin = 10;
    const vw = Math.max(document.documentElement.clientWidth,  window.innerWidth  || 0);
    const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
    let left = Math.min(Math.max((pos?.left ?? margin), margin), vw - 250 - margin);
    let top  = Math.min(Math.max((pos?.top  ?? margin), margin), vh - 120 - margin);
    return {left: Math.round(left), top: Math.round(top)};
  }
  function buildMenu(){
    const old = document.getElementById('mrbGoldMenu');
    if (old) old.remove();

    const wrap = ce('div',{ id:'mrbGoldMenu' });
    wrap.innerHTML = `
      <div class="gm-header">
        <div class="gm-drag-handle" title="Sleep mij">❖</div>
        <div class="gm-title">MRB Gold Edition</div>
        <div class="gm-actions">
          <button id="gmCollapseAll" class="gm-icon" title="Alles minimaliseren">↧</button>
          <button id="gmExpandAll" class="gm-icon" title="Alles uitklappen">↥</button>
        </div>
      </div>
      <div class="gm-blocks"></div>
    `;
    document.documentElement.appendChild(wrap);

    // global collapse/expand
    wrap.querySelector('#gmCollapseAll').addEventListener('click', () => {
      document.querySelectorAll('.gm-block').forEach(b => {
        b.classList.add('gm-collapsed');
        const id=b.dataset.id; GM_Set(`gm_collapsed_${id}`, true);
        const btn=b.querySelector('.gm-min'); if(btn) btn.textContent='↥';
      });
    });
    wrap.querySelector('#gmExpandAll').addEventListener('click', () => {
      document.querySelectorAll('.gm-block').forEach(b => {
        b.classList.remove('gm-collapsed');
        const id=b.dataset.id; GM_Set(`gm_collapsed_${id}`, false);
        const btn=b.querySelector('.gm-min'); if(btn) btn.textContent='↧';
      });
    });

    const saved = GM_Get(MENU_KEY_POS, null);
    const pos = clampPos(saved || {left: 10, top: 10});
    wrap.style.left = pos.left + 'px';
    wrap.style.top  = pos.top  + 'px';

    // drag
    (function(){
      let dragging=false,sx=0,sy=0,sl=0,st=0;
      const handle = q('.gm-drag-handle', wrap);
      function onDown(x,y){ dragging=true; const r=wrap.getBoundingClientRect(); sl=r.left; st=r.top; sx=x; sy=y; document.body.style.userSelect='none'; }
      function onMove(x,y){ if(!dragging) return; wrap.style.left = (sl+(x-sx))+'px'; wrap.style.top = (st+(y-sy))+'px'; }
      function onUp(){ if(!dragging) return; dragging=false; document.body.style.userSelect=''; const r=wrap.getBoundingClientRect(); const c=clampPos({left:r.left, top:r.top}); wrap.style.left=c.left+'px'; wrap.style.top=c.top+'px'; GM_Set(MENU_KEY_POS, c); }
      handle.addEventListener('mousedown', e=>{ if(e.button!==0) return; onDown(e.clientX,e.clientY); window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });
      function mm(e){ onMove(e.clientX,e.clientY); }
      function mu(){ onUp(); window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); }
      handle.addEventListener('touchstart', e=>{ const t=e.touches[0]; if(!t) return; onDown(t.clientX,t.clientY); window.addEventListener('touchmove', tm, {passive:false}); window.addEventListener('touchend', tu); });
      function tm(e){ const t=e.touches[0]; if(t) onMove(t.clientX,t.clientY); }
      function tu(){ onUp(); window.removeEventListener('touchmove', tm); window.removeEventListener('touchend', tu); }
    })();

    window.__MRB_GOLD_MENU__ = { wrap, blocksRoot: wrap.querySelector('.gm-blocks') };
    return wrap;
  }
GM_addStyle(`
  #mrbGoldMenu{
    position:fixed;top:10px;left:10px;width:250px;max-height:90vh;overflow:auto;
    background:linear-gradient(180deg,rgba(21,17,9,.97),rgba(8,8,8,.95));
    color:#f8e7a1;font-family:Arial,sans-serif;
    font-size:13px;
    z-index:2147483000;border-radius:14px;
    border:1px solid rgba(212,175,55,.85);
    box-shadow:0 10px 30px rgba(0,0,0,.72),0 0 18px rgba(212,175,55,.28);
    scrollbar-color:#d4af37 rgba(0,0,0,.35);
  }
  #mrbGoldMenu .gm-header{
    display:flex;align-items:center;gap:5px;
    padding:6px 8px;
    border-bottom:1px solid rgba(212,175,55,.55);position:sticky;top:0;
    background:linear-gradient(180deg,rgba(65,48,12,.98),rgba(24,20,10,.98));
    border-top-left-radius:14px;border-top-right-radius:14px;
    box-shadow:inset 0 -1px 0 rgba(255,255,255,.08);
  }
  .gm-drag-handle{cursor:grab;padding:1px 5px;background:rgba(212,175,55,.18);border:1px solid rgba(212,175,55,.45);border-radius:8px;color:#ffe08a}
  .gm-title{font-weight:800;flex:1;color:#ffe08a;text-shadow:0 0 8px rgba(212,175,55,.45);letter-spacing:.2px}
  .gm-actions .gm-icon{background:linear-gradient(180deg,#3b2c0c,#18130a);border:1px solid rgba(212,175,55,.65);color:#f8e7a1;border-radius:8px;padding:2px 5px;cursor:pointer}
  .gm-actions .gm-icon:hover{background:linear-gradient(180deg,#5a4210,#21190b);color:#fff3bf}
  .gm-blocks{padding:6px;display:flex;flex-direction:column;gap:6px}
  .gm-block{background:rgba(255,244,193,.055);border:1px solid rgba(212,175,55,.28);border-radius:11px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.25)}
  .gm-block-header{display:flex;align-items:center;padding:5px 6px;gap:5px;background:linear-gradient(180deg,rgba(66,49,15,.70),rgba(24,20,12,.78));border-bottom:1px solid rgba(212,175,55,.20)}
  .gm-block-title{font-weight:700;flex:1;color:#f8d86a;text-shadow:0 0 6px rgba(212,175,55,.24)}
  .gm-block-tools .gm-min{background:rgba(212,175,55,.13);border:1px solid rgba(212,175,55,.45);color:#f8e7a1;border-radius:8px;padding:2px 6px;cursor:pointer}
  .gm-block-tools .gm-min:hover{background:rgba(212,175,55,.25);color:#fff}
  .gm-block-tools .gm-order{background:rgba(212,175,55,.10);border:1px solid rgba(212,175,55,.35);color:#f8e7a1;border-radius:7px;padding:2px 5px;cursor:pointer;font-weight:800;line-height:16px;min-width:22px}
  .gm-block-tools .gm-order:hover{background:rgba(212,175,55,.24);color:#fff}
  .gm-block-tools .gm-order:disabled{opacity:.35;cursor:not-allowed}
  .gm-active-badge{font-size:10px;line-height:14px;font-weight:900;border-radius:999px;padding:2px 6px;white-space:nowrap;letter-spacing:.2px;border:1px solid rgba(255,255,255,.18);box-shadow:0 1px 6px rgba(0,0,0,.22);}
  .gm-active-badge.gm-active{background:rgba(56,190,85,.24);border-color:rgba(105,255,135,.55);color:#b8ffbf;text-shadow:0 0 6px rgba(75,255,105,.35);}
  .gm-active-badge.gm-inactive{background:rgba(190,55,55,.18);border-color:rgba(255,120,120,.38);color:#ffb5b5;text-shadow:0 0 6px rgba(255,80,80,.20);}
  .gm-active-badge.gm-captcha{background:rgba(255,180,30,.22);border-color:rgba(255,210,90,.55);color:#ffe08a;text-shadow:0 0 6px rgba(255,200,70,.30);}
  .gm-block.gm-block-active{border-color:rgba(105,255,135,.45);box-shadow:0 2px 10px rgba(0,0,0,.25),0 0 10px rgba(75,255,105,.12);}
  .gm-category-header{display:flex;align-items:center;gap:6px;padding:5px 7px;margin-top:2px;border-radius:10px;border:1px solid rgba(212,175,55,.45);background:linear-gradient(180deg,rgba(90,66,18,.86),rgba(31,24,12,.88));box-shadow:0 2px 10px rgba(0,0,0,.25);cursor:pointer;user-select:none;-webkit-user-select:none;}
  .gm-category-header:hover{border-color:rgba(240,207,101,.70);background:linear-gradient(180deg,rgba(114,82,20,.90),rgba(38,29,13,.90));}
  .gm-category-arrow{width:18px;text-align:center;font-weight:900;color:#ffe08a;}
  .gm-category-title{flex:1;font-weight:900;color:#ffe08a;text-shadow:0 0 7px rgba(212,175,55,.30);}
  .gm-category-count{font-size:10px;line-height:14px;font-weight:900;border-radius:999px;padding:2px 6px;background:rgba(0,0,0,.35);border:1px solid rgba(212,175,55,.35);color:#f8e7a1;white-space:nowrap;}
  .gm-block.gm-category-hidden{display:none !important;}
  .gm-block-body{padding:6px;color:#f4e7bd}
  .gm-collapsed .gm-block-body{display:none}
  .gm-status{margin-top:3px;font-weight:bold}
  .ok{color:#9dff8a;text-shadow:0 0 6px rgba(124,252,0,.35)}.bad{color:#ff9f9f;text-shadow:0 0 6px rgba(255,90,90,.25)}
  .gm-row{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
  .gm-btn{background:linear-gradient(180deg,#d4af37,#8a6818);color:#171207;border:1px solid rgba(255,230,150,.55);border-radius:7px;padding:4px 8px;cursor:pointer;font-weight:700;box-shadow:0 1px 0 rgba(255,255,255,.22) inset,0 2px 6px rgba(0,0,0,.35)}
  .gm-btn:hover{background:linear-gradient(180deg,#f0cf65,#a77f20);color:#000}
  .gm-block-tools{display:flex;align-items:center;gap:5px}
  .gm-head-controls{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
  .gm-btn-mini{background:linear-gradient(180deg,#d4af37,#8a6818);color:#171207;border:1px solid rgba(255,230,150,.55);border-radius:7px;padding:2px 7px;cursor:pointer;font-size:12px;line-height:16px;font-weight:700}
  .gm-btn-mini:hover{background:linear-gradient(180deg,#f0cf65,#a77f20);color:#000}
  .gm-pill{margin-top:0 !important;font-weight:800;font-size:12px;line-height:16px;padding:2px 7px;border-radius:999px;background:rgba(0,0,0,.38);border:1px solid rgba(212,175,55,.35);color:#ffe08a}
  #mrbGoldMenu input,#mrbGoldMenu select,#mrbGoldMenu textarea{background:#19150d;color:#ffeec0;border:1px solid rgba(212,175,55,.45);border-radius:6px}
  #mrbGoldMenu input:focus,#mrbGoldMenu select:focus,#mrbGoldMenu textarea:focus{outline:none;border-color:#f0cf65;box-shadow:0 0 0 2px rgba(212,175,55,.18)}
  #mrbGoldMenu label{color:#f4e7bd}

  #mrbGoldMenu button{touch-action:manipulation}
  #mrbGoldMenu .gm-block-tools{position:relative;z-index:5}
  #mrbGoldMenu .gm-min,#mrbGoldMenu .gm-btn-mini,#mrbGoldMenu .gm-btn{user-select:none;-webkit-user-select:none}
`);


  function ensureMenu(){ if (!document.getElementById('mrbGoldMenu')) buildMenu(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureMenu); else ensureMenu();
  mrbSetInterval(ensureMenu, 10000);
  window.addEventListener('keydown', (e)=>{ if (e.ctrlKey && e.shiftKey && e.key.toLowerCase()==='m'){ const w=document.getElementById('mrbGoldMenu')||buildMenu(); const vw=Math.max(document.documentElement.clientWidth,window.innerWidth||0); const vh=Math.max(document.documentElement.clientHeight,window.innerHeight||0); const left=Math.round((vw-300)/2),top=Math.round((vh-200)/2); w.style.left=left+'px'; w.style.top=top+'px'; GM_Set(MENU_KEY_POS,{left,top}); } });
function _normTitle(s){ return String(s||'').trim().toLowerCase().replace(/\s+/g,' '); }

  // ---------- Handmatige kopjes-volgorde ----------
  // Veilig alternatief voor de oude automatische organizer:
  // - alleen verplaatsen wanneer jij op omhoog/omlaag klikt
  // - alleen complete .gm-block elementen verplaatsen
  // - geen Start/Stop-knoppen of invoervelden uit hun module halen
  const MRB_ORDER_KEY = 'mrb_manual_block_order_v1';

  function gmLoadBlockOrder(){
    try {
      const raw = GM_Get(MRB_ORDER_KEY, '');
      const arr = typeof raw === 'string' ? JSON.parse(raw || '[]') : raw;
      return Array.isArray(arr) ? arr.filter(Boolean).map(String) : [];
    } catch(e) {
      return [];
    }
  }

  function gmSaveCurrentBlockOrder(){
    const root = document.querySelector('#mrbGoldMenu .gm-blocks');
    if (!root) return;
    const ids = Array.from(root.querySelectorAll(':scope > .gm-block'))
      .map(b => String(b.dataset.id || ''))
      .filter(Boolean);
    GM_Set(MRB_ORDER_KEY, JSON.stringify(ids));
    gmRefreshOrderButtons();
    gmRefreshCategories();
  }

  function gmApplyManualBlockOrder(){
    const root = document.querySelector('#mrbGoldMenu .gm-blocks');
    if (!root) return;
    const order = gmLoadBlockOrder();
    if (!order.length) { gmRefreshOrderButtons(); return; }

    const blocks = Array.from(root.querySelectorAll(':scope > .gm-block'));
    const byId = new Map(blocks.map(b => [String(b.dataset.id || ''), b]));

    // Eerst de bekende opgeslagen volgorde, daarna nieuwe/onbekende modules in originele volgorde.
    const sorted = [];
    for (const id of order) {
      const b = byId.get(id);
      if (b && !sorted.includes(b)) sorted.push(b);
    }
    for (const b of blocks) {
      if (!sorted.includes(b)) sorted.push(b);
    }

    for (const b of sorted) root.appendChild(b);
    gmRefreshOrderButtons();
    gmRefreshCategories();
  }

  function gmMoveBlock(block, dir){
    const root = document.querySelector('#mrbGoldMenu .gm-blocks');
    if (!root || !block) return;
    const blocks = Array.from(root.querySelectorAll(':scope > .gm-block'));
    const idx = blocks.indexOf(block);
    if (idx < 0) return;

    if (dir < 0 && idx > 0) {
      root.insertBefore(block, blocks[idx - 1]);
    } else if (dir > 0 && idx < blocks.length - 1) {
      root.insertBefore(blocks[idx + 1], block);
    } else {
      return;
    }

    gmSaveCurrentBlockOrder();
  }

  function gmRefreshOrderButtons(){
    const root = document.querySelector('#mrbGoldMenu .gm-blocks');
    if (!root) return;
    const blocks = Array.from(root.querySelectorAll(':scope > .gm-block'));
    blocks.forEach((b, i) => {
      const up = b.querySelector(':scope > .gm-block-header .gm-order-up');
      const down = b.querySelector(':scope > .gm-block-header .gm-order-down');
      if (up) up.disabled = i === 0;
      if (down) down.disabled = i === blocks.length - 1;
    });
  }

  function gmAddManualOrderButtons(block){
    if (!block || block.dataset.mrbOrderButtons === '1') return;
    const tools = block.querySelector(':scope > .gm-block-header .gm-block-tools');
    if (!tools) return;

    const up = document.createElement('button');
    up.type = 'button';
    up.className = 'gm-order gm-order-up';
    up.title = 'Kopje omhoog';
    up.textContent = '↑';

    const down = document.createElement('button');
    down.type = 'button';
    down.className = 'gm-order gm-order-down';
    down.title = 'Kopje omlaag';
    down.textContent = '↓';

    up.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      gmMoveBlock(block, -1);
    });
    down.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      gmMoveBlock(block, 1);
    });

    ['mousedown','pointerdown','touchstart'].forEach(type => {
      up.addEventListener(type, e => e.stopPropagation(), true);
      down.addEventListener(type, e => e.stopPropagation(), true);
    });

    tools.insertBefore(down, tools.firstChild);
    tools.insertBefore(up, tools.firstChild);
    block.dataset.mrbOrderButtons = '1';
  }


  // ---------- Inklapbare hoofdcategorieen ----------
  // Veilig: dit is alleen een visuele laag in het menu.
  // Modules blijven bestaan en blijven actief; dichtklappen verbergt alleen de kaartjes.
  const MRB_CATEGORY_KEY = 'mrb_category_collapsed_v1';

  // Vaste, door gebruiker gekozen indeling.
  // Belangrijk: dit sorteert alleen hele module-kaarten in het menu.
  // Module-inhoud, knoppen en eventlisteners blijven ongemoeid.
  const MRB_CATEGORIES = [
    {
      id:'settings',
      title:'Instellingen',
      ids:['00-partner-oc-setting','08-refresh','00b-mrb-timer','00e-manual-pause'],
      titles:['Settings','Refresh','Timer','Handmatige pauze']
    },
    {
      id:'ranken',
      title:'Ranken',
      ids:['03-crimes-cars','02-heist-rebuild','03-dnd-trade','03-oc','03-spot-overval','01-race','12-cd-boozen','04-travel','03-bodyguard-trainer'],
      titles:['Crimes','Heist','D&D','OC','Spot Overval','Race','Boozen','Travel','Bodyguard Trainer']
    },
    {
      id:'war',
      title:'War',
      ids:['15-sniper','09-enteren','11-molotov','14-prefill'],
      titles:['Sniper','Enteren','Molotov','Prefill']
    },
    {
      id:'gokken',
      title:'Gokken',
      ids:['07-slots'],
      titles:['Slots']
    },
    {
      id:'overige',
      title:'Overige',
      ids:['xx-fill-lackey','xx-bullets','13-obay-bullets','13-obay-sell','10-milestones'],
      titles:['Fill lackey','Bullets','Obay Kogels','Obay Kogels verkopen','Milestones']
    }
  ];

  // Standaardvolgorde binnen Ranken. Deze wordt alleen gebruikt zolang de gebruiker
  // nog geen eigen handmatige volgorde heeft opgeslagen. De pijltjes blijven dus leidend
  // zodra er zelf een kaart is verplaatst.
  const MRB_DEFAULT_RANK_ORDER = [
    '03-crimes-cars',
    '01-race',
    '02-heist-rebuild',
    '03-spot-overval',
    '03-oc',
    '03-dnd-trade',
    '12-cd-boozen',
    '03-bodyguard-trainer',
    '04-travel'
  ];

  const MRB_CATEGORY_BY_ID = (() => {
    const m = new Map();
    for (const cat of MRB_CATEGORIES) for (const id of cat.ids) m.set(String(id).toLowerCase(), cat.id);
    return m;
  })();

  const MRB_CATEGORY_BY_TITLE = (() => {
    const m = new Map();
    for (const cat of MRB_CATEGORIES) for (const t of cat.titles) m.set(_normTitle(t), cat.id);
    return m;
  })();

  function gmLoadCategoryState(){
    try {
      const raw = GM_Get(MRB_CATEGORY_KEY, '');
      const obj = typeof raw === 'string' ? JSON.parse(raw || '{}') : raw;
      return obj && typeof obj === 'object' ? obj : {};
    } catch(e) {
      return {};
    }
  }

  function gmSetCategoryCollapsed(catId, collapsed){
    const st = gmLoadCategoryState();
    st[String(catId || '')] = !!collapsed;
    GM_Set(MRB_CATEGORY_KEY, JSON.stringify(st));
    gmUpdateCategoryDisplayOnly();
  }

  function gmCategoryCollapsed(catId){
    return !!gmLoadCategoryState()[String(catId || '')];
  }

  function gmCategoryForBlock(block){
    const id = String(block?.dataset?.id || '').toLowerCase();
    const title = String(block?.querySelector?.(':scope > .gm-block-header .gm-block-title')?.textContent || '');
    const nt = _normTitle(title);

    if (MRB_CATEGORY_BY_ID.has(id)) return MRB_CATEGORY_BY_ID.get(id);
    if (MRB_CATEGORY_BY_TITLE.has(nt)) return MRB_CATEGORY_BY_TITLE.get(nt);

    // Fallbacks voor eventuele kleine titelwijzigingen of toekomstige kopjes.
    const hay = (id + ' ' + nt).replace(/[-_]/g, ' ');
    if (/setting|dashboard|refresh|timer/.test(hay)) return 'dashboard';
    if (/crime|cars|d&d|smokkel|\boc\b|race|booze|travel/.test(hay)) return 'ranken';
    if (/sniper|enteren|molotov|prefill|war/.test(hay)) return 'war';
    if (/slots|gokken/.test(hay)) return 'gokken';
    return 'overige';
  }

  function gmCategoryTitle(catId){
    return (MRB_CATEGORIES.find(c => c.id === catId) || MRB_CATEGORIES[MRB_CATEGORIES.length - 1]).title;
  }

  function gmMakeCategoryHeader(catId){
    const header = document.createElement('div');
    header.className = 'gm-category-header';
    header.dataset.cat = catId;
    header.innerHTML = `
      <span class="gm-category-arrow"></span>
      <span class="gm-category-title"></span>
      <span class="gm-category-count"></span>
    `;
    // De klik zelf wordt via delegatie op .gm-blocks afgehandeld.
    // Dat is stabieler, omdat categorieheaders soms opnieuw worden opgebouwd
    // terwijl statusbadges worden bijgewerkt.
    ['mousedown','pointerdown','touchstart'].forEach(type => {
      header.addEventListener(type, e => e.stopPropagation(), true);
    });
    return header;
  }

  function gmEnsureCategoryClickDelegation(root){
    if (!root || root.dataset.mrbCategoryClickDelegated === '1') return;
    root.dataset.mrbCategoryClickDelegated = '1';

    function getHeader(target){
      try { return target && target.closest ? target.closest('.gm-category-header') : null; }
      catch(e) { return null; }
    }

    function toggleFromEvent(e){
      const header = getHeader(e.target);
      if (!header || !root.contains(header)) return;

      // Alleen hoofdcategorieen; moduleknoppen blijven volledig ongemoeid.
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();

      const now = Date.now();
      const last = Number(header.dataset.mrbCatLastToggle || 0);
      if (now - last < 250) return; // voorkomt dubbel toggle door click + touch/click
      header.dataset.mrbCatLastToggle = String(now);

      const catId = header.dataset.cat || '';
      gmSetCategoryCollapsed(catId, !gmCategoryCollapsed(catId));
    }

    // Eén eventtype voorkomt dat pointerup/touchend/click dezelfde categorie
    // meerdere keren proberen te wisselen. Click werkt voor muis, touch en toetsenbord.
    root.addEventListener('click', toggleFromEvent, true);
  }

  function gmRefreshCategories(){
    const root = document.querySelector('#mrbGoldMenu .gm-blocks');
    if (!root) return;
    gmEnsureCategoryClickDelegation(root);

    // Oude categorieheaders opnieuw opbouwen; modules zelf blijven ongemoeid.
    root.querySelectorAll(':scope > .gm-category-header').forEach(h => h.remove());

    const blocks = Array.from(root.querySelectorAll(':scope > .gm-block'));
    if (!blocks.length) return;

    const counts = {};
    const activeCounts = {};
    const grouped = {};
    const originalIndex = new Map(blocks.map((b, i) => [b, i]));

    for (const block of blocks) {
      const catId = gmCategoryForBlock(block);
      block.dataset.mrbCategory = catId;
      counts[catId] = (counts[catId] || 0) + 1;
      grouped[catId] = grouped[catId] || [];
      grouped[catId].push(block);
      if (block.classList.contains('gm-block-active')) activeCounts[catId] = (activeCounts[catId] || 0) + 1;
    }

    // Zorg dat categorieen echt als blokken bij elkaar staan.
    // Binnen elke categorie blijft de huidige/handmatige volgorde behouden.
    const frag = document.createDocumentFragment();
    for (const cat of MRB_CATEGORIES) {
      const list = grouped[cat.id] || [];
      if (!list.length) continue;
      if (cat.id === 'ranken' && gmLoadBlockOrder().length === 0) {
        const pos = new Map(MRB_DEFAULT_RANK_ORDER.map((id, index) => [id, index]));
        list.sort((a, b) => {
          const ai = pos.has(String(a.dataset.id || '')) ? pos.get(String(a.dataset.id || '')) : 999;
          const bi = pos.has(String(b.dataset.id || '')) ? pos.get(String(b.dataset.id || '')) : 999;
          return ai - bi || (originalIndex.get(a) || 0) - (originalIndex.get(b) || 0);
        });
      } else {
        list.sort((a,b) => (originalIndex.get(a) || 0) - (originalIndex.get(b) || 0));
      }
      frag.appendChild(gmMakeCategoryHeader(cat.id));
      for (const block of list) frag.appendChild(block);
    }
    root.appendChild(frag);

    root.querySelectorAll(':scope > .gm-category-header').forEach(header => {
      const catId = header.dataset.cat || 'overige';
      const collapsed = gmCategoryCollapsed(catId);
      const arrow = header.querySelector('.gm-category-arrow');
      const title = header.querySelector('.gm-category-title');
      const count = header.querySelector('.gm-category-count');
      if (arrow) arrow.textContent = collapsed ? '▶' : '▼';
      if (title) title.textContent = gmCategoryTitle(catId);
      if (count) {
        const total = counts[catId] || 0;
        const active = activeCounts[catId] || 0;
        count.textContent = active ? `${active}/${total} actief` : `${total}`;
      }
    });

    root.querySelectorAll(':scope > .gm-block').forEach(block => {
      const collapsed = gmCategoryCollapsed(block.dataset.mrbCategory || 'overige');
      block.classList.toggle('gm-category-hidden', !!collapsed);
    });

    gmRefreshOrderButtons();
  }


  // Publieke menu-hooks voor modules die later dynamisch worden toegevoegd.
  // Hiermee kunnen zulke modules exact dezelfde categorie- en volgordelogica gebruiken.
  window.__mrbRefreshCategories = gmRefreshCategories;
  window.__mrbAddManualOrderButtons = gmAddManualOrderButtons;
  window.__mrbRefreshOrderButtons = gmRefreshOrderButtons;

  function gmUpdateCategoryDisplayOnly(){
    const root = document.querySelector('#mrbGoldMenu .gm-blocks');
    if (!root) return;

    gmEnsureCategoryClickDelegation(root);

    const blocks = Array.from(root.querySelectorAll(':scope > .gm-block'));
    if (!blocks.length) return;

    const counts = {};
    const activeCounts = {};
    const presentCats = new Set();

    for (const block of blocks) {
      const catId = block.dataset.mrbCategory || gmCategoryForBlock(block);
      block.dataset.mrbCategory = catId;
      presentCats.add(catId);
      counts[catId] = (counts[catId] || 0) + 1;
      if (block.classList.contains('gm-block-active')) activeCounts[catId] = (activeCounts[catId] || 0) + 1;
    }

    const headers = Array.from(root.querySelectorAll(':scope > .gm-category-header'));
    const headerCats = new Set(headers.map(h => h.dataset.cat || ''));

    // Als er nieuwe modules/categorieen zijn of headers ontbreken, 1x volledig opbouwen.
    let needsFull = false;
    for (const catId of presentCats) if (!headerCats.has(catId)) needsFull = true;
    if (headers.length !== presentCats.size) needsFull = true;
    if (needsFull) return gmRefreshCategories();

    for (const header of headers) {
      const catId = header.dataset.cat || 'overige';
      const collapsed = gmCategoryCollapsed(catId);
      const arrow = header.querySelector('.gm-category-arrow');
      const title = header.querySelector('.gm-category-title');
      const count = header.querySelector('.gm-category-count');
      if (arrow) arrow.textContent = collapsed ? '▶' : '▼';
      if (title) title.textContent = gmCategoryTitle(catId);
      if (count) {
        const total = counts[catId] || 0;
        const active = activeCounts[catId] || 0;
        count.textContent = active ? `${active}/${total} actief` : `${total}`;
      }
    }

    for (const block of blocks) {
      const collapsed = gmCategoryCollapsed(block.dataset.mrbCategory || 'overige');
      block.classList.toggle('gm-category-hidden', !!collapsed);
    }
  }


  // ---------- Duidelijke actief-badges in kopjes ----------
  // Veilig: dit verplaatst geen Start/Stop-knoppen en geen originele statusregels.
  // Het leest alleen de bestaande status/knoptekst en toont een kleine badge in de header.
  function gmStatusStateForBlock(block){
    if (!block) return { state:'unknown', label:'' };

    const statusText = String(block.querySelector('.gm-status')?.textContent || '')
      .replace(/\s+/g, ' ')
      .trim();

    const btnText = Array.from(block.querySelectorAll('button'))
      .filter(b => !b.classList.contains('gm-min') && !b.classList.contains('gm-order'))
      .map(b => String(b.textContent || '').replace(/\s+/g, ' ').trim())
      .join(' ');

    const hay = (statusText + ' ' + btnText).toLowerCase();

    if (/captcha|human-check|zichtbaar|🔊/.test(hay)) return { state:'captcha', label:'CAPTCHA' };

    // Bij de meeste modules betekent knoptekst "Stop" dat de module actief is.
    if (/\bstop\b/.test(hay) || /actief|✅|running|aan\b/.test(hay)) {
      if (!/\buit\b|gestopt|⛔/.test(hay) || /\bstop\b/.test(hay)) return { state:'active', label:'ACTIEF' };
    }

    if (/\bstart\b/.test(hay) || /\buit\b|gestopt|⛔|inactive|off\b/.test(hay)) {
      return { state:'inactive', label:'UIT' };
    }

    return { state:'unknown', label:'' };
  }

  function gmEnsureStatusBadge(block){
    if (!block || block.dataset.mrbStatusBadge === '1') return;
    const tools = block.querySelector(':scope > .gm-block-header .gm-block-tools');
    if (!tools) return;

    const badge = document.createElement('span');
    badge.className = 'gm-active-badge';
    badge.style.display = 'none';
    badge.title = 'Status van dit kopje';

    tools.insertBefore(badge, tools.firstChild);
    block.dataset.mrbStatusBadge = '1';
    gmUpdateStatusBadge(block);
  }

  function gmUpdateStatusBadge(block){
    if (!block) return;
    const badge = block.querySelector(':scope > .gm-block-header .gm-active-badge');
    if (!badge) return;

    const info = gmStatusStateForBlock(block);
    badge.className = 'gm-active-badge';
    block.classList.remove('gm-block-active');

    if (!info.label) {
      badge.style.display = 'none';
      badge.textContent = '';
      return;
    }

    badge.textContent = info.label;
    badge.style.display = '';

    if (info.state === 'active') {
      badge.classList.add('gm-active');
      block.classList.add('gm-block-active');
    } else if (info.state === 'captcha') {
      badge.classList.add('gm-captcha');
      block.classList.add('gm-block-active');
    } else {
      badge.classList.add('gm-inactive');
    }
  }

  let gmBadgeFrame = 0;
  const gmDirtyBadgeBlocks = new Set();

  function gmFlushStatusBadges(){
    gmBadgeFrame = 0;
    const root = document.querySelector('#mrbGoldMenu .gm-blocks');
    if (!root) { gmDirtyBadgeBlocks.clear(); return; }

    const blocks = gmDirtyBadgeBlocks.size
      ? Array.from(gmDirtyBadgeBlocks).filter(block => block && root.contains(block))
      : Array.from(root.querySelectorAll(':scope > .gm-block'));
    gmDirtyBadgeBlocks.clear();

    for (const block of blocks) {
      gmEnsureStatusBadge(block);
      gmUpdateStatusBadge(block);
    }
    gmUpdateCategoryDisplayOnly();
  }

  function gmScheduleStatusBadges(block=null){
    if (block) gmDirtyBadgeBlocks.add(block);
    if (gmBadgeFrame) return;
    gmBadgeFrame = requestAnimationFrame(gmFlushStatusBadges);
  }

  function gmUpdateAllStatusBadges(){
    gmDirtyBadgeBlocks.clear();
    gmScheduleStatusBadges();
  }

  const gmStatusBadgeObserver = new MRBPerfMutationObserver(mutations => {
    let fullRefresh = false;
    for (const mutation of mutations) {
      const node = mutation.target?.nodeType === 1 ? mutation.target : mutation.target?.parentElement;
      if (!node) continue;

      // Negeer wijzigingen die de badge/category-renderer zelf veroorzaakt.
      if (node.closest?.('.gm-active-badge, .gm-category-header, .gm-order, .gm-min')) continue;

      const block = node.closest?.('.gm-block');
      if (block) gmDirtyBadgeBlocks.add(block);
      else if (mutation.type === 'childList') fullRefresh = true;
    }
    if (fullRefresh) gmDirtyBadgeBlocks.clear();
    if (fullRefresh || gmDirtyBadgeBlocks.size) gmScheduleStatusBadges();
  });

  function gmStartStatusBadges(){
    const perfMenu = document.getElementById('mrbGoldMenu');
    if (perfMenu) perfMenu.style.contain = 'layout style paint';
    gmUpdateAllStatusBadges();
    const menuRoot = document.getElementById('mrbGoldMenu');
    if (menuRoot && !window.__mrbStatusBadgeObserverStarted) {
      window.__mrbStatusBadgeObserverStarted = true;
      // Alleen het MRB-menu observeren; wijzigingen in het volledige spel hoeven
      // geen complete badge-update meer te veroorzaken.
      gmStatusBadgeObserver.observe(menuRoot, { childList:true, subtree:true });
      // Langzame fallback voor statuswijzigingen die buiten de menu-DOM ontstaan.
      mrbSetInterval(gmUpdateAllStatusBadges, 5000);
    }
  }

  // addBlock
  function addBlock(html, idHint=''){
    const menu = (window.__MRB_GOLD_MENU__ && window.__MRB_GOLD_MENU__.wrap) ? window.__MRB_GOLD_MENU__ : (function(){
      const w = buildMenu();
      return window.__MRB_GOLD_MENU__ || { wrap: w, blocksRoot: w.querySelector('.gm-blocks') };
    })();
    const blocksRoot = menu.blocksRoot || buildMenu().querySelector('.gm-blocks');

    const id = idHint || ('blk_'+Math.random().toString(36).slice(2,9));
    const keyCollapsed = `gm_collapsed_${id}`;
    const collapsed = !!GM_Get(keyCollapsed, false);

    const el = document.createElement('div');
    el.className = 'gm-block';
    el.dataset.id = id;
    el.innerHTML = `
      <div class="gm-block-header">
        <div class="gm-block-title"></div>
        <div class="gm-block-tools">
          <button class="gm-min" title="Minimaliseer/Herstel">${collapsed ? '↥' : '↧'}</button>
        </div>
      </div>
      <div class="gm-block-body"></div>
    `;
    const body = el.querySelector('.gm-block-body');
    body.innerHTML = html;
    blocksRoot.appendChild(el);

    const h4 = body.querySelector('h4');
    if (h4){ el.querySelector('.gm-block-title').textContent = h4.textContent; h4.remove(); }

    gmAddManualOrderButtons(el);
    gmApplyManualBlockOrder();

    gmEnsureStatusBadge(el);
    gmUpdateStatusBadge(el);
    gmStartStatusBadges();
    gmRefreshCategories();

     function setCollapsed(on){
      GM_Set(keyCollapsed, !!on);
      el.classList.toggle('gm-collapsed', !!on);
      el.querySelector('.gm-min').textContent = on ? '↥' : '↧';
    }
    el.querySelector('.gm-min').addEventListener('click', ()=> setCollapsed(!el.classList.contains('gm-collapsed')) );
    setCollapsed(collapsed);
    return el;
  }
  // =====================================================================
  // SPRINT 5.7.0 — SPOT OVERVAL COM-STYLE CLEAN REBUILD
  // - Oude geïntegreerde Spot scheduler/pulse volledig verwijderd.
  // - Eén zelfstandige module met één eigen timeout, zoals de stabiele COM-Heist.
  // - Leider/Driver-flow uit de bewezen Spot-test behouden.
  // - Na afronding terug naar Mijn Account; tijdens cooldown volledig passief.
  // =====================================================================
  (function MRBSpotOvervalComStyleV570(){

  'use strict';

  const P = 'mrb_spot_complete_v1_';
  const K = {
    enabled: P + 'enabled', role: P + 'role', state: P + 'state',
    timerReady: P + 'timer_ready', timerAt: P + 'timer_at', family: P + 'family', lastNav: P + 'last_nav',
    leaderGo: P + 'leader_go', driverAccepted: P + 'driver_accepted',
    startCount: P + 'start_count', lastAction: P + 'last_action', driverName: P + 'driver_name',
    lastReadyCheck: P + 'last_ready_check', driverAcceptedAt: P + 'driver_accepted_at',
    startClickedAt: P + 'start_clicked_at', secondPass: P + 'second_pass', spotOpenedAt: P + 'spot_opened_at',
    driverLastVerify: P + 'driver_last_verify', driverProbeAt: P + 'driver_probe_at'
  };

  const DRIVER_SETTING_KEYS = ['race_partner_name', 'driver_name', 'mrb_driver_name', 'partner_name'];
  const NAV_GUARD = 1200;
  const ACTION_GUARD = 1500;
  const DRIVER_READY_RECHECK = 10000;
  const IDLE_RECHECK = 12000;
  const PAGE_RECHECK = 2200;
  const COOLDOWN_RECHECK = 30000;
  const START_RETRY = 8000;
  const SECOND_PASS_SETTLE = 3500;
  const START_BACKGROUND_RECHECK = 35000;
  const START_MAX_CLICKS = 2;
  const START_FINALIZE_WAIT = 9000;
  const DRIVER_REINVITE_RECHECK = 8000;
  const SPOT_PAGE_SETTLE = 8000;
  const DRIVER_INVITE_PROBE_MS = 22000;

  let panel, statusEl, detailEl, familyLabel, toggleBtn, roleLeader, roleDriver;
  let busy = false;
  let loopTimer = null;
  // TEST23D: live voorraad moet binnen DEZE marktcyclus bevestigd zijn voordat
  // Travel-prijzen een koop/verkoopstad mogen bepalen. Niet persistent: na reload
  // is opnieuw controleren veiliger dan een oude voorraadstatus vertrouwen.
  let marketInventoryValidatedAt = 0;
  const MARKET_INVENTORY_VALID_MS = 45_000;

  function clearLoop() { if (loopTimer) { mrbClearTimeout(loopTimer); loopTimer = null; } }
  function schedule(ms) {
    clearLoop();
    if (!enabled()) return;
    loopTimer = mrbSetTimeout(() => tick(), Math.max(250, Number(ms) || PAGE_RECHECK));
  }
  function nextDelay() {
    // Absolute GroupCrimes-prioriteit: een gereed Spot-detail met zichtbare
    // Start/Update-knop mag nooit 30-35 seconden wachten op een oude state.
    if (role() === 'leader' && isGroupPage() && isActiveSpotDetailsPage() && activeDriverReady() && findStartUpdate()) return 1200;
    const st = state();
    if (role() === 'driver' && spotTravelTarget) return 1200;
    const at = timerAt();
    if (at > Date.now()) {
      const untilReady = Math.max(500, at - Date.now() + 100);
      if (untilReady < COOLDOWN_RECHECK) return untilReady;
    }
    if (/COOLDOWN/i.test(st)) return COOLDOWN_RECHECK;
    if (/WAIT_DRIVER_READY|RECHECK_DRIVER_READY|RECHECK_DRIVER_READY_HOME|RECHECK_DRIVER_READY_GROUP|INVITE_SENT|WAIT_ACTIVE_DETAILS/i.test(st)) return DRIVER_READY_RECHECK;
    if (/WAIT_SERVER_AFTER_START|WAIT_START_SETTLE|START_RECHECK_PENDING|SECOND_PASS/i.test(st)) return 1200;
    if (role() === 'driver' && /DRIVER_(?:WAIT_INVITE|WAIT_LEADER|WAIT_SERVER|TIMER_READY|GO_GROUP|OPEN_SPOT|READY)/i.test(st)) return 4000;
    if (/COMPLETE|LEADER_START_CLICKED|DRIVER_READY/i.test(st)) return 5000;
    if (isInfoPage()) return IDLE_RECHECK;
    return PAGE_RECHECK;
  }

  const norm = v => String(v ?? '').replace(/\s+/g, ' ').trim();
  const low = v => norm(v).toLowerCase();
  const visible = el => !!el && el.isConnected && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden' && el.getClientRects().length > 0;

  function get(key, fallback) { return GM_Get(key, fallback); }
  function set(key, value) { GM_Set(key, value); }
  function enabled() { return get(K.enabled, false) === true; }
  function role() { return get(K.role, 'leader') === 'driver' ? 'driver' : 'leader'; }
  function setState(v) { set(K.state, v); }
  function state() { return String(get(K.state, 'IDLE')); }
  function family() { return norm(get(K.family, '')); }
  function syncFamilyFromInfo() {
    if (!isInfoPage()) return family();
    const detected = readFamilyFromInfo();
    if (detected && low(detected) !== low(family())) set(K.family, detected);
    if (familyLabel) familyLabel.textContent = `Eigen familie: ${family() || 'niet herkend'} (automatisch)`;
    return family();
  }
  function timerAt() { return Math.max(0, Number(get(K.timerAt, 0) || 0)); }
  function timerReady() { const at = timerAt(); return get(K.timerReady, false) === true || (at > 0 && Date.now() >= at); }
  function actionAllowed() { return Date.now() - Number(get(K.lastAction, 0) || 0) >= ACTION_GUARD; }
  function markAction() { set(K.lastAction, Date.now()); }
  function canNavigate() { return !unsafeWindow.mrbManualControl?.isPaused?.() && Date.now() - Number(get(K.lastNav, 0) || 0) >= NAV_GUARD; }
  function markNav() { set(K.lastNav, Date.now()); }

  function resetFlow(keepTimer = true) {
    clearSpotTravel();
    set(K.state, 'IDLE'); set(K.leaderGo, false); set(K.driverAccepted, false);
    set(K.startCount, 0); set(K.lastAction, 0); set(K.lastNav, 0); set(K.lastReadyCheck, 0); set(K.driverAcceptedAt, 0); set(K.driverLastVerify, 0); set(K.startClickedAt, 0); set(K.secondPass, ''); set(K.spotOpenedAt, 0); set(K.driverProbeAt, 0);
    if (!keepTimer) { set(K.timerReady, false); set(K.timerAt, 0); }
  }

  function clearStaleCooldown() {
    if (/^(COOLDOWN|COMPLETE_COOLDOWN|DRIVER_COOLDOWN)$/i.test(state())) {
      set(K.state, 'IDLE');
      set(K.leaderGo, false);
      set(K.driverAccepted, false);
      set(K.startClickedAt, 0);
      set(K.startCount, 0);
      set(K.lastAction, 0);
      set(K.lastNav, 0);
      set(K.lastReadyCheck, 0);
      set(K.driverAcceptedAt, 0);
      set(K.driverLastVerify, 0);
      set(K.startClickedAt, 0);
      set(K.secondPass, '');
      set(K.spotOpenedAt, 0);
      set(K.driverProbeAt, 0);
    }
  }

  function getDriverName() {
    const local = norm(get(K.driverName, ''));
    if (local && !/^invullen$/i.test(local)) return local;
    for (const key of DRIVER_SETTING_KEYS) {
      const value = norm(GM_getValue(key, ''));
      if (value && !/^invullen$/i.test(value)) return value;
    }
    return 'Dos';
  }

  function pageText() {
    const root = document.querySelector('#game_container, #game_container_wrapper, main') || document.body;
    return norm(mrbPtText(root?.textContent || ''));
  }

  function isInfoPage() { return /information\.php/i.test(location.href) || !!document.querySelector('.moduleInformation, #module_Information, #game_container.moduleInformation'); }
  function isGroupPage() {
    const container = document.querySelector('#game_container, #game_container_wrapper, main');
    const cls = low(container?.className || '');
    const visibleText = norm(mrbPtLabel(container?.innerText || ''));
    // Tijdens een SPA-wissel kan de URL achterlopen. De zichtbare module is leidend.
    if (/modulespots|modulespot\b/.test(cls) || document.querySelector('#module_Spots,.moduleSpots')) return false;
    if (/modulegroupcrimes/.test(cls) || document.querySelector('#module_GroupCrimes,.moduleGroupCrimes')) return true;
    if (/^(?:GROEPSMISDADEN|GROUP CRIMES)\b/i.test(visibleText)) return true;
    return /module=GroupCrimes/i.test(location.href) && !isSpotTargetPage();
  }
  function isSpotTargetPage() { return /start\s+raiding\s+in/i.test(pageText()) && !!findTargetTable(); }
  function isDriverInvitePage() { const text = low(pageText()); return !!findCarSelect() && /accepteer\s+uitnodiging|accept\s+invitation/.test(text); }
  function isDriverReadyPage() {
    return /je doet nu mee met deze overval|you are now participating|je hebt de overval uitnodiging geaccepteerd[^.]*wacht op de leider|raid invitation has been accepted[^.]*wait(?:ing)? for the leader/i.test(pageText());
  }
  function isActiveSpotDetailsPage() { const text = low(pageText()); return /overval details|raid details/.test(text) && /huidige bestuurder|current driver/.test(text); }
  function isFinalResultPage() { const text = low(pageText()); return /overval.*(?:afgerond|geslaagd|mislukt)|raid.*(?:completed|succeeded|failed)/.test(text); }

  function findGroupLink() {
    return [...document.querySelectorAll('a')].find(a => visible(a) && /^groepsmisdaden$/i.test(norm(mrbPtLabel(a.textContent)))) ||
      [...document.querySelectorAll('a')].find(a => visible(a) && /module=GroupCrimes/i.test(a.getAttribute('href') || '')) || null;
  }
  function findSpotEntry() {
    const links = [...document.querySelectorAll('a')].filter(visible).filter(a => {
      const label = low(mrbPtLabel(a.textContent || ''));
      const href = low(a.getAttribute('href') || '');
      return !/annuleer|cancel|wijs af|decline|reject/.test(label) && !/cancel|decline|reject/.test(href);
    });
    return links.find(a => /module=Spot/i.test(a.getAttribute('href') || '')) ||
      links.find(a => /klik hier om het te doen|click here to do it|bekijk.*overval|open.*raid|overval details|raid details/i.test(norm(mrbPtLabel(a.textContent)))) || null;
  }
  function clickOnce(el) { if (!visible(el) || !actionAllowed()) return false; markAction(); el.click(); return true; }
  function navigateToGroup() { if (isGroupPage()) return true; if (!canNavigate()) return false; const link = findGroupLink(); if (!link) return false; markNav(); link.click(); return true; }
  function openSpot() { if (!canNavigate()) return false; const link = findSpotEntry(); if (!link) return false; markNav(); set(K.spotOpenedAt, Date.now()); link.click(); return true; }
  function findDriverInviteEntry() {
    // Driver mag een generieke Spot-link nooit als uitnodiging behandelen.
    // Alleen een entry waarvan de eigen rij/kaart expliciet een uitnodiging of
    // acceptatie benoemt, mag worden geopend.
    const links = [...document.querySelectorAll('a')].filter(visible).filter(a => {
      const label = norm(mrbPtLabel(a.textContent || ''));
      const href = String(a.getAttribute('href') || '');
      if (!/module=Spot/i.test(href) && !/spot|overval|raid/i.test(label)) return false;
      if (/annuleer|cancel|wijs af|decline|reject/i.test(label+' '+href)) return false;
      const scope = a.closest('tr,li,.popup-box-wrapper,.popup-box,.panel,.box') || a.parentElement;
      const hay = norm([mrbPtText(scope?.textContent || ''), label, href].join(' '));
      return /uitnodiging|invitation|accepteer|accept(?:eer)?\s+(?:uitnodiging|invitation)/i.test(hay);
    });
    return links[0] || null;
  }
  function openDriverInviteSpot() {
    if (!canNavigate()) return false;
    const link = findDriverInviteEntry();
    if (!link) return false;
    markNav(); set(K.spotOpenedAt, Date.now()); link.click(); return true;
  }
  function spotDriverHeistPriority(){
    try {
      const h=unsafeWindow.mrbHeistCoreControl?.getState?.();
      if(!h?.enabled || String(h.role||'').toLowerCase()!=='driver') return false;
      const hp=String(h.phase||'').toUpperCase();
      if(hp && !/^(?:IDLE|COOLDOWN)$/.test(hp)) return true;
    } catch(_) {}
    if (isInfoPage()) {
      const t=pageText();
      if(/(?:Volgende\s+heist|Next\s+heist)\s*[:?\-]?\s*(?:Nu|Now|Ready)\b/i.test(t)) return true;
    }
    if (isGroupPage()) {
      const links=[...document.querySelectorAll('a,button,input[type="submit"],input[type="button"]')].filter(visible);
      if(links.some(el=>{
        const txt=norm(mrbPtLabel(el.textContent||el.value||''));
        const href=String(el.getAttribute?.('href')||'');
        return /module=Heist/i.test(href) && /accept|accepteer|invitation|uitnodiging|reis|travel|heist/i.test(txt+' '+href);
      })) return true;
    }
    return false;
  }
  // TEST29C: een passieve Driver-probe mag uitsluitend door de Unified Dispatcher
  // worden vrijgegeven. De eigen Spot-tick kan dus nooit meer zelfstandig navigeren.
  let driverCentralProbePermit = false;
  let driverCentralProbePermitAt = 0;
  function grantDriverCentralProbe(){
    driverCentralProbePermit = true;
    driverCentralProbePermitAt = Date.now();
  }
  function consumeDriverCentralProbe(){
    if(!driverCentralProbePermit) return false;
    // Permit is single-flight en kortlevend; een oude wake mag later geen navigatie starten.
    if(Date.now()-driverCentralProbePermitAt > 5000){
      driverCentralProbePermit=false; driverCentralProbePermitAt=0; return false;
    }
    driverCentralProbePermit=false; driverCentralProbePermitAt=0;
    return true;
  }
  function hasDriverCentralProbe(){
    if(driverCentralProbePermit && Date.now()-driverCentralProbePermitAt > 5000){
      driverCentralProbePermit=false; driverCentralProbePermitAt=0;
    }
    return driverCentralProbePermit;
  }
  function spotDriverProbeAllowed(){
    const last=Math.max(0,Number(get(K.driverProbeAt,0)||0));
    return !last || Date.now()-last>=DRIVER_INVITE_PROBE_MS;
  }
  function markSpotDriverProbe(){ set(K.driverProbeAt,Date.now()); }
  function spotDriverYieldForHeist(where=''){
    if(!spotDriverHeistPriority()) return false;
    setStatus('DRIVER_YIELD_HEIST', `Spot Driver wacht: Heist heeft voorrang${where?' · '+where:''}.`);
    if(!isInfoPage() && canNavigate()){ markNav(); try{ unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-yield-heist'}); }catch(_){} }
    return true;
  }
  function spotPageSettling() {
    const openedAt = Number(get(K.spotOpenedAt, 0) || 0);
    if (!openedAt || Date.now() - openedAt >= SPOT_PAGE_SETTLE) return false;
    return !isSpotTargetPage() && !isActiveSpotDetailsPage() && !isDriverInvitePage() && !isDriverReadyPage();
  }

  function readFamilyFromInfo() {
    for (const row of document.querySelectorAll('tr')) {
      const cells = [...row.querySelectorAll('th,td')];
      const label = norm(mrbPtLabel(cells[0]?.textContent || '')).replace(/[:?]+$/, '');
      if (cells.length >= 2 && /^(?:familie|family)$/i.test(label)) {
        const value = norm(cells[1].textContent).split('(')[0].trim();
        if (value && !/geen|none/i.test(mrbPtLabel(value))) return value;
      }
    }
    return '';
  }

  function readSpotTimer() {
    // Omerta bouwt Mijn Account niet altijd als tabelrijen op. Lees eerst tabelcellen,
    // maar val daarna terug op de zichtbare paginatekst die in alle layouts aanwezig is.
    for (const row of document.querySelectorAll('tr')) {
      const cells = [...row.querySelectorAll(':scope > th, :scope > td')];
      for (let i = 0; i < cells.length; i += 1) {
        const label = norm(mrbPtLabel(cells[i]?.textContent || '')).replace(/[:?]+$/, '');
        if (!/^(?:volgende\s+spot\s+overval|next\s+spot\s+(?:raid|robbery))$/i.test(label)) continue;
        const raw = norm(mrbPtTime((cells[i + 1] || cells[cells.length - 1])?.textContent || ''));
        if (raw) return { found: true, ready: /^(?:nu|now)$/i.test(raw), raw };
      }
    }

    const text = pageText();
    const match = text.match(/(?:volgende\s+spot\s+overval|next\s+spot\s+(?:raid|robbery))\s*[:?\-]?\s*(nu|now|(?:(?:\d+)\s*(?:d|h|m|s|dag(?:en)?|uur|uren|min(?:uten)?|sec(?:onden)?)\s*)+)/i);
    if (match) {
      const raw = norm(match[1]);
      return { found: true, ready: /^(?:nu|now)$/i.test(raw), raw };
    }

    return { found: false, ready: false, raw: '' };
  }

  function parseSpotDuration(raw) {
    const text = norm(mrbPtTime(raw));
    if (/^(?:nu|now)$/i.test(text)) return 0;
    let total = 0, match;
    const units = /(\d+)\s*(d|h|m|s|dag(?:en)?|uur|uren|min(?:uten)?|sec(?:onden)?)/gi;
    while ((match = units.exec(text))) {
      const amount = Number(match[1] || 0);
      const unit = String(match[2] || '').toLowerCase();
      if (unit.startsWith('d')) total += amount * 86400000;
      else if (unit.startsWith('h') || unit.startsWith('u')) total += amount * 3600000;
      else if (unit.startsWith('m')) total += amount * 60000;
      else total += amount * 1000;
    }
    return total;
  }

  function syncSpotTimer(timer) {
    if (!timer?.found) return;
    if (timer.ready) {
      set(K.timerReady, true);
      set(K.timerAt, Date.now());
      return;
    }
    const wait = parseSpotDuration(timer.raw);
    set(K.timerReady, false);
    set(K.timerAt, wait > 0 ? Date.now() + wait : 0);
  }

  function readGroupSpotCooldown() {
    if (!isGroupPage()) return '';
    const t = pageText();
    const m = t.match(/(?:Je kunt opnieuw een overval doen in|Je kunt weer een overval doen in|You can (?:do|raid) another (?:spot )?(?:raid|robbery) in)\s*((?:(?:\d+)\s*(?:D|H|M|S|dag(?:en)?|uur|uren|min(?:uten)?|sec(?:onden)?)\s*)+)/i);
    return norm(m?.[1] || '');
  }

  function spotOwnsSharedGroupPage() {
    const st = String(state() || '').toUpperCase();
    const activeState = /^(?:GO_GROUP|OPEN_SPOT|INVITE_SENT|WAIT_ACTIVE_DETAILS|WAIT_DRIVER_READY|RECHECK_DRIVER_READY|RECHECK_DRIVER_READY_HOME|RECHECK_DRIVER_READY_GROUP|WAIT_START_CONTROL|WAIT_START_SETTLE|RECHECK_AFTER_START|WAIT_START_RECHECK_NAV|SECOND_PASS(?:_|$)|SPOT_FINALIZE(?:_|$)|DRIVER_GO_GROUP|DRIVER_OPEN_SPOT|DRIVER_ACCEPT_CLICKED|DRIVER_READY|DRIVER_RECHECK_INVITE|DRIVER_WAIT_SERVER)$/i.test(st);
    const activeFlags = !!get(K.leaderGo, false)
      || !!get(K.driverAccepted, false)
      || Number(get(K.startCount, 0) || 0) > 0
      || !!String(get(K.secondPass, '') || '')
      || Number(get(K.spotOpenedAt, 0) || 0) > 0;
    return activeState || activeFlags;
  }

  function hardStopSpotCooldown(raw, source='server') {
    const wait = parseSpotDuration(raw);
    if (!(wait > 0)) return false;
    const ownedSharedPage = isGroupPage() && spotOwnsSharedGroupPage();
    set(K.timerReady, false);
    set(K.timerAt, Date.now() + wait);
    set(K.state, 'COOLDOWN');
    set(K.leaderGo, false);
    set(K.driverAccepted, false);
    set(K.driverAcceptedAt, 0);
    set(K.driverLastVerify, 0);
    set(K.startCount, 0);
    set(K.lastReadyCheck, 0);
    set(K.lastAction, 0);
    set(K.startClickedAt, 0);
    set(K.secondPass, '');
    set(K.spotOpenedAt, 0);
    setStatus('COOLDOWN', `Spot Overval cooldown (${source}): ${raw}. Actieve flow volledig gewist.`);
    // GroupCrimes is gedeeld met Heist. Een passieve/cooldown Spot mag die pagina
    // alleen verlaten als de Spot-flow hem zelf aantoonbaar in bezit had.
    if (!isInfoPage() && ownedSharedPage && canNavigate()) {
      goInformationForFreshTimers('Spot-cooldown bevestigd tijdens actieve Spot-flow; terug naar Mijn Account en volledig passief.');
    }
    return true;
  }

  function localTimerText() {
    const remaining = Math.max(0, timerAt() - Date.now());
    if (!remaining) return 'Nu';
    const seconds = Math.ceil(remaining / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [days && `${days}D`, hours && `${hours}H`, minutes && `${minutes}M`, `${secs}S`].filter(Boolean).join(' ');
  }

  function parseMoney(text) { const n = norm(text).replace(/[^0-9]/g, ''); return n ? Number(n) : 0; }
  function findTargetTable() {
    for (const table of document.querySelectorAll('table')) {
      const header = [...table.querySelectorAll('tr')].find(row => {
        const cells = [...row.querySelectorAll('th,td')].map(c => low(mrbPtLabel(c.textContent).replace(/^Next spot raid$/i,"Next raid")));
        return cells.includes('type') && cells.includes('owner') && cells.includes('profit') && cells.includes('next raid') && cells.includes('invite');
      });
      if (header) return { table, header };
    }
    return null;
  }

  function bestTarget() {
    const found = findTargetTable(); if (!found) return null;
    const headers = [...found.header.querySelectorAll('th,td')].map(c => low(mrbPtLabel(c.textContent).replace(/^Next spot raid$/i,"Next raid")));
    const idx = n => headers.indexOf(n); const own = low(family()); const candidates = [];
    for (const row of found.table.querySelectorAll('tr')) {
      if (row === found.header) continue;
      const cells = [...row.querySelectorAll(':scope > th, :scope > td')]; if (!cells.length) continue;
      const owner = norm(cells[idx('owner')]?.textContent); const profit = parseMoney(cells[idx('profit')]?.textContent);
      const ownerParts = owner.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
      const ownerName = norm(ownerParts?.[1] || owner);
      const ownerFamily = norm(ownerParts?.[2] || '');
      const next = norm(mrbPtTime(cells[idx('next raid')]?.textContent)); const actionCell = cells[idx('invite')];
      const action = actionCell?.querySelector('a,button,input[type="button"],input[type="submit"]');
      const actionText = norm(mrbPtLabel(action?.textContent || action?.value));
      // Elk doel is toegestaan, ongeacht Local Mob/Lonewolf/Sanctum-status.
      // Layouts kunnen de familie vóór of tussen haakjes tonen; alleen een
      // exacte overeenkomst met de eigen familie wordt uitgesloten.
      if (own && (low(ownerName) === own || low(ownerFamily) === own)) continue;
      if (profit <= 0 || !/^(nu|now)$/i.test(next)) continue;
      if (!visible(action) || !/^(go|ga)$/i.test(actionText)) continue;
      candidates.push({ row, action, profit, type: norm(mrbPtLabel(cells[idx('type')]?.textContent)), owner });
    }
    candidates.sort((a,b) => b.profit - a.profit); return candidates[0] || null;
  }

  // TEST29Y: na het invullen kan Omerta de tabel opnieuw renderen.
  // Herpak exact hetzelfde doel uit de verse DOM; verander de targetkeuze niet.
  function refindSameTarget(previous) {
    if (!previous) return null;
    const found = findTargetTable(); if (!found) return null;
    const headers = [...found.header.querySelectorAll('th,td')].map(c => low(mrbPtLabel(c.textContent).replace(/^Next spot raid$/i,"Next raid")));
    const idx = n => headers.indexOf(n);
    for (const row of found.table.querySelectorAll('tr')) {
      if (row === found.header) continue;
      const cells = [...row.querySelectorAll(':scope > th, :scope > td')]; if (!cells.length) continue;
      const type = norm(mrbPtLabel(cells[idx('type')]?.textContent));
      const owner = norm(cells[idx('owner')]?.textContent);
      const profit = parseMoney(cells[idx('profit')]?.textContent);
      const next = norm(mrbPtTime(cells[idx('next raid')]?.textContent));
      if (type !== previous.type || owner !== previous.owner || profit !== previous.profit || !/^(nu|now)$/i.test(next)) continue;
      const action = cells[idx('invite')]?.querySelector('a,button,input[type="button"],input[type="submit"]');
      const actionText = norm(mrbPtLabel(action?.textContent || action?.value));
      if (!visible(action) || !/^(go|ga)$/i.test(actionText)) return null;
      return { row, action, profit, type, owner };
    }
    return null;
  }

  function setInputValue(input, value) {
    if (!input) return false;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    if (setter) setter.call(input, String(value)); else input.value = String(value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    return norm(input.value) === norm(value);
  }

  function findLeaderForm() {
    const container = document.querySelector('#game_container.moduleSpots, #game_container, #game_container_wrapper') || document;
    const driver = container.querySelector('form#raidForm input[name="driver"], input[name="driver"]');
    const bullets = container.querySelector('form#raidForm input[name="bullets"], input[name="bullets"]');
    return { root: container, driver, bullets };
  }

  function fillLeaderForm() {
    const name = getDriverName();
    if (!name) return { ok: false, reason: 'Drivernaam ontbreekt.' };
    const form = findLeaderForm();
    if (!form.driver) return { ok: false, reason: 'Driver-veld niet gevonden.' };
    if (!form.bullets) return { ok: false, reason: 'Kogelveld niet gevonden.' };
    const driverOk = setInputValue(form.driver, name);
    const bulletsOk = setInputValue(form.bullets, '0');
    const verified = low(form.driver.value) === low(name) && parseInt(String(form.bullets.value || '0').replace(/\D/g, ''), 10) === 0;
    return { ok: driverOk && bulletsOk && verified, reason: verified ? '' : 'Ingevulde waarden konden niet worden bevestigd.', name };
  }

  function findCarSelect() { return [...document.querySelectorAll('select')].find(s => visible(s) && [...s.options].some(o => /damage|schade|\$/.test(norm(mrbPtText(mrbPtLabel(o.textContent)).replace(/\bdanos?\b/gi,'damage'))))) || null; }
  function isCarPlaceholder(option) {
    const value = low(option?.value || '');
    const label = low(mrbPtText(mrbPtLabel(option?.textContent || option?.label || '')));
    return !option || option.disabled || !value || /^(?:0|-1|-|none|null)$/.test(value) ||
      /kies|selecteer|choose|select|geen auto|no car|verwijder|remove|none yet/.test(label);
  }
  function chooseCar() {
    const select = findCarSelect(); if (!select) return { ok: false, reason: 'Auto-dropdown niet gevonden.' };
    const current = select.selectedOptions?.[0] || null;
    if (current && !isCarPlaceholder(current)) return { ok: true, label: norm(current.textContent) };
    const option = [...select.options].find(o => !isCarPlaceholder(o));
    if (!option) return { ok: false, reason: 'Geen beschikbare auto.' };
    select.value = option.value;
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
    return { ok: String(select.value) === String(option.value), label: norm(option.textContent) };
  }
  function findAcceptInvite() { return [...document.querySelectorAll('a,button,input[type="submit"],input[type="button"]')].find(el => visible(el) && /accepteer\s+uitnodiging|accept\s+invitation/.test(low(mrbPtLabel(el.textContent || el.value)))) || null; }
  function findStartUpdate() { return [...document.querySelectorAll('a,button,input[type="submit"],input[type="button"]')].find(el => visible(el) && /start\s*\/\s*update\s+overval|start\s*\/\s*update\s+raid|start overval|start raid/.test(low(mrbPtLabel(el.textContent || el.value)))) || null; }
  function readDetailValue(labels) {
    const wanted = labels.map(low);
    for (const row of document.querySelectorAll('tr')) {
      const cells = [...row.querySelectorAll(':scope > th, :scope > td')];
      if (cells.length < 2) continue;
      const label = low(mrbPtLabel(cells[0].textContent)).replace(/[:?]+$/, '');
      if (wanted.includes(label)) return norm(cells[1].textContent);
    }
    return '';
  }

  function activeDriverReady() {
    const driver = readDetailValue(['Huidige Bestuurder', 'Current Driver', 'Bestuurder', 'Driver']);
    const car = readDetailValue(['Auto', 'Car']);
    const driverReady = !!driver && !/^(?:none|none yet|geen|niemand|-|n\/?a)$/i.test(mrbPtLabel(driver));
    const carReady = !!car && !/^(?:none|none yet|no car|geen|nog geen|-|n\/?a)$/i.test(mrbPtLabel(car));
    return driverReady && carReady;
  }

  function goInformationForFreshTimers(reason) {
    if (!canNavigate()) return false;
    markNav();
    set(K.leaderGo, false);
    set(K.lastReadyCheck, 0);
    const ok = unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-finalize'}) === true;
    if (!ok) return false;
    setStatus('REFRESH_ALL_TIMERS', reason || 'Spot is afgerond; Mijn Account openen zodat alle timers opnieuw worden gelezen.');
    return true;
  }

  function spotCooldownKnown(){
    const at = timerAt();
    const st = String(state() || '').toUpperCase();
    return (at > Date.now() + 1000 && get(K.timerReady, false) !== true) || /^(?:COOLDOWN|COMPLETE_COOLDOWN|DRIVER_COOLDOWN)$/.test(st);
  }

  // TEST27G: na de EERSTE Start/Update kan de server al direct een cooldown tonen,
  // terwijl Omerta nog steeds de verplichte tweede Spot-doorgang nodig heeft.
  // Alleen deze verse, aantoonbare second-pass krijgt tijdelijk voorrang op cooldown.
  // Oude/stale second-pass state blijft door de gewone cooldown-guard geblokkeerd.
  function validFreshSecondPass(){
    const clicks = Number(get(K.startCount, 0) || 0);
    const pass = String(get(K.secondPass, '') || '');
    const clickedAt = Number(get(K.startClickedAt, 0) || 0);
    if (clicks !== 1 || !pass || !clickedAt) return false;

    const age = Date.now() - clickedAt;
    // Ruim genoeg voor de verplichte GroupCrimes -> Spot -> Start/Update route,
    // maar begrensd zodat een oude state nooit uren later cooldown kan doorbreken.
    return age >= 0 && age <= 120000;
  }

  function clearStaleSecondPassForCooldown(reason='cooldown bekend'){
    set(K.leaderGo, false);
    set(K.driverAccepted, false);
    set(K.driverAcceptedAt, 0);
    set(K.driverLastVerify, 0);
    set(K.startCount, 0);
    set(K.lastReadyCheck, 0);
    set(K.lastAction, 0);
    set(K.startClickedAt, 0);
    set(K.secondPass, '');
    set(K.spotOpenedAt, 0);
    setStatus('COOLDOWN', `Spot second-pass gestopt: ${reason}. Volledig passief tot verse server-timer.`);
  }

  function loadGroupCrimesForSecondPass(){
    // 5.8.45: een oude second-pass callback mag nooit een bekende cooldown doorbreken.
    if (spotCooldownKnown() && !validFreshSecondPass()) {
      clearStaleSecondPassForCooldown('bekende Spot-cooldown blokkeert GroupCrimes');
      return false;
    }
    if (!canNavigate()) return false;
    markNav();
    return unsafeWindow.mrbNavigate?.('/?module=GroupCrimes',{source:'spot-second-pass',sameRouteRecovery:true}) === true;
  }

  // De server toont na de eerste afronding soms nog één keer dezelfde Spot.
  // Daarom is de tweede klik geen lokale retry: de Leider verlaat het detail,
  // opent Groepsmisdaden -> Spot opnieuw en klikt daar pas opnieuw Start/Update.
  function handleExplicitSecondPass(){
    if (Number(get(K.startCount, 0) || 0) !== 1) return false;

    // 5.8.44: second-pass is uitsluitend geldig binnen een aantoonbaar actieve Spot-cyclus.
    // Een bekende cooldown is altijd sterker dan oude start/secondPass-state.
    if (spotCooldownKnown() && !validFreshSecondPass()) {
      clearStaleSecondPassForCooldown('cooldown was al bekend voordat second-pass kon starten');
      return true;
    }
    let pass = String(get(K.secondPass, '') || 'need_group');
    const lastClick = Number(get(K.startClickedAt, 0) || 0);
    const elapsed = lastClick ? Date.now() - lastClick : Infinity;

    if (elapsed < SECOND_PASS_SETTLE) {
      setStatus('SECOND_PASS_SETTLE', `Eerste Start/Update uitgevoerd. Server afronden; actieve Spot opnieuw openen over ongeveer ${Math.ceil((SECOND_PASS_SETTLE - elapsed) / 1000)} sec.`);
      return true;
    }

    if (pass === 'need_group') {
      if (loadGroupCrimesForSecondPass()) {
        set(K.secondPass, 'need_spot');
        setStatus('SECOND_PASS_OPEN_GROUP', 'Eerste Start/Update afgerond. Groepsmisdaden opnieuw geopend voor de verplichte tweede Spot-doorgang.');
      }
      return true;
    }

    if (pass === 'need_spot') {
      // A result shares the GroupCrimes route but is not the overview.
      if (isFinalResultPage()) {
        if (Date.now() - Number(get(K.lastNav, 0) || 0) >= 10000) loadGroupCrimesForSecondPass();
        setStatus('SECOND_PASS_WAIT_GROUP', 'Spot-uitkomst nog zichtbaar; wachten op echt Groepsmisdaden-overzicht.');
        return true;
      }
      // Het spel kan na het opnieuw openen van GroupCrimes direct het actieve
      // Overval Details-scherm tonen, zonder tussenliggende Spot-link. Dat is
      // juist de serverbug-pagina waarop de tweede Start/Update nodig is.
      if (isActiveSpotDetailsPage() && findStartUpdate()) {
        // TEST30N: op de verplichte tweede doorgang herhaalt Omerta niet altijd
        // Driver/Auto in het detail. startCount=1 + verse secondPass is hier al
        // het bewijs dat de eerste doorgang met gereed Driver/Auto is uitgevoerd.
        set(K.secondPass, 'reopened');
        setStatus('SECOND_PASS_DETAILS_READY', 'Actieve Spot is direct opnieuw geopend; verplichte tweede Start/Update wordt nu uitgevoerd.');
        return false;
      }
      if (!isGroupPage()) {
        loadGroupCrimesForSecondPass();
        return true;
      }
      const entry = findSpotEntry();
      if (entry && openSpot()) {
        set(K.secondPass, 'reopened');
        setStatus('SECOND_PASS_OPEN_SPOT', 'Spot Overval opnieuw geopend; tweede Start/Update wordt uitgevoerd zodra het actieve detail zichtbaar is.');
      } else {
        setStatus('SECOND_PASS_WAIT_SPOT', 'Groepsmisdaden geopend; wachten op de actieve Spot Overval-link.');
      }
      return true;
    }

    if (pass === 'reopened') {
      if (isFinalResultPage()) {
        set(K.secondPass, 'need_spot');
        return true;
      }
      if (isActiveSpotDetailsPage()) return false;
      if (isGroupPage()) {
        const entry = findSpotEntry();
        if (entry) openSpot();
      } else {
        loadGroupCrimesForSecondPass();
        set(K.secondPass, 'need_spot');
      }
      setStatus('SECOND_PASS_WAIT_DETAILS', 'Actieve Spot is opnieuw geopend; wachten op Start/Update overval.');
      return true;
    }

    set(K.secondPass, 'need_group');
    return true;
  }

  // Algemene GroupCrimes cleanup-guard. Deze draait vóór alle gewone Spot-states.
  // Alleen wanneer de server aantoonbaar een Driver én een echte auto toont,
  // krijgt Start/Update absolute voorrang. Dit voorkomt dat Heist of een oude
  // cooldown-state een half afgeronde Spot Overval laat staan.
  function handleMandatorySpotFinalize() {
    if (!isGroupPage() || !isActiveSpotDetailsPage()) return false;

    const clicks = Number(get(K.startCount, 0) || 0);
    const secondPassActive = clicks === 1 && validFreshSecondPass();
    // Eerste Start/Update blijft streng: Driver + echte auto moeten zichtbaar zijn.
    // Voor de tweede verplichte gamebug-doorgang is dat niet opnieuw vereist;
    // Omerta laat die gegevens na de eerste afronding niet altijd nogmaals zien.
    if (!secondPassActive && !activeDriverReady()) return false;

    const start = findStartUpdate();
    if (!start) return false;

    const clicksConfirmed = clicks;
    const lastClick = Number(get(K.startClickedAt, 0) || 0);
    const elapsed = lastClick ? Date.now() - lastClick : Infinity;

    if (clicksConfirmed < START_MAX_CLICKS) {
      if (!lastClick || elapsed >= START_RETRY) {
        if (clickOnce(start)) {
          const nextCount = clicksConfirmed + 1;
          set(K.startCount, nextCount);
          set(K.startClickedAt, Date.now());
          set(K.leaderGo, true);
          set(K.secondPass, nextCount === 1 ? 'need_group' : '');
          setStatus(
            nextCount === 1 ? 'SPOT_FINALIZE_CLICK_1' : 'SPOT_FINALIZE_CLICK_2',
            nextCount === 1
              ? 'Driver en auto zijn gereed. Eerste verplichte Start/Update-klik uitgevoerd; tweede controle volgt automatisch.'
              : 'Driver en auto zijn gereed. Tweede verplichte Start/Update-klik uitgevoerd; daarna worden alle timers opnieuw gelezen.'
          );
        } else {
          setStatus('SPOT_FINALIZE_CLICK_WAIT', 'Start/Update is verplicht, maar de korte klikbeveiliging is nog actief.');
        }
      } else {
        setStatus('SPOT_FINALIZE_BETWEEN_CLICKS', `Eerste Start/Update is uitgevoerd. Tweede verplichte klik volgt over ongeveer ${Math.ceil((START_RETRY - elapsed) / 1000)} sec.`);
      }
      return true;
    }

    // Na exact twee klikken nooit op GroupCrimes blijven hangen. De zichtbare
    // server-timers op Mijn Account worden opnieuw de enige bron van waarheid.
    if (elapsed >= START_FINALIZE_WAIT) {
      goInformationForFreshTimers('Twee verplichte Start/Update-klikken zijn uitgevoerd. Alle module-timers worden nu opnieuw gelezen.');
    } else {
      setStatus('SPOT_FINALIZE_SERVER_WAIT', `Twee Start/Update-klikken uitgevoerd. Server afronden; Mijn Account volgt over ongeveer ${Math.ceil((START_FINALIZE_WAIT - elapsed) / 1000)} sec.`);
    }
    return true;
  }

  function setStatus(s, d) {
    setState(s);
    // TEST20B: één Spot-cyclus houdt group ownership vanaf de eerste echte
    // invite/open/startfase tot COMPLETE/COOLDOWN/IDLE. Wacht/probe zonder
    // aantoonbare opdracht claimt de owner niet.
    try {
      const st=String(s||'').toUpperCase();

      // TEST27H:
      // Driver-probes zijn GEEN echte Spot-transactie. Tijdens DRIVER_GO_GROUP /
      // DRIVER_OPEN_SPOT / DRIVER_WAIT_INVITE / DRIVER_RECHECK_INVITE zoekt de
      // Driver alleen of er een uitnodiging bestaat. Zo'n probe mag Race of Heist
      // nooit blokkeren via de centrale group-owner.
      const passiveDriverProbe=/^(?:DRIVER_GO_GROUP|DRIVER_OPEN_SPOT|DRIVER_WAIT_INVITE|DRIVER_RECHECK_INVITE|DRIVER_TIMER_READY|DRIVER_WAIT_INVITE_PROBE|DRIVER_PASSIVE)$/.test(st);

      // Spot krijgt pas ownership zodra er werkelijk een Spot-opdracht bestaat:
      // Leider-flow na openen/invite, of Driver na echte acceptatie/auto-ready.
      const active=/^(?:GO_GROUP|OPEN_SPOT|WAIT_ACTIVE_DETAILS|INVITE_SENT|WAIT_DRIVER_READY|RECHECK_DRIVER_READY|RECHECK_DRIVER_READY_HOME|RECHECK_DRIVER_READY_GROUP|WAIT_START_CONTROL|WAIT_START_SETTLE|RECHECK_AFTER_START|WAIT_START_RECHECK_NAV|WAIT_START_BACKGROUND|RECOVER_GROUP|SECOND_PASS_|SPOT_FINALIZE_|SPOT_PAGE_SETTLE|DRIVER_TRAVEL|DRIVER_ACCEPT_CLICKED|DRIVER_READY)/.test(st);

      if(passiveDriverProbe) {
        unsafeWindow.mrbGroupTransaction?.release?.('spot','spot driver probe yield '+st.toLowerCase());
      } else if(active) {
        unsafeWindow.mrbGroupTransaction?.acquire?.('spot',st);
      }

      if(/^(?:IDLE|STOPPED|COOLDOWN|COMPLETE|COMPLETE_COOLDOWN|DRIVER_COOLDOWN|LOCAL_COOLDOWN|DRIVER_LOCAL_COOLDOWN|DRIVER_YIELD_HEIST|DRIVER_WAIT_LEADER|DRIVER_WAIT_SERVER|DRIVER_PASSIVE_READY|DRIVER_WAIT_CENTRAL_WAKE|DRIVER_PASSIVE_GROUP)$/.test(st)) {
        unsafeWindow.mrbGroupTransaction?.release?.('spot','spot '+st.toLowerCase());
      }
    } catch(_) {}
    if (statusEl) statusEl.textContent = s; if (detailEl) detailEl.textContent = d; if (familyLabel) familyLabel.textContent = `Eigen familie: ${family() || 'niet herkend'} (automatisch)`; renderMeta();
  }
  function renderMeta() {
    // Geen zichtbaar debugpaneel in de geïntegreerde MRB Gold-module.
  }

  // Explicit server cancellation is terminal, even during second-pass.
  function isSpotCancelledResult() {
    return /someone beat you to raiding this spot|raid will be automatically cancelled/i.test(pageText());
  }

  async function leaderTick() {
    if (isGroupPage() && isSpotCancelledResult()) {
      if (state() !== 'COMPLETE') resetFlow(false);
      setStatus('COMPLETE', 'Spot Overval door server geannuleerd. Terug naar Mijn Account voor actuele timer.');
      if (canNavigate()) {
        markNav();
        unsafeWindow.mrbNavigate?.('/information.php', {source:'spot-cancel-result', yield:true});
      }
      return;
    }

    // 5.8.44: servercooldown controleren VOOR enige second-pass/recovery-navigatie.
    // Dit voorkomt precies de GroupCrimes -> Mijn Account -> GroupCrimes lus van een stale secondPass.
    const freshSecondPass = validFreshSecondPass();

    if (isInfoPage()) {
      const freshTimer = readSpotTimer();
      if (freshTimer?.found) {
        syncSpotTimer(freshTimer);
        // ROOT CAUSE: een oude lokale COOLDOWN-state mocht voorheen de verse
        // serverwaarde "Nu" alsnog blokkeren via spotCooldownKnown().
        // Mijn Account is hier de bron van waarheid: Nu wist de stale cooldown
        // voordat de generieke cooldownguard hieronder wordt beoordeeld.
        if (freshTimer.ready) {
          clearStaleCooldown();
          set(K.timerReady, true);
        } else if (!freshSecondPass && hardStopSpotCooldown(freshTimer.raw, 'Mijn Account pre-second-pass')) return;
      }
    }
    if (isGroupPage()) {
      const freshGroupCooldown = readGroupSpotCooldown();
      if (freshGroupCooldown && !freshSecondPass && hardStopSpotCooldown(freshGroupCooldown, 'Groepsmisdaden pre-second-pass')) return;
    }
    if (spotCooldownKnown() && !freshSecondPass) {
      clearStaleSecondPassForCooldown('lokale/servercooldown al bekend bij LeaderTick');
      return;
    }

    if (handleExplicitSecondPass()) return;

    // Altijd een half afgeronde Spot Overval opruimen. Dit geldt ook wanneer
    // Groepsmisdaden door Heist of een andere module werd geopend.
    if (handleMandatorySpotFinalize()) return;

    if (spotPageSettling()) {
      const remaining = Math.max(0, SPOT_PAGE_SETTLE - (Date.now() - Number(get(K.spotOpenedAt, 0) || 0)));
      setStatus('SPOT_PAGE_SETTLE', `Spot-pagina wordt opgebouwd; geen nieuwe navigatie gedurende ongeveer ${Math.ceil(remaining / 1000)} sec.`);
      return;
    }

    if (isFinalResultPage()) {
      // TEST29X: door de bekende gamebug is de EERSTE uitslag nog niet definitief.
      // Een actieve Leider-cyclus met minder dan twee geregistreerde Start/Update-klikken
      // wordt altijd hersteld naar exact startCount=1. Zo kan de eerste uitslag nooit
      // per ongeluk COMPLETE worden voordat de verplichte tweede doorgang is uitgevoerd.
      let resultClicks = Number(get(K.startCount, 0) || 0);
      const activeLeaderCycle = !!get(K.leaderGo, false) || /^(?:INVITE_SENT|WAIT_DRIVER_READY|RECHECK_DRIVER_READY|RECHECK_DRIVER_READY_HOME|RECHECK_DRIVER_READY_GROUP|WAIT_START_CONTROL|SPOT_FINALIZE|SECOND_PASS)/i.test(state());
      if (resultClicks < 2 && activeLeaderCycle) {
        if (resultClicks !== 1) {
          resultClicks = 1;
          set(K.startCount, 1);
          if (!Number(get(K.startClickedAt, 0) || 0)) set(K.startClickedAt, Date.now() - SECOND_PASS_SETTLE);
        }
        if (!get(K.secondPass, '')) set(K.secondPass, 'need_group');
        set(K.leaderGo, true);
        const lastClick = Number(get(K.startClickedAt, 0) || 0);
        const elapsed = lastClick ? Date.now() - lastClick : Infinity;
        if (elapsed < SECOND_PASS_SETTLE) {
          setStatus('SECOND_PASS_RESULT_SETTLE', `Eerste Spot-uitkomst ontvangen; verplichte tweede doorgang start over ongeveer ${Math.ceil((SECOND_PASS_SETTLE - elapsed) / 1000)} sec.`);
        } else if (loadGroupCrimesForSecondPass()) {
          set(K.secondPass, 'need_spot');
          setStatus('SECOND_PASS_RESULT_TO_GROUP', 'Eerste Spot-uitkomst ontvangen; Groepsmisdaden opnieuw geopend voor verplichte tweede afronding.');
        } else {
          setStatus('SECOND_PASS_RESULT_NAV_WAIT', 'Eerste Spot-uitkomst ontvangen; tweede afronding wacht kort op navigatievrijgave.');
        }
        return;
      }
      setStatus('COMPLETE', 'Definitieve Spot Overval-uitkomst zichtbaar. Terug naar Mijn Account; daarna volledig passief tijdens cooldown.');
      set(K.timerReady, false);
      set(K.timerAt, 0);
      set(K.leaderGo, false);
      set(K.driverAccepted, false);
      set(K.secondPass, '');
      if (canNavigate()) {
        markNav();
        unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-result'});
      }
      return;
    }

    if (isActiveSpotDetailsPage()) {
      if (!activeDriverReady()) {
        const lastCheck = Number(get(K.lastReadyCheck, 0) || 0);
        const elapsed = Date.now() - lastCheck;
        if (elapsed >= DRIVER_READY_RECHECK && canNavigate()) {
          // TEST29Z: opnieuw naar exact dezelfde GroupCrimes-hash navigeren kan door
          // Omerta's SPA-router een no-op zijn. Daardoor bleef de Leader naar een
          // oude detailweergave kijken met "Auto: None Yet", ook nadat de Driver
          // elders al geaccepteerd en een auto gekozen had. Forceer daarom bewust
          // een twee-staps refresh: eerst Mijn Account, daarna terug naar GroupCrimes.
          set(K.lastReadyCheck, Date.now());
          setStatus('RECHECK_DRIVER_READY_HOME', 'Driver of auto is nog niet gereed. Mijn Account wordt kort geopend om de serverstatus echt te verversen; daarna direct terug naar Groepsmisdaden.');
          markNav();
          unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-driver-recheck-home'});
          return;
        }
        const remaining = Math.max(0, DRIVER_READY_RECHECK - elapsed);
        setStatus('WAIT_DRIVER_READY', `Uitnodiging is verstuurd. Driver of auto is nog niet gereed; nieuwe controle over ongeveer ${Math.ceil(remaining / 1000)} sec.`);
        return;
      }
      set(K.lastReadyCheck, 0);
      setStatus('WAIT_START_CONTROL', 'Driver en auto zijn gereed, maar Start/Update overval is niet zichtbaar. Wachten op serveropbouw.');
      return;
    }

    if (isSpotTargetPage()) {
      set(K.spotOpenedAt, 0);
      // Een opnieuw zichtbaar doel-/formulieroverzicht betekent dat een vorige cyclus is geannuleerd
      // of niet meer actief is. Wis daarom uitsluitend de tijdelijke Spot-cyclusgegevens.
      if ((get(K.leaderGo, false) || Number(get(K.startCount, 0) || 0) > 0) && !validFreshSecondPass()) {
        set(K.leaderGo, false); set(K.startCount, 0); set(K.lastReadyCheck, 0); set(K.lastAction, 0); set(K.startClickedAt, 0); set(K.secondPass, '');
      }
      // TEST29X: als dit target-overzicht tijdens de verplichte second-pass verschijnt,
      // mag hier nooit een nieuwe invite worden verstuurd. Hervat dezelfde raid via GroupCrimes.
      if (Number(get(K.startCount, 0) || 0) === 1) {
        if (!get(K.secondPass, '')) set(K.secondPass, 'need_group');
        set(K.leaderGo, true);
        if (loadGroupCrimesForSecondPass()) {
          set(K.secondPass, 'need_spot');
          setStatus('SECOND_PASS_TARGET_TO_GROUP', 'Target-overzicht verscheen tijdens second-pass; dezelfde Spot wordt opnieuw via Groepsmisdaden geopend.');
        } else {
          setStatus('SECOND_PASS_TARGET_NAV_WAIT', 'Second-pass actief; wachten op navigatievrijgave naar Groepsmisdaden.');
        }
        return;
      }

      const targetBeforeFill = bestTarget(); if (!targetBeforeFill) { setStatus('NO_TARGET', 'Geen winstgevend doel op Nu buiten de eigen familie gevonden.'); return; }
      const filled = fillLeaderForm(); if (!filled.ok) { setStatus('WAIT_FORM', filled.reason); return; }

      // TEST29Y: Omerta kan na input/change de tabel opnieuw renderen. Herpak
      // exact hetzelfde doel en gebruik daarna dezelfde native .click()-route als
      // de bewezen 29F-flow. Geen requestSubmit: de Go-knop kan eigen clicklogica hebben.
      const target = refindSameTarget(targetBeforeFill);
      if (!target || !target.action || !target.action.isConnected) {
        setStatus('WAIT_LIVE_GO', `Doel ${targetBeforeFill.type} wordt na formulieropbouw opnieuw opgezocht; wachten op de actuele Go-knop.`);
        return;
      }
      if (clickOnce(target.action)) {
        set(K.leaderGo, true);
        setStatus('INVITE_SENT', `Driver ${filled.name}, 0 kogels en doel ${target.type} via de actuele Go-knop geklikt.`);
      } else {
        setStatus('WAIT_GO', 'Formulier is gereed. Wachten tot de actuele Go-knop klikbaar is.');
      }
      return;
    }

    if (isSpotTargetPage() && !isDriverInvitePage() && !isDriverReadyPage()) {
      setStatus('DRIVER_WAIT_INVITE', 'Spot-pagina gecontroleerd maar geen Driver-uitnodiging gevonden. Terug naar Mijn Account; geen herhaalde GroupCrimes-loop.');
      set(K.spotOpenedAt,0);
      if (canNavigate()){ markNav(); try{ unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-driver-empty-probe'}); }catch(_){} }
      return;
    }
    if (isInfoPage()) {
      syncFamilyFromInfo();

      // TEST29Z: tweede helft van de Leader refresh. Een actieve Spot-uitnodiging
      // met startCount 0 is nog niet afgerond; gebruik Mijn Account hier alleen als
      // harde refresh-hop en ga daarna terug naar GroupCrimes om Driver + Auto opnieuw
      // uit de actuele serverweergave te lezen. Timerlogica mag deze pending raid niet
      // tussendoor resetten.
      if (role() === 'leader' && get(K.leaderGo, false) && Number(get(K.startCount, 0) || 0) === 0 &&
          /^(?:RECHECK_DRIVER_READY_HOME|RECHECK_DRIVER_READY_GROUP)$/i.test(state())) {
        if (canNavigate()) {
          setStatus('RECHECK_DRIVER_READY_GROUP', 'Serverstatus is ververst. Terug naar Groepsmisdaden om Driver en auto opnieuw te controleren.');
          markNav();
          unsafeWindow.mrbNavigate?.('/?module=GroupCrimes',{source:'spot-driver-recheck-group'});
        } else {
          setStatus('RECHECK_DRIVER_READY_HOME', 'Mijn Account is geladen; wachten op navigatievrijgave om Groepsmisdaden opnieuw te openen.');
        }
        return;
      }

      if (spotDriverYieldForHeist('Mijn Account')) return;
      const timer = readSpotTimer();
      if (!timer.found) { setStatus('WAIT_TIMER_READ', 'Spot Overval-timer nog niet gevonden op Mijn Account.'); return; }
      syncSpotTimer(timer);
      if (!timer.ready) {
        // TEST30N: na de eerste Start/Update kan de server al cooldown tonen,
        // terwijl de verplichte tweede Spot-doorgang nog moet plaatsvinden.
        // Een verse second-pass mag daarom niet door de gewone cooldown-cleanup
        // worden gewist. Alle andere cycli blijven servercooldown respecteren.
        if (validFreshSecondPass()) {
          if (loadGroupCrimesForSecondPass()) {
            set(K.secondPass, 'need_spot');
            setStatus('SECOND_PASS_COOLDOWN_TO_GROUP', 'Server toont al cooldown na de eerste doorgang; verplichte tweede Spot-doorgang wordt toch opnieuw geopend.');
          } else {
            setStatus('SECOND_PASS_COOLDOWN_NAV_WAIT', 'Tweede Spot-doorgang is nog verplicht; wachten op navigatievrijgave naar Groepsmisdaden.');
          }
          return;
        }
        hardStopSpotCooldown(timer.raw, 'Mijn Account');
        return;
      }

      // Cross-module voorrang wordt uitsluitend door de Unified Dispatcher bepaald.
      // Spot leest hier alleen zijn eigen server-timer en voert daarna zijn eigen flow uit.

      // FIX: de actuele timer is altijd de bron van waarheid. COOLDOWN wordt nooit blind hergebruikt.
      if (timer.ready) {
        clearStaleCooldown();
        set(K.timerReady, true);

        // Nadat Start/Update is aangeklikt, mag Spot andere modules niet voortdurend
        // terugtrekken naar Groepsmisdaden. Hercontroleer hoogstens eens per 35 seconden.
        const startClicks = Number(get(K.startCount, 0) || 0);
        const lastStartClick = Number(get(K.startClickedAt, 0) || 0);
        if (startClicks > 0 && lastStartClick) {
          const elapsed = Date.now() - lastStartClick;

          // TEST29D: na de EERSTE Start/Update is dit geen gewone achtergrond-
          // hercontrole maar de verplichte tweede Spot-doorgang. Laat deze nooit
          // 35 seconden wachten. De bestaande second-pass state-machine hierboven
          // bezit deze overgang en blijft binnen dezelfde Spot-timeout werken.
          if (startClicks === 1) {
            if (!get(K.secondPass, '')) set(K.secondPass, 'need_group');
            if (elapsed < SECOND_PASS_SETTLE) {
              setStatus('SECOND_PASS_SETTLE', `Eerste Start/Update uitgevoerd. Verplichte tweede Spot-doorgang start over ongeveer ${Math.ceil((SECOND_PASS_SETTLE - elapsed) / 1000)} sec.`);
              return;
            }
            if (loadGroupCrimesForSecondPass()) {
              set(K.secondPass, 'need_spot');
              setStatus('SECOND_PASS_OPEN_GROUP', 'Verplichte tweede Spot-doorgang gestart; Groepsmisdaden opnieuw geopend.');
            } else {
              setStatus('SECOND_PASS_NAV_WAIT', 'Verplichte tweede Spot-doorgang wacht kort op navigatievrijgave.');
            }
            return;
          }

          if (elapsed < START_BACKGROUND_RECHECK) {
            setStatus('WAIT_START_SETTLE', `Start/Update is verzonden. Andere modules zijn vrij; Spot controleert opnieuw over ongeveer ${Math.ceil((START_BACKGROUND_RECHECK - elapsed) / 1000)} sec.`);
            return;
          }
          if (navigateToGroup()) {
            set(K.startClickedAt, Date.now());
            setStatus('RECHECK_AFTER_START', 'Serverstatus na Start/Update wordt rustig opnieuw gecontroleerd.');
          } else {
            setStatus('WAIT_START_RECHECK_NAV', 'Wachten tot één rustige Spot-hercontrole mogelijk is.');
          }
          return;
        }

        if (navigateToGroup()) setStatus('GO_GROUP', 'Spot Overval staat op Nu; oude cooldown-state gewist en Groepsmisdaden geopend.');
        else setStatus('TIMER_READY', 'Spot Overval staat op Nu. Wachten tot de navigatiebeveiliging vrij is.');
        return;
      }

      if (Number(get(K.startCount, 0) || 0) >= START_MAX_CLICKS) {
        setStatus('COMPLETE_COOLDOWN', `Spot Overval afgerond. Cooldown: ${timer.raw}. Volledig passief.`);
        set(K.leaderGo, false); set(K.driverAccepted, false); set(K.driverAcceptedAt, 0); set(K.startCount, 0); set(K.lastReadyCheck, 0); set(K.startClickedAt, 0); set(K.secondPass, '');
      } else {
        setStatus('COOLDOWN', `Volgende Spot Overval: ${timer.raw}. Volledig passief.`);
      }
      return;
    }

    if (isGroupPage()) {
      const groupCooldown = readGroupSpotCooldown();
      if (groupCooldown && !validFreshSecondPass() && hardStopSpotCooldown(groupCooldown, 'Groepsmisdaden')) return;
      const entry = findSpotEntry();
      const _spotClicks = Number(get(K.startCount, 0) || 0);
      const _spotSecond = String(get(K.secondPass, '') || '');
      if (entry && _spotClicks === 1) {
        // TEST29X: na de eerste afronding is een opnieuw zichtbare Spot-link juist
        // de verplichte tweede gamebug-doorgang. Nooit als annulering/reset zien.
        set(K.leaderGo, true);
        if (!_spotSecond) set(K.secondPass, 'need_spot');
        if (openSpot()) {
          set(K.secondPass, 'reopened');
          setStatus('SECOND_PASS_OPEN_SPOT', 'Spot opnieuw geopend voor de verplichte tweede Start/Update.');
        } else {
          setStatus('SECOND_PASS_WAIT_SPOT', 'Verplichte tweede Spot-doorgang zichtbaar; wachten op korte actiebeveiliging.');
        }
        return;
      }
      if (entry && (get(K.leaderGo, false) || _spotClicks > 0)) {
        // Alleen buiten een geldige first-pass/second-pass cyclus geldt een opnieuw
        // zichtbare Spot-link als geannuleerde of verdwenen oude flow.
        set(K.leaderGo, false); set(K.startCount, 0); set(K.lastReadyCheck, 0); set(K.lastAction, 0); set(K.startClickedAt, 0); set(K.secondPass, '');
        setStatus('CANCELLED_RESET', 'Vorige Spot Overval is geannuleerd of verdwenen. Tijdelijke cyclus gewist; nieuwe Spot wordt opnieuw geopend.');
      }
      if (entry && openSpot()) setStatus('OPEN_SPOT', 'Spot Overval-link exact één keer geopend.');
      else if (get(K.leaderGo, false)) setStatus('WAIT_ACTIVE_DETAILS', 'Uitnodiging is verstuurd; Leider blijft op Groepsmisdaden wachten zonder naar Mijn Account te springen.');
      else setStatus('WAIT_SPOT_LINK', 'Wachten op zichtbare Spot Overval-link of actieve Spot-details.');
      return;
    }

    if (Number(get(K.startCount, 0) || 0) > 0) {
      // Start is al verzonden. Laat Crimes, Cars en andere modules hun pagina gebruiken;
      // Spot claimt de navigatie pas weer via de rustige hercontrole op Mijn Account.
      setStatus('WAIT_START_BACKGROUND', 'Start/Update is verzonden. Spot blijft op de achtergrond en blokkeert andere modules niet.');
    } else if (get(K.leaderGo, false)) {
      if (navigateToGroup()) setStatus('RECOVER_GROUP', 'Actieve Leider-flow hersteld via Groepsmisdaden.');
    } else if (timerReady()) {
      // Een lokale deadline die Nu bereikt is mag nooit zelfstandig GroupCrimes openen.
      // Eerst verse serverbevestiging op Mijn Account om stale ready-state te voorkomen.
      if (goInformationForFreshTimers('Lokale Spot-timer is verlopen; eerst verse serverbevestiging op Mijn Account voordat Groepsmisdaden mag openen.')) return;
      setStatus('WAIT_TIMER_VERIFY', 'Lokale Spot-timer is verlopen; wachten op verse Mijn Account-bevestiging.');
    } else if (timerAt() > Date.now()) {
      setStatus('LOCAL_COOLDOWN', `Spot telt lokaal af: ${localTimerText()}. Andere modules houden de pagina volledig vrij.`);
    } else if (/^(COOLDOWN|COMPLETE_COOLDOWN)$/i.test(state())) {
      // Een reeds gelezen servercooldown blijft passief. Zo trekt Spot tijdens
      // een bekende cooldown niet elke 30 seconden een andere module weg.
      setStatus(state(), 'Spot-cooldown is bekend; wachten tot een normale terugkeer naar Mijn Account de timer opnieuw bijwerkt.');
    } else {
      // Een actieve Spot-module mag nooit afhankelijk zijn van handmatige
      // navigatie. Open Mijn Account zelf; daar leest Spot eerst zijn eigen
      // timer en draagt dezelfde pagina vervolgens over aan Race/Crimes/Cars.
      if (goInformationForFreshTimers('Spot-timer is nog onbekend. Mijn Account wordt automatisch geopend om Spot, Crimes, Cars en Race opnieuw te synchroniseren.')) return;
      setStatus('WAIT_TIMER_NAV_GUARD', 'Spot-timer is onbekend; wachten tot de korte navigatiebeveiliging Mijn Account kan openen.');
    }
  }

  // Spot Driver: validate the invitation city before selecting any car.
  const spotTravelCities = {Detroit:0,Chicago:1,Palermo:2,'New York':3,'Las Vegas':4,Philadelphia:5,Baltimore:6,Corleone:7};
  let spotTravelTarget = '', spotTravelUntil = 0, spotTravelPromptAt = 0, spotTravelConfirmAt = 0;
  function spotCity(value) { return Object.keys(spotTravelCities).find(c => low(c) === low(mrbPtCity(value))) || ''; }
  function spotCurrentCity() {
    return spotCity(document.querySelector('.top-city-text a,.top-city-text,#cityName,.cityName')?.textContent);
  }
  function spotInviteCity() {
    const root = document.querySelector('#game_container, #game_container_wrapper, main');
    for (const row of root?.querySelectorAll('tr') || []) {
      const cells = row.querySelectorAll(':scope > th,:scope > td');
      if (cells.length >= 2 && /^(stad|city)\s*:?$/i.test(norm(mrbPtLabel(cells[0].textContent)))) {
        const city = spotCity(cells[1].textContent); if (city) return city;
      }
    }
    return '';
  }
  function clearSpotTravel() { spotTravelTarget=''; spotTravelUntil=0; spotTravelPromptAt=0; spotTravelConfirmAt=0; }
  function spotDriverTravel() {
    if (!spotTravelTarget) return false;
    const target = spotTravelTarget;
    if (Date.now() > spotTravelUntil) {
      clearSpotTravel();
      setStatus('DRIVER_PASSIVE_READY','Reis niet bevestigd; nieuwe uitnodigingscontrole via Mijn Account.');
      if (canNavigate()) { markNav(); unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-driver-travel-timeout'}); }
      return true;
    }
    if (spotCurrentCity() === target) {
      clearSpotTravel();
      setStatus('DRIVER_PASSIVE_READY',`Aangekomen in ${target}; uitnodiging opnieuw controleren.`);
      if (canNavigate()) { markNav(); unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-driver-travel-arrived'}); }
      return true;
    }
    setStatus('DRIVER_TRAVEL',`Driver reist eerst naar ${target}; auto-inzet geblokkeerd.`);
    const root=document.querySelector('#game_container, #game_container_wrapper, main');
    const onTravel=/moduletravel/i.test(String(root?.className||'')) || !!document.querySelector('#module_Travel,.moduleTravel');
    if (!onTravel) {
      if (canNavigate()) { markNav(); unsafeWindow.mrbNavigate?.('/?module=Travel',{source:'spot-driver-travel'}); }
      return true;
    }
    if (spotTravelConfirmAt) return true;
    const confirm=document.querySelector('.jqi button[name="jqi_state0_buttonTravel"][value="true"]');
    if (spotTravelPromptAt && visible(confirm) && !confirm.disabled) {
      if (clickOnce(confirm)) spotTravelConfirmAt=Date.now();
      return true;
    }
    if (spotTravelPromptAt || [...document.querySelectorAll('.jqi')].some(visible)) return true;
    const id=spotTravelCities[target];
    const link=root?.querySelector(`a[onclick^="onTravelData(${id})"]`);
    if (visible(link) && clickOnce(link)) spotTravelPromptAt=Date.now();
    return true;
  }

  async function driverTick() {
    if (spotDriverTravel()) return;
    if (spotPageSettling()) {
      const remaining = Math.max(0, SPOT_PAGE_SETTLE - (Date.now() - Number(get(K.spotOpenedAt, 0) || 0)));
      setStatus('DRIVER_SPOT_PAGE_SETTLE', `Spot-uitnodigingspagina wordt opgebouwd; Driver wacht ongeveer ${Math.ceil(remaining / 1000)} sec zonder opnieuw te navigeren.`);
      return;
    }
    if (isDriverReadyPage()) {
      set(K.driverAccepted, true);
      if (!Number(get(K.driverAcceptedAt, 0) || 0)) set(K.driverAcceptedAt, Date.now());
      set(K.driverLastVerify, Date.now());
      setStatus('DRIVER_READY', 'Driver heeft auto ingezet en wacht op de Leider. Een geannuleerde en opnieuw verstuurde uitnodiging wordt automatisch herkend.');
      return;
    }
    if (isDriverInvitePage()) {
      const target = spotInviteCity(), current = spotCurrentCity();
      if (!target || !current) {
        setStatus('DRIVER_WAIT_CITY','Stad niet betrouwbaar gelezen; geen auto inzetten.'); return;
      }
      if (target !== current) {
        spotTravelTarget=target; spotTravelUntil=Date.now()+45000;
        spotDriverTravel(); return;
      }
      const accept = findAcceptInvite();
      const accepted = get(K.driverAccepted, false) === true;
      const acceptedAt = Number(get(K.driverAcceptedAt, 0) || 0);

      // Na annuleren verschijnt opnieuw een echte Accepteer-knop. Pas na 12 seconden mag dit
      // als nieuwe uitnodiging gelden, zodat een trage serverreactie nooit een dubbele klik geeft.
      if (accepted && accept && acceptedAt && Date.now() - acceptedAt > 12000) {
        set(K.driverAccepted, false); set(K.driverAcceptedAt, 0); set(K.driverLastVerify, 0); set(K.lastAction, 0);
      }

      if (get(K.driverAccepted, false)) {
        setStatus('DRIVER_WAIT_SERVER', 'Auto en uitnodiging zijn al verzonden. De dropdown wordt niet opnieuw gewijzigd.');
        return;
      }

      const car = chooseCar(); if (!car.ok) { setStatus('WAIT_CAR', car.reason); return; }
      if (!accept) { setStatus('WAIT_ACCEPT', 'Auto gekozen, maar Accepteer Uitnodiging niet gevonden.'); return; }
      if (clickOnce(accept)) {
        set(K.driverAccepted, true); set(K.driverAcceptedAt, Date.now()); set(K.driverLastVerify, Date.now());
        setStatus('DRIVER_ACCEPT_CLICKED', `Auto gekozen: ${car.label}. Uitnodiging exact één keer geaccepteerd.`);
      }
      return;
    }
    if (isInfoPage()) {
      syncFamilyFromInfo();
      const timer = readSpotTimer();
      if (!timer.found) { setStatus('DRIVER_WAIT_TIMER_READ', 'Spot Overval-timer nog niet gevonden.'); return; }
      syncSpotTimer(timer);
      if (!timer.ready) {
        hardStopSpotCooldown(timer.raw, 'Mijn Account Driver');
        return;
      }
      if (get(K.driverAccepted, false)) {
        if (!timer.ready) {
          set(K.driverAccepted, false); set(K.driverAcceptedAt, 0); set(K.driverLastVerify, 0); set(K.lastAction, 0);
          setStatus('DRIVER_COOLDOWN', `Spot Overval is voorbij. Cooldown: ${timer.raw || '-'}. Driver-opdracht gewist.`);
        } else if (hasDriverCentralProbe() && spotDriverProbeAllowed() && canNavigate()) {
          // TEST30B: na auto-inzet mag uitsluitend een centraal toegekende beurt
          // nog één GroupCrimes-verificatie doen. Geen lokale recheck-loop meer.
          if (consumeDriverCentralProbe()) {
            set(K.driverLastVerify, Date.now());
            markSpotDriverProbe();
            if (navigateToGroup()) setStatus('DRIVER_RECHECK_INVITE', 'Centrale groepsbeurt: één korte controle op annulering/nieuwe Spot-uitnodiging.');
            else setStatus('DRIVER_WAIT_LEADER', 'Auto is ingezet; centrale controle wacht op vrije navigatie.');
          }
        } else {
          setStatus('DRIVER_WAIT_LEADER', 'Auto is ingezet. Driver wacht passief; Race/Crimes/Cars en de centrale groepscyclus blijven vrij.');
        }
        return;
      }
      if (timer.ready) {
        clearStaleCooldown(); set(K.timerReady, true);
        // TEST29C: Spot=Nu is alleen runnable-informatie. Navigeren gebeurt pas
        // nadat de centrale dispatcher expliciet één probe-permit heeft gegeven.
        if (!hasDriverCentralProbe()) {
          setStatus('DRIVER_PASSIVE_READY', 'Spot staat op Nu; Driver wacht passief op centrale dispatcher-prioriteit.');
          return;
        }
        if (!spotDriverProbeAllowed()) {
          const left=Math.max(1,Math.ceil((DRIVER_INVITE_PROBE_MS-(Date.now()-Number(get(K.driverProbeAt,0)||0)))/1000));
          setStatus('DRIVER_WAIT_INVITE_PROBE', `Centrale Spot-wake ontvangen, maar vorige lege probe is nog vers. Nieuwe probe over ongeveer ${left}s.`);
          return;
        }
        if (!consumeDriverCentralProbe()) {
          setStatus('DRIVER_PASSIVE_READY', 'Spot staat op Nu; centrale probe-permit is verlopen.');
          return;
        }
        markSpotDriverProbe();
        if (navigateToGroup()) setStatus('DRIVER_GO_GROUP', 'Centrale dispatcher gaf Spot Driver één invite-probe; Groepsmisdaden geopend.');
        else setStatus('DRIVER_TIMER_READY', 'Centrale Spot-probe wacht op vrije navigatie; geen zelfstandige retry.');
        return;
      }
      setStatus('DRIVER_COOLDOWN', `Geen actieve Driver-opdracht. Spot-timer: ${timer.raw || '-'}. Passief.`); return;
    }
    if (isGroupPage()) {
      if (spotDriverYieldForHeist('Groepsmisdaden')) return;
      // TEST29C: alleen een centraal vrijgegeven passieve probe mag op de gedeelde
      // Groepsmisdaden-pagina naar een Spot-uitnodiging zoeken/openen.
      const centralProbe = String(state()||'').toUpperCase()==='DRIVER_GO_GROUP' || Number(get(K.driverProbeAt,0)||0)>0;
      if (!centralProbe) {
        setStatus('DRIVER_PASSIVE_GROUP','Geen centrale Spot-probe actief; Driver laat Groepsmisdaden vrij voor Race/Heist en keert terug naar Mijn Account.');
        if (canNavigate()){ markNav(); try{ unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-driver-passive-group-yield'}); }catch(_){} }
        return;
      }
      if (openDriverInviteSpot()) setStatus('DRIVER_OPEN_SPOT', 'Expliciete Spot-uitnodiging gevonden; Driver opent uitsluitend deze uitnodiging.');
      else {
        setStatus('DRIVER_WAIT_INVITE', 'Geen expliciete Spot-uitnodiging zichtbaar. Probe afgerond; Driver keert terug naar Mijn Account en wacht op nieuwe centrale wake.');
        if (canNavigate()){ markNav(); try{ unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-driver-no-explicit-invite'}); }catch(_){} }
      }
      return;
    }
    if (get(K.driverAccepted, false)) { setStatus('DRIVER_WAIT_LEADER', 'Auto is ingezet. Driver blijft passief wachten en navigeert niet opnieuw.'); return; }
    if (timerReady()) {
      set(K.timerReady, true);
      if (spotDriverYieldForHeist('lokale Spot-wachtfase')) return;
      // TEST29C: een lokale ready-state mag nooit meer zelfstandig navigeren.
      // Eerst terug naar Mijn Account voor verse serverstatus; dispatcher beslist daarna.
      if (!isInfoPage()) {
        if (canNavigate()){ markNav(); try{ unsafeWindow.mrbNavigate?.('/information.php',{source:'spot-driver-central-verify'}); }catch(_){} }
        setStatus('DRIVER_WAIT_CENTRAL_WAKE','Spot lijkt lokaal gereed; Driver wacht op verse Mijn Account-status en centrale dispatcher-wake.');
      } else {
        setStatus('DRIVER_PASSIVE_READY','Spot staat op Nu; Driver wacht passief op centrale dispatcher-prioriteit.');
      }
    }
    else if (timerAt() > Date.now()) setStatus('DRIVER_LOCAL_COOLDOWN', `Driver wacht passief; lokaal onthouden Spot-timer: ${localTimerText()}.`);
    else setStatus('DRIVER_PASSIVE', 'Driver wacht passief; eerst Mijn Account openen om timer te bevestigen.');
  }

  async function tick() {
    if (!enabled() || busy) return;
    const sessionBatch = unsafeWindow.mrbHeistSessionBatch;
    if (sessionBatch?.managed?.() === true && sessionBatch?.allows?.('spot') !== true) {
      setStatus('SESSION_WAIT', 'Sessie Manager: Spot Overval wacht op Race of Heist.');
      schedule(1000);
      return;
    }
    if (unsafeWindow.mrbManualControl?.isPaused?.()) {
      const seconds = Math.max(1, Math.ceil((unsafeWindow.mrbManualControl.remaining?.() || 0) / 1000));
      setStatus('MANUAL_PAUSE', `Handmatige bediening actief. Spot hervat automatisch over ongeveer ${seconds} sec.`);
      schedule(Math.min(1000, Math.max(250, unsafeWindow.mrbManualControl.remaining?.() || 1000)));
      return;
    }
    busy = true;
    try {
      if (role() === 'leader') await leaderTick();
      else await driverTick();
    } catch (err) {
      setStatus('ERROR', err && err.message ? err.message : String(err));
      console.error('[MRB Spot COM-style]', err);
    } finally {
      busy = false;
      schedule(nextDelay());
    }
  }

  function makePanel() {
    panel = addBlock(`
      <h4>Spot Overval</h4>
      <div class="gm-row" style="gap:9px;">
        <label><input type="radio" name="mrbSpotRoleIntegrated" value="leader"> Leider</label>
        <label><input type="radio" name="mrbSpotRoleIntegrated" value="driver"> Driver</label>
      </div>
      <div id="mrbSpotFamilyAutoIntegrated" style="font-size:11px;line-height:1.35;margin-top:6px;opacity:.9;">Eigen familie: niet herkend (automatisch)</div>
      <div class="gm-row" style="margin-top:7px;gap:8px;align-items:center;">
        <button id="mrbSpotToggleIntegrated" class="gm-btn"></button>
        <span id="mrbSpotStatusIntegrated" class="gm-status" style="margin:0;"></span>
      </div>
      <div id="mrbSpotDetailIntegrated" style="font-size:11px;line-height:1.35;margin-top:5px;"></div>
    `, '03-spot-overval');

    statusEl = panel.querySelector('#mrbSpotStatusIntegrated');
    detailEl = panel.querySelector('#mrbSpotDetailIntegrated');
    toggleBtn = panel.querySelector('#mrbSpotToggleIntegrated');
    familyLabel = panel.querySelector('#mrbSpotFamilyAutoIntegrated');
    roleLeader = panel.querySelector('input[value="leader"]');
    roleDriver = panel.querySelector('input[value="driver"]');
    if (familyLabel) familyLabel.textContent = `Eigen familie: ${family() || 'niet herkend'} (automatisch)`;
    roleLeader.checked = role() === 'leader';
    roleDriver.checked = role() === 'driver';

    panel.querySelectorAll('input[name="mrbSpotRoleIntegrated"]').forEach(r => r.addEventListener('change', () => {
      if (!r.checked) return;
      set(K.role, r.value);
      resetFlow(true);
      setStatus('IDLE', `Rol gewijzigd naar ${r.value === 'leader' ? 'Leider' : 'Driver'}.`);
      if (enabled()) { clearLoop(); schedule(200); }
    }));
    function setEnabled(on) {
      const wanted=on===true;
      if(enabled()===wanted){renderToggle();return;}
      set(K.enabled, wanted);
      if (wanted) {
        resetFlow(true);
        setStatus('IDLE', `${role() === 'leader' ? 'Leider' : 'Driver'} gestart.`);
        clearLoop(); schedule(150);
      } else {
        clearLoop();
        setStatus('STOPPED', 'Module gestopt.');
      }
      renderToggle();
    }
    toggleBtn.addEventListener('click', () => setEnabled(!enabled()));
    unsafeWindow.mrbSpotSessionSetEnabled=setEnabled;
    renderToggle();
    setStatus(enabled() ? state() : 'STOPPED', enabled() ? 'Spot Overval actief.' : 'Module gestopt.');
  }

  function renderToggle() {
    if (!toggleBtn) return;
    toggleBtn.textContent = enabled() ? 'Stop' : 'Start';
  }

  // Eenmalige migratie: behoud oude aan/uit- en rolkeuze, maar verwijder alle
  // oude Spot-runtimegegevens zodat de vervangen core niet kan hervatten.
  const MIGRATION_KEY = 'mrb_spot_com_style_integrated_570';
  if (!get(MIGRATION_KEY, false)) {
    if (get(K.enabled, null) === null) set(K.enabled, !!GM_Get('mrb_spot_raid_on_v2', false));
    if (get(K.role, null) === null) set(K.role, String(GM_Get('mrb_spot_raid_role_v2', 'leader')) === 'driver' ? 'driver' : 'leader');
    [
      'mrb_spot_raid_state_v3','mrb_spot_raid_next_v3','mrb_spot_raid_last_action_v3',
      'mrb_spot_raid_invited_v3','mrb_spot_raid_driver_meta_v3','mrb_spot_raid_invite_meta_v3',
      'mrb_spot_raid_start_meta_v3','mrb_spot_raid_state_since_v3','mrb_spot_raid_retries_v3',
      'mrb_spot_raid_last_error_v3','mrb_spot_raid_cycle_v3'
    ].forEach(k => GM_Set(k, ''));
    resetFlow(false);
    set(MIGRATION_KEY, true);
  }

  makePanel();
  unsafeWindow.mrbSpotRaidCoreV3 = {
    version: '5.8.26-com-style-exact-family-exclusion',
    step: () => false,
    wake: () => {
      if (!enabled()) return false;
      try { if (unsafeWindow.mrbGroupTransaction?.blocked?.('spot')) return false; } catch(_) {}
      // TEST29C: bij Driver betekent wake exact één centrale invite-probe-permit.
      if (role() === 'driver') grantDriverCentralProbe();
      set(K.lastAction, 0); set(K.lastNav, 0); clearLoop(); schedule(150); return true;
    },
    setEnabled: on => unsafeWindow.mrbSpotSessionSetEnabled?.(on===true),
    getState: () => ({
      enabled: enabled(), role: role(), state: state(), nextAt: timerAt(),
      driverCentralProbePermit: hasDriverCentralProbe(),
      startCount: Number(get(K.startCount, 0) || 0),
      secondPass: String(get(K.secondPass, '') || ''),
      startClickedAt: Number(get(K.startClickedAt, 0) || 0),
      secondPassFresh: validFreshSecondPass()
    })
  };
  unsafeWindow.mrbV9SpotRaid = unsafeWindow.mrbSpotRaidCoreV3;
  if (enabled()) schedule(150);

  })();

  const rdelay=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;


  // ---------- MRB variabele actie-timer ----------
  // Centrale timer voor automatische klik-/submit-acties.
  // Standaard: 2 t/m 5 seconden. Aanpasbaar via het Timer-blok in het menu.
  const MRB_DELAY_MIN_KEY = 'mrb_delay_min_sec';
  const MRB_DELAY_MAX_KEY = 'mrb_delay_max_sec';

  function mrbDelayMinSec(){
    const v = Number(GM_Get(MRB_DELAY_MIN_KEY, 2));
    return Number.isFinite(v) ? Math.max(0, Math.min(60, v)) : 2;
  }

  function mrbDelayMaxSec(){
    const min = mrbDelayMinSec();
    const v = Number(GM_Get(MRB_DELAY_MAX_KEY, 5));
    const max = Number.isFinite(v) ? Math.max(0, Math.min(120, v)) : 5;
    return Math.max(min, max);
  }

  function mrbVarDelayMs(){
    const minMs = Math.round(mrbDelayMinSec() * 1000);
    const maxMs = Math.round(mrbDelayMaxSec() * 1000);
    return minMs + Math.floor(Math.random() * (maxMs - minMs + 1));
  }

  unsafeWindow.mrbVarDelayMs = mrbVarDelayMs;
  unsafeWindow.mrbDelayMinSec = mrbDelayMinSec;
  unsafeWindow.mrbDelayMaxSec = mrbDelayMaxSec;


// =====================================================================
// MRB MENU CLICK STABILIZER
// Maakt Start/Stop-knoppen en inklap-pijltjes responsiever.
// Voorkomt dat menu-drag/reorder/collapse elkaar bij een klik dwarszitten.

// Detectives: Bulk (ALWAYS ON) — originele werking + input newline/comma + sets(1..5)
// =====================================================================
(function DetectivesBulkAlwaysOn_original(){
  // voorkom dubbele bind, maar laat re-inject toe als het element weg is
  if (unsafeWindow.__DB_ORIG_BOUND__) return;
  unsafeWindow.__DB_ORIG_BOUND__ = true;

  let uiInjected = false;

  const sleep = (ms)=>new Promise(r=>mrbSetTimeout(r,ms));

  function waitForElement(selector, timeout = 10000) {
    return new Promise((resolve, reject) => {
      const step=100; let t=0;
      const it=mrbSetInterval(()=>{
        const el=document.querySelector(selector);
        if (el){ mrbClearInterval(it); resolve(el); }
        else if ((t+=step)>=timeout){ mrbClearInterval(it); reject(new Error("Element niet gevonden: "+selector)); }
      }, step);
    });
  }

  function parseTargets(raw){
    // ✅ accepteert zowel:
    // - Naam1, Naam2, Naam3,
    // - Naam1\nNaam2\nNaam3
    // - of mixed
    return String(raw || '')
      .split(/,|\r?\n/g)
      .map(s => s.trim())
      .filter(Boolean);
  }

  async function injectUI(){
    const form   = document.querySelector('#detectives-search-div');
    const parent = document.querySelector('#detectivesMain');
    if (!form || !parent) return;

    // als de box al bestaat, markeer injected en klaar
    if (parent.querySelector('#bulkDetectivesBox')) { uiInjected = true; return; }

    uiInjected = true;
    const box = document.createElement('div');
    box.id = 'bulkDetectivesBox';
    box.innerHTML = `
      <hr><h3>🔍 Bulk Detective Search</h3>

      <textarea id="bulkTargets" rows="6" cols="60"
        placeholder="Kommagescheiden of onder elkaar. Voorbeeld:
Naam1, Naam2, Naam3, of
Naam1
Naam2
Naam3"></textarea><br><br>

      <label>Detectives per stad:</label> <input type="number" id="bulkDetectives" value="100"><br><br>

      <label>Uren:</label>
      <select id="bulkHours">
        <option selected>1</option><option>2</option><option>3</option><option>4</option><option>5</option>
      </select><br><br>

      <label>Sets:</label>
      <select id="bulkSets">
        <option selected>1</option><option>2</option><option>3</option><option>4</option><option>5</option>
      </select><br><br>

      <label>Steden:</label><br>
      <label><input type="checkbox" class="bulkCity" value="Detroit"> Detroit</label>
      <label><input type="checkbox" class="bulkCity" value="Baltimore"> Baltimore</label>
      <label><input type="checkbox" class="bulkCity" value="Chicago"> Chicago</label>
      <label><input type="checkbox" class="bulkCity" value="Palermo"> Palermo</label>
      <label><input type="checkbox" class="bulkCity" value="New York"> New York</label>
      <label><input type="checkbox" class="bulkCity" value="Las Vegas"> Las Vegas</label>
      <label><input type="checkbox" class="bulkCity" value="Philadelphia"> Philadelphia</label>
      <label><input type="checkbox" class="bulkCity" value="Corleone"> Corleone</label><br><br>

      <button id="startBulkSearch">🚀 Start Zoekactie</button>
      <div id="bulkStatus" style="margin-top:10px;color:lime;"></div><hr>
    `;
    parent.appendChild(box);

    document.querySelector('#startBulkSearch').addEventListener('click', async ()=>{
      const targetsRaw = document.querySelector('#bulkTargets').value;
      const detectives = parseInt(document.querySelector('#bulkDetectives').value, 10);
      const hours      = parseInt(document.querySelector('#bulkHours').value, 10);
      const sets       = parseInt(document.querySelector('#bulkSets').value, 10);
      const cities     = [...document.querySelectorAll('.bulkCity:checked')].map(cb=>cb.value);
      const statusDiv  = document.querySelector('#bulkStatus');

      const targets = parseTargets(targetsRaw);

      if (!targets.length || !cities.length){
        alert('⚠️ Voer minimaal 1 doelwit en 1 stad in.');
        return;
      }

      const totalRuns = targets.length * sets;
      let doneRuns = 0;

      statusDiv.textContent = `Start zoeken: ${targets.length} targets × ${sets} sets = ${totalRuns} acties...`;

      for (let i=0;i<targets.length;i++){
        for (let s=1;s<=sets;s++){
          await submitSearch(targets[i], cities, detectives, hours);

          doneRuns++;
          statusDiv.textContent =
            `Zoekactie '${targets[i]}' — set ${s}/${sets} voltooid • ${doneRuns}/${totalRuns} acties (target ${i+1}/${targets.length})`;

          await sleep(1000); // *** originele pauze tussen targets (nu tussen elke run)
        }
      }

      statusDiv.textContent = `✅ Klaar: ${totalRuns} acties uitgevoerd (${targets.length} targets × ${sets} sets).`;
    });
  }

  // *** originele flow & timings ***
  async function submitSearch(target, cities, detectives, hours){
    const form  = document.querySelector('#detectives-search-div');
    const input = form?.querySelector('input[name="target"]');
    if (!form || !input) return;

    input.value = target;

    await new Promise(r=>mrbSetTimeout(r,500));                         // (1) oorspronkelijke 500ms
    form.querySelector('input[type="submit"]').click();

    await new Promise(r=>mrbSetTimeout(r,1000));                        // (2) oorspronkelijke 1000ms
    await waitForElement('.jqi .jqiform').catch(()=>{});
    await new Promise(r=>mrbSetTimeout(r,1000));                        // (3) oorspronkelijke 1000ms

    const rows = document.querySelectorAll('.jqi .jqiform table tbody tr');
    for (let i=0;i<rows.length;i++){
      const row=rows[i];
      const cityCell=row.querySelector('.city-td');
      const det=row.querySelector('.detectives-td input');
      const sel=row.querySelector('.hours-td select');
      if (!cityCell||!det||!sel) continue;

      const city=mrbPtCity(cityCell.innerText.trim());
      if (cities.includes(city)){
        det.value=detectives;
        sel.value=hours;
      } else {
        det.value=0;
      }

      await new Promise(r=>mrbSetTimeout(r,300));                       // (4) oorspronkelijke 300ms per rij
    }

    const hireBtn=document.querySelector('.jqi .jqiform button[name="jqi_form_buttonHire"]');
    if (hireBtn) hireBtn.click(); else return;

    await waitForElement('.jqi .jqistate[data-jqi-name="Hired"]').catch(()=>{});
    await new Promise(r=>mrbSetTimeout(r,1000));                        // (5) oorspronkelijke 1000ms

    const okBtn=document.querySelector('.jqi .jqistate[data-jqi-name="Hired"] button[name="jqi_Hired_buttonOK"]');
    if (okBtn) okBtn.click();

    await new Promise(r=>mrbSetTimeout(r,1000));                        // (6) oorspronkelijke 1000ms
  }

  // persistente (re)injectie zoals origineel bedoeld, maar zonder herlaad nodig
  // CPU-hotfix: niet meer bij iedere wijziging de volledige pagina doorzoeken.
  let injectScheduled = false;
  const scheduleInject = () => {
    if (injectScheduled) return;
    injectScheduled = true;
    mrbSetTimeout(() => { injectScheduled = false; injectUI(); }, 250);
  };
  const mo = new MRBPerfMutationObserver(mutations=>{
    for (const m of mutations) {
      for (const node of m.addedNodes || []) {
        if (node.nodeType !== 1) continue;
        if (node.id === 'detectivesMain' || node.id === 'detectives-search-div' ||
            node.querySelector?.('#detectivesMain, #detectives-search-div')) {
          scheduleInject();
          return;
        }
      }
    }
  });
  const detectiveRoot = document.querySelector('#game_container') || document.body;
  if (detectiveRoot) mo.observe(detectiveRoot,{childList:true,subtree:true});

  // eerste poging
  injectUI();
})();


// =====================================================================
// TRAVEL — Enter focus (altijd actief, geen menu/geen toggle)
// =====================================================================
;(function TravelEnterFocusHidden(){
  // Guard tegen dubbel initialiseren
  if (unsafeWindow.__gm_travelEnterFocusInit) return;
  unsafeWindow.__gm_travelEnterFocusInit = true;

  const BTN_SELECTOR = 'button.jqibutton[name="jqi_state0_buttonTravel"]';

  // Helpers
  const isTyping = (el) =>
    el &&
    (el.tagName === 'INPUT' ||
     el.tagName === 'TEXTAREA' ||
     el.tagName === 'SELECT' ||
     el.isContentEditable);

  const isVisible = (el) => !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));

  const findBtn = () => {
    const btn = document.querySelector(BTN_SELECTOR);
    return (btn && isVisible(btn) && !btn.disabled) ? btn : null;
  };

  const focusBtn = (btn) => {
    if (!btn) return;
    if (isTyping(document.activeElement)) return; // steel geen focus als gebruiker typt
    if (!btn.hasAttribute('tabindex')) btn.setAttribute('tabindex','0');
    if (document.activeElement !== btn) {
      try { btn.focus({ preventScroll: true }); } catch { btn.focus(); }
    }
  };

  // Enter -> klik, alleen als gebruiker niet typt
  const onKeyDown = (e) => {
    if (e.key !== 'Enter') return;
    if (isTyping(e.target)) return;
    const btn = findBtn();
    if (btn) {
      e.preventDefault();
      btn.click();
    }
  };

  // Start (observeer DOM voor modals/overlays)
  let mo = null;
  const start = () => {
    // 1) Probeer direct te focussen als knop er al is
    focusBtn(findBtn());

    // 2) Observeer latere injecties
    let focusScheduled = false;
    mo = new MRBPerfMutationObserver((mutations) => {
      if (focusScheduled) return;
      let relevant = false;
      for (const m of mutations) {
        for (const node of m.addedNodes || []) {
          if (node.nodeType !== 1) continue;
          if (node.matches?.(BTN_SELECTOR) || node.querySelector?.(BTN_SELECTOR)) { relevant = true; break; }
        }
        if (relevant) break;
      }
      if (!relevant) return;
      focusScheduled = true;
      requestAnimationFrame(() => { focusScheduled = false; focusBtn(findBtn()); });
    });
    const travelRoot = document.querySelector('#game_container') || document.body;
    if (travelRoot) {
      mo.observe(travelRoot, { childList: true, subtree: true });
    }

    // 3) Enter-listener (capture om modals te pakken)
    document.addEventListener('keydown', onKeyDown, true);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();

// =====================================================================
// ALGEMENE INSTELLING — Settings (Partnernaam + OC EE/WE/DR + Opt-out Master)
// =====================================================================
(function GeneralPartnerAndOCSettings(){
  // Keys & defaults
  const K_NAME   = 'race_partner_name';
  const K_EE     = 'oc_ee';
  const K_WE     = 'oc_we';
  const K_DR     = 'oc_dr';

  let partnerName  = GM_Get(K_NAME, 'Invullen'); // standaard Invullen
  let ocEE         = GM_Get(K_EE,   '');         // standaard leeg
  let ocWE         = GM_Get(K_WE,   '');
  let ocDR         = GM_Get(K_DR,   '');

  // UI — Settings blok (Partner/OC rechtsboven grid, Save onderaan)
  const block = addBlock(`
    <h4>Settings</h4>

    <div class="gm-row" style="justify-content:flex-end;width:100%;">
      <div style="
        margin-left:auto;
        display:grid;
        grid-template-columns: 28px 12ch;
        column-gap:8px; row-gap:6px; align-items:center;">

        <!-- Rij 0: Driver + Partner (boven het grid, over 2 kolommen) -->
        <div style="grid-column:1 / span 2; display:flex; align-items:center; gap:8px;">
          <span style="font-weight:600;">Driver</span>
          <input id="grpsName" type="text" maxlength="12" value="${partnerName}"
                 placeholder="Partner (max 12)"
                 style="width:12ch; height:22px; padding:2px 6px;">
        </div>

        <!-- Grid: EE / WE / DR -->
        <label for="ocEE">EE</label>
        <input id="ocEE" type="text" maxlength="12" value="${ocEE}"
               style="width:12ch; height:22px; padding:2px 6px;">

        <label for="ocWE">WE</label>
        <input id="ocWE" type="text" maxlength="12" value="${ocWE}"
               style="width:12ch; height:22px; padding:2px 6px;">

        <label for="ocDR">DR</label>
        <input id="ocDR" type="text" maxlength="12" value="${ocDR}"
               style="width:12ch; height:22px; padding:2px 6px;">

        <!-- Save onderaan (volledige breedte, rechts uitgelijnd) -->
        <button id="grpsSave" class="gm-btn"
                style="grid-column:1 / span 2; justify-self:end; margin-top:2px;">Save</button>
      </div>
    </div>
  `, '00-partner-oc-setting');

  // Elementen
  const nameInp   = block.querySelector('#grpsName');
  const eeInp     = block.querySelector('#ocEE');
  const weInp     = block.querySelector('#ocWE');
  const drInp     = block.querySelector('#ocDR');
  const saveBtn   = block.querySelector('#grpsSave');

  // Opslaan
  function doSave(){
    partnerName = (nameInp.value || '').trim().slice(0,13) || 'Invullen';
    ocEE = (eeInp.value || '').trim().slice(0,12);
    ocWE = (weInp.value || '').trim().slice(0,12);
    ocDR = (drInp.value || '').trim().slice(0,12);

    GM_Set(K_NAME, partnerName);
    GM_Set(K_EE, ocEE);
    GM_Set(K_WE, ocWE);
    GM_Set(K_DR, ocDR);
  }
  saveBtn.addEventListener('click', doSave);
  [nameInp, eeInp, weInp, drInp].forEach(inp=>{
    inp.addEventListener('keydown', e=>{
      if(e.key==='Enter'){ e.preventDefault(); doSave(); }
    });
  });

  // ===== Prefill logica =====
  function $jq(){ return unsafeWindow.$ || unsafeWindow.jQuery || null; }

  // Robuust invullen: werkt ook als jQuery nog niet klaar is en triggert input/change events.
  function setFieldValue(el, value){
    if (!el) return false;
    try{ el.focus(); }catch{}
    el.value = value || '';
    try{ el.dispatchEvent(new Event('input',  { bubbles:true })); }catch{}
    try{ el.dispatchEvent(new Event('change', { bubbles:true })); }catch{}
    return true;
  }

  function nnIsCenter(){
    const nn = unsafeWindow.nn;
    return (typeof nn === 'string' ? nn === 'center' : true);
  }
  function onPageRaces(){ return location.pathname === '/races.php' || location.href.includes('/races.php'); }
  function onPageOC(){ return location.pathname === '/orgcrime2.php' || location.href.includes('/orgcrime2.php'); }

  function prefillOnce(){
    // Races — vul partnernaam in voor de tweede racer.
    if (onPageRaces() && nnIsCenter()){
      const input = document.querySelector('input[name="racer2"]');
      if (input){
        setFieldValue(input, partnerName || 'Invullen');
        const submit = document.querySelector('input[type="submit"]');
        try{ submit?.focus(); }catch{}
        return;
      }
    }


    // OC start — vul EE / WE / DR in.
    if (onPageOC()){
      const txt = mrbPtText(document.querySelector('#game_container')?.innerText || document.body?.innerText || '');
      if (/Start an Organised Crime/i.test(txt)){
        const ee = document.querySelector("input[name='expexp']");
        const we = document.querySelector("input[name='weapexp']");
        const dr = document.querySelector("input[name='carexp']");
        let did = false;
        if (ee){ setFieldValue(ee, ocEE); did = true; }
        if (we){ setFieldValue(we, ocWE); did = true; }
        if (dr){ setFieldValue(dr, ocDR); did = true; }
        if (did){
          const submit = document.querySelector("input[type='submit']");
          try{ submit?.focus(); }catch{}
          return;
        }
      }
    }
  }

  // CPU-hotfix: alleen op relevante pagina's en maximaal eenmaal per 250 ms.
  let prefillTimer = 0;
  function schedulePrefill(){
    if (!(onPageRaces() || onPageOC())) return;
    mrbClearTimeout(prefillTimer);
    prefillTimer = mrbSetTimeout(prefillOnce, 250);
  }
  const mo = new MRBPerfMutationObserver(schedulePrefill);
  const prefillRoot = document.querySelector('#game_container') || document.body;
  if (prefillRoot) mo.observe(prefillRoot, { childList:true, subtree:true });
  window.addEventListener('hashchange', schedulePrefill, true);
  window.addEventListener('popstate', schedulePrefill, true);
  mrbSetTimeout(prefillOnce, 300);
  mrbSetTimeout(prefillOnce, 1000);
  mrbSetTimeout(prefillOnce, 2000);
})();

// =====================================================================
// MRB TIMER — globale variabele vertraging
// =====================================================================
(function MRBGlobalDelaySettings(){
  const minVal = (typeof unsafeWindow.mrbDelayMinSec === 'function') ? unsafeWindow.mrbDelayMinSec() : Number(GM_Get('mrb_delay_min_sec', 2));
  const maxVal = (typeof unsafeWindow.mrbDelayMaxSec === 'function') ? unsafeWindow.mrbDelayMaxSec() : Number(GM_Get('mrb_delay_max_sec', 5));

  const block = addBlock(`
    <h4>Timer</h4>
    <div class="gm-row" style="align-items:center;gap:7px;">
      <label>Min</label>
      <input id="mrbDelayMin" type="number" min="0" max="60" step="0.5" value="${minVal}" style="width:56px;">
      <span>sec</span>
    </div>
    <div class="gm-row" style="align-items:center;gap:7px;margin-top:5px;">
      <label>Max</label>
      <input id="mrbDelayMax" type="number" min="0" max="120" step="0.5" value="${maxVal}" style="width:56px;">
      <span>sec</span>
    </div>
    <div class="gm-row" style="align-items:center;gap:8px;margin-top:6px;">
      <button id="mrbDelaySave" class="gm-btn">Save</button>
      <div id="mrbDelayStatus" class="gm-status" style="margin:0;">${minVal}-${maxVal}s</div>
    </div>
  `,'00b-mrb-timer');

  const minInp = block.querySelector('#mrbDelayMin');
  const maxInp = block.querySelector('#mrbDelayMax');
  const status = block.querySelector('#mrbDelayStatus');

  function clampNum(v, def, lo, hi){
    v = Number(v);
    if (!Number.isFinite(v)) v = def;
    return Math.max(lo, Math.min(hi, v));
  }

  function save(){
    let min = clampNum(minInp.value, 2, 0, 60);
    let max = clampNum(maxInp.value, 5, 0, 120);
    if (max < min) max = min;
    GM_Set('mrb_delay_min_sec', min);
    GM_Set('mrb_delay_max_sec', max);
    minInp.value = min;
    maxInp.value = max;
    status.textContent = `${min}-${max}s`;
  }

  block.querySelector('#mrbDelaySave').addEventListener('click', save);
  [minInp, maxInp].forEach(inp=>inp.addEventListener('keydown', e=>{
    if(e.key === 'Enter'){ e.preventDefault(); save(); }
  }));
})();


// =====================================================================
// MRB GOLD EDITION v8.2.8
// - Autojat/Cars kiest betrouwbaarder de optie met de hoogste %-kans.
// - Percentage wordt eerst uit de knop zelf gelezen, daarna pas uit de eigen optiekaart.
// - Voorkomt dat een grote parent met meerdere opties de verkeerde keuze veroorzaakt.
// =====================================================================


// =====================================================================
// [SPRINT 3] Dashboard en dashboard-metrics volledig verwijderd.
// =====================================================================
// MRB GOLD EDITION v10.2.5 - CONDITIONELE BG-PLANNING
// - Na navigatie krijgt dezelfde module gegarandeerd eerst een vervolgrun.
// - BG STIPT kan Crimes, Cars, Race en andere flows niet meer onderbreken.
// - Het vervolgslot vervalt zodra de module op de doelpagina zonder nieuwe navigatie heeft gedraaid.
// - Bodyguard Trainer wacht kort na navigatie van een andere module.
// - Crimes en andere modules krijgen daardoor tijd om hun pagina-actie af te ronden.
// - paint() plant de BG-taak niet meer telkens opnieuw op "nu".
// - STIPT blijft actief zodra de pagina stabiel is en de BG-timer gereed is.
// - BG navigeert alleen wanneer een echte training/aankoop gereedstaat.
// - Zonder openstaande BG-actie blijven Crimes, Cars en Race ongemoeid.
// =====================================================================
// =====================================================================
// MRB BODYGUARD TRAINER v10.1.7 - totaallevel als bron van waarheid
// Automatisch aannemen en trainen; nooit automatisch ontslaan.
// =====================================================================
(function MRBBodyguardTrainerV1016(){
  'use strict';

  const K_ON='mrb_bg_trainer_on_v1';
  const K_MODE='mrb_bg_trainer_mode_v1';
  const K_CUSTOM='mrb_bg_trainer_custom_v1';
  const K_EQUIP='mrb_bg_trainer_auto_equip_v1';
  const K_LAST='mrb_bg_trainer_last_action_v1';
  const K_PRIORITY='mrb_bg_trainer_priority_v1';
  const K_NEEDS_WORK='mrb_bg_trainer_needs_work_v1';
  const K_NEXT_CHECK='mrb_bg_trainer_next_check_v1';
  const K_DETRAIN_PENDING='mrb_bg_trainer_detrain_pending_v1';
  const K_BG_SWAP='mrb_bg_trainer_swap_pending_v1';

  const ALL=['Lee','Vic','Ike','Joe','Lex','Ray'];
  const META={
    Lee:{weapon:false,vest:true}, Ray:{weapon:true,vest:true},
    Vic:{weapon:true,vest:false}, Ike:{weapon:true,vest:true},
    Joe:{weapon:true,vest:true}, Lex:{weapon:true,vest:false}
  };
  const STATS={
    Lee:{attBase:0,attPer:1,defBase:50,defPer:10},
    Ike:{attBase:10,attPer:6,defBase:25,defPer:7},
    Joe:{attBase:5,attPer:7,defBase:5,defPer:7},
    Ray:{attBase:0,attPer:2,defBase:10,defPer:5},
    Lex:{attBase:0,attPer:5,defBase:10,defPer:2},
    Vic:{attBase:20,attPer:8,defBase:0,defPer:3}
  };
  const PRESETS={
    full_att:{label:'Full Attack',lineup:['Ray','Vic','Ike','Joe','Lex'],targets:{Ray:{att:10,def:0},Vic:{att:10,def:0},Ike:{att:10,def:0},Joe:{att:10,def:0},Lex:{att:10,def:0}}},
    full_def:{label:'Full Defense',lineup:['Lee','Ike','Joe','Lex','Ray'],targets:{Lee:{att:0,def:10},Ike:{att:0,def:10},Joe:{att:0,def:10},Lex:{att:0,def:10},Ray:{att:0,def:10}}},
    three_two:{label:'3 Attack / 2 Defense',lineup:['Lee','Ike','Vic','Joe','Lex'],targets:{Lee:{att:0,def:10},Ike:{att:0,def:10},Vic:{att:10,def:0},Joe:{att:10,def:0},Lex:{att:10,def:0}}},
    balanced:{label:'Gebalanceerd',lineup:['Lee','Ike','Joe','Vic','Lex'],targets:{Lee:{att:0,def:10},Ike:{att:0,def:10},Joe:{att:5,def:5},Vic:{att:10,def:0},Lex:{att:10,def:0}}}
  };

  let on=!!GM_Get(K_ON,false);
  let mode=String(GM_Get(K_MODE,'full_att')||'full_att');
  let autoEquip=!!GM_Get(K_EQUIP,true);
  let busy=false;
  let priorityMode=String(GM_Get(K_PRIORITY,'normal')||'normal');
  if(!/^(normal|strict)$/.test(priorityMode)) priorityMode='normal';
  let localCooldownUntil=0;
  let needsWork=GM_Get(K_NEEDS_WORK,null);
  needsWork=needsWork===null ? true : !!needsWork;
  let nextCheckAt=Math.max(0,Number(GM_Get(K_NEXT_CHECK,0))||0);
  let detrainPending=!!GM_Get(K_DETRAIN_PENDING,false);
  let swapPending=GM_Get(K_BG_SWAP,null);
  if(on && needsWork===false && !nextCheckAt) nextCheckAt=Date.now();
  let lastStatus='Gereed';
  let lastRouteHref=String(location.href);
  let lastRouteChangeAt=Date.now();
  const ROUTE_GRACE_MS=6500;

  function noteRouteChange(){
    const href=String(location.href);
    if(href!==lastRouteHref){
      lastRouteHref=href;
      lastRouteChangeAt=Date.now();
    }
    return Date.now()-lastRouteChangeAt;
  }

  function defaultCustom(){
    return Object.fromEntries(ALL.map(n=>[n,{use:n!=='Ray',att:5,def:5}]));
  }
  function loadCustom(){
    try { const x=JSON.parse(String(GM_Get(K_CUSTOM,'')||'')); return x&&typeof x==='object'?x:defaultCustom(); }
    catch(e){ return defaultCustom(); }
  }
  let custom=loadCustom();
  const clamp=n=>Math.max(0,Math.min(10,Math.floor(Number(n)||0)));
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
  const sleep=ms=>new Promise(r=>mrbSetTimeout(r,ms));

  const block=addBlock(`
    <h4>Bodyguard Trainer</h4>
    <div class="gm-row" style="gap:8px;align-items:center;">
      <button id="mrbBgToggle" class="gm-btn">${on?'Stop':'Start'}</button>
      <div id="mrbBgStatus" class="gm-status"></div>
    </div>
    <div style="margin-top:7px;">
      <label>Opstelling</label>
      <select id="mrbBgMode" style="width:100%;margin-top:3px;">
        <option value="full_att">Full Attack</option>
        <option value="full_def">Full Defense</option>
        <option value="three_two">3 Attack / 2 Defense</option>
        <option value="balanced">Gebalanceerd</option>
        <option value="custom">Custom</option>
      </select>
    </div>
    <label style="display:flex;gap:6px;align-items:center;margin-top:7px;">
      <input id="mrbBgEquip" type="checkbox" ${autoEquip?'checked':''}> Automatisch wapen/vest kopen
    </label>
    <div id="mrbBgCustom" style="margin-top:7px;"></div>
    <div class="gm-row" style="gap:7px;margin-top:7px;">
      <button id="mrbBgPriority" class="gm-btn"></button>
      <button id="mrbBgSave" class="gm-btn">Save</button>
    </div>
    <div id="mrbBgInfo" style="font-size:11px;opacity:.9;line-height:1.4;margin-top:7px;"></div>
  `,'03-bodyguard-trainer');

  const modeEl=block.querySelector('#mrbBgMode'); modeEl.value=mode;
  const customRoot=block.querySelector('#mrbBgCustom');

  function renderCustom(){
    customRoot.style.display=modeEl.value==='custom'?'':'none';
    customRoot.innerHTML=ALL.map(n=>{
      const x=custom[n]||{use:false,att:0,def:0};
      return `<div style="display:grid;grid-template-columns:42px 1fr 36px 1fr 36px;gap:4px;align-items:center;margin-top:4px;">
        <label><input data-bg-use="${n}" type="checkbox" ${x.use?'checked':''}> ${n}</label>
        <span>Aanval</span><input data-bg-att="${n}" type="number" min="0" max="10" value="${clamp(x.att)}" style="width:36px;">
        <span>Verd.</span><input data-bg-def="${n}" type="number" min="0" max="10" value="${clamp(x.def)}" style="width:36px;">
      </div>`;
    }).join('');
  }
  renderCustom();

  function save(){
    // Alleen een echte gebruikerskeuze mag de opgeslagen modus wijzigen.
    modeEl.value=mode;
    autoEquip=!!block.querySelector('#mrbBgEquip').checked;
    if(mode==='custom'){
      ALL.forEach(n=>custom[n]={
        use:!!block.querySelector(`[data-bg-use="${n}"]`)?.checked,
        att:clamp(block.querySelector(`[data-bg-att="${n}"]`)?.value),
        def:clamp(block.querySelector(`[data-bg-def="${n}"]`)?.value)
      });
    }
    GM_Set(K_MODE,mode); GM_Set(K_EQUIP,autoEquip); GM_Set(K_CUSTOM,JSON.stringify(custom)); GM_Set(K_PRIORITY,priorityMode);
    swapPending=null; GM_Set(K_BG_SWAP,null);
    setWorkState(true,Date.now()); lastStatus='Instellingen opgeslagen'; paint();
  }

  function cfg(){
    if(mode!=='custom') return PRESETS[mode]||PRESETS.full_att;
    const lineup=ALL.filter(n=>custom[n]?.use);
    const targets={}; lineup.forEach(n=>targets[n]={att:clamp(custom[n].att),def:clamp(custom[n].def)});
    return {label:'Custom',lineup,targets};
  }
  function onPage(){
    return /module=Bodyguards/i.test(String(location.href)) || !!document.querySelector('.moduleBodyguards, input[name="bgtype"], input[name="action"][value="train_attack"]');
  }
  function navigate(){
    const path='/?module=Bodyguards';
    return unsafeWindow.mrbNavigate?.(path,{source:'bodyguard-trainer'}) === true;
  }
  function level(name,stat,pts){
    const x=STATS[name]; if(!x) return 0;
    return clamp(Math.round((Number(pts)-(stat==='att'?x.attBase:x.defBase))/(stat==='att'?x.attPer:x.defPer)));
  }
  function readBar(id){
    const p=document.querySelector('#pgb-bar-'+id+' p');
    const m=clean(p?.textContent).match(/(\d+)\s*\/\s*(\d+)/); return m?Number(m[1]):0;
  }
  function readOwned(){
    const result={};
    document.querySelectorAll('#game_container h2,.moduleBodyguards h2').forEach(h=>{
      const m=clean(h.textContent).match(/^(Lee|Vic|Ike|Joe|Lex|Ray)\s*-\s*ID\s*(\d+)\s*-\s*(?:Level|Nível|Nivel)\s*(\d+)/i);
      if(!m)return; const name=m[1][0].toUpperCase()+m[1].slice(1).toLowerCase(),id=m[2];
      let weapon=false,vest=false;
      document.querySelectorAll('form').forEach(f=>{
        if(f.querySelector('input[name="bgid"]')?.value!==String(id))return;
        const a=f.querySelector('input[name="action"]')?.value||'';
        const txt=clean(mrbPtText(f.textContent)).toLowerCase();
        const equipButton=f.querySelector('input[type="submit"],button[type="submit"],input[type="button"],button:not([type])');
        if(a==='buy_gun') weapon=/heeft een wapen|has a (?:weapon|gun)/.test(txt)||!equipButton;
        if(a==='buy_vest') vest=/heeft een vest|has a vest/.test(txt)||!equipButton;
      });
      const ap=readBar('attack_'+name),dp=readBar('defense_'+name);
      const totalLevel=Math.max(0,Number(m[3])||0);
      result[name]={
        id,
        level:totalLevel,
        att:level(name,'att',ap),
        def:level(name,'def',dp),
        weapon,
        vest
      };
    }); return result;
  }
  function available(){ return [...document.querySelectorAll('input[name="bgtype"]')].map(x=>x.value); }
  function cooldownEnd(){
    const sp=document.querySelector('span[data-timecb="bodyguard"][data-time-end]');
    const sec=Number(sp?.getAttribute('data-time-end')||0); return Number.isFinite(sec)?sec*1000:0;
  }
  function remaining(){ return Math.max(0,Math.max(cooldownEnd(),localCooldownUntil)-Date.now()); }
  function formAction(id,action){
    return [...document.querySelectorAll('form')].find(f=>f.querySelector('input[name="bgid"]')?.value===String(id)&&f.querySelector('input[name="action"]')?.value===action);
  }
  function clickWithBgConfirm(button){
    if(!button)return false;
    const page=unsafeWindow;
    const oldConfirm=page.confirm;
    const oldConfirmAction=page.confirmAction;
    try{
      // De game gebruikt een native confirm bij trainen/aannemen. Alleen tijdens
      // deze ene BG-klik automatisch akkoord geven en daarna direct herstellen.
      page.confirm=()=>true;
      if(typeof oldConfirmAction==='function') page.confirmAction=()=>true;
      button.click();
      return true;
    }catch(e){
      return false;
    }finally{
      try{ page.confirm=oldConfirm; }catch(e){}
      try{ page.confirmAction=oldConfirmAction; }catch(e){}
    }
  }
  function statRowForm(id,stat,mode){
    const wantedStat=stat==='defense'?'defense':'attack';
    const rowWords=wantedStat==='defense' ? /\b(?:verdediging|defen[cs]e)\b/i : /\b(?:aanval|attack)\b/i;
    const forms=[...document.querySelectorAll('form')].filter(f=>{
      if(f.querySelector('input[name="bgid"]')?.value!==String(id))return false;
      const a=String(f.querySelector('input[name="action"]')?.value||'').toLowerCase();
      if(mode==='untrain' && !a.startsWith('untrain_'))return false;
      if(mode==='train' && !a.startsWith('train_'))return false;
      const row=f.closest('tr');
      return !!row && rowWords.test(clean(mrbPtText(row.textContent).replace(/\bataque\b/gi,'attack').replace(/\bdefesa\b/gi,'defense')));
    });
    return forms.find(f=>{
      const b=f.querySelector('input[type="submit"],button[type="submit"],input[type="button"],button:not([type])');
      // De servertrainingstimer blokkeert TRAIN, niet UNTRAIN.
      return !!b && !b.disabled && (mode==='untrain' || !f.querySelector('span[data-timecb="bodyguard"]'));
    }) || null;
  }
  function clickAction(id,action){
    const untrain=action.startsWith('untrain_');
    let f=formAction(id,action);
    if(action==='untrain_attack') f=statRowForm(id,'attack','untrain') || f;
    else if(action==='untrain_defense') f=statRowForm(id,'defense','untrain') || f;
    const b=f?.querySelector('input[type="submit"],button[type="submit"],input[type="button"],button:not([type])');
    if(!b||b.disabled||(!untrain&&f.querySelector('span[data-timecb="bodyguard"]')))return false;
    return clickWithBgConfirm(b);
  }
  function hire(name){
    const f=[...document.querySelectorAll('form')].find(x=>x.querySelector('input[name="bgtype"]')?.value===name);
    const b=f?.querySelector('input[type="button"][value^="Huur"],input[type="button"][value^="Hire"],input[type="button"][value^="Contratar"],input[type="submit"],button');
    return clickWithBgConfirm(b);
  }
  function equipmentAction(name,o){
    const m=META[name];
    if(autoEquip&&m?.vest&&!o.vest)return ['buy_vest','vest kopen'];
    if(autoEquip&&m?.weapon&&!o.weapon)return ['buy_gun','wapen kopen'];
    return null;
  }
  function statActions(name,o,t){
    const targetAttack=clamp(t.att);
    const targetDefense=clamp(t.def);
    const currentAttack=Math.max(0,Number(o.att)||0);
    const currentDefense=Math.max(0,Number(o.def)||0);
    const detrain=[];
    const train=[];
    if(currentAttack>targetAttack)detrain.push(['untrain_attack',`aanval afbouwen ${currentAttack}/${targetAttack}`]);
    if(currentDefense>targetDefense)detrain.push(['untrain_defense',`verdediging afbouwen ${currentDefense}/${targetDefense}`]);
    if(currentAttack<targetAttack)train.push(['train_attack',`aanval ${currentAttack}/${targetAttack}`]);
    if(currentDefense<targetDefense)train.push(['train_defense',`verdediging ${currentDefense}/${targetDefense}`]);
    return {detrain,train};
  }
  function setSwapPending(value){ swapPending=value||null; GM_Set(K_BG_SWAP,swapPending); }
  function setDetrainPending(value){
    detrainPending=!!value;
    GM_Set(K_DETRAIN_PENDING,detrainPending);
  }
  function fmt(ms){ const s=Math.ceil(ms/1000),m=Math.floor(s/60); return m?`${m}m ${s%60}s`:`${s}s`; }
  function setWorkState(work,nextAt=0){
    needsWork=!!work;
    nextCheckAt=Math.max(0,Number(nextAt)||0);
    GM_Set(K_NEEDS_WORK,needsWork);
    GM_Set(K_NEXT_CHECK,nextCheckAt);
  }
  const BODYGUARD_RECHECK_MS = 15*60*1000;
  function actionDue(){
    if(!on)return false;
    // TEST29F: needsWork=false is geen permanente eindstaat. Een eerdere DOM/state-
    // inspectie kan stale zijn; plan daarom een echte periodieke herinspectie.
    if(!needsWork){
      return !nextCheckAt || Date.now()>=nextCheckAt;
    }
    // De-trainen heeft geen servertrainingstimer. Als uit de laatste inspectie
    // bekend is dat er surplus is, mag Bodyguard ook tijdens een train-cooldown
    // terugkomen voor een untrain-actie.
    const due=Math.max(nextCheckAt,cooldownEnd(),localCooldownUntil);
    return Date.now()>=due;
  }
  function nextDueAt(){
    if(!on) return Date.now()+15000;
    if(!needsWork){
      return nextCheckAt>Date.now() ? nextCheckAt : Date.now()+250;
    }
    const due=Math.max(nextCheckAt,cooldownEnd(),localCooldownUntil);
    return due>Date.now() ? due : Date.now()+250;
  }
  function paint(){
    if(modeEl.value!==mode)modeEl.value=mode;
    block.querySelector('#mrbBgToggle').textContent=on?'Stop':'Start';
    block.querySelector('#mrbBgStatus').innerHTML=on?'<span class="ok">✅ Actief</span>':'<span class="bad">⛔ Uit</span>';
    const pr=block.querySelector('#mrbBgPriority');
    if(pr){
      pr.textContent=priorityMode==='strict'?'Prioriteit: STIPT':'Prioriteit: Normaal';
      pr.title=priorityMode==='strict'?'Bodyguards krijgen direct voorrang zodra trainen mogelijk is.':'Bodyguards draaien tussen andere geplande modules door.';
    }
    const wait=remaining();
    const ptxt=priorityMode==='strict'?'stipt':'normaal';
    const planState=!needsWork?'doelen bereikt':(actionDue()?'actie gereed':`gepland over ${fmt(Math.max(0,nextDueAt()-Date.now()))}`);
    block.querySelector('#mrbBgInfo').textContent=(wait?`${lastStatus} • volgende actie over ${fmt(wait)}`:lastStatus)+` • ${planState} • prioriteit: ${ptxt} • omtrainen: geleidelijk (1 level per training) • ontbrekende BGs: automatisch kopen • ontslaan: uit`;
  }

  async function tick(force=false){
    if((!on&&!force)||busy)return {delayMs:3000,status:'trainer niet actief of bezig'};
    if(typeof gm_isGateVisible==='function'&&gm_isGateVisible()){lastStatus='Pauze: '+(gm_gateReason?.()||'beveiligingscontrole');paint();return;}
    const routeAge=noteRouteChange();
    if(!onPage()){
      // Nooit alleen voor een statuscontrole naar Bodyguards navigeren. De pagina
      // wordt uitsluitend geopend wanneer uit de laatste BG-inspectie blijkt dat
      // er nog werk is en de training/aankoop werkelijk aan de beurt is.
      if(!actionDue()){
        lastStatus=needsWork?'Wachten tot BG-actie gereed is':'Geen BG-actie nodig';
        paint();
        return;
      }
      if(routeAge < ROUTE_GRACE_MS){
        lastStatus=`Andere module afronden (${fmt(ROUTE_GRACE_MS-routeAge)})`;
        paint();
        return;
      }
      lastStatus='Navigeren naar Bodyguards voor gereedstaande actie';paint();navigate();return;
    }
    const c=cfg(); if(!c.lineup.length){setDetrainPending(false);setWorkState(false,0);lastStatus='Geen bodyguards geselecteerd';paint();return;}
    busy=true;
    try{
      const owned=readOwned(),avail=available();

      // Eerst ontbrekende bodyguards afhandelen zoals voorheen.
      for(const name of c.lineup){
        if(owned[name])continue;
        if(avail.includes(name)&&hire(name)){
          lastStatus=`${name} wordt aangenomen`; GM_Set(K_LAST,Date.now()); localCooldownUntil=Date.now()+7000; setWorkState(true,localCooldownUntil); paint(); return;
        }
        lastStatus=`${name} ontbreekt, maar koopknop niet gevonden`; setWorkState(true,Date.now()+60000); paint(); return;
      }

      const detrainJobs=[];
      const trainJobs=[];
      const equipJobs=[];
      for(const name of c.lineup){
        const o=owned[name]; if(!o)continue;
        const eq=equipmentAction(name,o);
        if(eq)equipJobs.push({name,id:o.id,action:eq});
        const stats=statActions(name,o,c.targets[name]);
        for(const a of stats.detrain)detrainJobs.push({name,id:o.id,action:a});
        for(const a of stats.train)trainJobs.push({name,id:o.id,action:a});
      }
      setDetrainPending(detrainJobs.length>0);

      const trainingWait=Math.max(0,cooldownEnd()-Date.now());
      const settledWait=Math.max(0,localCooldownUntil-Date.now());
      if(settledWait>0){
        setWorkState(true,localCooldownUntil);
        lastStatus=`Korte server-settle (${fmt(settledWait)})`; paint(); return;
      }

      // TEST10: Omtrainen als atomaire levelwissel, niet alle levels ineens verwijderen.
      // Bij een volle BG (10 levels) eerst precies 1 level vrijmaken en daarna
      // die ene plek met de doelstat vullen. Tijdens training-cooldown NOOIT
      // verder untrainen. De swap-marker overleeft SPA-herladen.
      const byName=new Map(c.lineup.filter(n=>owned[n]).map(n=>[n,owned[n]]));
      if(swapPending){
        const o=byName.get(swapPending.name);
        const target=c.targets[swapPending.name];
        const wanted=target && (swapPending.to==='attack'?clamp(target.att):clamp(target.def));
        const current=o && (swapPending.to==='attack'?o.att:o.def);
        if(!o || !target || current>=wanted){ setSwapPending(null); }
        else if(trainingWait>0){
          setWorkState(true,Date.now()+trainingWait);
          lastStatus=`${swapPending.name}: wacht op training voor levelwissel`;
          paint(); return;
        }else{
          const action=swapPending.to==='attack'?'train_attack':'train_defense';
          if(clickAction(o.id,action)){
            lastStatus=`${swapPending.name}: levelwissel voltooid (${swapPending.to})`;
            GM_Set(K_LAST,Date.now()); setSwapPending(null);
            localCooldownUntil=Date.now()+1800;
            setWorkState(true,localCooldownUntil); paint(); return;
          }
          lastStatus=`${swapPending.name}: Train-knop niet gevonden of geblokkeerd (${action})`;
          setWorkState(true,Date.now()+4000); paint(); return;
        }
      }

      if(trainingWait<=0){
        // Als een bodyguard nog vrije levelruimte heeft, eerst trainen.
        const direct=trainJobs.find(j=>{
          const o=byName.get(j.name);
          return o && o.att+o.def<10;
        });
        if(direct){
          const n=direct.action;
          if(clickAction(direct.id,n[0])){
            lastStatus=`${direct.name}: ${n[1]}`; GM_Set(K_LAST,Date.now());
            localCooldownUntil=Date.now()+1800;
            setWorkState(true,localCooldownUntil); paint(); return;
          }
        }
        // Een volle BG die van stat moet wisselen: precies EEN untrain.
        const swap=detrainJobs.find(j=>{
          const o=byName.get(j.name),t=c.targets[j.name];
          return o && t && o.att+o.def>=10 &&
            (o.att<clamp(t.att)||o.def<clamp(t.def));
        });
        if(swap){
          const o=byName.get(swap.name),t=c.targets[swap.name];
          const to=o.att<clamp(t.att)?'attack':'defense';
          const n=swap.action;
          if(clickAction(swap.id,n[0])){
            setSwapPending({name:swap.name,to});
            lastStatus=`${swap.name}: 1 level vrijgemaakt voor ${to}`;
            GM_Set(K_LAST,Date.now()); localCooldownUntil=Date.now()+1200;
            setWorkState(true,localCooldownUntil); paint(); return;
          }
          lastStatus=`${swap.name}: Untrain-knop niet gevonden of geblokkeerd (${n[0]})`;
          setWorkState(true,Date.now()+4000); paint(); return;
        }
        // Als het gewenste totaalniveau lager is, bouw eveneens slechts
        // 1 level per trainingsinterval af, zodat niet alles ineens verdwijnt.
        if(detrainJobs.length){
          const j=detrainJobs[0],n=j.action;
          if(clickAction(j.id,n[0])){
            lastStatus=`${j.name}: geleidelijk ${n[1]}`;
            GM_Set(K_LAST,Date.now());
            localCooldownUntil=Date.now()+60000;
            setWorkState(true,localCooldownUntil); paint(); return;
          }
          lastStatus=`${j.name}: wacht op knop voor ${n[1]}`;
          setWorkState(true,Date.now()+4000); paint(); return;
        }
      }

      if(detrainJobs.length || trainJobs.length){
        setWorkState(true,Date.now()+Math.max(1000,trainingWait));
        lastStatus='Wachten op trainingstimer voor volgende levelwissel';
        paint(); return;
      }

      // Equipmentgedrag blijft behouden, maar pas wanneer er geen stat-surplus
      // meer direct afgebouwd hoeft te worden.
      if(equipJobs.length){
        const j=equipJobs[0],n=j.action;
        if(clickAction(j.id,n[0])){
          lastStatus=`${j.name}: ${n[1]}`; GM_Set(K_LAST,Date.now()); localCooldownUntil=Date.now()+7000; setWorkState(true,localCooldownUntil); paint(); return;
        }
        lastStatus=`${j.name}: wacht op knop voor ${n[1]}`; setWorkState(true,Date.now()+15000); paint(); return;
      }

      if(trainJobs.length && trainingWait>0){
        setWorkState(true,Date.now()+trainingWait);
        lastStatus=`Wachten op trainingstimer; geen de-trainwerk meer`; paint(); return;
      }

      setSwapPending(null); setDetrainPending(false);
      setWorkState(false,Date.now()+BODYGUARD_RECHECK_MS); lastStatus='Alle geselecteerde bodyguards hebben hun doel bereikt'; paint();
    } finally { await sleep(700); busy=false; }
  }


  modeEl.addEventListener('change',e=>{
    if(!e.isTrusted){modeEl.value=mode;return;}
    const selected=modeEl.value;
    if(selected!=='custom' && !Object.prototype.hasOwnProperty.call(PRESETS,selected)){modeEl.value=mode;return;}
    mode=selected;renderCustom();save();
  });
  // Custom wijzigingen worden ook zonder Save-knop bewaard.
  customRoot.addEventListener('change',e=>{
    if(e.isTrusted && mode==='custom' && e.target.matches('[data-bg-use],[data-bg-att],[data-bg-def]'))save();
  });
  block.querySelector('#mrbBgPriority').addEventListener('click',()=>{
    priorityMode=priorityMode==='strict'?'normal':'strict';
    GM_Set(K_PRIORITY,priorityMode);
    lastStatus=priorityMode==='strict'?'Stipte prioriteit ingeschakeld':'Normale prioriteit ingeschakeld';
    paint();
  });
  block.querySelector('#mrbBgSave').addEventListener('click',save);
  block.querySelector('#mrbBgToggle').addEventListener('click',()=>{
    save(); on=!on; GM_Set(K_ON,on); if(on)setWorkState(true,Date.now()); lastStatus=on?'Trainer gestart':'Trainer gestopt'; paint();
  });
  block.querySelector('#mrbBgEquip').addEventListener('change',e=>{if(e.isTrusted)save();else e.target.checked=autoEquip;});
  async function bodyguardUnifiedTask(){
    paint();
    if(on) await tick();
  }

  unsafeWindow.mrbV10BodyguardTrainer=Object.freeze({
    state:()=>({on,busy,needsWork,nextAt:nextDueAt(),priorityMode,lastStatus})
  });

  paint();
  // Enige runtime-aansturing: één task in de centrale Unified timerkernel.
  mrbSetInterval(bodyguardUnifiedTask,3000);
})();

// =====================================================================
// MRB D&D TRADE ROUTE
// Controleert eerst alle smokkelvoorraad, berekent per stad de totale koop- of
// verkoopwaarde en kiest daarna de goedkoopste/hoogste totaalstad.
// =====================================================================
(function MRBDnDTradeRoute(){
  'use strict';

  const K_ON = 'mrb_dnd_trade_on';
  const K_PHASE = 'mrb_dnd_trade_phase'; // buy | sell
  const K_RUM = 'mrb_dnd_rum_amount';
  const K_COKE = 'mrb_dnd_coke_amount';
  const K_LAST_ACTION = 'mrb_dnd_last_action_ts';
  const K_NEXT_CHECK = 'mrb_dnd_next_price_check_ts';
  const K_PENDING_TARGET = 'mrb_dnd_pending_target_city';
  const K_PENDING_PHASE = 'mrb_dnd_pending_phase';
  const K_PENDING_ARRIVED = 'mrb_dnd_pending_arrived_v1';
  const K_FLIGHT_NEXT = 'mrb_core_flight_next_ts';
  const K_FLIGHT_SYNC_AT = 'mrb_core_flight_sync_at';
  const K_FLIGHT_READY = 'mrb_core_flight_ready';
  const K_RETRY_AFTER = 'mrb_dnd_retry_after_flight_ts';
  const K_LAST_BUY_HOUR = 'mrb_dnd_last_successful_buy_hour';
  const K_HOUR_BUY_PENDING = 'mrb_dnd_hour_buy_pending_hour';
  const K_INVENTORY_SNAPSHOT = 'mrb_dnd_inventory_snapshot';
  const K_INVENTORY_SYNC_AT = 'mrb_dnd_inventory_sync_at';
  const INVENTORY_SYNC_MAX_AGE = 45_000; // alleen korte overdracht Smokkelen -> Travel
  const FLIGHT_SYNC_MAX_AGE = 45_000;

  let on = !!GM_Get(K_ON, false);
  let nextCheckTs = Number(GM_Get(K_NEXT_CHECK, 0)) || 0;
  let phase = String(GM_Get(K_PHASE, 'buy') || 'buy');
  if (!/^(buy|sell)$/.test(phase)) phase = 'buy';

  let rumAmount = Number(GM_Get(K_RUM, 40)) || 40;
  let cokeAmount = Number(GM_Get(K_COKE, 13)) || 13;

  let busy = false;
  let loopTimer = null;

  // v11.4: gezamenlijke Boozen/Travel Core-state en centrale actielease.
  let coreStage = 'IDLE';
  let coreTargetCity = String(GM_Get(K_PENDING_TARGET, '') || '') || null;
  let coreLastError = '';
  let coreTransactions = Number(GM_Get('mrb_dnd_core_transactions', 0)) || 0;
  let dndActionContext = null;
  let travelAuthorizationUntil = 0;
  let retryAfterFlightTs = Math.max(0, Number(GM_Get(K_RETRY_AFTER, 0)) || 0);
  const DND_ACTION_TTL = 150_000;

  function setCoreStage(stage, target=null, error=''){
    coreStage = String(stage || 'IDLE');
    if (target !== undefined) coreTargetCity = target;
    if (error) coreLastError = String(error);
  }
  function dndAcquireAction(context){
    if (context) dndActionContext = context;
    if (!dndActionContext) return true;
    try {
      if (dndActionContext?.touchAction?.(DND_ACTION_TTL)) return true;
      return !!dndActionContext?.acquireAction?.(DND_ACTION_TTL);
    } catch(e) { return false; }
  }
  function dndTouchAction(){
    if (!dndActionContext) return true;
    try { return !!dndActionContext?.touchAction?.(DND_ACTION_TTL); }
    catch(e) { return false; }
  }
  function dndReleaseAction(){
    try { dndActionContext?.releaseAction?.(); } catch(e) {}
    dndActionContext = null;
  }

  const CITY_TO_ID = {
    Detroit: 0,
    Chicago: 1,
    Palermo: 2,
    'New York': 3,
    'Las Vegas': 4,
    Philadelphia: 5,
    Baltimore: 6,
    Corleone: 7
  };

  const ID_TO_CITY = Object.fromEntries(Object.entries(CITY_TO_ID).map(([k,v]) => [v,k]));
  const CITY_NAMES = Object.keys(CITY_TO_ID);

  const block = addBlock(`
    <h4>D&D</h4>

    <div class="gm-row" style="align-items:center;gap:8px;">
      <button id="dndToggle" class="gm-btn">${on ? 'Stop' : 'Start'}</button>
      <div id="dndStatus" class="gm-status" style="margin:0;">
        ${on ? '<span class="ok">✅ Actief</span>' : '<span class="bad">⛔</span>'}
      </div>
    </div>

    <div class="gm-row" style="align-items:center;gap:6px;margin-top:7px;">
      <label style="width:62px;">Rum</label>
      <input id="dndRumAmount" type="number" min="0" max="999" step="1" value="${rumAmount}" style="width:70px;">
    </div>

    <div class="gm-row" style="align-items:center;gap:6px;margin-top:5px;">
      <label style="width:62px;">Cocaine</label>
      <input id="dndCokeAmount" type="number" min="0" max="999" step="1" value="${cokeAmount}" style="width:70px;">
    </div>

    <div class="gm-row" style="align-items:center;gap:8px;margin-top:7px;">
      <button id="dndSave" class="gm-btn">Save</button>
      <button id="dndResetPhase" class="gm-btn">Reset koop</button>
    </div>

    <div id="dndInfo" style="font-size:12px;opacity:.9;margin-top:6px;">
      Fase: ${phase === 'buy' ? 'kopen' : 'verkopen'}
    </div>
  `, '03-dnd-trade');

  const sleep = (ms) => new Promise(r => mrbSetTimeout(r, ms));

  function clean(s){ return String(s || '').replace(/\s+/g, ' ').trim(); }

  function hourKey(ts = Date.now()){
    const d = new Date(ts);
    const y = d.getFullYear();
    const m = String(d.getMonth()+1).padStart(2,'0');
    const day = String(d.getDate()).padStart(2,'0');
    const h = String(d.getHours()).padStart(2,'0');
    return `${y}-${m}-${day}-${h}`;
  }

  function nextHourTs(from = Date.now()){
    const d = new Date(from);
    d.setMinutes(0, 5, 0);
    d.setHours(d.getHours() + 1);
    return d.getTime();
  }

  function boughtThisHour(){
    return String(GM_Get(K_LAST_BUY_HOUR, '') || '') === hourKey();
  }

  function ensureHourlyBuyObligation(){
    const current = hourKey();
    if (boughtThisHour()) {
      if (String(GM_Get(K_HOUR_BUY_PENDING, '') || '') === current) GM_Set(K_HOUR_BUY_PENDING, '');
      return false;
    }
    GM_Set(K_HOUR_BUY_PENDING, current);
    return true;
  }

  function hourlyBuyPending(){
    return ensureHourlyBuyObligation();
  }

  function markHourlyBuySuccess(){
    const current = hourKey();
    GM_Set(K_LAST_BUY_HOUR, current);
    GM_Set(K_HOUR_BUY_PENDING, '');
  }

  function inventoryBuyComplete(inventory){
    if (!inventory || inventory.total == null) return false;
    return Number(inventory.rum || 0) >= rumAmount && Number(inventory.cocaine || 0) >= cokeAmount;
  }

  function inventorySellComplete(inventory){
    return !!inventory && inventory.total != null && Number(inventory.total || 0) === 0;
  }

  function applyHourlyPriorityFromInventory(reason='uurkoopcontrole'){
    if (!hourlyBuyPending() || !onSmugglingPage()) return false;
    const inventory = readSmugglingInventory();
    if (inventory.total == null) return false;

    // Gedeeltelijke aankoop: behoud wat al gelukt is en koop uitsluitend het
    // ontbrekende product. Alleen een VOLLEDIGE oude voorraad wordt eerst verkocht.
    const completeStock = inventoryBuyComplete(inventory);
    const required = completeStock ? 'sell' : 'buy';
    if (phase !== required) {
      phase = required;
      GM_Set(K_PHASE, phase);
    }
    // De uurcontrole mag een reeds geplande :01/:31-wachttijd nooit wissen.
    coreLastError = '';
    if (required === 'buy') {
      const missRum = Math.max(0, rumAmount - Number(inventory.rum || 0));
      const missCoke = Math.max(0, cokeAmount - Number(inventory.cocaine || 0));
      ui(`${reason}: ontbreekt ${missRum} Rum / ${missCoke} Cocaine`);
    } else {
      ui(`${reason}: volledige oude voorraad eerst verkopen`);
    }
    return true;
  }

  // D&D mag handelen en reizen binnen twee veilige vensters per uur:
  // :01 t/m :27 en :31 t/m :57. Buiten deze vensters wordt gewacht.
  // Een reeds aangekomen transactie in de doelstad mag altijd worden afgerond.
  function dndTravelWindowState(ts = Date.now()){
    const d = new Date(ts);
    const minute = d.getMinutes();
    const allowed = (minute >= 1 && minute <= 27) || (minute >= 31 && minute <= 57);
    if (allowed) return { allowed:true, waitMs:0, nextAt:ts, label:'D&D-reisvenster open' };

    const next = new Date(d);
    next.setSeconds(0, 0);
    if (minute < 1) {
      next.setMinutes(1);
    } else if (minute <= 30) {
      next.setMinutes(31);
    } else {
      next.setHours(next.getHours() + 1);
      next.setMinutes(1);
    }
    const nextAt = next.getTime();
    return { allowed:false, waitMs:Math.max(1000, nextAt - ts), nextAt, label:`volgende D&D-controle om ${String(next.getHours()).padStart(2,'0')}:${String(next.getMinutes()).padStart(2,'0')}` };
  }

  function dndTravelWindowOpen(){
    return dndTravelWindowState().allowed;
  }

  // TEST18E: reizen is een gedeelde, stad-afhankelijke resource. Zodra Race,
  // Heist of Spot daadwerkelijk een transactie heeft gestart, mag D&D geen
  // nieuwe stad meer kiezen of Travel openen totdat die transactie is afgerond.
  // Veilige timer-/idle-/probe-fasen blokkeren D&D niet.
  function dndBlockingGroupTransaction(){
    try {
      const groupOwner=String(unsafeWindow.mrbGroupTransaction?.owner?.()||'');
      if(groupOwner) return {module:groupOwner==='race'?'Race':groupOwner==='heist'?'Heist':'Spot',phase:String(unsafeWindow.mrbGroupTransaction?.state?.().phase||'actief')};
      if (unsafeWindow.mrbRaceTransaction?.active?.() === true) {
        return { module:'Race', phase:String(unsafeWindow.mrbRaceTransaction?.phase?.() || 'actief') };
      }
    } catch(_) {}

    try {
      const h = unsafeWindow.mrbHeistCoreControl?.getState?.() || {};
      const hp = String(h.phase || '').toLowerCase();
      if (h.enabled && /^(?:leader_start_pending|driver_start_pending|inviting|waiting|started|driver|travel)$/.test(hp)) {
        return { module:'Heist', phase:hp };
      }
    } catch(_) {}

    try {
      const st = unsafeWindow.mrbSpotRaidCoreV3?.getState?.() || {};
      const sp = String(st.state || '').toUpperCase();
      const spotActive = /^(?:GO_GROUP|OPEN_SPOT|INVITE_SENT|WAIT_DRIVER_READY|RECHECK_DRIVER_READY|WAIT_START_CONTROL|WAIT_START_SETTLE|RECHECK_AFTER_START|WAIT_START_RECHECK_NAV|WAIT_START_BACKGROUND|SECOND_PASS.*|SPOT_FINALIZE.*|COMPLETE|DRIVER_OPEN_SPOT|DRIVER_ACCEPT_CLICKED|DRIVER_READY|DRIVER_WAIT_LEADER|DRIVER_WAIT_SERVER|DRIVER_RECHECK_INVITE)$/.test(sp);
      if (st.enabled && spotActive) return { module:'Spot', phase:sp };
    } catch(_) {}

    return null;
  }

  function parkForGroupTransaction(blocker, reason='lopende groepsactie'){
    if (!blocker) return false;
    const keepPhase = /^(buy|sell)$/.test(phase) ? phase : 'buy';
    clearPendingAction();
    phase = keepPhase;
    GM_Set(K_PHASE, phase);
    revokeTravelNavigation();
    coreLastError = '';
    setCoreStage('WAIT_GROUP_TRANSACTION', null);
    ui(`${blocker.module} actief (${blocker.phase || 'transactie'}); D&D wacht met reizen tot afronding`);
    return true;
  }

  function nextHalfHourTs(from = Date.now()){
    const d = new Date(from);
    d.setSeconds(0, 0);
    const m = d.getMinutes();

    // Volgende start van een toegestaan D&D-venster is :01 of :31.
    if (m < 1) {
      d.setMinutes(1);
    } else if (m < 31) {
      d.setMinutes(31);
    } else {
      d.setHours(d.getHours() + 1);
      d.setMinutes(1);
    }
    return d.getTime();
  }

  function formatWait(ms){
    ms = Math.max(0, ms || 0);
    const total = Math.ceil(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}m ${s}s`;
  }

  function scheduleNextPriceCheck(){
    nextCheckTs = nextHalfHourTs();
    GM_Set(K_NEXT_CHECK, nextCheckTs);
    return nextCheckTs;
  }

  function priceCheckDue(){
    return !nextCheckTs || Date.now() >= nextCheckTs;
  }

  function setRetryAfterFlight(waitMs, reason='vluchttimer loopt'){
    const safeWait = Math.max(5000, Number(waitMs) || syncedFlightWaitMs() || 60_000);
    const until = Date.now() + safeWait + 1500;
    if (until > retryAfterFlightTs) {
      retryAfterFlightTs = until;
      GM_Set(K_RETRY_AFTER, retryAfterFlightTs);
    }
    revokeTravelNavigation();
    coreLastError = `D&D hervat na vluchttimer: ${reason}`;
    return retryAfterFlightTs;
  }

  function clearExpiredFlightRetry(){
    if (retryAfterFlightTs && Date.now() >= retryAfterFlightTs) {
      retryAfterFlightTs = 0;
      GM_Set(K_RETRY_AFTER, 0);
    }
    return retryAfterFlightTs;
  }

  function flightRetryWaitMs(){
    clearExpiredFlightRetry();
    return Math.max(0, retryAfterFlightTs - Date.now());
  }

  function isTravelPath(path){
    return /(?:\?|#|&)module=Travel\b/i.test(String(path || ''));
  }

  function authorizeTravelNavigation(ms=12_000){
    travelAuthorizationUntil = Date.now() + Math.max(1000, Number(ms) || 0);
  }

  function revokeTravelNavigation(){
    travelAuthorizationUntil = 0;
  }

  function loadPage(path){
    if (unsafeWindow.mrbSessionSafeMode?.active?.()) return false;
    // Centrale D&D-navigatiepoort. Travel vereist voortaan ALTIJD beide:
    // 1) een recente expliciete vluchtvrijgave en 2) een kortdurende autorisatie
    // van de huidige D&D-actie. Een oude autorisatie of verlopen next_ts is niet genoeg.
    if (isTravelPath(path)) {
      // Het :01/:31-schema bepaalt alleen wanneer een volledig nieuwe cyclus start.
      // Een reeds openstaande koop/verkoopactie mag direct door zodra de echte
      // vluchttimer vrij is. De centrale planner bezit op dit punt al de actielock.
      const flightState = getFlightState();
      if (!flightState.ready) {
        revokeTravelNavigation();
        setRetryAfterFlight(flightState.waitMs || syncedFlightWaitMs() || 60_000, flightState.reason);
        setCoreStage(flightState.fresh ? 'WAIT_TRAVEL_TIMER' : 'WAIT_TIMER_SYNC', coreTargetCity);
        coreLastError = `Travel geblokkeerd: ${flightState.reason}`;
        ui(flightState.fresh
          ? `reizen geblokkeerd; timer nog ${formatWait(flightState.waitMs || 1000)}`
          : 'reizen geblokkeerd tot verse Volgende vlucht = Nu-sync');
        return false;
      }
    }
    dndTouchAction();
    return unsafeWindow.mrbNavigate?.(path,{source:'dnd'}) === true;
  }

  function ui(msg=''){
    const btn = block.querySelector('#dndToggle');
    const st = block.querySelector('#dndStatus');
    const info = block.querySelector('#dndInfo');

    if (btn) btn.textContent = on ? 'Stop' : 'Start';
    if (st) st.innerHTML = on
      ? `<span class="ok">✅ Actief</span>`
      : '<span class="bad">⛔</span>';

    if (info) {
      const phaseText = phase === 'buy' ? 'kopen' : 'verkopen';
      const waitText = (!priceCheckDue() && on) ? ` • volgende check over ${formatWait(nextCheckTs - Date.now())}` : '';
      const coreText = ` • Core: ${coreStage}${coreTargetCity ? ` → ${coreTargetCity}` : ''}`;
      const txText = ` • transacties: ${coreTransactions}`;
      const hourText = hourlyBuyPending() ? ` • uurkoop ${hourKey()}: OPEN` : ` • uurkoop ${hourKey()}: OK`;
      const errText = coreLastError ? ` • laatste fout: ${coreLastError}` : '';
      info.textContent = msg
        ? `Fase: ${phaseText} • ${msg}${coreText}${txText}${hourText}${errText}${waitText}`
        : `Fase: ${phaseText}${coreText}${txText}${hourText}${errText}${waitText}`;
    }
  }

  function saveSettings(){
    const r = block.querySelector('#dndRumAmount');
    const c = block.querySelector('#dndCokeAmount');

    rumAmount = Math.max(0, Math.floor(Number(r?.value || 0)));
    cokeAmount = Math.max(0, Math.floor(Number(c?.value || 0)));

    GM_Set(K_RUM, rumAmount);
    GM_Set(K_COKE, cokeAmount);

    if (r) r.value = rumAmount;
    if (c) c.value = cokeAmount;
    ui('opgeslagen');
  }

  function onTravelPage(){
    const h = String(location.href || '');
    const t = clean(mrbPtText(document.querySelector('#game_container')?.innerText || document.body?.innerText || ''));
    return /module=Travel/i.test(h) || /\bReis\b/i.test(t) && /Smokkel Prijzen/i.test(t);
  }

  function onSmugglingPage(){
    return /smuggling\.php/i.test(String(location.href || '')) ||
           !!document.querySelector('form[action*="smuggling.php"]');
  }

  function parseMoney(s){
    const n = Number(String(s || '').replace(/[^\d.-]/g, ''));
    return Number.isFinite(n) ? n : null;
  }

  function getCurrentCity(){
    const selectors = [
      '.top-city-text a', '.top-city-text', '#top_city', '#cityname',
      '[class*="city"] a', '[class*="city"]'
    ];
    for (const selector of selectors){
      for (const el of Array.from(document.querySelectorAll(selector))){
        const txt = clean(mrbPtCity(el.textContent || ''));
        const exact = CITY_NAMES.find(c => txt.toLowerCase() === c.toLowerCase());
        if (exact) return exact;
      }
    }
    const topText = clean(mrbPtText(document.querySelector('#top, #header, header')?.innerText || ''));
    const topHit = CITY_NAMES.find(c => new RegExp('(?:^|\\s)' + c.replace(' ', '\\s+') + '(?:\\s|$)', 'i').test(topText));
    return topHit || null;
  }

  function readTravelTimerText(){
    // Information page: travel timer often in second thinline table row 6.
    try {
      const $ = unsafeWindow.$ || unsafeWindow.jQuery;
      if ($) {
        const txt = [...document.querySelectorAll('#game_container tr')].map(r=>[...r.querySelectorAll(':scope > th,:scope > td')]).filter(c=>c.length>=2).map(c=>[mrbPtLabel(c[0].textContent),mrbPtTime(c[c.length-1].textContent)]).find(c=>/^(?:Next flight|Next travel|Volgende vlucht|Volgende reis)$/i.test(c[0]))?.[1]||'';
        if (txt) return txt;
      }
    } catch(e) {}

    const t = clean(mrbPtText(document.body?.innerText || ''));
    const m = t.match(/\b(?:Reis|Travel)\b[^0-9A-Za-z]*(Nu|Now|\d+H(?:\s+\d+M)?(?:\s+\d+S)?|\d+M(?:\s+\d+S)?|\d+S)/i);
    return m ? m[1] : '';
  }

  function parseTimer(txt){
    return mrbPtDurationMs(txt) ?? 0;
  }

  function syncedFlightWaitMs(){
    const ts = Number(GM_Get(K_FLIGHT_NEXT, 0)) || 0;
    return Math.max(0, ts - Date.now());
  }

  function getVisibleFlightState(){
    // De Travel-pagina toont de meest directe serverwaarheid. Zodra daar staat
    // "Je kunt weer reizen over ...", is reizen absoluut NIET beschikbaar, ook
    // wanneer een oudere achtergrond-sync nog ready=true bevat.
    try {
      if (onTravelPage()) {
        const travelText = clean(mrbPtText((document.querySelector('#game_container') || document.body)?.innerText || ''));
        const cooldown = travelText.match(/(?:je\s+kunt\s+weer\s+reizen\s+over|you\s+can\s+travel\s+again\s+in)\s*((?:\d+\s*H\s*)?(?:\d+\s*M\s*)?(?:\d+\s*S)?)/i);
        if (cooldown && clean(cooldown[1])) {
          const ms = Math.max(1000, parseTimer(cooldown[1]));
          const now = Date.now();
          GM_Set(K_FLIGHT_NEXT, now + ms);
          GM_Set(K_FLIGHT_SYNC_AT, now);
          GM_Set(K_FLIGHT_READY, false);
          revokeTravelNavigation();
          return { ready:false, fresh:true, waitMs:ms, reason:'zichtbare Travel-cooldown loopt' };
        }
        if (/(?:je\s+kunt\s+nu\s+reizen|you\s+can\s+travel\s+now)/i.test(travelText)) {
          const now = Date.now();
          GM_Set(K_FLIGHT_NEXT, now);
          GM_Set(K_FLIGHT_SYNC_AT, now);
          GM_Set(K_FLIGHT_READY, true);
          return { ready:true, fresh:true, waitMs:0, reason:'zichtbare Travel-pagina staat vrij' };
        }
      }
    } catch(_) {}

    // Wanneer Mijn account zichtbaar is, is die DOM-timer de meest actuele bron.
    // Werk de drie flight-keys altijd atomair bij, zodat een oude false-flag niet
    // naast een nieuwe next_ts kan blijven bestaan.
    try {
      for (const row of Array.from(document.querySelectorAll('tr'))) {
        const cells = Array.from(row.querySelectorAll('th,td'));
        if (cells.length < 2) continue;
        const label = clean(mrbPtLabel(cells[0]?.textContent || ''));
        if (!/volgende\s+(?:vlucht|reis)|next\s+(?:flight|travel)/i.test(label)) continue;
        const value = clean(mrbPtTime(cells[cells.length - 1]?.textContent || ''));
        if (!value) continue;
        const ms = parseTimer(value);
        const now = Date.now();
        const ready = /^(?:Nu|Now)$/i.test(value);
        if(!ready && (!(ms > 0) || !/^(?:\d+[DHMS]\s*)+$/i.test(value))){ GM_Set(K_FLIGHT_READY,false); revokeTravelNavigation(); return {ready:false,fresh:false,waitMs:60000,reason:'PT vluchttimer niet herkend'}; }
        GM_Set(K_FLIGHT_NEXT, now + (ready ? 0 : Math.max(1000, ms)));
        GM_Set(K_FLIGHT_SYNC_AT, now);
        GM_Set(K_FLIGHT_READY, ready);
        return { ready, fresh:true, waitMs:ready ? 0 : Math.max(1000, ms), reason:ready ? 'zichtbare Volgende vlucht = Nu' : 'zichtbare vluchttimer loopt' };
      }
    } catch(_) {}
    return null;
  }

  function getFlightState(){
    const visible = getVisibleFlightState();
    if (visible) return visible;

    const now = Date.now();
    const syncAt = Number(GM_Get(K_FLIGHT_SYNC_AT, 0)) || 0;
    const rawReady = GM_Get(K_FLIGHT_READY, false);
    const readyFlag = rawReady === true || rawReady === 1 || rawReady === 'true' || rawReady === '1';
    const nextTs = Number(GM_Get(K_FLIGHT_NEXT, 0)) || 0;
    const waitMs = Math.max(0, nextTs - now);
    const fresh = syncAt > 0 && (now - syncAt) <= FLIGHT_SYNC_MAX_AGE;

    // Fail-closed: een verstreken next_ts is GEEN zelfstandige vrijgave meer.
    // Alleen de expliciete ready-flag uit een recente zichtbare/background sync
    // mag reizen openen. Zo kan een D&D-timer nooit worden verward met de vluchttimer.
    if (!fresh) return { ready:false, fresh:false, waitMs, reason:'vluchttimer-sync ontbreekt of is verouderd' };
    if (!readyFlag) return { ready:false, fresh:true, waitMs:Math.max(waitMs, 1000), reason:'Volgende vlucht staat nog niet expliciet op Nu' };
    if (waitMs > 1000) return { ready:false, fresh:true, waitMs, reason:'vluchttimer loopt' };
    return { ready:true, fresh:true, waitMs:0, reason:'expliciete Volgende vlucht = Nu-sync' };
  }

  function travelReady(){
    const state = getFlightState();
    if (!state.ready) {
      revokeTravelNavigation();
      return false;
    }
    return true;
  }

  function normalizeDnDText(value){
    return clean(mrbPtLabel(value))
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function canonicalTradeItem(value){
    const key = normalizeDnDText(value).replace(/[^a-z0-9]/g, '');
    const aliases = {
      cocaïne:'cocaine', cocaine:'cocaine',
      wijn:'wine', wine:'wine',
      whiskey:'whiskey', whisky:'whiskey',
      marihuana:'marijuana', marijuana:'marijuana',
      amaretto:'amaretto', cognac:'cognac',
      morphine:'morphine', morfine:'morphine',
      heroine:'heroine', heroïne:'heroine',
      opium:'opium', tabak:'tobacco', tobacco:'tobacco',
      lijm:'glue', glue:'glue',
      bier:'beer', beer:'beer', port:'port', rum:'rum'
    };
    return aliases[key] || key;
  }

  function parkVisibleTravelCooldown(){
    if (!onTravelPage()) return 0;
    const visible = getVisibleFlightState();
    if (!visible || visible.ready) return 0;

    const wait = Math.max(1000, Number(visible.waitMs) || 60_000);
    setRetryAfterFlight(wait, visible.reason || 'zichtbare Travel-cooldown loopt');
    setCoreStage('WAIT_TRAVEL_TIMER', null);
    coreLastError = '';
    ui(`wacht op reistimer ~${Math.max(1, Math.ceil(wait/60000))}m; Travel wordt vrijgegeven tot serverdeadline`);

    // Travel is nu aantoonbaar niet runnable. Houd de gedeelde pagina niet bezet
    // en gebruik de opgeslagen serverdeadline als enige volgende D&D-wakegrens.
    loadPage('/information.php');
    return wait;
  }

  async function waitForTravelPriceMatrix(timeoutMs=8000){
    const started = Date.now();
    let sawTravel = false;
    let lastSignature = '';
    let stablePasses = 0;
    while (Date.now() - started < Math.max(1000, Number(timeoutMs) || 8000)) {
      if (onTravelPage()) {
        sawTravel = true;
        if (parkVisibleTravelCooldown() > 0) return null;
        const matrix = readSmugglingPriceMatrix();

        // TEST25B: de SPA bouwt de Travel-prijstabel rij voor rij op. Een matrix
        // met slechts 1 of enkele steden is daarom GEEN geldige marktweergave;
        // anders kan de huidige stad ten onrechte als goedkoopste/duurste winnen.
        // Accepteer pas als ALLE bekende steden een geldige Cocaineprijs hebben
        // en dezelfde volledige matrix twee opeenvolgende metingen stabiel blijft.
        const complete = CITY_NAMES.every(city => Number(matrix?.[city]?.cocaine || 0) > 0);
        if (complete) {
          const signature = CITY_NAMES.map(city => `${city}:${Number(matrix[city].cocaine)}`).join('|');
          if (signature === lastSignature) stablePasses += 1;
          else { lastSignature = signature; stablePasses = 1; }
          if (stablePasses >= 2) return matrix;
        } else {
          lastSignature = '';
          stablePasses = 0;
        }
      } else {
        // Zodra Travel aantoonbaar zichtbaar is geweest en een andere module de
        // container overneemt, is dit een scheduler-yield en geen D&D-fout.
        if (sawTravel) return null;
        try {
          const cc = unsafeWindow.mrbV9CrimesCars?.state?.();
          if (cc?.running && (cc?.busy || cc?.confirmPendingKind || cc?.forcedRetryKind)) return null;
        } catch(_) {}
      }
      await sleep(250);
    }
    return null;
  }

  function readSmugglingPriceMatrix(){
    const root = document.querySelector('#game_container') || document.body;
    const matrix = {};
    const tradeItems = new Set(['morphine','heroine','opium','cocaine','tobacco','glue','marijuana','wine','rum','whiskey','beer','port','amaretto','cognac']);
    const tables = Array.from(root.querySelectorAll('table'));

    for (const table of tables){
      const rows = Array.from(table.querySelectorAll('tr'));
      if (!rows.length) continue;

      // De prijstabel bevat meerdere blokken in dezelfde tabel:
      // eerst drugs, daarna drank. Elke nieuwe kopregel moet daarom
      // de actieve kolomindeling vervangen.
      let headers = null;

      for (const row of rows){
        const cells = Array.from(row.querySelectorAll('th,td'));
        if (!cells.length) continue;

        const normalized = cells.map(cell => canonicalTradeItem(cell.textContent));
        const recognized = normalized.filter(key => tradeItems.has(key));
        if (recognized.length >= 3){
          headers = normalized;
          continue;
        }

        if (!headers || cells.length < 2) continue;
        const city = CITY_NAMES.find(name => normalizeDnDText(name) === normalizeDnDText(mrbPtCity(cells[0]?.textContent)));
        if (!city) continue;

        matrix[city] ||= {};
        for (let col=1; col<Math.min(cells.length, headers.length); col++){
          const item = headers[col];
          if (!tradeItems.has(item)) continue;
          const price = parseMoney(cells[col]?.textContent || '');
          if (price != null && price > 0) matrix[city][item] = price;
        }
      }
    }
    return matrix;
  }

  function saveInventorySnapshot(inventory){
    if (!inventory || inventory.total == null) return;
    const compact = { total:Number(inventory.total || 0), rum:Number(inventory.rum || 0), cocaine:Number(inventory.cocaine || 0), items:{} };
    for (const [key,item] of Object.entries(inventory.items || {})){
      const canonical = canonicalTradeItem(item?.label || key);
      const amount = Math.max(0, Number(item?.amount || 0));
      if (canonical && amount > 0) compact.items[canonical] = (compact.items[canonical] || 0) + amount;
    }
    GM_Set(K_INVENTORY_SNAPSHOT, compact);
    GM_Set(K_INVENTORY_SYNC_AT, Date.now());
  }

  function getInventorySnapshot(){
    const syncedAt = Number(GM_Get(K_INVENTORY_SYNC_AT, 0)) || 0;
    const snapshot = GM_Get(K_INVENTORY_SNAPSHOT, null);
    if (!snapshot || !syncedAt || Date.now() - syncedAt > INVENTORY_SYNC_MAX_AGE) return null;
    return snapshot;
  }

  function marketInventoryValidated(){
    return marketInventoryValidatedAt > 0 && Date.now() - marketInventoryValidatedAt <= MARKET_INVENTORY_VALID_MS;
  }
  function clearMarketInventoryValidation(){ marketInventoryValidatedAt = 0; }

  function chooseTarget(priceMatrix, inventorySnapshot=null){
    // De reisbestemming wordt uitsluitend bepaald door de Cocaineprijs.
    // Rum reist mee en wordt meegekocht/verkocht, maar heeft geen invloed
    // op de keuze van de goedkoopste of duurste stad.
    const scored = Object.keys(priceMatrix || {})
      .filter(city => CITY_TO_ID[city] != null)
      .map(city => ({
        city,
        cocainePrice: Number(priceMatrix[city]?.cocaine || 0)
      }))
      .filter(row => row.cocainePrice > 0);

    if (!scored.length) return null;
    scored.sort((a,b) => phase === 'buy'
      ? a.cocainePrice - b.cocainePrice
      : b.cocainePrice - a.cocainePrice);

    return {
      city: scored[0].city,
      total: scored[0].cocainePrice,
      cocainePrice: scored[0].cocainePrice
    };
  }

  function setPendingAction(city, actionPhase=phase){
    coreTargetCity = city || null;
    GM_Set(K_PENDING_TARGET, city || '');
    GM_Set(K_PENDING_PHASE, actionPhase || '');
    // Een marktstad is nog GEEN bewezen aankomst. Alleen travelTo() mag dit
    // na een geslaagde reis op true zetten. Zo kan een stale target nooit
    // lokaal koop/verkoop afdwingen nadat prijzen intussen gewijzigd zijn.
    GM_Set(K_PENDING_ARRIVED, false);
  }

  function markPendingArrival(city){
    const pendingCity = String(GM_Get(K_PENDING_TARGET, '') || '');
    if (city && pendingCity === city) GM_Set(K_PENDING_ARRIVED, true);
  }

  function clearPendingAction(){
    coreTargetCity = null;
    GM_Set(K_PENDING_TARGET, '');
    GM_Set(K_PENDING_PHASE, '');
    GM_Set(K_PENDING_ARRIVED, false);
  }

  function getPendingAction(){
    const city = String(GM_Get(K_PENDING_TARGET, '') || '');
    const actionPhase = String(GM_Get(K_PENDING_PHASE, '') || '');
    const arrived = !!GM_Get(K_PENDING_ARRIVED, false);
    return city && /^(buy|sell)$/.test(actionPhase) ? { city, phase:actionPhase, arrived } : null;
  }

  function readSmugglingInventory(){
    const root = document.querySelector('#game_container') || document.body;
    const rows = Array.from(root.querySelectorAll('table tr'));
    const inventory = { rum:0, cocaine:0, total:null, items:{} };
    let found = 0;

    for (const tr of rows){
      const cells = Array.from(tr.querySelectorAll('td, th')).map(td => clean(td.textContent));
      if (cells.length < 3) continue;

      const input = Array.from(tr.querySelectorAll('input')).find(el => {
        const type = String(el.type || '').toLowerCase();
        return !['radio','checkbox','submit','button','hidden'].includes(type);
      });
      if (!input) continue;

      const label = clean(cells[0] || '');
      const key = String(input.name || label || '').trim().toLowerCase();
      const held = parseMoney(cells[2]);
      if (!key || held == null) continue;

      const amount = Math.max(0, held);
      inventory.items[key] = { key, label, amount };
      found += 1;

      const item = canonicalTradeItem(label);
      if (/^rum$/.test(item) || key === 'rum') inventory.rum = amount;
      if (/^coca[iï]ne$|^cocaine$/.test(item) || /^coca[iï]?ne$|^cocaine$/.test(key)) inventory.cocaine = amount;
    }

    if (found > 0){
      inventory.total = Object.values(inventory.items)
        .reduce((sum, item) => sum + Math.max(0, Number(item.amount || 0)), 0);
    }
    return inventory;
  }

  function syncPhaseFromInventory(reason='voorraadcontrole'){
    if (!onSmugglingPage()) return false;
    const inventory = readSmugglingInventory();
    if (inventory.total == null) return false;
    saveInventorySnapshot(inventory);

    // Iedere aanwezige drank- of drugsvoorraad wordt eerst verkocht. Dit voorkomt
    // dat overige buit de gedeelde draagcapaciteit blokkeert. Tijdens één
    // lopende deeltransactie blijft de fase ongewijzigd; bij een nieuwe run
    // bepaalt de werkelijk aanwezige voorraad opnieuw de veilige fase.
    let desired = phase;
    if (phase === 'buy' && Number(inventory.total || 0) > 0) desired = 'sell';
    if (phase === 'sell' && inventorySellComplete(inventory)) desired = 'buy';

    if (phase !== desired){
      phase = desired;
      GM_Set(K_PHASE, phase);
      nextCheckTs = 0;
      GM_Set(K_NEXT_CHECK, 0);
      coreLastError = '';
      ui(`${reason}: ${inventory.rum || 0} Rum / ${inventory.cocaine || 0} Cocaine → ${phase === 'sell' ? 'verkopen' : 'kopen'}`);
    }
    return true;
  }

  function clickCity(city){
    const wanted = normalizeDnDText(city);

    // Eerst op zichtbare stadsnaam zoeken. Dit is betrouwbaarder dan vaste IDs,
    // omdat de volgorde van steden per server/layout kan verschillen.
    const candidates = Array.from(document.querySelectorAll(
      'a[onclick*="onTravelData"], a[href*="CityId="], a[href*="city"], #game_container a'
    ));
    const byText = candidates.find(a => normalizeDnDText(a.textContent) === wanted);
    if (byText){
      try { byText.click(); return true; } catch(e) {
        try { byText.dispatchEvent(new MouseEvent('click', { bubbles:true, cancelable:true, view:window })); return true; } catch(e2) {}
      }
    }

    // Daarna het onclick-ID uit het element met de juiste afbeelding/naam halen.
    const cityContainer = Array.from(document.querySelectorAll('#game_container *')).find(el => {
      const text = normalizeDnDText(el.textContent);
      return text === wanted && el.closest('a,button,[onclick]');
    });
    const clickable = cityContainer?.closest('a,button,[onclick]');
    if (clickable){
      try { clickable.click(); return true; } catch(e) {}
    }

    // Alleen als laatste terugvallen op de bekende mapping.
    const id = CITY_TO_ID[city];
    if (id == null) return false;
    try {
      if (typeof unsafeWindow.onTravelData === 'function') {
        unsafeWindow.onTravelData(id);
        return true;
      }
    } catch(e) {}

    const a = document.querySelector(`a[onclick="onTravelData(${id});"]`) ||
              document.querySelector(`a[onclick^="onTravelData(${id})"]`) ||
              document.querySelector(`a[href*="CityId=${id}"]`);
    if (!a) return false;
    try { a.click(); return true; } catch(e) {
      try { a.dispatchEvent(new MouseEvent('click', { bubbles:true, cancelable:true, view:window })); return true; } catch(e2) {}
    }
    return false;
  }

  function promptOpen(){
    return !!document.querySelector('.jqi');
  }

  function findTravelButton(){
    return document.querySelector('button[name="jqi_state0_buttonTravel"][value="true"]') ||
           document.querySelector('.jqi .jqibuttons button[name="jqi_state0_buttonTravel"]') ||
           Array.from(document.querySelectorAll('button.jqibutton, .jqibuttons button, button.btn, button'))
             .find(b => /travel|reis/i.test(clean(mrbPtLabel(b.textContent || b.value || '')))) ||
           null;
  }

  async function travelTo(city){
    setCoreStage('TRAVEL_TO_CITY', city);
    dndTouchAction();
    ui('reis naar ' + city);

    const blocker = dndBlockingGroupTransaction();
    if (blocker) {
      parkForGroupTransaction(blocker, 'Travel geblokkeerd');
      return false;
    }

    if (!travelReady()) return false;
    authorizeTravelNavigation();
    if (!onTravelPage()) {
      if (!loadPage('/?module=Travel')) return false;
      await sleep(1800);
    }

    if (!onTravelPage()) return false;

    // Herlees de zichtbare Travel-cooldown vlak voor de stadklik. Dit voorkomt
    // dat een verouderde ready=true tussen plannercheck en navigatie doorslipt.
    const visibleGate = getVisibleFlightState();
    if (visibleGate && !visibleGate.ready) {
      revokeTravelNavigation();
      setRetryAfterFlight(visibleGate.waitMs || 60_000, visibleGate.reason || 'zichtbare Travel-cooldown');
      setCoreStage('WAIT_TRAVEL_TIMER', city);
      ui(`wacht op reistimer ~${Math.max(1, Math.ceil(visibleGate.waitMs/60000))}m`);
      return false;
    }

    if (getCurrentCity() === city) return true;

    if (!clickCity(city)) {
      await sleep(800);
      if (!clickCity(city)) return false;
    }

    let confirmed = false;
    for (let i=0; i<40; i++){
      const btn = findTravelButton();
      if (btn) {
        try { btn.click(); } catch(e) {
          try { btn.dispatchEvent(new MouseEvent('click', { bubbles:true, cancelable:true, view:window })); } catch(e2) {}
        }
        dndTouchAction();
        confirmed = true;
        break;
      }
      await sleep(250);
      dndTouchAction();
    }

    if (!confirmed) {
      coreLastError = 'reisbevestiging niet gevonden';
      setCoreStage('ERROR', city, coreLastError);
      return false;
    }

    setCoreStage('WAIT_TRAVEL', city);
    for (let i=0; i<24; i++){
      await sleep(250);
      dndTouchAction();
      const current = getCurrentCity();
      if (current === city) {
        revokeTravelNavigation();
        const now = Date.now();
        GM_Set(K_FLIGHT_READY, false);
        GM_Set(K_FLIGHT_SYNC_AT, now);
        GM_Set(K_FLIGHT_NEXT, now + 30 * 60 * 1000);
        retryAfterFlightTs = now + 30 * 60 * 1000 + 1500;
        GM_Set(K_RETRY_AFTER, retryAfterFlightTs);
        return true;
      }
      // Na een succesvolle SPA-navigatie kan de Travel-pagina verdwijnen voordat
      // de headerstad is bijgewerkt. Dat geldt eveneens als bevestiging.
      if (!onTravelPage() && i >= 4) {
        revokeTravelNavigation();
        const now = Date.now();
        GM_Set(K_FLIGHT_READY, false);
        GM_Set(K_FLIGHT_SYNC_AT, now);
        GM_Set(K_FLIGHT_NEXT, now + 30 * 60 * 1000);
        retryAfterFlightTs = now + 30 * 60 * 1000 + 1500;
        GM_Set(K_RETRY_AFTER, retryAfterFlightTs);
        return true;
      }
    }

    coreLastError = 'reis niet bevestigd';
    setCoreStage('ERROR', city, coreLastError);
    return false;
  }

  function setInput(el, value){
    if (!el) return false;
    const v = String(Math.max(0, Math.floor(Number(value) || 0)));
    try { el.focus(); } catch(e) {}
    try {
      const proto = Object.getPrototypeOf(el);
      const desc = Object.getOwnPropertyDescriptor(proto, 'value');
      if (desc?.set) desc.set.call(el, v);
      else el.value = v;
    } catch(e) { el.value = v; }
    try { el.dispatchEvent(new Event('input', { bubbles:true })); } catch(e) {}
    try { el.dispatchEvent(new Event('change', { bubbles:true })); } catch(e) {}
    try { el.blur(); } catch(e) {}
    return String(el.value || '') === v;
  }

  function findTradeRow(labelRe){
    const root = document.querySelector('#game_container') || document.body;
    return Array.from(root.querySelectorAll('tr')).find(tr => {
      const first = clean(mrbPtLabel(tr.querySelector('td,th')?.textContent || ''));
      return labelRe.test(first);
    }) || null;
  }

  function findTradeInput(labelRe, legacyName){
    const root = document.querySelector('#game_container') || document.body;
    const named = legacyName ? root.querySelector(`input[name="${legacyName}"]`) : null;
    if (named) return named;
    const row = findTradeRow(labelRe);
    if (!row) return null;
    return Array.from(row.querySelectorAll('input')).find(el => {
      const type = String(el.type || '').toLowerCase();
      return !['radio','checkbox','submit','button','hidden'].includes(type);
    }) || null;
  }

  function findSmugglingForm(){
    const root = document.querySelector('#game_container') || document.body;
    const submit = Array.from(root.querySelectorAll('button, input[type="button"], input[type="submit"]'))
      .find(b => /Koop\/Verkoop|Buy\/Sell|Kopen|Verkopen/i.test(clean(mrbPtLabel(b.value || b.textContent || ''))));
    return document.querySelector('form[action="smuggling.php"], form[action*="smuggling.php"]') ||
           findTradeInput(/^rum$/i, 'rum')?.closest('form') ||
           findTradeInput(/^coca[iï]ne$|^cocaine$/i, 'cocaine')?.closest('form') ||
           submit?.closest('form') || null;
  }

  function setRadioChecked(radio){
    if (!radio) return false;
    try { radio.click(); } catch(e) {}
    if (!radio.checked) {
      try {
        const proto = Object.getPrototypeOf(radio);
        const desc = Object.getOwnPropertyDescriptor(proto, 'checked');
        if (desc?.set) desc.set.call(radio, true);
        else radio.checked = true;
      } catch(e) { radio.checked = true; }
      try { radio.dispatchEvent(new Event('input', { bubbles:true })); } catch(e) {}
      try { radio.dispatchEvent(new Event('change', { bubbles:true })); } catch(e) {}
    }
    return !!radio.checked;
  }

  function setBuySellMode(mode){
    // Werkelijke Barafranca-formulierstructuur (bevestigd via DevTools):
    // drankgroep: name=typebooze, values buybooze/sellbooze
    // drugsgroep: name=typedrugs, values buydrugs/selldrugs
    const wanted = mode === 'buy'
      ? [
          ['typebooze', 'buybooze'],
          ['typedrugs', 'buydrugs']
        ]
      : [
          ['typebooze', 'sellbooze'],
          ['typedrugs', 'selldrugs']
        ];

    let selected = 0;
    for (const [name, value] of wanted){
      const radio = document.querySelector(`input[type="radio"][name="${name}"][value="${value}"]`);
      if (!radio) continue;

      // Zet eerst de hele echte radiogroep leeg en activeer daarna exact
      // de waarde die de server verwacht.
      document.querySelectorAll(`input[type="radio"][name="${name}"]`).forEach(other => {
        if (other !== radio){
          try { other.checked = false; } catch(e) {}
        }
      });

      if (setRadioChecked(radio)) selected += 1;
    }

    return selected === 2;
  }

  function buildTradePlan(inventory){
    inventory = inventory || {rum:0,cocaine:0,total:0,items:{}};
    if (phase === 'buy') {
      return {
        mode:'buy',
        rum: Math.max(0, rumAmount - Number(inventory.rum || 0)),
        cocaine: Math.max(0, cokeAmount - Number(inventory.cocaine || 0)),
        items:{}
      };
    }

    const items = {};
    for (const [key, item] of Object.entries(inventory.items || {})){
      const amount = Math.max(0, Number(item?.amount || 0));
      if (amount > 0) items[key] = { key, label:item?.label || key, amount };
    }
    return { mode:'sell', rum:0, cocaine:0, items };
  }

  function tradePlanTotal(plan){
    if (!plan) return 0;
    if (plan.mode === 'sell') {
      return Object.values(plan.items || {}).reduce((sum, item) => sum + Math.max(0, Number(item?.amount || 0)), 0);
    }
    return Math.max(0, Number(plan.rum || 0)) + Math.max(0, Number(plan.cocaine || 0));
  }

  function tradePlanDescription(plan){
    if (!plan) return 'geen voorraad';
    if (plan.mode === 'sell') {
      const parts = Object.values(plan.items || {})
        .filter(item => Number(item?.amount || 0) > 0)
        .map(item => `${item.amount} ${item.label}`);
      return parts.length ? parts.join(' / ') : 'geen voorraad';
    }
    return `${Number(plan.rum || 0)} Rum / ${Number(plan.cocaine || 0)} Cocaine`;
  }

  function tradePlanComplete(plan){
    return tradePlanTotal(plan) === 0;
  }

  function fillSmugglingAmounts(plan=null){
    const actualPlan = plan || buildTradePlan(readSmugglingInventory());
    const root = document.querySelector('#game_container') || document.body;
    const allInputs = Array.from(root.querySelectorAll('table tr input')).filter(el => {
      const type = String(el.type || '').toLowerCase();
      return !['radio','checkbox','submit','button','hidden'].includes(type);
    });
    if (!allInputs.length) return false;

    // Eerst alle velden leegmaken, zodat nooit een oud aantal wordt meegestuurd.
    let fieldsOk = true;
    allInputs.forEach(input => { if (!setInput(input, 0)) fieldsOk = false; });

    const modeOk = setBuySellMode(phase);
    if (actualPlan.mode === 'sell') {
      for (const item of Object.values(actualPlan.items || {})){
        const input = allInputs.find(el => String(el.name || '').toLowerCase() === String(item.key).toLowerCase()) ||
          findTradeInput(/^$a/, item.key);
        if (!input || !setInput(input, item.amount)) fieldsOk = false;
      }
      return modeOk && fieldsOk;
    }

    const rum = findTradeInput(/^rum$/i, 'rum');
    const coke = findTradeInput(/^coca[iï]ne$|^cocaine$/i, 'cocaine');
    if (!rum || !coke) return false;
    return modeOk && fieldsOk && setInput(rum, actualPlan.rum) && setInput(coke, actualPlan.cocaine);
  }

  function findSmugglingSubmit(){
    const form = findSmugglingForm();
    if (!form || !onSmugglingPage()) return null;
    const root = form;
    const controls = Array.from(root.querySelectorAll(
      'button, input[type="button"], input[type="submit"], input[type="image"], a[onclick], a.button, a.btn'
    )).filter(el => !el.disabled && el.getAttribute('aria-disabled') !== 'true');

    // Eerst expliciete koop/verkoopknoppen, daarna de eerste echte submit in het smokkel-formulier.
    return controls.find(el => /koop\s*\/?\s*verkoop|buy\s*\/?\s*sell|\bkopen\b|\bverkopen\b/i.test(
      clean(mrbPtText([mrbPtLabel(el.value || ''),mrbPtLabel(el.textContent || ''),mrbPtLabel(el.title || ''),mrbPtLabel(el.alt || ''),el.name || ''].join(' ')))
    )) || null;
  }

  function fireMouseSequence(el){
    if (!el) return false;
    try { el.scrollIntoView({block:'center', inline:'center'}); } catch(e) {}
    try { el.focus({preventScroll:true}); } catch(e) { try { el.focus(); } catch(_) {} }
    try {
      for (const type of ['pointerdown','mousedown','pointerup','mouseup','click']) {
        const Ctor = type.startsWith('pointer') && typeof PointerEvent === 'function' ? PointerEvent : MouseEvent;
        el.dispatchEvent(new Ctor(type, { bubbles:true, cancelable:true, composed:true, view:window, button:0, buttons:type.endsWith('down')?1:0 }));
      }
      return true;
    } catch(e) { return false; }
  }

  function clickSmugglingSubmit(attempt=1){
    if (unsafeWindow.mrbSessionSafeMode?.active?.()) return false;
    const form = findSmugglingForm();
    const btn = findSmugglingSubmit();
    if (!btn || btn.disabled || btn.getAttribute('aria-disabled') === 'true') return false;

    try { btn.scrollIntoView({block:'center', inline:'center'}); } catch(e) {}
    try { btn.focus({preventScroll:true}); } catch(e) { try { btn.focus(); } catch(_) {} }

    // Niet iedere Barafranca-layout verwerkt HTMLElement.click() hetzelfde.
    // Gebruik daarom per deelpoging precies één andere verzendmethode. Zo
    // ontstaat geen dubbele aankoop, maar kan een genegeerde synthetische klik
    // bij de volgende poging wel betrouwbaar worden hersteld.
    if (attempt <= 1) {
      try { btn.click(); return true; } catch(e) {}
    }

    if (attempt === 2) {
      try { return fireMouseSequence(btn); } catch(e) {}
    }

    try {
      if (form?.requestSubmit && /^(submit|image)$/i.test(String(btn.type || ''))){
        form.requestSubmit(btn);
        return true;
      }
    } catch(e) {}

    // Laatste fallback voor formulieren met een normale submitknop maar zonder
    // werkende requestSubmit-implementatie.
    try {
      if (form) {
        const ev = new Event('submit', {bubbles:true, cancelable:true});
        if (form.dispatchEvent(ev)) {
          HTMLFormElement.prototype.submit.call(form);
          return true;
        }
      }
    } catch(e) {}

    return false;
  }

  function inventorySignature(inv){
    if (!inv || inv.total == null) return null;
    return Object.entries(inv.items || {})
      .sort(([a],[b]) => a.localeCompare(b))
      .map(([key,item]) => `${key}:${Math.max(0, Number(item?.amount || 0))}`)
      .join('|');
  }

  async function waitForInventoryChange(beforeSig, timeoutMs=10000){
    const started = Date.now();
    while (Date.now() - started < timeoutMs){
      dndTouchAction();
      await sleep(400);
      const sig = inventorySignature(readSmugglingInventory());
      if (sig != null && sig !== beforeSig) return true;
    }
    return false;
  }

  async function waitForSmugglingForm(timeoutMs = 12000){
    const started = Date.now();
    let sawSmugglingRoute = false;

    while (Date.now() - started < timeoutMs){
      dndTouchAction();

      if (onSmugglingPage()) {
        sawSmugglingRoute = true;
        if (findSmugglingForm()) return true;
      } else if (sawSmugglingRoute) {
        // De Smokkelen-route was al zichtbaar en is daarna door een andere owner
        // overgenomen. Niet opnieuw navigeren binnen dezelfde D&D-transactie.
        return false;
      }

      // TEST18G: deze helper wacht alleen op de reeds aangevraagde SPA-overgang.
      // Hij mag nooit zelf opnieuw /smuggling.php aanvragen; dat veroorzaakte de
      // requeststorm waarbij Travel en Smokkelen elkaar bleven verdringen.
      await sleep(400);
    }

    return onSmugglingPage() && !!findSmugglingForm();
  }

  async function doSmugglingAction(){
    setCoreStage(phase === 'buy' ? 'BUY' : 'SELL', coreTargetCity);
    dndTouchAction();

    // TEST18G: precies één owner mag de overgang naar Smokkelen aanvragen.
    // Daarna uitsluitend wachten op de SPA-opbouw; geen interne hernavigatie-loop.
    if (!(onSmugglingPage() && findSmugglingForm())) {
      if (!loadPage('/smuggling.php')) {
        coreLastError = '';
        setCoreStage('WAIT_PAGE_OWNER', coreTargetCity);
        ui('Smokkelen-navigatie nog niet beschikbaar; D&D yield');
        return false;
      }
    }

    if (!(await waitForSmugglingForm(15000))){
      coreLastError = '';
      setCoreStage('WAIT_PAGE_OWNER', coreTargetCity);
      ui('Smokkelen-overgang onderbroken; volgende schedulerkans opnieuw');
      return false;
    }

    syncPhaseFromInventory('voorraad na reis');
    const completedPhase = phase;

    // Maximaal drie deelpogingen in dezelfde stad. Na iedere submit wordt de
    // echte voorraad opnieuw gelezen en worden alleen de nog ontbrekende
    // Rum/Cocaine-aantallen opnieuw ingevuld.
    for (let attempt=1; attempt<=3; attempt++){
      dndTouchAction();
      const beforeInventory = readSmugglingInventory();
      saveInventorySnapshot(beforeInventory);
      const plan = buildTradePlan(beforeInventory);

      if (tradePlanComplete(plan)) break;

      setCoreStage(completedPhase === 'buy' ? 'BUY_PARTIAL' : 'SELL_PARTIAL', coreTargetCity,
        `${tradePlanDescription(plan)} resterend`);
      ui(`${completedPhase === 'buy' ? 'kopen' : 'verkopen'}: nog ${tradePlanDescription(plan)}`);

      if (!fillSmugglingAmounts(plan)){
        await sleep(800);
        dndTouchAction();
        if (!fillSmugglingAmounts(plan)) {
          coreLastError = 'Smokkel-invoervelden niet beschikbaar';
          setCoreStage('ERROR', coreTargetCity, coreLastError);
          return false;
        }
      }

      await sleep(500);
      const beforeSig = inventorySignature(beforeInventory);
      if(unsafeWindow.mrbManualControl?.isPaused?.() || unsafeWindow.mrbSessionSafeMode?.active?.()) return false;
      if (!clickSmugglingSubmit(attempt)) {
        coreLastError = 'Koop/Verkoop-knop kon niet worden geactiveerd';
        setCoreStage('ERROR', coreTargetCity, coreLastError);
        return false;
      }

      dndTouchAction();
      const changed = await waitForInventoryChange(beforeSig, 15000);
      if (!changed) {
        if (attempt < 3) {
          ui(`deeltransactie ${attempt} niet bevestigd; alleen ontbrekende product opnieuw proberen`);
          await sleep(900);
          continue;
        }
        coreLastError = 'Knop geklikt, maar voorraad veranderde niet';
        setCoreStage('ERROR', coreTargetCity, coreLastError);
        return false;
      }

      coreTransactions += 1;
      GM_Set('mrb_dnd_core_transactions', coreTransactions);
      await sleep(700);
    }

    const finalInventory = readSmugglingInventory();
    saveInventorySnapshot(finalInventory);
    const fullyCompleted = completedPhase === 'buy'
      ? inventoryBuyComplete(finalInventory)
      : inventorySellComplete(finalInventory);

    if (!fullyCompleted) {
      const remain = buildTradePlan(finalInventory);
      coreLastError = `deeltransactie open: ${tradePlanDescription(remain)}`;
      setCoreStage(completedPhase === 'buy' ? 'BUY_PARTIAL' : 'SELL_PARTIAL', coreTargetCity, coreLastError);
      ui(`${completedPhase === 'buy' ? 'koop' : 'verkoop'} deels gelukt; alleen ontbrekende product blijft open`);
      return false;
    }

    GM_Set(K_LAST_ACTION, Date.now());
    coreLastError = '';
    if (completedPhase === 'buy') markHourlyBuySuccess();
    syncPhaseFromInventory('voorraad na volledige transactie');

    if (completedPhase === 'sell') {
      // TEST18E: na verkopen niet wachten op een volgende prijscyclus. De huidige
      // markt is al bekend; bepaal direct opnieuw de goedkoopste koopstad. Dit
      // zorgt er ook voor dat een optimale lokale verkoop altijd VOOR een nieuwe
      // reis wordt afgehandeld.
      nextCheckTs = 0;
      GM_Set(K_NEXT_CHECK, 0);
      phase = 'buy';
      GM_Set(K_PHASE, phase);
      ui('volledig verkocht; actuele goedkoopste koopstad opnieuw bepalen');
    } else {
      scheduleNextPriceCheck();
      ui('Rum en Cocaine volledig gekocht; wachten op volgende verkoopmogelijkheid');
    }

    setCoreStage('RETURN', coreTargetCity);
    await sleep(1500);
    dndTouchAction();
    return true;
  }

  async function readPricesAndAct(){
    dndTouchAction();

    const pending = getPendingAction();
    if (pending){
      phase = pending.phase;
      GM_Set(K_PHASE, phase);
      coreTargetCity = pending.city;
      const current = getCurrentCity();

      // Alleen een pending doelstad die door travelTo() als werkelijk AANGEKOMEN
      // is gemarkeerd mag direct de koop/verkoop hervatten. Een oude marktkeuze
      // die toevallig gelijk is aan de huidige stad wordt eerst ongeldig gemaakt
      // en hieronder opnieuw via de actuele Travel-prijzen bepaald.
      if (pending.arrived && current && current === pending.city){
        clearExpiredFlightRetry();
        setCoreStage('RESUME_TRANSACTION', pending.city);
        const actionOk = await doSmugglingAction();
        if (actionOk) clearPendingAction();
        return;
      }

      // Tijdens de SPA-overgang na een bewezen reis kan de headerstad kort leeg
      // zijn. Ook dit pad is daarom alleen toegestaan met de arrival-marker.
      if (pending.arrived && !current && onSmugglingPage() && findSmugglingForm()){
        clearExpiredFlightRetry();
        setCoreStage('RESUME_TRANSACTION', pending.city);
        const actionOk = await doSmugglingAction();
        if (actionOk) clearPendingAction();
        return;
      }

      if (!pending.arrived && current && current === pending.city){
        const pendingPhase = pending.phase;
        clearPendingAction();
        phase = pendingPhase;
        GM_Set(K_PHASE, phase);
        coreLastError = '';
        setCoreStage('REVALIDATE_PRICES', null);
        ui(`oude ${pendingPhase === 'sell' ? 'verkoop' : 'koop'}doelstad wordt opnieuw gevalideerd via actuele Travel-prijzen`);
        // Niet returnen naar een lokale transactie; de normale prijsroute hieronder
        // wordt in de volgende Unified kans schoon uitgevoerd.
        return;
      }

      const retryWait = flightRetryWaitMs();
      if (retryWait > 0) {
        // TEST18C: een markt-afhankelijke doelstad mag niet over een lopende
        // vluchttimer heen worden bewaard. De koop/verkoopfase blijft leidend,
        // maar de stad wordt vrijgegeven zodat na het vrijkomen van Travel eerst
        // de actuele prijzen opnieuw worden gelezen.
        const pendingPhase = pending.phase;
        clearPendingAction();
        phase = pendingPhase;
        GM_Set(K_PHASE, phase);
        setCoreStage('WAIT_TRAVEL_TIMER', null);
        ui(`openstaande ${pendingPhase === 'sell' ? 'verkoop' : 'koop'} wacht op reistimer ~${Math.max(1, Math.ceil(retryWait/60000))}m; doelstad wordt daarna opnieuw bepaald`);
        return;
      }
      const windowState = dndTravelWindowState();
      if (!windowState.allowed) {
        revokeTravelNavigation();
        // Ook over een gesloten prijs-/reisvenster mag geen oude marktstad
        // worden meegedragen. Alleen de transactie-intentie blijft bestaan.
        const pendingPhase = pending.phase;
        clearPendingAction();
        phase = pendingPhase;
        GM_Set(K_PHASE, phase);
        setCoreStage('WAIT_TRAVEL_WINDOW', null);
        ui(`${windowState.label}; openstaande ${pendingPhase === 'sell' ? 'verkoop' : 'koop'} blijft bewaard, doelstad wordt opnieuw bepaald`);
        return;
      }
      setCoreStage('RESUME_TRAVEL', pending.city);
      if (travelReady()) await travelTo(pending.city);
      return;
    }

    setCoreStage('CHECK_PRICES', null);
    const windowState = dndTravelWindowState();
    if (!windowState.allowed) {
      revokeTravelNavigation();
      setCoreStage('WAIT_TRAVEL_WINDOW', coreTargetCity);
      ui(`${windowState.label}; prijscontrole/reis wordt uitgesteld`);
      return;
    }
    const flightState = getFlightState();
    if (!flightState.ready) {
      revokeTravelNavigation();
      setRetryAfterFlight(flightState.waitMs || syncedFlightWaitMs() || 60_000, flightState.reason);
      setCoreStage('WAIT_TRAVEL_TIMER', coreTargetCity);
      ui(flightState.fresh
        ? `wacht op reistimer ~${Math.max(1, Math.ceil(flightState.waitMs/60000))}m`
        : 'wacht op verse vluchttimer-sync');
      return;
    }
    authorizeTravelNavigation();

    // TEST23D: ELKE nieuwe marktbeslissing begint met live voorraadcontrole op
    // Smokkelen. Een oude snapshot (zelfs als die technisch nog "vers" is) mag
    // nooit bepalen of we naar de goedkoopste of duurste stad reizen. De snapshot
    // is daarna alleen een korte overdracht naar Travel binnen dezelfde cyclus.
    let inventorySnapshot = getInventorySnapshot();
    if (!marketInventoryValidated()){
      revokeTravelNavigation();
      setCoreStage('CHECK_INVENTORY', null);
      if (!onSmugglingPage() || !findSmugglingForm()){
        ui('eerst actuele volledige smokkelvoorraad controleren');
        loadPage('/smuggling.php');
        return;
      }
      const liveInventory = readSmugglingInventory();
      if (liveInventory.total == null){
        ui('voorraad nog niet leesbaar');
        return;
      }
      saveInventorySnapshot(liveInventory);
      inventorySnapshot = getInventorySnapshot();
      marketInventoryValidatedAt = Date.now();
      const desiredPhase = Number(liveInventory.total || 0) > 0 ? 'sell' : 'buy';
      if (phase !== desiredPhase){
        phase = desiredPhase;
        GM_Set(K_PHASE, phase);
      }
      nextCheckTs = 0;
      GM_Set(K_NEXT_CHECK, 0);
      ui(Number(liveInventory.total || 0) > 0 ? 'actuele voorraad gevonden: eerst alles verkopen' : 'actueel geen voorraad: kooproute bepalen');
      loadPage('/?module=Travel');
      return;
    }

    // Is de korte overdracht intussen verloren/te oud, dan opnieuw live meten.
    if (!inventorySnapshot){
      clearMarketInventoryValidation();
      setCoreStage('CHECK_INVENTORY', null);
      ui('voorraadbevestiging verlopen; opnieuw live controleren');
      loadPage('/smuggling.php');
      return;
    }

    if (phase === 'sell' && Number(inventorySnapshot.total || 0) <= 0){
      phase = 'buy'; GM_Set(K_PHASE, phase);
    } else if (phase === 'buy' && Number(inventorySnapshot.total || 0) > 0){
      phase = 'sell'; GM_Set(K_PHASE, phase);
    }

    // Vlak voordat D&D Travel nodig heeft voor marktprijzen/doelstad, controleert
    // het opnieuw of een stad-afhankelijke groepsactie inmiddels actief is.
    const blockerBeforeTravel = dndBlockingGroupTransaction();
    if (blockerBeforeTravel) {
      parkForGroupTransaction(blockerBeforeTravel, 'prijsroute wacht op groepsactie');
      return;
    }

    if (!onTravelPage()){
      if (!loadPage('/?module=Travel')) return;
    }

    // Navigatie-aanvraag is niet hetzelfde als pagina-eigendom. Crimes/Cars kan
    // Travel terecht preempten. Lees prijzen daarom pas nadat Travel werkelijk
    // zichtbaar en opgebouwd is. Wordt de pagina tussentijds overgenomen, yield
    // dan schoon terug aan de Unified Scheduler in plaats van ERROR te zetten.
    const priceMatrix = await waitForTravelPriceMatrix(8000);
    if (!priceMatrix){
      revokeTravelNavigation();
      const flightWait = flightRetryWaitMs();
      if (flightWait > 0) {
        setCoreStage('WAIT_TRAVEL_TIMER', null);
        coreLastError = '';
        ui(`wacht op reistimer ~${Math.max(1, Math.ceil(flightWait/60000))}m; geen Travel-request voor serverdeadline`);
        return;
      }
      setCoreStage('WAIT_PAGE_OWNER', coreTargetCity);
      coreLastError = '';
      ui('Travel onderbroken/overgenomen; D&D wacht op nieuwe schedulerkans');
      return;
    }

    inventorySnapshot = inventorySnapshot || getInventorySnapshot();
    const target = chooseTarget(priceMatrix, inventorySnapshot);
    if (!target){
      coreLastError = phase === 'sell' ? 'geen complete prijsdekking voor voorraad' : 'geen complete prijsdekking voor kooplijst';
      setCoreStage('ERROR', null, coreLastError);
      ui(coreLastError);
      await sleep(5000);
      return;
    }

    // De live voorraadbevestiging is nu verbruikt voor precies deze marktkeuze.
    // Een volgende marktkeuze (na koop/verkoop of na stale-target herstel) moet
    // opnieuw via Smokkelen lopen.
    clearMarketInventoryValidation();
    setPendingAction(target.city, phase);
    const actionText = phase === 'buy' ? 'laagste Cocaineprijs' : 'hoogste Cocaineprijs';
    ui(`${actionText}: ${target.city} ($${Math.round(target.cocainePrice).toLocaleString('en-US')})`);

    const current = getCurrentCity();

    // Als de huidige stad al optimaal is voor de actuele fase, handel hier eerst.
    // Dus: hoogste Cocaineprijs + voorraad => lokaal verkopen; laagste Cocaineprijs
    // + koopfase => lokaal kopen. Alleen wanneer de optimale stad elders ligt, reizen.
    if (current !== target.city){
      const blocker = dndBlockingGroupTransaction();
      if (blocker) {
        parkForGroupTransaction(blocker, 'optimale doelstad ligt elders');
        return;
      }
      if (!travelReady()){
        const wait = syncedFlightWaitMs() || parseTimer(readTravelTimerText()) || 60_000;
        setRetryAfterFlight(wait, 'doelstad voor koop/verkoop nog niet bereikbaar');
        // TEST18C: target is gebaseerd op de huidige marktprijzen. Als reizen nu
        // niet kan, is die stad mogelijk verouderd tegen de tijd dat Travel vrij is.
        // Bewaar daarom alleen buy/sell, niet de marktstad.
        const deferredPhase = phase;
        clearPendingAction();
        phase = deferredPhase;
        GM_Set(K_PHASE, phase);
        setCoreStage('WAIT_TRAVEL_TIMER', null);
        ui(`wacht op reistimer ~${Math.ceil(wait/60000)}m; prijzen en doelstad worden daarna opnieuw bepaald`);
        return;
      }

      const okTravel = await travelTo(target.city);
      if (okTravel) markPendingArrival(target.city);
      if (!okTravel){
        // WAIT_GROUP_TRANSACTION/WAIT_TRAVEL_TIMER zijn bewuste scheduler-yields,
        // geen reisfout. De volgende geldige kans herberekent prijzen/doelstad.
        if (/^(?:WAIT_GROUP_TRANSACTION|WAIT_TRAVEL_TIMER|WAIT_TRAVEL_WINDOW)$/.test(String(coreStage || ''))) return;
        coreLastError = 'reizen mislukt';
        setCoreStage('ERROR', target.city, coreLastError);
        ui('reizen mislukt, retry');
        await sleep(5000);
        return;
      }

      // Geef de SPA tijd om de nieuwe stad en reisbevestiging te verwerken,
      // maar houd de volledige D&D-transactie onder dezelfde actielease.
      setCoreStage('OPEN_SMUGGLING', target.city);
      await sleep(1200);
      dndTouchAction();
    }

    const actionOk = await doSmugglingAction();
    if (actionOk) clearPendingAction();
    if (!actionOk && coreStage !== 'ERROR') {
      coreLastError = 'koop/verkoopactie niet uitgevoerd';
      setCoreStage('ERROR', target.city, coreLastError);
    }
  }

  async function loop(){
    if (!on || busy) return;
    busy = true;

    try {
      // De zichtbare voorraad op Smokkelen is altijd leidend boven een oude opgeslagen fase.
      syncPhaseFromInventory('voorraad herkend');
      ensureHourlyBuyObligation();
      applyHourlyPriorityFromInventory('uurkoopcontrole');
      if (typeof gm_isGateVisible === 'function' && gm_isGateVisible()){
        ui('pauze gate/captcha');
        await sleep(5000);
        return;
      }

      // TEST18D: een eerder op de Travel-pagina bevestigde vluchtcooldown is
      // serverwaarheid. Zolang die deadline loopt, mag D&D Travel niet opnieuw
      // openen. Staat D&D nog op Travel, geef die gedeelde pagina eenmalig vrij.
      const parkedFlightWait = flightRetryWaitMs();
      if (parkedFlightWait > 0) {
        revokeTravelNavigation();
        setCoreStage('WAIT_TRAVEL_TIMER', null);
        coreLastError = '';
        if (onTravelPage()) loadPage('/information.php');
        ui(`wacht op reistimer ~${Math.max(1, Math.ceil(parkedFlightWait/60000))}m; geen Travel-polling`);
        await sleep(Math.min(Math.max(parkedFlightWait, 5000), 60_000));
        return;
      }

      // Nieuwe logica:
      // Na succesvolle koop/verkoop wachten tot de volgende prijswissel (:00 of :30).
      // Tijdens wachten niet naar Smokkelen blijven navigeren.
      if (!priceCheckDue()){
        // Tijdens de wachttijd nooit zelf naar D&D/Smokkelen navigeren.
        // Alleen wanneer de gebruiker daar al staat mag de zichtbare voorraad worden gelezen.
        if (onSmugglingPage()) syncPhaseFromInventory('voorraad voor wachttijd');
        // Na een succesvolle koop staat fase al op sell, maar de geplande
        // prijs-/vluchtwachttijd moet gewoon blijven gelden. Alleen wanneer er
        // helemaal geen geldige wachttijd is, mag voorraad direct verkopen.
        if (phase === 'sell' && (!nextCheckTs || nextCheckTs <= Date.now())) {
          nextCheckTs = 0;
          GM_Set(K_NEXT_CHECK, 0);
          ui('voorraad aanwezig en geen wachttijd: direct verkopen');
        } else {
          ui(phase === 'sell'
            ? 'gekocht: wachten op volgende verkoopmogelijkheid'
            : 'geen voorraad: wachten op volgend verkoopmoment');
          await sleep(Math.min(Math.max(nextCheckTs - Date.now(), 5000), 60_000));
          return;
        }
      }

      await readPricesAndAct();
    } catch(e){
      try { console.warn('[MRB D&D]', e); } catch(_) {}
      ui('fout, retry');
      await sleep(5000);
    } finally {
      busy = false;
      if (on) {
        mrbClearTimeout(loopTimer);
        const parkedFlightWait = flightRetryWaitMs();
        const wait = parkedFlightWait > 0
          ? Math.min(Math.max(parkedFlightWait, 5000), 60_000)
          : (priceCheckDue() ? 3000 : Math.min(Math.max(nextCheckTs - Date.now(), 5000), 60_000));
        loopTimer = mrbSetTimeout(loop, wait);
      }
    }
  }

  function start(){
    if (on) return;
    saveSettings();
    on = true;
    GM_Set(K_ON, true);

    if (nextCheckTs && Date.now() >= nextCheckTs) {
      nextCheckTs = 0;
      GM_Set(K_NEXT_CHECK, 0);
    }

    ui('start');
    loop();
  }

  function stop(){
    on = false;
    GM_Set(K_ON, false);
    mrbClearTimeout(loopTimer);
    retryAfterFlightTs = 0;
    GM_Set(K_RETRY_AFTER, 0);
    setCoreStage('IDLE', null);
    dndReleaseAction();
    ui('gestopt');
  }

  block.querySelector('#dndToggle')?.addEventListener('click', () => {
    on ? stop() : start();
  });

  block.querySelector('#dndSave')?.addEventListener('click', saveSettings);

  block.querySelector('#dndResetPhase')?.addEventListener('click', () => {
    phase = 'buy';
    nextCheckTs = 0;
    GM_Set(K_PHASE, phase);
    GM_Set(K_NEXT_CHECK, 0);
    retryAfterFlightTs = 0;
    GM_Set(K_RETRY_AFTER, 0);
    clearPendingAction();
    ui('fase reset naar kopen');
  });

  [block.querySelector('#dndRumAmount'), block.querySelector('#dndCokeAmount')].forEach(inp => {
    if (!inp) return;
    inp.addEventListener('change', saveSettings);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveSettings();
      }
    });
  });

  // D&D heeft nog maar één runtimepad: de bestaande trade-loop.
  // Alle timeouts lopen via mrbSetTimeout en daarmee via de Unified timerkernel.
  ensureHourlyBuyObligation();

  ui();
  if (on) mrbSetTimeout(loop, 1500);
})();

// =====================================================================
// CC ONE-SHOT OPS (alleen via Control Center / mobile button)
// - Buy Handgun (.45 Colt Command Officers ASP-Series)  -> terug naar /information.php
// - Buy Armor (Bulletproof Vest)                        -> terug naar /information.php
// - Travel Detroit / Chicago                             -> terug naar /information.php
// =====================================================================
;(function CC_OneShotShopTravel(){
  'use strict';

  // --- Lock zodat je niet 2 one-shots tegelijk draait ---
  const K_LOCK_UNTIL = 'cc.oneshot.lockUntil';
  const LOCK_MS = 90_000;

  const sleep = (ms)=>new Promise(r=>mrbSetTimeout(r, ms));

  const loadPage = (function(){
    const blocked=()=>{ try{return !!unsafeWindow.mrbSessionSafeMode?.active?.();}catch(_){return false;} };
    try{
      const gui = unsafeWindow?.omerta?.GUI?.container;
      if (unsafeWindow.mrbNavigate) return (p)=> blocked()?false:unsafeWindow.mrbNavigate(p,{source:'module'});
      if (gui && typeof gui.loadPage === 'function') return (p)=> blocked()?false:unsafeWindow.mrbNavigate?.(p,{source:'module'}) ?? false;
    }catch{}
    return (p)=>{
      if (blocked()) return false;
      if (p.startsWith('?')) location.search = p;
      else if (p.startsWith('#')) unsafeWindow.mrbNavigate ? unsafeWindow.mrbNavigate(p,{source:'fallback'}) : (location.hash = p.slice(1));
      else unsafeWindow.mrbNavigate ? unsafeWindow.mrbNavigate(p,{source:'fallback'}) : (location.href = p);
    };
  })();

  function lockAcquire(){
    const until = Number(GM_Get(K_LOCK_UNTIL, 0)) || 0;
    if (Date.now() < until) return false;
    GM_Set(K_LOCK_UNTIL, Date.now() + LOCK_MS);
    return true;
  }
  function lockRelease(){
    GM_Set(K_LOCK_UNTIL, 0);
  }

  function captchaActief(){
    return document.getElementById('recaptcha-popup') !== null;
  }

  async function waitGateClear(maxMs=120_000){
    const t0 = Date.now();
    while (typeof gm_isGateVisible === 'function' && gm_isGateVisible()){
      if (Date.now() - t0 > maxMs) return false;
      await sleep(2500);
    }
    return true;
  }

  function safeClick(el){
    try{ el.click(); }
    catch{ el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window})); }
  }

  // -------------------------
  // SHOP: Handgun
  // -------------------------
  async function buyHandgun(){
    if (!lockAcquire()) return;
    try{
      if (!(await waitGateClear())) return;

      loadPage('/?module=Shop&action=display_section&id=8');
      await sleep(1300);

      if (!(await waitGateClear())) return;
      if (captchaActief()) return; // laat captcha staan

      const NAME = '.45 Colt Command Officers ASP-Series';

      const boxes = Array.from(document.querySelectorAll('div.expandmiddleDiv'));
      const box = boxes.find(b => (b.textContent || '').includes(NAME));

      let a = null;
      if (box){
        a = box.querySelector('a[href*="action=buy_item"][href*="item=1"]')
         || Array.from(box.querySelectorAll('a')).find(x => /\(Buy\)/i.test(x.textContent || ''));
      }
      // fallback (als layout ooit afwijkt)
      if (!a){
        a = document.querySelector('a[href*="module=Shop"][href*="action=buy_item"][href*="item=1"]')
         || document.querySelector('a[href*="action=buy_item"][href*="item=1"]');
      }

      if (!a){
        // niets gevonden -> terug naar info
        loadPage('/information.php');
        return;
      }

      safeClick(a);
      await sleep(900);

      if (captchaActief()) return; // niet weg navigeren; eerst oplossen
      loadPage('/information.php');
    } finally {
      // lock altijd vrijgeven (ook bij errors)
      lockRelease();
    }
  }

  // -------------------------
  // SHOP: Armor (Bulletproof Vest)
  // -------------------------
  async function buyArmor(){
    if (!lockAcquire()) return;
    try{
      if (!(await waitGateClear())) return;

      loadPage('/?module=Shop&action=display_section&id=3');
      await sleep(1300);

      if (!(await waitGateClear())) return;
      if (captchaActief()) return;

      const NAME = 'Bulletproof Vest';

      // jouw voorbeeld: div met opacity + achtergrond
      const divs = Array.from(document.querySelectorAll('div'));
      const box = divs.find(d => (d.textContent || '').includes(NAME));

      let a = null;
      if (box){
        a = box.querySelector('a[href*="action=buy_item"][href*="item=8"]')
         || Array.from(box.querySelectorAll('a')).find(x => /available/i.test(x.textContent || ''));
      }
      // fallback
      if (!a){
        a = document.querySelector('a[href*="module=Shop"][href*="action=buy_item"][href*="item=8"]')
         || Array.from(document.querySelectorAll('a')).find(x => /available/i.test(x.textContent || '') && (x.getAttribute('href')||'').includes('action=buy_item'));
      }

      if (!a){
        loadPage('/information.php');
        return;
      }

      safeClick(a);
      await sleep(900);

      if (captchaActief()) return;
      loadPage('/information.php');
    } finally {
      lockRelease();
    }
  }

  // -------------------------
  // TRAVEL: Detroit / Chicago (hard travel logic)
  // -------------------------
  const CITY_TO_ID = { Det:0, Chi:1, Pal:2, NY:3, LV:4, Phi:5, Bal:6, Cor:7 };

  function promptOpen(){ return document.querySelector('.jqi') !== null; }

  function findTravelBtn(){
    return document.querySelector('button[name="jqi_state0_buttonTravel"][value="true"]')
      || document.querySelector('.jqi .jqibuttons button[name="jqi_state0_buttonTravel"]')
      || Array.from(document.querySelectorAll('button.jqibutton, .jqibuttons button, button.btn'))
           .find(b => /travel/i.test(mrbPtLabel(b.textContent || '')))
      || null;
  }

  function findAnchorById(id){
    return document.querySelector(`a[onclick="onTravelData(${id});"]`)
        || document.querySelector(`a[onclick^="onTravelData(${id})"]`)
        || null;
  }

  function clickCityByCode(code){
    const id = CITY_TO_ID[code];
    if (id == null) return false;

    try{
      if (typeof unsafeWindow.onTravelData === 'function'){
        unsafeWindow.onTravelData(id);
        return true;
      }
    }catch{}

    const a = findAnchorById(id);
    if (!a) return false;
    safeClick(a);
    return true;
  }

  async function waitPromptClose(timeout=5000){
    const t0 = Date.now();
    while (promptOpen()){
      if (Date.now()-t0 > timeout) return false;
      await sleep(200);
    }
    return true;
  }

  async function travelTo(code){
    if (!lockAcquire()) return;
    try{
      if (!(await waitGateClear())) return;

      loadPage('/?module=Travel');
      await sleep(1100);

      if (!(await waitGateClear())) return;
      if (captchaActief()) return;

      const ok = clickCityByCode(code);
      if (!ok){
        loadPage('/information.php');
        return;
      }

      // wacht tot prompt + klik Travel
      for (let i=0; i<30; i++){
        if (captchaActief()) return;
        if (promptOpen()){
          const btn = findTravelBtn();
          if (btn){
            safeClick(btn);
            break;
          }
        }
        await sleep(250);
      }

      await waitPromptClose(6000);
      await sleep(1200);

      if (captchaActief()) return;
      loadPage('/information.php');
    } finally {
      lockRelease();
    }
  }

// Centrale menuhelpers beschikbaar maken voor alle latere module-IIFE's.
// Deze modules staan bewust buiten de basis-IIFE en konden addBlock anders
// niet als identifier vinden, waardoor de planneropbouw voortijdig stopte.
try {
  globalThis.addBlock = addBlock;
  globalThis.GM_Get = GM_Get;
  globalThis.GM_Set = GM_Set;
  if (typeof unsafeWindow !== 'undefined') {
    unsafeWindow.addBlock = addBlock;
    unsafeWindow.GM_Get = GM_Get;
    unsafeWindow.GM_Set = GM_Set;
  }
} catch (_) {}
})();

// ==========================================================
// 5.8.46 HEIST SERVER-TIMER RACE UNLOCK
// - Heist controleert op Mijn Account eerst de echte Race-timer.
// - Staat Race aantoonbaar op cooldown, dan mag een stale Race-lock/START-plan Heist niet blokkeren.
// - Alleen stale Race-state wordt vrijgegeven; een echte Race op Nu blijft voorrang houden.
//
// 5.8.45 RACE LEADER RELEASE / HEIST RECOVERY
// - Race geeft zijn transaction-lock nu altijd vrij zodra de flow bewust
//   terugkeert naar Mijn Account.
// - Voorkomt stale WAITING_DRIVER/RUNNING die Heist na Race kan blokkeren.
// - De bestaande Race Driver/Leider handelingen blijven inhoudelijk gelijk.
// ==========================================================

// =====================================================================
// 1) RACEBLOK
// =====================================================================
try {
(function RaceScriptCombined(){
  function normalizeRaceRole(v){
    v = String(v || '').toLowerCase();
    // UI heet Driver, maar de bestaande werkende interne flow heet nog steeds 'slave'.
    return (v === 'slave' || v === 'driver') ? 'slave' : 'leader';
  }

  // persistent state
  let scriptAan       = GM_Get("race_scriptAan", false);
  let raceRole        = normalizeRaceRole(GM_Get("race_role", "leader")); // 'leader' | 'slave' (Driver in UI)
  GM_Set("race_role", raceRole);
  let raceAutoTravel  = GM_Get("race_autoTravel", false); // auto-travel voor driver
  const HOME_CITIES = ['Detroit','Chicago','Palermo','New York','Las Vegas','Philadelphia','Baltimore','Corleone'];
  let homeOn = GM_Get('race_hometown_on_v1',false) === true;
  let homeCity = String(GM_Get('race_hometown_city_v1',''));
  let homeTrip = null;
  let homeRetryAt = 0;
  let raceCorePhase = 'IDLE';
  const RACE_PT_RETRY_MS = 20000;
  let racePtRetryUntil = 0;
  let raceCoreDetail = 'gereed';
  let raceCoreUpdatedAt = Date.now();

  function raceRegistryState(phase, detail=''){
    raceCorePhase = String(phase || 'IDLE');
    raceCoreDetail = String(detail || '');
    raceCoreUpdatedAt = Date.now();
    try {
      unsafeWindow.mrbModuleStateRegistry?.set?.('Race', {
        phase: raceCorePhase,
        detail: raceCoreDetail,
        updatedAt: raceCoreUpdatedAt,
        running: !!scriptAan,
        role: raceRole
      });
    } catch(e) {}

    // TEST27S: passieve Race-fasen bezitten geen groeps-transactie. Dit voorkomt
    // dat WAITING_DRIVER of een terugkeer naar Mijn Account de centrale dispatcher,
    // Crimes/Cars of Session Manager onterecht blijft blokkeren.
    if (/^(?:IDLE|CHECK_TIMER|WAITING_DRIVER|DRIVER_WAIT_INVITE|DRIVER_READY_INFO|DRIVER_POST_RACE_HOME|POST_RACE_HOME|COOLDOWN|WAIT_UNKNOWN|OFF)$/i.test(raceCorePhase)) {
      try { unsafeWindow.mrbGroupTransaction?.release?.('race', `passieve Race-fase: ${raceCorePhase}`); } catch(_) {}
    }
  }

  // 5.8.40: centrale vrijgave van een afgeronde/gepauzeerde Race-actie.
  // In 5.8.38/5.8.39 werd deze helper wel aangeroepen maar nergens gedefinieerd,
  // waardoor callbacks met een ReferenceError stopten voordat Mijn Account kon openen.
  function raceReleaseAction(detail='Race-actie vrijgegeven'){
    raceCorePhase = 'IDLE';
    raceCoreDetail = String(detail || 'Race-actie vrijgegeven');
    raceCoreUpdatedAt = Date.now();
    try {
      unsafeWindow.mrbModuleStateRegistry?.set?.('Race', {
        phase:'IDLE', state:'IDLE', detail:raceCoreDetail, updatedAt:raceCoreUpdatedAt,
        running:!!scriptAan, role:raceRole
      });
    } catch(e) {}
    try { unsafeWindow.mrbGroupTransaction?.release?.('race',raceCoreDetail); } catch(_) {}
    return true;
  }

  // Alleen echte transactie-fasen blokkeren Heist. Idle/cooldown/info-wacht nooit.
  const RACE_ACTIVE_PHASE_RE = /^(?:STARTING|LEADER_OPEN|LEADER_INVITE|RUNNING|DRIVER_OPEN|DRIVER_ACCEPT|DRIVER_CAR|TRAVEL|CANCEL_PENDING|CANCELLING)$/;
  try {
    unsafeWindow.mrbRaceTransaction = Object.freeze({
      active:()=>RACE_ACTIVE_PHASE_RE.test(String(raceCorePhase||'').toUpperCase()),
      phase:()=>String(raceCorePhase||'IDLE'),
      release:()=>raceReleaseAction('extern vrijgegeven')
    });
  } catch(e) {}

  // persistente idle-planning
  const K_RACE_PLAN = 'race_idlePlan_v1'; // { type:'start'|'info', at:number, createdAt:number }

  // timers en helpers om dubbel-loop te voorkomen
  let failsafeTimer = null;
  let loopTimer     = null;

  // 5.8.36: Driver onthoudt kort dat hij voor de huidige uitnodiging al een auto
  // heeft ingestuurd. Als de Leider daarna annuleert, verdwijnt de ready/wachttekst.
  // Na enkele bevestigde lege Race-controles synchroniseert Driver opnieuw via Mijn Account.
  let driverAcceptedWatch = false;
  let driverAcceptedMisses = 0;
  // 5.8.50: onafhankelijke Driver-exit. Na een bevestigde/ingestuurde auto mag de
  // Driver niet afhankelijk blijven van de gedeelde Race loopTimer. Die timer kan door
  // een andere Race-callback worden vervangen. Deze aparte timer keert daarom altijd
  // terug naar Mijn Account zolang de Driver nog op een Race-pagina staat.
  let driverReadyExitTimer = null;
  function clearDriverReadyExit(){
    if (driverReadyExitTimer){ clearTimeout(driverReadyExitTimer); driverReadyExitTimer = null; }
  }
  function driverReadyHardExit(reason='Driver-race afgerond; terug naar Mijn Account'){
    clearDriverReadyExit();
    driverReadyExitTimer = setTimeout(()=>{
      driverReadyExitTimer = null;
      if(!scriptAan || raceRole!=='slave' || isLoggedOut()) return;
      if (/information\.php/i.test(location.href)) {
        raceReleaseAction(reason);
        return;
      }
      // Alleen Race zelf verlaten; nooit een andere modulepagina onverwacht onderbreken.
      if (!/races\.php/i.test(location.href)) return;
      raceRegistryState('DRIVER_POST_RACE_HOME', reason);
      clearRacePlan();
      raceReleaseAction(reason);
      guiLoad('/information.php');
      setTimeout(()=>{
        if(!scriptAan || raceRole!=='slave' || isLoggedOut()) return;
        if (/information\.php/i.test(location.href)) checkAvailability(true);
      }, randomDelay(2500,4500));
    }, randomDelay(6500,9000));
  }

  const next = (fn, ms)=>{
    if(loopTimer) clearTimeout(loopTimer);
    loopTimer = setTimeout(fn, Math.max(0, ms || 0));
  };
  const clearAll = ()=>{
    if(loopTimer) clearTimeout(loopTimer);
    if(failsafeTimer) clearTimeout(failsafeTimer);
    clearDriverReadyExit();
  };

  const block = addBlock(`
    <h4>Race</h4>
    <div class="gm-row">
      <label style="display:flex;align-items:center;gap:6px;">
        <input type="radio" name="raceRole" value="leader" ${raceRole==='leader'?'checked':''}> Leider
      </label>
      <label style="display:flex;align-items:center;gap:6px;">
        <input type="radio" name="raceRole" value="slave" ${raceRole==='slave'?'checked':''}> Driver
      </label>
    </div>
    <div class="gm-row" style="align-items:center;gap:8px;">
      <button id="raceToggle" class="gm-btn">${scriptAan?'Stop':'Start'}</button>
      <div id="raceStatus" class="gm-status" style="margin:0;">
        ${scriptAan?'<span class="ok">✅ Actief</span>':'<span class="bad">⛔</span>'}
      </div>
    </div>
    <div class="gm-row" style="align-items:center;gap:8px;margin-top:4px;">
      <label style="display:flex;align-items:center;gap:6px;">
        <input type="checkbox" id="raceAutoTravel" ${raceAutoTravel?'checked':''}>
        Travel <span style="opacity:.85">(driver: naar race-stad reizen)</span>
      </label>
    </div>
    <div id="raceHomeSettings" style="margin-top:6px;border-top:1px solid rgba(255,214,102,.16);padding-top:6px">
      <label><input type="checkbox" id="raceHomeOn"> Automatisch terug naar hometown</label>
      <div class="gm-row" style="margin-top:4px"><span>Hometown:</span><select id="raceHomeCity"><option value="">Kies stad</option>${HOME_CITIES.map(c=>'<option value="'+c+'">'+c+'</option>').join('')}</select></div>
      <div id="raceHomeHint" style="font-size:11px;opacity:.9"></div>
    </div>
  `,'01-race');

  const $jq = ()=> (unsafeWindow.$ || unsafeWindow.jQuery || null);


  const guiLoad = (path)=>{
    if (unsafeWindow.mrbNavigate?.(path,{source:'race'})) return true;
    try { unsafeWindow.omerta.GUI.container.loadPage(path); return true; }
    catch {
      // Gebruik voor Race altijd de normale pagina-URL; nooit een half geladen
      // fragment in de bestaande game-container laten staan.
      if (path.startsWith('/')) location.href = path;
      else location.href = '/'+path.replace(/^\//,'');
      return true;
    }
  };

  function randomDelay(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
  function actionDelay(){ return (typeof unsafeWindow.mrbVarDelayMs === 'function') ? unsafeWindow.mrbVarDelayMs() : randomDelay(2000,5000); }

  function parseTimer(txt){
    return mrbPtDurationMs(txt) ?? 0;
  }

  // uniforme “moe van de race” detectie (NL + EN)
  const isTired = (text)=> /(Je\s*bent\s*nog\s*moe\s*van\s*je\s*vorige\s*race|still\s*tired\s*from\s*your\s*last\s*race)/i.test(text);

  // Driver-ready/wachtstatus (NL + EN). De NL-pagina toont o.a.
  // "Je hebt een auto geselecteerd om mee te racen" en "Je bent klaar voor de race".
  const alreadyAcceptedMsg = (text) =>
    /You're ready for the race/i.test(text) ||
    /wait for the race to end/i.test(text) ||
    /Je\s*hebt\s*een\s*auto\s*geselecteerd\s*om\s*mee\s*te\s*racen/i.test(text) ||
    /Je\s*bent\s*klaar\s*voor\s*de\s*race/i.test(text) ||
    /wacht(?:en)?\s*tot\s*de\s*race/i.test(text);

  // Driver-ready is geen wachtpagina meer: na bevestiging keert Driver terug naar Mijn Account.


  // ---------- UITLOG-GUARD ----------
  function isLoggedOut(){ return gm_isGateVisible(); }

  function loadRacePlan(){
    try{
      const raw = GM_Get(K_RACE_PLAN, '');
      if (!raw) return null;
      if (typeof raw === 'string') return JSON.parse(raw);
      if (typeof raw === 'object') return raw;
    }catch{}
    return null;
  }

  function saveRacePlan(plan){
    try{
      GM_Set(K_RACE_PLAN, JSON.stringify(plan));
    }catch{
      GM_Set(K_RACE_PLAN, plan);
    }
    return plan;
  }

  function clearRacePlan(){
    try{ GM_Set(K_RACE_PLAN, ''); }catch{}
  }

  function armStoredRacePlan(){
    if(!scriptAan || Date.now()<racePtRetryUntil) return false;

    const plan = loadRacePlan();
    if (!plan || !plan.type || !plan.at) return false;

    const wait = Math.max(0, plan.at - Date.now());


    next(()=>{
      if(!scriptAan || Date.now()<racePtRetryUntil) return;

      const latest = loadRacePlan();
      if (!latest || !latest.type || !latest.at) return;

      const remaining = latest.at - Date.now();
      if (remaining > 250){
        armStoredRacePlan();
        return;
      }

      if (latest.type === 'start'){
        clearRacePlan();
        if (isLoggedOut()) return pauseForGate('Geplande racestart tijdens gate');
        if (raceRole === 'leader') leader_startRace();
        else slave_startRace();
        return;
      }

      if (latest.type === 'info'){
        clearRacePlan();
        if (isLoggedOut()) return pauseForGate('Geplande info-check tijdens gate');
        guiLoad('/information.php');
        next(()=>checkAvailability(true), randomDelay(3000,6000));
        return;
      }

      clearRacePlan();
    }, wait);

    return true;
  }

  function planRaceStart(){
    // Leider krijgt altijd ruim de tijd om de uitnodiging eerst aan te maken.
    // De oude vensters overlapten (Leider 4-10s, Driver 10-15s), waardoor de
    // Driver soms tegelijk of zelfs eerder op de racepagina aankwam.
    const delay = (raceRole === 'leader')
      ? randomDelay(3000,7000)
      : randomDelay(8000,12000);

    saveRacePlan({
      type: 'start',
      at: Date.now() + delay,
      createdAt: Date.now(),
      role: raceRole
    });

    armStoredRacePlan();
  }

  function planInfoRecheck(waitMs){
    // Een cooldown/info-wachtmoment is geen actieve Race-transactie.
    // Geef de Core Planner daarom direct weer vrij.
    raceReleaseAction();
    // Race-cooldown mag een eerder beschikbare hometown-vlucht niet uitstellen.
    if(homeEnabled() && /information\.php/i.test(location.href)){
      const city=homeCurrentCity(), raw=homeFlightTimer();
      const flightWait=parseTimer(raw);
      if(city && city!==homeCity && flightWait>0) waitMs=Math.min(waitMs,flightWait+1000);
    }
    saveRacePlan({
      type: 'info',
      at: Date.now() + Math.max(0, waitMs),
      createdAt: Date.now()
    });

    armStoredRacePlan();
  }

  function bootstrapRaceIdle(){
    if(!scriptAan || Date.now()<racePtRetryUntil) return;
    if (isLoggedOut()) return pauseForGate('bootstrapRaceIdle: uitgelogd');

    const existingPlan = loadRacePlan();
    if (existingPlan && existingPlan.type && existingPlan.at){
      armStoredRacePlan();
      return;
    }

    if (/information\.php/i.test(location.href)){
      checkAvailability(true);
      return;
    }

    guiLoad('/information.php');
    next(()=>checkAvailability(true), randomDelay(3000,6000));
  }

  function pauseForGate(reason=''){
    if(!scriptAan) return;
    clearAll();
    raceReleaseAction();

    try{ console.log('[Race] Pauze (gate):', reason || gm_gateReason()); }catch{}

    next(()=>{
      if(!scriptAan) return;
      if (gm_isGateVisible()) return pauseForGate(reason);
      bootstrapRaceIdle();
    }, 5000);
  }

  function paint(){
    q('#raceToggle',block).textContent = scriptAan ? 'Stop' : 'Start';
    q('#raceStatus',block).innerHTML  = scriptAan
      ? `<span class="ok">✅ Actief</span>`
      : '<span class="bad">⛔</span>';

    q('#raceHomeSettings',block).style.display = raceRole==='leader' ? '' : 'none';
    q('#raceHomeOn',block).checked = homeOn;
    q('#raceHomeCity',block).value = homeCity;
    q('#raceHomeCity',block).disabled = !homeOn;
    const travelEl = q('#raceAutoTravel', block);
    if (travelEl){
      travelEl.checked = !!raceAutoTravel;
      travelEl.title   = 'Als dit aan staat mag de driver automatisch naar de race-stad reizen.';
    }
  }

  function stopRaceScript(reason){
    if(homeTrip){homeTrip=null;unsafeWindow.mrbGroupTransaction?.release?.('race','hometown gestopt');}
    raceReleaseAction();
    scriptAan = false;
    GM_Set("race_scriptAan", false);
    clearAll();
    clearRacePlan();
    paint();
    try { console.warn('[Race] Gestopt:', reason); } catch {}
  }

  // ===================================================================
  // Auto-Travel helpers
  // ===================================================================
  const RACE_NAME_TO_CODE = {
    'philadelphia':'Phi',
    'baltimore'   :'Bal',
    'corleone'    :'Cor',
    'palermo'     :'Pal',
    'new york'    :'NY',
    'detroit'     :'Det',
    'chicago'     :'Chi',
    'las vegas'   :'LV'
  };

  const RACE_CODE_TO_ID = {
    Det: 0,
    Chi: 1,
    Pal: 2,
    NY : 3,
    LV : 4,
    Phi: 5,
    Bal: 6,
    Cor: 7
  };

  function raceCityNameToCode(name){
    if (!name) return null;
    const key = name.trim().toLowerCase();
    return RACE_NAME_TO_CODE[key] || null;
  }

  function raceClickCityByCode(code){
    const id = RACE_CODE_TO_ID[code];
    if (id==null) return false;

    try{
      if (typeof unsafeWindow.onTravelData === 'function'){
        unsafeWindow.onTravelData(id);
        return true;
      }
    }catch{}

    const cityName = ({Det:'Detroit',Chi:'Chicago',NY:'New York',LV:'Las Vegas',Phi:'Philadelphia',Bal:'Baltimore',Cor:'Corleone',Pal:'Palermo'})[code];
    const a = document.querySelector(`a[onclick="onTravelData(${id});"]`)
           || document.querySelector(`a[onclick^="onTravelData(${id})"]`)
           || document.querySelector(`a[href*="CityId=${id}"]`)
           || Array.from(document.querySelectorAll('a')).find(el =>
                String(mrbPtCity(el.textContent || '')).replace(/\s+/g,' ').trim().toLowerCase() === String(cityName || '').toLowerCase()
              );
    if (!a) return false;

    try {
      a.click();
      a.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));
      return true;
    }catch(e){
      console.warn('[Race] raceClickCityByCode error', e);
    }
    return false;
  }

  function racePromptOpen(){
    return document.querySelector('.jqi') !== null;
  }

  function raceFindTravelButton(){
    return document.querySelector('button[name="jqi_state0_buttonTravel"][value="true"]')
      || document.querySelector('.jqi .jqibuttons button[name="jqi_state0_buttonTravel"]')
      || Array.from(document.querySelectorAll('button.jqibutton, .jqibuttons button, button.btn'))
           .find(b => /travel/i.test(mrbPtLabel(b.textContent || '')))
      || null;
  }

  // Hometown uses the existing Race callback and central group owner.
  function homeEnabled(){ return scriptAan && raceRole==='leader' && homeOn && HOME_CITIES.includes(homeCity); }
  function homeHint(msg){ q('#raceHomeHint',block).textContent=msg; }
  function homeCurrentCity(){
    const clean=v=>String(v||'').replace(/\s+/g,' ').trim();
    const top=clean(mrbPtCity(document.querySelector('.top-city-text a,.top-city-text,#cityName,.cityName')?.textContent));
    const exact=HOME_CITIES.find(c=>c.toLowerCase()===top.toLowerCase());
    if(exact)return exact;
    const root=document.querySelector('#game_container');
    for(const row of root?.querySelectorAll('tr')||[]){
      const cells=row.querySelectorAll(':scope > th,:scope > td');
      if(cells.length>=2 && /^(?:stad|city|huidige stad|current city)\s*:?$/i.test(clean(mrbPtLabel(cells[0].textContent)))){
        const city=HOME_CITIES.find(c=>c.toLowerCase()===clean(mrbPtCity(cells[cells.length-1].textContent)).toLowerCase());
        if(city)return city;
      }
    }
    return '';
  }
  function homeFlightTimer(){
    const root=document.querySelector('#game_container');
    for(const row of root?.querySelectorAll('tr')||[]){
      const cells=row.querySelectorAll(':scope > th,:scope > td');
      if(cells.length>=2 && /^(?:reis|travel|vlucht|flight|volgende reis|next travel|volgende vlucht|next flight)\s*[:?]?$/i.test(String(mrbPtLabel(cells[0].textContent||'')).trim()))
        return String(mrbPtTime(cells[cells.length-1].textContent||'')).replace(/\s+/g,' ').trim();
    }
    return '';
  }
  function homeBlocked(){
    if(isLoggedOut() || unsafeWindow.mrbManualControl?.isPaused?.() || unsafeWindow.mrbServerBackoff?.active?.() || unsafeWindow.mrbSessionSafeMode?.active?.())return true;
    if(unsafeWindow.mrbGroupTransaction?.blocked?.('race'))return true;
    const h=unsafeWindow.mrbHeistCoreControl?.getState?.();
    if(h?.enabled && /^(?:leader_start_pending|driver_start_pending|inviting|waiting|starting|started|driver|driver_accept|travel)$/i.test(h.phase||''))return true;
    const sp=unsafeWindow.mrbSpotRaidCoreV3?.getState?.();
    if(sp?.enabled && /^(?:OPEN_SPOT|INVITE_SENT|WAIT_DRIVER_READY|RECHECK_DRIVER_READY|WAIT_START|SECOND_PASS|SPOT_FINALIZE|DRIVER_ACCEPT_CLICKED|DRIVER_READY|DRIVER_WAIT_LEADER|DRIVER_WAIT_SERVER|DRIVER_TRAVEL)/i.test(sp.state||''))return true;
    return false;
  }
  function finishHomeTrip(msg,failed=false){
    homeTrip=null;
    homeRetryAt=failed?Date.now()+15000:0;
    homeHint(msg);
    raceReleaseAction(msg);
    unsafeWindow.mrbGroupTransaction?.release?.('race',msg);
    clearRacePlan();
    if(scriptAan){
      unsafeWindow.mrbNavigate?.('/information.php',{source:'race-hometown-return'});
      next(()=>checkAvailability(true),2000);
    }
  }
  function homeTravelStep(){
    const trip=homeTrip;
    if(!trip)return;
    if(!homeEnabled() || homeCity!==trip.city){finishHomeTrip('Hometown-reis afgebroken');return;}
    if(homeCurrentCity()===trip.city){finishHomeTrip('Aangekomen in '+trip.city);return;}
    if(Date.now()>trip.until){finishHomeTrip('Reis niet bevestigd; opnieuw controleren',true);return;}
    if(homeBlocked()){next(homeTravelStep,1000);return;}
    const root=document.querySelector('#game_container');
    const onTravel=/moduletravel/i.test(String(root?.className||'')) || !!document.querySelector('#module_Travel,.moduleTravel');
    if(!onTravel && !trip.confirmed && !trip.opened){
      if(Date.now()-trip.navAt>2500){
        trip.navAt=Date.now();
        unsafeWindow.mrbNavigate?.('/?module=Travel',{source:'race-hometown'});
      }
    } else if(onTravel && !trip.confirmed){
      if(!trip.opened && !racePromptOpen()){
        const id=RACE_CODE_TO_ID[raceCityNameToCode(trip.city)];
        const link=root?.querySelector('a[onclick^="onTravelData('+id+')"]');
        if(link && link.getClientRects().length){
          trip.opened=true;
          try{link.click();}catch(_){trip.opened=false;}
        }
      } else if(trip.opened){
        const btn=document.querySelector('.jqi button[name="jqi_state0_buttonTravel"][value="true"],.jqi button[name="jqi_state0_buttonTravel"]');
        if(btn && !btn.disabled && btn.getClientRects().length){
          trip.confirmed=true;
          try{btn.click();}catch(_){trip.confirmed=false;}
        }
      }
    }
    next(homeTravelStep,1000);
  }
  function homeBeforeRace(){
    if(!homeEnabled())return false;
    if(homeTrip)return true;
    const current=homeCurrentCity();
    if(current===homeCity){homeHint('In hometown: '+homeCity);return false;}
    if(!/information\.php/i.test(location.href)){
      next(goInfo,1000);return true;
    }
    const raw=homeFlightTimer();
    if(!current || !raw){
      homeHint('Stad/vliegtimer nog onbekend · Race blijft actief');
      return false;
    }
    if(!/^(?:Nu|Now|Ready)$/i.test(raw)){
      // Vluchtcooldown is geen Race-blokkade. Laat de gewone Race-flow door.
      homeHint('Terug naar '+homeCity+' zodra vliegen mogelijk is: '+raw+' · Race blijft actief');
      return false;
    }
    if(homeBlocked() || Date.now()<homeRetryAt){
      homeHint('Terugreis gereed; wacht op veilige groepsactie/navigatie');
      planInfoRecheck(5000);return true;
    }
    if(unsafeWindow.mrbGroupTransaction?.acquire?.('race','TRAVEL')!==true){
      planInfoRecheck(5000);return true;
    }
    clearAll();clearRacePlan();
    homeTrip={city:homeCity,until:Date.now()+45000,navAt:0,opened:false,confirmed:false};
    raceRegistryState('TRAVEL','Hometown: '+homeCity);
    homeHint('Terugvliegen naar '+homeCity);
    homeTravelStep();
    return true;
  }

  function raceAutoTravelToCityName(cityName){
    raceRegistryState('TRAVEL', 'naar racestad reizen');
    const code = raceCityNameToCode(cityName);
    if (!code){
      console.warn('[Race] Auto-Travel: stad niet herkend:', cityName);
      return;
    }
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('Auto-Travel gestart terwijl je uitgelogd bent');

    console.log('[Race] Auto-Travel naar', cityName, '(', code, ')');
    clearAll();
    guiLoad('/?module=Travel');
    next(()=>raceAutoTravelFlow(code), randomDelay(800,1500));
  }

  function raceAutoTravelFlow(code){
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('Auto-Travel flow: uitgelogd');

    const ok = raceClickCityByCode(code);
    if (!ok){
      return next(()=>raceAutoTravelFlow(code), 600);
    }

    next(()=>raceConfirmTravelAndBackToInfo(), randomDelay(700,1100));
  }

  function raceConfirmTravelAndBackToInfo(){
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('Auto-Travel confirm: uitgelogd');

    if (!racePromptOpen()){
      return next(raceConfirmTravelAndBackToInfo, 500);
    }

    const btn = raceFindTravelButton();
    if (!btn){
      return next(raceConfirmTravelAndBackToInfo, 500);
    }

    try { btn.click(); }catch{}

    let tries = 0;
    (function poll(){
      if(!scriptAan) return;
      if (isLoggedOut()) return pauseForGate('Auto-Travel poll: uitgelogd');

      if (!racePromptOpen() || tries>20){
        next(()=>{
          if(!scriptAan) return;
          if (isLoggedOut()) return pauseForGate('Auto-Travel klaar: uitgelogd bij terugkeer');
          clearRacePlan();
          guiLoad('/information.php');
          next(()=>checkAvailability(true), randomDelay(2000,4000));
        }, actionDelay());
        return;
      }
      tries++;
      setTimeout(poll, 250);
    })();
  }

  function raceFindFirstCityInText(text){
    if (!text) return null;
    const lower = text.toLowerCase();
    let bestName = null;
    let bestIdx  = Infinity;
    for (const name in RACE_NAME_TO_CODE){
      const idx = lower.indexOf(name);
      if (idx !== -1 && idx < bestIdx){
        bestIdx  = idx;
        bestName = name;
      }
    }
    return bestName;
  }

  // ===================================================================
  // SPECIALS
  // ===================================================================

  // LEIDER: "You started a race in Chicago. Please return there." → Cancel
  function handleLeaderReturnToRaceCity(body){
    if (raceRole!=='leader') return false;
    if (!/You started a race in/i.test(mrbPtText(body))) return false;

    const cancel = document.querySelector('input[type="submit"]:is([value="Cancel"],[value="Cancelar"],[value="Anular"])[data-oc-auto-filled="1"]')
                 || document.querySelector('input[type="submit"]:is([value="Cancel"],[value="Cancelar"],[value="Anular"])');
    if (!cancel) return false;

    console.log('[Race] Leader: race in andere stad -> Cancel & terug naar info');
    try { cancel.click(); } catch {}
    next(()=>{
      if (isLoggedOut()) return pauseForGate('Leader-cancel: uitgelogd na klik');
      clearRacePlan();
      guiLoad('/information.php');
      next(()=>checkAvailability(true), randomDelay(2000,4000));
    }, randomDelay(1500,3000));
    return true;
  }

  // COM TEST9: uitsluitend een expliciete Race-uitnodigingsrij kan reizen aanvragen.
  // Een algemene Travel-link op de SPA-pagina is geen geldige reisopdracht.
  function raceCurrentCity(){
    const top=String(mrbPtCity(document.querySelector('.top-city-text a,.top-city-text,#cityName,.cityName')?.textContent||'')).trim();
    const names=Object.keys(RACE_NAME_TO_CODE);
    const match=names.find(c=>new RegExp('\\b'+c.replace(/ /g,'\\s+')+'\\b','i').test(top));
    if(match)return match;
    const bg=[document.body?.style?.backgroundImage||'',getComputedStyle(document.body||document.documentElement).backgroundImage||''].join(' ');
    const m=bg.match(/backgrounds\/(detroit|chicago|newyork|lasvegas|philadelphia|baltimore|corleone|palermo)\.jpg/i);
    return m?({newyork:'new york',lasvegas:'las vegas'})[m[1].toLowerCase()]||m[1].toLowerCase():'';
  }
  function handleSlaveTravelToRaceCity(){
    if(raceRole!=='slave'||!raceAutoTravel||isLoggedOut())return false;
    const links=[...document.querySelectorAll('#game_container a')].filter(a=>/^(?:\(?\s*)(travel to this city to accept|reis naar deze stad o[mn] te accepteren)\s*\)?$/i.test(String(mrbPtText(a.textContent||'')).replace(/\s+/g,' ').trim()));
    for(const link of links){
      const cell=link.closest('td')||link.closest('tr')||link.parentElement;
      const full=String(mrbPtText(cell?.textContent||'')).replace(/\s+/g,' ').trim();
      // Alleen de expliciete COM-racemelding; niet een willekeurige stadlink.
      if(!/travel to this city to accept|reis naar deze stad o[mn] te accepteren/i.test(full))continue;
      const m=full.match(/(?:^|\s)(Detroit|Chicago|New York|Las Vegas|Philadelphia|Baltimore|Corleone|Palermo)\s*\(/i);
      const cityName=m?.[1]||'';
      if(!cityName)continue;
      const current=raceCurrentCity();
      if(current && current===cityName.toLowerCase()){
        console.warn('[Race TEST15] Reis geweigerd: Driver is al in',cityName);
        return false;
      }
      console.log('[Race TEST15] Expliciete uitnodiging buiten huidige stad:',cityName,'huidige stad:',current||'onbekend');
      raceAutoTravelToCityName(cityName);
      return true;
    }
    return false;
  }

  // ===================================================================
  // Algemene flows
  // ===================================================================

  function goInfo(){
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('goInfo: uitgelogd');
    // 5.8.45: zodra Race bewust terugkeert naar Mijn Account is de lopende
    // Race-transactie voor andere modules klaar. In 5.8.44 kon vooral de Leider
    // hier terugkeren terwijl WAITING_DRIVER/RUNNING in het geheugen bleef staan.
    // Heist zag die stale lock vervolgens als een nog actieve Race. Een echte
    // browserrefresh loste dit op omdat raceCorePhase dan opnieuw IDLE werd.
    // Geef de lock daarom VOOR de navigatie vrij; checkAvailability leest daarna
    // op Mijn Account opnieuw de actuele server-timer en bouwt zo nodig een nieuw plan.
    clearRacePlan();
    raceReleaseAction('Race terug naar Mijn Account; server-timer opnieuw synchroniseren');
    guiLoad('/information.php');
    next(()=>checkAvailability(true), randomDelay(3000,6000));
  }

  // PT TEST5: unknown Race steps are passive. Drop old callbacks, release both
  // the Race phase and group ownership, and let the existing dispatcher retry.
  // Never cancel an invitation or navigate away from another module's page.
  function raceYieldUnknown(reason='Race-stap niet herkend'){
    if(!scriptAan) return false;
    racePtRetryUntil=Date.now()+RACE_PT_RETRY_MS;
    clearAll();
    clearRacePlan();
    raceRegistryState('WAIT_UNKNOWN',reason+'; Race herprobeert na 20s');
    try{console.warn('[MRB PT Race]',reason,'- Race tijdelijk vrijgegeven');}catch(_){}
    if(!isLoggedOut()&&!unsafeWindow.mrbManualControl?.isPaused?.()&&!unsafeWindow.mrbSessionSafeMode?.active?.()&&!unsafeWindow.mrbServerBackoff?.active?.()&&raceDriverOnRacePage()){
      try{
        if(typeof unsafeWindow.mrbNavigate==='function')unsafeWindow.mrbNavigate('/information.php',{source:'race'});
        else guiLoad('/information.php');
      }catch(_){}
    }
    return true;
  }

  // ------------------ LEIDER FLOW ------------------
  function raceSafeClick(el){
    if (!el) return false;
    try{ el.focus(); }catch{}
    try{ el.click(); return true; }catch{}
    try{
      el.dispatchEvent(new MouseEvent('mousedown', {bubbles:true,cancelable:true,view:window}));
      el.dispatchEvent(new MouseEvent('mouseup',   {bubbles:true,cancelable:true,view:window}));
      el.dispatchEvent(new MouseEvent('click',     {bubbles:true,cancelable:true,view:window}));
      return true;
    }catch{}
    return false;
  }

  function raceSetInputValue(el, value){
    if (!el) return false;
    try{ el.focus(); }catch{}
    el.value = value || '';
    try{ el.dispatchEvent(new Event('input',  { bubbles:true })); }catch{}
    try{ el.dispatchEvent(new Event('change', { bubbles:true })); }catch{}
    return true;
  }

  function racePartnerName(){
    return String(GM_Get('race_partner_name', 'Invullen') || 'Invullen').trim() || 'Invullen';
  }

  function raceGetInputLabelText(el){
    try{
      const id = el && el.id;
      const lbl = id ? document.querySelector(`label[for="${id}"]`) : null;
      const row = el?.closest('tr, .row, div, p, td');
      return (mrbPtText((lbl?.textContent || '') + ' ' + (row?.textContent || ''))).replace(/\s+/g,' ').trim();
    }catch{ return ''; }
  }

  function racePrefillInviteName(){
    const partner = racePartnerName();

    // Bekende BF/Omerta race velden eerst.
    const preferred = [
      'input[name="racer2"]',
      'input[name="driver"]',
      'input[name="racer"]',
      'input[name="player"]',
      'input[name="invite"]',
      'input[name="username"]'
    ];
    for (const sel of preferred){
      const el = document.querySelector(sel);
      if (el && !el.disabled && (el.type || '').toLowerCase() !== 'hidden'){
        raceSetInputValue(el, partner);
        return true;
      }
    }

    // Daarna tekstvelden zoeken waarbij label/naam/id naar racer/driver/speler wijst.
    const inputs = Array.from(document.querySelectorAll('input[type="text"], input:not([type])'))
      .filter(i => !i.disabled && i.offsetParent !== null)
      .filter(i => {
        const hay = ((i.name||'') + ' ' + (i.id||'') + ' ' + (i.placeholder||'') + ' ' + raceGetInputLabelText(i)).toLowerCase();
        return /racer|driver|speler|player|naam|name|invite|uitnodig/.test(hay);
      });

    const el = inputs[0] || Array.from(document.querySelectorAll('input[type="text"], input:not([type])')).find(i => !i.disabled && i.offsetParent !== null) || null;
    if (el){
      raceSetInputValue(el, partner);
      return true;
    }
    return false;
  }

  function raceButtonText(b){
    return String(mrbPtLabel(b?.value || b?.textContent || b?.getAttribute?.('title') || b?.getAttribute?.('alt') || '')).replace(/\s+/g,' ').trim();
  }

  // COM TEST7: uitsluitend echte race-acties binnen het raceformulier.
  // Een profiel-link zoals /user.php?name=Race mag nooit als startknop gelden.
  function raceIsActionControl(el){
    if (!el || el.disabled || el.offsetParent === null) return false;
    // COM gebruikt index.php#/races.php: location.pathname is dus /index.php.
    const activeRoute = String(location.hash || location.pathname || '').replace(/^#/, '');
    if (!/^\/?races\.php(?:[?#]|$)/i.test(activeRoute)) return false;
    if (el.matches('a')) {
      const href = String(el.getAttribute('href') || '').trim();
      if (!href || href === '#' || /^javascript:/i.test(href)) return false;
      let url;
      try { url = new URL(href, location.href); } catch (_) { return false; }
      if (url.origin !== location.origin) return false;
      const targetRoute = String(url.hash || url.pathname || '').replace(/^#/, '');
      // Alleen echte race-navigatie, nooit user.php?name=Race.
      if (!/^\/?races\.php(?:[?#]|$)/i.test(targetRoute)) return false;
    } else if (!el.matches('input[type="submit"],button[type="submit"],button:not([type]),input[type="button"]')) {
      return false;
    }
    return true;
  }

  function raceFindButtonByText(patterns){
    const candidates = Array.from(document.querySelectorAll('input[type="submit"], button, input[type="button"], a'))
      .filter(raceIsActionControl);
    return candidates.find(b => patterns.some(re => re.test(raceButtonText(b)))) || null;
  }

  function raceFindGoToInvitesButton(){
    return raceFindButtonByText([
      /go\s*to\s*invites/i,
      /ga\s*naar\s*uitnodigingen/i,
      /naar\s*uitnodigingen/i
    ]);
  }

  // PT TEST4: the Portuguese invite-submit caption is literally
  // "Convite(s) Enviado(s)". Determine its meaning from the live control,
  // not from the tense of the label. Do not treat other submit buttons as invites.
  let racePtInviteLastClick={partner:'',at:0};
  function racePtInviteState(){
    if(raceRole!=='leader'||!raceDriverOnRacePage())return null;
    const root=raceDriverRoot();
    const labelRx=/^convite(?:\(s\)|s)?\s+enviado(?:\(s\)|s)?[!.]?$/i;
    const visible=el=>!!el&&!el.closest('#mrbGoldMenu,#geneoSuperMenu')&&
      (el.offsetParent!==null||!!el.getClientRects?.().length);
    const raw=el=>String(el?.value||el?.textContent||'').replace(/\s+/g,' ').trim();
    const heading=/Please fill in the names/i.test(raceDriverText());
    const controls=[...root.querySelectorAll('input[type="submit"],input[type="button"],button')].filter(el=>visible(el)&&labelRx.test(raw(el)));
    const fields=[...root.querySelectorAll('input[name="racer2"],input[name="driver"]')].filter(el=>visible(el)&&el.type!=='hidden');
    const btn=controls[0]||null,field=fields[0]||null;
    const partner=racePartnerName();
    // A disabled/readonly form or a recent submit is a passive pending state.
    if(btn&&(btn.disabled||btn.getAttribute('aria-disabled')==='true'||field?.disabled||field?.readOnly))return {waiting:true};
    if(btn&&racePtInviteLastClick.partner===partner&&Date.now()-racePtInviteLastClick.at<60000)return {waiting:true};
    if(btn&&field&&heading&&raceIsActionControl(btn)&&(!btn.form||!field.form||btn.form===field.form)){
      return {button:btn,field,waiting:false};
    }
    // Text-only confirmation may be shown after submission; never click it.
    if(!btn&&/(?:convites enviados|convite enviado|convite\(s\) enviado\(s\))/i.test(String(root.innerText||'')))return {waiting:true};
    return null;
  }

  function raceFindSendInviteButton(){
    return raceFindButtonByText([
      /send\s*invite\(s\)/i,
      /send\s*invites?/i,
      /verstuur/i,
      /verzenden/i,
      /uitnodig/i,
      /invite/i
    ]);
  }

  function raceFindRaceStartButton(){
    if(raceRole!=='leader'||!raceDriverOnRacePage())return null;
    // PT: only the leader's explicitly ready page, exact visible Arranca!!!.
    // Arrancar (driver car confirmation) and Cancelar are different actions.
    if(/All racers are ready for the race/i.test(raceDriverText())){
      const root=raceDriverRoot();
      const ptReady=/todos\s+os\s+pilotos\s+est[aã]o\s+prontos\s+para\s+arrancar/i.test(String(root.innerText||''));
      if(ptReady)return [...root.querySelectorAll('input[type="submit"],button,input[type="button"]')].find(el=>
        raceDriverVisible(el)&&el.getAttribute('aria-disabled')!=='true'&&el.isConnected&&
        /^arranca!{3}$/i.test(String(el.value||el.textContent||'').trim()))||null;
    }
    const btn = raceFindButtonByText([
      /^race!!!$/i,
      /^start\s*race$/i,
      /^starten$/i
    ]);
    if (btn) return btn;
    return Array.from(document.querySelectorAll('input[type="submit"],button[type="submit"],button:not([type])'))
      .find(el => raceIsActionControl(el) && /^race$/i.test(raceButtonText(el))) || null;
  }

  // 5.8.35: wanneer de server een oude/achtergebleven gestarte race toont,
  // blokkeert die onder meer Travel. Annuleer uitsluitend bij deze expliciete melding.
  function raceStartedTravelBlockVisible(){
    const body = String(mrbPtText(document.body?.innerText || '')).replace(/\s+/g,' ').trim();
    return /je\s+hebt\s+een\s+race\s+gestart\s+in\s+.+?ga\s+hiernaar\s+terug\s+aub/i.test(body)
      || /you\s+have\s+started\s+a\s+race\s+in\s+.+?(?:go|return)\s+back/i.test(body);
  }

  function raceFindStartedCancelButton(){
    if (!raceStartedTravelBlockVisible()) return null;
    return raceFindButtonByText([
      /^annuleer$/i,
      /^cancel$/i,
      /^annuleren$/i
    ]);
  }

  function raceRecoverStartedTravelBlock(source='Race'){
    if (!raceStartedTravelBlockVisible()) return false;
    const cancel = raceFindStartedCancelButton();
    if (!cancel) {
      raceRegistryState('CANCEL_PENDING', `${source}: gestarte race blokkeert Travel; Annuleer nog niet zichtbaar`);
      next(()=>raceRecoverStartedTravelBlock(source) || goInfo(), randomDelay(1200,2200));
      return true;
    }

    raceRegistryState('CANCELLING', `${source}: achtergebleven gestarte race annuleren`);
    clearRacePlan();
    raceReleaseAction();
    raceSafeClick(cancel);
    next(()=>{
      if(!scriptAan) return;
      clearRacePlan();
      guiLoad('/information.php');
      next(()=>checkAvailability(true), randomDelay(3000,6000));
    }, randomDelay(1200,2200));
    return true;
  }

  // Selecteer robuust een race-auto voordat invites/verzenden worden geklikt.
  function raceSelectFirstAvailableCar(){
    let did = false;

    const isPlaceholder = (txt, val) => {
      txt = String(txt || '').replace(/\s+/g,' ').trim().toLowerCase();
      val = String(val || '').trim().toLowerCase();
      // "Willekeurige auto in deze stad" is een geldige keuze, geen placeholder.
      if (/willekeurige auto|random car/.test(txt)) return false;
      return /^(-|0|select|choose|kies|maak|geen|none)$/i.test(val) ||
             /^(select|choose|kies|maak een keuze|geen auto|no car)/i.test(txt);
    };

    const fire = (el) => {
      try{ el.dispatchEvent(new Event('input',  { bubbles:true })); }catch{}
      try{ el.dispatchEvent(new Event('change', { bubbles:true })); }catch{}
      try{
        const $ = $jq && $jq();
        if ($) $(el).trigger('input').trigger('change');
      }catch{}
    };

    // Driver-layout kan maar één geldige optie bevatten. Die moet ook bevestigd worden.
    const gameRoot=document.querySelector('#game_container');
    if(!gameRoot)return false;
    const inGame=el=>!el.closest('#mrbGoldMenu,#geneoSuperMenu');
    const selects = Array.from(gameRoot.querySelectorAll('select')).filter(inGame);
    for (const sel of selects){
      if (!sel || sel.disabled || !sel.options || !sel.options.length) continue;
      const opts = Array.from(sel.options);
      const opt = opts.find(o => !o.disabled && !isPlaceholder(mrbPtText(mrbPtLabel(o.textContent)), o.value));
      if (!opt) continue;
      sel.selectedIndex = opts.indexOf(opt);
      sel.value = opt.value;
      fire(sel);
      did = true;
    }

    // Fallback voor layouts met radio's/checkboxes voor auto's.
    const carInputs = Array.from(gameRoot.querySelectorAll('input[type="radio"], input[type="checkbox"]'))
      .filter(i => inGame(i) && !i.disabled && /car|auto|race/i.test((i.name || '') + ' ' + (i.id || '') + ' ' + (i.value || '')));
    if (carInputs.length && !carInputs.some(i => i.checked)){
      const first = carInputs[0];
      first.checked = true;
      fire(first);
      did = true;
    }

    return did;
  }

  function leader_startRace(){
    if(!scriptAan||raceRole!=='leader'||Date.now()<racePtRetryUntil)return;
    if(homeBeforeRace()) return;
    raceRegistryState('LEADER_OPEN', 'racepagina openen');
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('leader_startRace: uitgelogd');

    clearRacePlan();
    guiLoad('/races.php');

    if(failsafeTimer) clearTimeout(failsafeTimer);
    failsafeTimer = setTimeout(()=>{
      if(!scriptAan) return;
      goInfo();
    }, 60000);

    next(leader_raceFlow, randomDelay(1500,3000));
  }

  function leader_raceFlow(){
    if(!scriptAan||raceRole!=='leader'||Date.now()<racePtRetryUntil)return;
    raceRegistryState('LEADER_INVITE', 'uitnodiging voorbereiden');
    if (isLoggedOut()) return pauseForGate('leader_raceFlow: uitgelogd');
    const body = mrbPtText(document.body.innerText || '');

    if (raceRecoverStartedTravelBlock('Leider-flow')) return;
    if (handleLeaderReturnToRaceCity(body)) return;
    if(!raceDriverOnRacePage()){raceYieldUnknown('Racepagina van Leider niet geladen');return;}

    if (isTired(body)){ next(goInfo, randomDelay(5000,10000)); return; }

    // Als de Driver klaar staat/auto heeft ingezet: direct racen.
    if (/All racers are ready for the race|Race!!!|ready for the race/i.test(body) || raceFindRaceStartButton()){
      leader_tryStart();
      return;
    }

    // Portuguese invite form. A blue enabled button is the submit control;
    // a disabled confirmation or recently submitted invite yields back to Info.
    const ptInvite=racePtInviteState();
    if(ptInvite?.waiting){
      raceRegistryState('WAITING_DRIVER','PT-uitnodiging in wachtfase');
      if(failsafeTimer)clearTimeout(failsafeTimer);
      next(goInfo,randomDelay(900,1600));
      return;
    }
    if(ptInvite?.button){
      const partner=racePartnerName();
      if(!partner||/^invullen$/i.test(partner)){
        raceRegistryState('WAITING_DRIVER','Vul eerst de Driver-naam in');
        next(goInfo,randomDelay(900,1600));return;
      }
      raceSetInputValue(ptInvite.field,partner);
      next(()=>{
        if(!scriptAan||raceRole!=='leader'||isLoggedOut())return;
        if(unsafeWindow.mrbManualControl?.isPaused?.()){next(leader_raceFlow,1000);return;}
        const live=racePtInviteState();
        if(live?.waiting){raceRegistryState('WAITING_DRIVER','PT-uitnodiging in wachtfase');next(goInfo,1000);return;}
        if(!live?.button||racePartnerName()!==partner){raceYieldUnknown('PT-uitnodigingsformulier gewijzigd');return;}
        if(live.field.value!==partner)raceSetInputValue(live.field,partner);
        const current=racePtInviteState();
        if(!current?.button||current.field.value!==partner||!current.button.isConnected){raceYieldUnknown('PT-uitnodigingsformulier nog niet gereed');return;}
        if(!raceSafeClick(current.button)){raceYieldUnknown('PT-uitnodiging kon niet worden verzonden');return;}
        racePtInviteLastClick={partner,at:Date.now()};
        if(failsafeTimer)clearTimeout(failsafeTimer);
        raceRegistryState('WAITING_DRIVER','PT-uitnodiging verzendklik uitgevoerd; passief wachten');
        next(goInfo,randomDelay(1200,2200));
      },actionDelay());
      return;
    }

    // 1) Startpagina: naam invullen en op "Ga naar uitnodigingen" klikken.
    const goInvites = raceFindGoToInvitesButton();
    if (goInvites){
      racePrefillInviteName();
      next(()=>{
        if(!scriptAan) return;
        racePrefillInviteName();
        raceSafeClick(goInvites);
        next(leader_raceFlow, randomDelay(1500,2800));
      }, actionDelay());
      return;
    }

    // 2) Invitepagina: Driver invullen en uitnodiging verzenden.
    const inviteBtn = raceFindSendInviteButton();
    if (inviteBtn){
      racePrefillInviteName();
      raceSelectFirstAvailableCar();
      next(()=>{
        if(!scriptAan) return;
        racePrefillInviteName();
        raceSelectFirstAvailableCar();
        raceSafeClick(inviteBtn);
        if(failsafeTimer) clearTimeout(failsafeTimer);
        // TEST30B: uitnodiging is verzonden; wachten is passief. Terug naar
        // Mijn Account zodat Crimes/Cars en GroupCrimes hun beurt krijgen.
        raceRegistryState('WAITING_DRIVER', 'uitnodiging verzonden; passief wachten');
        next(goInfo, randomDelay(1200,2200));
      }, actionDelay());
      return;
    }

    // TEST30B: een reeds verzonden/geaccepteerde uitnodiging is een wachtfase,
    // geen reden om /races.php opnieuw te blijven openen.
    if (/invited|accepted|uitgenodigd|geaccepteerd|waiting|wachten/i.test(body)){
      raceRegistryState('WAITING_DRIVER', 'partnerstatus nog niet startklaar; yield');
      next(goInfo, randomDelay(900,1600));
      return;
    }

    // Onbekende stap of ontbrekende knop: geen eindeloze herlaadlus.
    raceYieldUnknown('Leider: Race-stap of actieknop niet herkend');
  }

  function leader_checkPartner(retries){
    raceRegistryState('WAITING_DRIVER', 'wacht op Driver');
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('leader_checkPartner: uitgelogd');
    if(retries>=3){ goInfo(); return; }

    guiLoad('/races.php');
    next(()=>{
      const body = mrbPtText(document.body.innerText || '');

      if (raceRecoverStartedTravelBlock('Leider-wacht')) return;
      if (handleLeaderReturnToRaceCity(body)) return;

      if (isTired(body)){ next(goInfo, randomDelay(5000,10000)); return; }

      if (/Race!!!|All racers are ready for the race|ready for the race/i.test(body) || raceFindRaceStartButton()) {
        leader_tryStart();
        return;
      }

      if (/invited|accepted|uitgenodigd|geaccepteerd|waiting|wachten/i.test(body)){
        raceRegistryState('WAITING_DRIVER', 'partner nog niet startklaar; centrale cyclus neemt over');
        next(goInfo, randomDelay(900,1600));
        return;
      }

      // Onbekende niet-startklare toestand: ook yielden. De volgende centrale
      // Race-inspectie leest de server opnieuw; geen lokale Race-loop.
      raceRegistryState('WAITING_DRIVER', 'geen directe Race-actie; yield naar centrale cyclus');
      next(goInfo, randomDelay(900,1600));
    }, randomDelay(1000,2000));
  }

  function leader_tryStart(){
    if(!scriptAan||raceRole!=='leader'||Date.now()<racePtRetryUntil)return;
    if(unsafeWindow.mrbManualControl?.isPaused?.()){raceYieldUnknown('Race-start wacht op handmatige pauze');return;}
    raceRegistryState('STARTING', 'Race starten');
    if (isLoggedOut()) return pauseForGate('leader_tryStart: uitgelogd');

    if (raceRecoverStartedTravelBlock('Race-start')) return;

    const btn = raceFindRaceStartButton();

    if (btn&&raceSafeClick(btn)){
      if(failsafeTimer) clearTimeout(failsafeTimer);
      next(leader_checkDone, randomDelay(5000,8000));
    } else {
      raceYieldUnknown('Leider: Race-startknop ontbreekt of klik mislukt');
    }
  }

  function leader_checkDone(attempt=0){
    raceRegistryState('RUNNING', 'wacht op race-resultaat');
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('leader_checkDone: uitgelogd');
    const $ = $jq();
    const body = mrbPtText(document.body.innerText || '');
    const done = $ ? $('#game_container:contains("The Race has ended, check your inbox for results"), #game_container:contains("check your inbox for results"), #game_container:contains("The race has ended"), #game_container:contains("De Race is afgelopen")').length>0 : false;
    const doneText = /(?:The\s+Race\s+has\s+ended|check\s+your\s+inbox\s+for\s+results|De\s+Race\s+is\s+afgelopen|controleer\s+je\s+postbus\s+voor\s+de\s+resultaten)/i.test(body);

    if (raceRecoverStartedTravelBlock('Race-resultaatcontrole')) return;

    if (done || doneText){
      racePtInviteLastClick={partner:'',at:0};
      GM_Set("lastRaceTime", Math.floor(Date.now()/1000));
      raceRegistryState('POST_RACE_HOME', 'Race afgerond; direct terug naar Mijn Account');
      next(goInfo, randomDelay(800,1600));
    } else if (isTired(body)){
      next(goInfo, randomDelay(5000,10000));
    } else if (attempt >= 2){
      // 5.8.49: de Race-start is al verzonden. Als de website geen bekende
      // eindtekst toont, mag Race niet onbeperkt op /races.php blijven pollen.
      // Mijn Account is daarna de bron van waarheid voor de nieuwe Race-timer.
      raceYieldUnknown('Leider: Race-resultaat nog niet herkend');
    } else {
      next(()=>leader_checkDone(attempt+1), randomDelay(5000,8000));
    }
  }

  // ------------------ DRIVER FLOW ------------------
  function raceDriverRoot(){
    return document.querySelector('#game_container')||document.querySelector('#game_container_wrapper, main');
  }
  function raceDriverOnRacePage(){
    const root=raceDriverRoot();
    return !!root && (/races\.php/i.test(String(location.href||'')) || /modulerace/i.test(String(root.className||'')));
  }
  function raceDriverVisible(el){
    return !!el&&!el.disabled&&!el.closest('#mrbGoldMenu,#geneoSuperMenu')&&(el.offsetParent!==null||!!el.getClientRects?.().length);
  }
  function raceDriverText(){
    return String(mrbPtText(raceDriverRoot()?.innerText||'')).replace(/\s+/g,' ').trim();
  }
  function raceDriverFindAccept(){
    if(!raceDriverOnRacePage())return null;
    return [...raceDriverRoot().querySelectorAll('a,button,input[type="submit"],input[type="button"]')].find(el=>
      raceDriverVisible(el)&&/^(?:accept|accepteer|accepteren)(?:\s+(?:(?:the|de)\s+)?(?:invitation|uitnodiging|race))?[!.]?$/i.test(raceButtonText(el))&&
      !/travel|CityId=/i.test(String(el.getAttribute('href')||'')+' '+String(el.getAttribute('onclick')||'')))||null;
  }
  function raceDriverHasRealCarStep(){
    if(!raceDriverOnRacePage())return false;
    return /(?:select|choose|pick)\s+(?:your|our|a|the)\s+car\s+(?:(?:for|to enter)\s+(?:the|this)\s+race|to\s+race)|(?:selecteer|kies)\s+(?:je|jouw|uw|een|de)\s+auto\s+(?:voor\s+(?:de|deze)\s+race|om\s+mee\s+te\s+racen|waarmee\s+je\s+wilt\s+racen)/i.test(raceDriverText());
  }
  function raceIsLeaderPage(){
    if(!raceDriverOnRacePage())return false;
    if(raceDriverFindAccept()||raceDriverHasRealCarStep()||alreadyAcceptedMsg(raceDriverText()))return false;
    const root=raceDriverRoot(),body=raceDriverText();
    if([...root.querySelectorAll('input[name="racer2"],input[name="driver"]')].some(raceDriverVisible))return true;
    return /je\s*kan\s*hier\s*een\s*race\s*starten|you\s*can\s*start\s*a\s*race|please\s+fill\s+in\s+the\s+names|all racers are ready for the race/i.test(body);
  }
  function raceDriverCarControls(){
    if(!raceDriverHasRealCarStep())return null;
    const root=raceDriverRoot();
    const selects=[...root.querySelectorAll('select')].filter(el=>raceDriverVisible(el)&&el.options?.length);
    const car=selects.find(el=>/car|auto|vehicle/i.test(String(el.name||'')+' '+String(el.id||'')))||(selects.length===1?selects[0]:null);
    const radio=[...root.querySelectorAll('input[type="radio"]')].filter(el=>raceDriverVisible(el)&&/car|auto|vehicle/i.test(String(el.name||'')+' '+String(el.id||'')));
    const input=car||radio.find(el=>el.checked)||radio[0];
    if(!input)return null;
    const area=input.form||input.closest('form')||root;
    const buttons=[...area.querySelectorAll('button,input[type="submit"],input[type="button"],input[type="image"]')].filter(raceDriverVisible);
    const submit=buttons.find(el=>/^(?:ga|go|ok|select(?: car)?|selecteer(?: auto)?|kies(?: auto)?|ready|gereed|bevestig(?:en)?|confirm|submit|race|arrancar)[!.]?$/i.test(raceButtonText(el)))||
      (buttons.filter(el=>/^(submit|image)$/i.test(String(el.type||''))).length===1?buttons.find(el=>/^(submit|image)$/i.test(String(el.type||''))):null);
    return submit?{input,car,submit}:null;
  }
  function raceDriverChooseCar(c){
    if(c.car){
      const opts=[...c.car.options],opt=opts.find(o=>!o.disabled&&(/willekeurige auto|random car/i.test(mrbPtText(mrbPtLabel(o.textContent||'')))||(!/^(?:-|0|select|choose|kies|maak|geen|none)?$/i.test(String(o.value||'').trim())&&!/^(?:select|choose|kies|maak een keuze|geen auto|no car)/i.test(mrbPtText(mrbPtLabel(o.textContent||'')).trim()))));
      if(!opt)return false;
      if(c.car.value!==opt.value){
        c.car.value=opt.value;
        c.car.dispatchEvent(new Event('input',{bubbles:true}));
        c.car.dispatchEvent(new Event('change',{bubbles:true}));
      }
      return c.car.value===opt.value;
    }
    if(!c.input.checked)c.input.click();
    return c.input.checked===true;
  }

  function raceDriverLeaveLeaderPage(reason='Leider-pagina gedetecteerd'){
    raceRegistryState('DRIVER_WAIT_INVITE', reason);
    clearRacePlan();
    raceReleaseAction();
    next(()=>{
      if(!scriptAan || raceRole!=='slave') return;
      guiLoad('/information.php');
      // Niet direct opnieuw naar Race: eerst opnieuw de centrale timer lezen.
      next(()=>checkAvailability(true), randomDelay(12000,16000));
    }, randomDelay(700,1300));
  }

  function raceDriverRecoverCancelledInvite(reason='oude Race-uitnodiging verdwenen'){
    clearDriverReadyExit();
    driverAcceptedWatch = false;
    driverAcceptedMisses = 0;
    clearRacePlan();
    raceReleaseAction();
    raceRegistryState('DRIVER_RESTART_AFTER_CANCEL', reason);
    next(()=>{
      if(!scriptAan || raceRole!=='slave') return;
      guiLoad('/information.php');
      // De racetimer is opnieuw de bron van waarheid. Staat die nog op Nu, dan
      // plant checkAvailability vanzelf weer een Driver-open voor de nieuwe invite.
      next(()=>checkAvailability(true), randomDelay(1800,3200));
    }, randomDelay(700,1300));
    return true;
  }

  function slave_startRace(){
    if(!scriptAan||raceRole!=='slave'||Date.now()<racePtRetryUntil)return;
    raceRegistryState('DRIVER_OPEN', 'uitnodiging openen');
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('slave_startRace: uitgelogd');

    clearRacePlan();
    guiLoad('/races.php');
    next(slave_acceptLoop, randomDelay(1500,3000));
  }

  function slave_acceptLoop(pageAttempt=0){
    if(!scriptAan || raceRole!=='slave'||Date.now()<racePtRetryUntil) return;
    raceRegistryState('DRIVER_ACCEPT', 'uitnodiging accepteren');
    if (isLoggedOut()) return pauseForGate('slave_acceptLoop: uitgelogd');
    if(unsafeWindow.mrbManualControl?.isPaused?.()){next(slave_acceptLoop,1000);return;}
    if(!raceDriverOnRacePage()){
      if(pageAttempt<5)next(()=>slave_acceptLoop(pageAttempt+1),1000);
      else raceYieldUnknown('Driver: Racepagina niet geladen');
      return;
    }
    const body = raceDriverText();

    // Harde rolscheiding: een Driver mag nooit de Leider-pagina bedienen.
    if (raceIsLeaderPage()){
      raceDriverLeaveLeaderPage('Driver blokkeert Leider-racepagina');
      return;
    }

    if (isTired(body)){
      next(()=>{
        clearRacePlan();
        guiLoad('/information.php');
        next(()=>checkAvailability(true), randomDelay(10000,20000));
      }, randomDelay(10000,20000));
      return;
    }

    if (alreadyAcceptedMsg(body)){
      driverAcceptedWatch = true;
      driverAcceptedMisses = 0;

      // Driver heeft zijn auto bevestigd. Vanaf dit moment niet op de oude
      // Race-pagina blijven pollen: Mijn Account is de bron van waarheid voor
      // de volgende Race-timer. Zodra die weer op Nu staat, plant checkAvailability
      // automatisch een nieuw bezoek aan Race en kan een nieuwe invite worden geaccepteerd.
      raceRegistryState('DRIVER_READY_INFO', 'auto gereed; gegarandeerde terugkeer naar Mijn Account gepland');
      clearRacePlan();
      raceReleaseAction();
      // Onafhankelijke hard-exit: kan niet meer door de gedeelde Race-loop worden geannuleerd.
      driverReadyHardExit('Driver is gereed; terug naar Mijn Account om de Race-timer te volgen');
      return;
    }

    if (handleSlaveTravelToRaceCity()) return;

    // Alleen expliciete Driver-tekst geldt als autostap. Een willekeurige
    // <select> staat ook op de Leider-pagina en mag dus nooit voldoende zijn.
    if (raceDriverHasRealCarStep()){
      driverAcceptedMisses = 0;
      slave_selectCar();
      return;
    }

    const accept = raceDriverFindAccept();
    if (accept){
      driverAcceptedWatch = true;
      driverAcceptedMisses = 0;
      raceSafeClick(accept);
      next(slave_selectCar, 1500);
      return;
    }

    // Driver had aantoonbaar een geaccepteerde uitnodiging/auto, maar op een
    // volledig opgebouwde Race-pagina is die toestand nu verdwenen. Dat gebeurt
    // wanneer de Leider annuleert. Twee lege controles voorkomen een false positive
    // tijdens een trage SPA-opbouw; daarna wordt direct opnieuw via Mijn Account gestart.
    if (driverAcceptedWatch){
      driverAcceptedMisses += 1;
      if (driverAcceptedMisses >= 2){
        raceDriverRecoverCancelledInvite('Leider heeft de vorige Race geannuleerd; nieuwe uitnodiging afwachten');
        return;
      }
      next(()=>{
        if(!scriptAan || raceRole!=='slave') return;
        guiLoad('/races.php');
        next(slave_acceptLoop, randomDelay(1200,2200));
      }, randomDelay(1800,3000));
      return;
    }

    if (body.includes("You're still tired from your last race")){
      next(()=>{
        clearRacePlan();
        guiLoad('/information.php');
        next(()=>checkAvailability(true), randomDelay(10000,40000));
      }, randomDelay(10000,40000));
      return;
    }

    raceYieldUnknown('Driver: nog geen herkenbare uitnodiging');
  }

  function slave_selectCar(attempt=0){
    if(!scriptAan || raceRole!=='slave'||Date.now()<racePtRetryUntil)return;
    if (isLoggedOut()) return pauseForGate('slave_selectCar: uitgelogd');
    if(unsafeWindow.mrbManualControl?.isPaused?.()){next(()=>slave_selectCar(attempt),1000);return;}
    raceRegistryState('DRIVER_CAR','auto selecteren');
    const body=raceDriverText();
    if(alreadyAcceptedMsg(body)||isTired(body)){slave_acceptLoop();return;}
    if(raceDriverOnRacePage()&&handleSlaveTravelToRaceCity())return;
    if(raceIsLeaderPage()){raceDriverLeaveLeaderPage('Driver ziet geen uitnodiging meer');return;}
    const controls=raceDriverCarControls();
    if(!controls || !raceDriverChooseCar(controls)){
      if(attempt>=8){raceYieldUnknown('Driver: Autoformulier niet gevonden of geen geldige auto');return;}
      raceRegistryState('DRIVER_CAR','wacht op autoformulier / geldige auto');
      next(()=>slave_selectCar(attempt+1),1000);return;
    }
    next(()=>{
      if(!scriptAan||raceRole!=='slave')return;
      if(isLoggedOut())return pauseForGate('Race Driver: uitgelogd voor auto-inzet');
      if(unsafeWindow.mrbManualControl?.isPaused?.()){next(()=>slave_selectCar(attempt),1000);return;}
      const live=raceDriverCarControls();
      if(!live||!raceDriverChooseCar(live)||!live.submit.isConnected){
        if(attempt>=8){raceYieldUnknown('Driver: Autoformulier bleef wijzigen');return;}
        next(()=>slave_selectCar(attempt+1),1000);return;
      }
      if(!raceSafeClick(live.submit)){
        if(attempt>=8){raceYieldUnknown('Driver: Auto kon niet worden bevestigd');return;}
        next(()=>slave_selectCar(attempt+1),1000);return;
      }
      driverAcceptedWatch=true;driverAcceptedMisses=0;
      raceRegistryState('DRIVER_CAR','auto verzonden; wacht op serverbevestiging');
      let checks=0;
      function verify(){
        if(!scriptAan||raceRole!=='slave')return;
        if(isLoggedOut())return pauseForGate('Race Driver: uitgelogd bij bevestiging');
        const text=raceDriverText();
        if(alreadyAcceptedMsg(text)||isTired(text)){slave_acceptLoop();return;}
        if(++checks>=12){raceYieldUnknown('Driver: Auto-inzet nog niet bevestigd; race opnieuw controleren');return;}
        next(verify,1000);
      }
      next(verify,1000);
    },1000);
  }

  // ------------------ AVAILABILITY (gedeeld) ------------------
  function checkAvailability(fromInfoSync=false){
    if(!scriptAan||Date.now()<racePtRetryUntil)return;
    raceRegistryState('CHECK_TIMER', 'Race-timer controleren');
    if(!scriptAan) return;
    if (isLoggedOut()) return pauseForGate('checkAvailability: uitgelogd');

    if (!/information\.php/i.test(location.href)){
      if (armStoredRacePlan()) return;

      if (fromInfoSync){
        guiLoad('/information.php');
        next(()=>checkAvailability(true), randomDelay(3000,6000));
        return;
      }

      bootstrapRaceIdle();
      return;
    }

    const $ = $jq();
    if (!$){
      next(()=>checkAvailability(fromInfoSync), 300);
      return;
    }

    // v10.0.4.23: lees de Race-timer op label in plaats van een vaste tabelrij.
    // De vaste rij verschoof na website-/modulewijzigingen, waardoor Race niet meer startte.
    function readRaceStatusByLabel(){
      const root = document.querySelector('#game_container') || document.body;
      if (!root) return '';

      const labelRe = /^(?:Volgende\s+.*race.*|Next\s+.*race.*)$/i;
      for (const row of root.querySelectorAll('tr')){
        const cells = row.querySelectorAll('td,th');
        if (!cells.length) continue;
        const label = String(mrbPtLabel(cells[0]?.textContent || '')).replace(/\s+/g,' ').trim();
        if (!labelRe.test(label)) continue;
        return String(mrbPtTime(cells[1]?.textContent || '')).replace(/\s+/g,' ').trim();
      }

      const text = String(mrbPtText(root.innerText || root.textContent || '')).replace(/\s+/g,' ').trim();
      const m = text.match(/(?:Volgende\s+[^:|]{0,40}race[^:|]{0,40}|Next\s+[^:|]{0,40}race[^:|]{0,40})\s*[:\-]?\s*(Nu|Now|\d+H(?:\s+\d+M)?(?:\s+\d+S)?|\d+M(?:\s+\d+S)?|\d+S)/i);
      if (m) return String(m[1] || '').trim();

      // Alleen als laatste fallback de oude positie gebruiken.
      try { return ''; /* PT: no positional fallback for an unknown race timer */ }
      catch(e) { return ''; }
    }

    const status = readRaceStatusByLabel();
    if(homeBeforeRace()) return;

    if (/^(Nu|NOW|Now)$/i.test(status)){
      const existingPlan = loadRacePlan();
      if (existingPlan && existingPlan.type === 'start'){
        if (existingPlan.at > Date.now() + 250){
          armStoredRacePlan();
          return;
        }

        // TEST27S root cause: een startplan waarvan de deadline al verstreken was,
        // werd voorheen opnieuw 8-12s/3-7s vooruit gepland. Als de opgeslagen
        // callback ooit gemist was kon dit eindeloos blijven herhalen. Een verlopen
        // plan is nu juist het bewijs dat de actie DIRECT uitgevoerd moet worden.
        clearRacePlan();
        if (raceRole === 'leader') leader_startRace();
        else slave_startRace();
        return;
      }

      planRaceStart();
      return;
    }

    const wait = parseTimer(status);
    if (wait > 0){
      racePtInviteLastClick={partner:'',at:0};
      planInfoRecheck(wait + randomDelay(5000,15000));
      return;
    }

    // fallback bij onduidelijke tekst
    planInfoRecheck(10000);
  }

  // TEST27S: echte centrale wake-entry voor de Unified Dispatcher.
  // De dispatcher mag Race pas als geaccepteerd beschouwen wanneer deze functie
  // daadwerkelijk bestaat en een geldige wake heeft ingepland/uitgevoerd.
  function unifiedRaceWake(source='unified-dispatcher'){
    if(!scriptAan || isLoggedOut()||Date.now()<racePtRetryUntil) return false;
    if(homeTrip) return true;

    // Als we al op Mijn Account staan, lees de servertimer onmiddellijk opnieuw.
    if (/information\.php/i.test(location.href)){
      next(()=>checkAvailability(true), 100);
      return true;
    }

    // Een echte actieve Driver/Leider-handeling niet onderbreken; die bezit zijn
    // eigen callback. Passieve/stale pagina's keren via Mijn Account terug naar de
    // serverwaarheid en worden daarna opnieuw ingepland.
    const activePhase=String(raceCorePhase||'').toUpperCase();
    if (/^(?:STARTING|LEADER_OPEN|LEADER_INVITE|RUNNING|DRIVER_OPEN|DRIVER_ACCEPT|DRIVER_CAR|TRAVEL|CANCEL_PENDING|CANCELLING)$/.test(activePhase)) return true;

    clearRacePlan();
    raceReleaseAction(`centrale Race-wake: ${source}`);
    guiLoad('/information.php');
    next(()=>checkAvailability(true), randomDelay(700,1300));
    return true;
  }
  try { unsafeWindow.mrbRacePriorityWake = unifiedRaceWake; } catch(_) {}

  // TEST30B: geen zelfstandige Race-watcher meer. Alleen de Unified Dispatcher
  // mag Race vanuit een passieve toestand wakker maken. Dit voorkomt dat Race
  // naast GroupCrimes/Spot/Heist een tweede navigatie-owner wordt.
  let raceLocalWatchBusy = false;

  // ------------------ UI handlers ------------------
  q('#raceHomeOn',block).addEventListener('change',e=>{
    if(!e.isTrusted){e.target.checked=homeOn;return;}
    homeOn=!!e.target.checked; GM_Set('race_hometown_on_v1',homeOn);paint();
    homeHint(homeOn?'Kies hometown; terugreis volgt vliegtimer':'Hometown uit');
  });
  q('#raceHomeCity',block).addEventListener('change',e=>{
    if(!e.isTrusted){e.target.value=homeCity;return;}
    homeCity=e.target.value;GM_Set('race_hometown_city_v1',homeCity);paint();
  });
  block.querySelectorAll('input[name="raceRole"]').forEach(r=>{
    r.addEventListener('change', (e)=>{
      raceRole = normalizeRaceRole(e.target.value);
      GM_Set("race_role", raceRole);
      paint();
    });
  });

  const travelBox = block.querySelector('#raceAutoTravel');
  if (travelBox){
    travelBox.addEventListener('change', (e)=>{
      raceAutoTravel = !!e.target.checked;
      GM_Set('race_autoTravel', raceAutoTravel);
      paint();
    });
  }

  q('#raceToggle',block).addEventListener('click', ()=>{
    // Start blokkeren als je uitgelogd bent
    if (!scriptAan && isLoggedOut()){
      scriptAan = false;
      GM_Set("race_scriptAan", false);
      paint();
      console.warn('[Race] Start geweigerd: je bent uitgelogd.');
      return;
    }

    scriptAan = !scriptAan;
    racePtRetryUntil=0;
    GM_Set("race_scriptAan", scriptAan);
    paint();

    if (scriptAan){
      raceRegistryState('STARTING', 'module gestart');
      clearAll();
      clearRacePlan(); // echte nieuwe start = opnieuw 1x info-sync

      if(raceRole==='slave' && raceDriverOnRacePage() && (raceDriverHasRealCarStep()||raceDriverFindAccept())){
        slave_acceptLoop();
        return;
      }

      bootstrapRaceIdle();
    } else {
      if(homeTrip){homeTrip=null;unsafeWindow.mrbGroupTransaction?.release?.('race','hometown gestopt');}
      raceRegistryState('OFF', 'module gestopt');
      clearAll();
      clearRacePlan();
    }
  });

  // init
  paint();
  if (scriptAan){
    // Bij een harde refresh zijn Omerta GUI/jQuery soms nog een fractie te vroeg.
    // Hervat daarom vertraagd en laat een tijdelijke initfout nooit de opgeslagen
    // Race-schakelaar uitschakelen.
    setTimeout(()=>{
      if (!scriptAan) return;
      try {
        if (isLoggedOut()){
          pauseForGate('Uitgelogd/Cloudflare bij init');
        } else {
          // bij reload: bestaand plan hervatten, anders 1x info-sync
          bootstrapRaceIdle();
        }
      } catch (raceResumeError) {
        try {
          console.warn('[Race refresh resume] tijdelijke initialisatiefout; Race blijft actief', raceResumeError);
          raceRegistryState('WAIT_RETRY', 'refresh-init wordt opnieuw geprobeerd');
          const st = block?.querySelector('#raceStatus');
          if (st) st.innerHTML = '<span class="warn">Actief - hervatten...</span>';
        } catch (_) {}
        setTimeout(()=>{
          if (!scriptAan || isLoggedOut()) return;
          try { bootstrapRaceIdle(); }
          catch (retryError) { try { console.warn('[Race refresh retry]', retryError); } catch (_) {} }
        }, 2500);
      }
    }, 750);
  }



  // ---- Master hook (direct start/stop zonder refresh) ----
  unsafeWindow.cc_api = unsafeWindow.cc_api || {};
  unsafeWindow.cc_api.raceSet = function(on, why='master'){
    on = !!on;

    // Als uitgelogd: start weigeren
    if (on && isLoggedOut()){
      scriptAan = false;
      GM_Set("race_scriptAan", false);
      paint();
      console.warn('[Race] Master start geweigerd: uitgelogd.');
      return;
    }

    if (on){
      if (scriptAan) return; // al aan

      scriptAan = true;
      racePtRetryUntil=0;
      GM_Set("race_scriptAan", true);
      paint();

      clearAll();
      clearRacePlan(); // master start = opnieuw 1x info-sync

      if(raceRole==='slave' && raceDriverOnRacePage() && (raceDriverHasRealCarStep()||raceDriverFindAccept())){
        slave_acceptLoop();
        return;
      }

      bootstrapRaceIdle();
    } else {
      if (!scriptAan) return; // al uit
      if(homeTrip){homeTrip=null;raceReleaseAction('hometown gestopt');unsafeWindow.mrbGroupTransaction?.release?.('race','hometown gestopt');}
      clearAll();
      clearRacePlan();
      scriptAan = false;
      raceRegistryState('OFF','module gestopt via master');
      GM_Set("race_scriptAan", false);
      paint();
    }
  };

  // eventueel extern stopbaar houden
  unsafeWindow.cc_api.raceStopLocal = function(reason='local'){
    stopRaceScript(reason);
  };

})()
} catch (raceBootError) {
  try { console.error("[MRB Race boot] Race kon niet direct initialiseren; opgeslagen Race-status blijft behouden.", raceBootError); } catch (_) {}
  try {
    // Een tijdelijke fout tijdens een refresh mag de persistente gebruikerskeuze
    // nooit overschrijven. Bij de volgende paginalaad wordt Race opnieuw gestart.
    const raceWasEnabled = !!GM_Get("race_scriptAan", false);
    const raceBlock = document.querySelector("#mrbGoldMenu .gm-block[data-id=\"01-race\"]");
    const st = raceBlock?.querySelector("#raceStatus");
    if (st) st.innerHTML = raceWasEnabled
      ? "<span class=\"warn\">Actief - initialisatie opnieuw bij volgende laadbeurt</span>"
      : "<span class=\"bad\">Race niet actief</span>";
  } catch (_) {}
}
;
// =====================================================================


// =====================================================================
// =====================================================================
// =====================================================================
// =====================================================================
;(function MRBSharedJailBuyoutController(){
  if (unsafeWindow.mrbJailBuyoutControl) return;

  const BUYOUT_KEY = 'cc_buyout';
  let activePromise = null;

  const sleep = (ms) => new Promise(r => mrbSetTimeout(r, ms));
  const enabled = (source='module') => {
    try {
      if(source==='boozen')return GM_Get('cdBoozenScriptAan',false)===true && GM_Get('cdBoozenBuyout',GM_Get(BUYOUT_KEY,false))===true;
      return GM_Get(BUYOUT_KEY,false)===true;
    } catch(_) { return false; }
  };
  const root = () => document.querySelector('#game_container') || document.body;
  const button = () => root()?.querySelector('form[action="/iminjail.php"] input[type="submit"][name="buymeout"], input[type="submit"][name="buymeout"]') || null;
  const jailed = () => {
    const r = root();
    if (!r) return false;
    if (button()) return true;
    const txt = String(r.innerText || r.textContent || '').replace(/\s+/g,' ').trim();
    return /You are in jail for the next|Je zit in de gevangenis voor de komende|Koop jezelf uit|Buy yourself out/i.test(txt);
  };

  async function run(source='module'){
    if (!enabled(source)) return {free:!jailed(), handled:false, reason:'buyout-disabled'};
    if (!jailed()) return {free:true, handled:false, reason:'not-jailed'};

    const started = Date.now();
    let clicks = 0;
    while (enabled(source) && jailed()) {
      if (unsafeWindow.mrbSessionSafeMode?.active?.()) return {free:false, handled:true, clicks, reason:'safe-mode'};
      const btn = button();
      if (btn && !btn.disabled) {
        try { btn.click(); clicks++; } catch(_) {}
      }
      // Wacht op de echte server/DOM-update. Alleen als jail nog zichtbaar is,
      // mag dezelfde gedeelde controller opnieuw uitkopen.
      await sleep(1200);
      if (Date.now() - started > 60000) return {free:!jailed(), handled:true, clicks, reason:'timeout'};
    }
    return {free:!jailed(), handled:true, clicks, reason:'released'};
  }

  unsafeWindow.mrbJailBuyoutControl = Object.freeze({
    enabled,
    isJailed: jailed,
    ensureFree(source='module'){
      if (!enabled(source)) return Promise.resolve({free:!jailed(),handled:false,reason:'buyout-disabled'});
      if (activePromise) return activePromise;
      activePromise = run(source).finally(()=>{ activePromise = null; });
      return activePromise;
    }
  });
})();

// 12) BOOZEN — Barafranca NL direct fix
// =====================================================================
(function CDBoozen(){
  const K_ON = 'cdBoozenScriptAan';
  const K_RUM = 'cdBoozenRumAmount';
  const K_COKE = 'cdBoozenCocaineAmount';
  const K_FORCE = 'cdBoozenForceSmuggling';
  const K_BUYOUT = 'cdBoozenBuyout';
  const JAIL_CHECK_MS = 5000;

  let on = GM_Get(K_ON, false);
  let forceSmuggling = !!GM_Get(K_FORCE, false);
  let busy = false;
  let loopTimer = null;
  let waitingJail = false;
  let detail = "Gereed";
  let lastNavAt = 0;
  let buyout = GM_Get(K_BUYOUT,GM_Get('cc_buyout',false))===true;
  GM_Set(K_BUYOUT,buyout);
  let formRecoveryPromise = null;

  // TEST19: een runtimepad; scheduling loopt uitsluitend via mrbSetTimeout.

  let rumAmount = Number(GM_Get(K_RUM, 40)) || 40;
  let cocaineAmount = Number(GM_Get(K_COKE, 13)) || 13;

  const block = addBlock(`
    <h4>Boozen</h4>

    <div class="gm-row" style="align-items:center;gap:8px;">
      <button id="cdbStart" class="gm-btn">${on ? 'Stop' : 'Start'}</button>
      <div id="cdbStatus" class="gm-status" style="margin:0;">
        ${on ? '<span class="ok">✅ Actief</span>' : '<span class="bad">⛔</span>'}
      </div>
    </div>

    <div class="gm-row" style="align-items:center;gap:6px;margin-top:7px;">
      <label style="display:flex;align-items:center;gap:6px;">
        <input id="cdbForceSmuggling" type="checkbox" ${forceSmuggling ? 'checked' : ''}>
        Force Smokkelen
      </label>
    </div>
    <div class="gm-row" style="align-items:center;gap:6px;margin-top:5px;">
      <label style="display:flex;align-items:center;gap:6px;">
        <input id="cdbBuyout" type="checkbox" ${buyout?'checked':''}>
        Uitkopen
      </label>
    </div>
    <div id="cdbJailStatus" style="font-size:11px;opacity:.9;margin-top:4px;"></div>

    <div class="gm-row" style="align-items:center;gap:6px;margin-top:7px;">
      <label style="width:58px;">Rum</label>
      <input id="cdbRumAmount" type="number" min="0" max="999" step="1" value="${rumAmount}" style="width:70px;">
    </div>

    <div class="gm-row" style="align-items:center;gap:6px;margin-top:5px;">
      <label style="width:58px;">Cocaine</label>
      <input id="cdbCocaineAmount" type="number" min="0" max="999" step="1" value="${cocaineAmount}" style="width:70px;">
    </div>

    <div class="gm-row" style="align-items:center;gap:8px;margin-top:7px;">
      <button id="cdbSaveAmounts" class="gm-btn">Save</button>
      <span id="cdbAmountsStatus" style="opacity:.85;font-size:12px;">${rumAmount}/${cocaineAmount}</span>
    </div>
  `, '12-cd-boozen');

  function ui(){
    const btn = q('#cdbStart', block);
    const st  = q('#cdbStatus', block);
    const amountStatus = q('#cdbAmountsStatus', block);
    const forceBox = q('#cdbForceSmuggling', block);

    if (btn) btn.textContent = on ? 'Stop' : 'Start';
    if (forceBox) forceBox.checked = !!forceSmuggling;
    const bailBox=q('#cdbBuyout',block);
    if(bailBox)bailBox.checked=buyout;
    const jailStatus=q('#cdbJailStatus',block);
    if(jailStatus)jailStatus.textContent=on?(waitingJail?(buyout?'Gevangenis: uitkopen':'Gevangenis: wachten · controle elke 5 sec'):detail):'';

    if (st) st.innerHTML = on
      ? '<span class="ok">✅ Actief</span>'
      : '<span class="bad">⛔</span>';

    if (amountStatus) amountStatus.textContent = `${rumAmount}/${cocaineAmount}`;
  }

  function saveAmounts(){
    const rumInput = q('#cdbRumAmount', block);
    const cokeInput = q('#cdbCocaineAmount', block);

    rumAmount = Math.max(0, Math.floor(Number(rumInput?.value || 0)));
    cocaineAmount = Math.max(0, Math.floor(Number(cokeInput?.value || 0)));

    GM_Set(K_RUM, rumAmount);
    GM_Set(K_COKE, cocaineAmount);

    if (rumInput) rumInput.value = rumAmount;
    if (cokeInput) cokeInput.value = cocaineAmount;

    ui();
  }

  const sleep = (ms) => new Promise(r => mrbSetTimeout(r, ms));

  function onSmugglingPage(){
    const h = String(location.href || '');
    const root = document.querySelector('#game_container');
    return /smuggling\.php/i.test(h) ||
           /moduleLegacySmuggling/i.test(String(root?.className || '')) ||
           !!document.querySelector('form[action="smuggling.php"], form[action*="smuggling.php"]');
  }

  function setDetail(msg){detail=msg;ui();}
  function blockedReason(){
    if(!on)return 'Gestopt';
    if(unsafeWindow.mrbManualControl?.isPaused?.())return 'Handmatige pauze · klik Hervat nu of wacht';
    if(unsafeWindow.mrbSessionSafeMode?.active?.() || (typeof gm_isGateVisible==='function' && gm_isGateVisible()))return 'Sessie-/beveiligingspauze';
    if(unsafeWindow.mrbServerBackoff?.active?.())return 'Serverpauze';
    return '';
  }
  function findTradeSubmit(form=findForm()){
    if(!form)return null;
    const controls=[...form.querySelectorAll('button,input[type="button"],input[type="submit"],input[type="image"],a[onclick],a.button,a.btn')];
    return controls.find(el=>!el.disabled && el.getAttribute('aria-disabled')!=='true' &&
      /koop\s*\/?\s*verkoop|buy\s*\/?\s*sell|\bkopen\b|\bverkopen\b/i.test(mrbPtText([el.value,el.textContent,el.title,el.alt,el.name].filter(Boolean).map(mrbPtLabel).join(' '))))||null;
  }
  function hasSmugglingForm(){
    const form=findForm();
    return !!(form && form.querySelector('input[name="rum"]') && form.querySelector('input[name="cocaine"]') && findTradeSubmit(form));
  }
  function goSmugglingPage(recover=false){
    if(blockedReason() || Date.now()-lastNavAt<3000)return false;
    lastNavAt=Date.now();
    return unsafeWindow.mrbNavigate?.('/smuggling.php',{source:'boozen',sameRouteRecovery:recover})===true;
  }
  async function ensureSmugglingForm(timeoutMs=6500){
    if(blockedReason() || isJailed())return false;
    if(hasSmugglingForm())return true;
    if(formRecoveryPromise)return formRecoveryPromise;
    formRecoveryPromise=(async()=>{
      setDetail('Smokkelen-pagina openen / wachten op formulier');
      goSmugglingPage(onSmugglingPage());
      const started=Date.now();
      while(Date.now()-started<timeoutMs){
        await sleep(250);
        if(blockedReason() || isJailed())return false;
        if(hasSmugglingForm())return true;
      }
      setDetail('Formulier nog niet beschikbaar · nieuwe controle');
      return false;
    })().finally(()=>{formRecoveryPromise=null;});
    return formRecoveryPromise;
  }

  const shortSettle = () => 900 + Math.floor(Math.random()*501);
  const shortInputDelay = () => 250 + Math.floor(Math.random()*201);

  // TEST19: oude 1s force-watchdog verwijderd; de hoofdloop is de enige Boozen-runner.

  function getMaxFromHeader(type){
    const root = document.querySelector('#game_container') || document.body;
    const spans = Array.from(root.querySelectorAll('span[value]'));

    const re = type === 'rum'
      ? /drank|booze|rum/i
      : /drugs|narcs|cocaine|cocaïne/i;

    const hit = spans.find(s => re.test(String(s.textContent || '')));
    const n = Number(hit?.getAttribute('value'));
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
  }

  function setValue(el, value){
    if (!el) return false;

    const v = String(Math.max(0, Math.floor(Number(value) || 0)));
    if (String(el.value || '') !== v) {
      try { el.focus(); } catch {}
      el.value = v;
      try { el.dispatchEvent(new Event('input',  { bubbles:true })); } catch {}
      try { el.dispatchEvent(new Event('change', { bubbles:true })); } catch {}
      try { el.blur(); } catch {}
    }
    return String(el.value || '') === v;
  }

  function findForm(){
    const root=document.querySelector('#game_container');
    if(!root)return null;
    const rum=root.querySelector('input[name="rum"]'),coke=root.querySelector('input[name="cocaine"]');
    if(!rum || !coke)return null;
    const form=rum.closest('form');
    if(form && form.contains(coke))return form;
    return null;
  }

  function setTradeMode(name, value){
    const form = findForm();
    const root = form || document;
    const radio = root.querySelector(`input[type="radio"][name="${name}"][value="${value}"]`);
    if (!radio) return false;
    if (!radio.checked) {
      try { radio.click(); } catch { radio.checked = true; }
      try { radio.dispatchEvent(new Event('change', { bubbles:true })); } catch {}
    }
    return !!radio.checked;
  }

  function readPocketInventory(){
    const form = findForm();
    const root = form || document;
    const rows = Array.from(root.querySelectorAll('tr'));
    const items = [];

    for (const row of rows) {
      const input = row.querySelector('input[type="text"][name]');
      if (!input) continue;
      const tds = row.querySelectorAll('td');
      if (!tds || tds.length < 3) continue;
      const unitTxt = String(tds[2].textContent || '').replace(/[^\d-]/g,'');
      const unit = Number.parseInt(unitTxt || '0',10);
      items.push({
        name:String(input.name || '').toLowerCase(),
        input,
        unit:Number.isFinite(unit) ? Math.max(0,unit) : 0,
        group: row.closest('.smuggling-booze') ? 'booze' : (row.closest('.smuggling-drugs') ? 'drugs' : '')
      });
    }
    return items;
  }

  function targetInventorySatisfied(items){
    if (!Array.isArray(items) || !items.length) return false;
    let rum=0, coke=0, other=0;
    for (const item of items) {
      if (item.name === 'rum') rum += item.unit;
      else if (item.name === 'cocaine') coke += item.unit;
      else other += item.unit;
    }
    const maxRum = getMaxFromHeader('rum');
    const maxCoke = getMaxFromHeader('cocaine');
    const targetRum = Math.min(rumAmount, maxRum ?? rumAmount);
    const targetCoke = Math.min(cocaineAmount, maxCoke ?? cocaineAmount);
    return other === 0 && rum === targetRum && coke === targetCoke;
  }

  function prepareSellAll(items){
    const form = findForm();
    const root = form || document;
    root.querySelectorAll('input[type="text"][name]').forEach(input => setValue(input,0));

    let booze=false, drugs=false, total=0;
    for (const item of items || []) {
      if (!item?.input || item.unit <= 0) continue;
      setValue(item.input,item.unit);
      total += item.unit;
      if (item.group === 'booze' || /rum|wine|cognac|whiskey|amaretto|beer|port/i.test(item.name)) booze=true;
      if (item.group === 'drugs' || /morfine|morphine|heroine|opium|cocaine|marihuana|marijuana|tabak|tobacco|lijm|glue/i.test(item.name)) drugs=true;
    }
    if (booze) setTradeMode('typebooze','sellbooze');
    if (drugs) setTradeMode('typedrugs','selldrugs');
    return total > 0;
  }

  function prepareBuyTargets(){
    const form = findForm();
    const root = form || document;
    root.querySelectorAll('input[type="text"][name]').forEach(input => setValue(input,0));

    const rum = root.querySelector('input[name="rum"]');
    const cocaine = root.querySelector('input[name="cocaine"]');
    if (!rum || !cocaine) return false;

    const maxRum = getMaxFromHeader('rum');
    const maxCoke = getMaxFromHeader('cocaine');
    const rumValue = Math.min(rumAmount, maxRum ?? rumAmount);
    const cokeValue = Math.min(cocaineAmount, maxCoke ?? cocaineAmount);

    const okRum = setValue(rum, rumValue);
    const okCoke = setValue(cocaine, cokeValue);
    if (rumValue > 0) setTradeMode('typebooze','buybooze');
    if (cokeValue > 0) setTradeMode('typedrugs','buydrugs');
    return okRum && okCoke;
  }


  function readDashboardMoney(){
    const root = document.querySelector('#game_container') || document.body;
    const txt = String(root?.innerText || '').replace(/\s+/g, ' ');
    const values = Array.from(txt.matchAll(/\$\s*([0-9][0-9.,]*)/g))
      .map(m => Number(String(m[1]).replace(/\./g, '').replace(',', '.')))
      .filter(Number.isFinite);
    return values.length ? Math.max(...values) : null;
  }

  function clickKoopVerkoop(){
    const reason=blockedReason();
    if(reason){setDetail(reason);return false;}
    if(isJailed()){setDetail('Gevangenis · wachten');return false;}
    const form=findForm();
    const btn=findTradeSubmit(form);
    if(!form || !btn){setDetail('Koop/Verkoop-knop ontbreekt of is uitgeschakeld');return false;}
    if(!btn.isConnected){setDetail('Formulier vervangen · opnieuw controleren');return false;}
    try { btn.click();setDetail('Koop/Verkoop geklikt · wacht op resultaat');return true; }
    catch(e){setDetail('Koop/Verkoop-klik mislukt');return false;}
  }

  function scheduleLoop(ms){
    if(loopTimer!==null)mrbClearTimeout(loopTimer);
    loopTimer=null;
    if(on)loopTimer=mrbSetTimeout(function boozenWake(){loopTimer=null;return loop();},ms);
  }
  function isJailed(){return unsafeWindow.mrbJailBuyoutControl?.isJailed?.()===true;}
  // Een idle Crimes/Cars mag een door Boozen getoonde gevangenispagina
  // niet overnemen voor uitkoop; eigen actieve Crimes/Cars-acties blijven intact.
  unsafeWindow.mrbBoozenJailControl=Object.freeze({
    ownsVisibleJail:()=>on && onSmugglingPage() && isJailed()
  });
  async function loop(){
    if (!on || busy) return;
    busy = true;

    try {
      const blocked=blockedReason();
      if(blocked){setDetail(blocked);return;}
      // Gedeelde jail-controller: pas verder wanneer de server echt vrij meldt.
      if (isJailed()) {
        waitingJail=true;ui();
        if(!buyout){
          // De oude jail/resultaat-DOM kan blijven staan nadat de straf afloopt.
          // Vraag de echte Smokkelen-status opnieuw op, zonder uitkoopklik.
          if(!unsafeWindow.mrbManualControl?.isPaused?.() &&
             !unsafeWindow.mrbSessionSafeMode?.active?.() &&
             !unsafeWindow.mrbServerBackoff?.active?.() &&
             !unsafeWindow.mrbGroupTransaction?.active?.()){
            goSmugglingPage(true);
          }
          return;
        }
        const jr = await unsafeWindow.mrbJailBuyoutControl.ensureFree('boozen');
        if (!jr?.free || !on) return;
      }
      waitingJail=false;setDetail('Smokkelen controleren');

      // Na jail/resultaat kan de URL nog smuggling zijn terwijl het formulier weg is.
      // Een transactie bezit daarom precies een formulier-herstelpoging.
      if (!await ensureSmugglingForm()) return;

      let inventory = readPocketInventory();

      // Iedere actieve Boozen-cyclus verkoopt eerst alles wat nog op zak is.
      // Daardoor ontstaat altijd genoeg pocketruimte voor de daaropvolgende koop.
      if (inventory.some(item => item.unit > 0)) {
        const preparedSell = prepareSellAll(inventory);
        if (!preparedSell){setDetail('Verkoop niet voorbereid');return;}
        await sleep(shortInputDelay());
        const beforeSellMoney = readDashboardMoney();
        if (!clickKoopVerkoop()) return;
        await sleep(shortSettle());

        const afterSellMoney = readDashboardMoney();
        if (beforeSellMoney != null && afterSellMoney != null) {
          const diff = afterSellMoney - beforeSellMoney;
          if (diff > 0) {
            try { unsafeWindow.mrbDashMetrics?.recordBoozenProfit?.(diff); } catch(e) {}
          }
        }

        if (!await ensureSmugglingForm()) return;
        inventory = readPocketInventory();
        if (inventory.some(item => item.unit > 0)) return; // alleen verder na serverbevestigde lege pocket
      }

      // Pocket is nu leeg: koop de ingestelde Rum/Cocaine-doelvoorraad.
      if (!prepareBuyTargets()){setDetail('Koop niet voorbereid');return;}
      await sleep(shortInputDelay());
      if (!clickKoopVerkoop()) return;
      await sleep(shortSettle());

      // Geen 'doelvoorraad = klaar'-eindstatus meer. De volgende hoofdloop
      // verkoopt deze voorraad weer en koopt opnieuw, zolang Boozen actief is.
    } finally {
      busy = false;
      if(on){
        waitingJail=isJailed() || (waitingJail && !hasSmugglingForm());
        if(waitingJail && !buyout)ui();
        scheduleLoop(waitingJail && !buyout ? JAIL_CHECK_MS : 700);
      }
    }
  }

  const startBtn = q('#cdbStart', block);
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      saveAmounts();
      on = !on;
      GM_Set(K_ON, on);
      ui();
      if(on){if(!busy)scheduleLoop(0);}else{waitingJail=false;scheduleLoop(0);ui();}
    });
  }

  const bailBox=q('#cdbBuyout',block);
  bailBox?.addEventListener('change',e=>{
    if(!e.isTrusted){ui();return;}
    buyout=!!bailBox.checked;GM_Set(K_BUYOUT,buyout);ui();
    if(on && !busy && (waitingJail || isJailed()))scheduleLoop(0);
  });

  const saveBtn = q('#cdbSaveAmounts', block);
  if (saveBtn) saveBtn.addEventListener('click', saveAmounts);

  const forceBox = q('#cdbForceSmuggling', block);
  if (forceBox) {
    forceBox.addEventListener('change', () => {
      forceSmuggling = !!forceBox.checked;
      GM_Set(K_FORCE, forceSmuggling);
      ui();
      if(on && forceSmuggling && !busy)scheduleLoop(0);
    });
  }

  [q('#cdbRumAmount', block), q('#cdbCocaineAmount', block)].forEach(inp => {
    if (!inp) return;
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveAmounts();
      }
    });
    inp.addEventListener('change', saveAmounts);
  });

  unsafeWindow.mrbBoozenDiag=()=>({on,forceSmuggling,buyout,busy,waitingJail,detail,blocked:blockedReason(),jailed:isJailed(),form:!!findForm(),submit:!!findTradeSubmit(),href:String(location.href)});
  ui();
  if (on) {
    scheduleLoop(1200);
  }
})();


// =====================================================================
// MRB GOLD TEST22 — OC CLEANUP
// - OC is nog PREP-only: geen pagina-acties totdat actuele HTML-selectors zijn gekoppeld.
// - Oude V9 planner/task-wrapper en kunstmatige 60s polling zijn verwijderd.
// - Toggle, rollen, requirements en state registry blijven de enige OC-bron.
// =====================================================================

// =====================================================================
// 3) OCBLOK
// =====================================================================

// =====================================================================
// MRB GOLD EDITION v11.7.0 — CENTRALE MODULE STATE REGISTRY
// =====================================================================
(function MRBModuleStateRegistry(){
  'use strict';
  if(unsafeWindow.mrbModuleStateRegistry?.version) return;
  const states=new Map();
  const listeners=new Set();
  function cleanId(v){return String(v||'').trim().toLowerCase();}
  function set(id,patch={}){id=cleanId(id);if(!id)return null;const prev=states.get(id)||{id,state:'IDLE',enabled:false,lastUpdate:0};const next={...prev,...patch,id,lastUpdate:Number(patch.lastUpdate)||Date.now()};states.set(id,next);for(const fn of listeners){try{fn({...next});}catch(e){}}return {...next};}
  function get(id){const v=states.get(cleanId(id));return v?{...v}:null;}
  function list(){return [...states.values()].map(v=>({...v}));}
  function subscribe(fn){if(typeof fn!=='function')return()=>{};listeners.add(fn);return()=>listeners.delete(fn);}
  unsafeWindow.mrbModuleStateRegistry=Object.freeze({version:'11.7.0',set,get,list,subscribe});
  ['crimes','cars','dnd','race','oc','boozen','lackey','bodyguard'].forEach(id=>set(id,{state:'IDLE',enabled:false,detail:'registry init'}));
})();

;(function MRBV11127OCPreparation(){
  'use strict';

  const PREP_MODE = true;
  const K_ON = 'oc_scriptAan';
  const K_ROLE = 'oc_role';
  const ROLE_KEYS = Object.freeze({ dr:'oc_dr', ee:'oc_ee', we:'oc_we' });
  const VALID_ROLES = Object.freeze(['leader','dr','ee','we']);
  const ROLE_LABELS = Object.freeze({
    leader:'Leider', dr:'Driver (DR)', ee:'Explosieven Expert (EE)', we:'Wapen Expert (WE)'
  });
  const ROLE_REQUIREMENTS = Object.freeze({
    dr:Object.freeze({ vehicle:true, description:'Selecteer een beschikbare auto' }),
    ee:Object.freeze({ explosive:'C4', description:'Selecteer C4' }),
    we:Object.freeze({ weapon:'Tommy Gun', weaponCount:2, bullets:100, description:'Zet 2 Tommy Guns en 100 kogels in' })
  });
  const FLOW = Object.freeze([
    'CHECK_TIMER','OPEN_GROUP_CRIMES','OPEN_OC','LEADER_FILL_INVITES','LEADER_SEND_INVITES',
    'WAIT_DR_READY','WAIT_EE_READY','WAIT_WE_READY','LEADER_START_OC','WAIT_RESULT',
    'PAYOUT_DR','PAYOUT_EE','PAYOUT_WE','COMPLETE'
  ]);

  const savedRoleRaw = String(GM_Get(K_ROLE,'leader') || 'leader').toLowerCase();
  let role = savedRoleRaw === 'slave' || savedRoleRaw === 'driver' ? 'dr' : savedRoleRaw;
  if (!VALID_ROLES.includes(role)) role = 'leader';
  let requestedEnabled = !!GM_Get(K_ON,false);
  let state = requestedEnabled ? 'PREP_WAIT_HTML' : 'IDLE';

  function names(){
    return {
      dr:String(GM_Get(ROLE_KEYS.dr,'') || '').trim(),
      ee:String(GM_Get(ROLE_KEYS.ee,'') || '').trim(),
      we:String(GM_Get(ROLE_KEYS.we,'') || '').trim()
    };
  }
  function missingNames(){
    const n=names();
    return ['dr','ee','we'].filter(k=>!n[k]);
  }
  function registry(){ return unsafeWindow.mrbModuleStateRegistry; }
  function publish(detail=''){
    registry()?.set?.('oc',{
      state, detail, enabled:requestedEnabled, requestedEnabled, prepMode:true, role,
      participants:names(), requirements:ROLE_REQUIREMENTS, lastUpdate:Date.now()
    });
  }
  function saveRole(nextRole){
    role=VALID_ROLES.includes(nextRole)?nextRole:'leader';
    GM_Set(K_ROLE,role);
    publish(requestedEnabled ? 'rol opgeslagen; OC actief en wacht op HTML-koppeling' : 'rol opgeslagen; OC staat uit');
    paint();
  }

  // Adapterlaag: deze functies worden na ontvangst van de actuele HTML ingevuld.
  // Tot die tijd voeren ze bewust geen DOM-acties uit.
  const htmlAdapter = Object.freeze({
    findLeadLink:()=>null,
    findAcceptLink:()=>null,
    findLeaderInviteFields:()=>({dr:null,ee:null,we:null}),
    findSendInvitesButton:()=>null,
    detectReadyRoles:()=>({dr:false,ee:false,we:false}),
    findDriverVehicleControl:()=>null,
    findExplosivesControl:()=>null,
    findWeaponControls:()=>({weapon:null,count:null,bullets:null}),
    findParticipantConfirmButton:()=>null,
    findStartButton:()=>null,
    findResult:()=>null,
    findPayoutControl:(_role)=>null
  });

  function buildPayoutQueue(){
    const n=names();
    return ['dr','ee','we'].map(key=>({role:key,name:n[key],state:`PAYOUT_${key.toUpperCase()}`}));
  }
  function validatePreparation(){
    const missing=missingNames();
    return {
      ready:missing.length===0,
      missing,
      role,
      roleLabel:ROLE_LABELS[role],
      participants:names(),
      requirements:ROLE_REQUIREMENTS,
      payoutQueue:buildPayoutQueue(),
      flow:[...FLOW]
    };
  }

  const block=addBlock(`
    <h4>OC <span style="font-size:10px;opacity:.8;">TEST / VOORBEREIDING</span></h4>
    <div class="gm-row" style="display:grid;grid-template-columns:1fr 1fr;gap:4px 8px;">
      ${VALID_ROLES.map(r=>`<label><input type="radio" name="ocRoleV1127" value="${r}" ${role===r?'checked':''}> ${ROLE_LABELS[r]}</label>`).join('')}
    </div>
    <div class="gm-row" style="align-items:center;gap:8px;margin-top:6px;">
      <button id="ocToggleV1127" class="gm-btn">${requestedEnabled?'Stop':'Start'}</button>
      <div id="ocStatusV1127" class="gm-status"></div>
    </div>
    <div id="ocPrepDetailsV1127" style="font-size:11px;line-height:1.35;margin-top:6px;opacity:.9;"></div>
  `,'03-oc');

  function paint(){
    const check=validatePreparation();
    const status=block.querySelector('#ocStatusV1127');
    const details=block.querySelector('#ocPrepDetailsV1127');
    const toggle=block.querySelector('#ocToggleV1127');
    if(toggle) toggle.textContent=requestedEnabled?'Stop':'Start';
    block.classList.toggle('gm-block-active',requestedEnabled);
    if(status) status.innerHTML=requestedEnabled?'<span class="ok">ACTIEF</span>':'<span class="bad">UIT</span>';
    if(details){
      const missing=check.missing.length ? `Ontbrekende namen: ${check.missing.map(x=>x.toUpperCase()).join(', ')}` : 'DR, EE en WE zijn ingevuld';
      details.innerHTML=`${requestedEnabled?'Wacht op HTML — er worden nog geen OC-acties uitgevoerd':'Module gestopt'}<br>${missing}<br>DR: auto • EE: C4 • WE: 2 Tommy Guns + 100 kogels<br>Leider: starten na 3× gereed → uitbetalen aan DR, EE en WE`;
    }
  }
  block.querySelectorAll('input[name="ocRoleV1127"]').forEach(el=>el.addEventListener('change',e=>saveRole(e.target.value)));
  block.querySelector('#ocToggleV1127')?.addEventListener('click',()=>{
    requestedEnabled=!requestedEnabled;
    GM_Set(K_ON,requestedEnabled);
    state=requestedEnabled?'PREP_WAIT_HTML':'IDLE';
    publish(requestedEnabled?'OC actief; wacht op HTML-koppeling':'OC handmatig gestopt');
    paint();
    try{ unsafeWindow.__mrbRefreshCategories?.(); }catch(e){}
  });

  unsafeWindow.mrbOCPreparation = Object.freeze({
    version:'11.12.7', prepMode:PREP_MODE, roles:VALID_ROLES, labels:ROLE_LABELS,
    requirements:ROLE_REQUIREMENTS, flow:FLOW, names, validate:validatePreparation,
    payoutQueue:buildPayoutQueue, htmlAdapter
  });
  // TEST22: kleine compatibele controller. Geen scheduler/planner-eigenaarschap meer;
  // `isPlannerManaged()` blijft alleen als legacy read-only alias zodat oudere
  // GroupCrimes-guards geen OC-acties uitvoeren terwijl de PREP-toggle aan staat.
  unsafeWindow.mrbOC2Control = Object.freeze({
    version:'6.0.0-test22-oc-clean', isEnabled:()=>requestedEnabled, isPlannerManaged:()=>requestedEnabled,
    ownsFlow:()=>requestedEnabled, role:()=>role, state:()=>state, prepMode:()=>true,
    getState:()=>({enabled:requestedEnabled,requestedEnabled,prepMode:true,role,state,...validatePreparation()})
  });

  unsafeWindow.cc_api = unsafeWindow.cc_api || {};
  unsafeWindow.cc_api.ocSet = function(on, why='master'){
    on=!!on;
    if(on===requestedEnabled) return;
    requestedEnabled=on;
    GM_Set(K_ON,requestedEnabled);
    state=requestedEnabled?'PREP_WAIT_HTML':'IDLE';
    publish(requestedEnabled?`OC actief (${why}); wacht op HTML-koppeling`:`OC gestopt (${why})`);
    paint();
    try{ unsafeWindow.__mrbRefreshCategories?.(); }catch(e){}
  };

  paint();
  publish(requestedEnabled?'OC actief; wacht op HTML-koppeling':'OC staat uit');
})();

// =====================================================================
// =====================================================================
// MRB GOLD EDITION v9.2.0 — FASE 3
// - Historische Crimes/Cars planner-migratie; runtime loopt nu uitsluitend via Unified Scheduler.
// - De bestaande bewezen uitvoerflow blijft behouden.
// - De losse 1-seconde interval wordt in planner-modus uitgeschakeld.
// - Legacy D&D is uit dit Crimes/Cars-blok verwijderd; de aparte centrale D&D-module is exclusief.
// =====================================================================

// CRIMESBLOK
// =====================================================================
;(function CrimesCars(){

  // ---- Config
  const INFO_PAGE      = '/information.php';
  const CRIMES_QS      = '/?module=Crimes';
  const CARS_QS        = '/?module=Cars';
  const SMUGGLING_QS   = '/smuggling.php';

  const CLICK_TIMEOUT_MS = 1500; // aangepast van 8000 naar 1500

  // Variabele vertraging voor Crimes / Cars acties (instelbaar via Timer-blok)
  const CRIME_ACTION_DELAY_MIN_MS = 3000;
  const CRIME_ACTION_DELAY_MAX_MS = 5000;

  const FALLBACK_CRIMES_MS = 80_250;   // 80.2s
  const FALLBACK_CARS_MS   = 270_250;  // 270.2s
  const TOO_EARLY_RETRY_MS = 1_000;    // bij "Too tired" zonder popup countdown
  const JAIL_PAUSE_MS      = 10_000;   // centrale jail-pauze hele blok
  const JAIL_RELEASE_STABLE_MS = 900;   // vrij-status moet kort stabiel zijn voor timer-sync
  const JAIL_RELEASE_MAX_MS    = 60_000; // harde bovengrens voor één buyout-overgang

  // D&D mag alleen als Crimes én Cars nog > 30 sec hebben
  const DD_MIN_BUFFER_MS = 30_000;
  const DD_POST_RUN_GRACE_MS = 3_000;

  // Confirm-sync na action
  const INFO_CONFIRM_TIMEOUT_MS = 8000;

  // Passieve achtervang-sync
  const PASSIVE_INFO_SYNC_MS = 25_000;

  // ---- Keys
  const K_RUN   = 'cc_running';
  const K_DOCR  = 'cc_doCrimes';
  const K_DOCA  = 'cc_doCars';
  const K_DODD  = 'cc_doDD';
  const K_BUY   = 'cc_buyout';

  const K_CR_NEXT      = 'cc_crimes_next';
  const K_CA_NEXT      = 'cc_cars_next';
  const K_CR_ATTEMPT   = 'cc_crimes_last_attempt';
  const K_CA_ATTEMPT   = 'cc_cars_last_attempt';
  const K_DD_RETRY     = 'cc_dd_retry';
  const K_JAIL_UNTIL   = 'cc_jail_until';

  // TEST8: korte lease op identieke Crimes/Cars-SPA navigatie.
  // Dit voorkomt dat meerdere scheduler-wakes dezelfde modulepagina opnieuw
  // aanvragen terwijl de eerste Omerta loadPage nog bezig is.
  let ccNavLeaseTarget = '';
  let ccNavLeaseUntil = 0;

  // TEST27Z-CCFIX: een fysieke klik is nog geen bewezen serveractie.
  // Houd een korte verificatiestatus bij totdat DOM/outcome of Mijn Account
  // aantoonbaar bevestigt dat de server de poging heeft verwerkt.
  let ccPendingClickKind = '';
  let ccPendingClickAt = 0;
  const CC_CLICK_VERIFY_MS = 4500;
  const CC_PENDING_CLICK_MAX_MS = 15000;
  function setPendingClick(kind){ ccPendingClickKind=kind; ccPendingClickAt=Date.now(); }
  function clearPendingClick(){ ccPendingClickKind=''; ccPendingClickAt=0; }
  function pendingClickRecent(kind){ return ccPendingClickKind===kind && ccPendingClickAt>0 && Date.now()-ccPendingClickAt<=CC_PENDING_CLICK_MAX_MS; }

  // ---- SPA loader
  const loadPage = (()=>{
    const blocked=()=>{ try{return !!unsafeWindow.mrbSessionSafeMode?.active?.();}catch(_){return false;} };
    try{
      const gui = unsafeWindow?.omerta?.GUI?.container;
      if (unsafeWindow.mrbNavigate) return h=>{
        if (blocked()) return false;
        try { if (unsafeWindow.mrbServerBackoff?.active?.()) return false; } catch(_) {}
        const now=Date.now();
        if (h===ccNavLeaseTarget && now<ccNavLeaseUntil){
          try { console.debug('[MRB CCFIX] NAV lease actief', {target:h,remainingMs:ccNavLeaseUntil-now}); } catch(_) {}
          try { unsafeWindow.mrbUnifiedDiagnostics?.add?.('CC_NAV_SUPPRESS',{target:h,remaining:ccNavLeaseUntil-now}); } catch(_) {}
          return true;
        }
        ccNavLeaseTarget=h; ccNavLeaseUntil=now+8000;
        let ok=false;
        try { ok=unsafeWindow.mrbNavigate(h,{source:'crimes-cars'})===true; } catch(_) { ok=false; }
        try { console.log(`[MRB CCFIX] NAV ${ok?'OK':'FAIL'} -> ${h}`); } catch(_) {}
        if (!ok){ ccNavLeaseTarget=''; ccNavLeaseUntil=0; }
        return ok;
      };
      if (gui && typeof gui.loadPage === 'function') return h=>{
        if (blocked()) return false;
        try { if (unsafeWindow.mrbServerBackoff?.active?.()) return false; } catch(_) {}
        const now=Date.now();
        if (h===ccNavLeaseTarget && now<ccNavLeaseUntil) return true;
        ccNavLeaseTarget=h; ccNavLeaseUntil=now+8000;
        const ok=unsafeWindow.mrbNavigate?.(h,{source:'crimes-cars'}) ?? false;
        if (!ok){ ccNavLeaseTarget=''; ccNavLeaseUntil=0; }
        return ok;
      };
    }catch{}
    return h=>{
      if (blocked()) return false;
      // Barafranca NL gebruikt SPA-routes zoals /index.php#/?module=Cars.
      // De oude fallback stuurde /?module=Cars naar de root-query, waardoor Cars soms niet laadde.
      if (h.startsWith('/?module=')) location.href = '/index.php#' + h;
      else if (h.startsWith('?module=')) location.href = '/index.php#/' + h;
      else if (h.startsWith('?')) location.search = h;
      else if (h.startsWith('#')) location.hash = h.slice(1);
      else location.href = h;
    };
  })();

  // ---- Helpers
  function q(sel, root=document){ return root.querySelector(sel); }
  const norm = s => String(s||'').replace(/\s+/g,' ').trim();

  function pageText(){ return norm(mrbPtText(document.body?.innerText || '')); }

  function gameContainer(){
    return document.querySelector('#game_container');
  }

  function gameText(){
    return norm(mrbPtText(gameContainer()?.innerText || ''));
  }

  function currentModuleClass(){
    return String(gameContainer()?.className || '');
  }

  function onRelevantJailModule(){
    const href = location.href || '';
    const moduleClass = currentModuleClass();

    return (
      /modulelegacy.*smuggl/i.test(moduleClass) ||
      /modulelegacy.*crime/i.test(moduleClass) ||
      /modulelegacy.*car/i.test(moduleClass) ||
      /smuggling\.php\b/i.test(href) ||
      /[?&]module=Crimes\b/i.test(href) ||
      /[?&]module=Cars\b/i.test(href)
    );
  }

  function jailBuyoutButton(){
    const gc = gameContainer();
    if (!gc) return null;
    const legacy=gc.querySelector('form[action="/iminjail.php"] input[type="submit"][name="buymeout"], input[type="submit"][name="buymeout"]');
    return legacy||mrbPtJailBuyoutButton(gc);
  }

  function isVisible(el){
    return !!el && (el.offsetParent !== null) &&
      (getComputedStyle(el).visibility !== 'hidden') &&
      (getComputedStyle(el).display !== 'none');
  }

  function isLoggedOut(){ return gm_isGateVisible(); }
  function captchaActief(){ return document.getElementById('recaptcha-popup') !== null; }

  function safeClick(el){
    try{ el.click(); }
    catch{ el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window})); }
  }

  // TEST12: BaraFranca kan na een afgeronde Race een Race-resultaattekst in de
  // game-container laten staan terwijl de URL al naar Crimes/Cars is gewijzigd.
  // Dat is geen geldige Crimes/Cars-pagina en mag dus nooit in een navigatieretrylus
  // terechtkomen. We geven de CC-owner vrij, synchroniseren via Mijn Account en
  // begrenzen volgende pogingen met een oplopende korte recovery-wacht.
  let ccForeignRecoveryUntil = 0;
  let ccForeignRecoveryStreak = 0;
  let ccForeignRecoveryLastAt = 0;
  function ccForeignResultNotice(){
    const t = norm(mrbPtText(gameContainer()?.innerText || document.body?.innerText || ''));
    return /(?:de\s+race\s+is\s+afgelopen|race\s+is\s+afgelopen).*?(?:postbus|resultat)|(?:the\s+race\s+(?:is|has)\s+(?:over|ended|finished)).*?(?:inbox|result)/i.test(t);
  }
  function recoverFromForeignResult(kind){
    const now=Date.now();
    if (now-ccForeignRecoveryLastAt > 60000) ccForeignRecoveryStreak=0;
    ccForeignRecoveryLastAt=now;
    ccForeignRecoveryStreak=Math.min(4,ccForeignRecoveryStreak+1);
    const delay=[0,4000,8000,15000,25000][ccForeignRecoveryStreak] || 25000;
    ccForeignRecoveryUntil=now+delay;
    try{ unsafeWindow.mrbRaceTransaction?.release?.(); }catch(_){}
    try{ unsafeWindow.mrbFlightRecorder?.add?.('CC_FOREIGN_RESULT',{kind,delay,href:String(location.href||''),streak:ccForeignRecoveryStreak}); }catch(_){}
    try{ unsafeWindow.mrbUnifiedDiagnostics?.add?.('CC_FOREIGN_RESULT',{kind,delay,href:String(location.href||''),streak:ccForeignRecoveryStreak}); }catch(_){}
    if(kind==='crimes'){ crimesServerReady=false; crimesServerSyncAt=0; }
    if(kind==='cars'){ carsServerReady=false; carsServerSyncAt=0; }
    busy=false; current=''; stopWaiters(); paint();
    loadPage('/information.php');
    mrbSetTimeout(()=>{
      if(!running || pausedCaptcha || isLoggedOut()) return;
      try{ resyncFromInfo(); }catch(_){}
      try{ unsafeWindow.mrbUnifiedRunnableDispatcher?.dispatch?.(); }catch(_){}
    }, Math.max(1200,delay));
    return true;
  }

  // TEST9: een Crimes/Cars-actie mag nooit meer een knop op een willekeurige
  // handmatig geopende pagina gebruiken. De scheduler mag de intentie bewaren,
  // maar execute-permission bestaat alleen op de exacte modulepagina.
  function onExactCrimesCarsPage(kind){
    const href = String(location.href || '');
    const gc = gameContainer();
    const cls = String(gc?.className || '');
    if (kind === 'crimes') {
      const root = document.querySelector('#module_Crimes, #crime-choices');
      return !!root && (/[?&#/]module=Crimes(?:\b|$)/i.test(href) || /module[_-]?Crimes|modulelegacy.*crime/i.test(cls) || !!document.querySelector('#crime-choices'));
    }
    if (kind === 'cars') {
      const root = document.querySelector('#module_Cars, #nick-car-choices, #car-choices, #cars-choices, [id*="car"][id*="choices"]');
      return !!root && (/[?&#/]module=Cars(?:\b|$)/i.test(href) || /module[_-]?Cars|modulelegacy.*car/i.test(cls) || !!document.querySelector('#nick-car-choices, #car-choices, #cars-choices'));
    }
    return false;
  }

  function ccClickBlocked(kind, reason, el){
    try {
      console.warn(`[MRB Unified TEST9] ${kind} CLICK BLOCKED: ${reason}`);
      unsafeWindow.mrbFlightRecorder?.add?.('CC_CLICK_BLOCKED',{kind,reason,href:String(location.href||''),button:norm(el?.value||el?.textContent||'').slice(0,80)});
      unsafeWindow.mrbUnifiedDiagnostics?.add?.('CC_CLICK_BLOCKED',{kind,reason,href:String(location.href||'')});
    } catch(_) {}
    return false;
  }

  function safeCrimesCarsActionClick(el, kind){
    if (!el) return ccClickBlocked(kind,'geen element',el);
    if (!running || pausedCaptcha || current !== kind) return ccClickBlocked(kind,'actie-owner niet meer geldig',el);
    try { if (unsafeWindow.mrbManualControl?.isPaused?.()) return ccClickBlocked(kind,'handmatige bediening actief',el); } catch(_) {}
    if (!onExactCrimesCarsPage(kind)) return ccClickBlocked(kind,'verkeerde modulepagina',el);
    if (!el.isConnected || !isVisible(el) || el.disabled) return ccClickBlocked(kind,'knop niet meer geldig/zichtbaar',el);
    safeClick(el);
    return true;
  }

  function sleep(ms){ return new Promise(r=>mrbSetTimeout(r, ms)); }

  function crimeActionDelay(){
    if (typeof unsafeWindow.mrbVarDelayMs === 'function') return unsafeWindow.mrbVarDelayMs();
    return CRIME_ACTION_DELAY_MIN_MS + Math.floor(Math.random() * (CRIME_ACTION_DELAY_MAX_MS - CRIME_ACTION_DELAY_MIN_MS + 1));
  }

  function remainingMs(nextTs){
    return Math.max(0, Number(nextTs || 0) - Date.now());
  }

  function setInputValue(input, value){
    if (!input) return;
    input.value = String(value);
    input.dispatchEvent(new Event('input',  { bubbles:true }));
    input.dispatchEvent(new Event('change', { bubbles:true }));
  }

  function setRadioValue(name, value){
    const el = document.querySelector(`input[type="radio"][name="${name}"][value="${value}"]`);
    if (!el) return false;
    el.checked = true;
    el.dispatchEvent(new Event('change', { bubbles:true }));
    return true;
  }

  function getBuySellButton(){
    return Array.from(document.querySelectorAll('input[type="submit"]'))
      .find(btn => /buy\/sell/i.test(btn.value || '') && isVisible(btn) && !btn.disabled) || null;
  }

  function rowShowsNow(raw){
    const t = norm(mrbPtTime(raw));
    if (!t) return false;
    if (/\bnow\b/i.test(t)) return true;
    const ms = parseRemainingToMs(t);
    return ms === 0;
  }

  function onInfoPage(){
    // PT: the URL can say information.php while a jail result is still rendered.
    return mrbPtHasAccountTimers(gameContainer());
  }

  function kindToPage(kind){
    return kind === 'crimes' ? CRIMES_QS : CARS_QS;
  }

  function readPopupCountdownMs(){
    const li = document.querySelector('.popup-countdown-footer li[data-time-end][data-timecb="popupButtonNow"]');
    if (!li) return null;

    const raw = li.getAttribute('data-time-end') || li.dataset.timeEnd;
    const endSec = parseInt(raw || '', 10);
    if (!Number.isFinite(endSec) || endSec <= 0) return null;

    return Math.max(0, (endSec * 1000) - Date.now());
  }

  // De echte Omerta cooldownknop heeft voor Crimes en Cars hetzelfde ID.
  // Het onclick-doel bepaalt bij welke module hij hoort. Tekst en leestekens
  // zijn daarom bewust niet leidend.
  function getReadyPopupButton(kind){
    const moduleRoot = document.querySelector(kind === 'crimes' ? '#module_Crimes' : '#module_Cars');
    const btn = moduleRoot?.querySelector('#popupButtonNow') || document.querySelector('#popupButtonNow');
    if (!btn || btn.disabled || !isVisible(btn)) return null;

    const onclick = String(btn.getAttribute('onclick') || '');
    const expected = kind === 'crimes' ? 'menu-item-crimes-crimes' : 'menu-item-crimes-cars';
    if (onclick && !onclick.includes(expected)) return null;

    const countdown = readPopupCountdownMs();
    if (countdown !== null && countdown > 1000) return null;
    return btn;
  }

  function resumeFromReadyPopup(kind){
    const btn = getReadyPopupButton(kind);
    if (!btn) return false;

    safeClick(btn);
    // De knop opent de echte Crimes/Cars-keuzepagina via de menu-handler.
    // Houd dezelfde actiecyclus en lease vast; start geen nieuwe navigatie.
    mrbSetTimeout(()=>{
      if (!running || pausedCaptcha || current !== kind) return;
      waitAndClick(kind);
    }, 700);
    return true;
  }

  // ---- State
  let running    = !!GM_Get(K_RUN, false);
  let gatePaused = false;

  let doCrimes = !!GM_Get(K_DOCR, true);
  let doCars   = !!GM_Get(K_DOCA, true);
  let doDD     = false; // v11.12.8: legacy D&D permanent uitgeschakeld
  let buyOut   = !!GM_Get(K_BUY,  false);

  // Oude opgeslagen vinkstatus migreren: centrale D&D is voortaan de enige uitvoerder.
  if (GM_Get(K_DODD, false)) GM_Set(K_DODD, false);

  let crimesNext = Number(GM_Get(K_CR_NEXT, Date.now())) || Date.now();
  let carsNext   = Number(GM_Get(K_CA_NEXT, Date.now())) || Date.now();

  // 6.0.0-test3: de Unified Scheduler mag Crimes/Cars alleen runnable maken
  // wanneer Mijn Account (zichtbaar of via background sync) dit server-side bevestigt.
  // Lokale afteldeadlines zijn uitsluitend UI/planning en nooit meer toestemming om te navigeren.
  let crimesServerReady = false;
  let carsServerReady = false;
  let crimesServerSyncAt = 0;
  let carsServerSyncAt = 0;
  const SERVER_READY_FRESH_MS = 30_000;
  let crimesLastAttempt = Number(GM_Get(K_CR_ATTEMPT, 0)) || 0;
  let carsLastAttempt   = Number(GM_Get(K_CA_ATTEMPT, 0)) || 0;
  let ddRetryAt  = Number(GM_Get(K_DD_RETRY, 0)) || 0;
  let jailUntil  = Number(GM_Get(K_JAIL_UNTIL, 0)) || 0;

  let ddBoozeReady = false;
  let ddDrugsReady = false;

  let captchaObserver = null;
  let pausedCaptcha = false;
  let beeped = false;

  let busy = false;
  let current = ''; // 'crimes' | 'cars' | 'dd'

  let obs = null;
  let clickTimeoutId = null;
  let outcomeTimeoutId = null;
  let crimeActionTimerId = null;
  let forcedRetryTimerId = null;
  let forcedRetryKind = '';
  let forcedRetryUntil = 0;

  let confirmObs = null;
  let confirmTimeoutId = null;
  let confirmPendingKind = '';

  let lastJailParkAt = 0;
  let lastPassiveInfoSyncAt = 0;

  // TEST27K: één expliciete jail-release state binnen dezelfde centrale CC-task.
  // Geen losse timeout-loop: schedulerNextAt() houdt deze transitie wakker.
  let jailReleasePending = false;
  let jailReleaseKind = '';
  let jailReleaseStage = ''; // 'wait-free' | 'sync-info'
  let jailReleaseStartedAt = 0;
  let jailReleaseFreeSeenAt = 0;
  let jailReleaseLastClickAt = 0;
  let jailReleaseLastNavAt = 0;

  // TEST27: na een eigen CC-poging moet de server eerst een echte toekomstige
  // cooldown tonen voordat dezelfde nog zichtbare Nu/Now opnieuw als nieuwe run
  // mag worden geaccepteerd. Dit voorkomt CC-starvation van Race/Heist/Spot.
  let crimesAwaitFreshCooldown = false;
  let carsAwaitFreshCooldown = false;
  let crimesAwaitFreshSince = 0;
  let carsAwaitFreshSince = 0;
  const CC_STALE_NOW_GRACE_MS = 45_000;

  function lastAttemptAt(kind){
    return kind === 'crimes' ? crimesLastAttempt : carsLastAttempt;
  }

  function markAttempt(kind, source='script'){
    const now = Date.now();
    if (kind === 'crimes'){
      crimesLastAttempt = now;
      crimesAwaitFreshCooldown = true;
      crimesAwaitFreshSince = now;
      crimesServerReady = false;
      GM_Set(K_CR_ATTEMPT, now);
    } else if (kind === 'cars'){
      carsLastAttempt = now;
      carsAwaitFreshCooldown = true;
      carsAwaitFreshSince = now;
      carsServerReady = false;
      GM_Set(K_CA_ATTEMPT, now);
    }
    try { console.log(`[Crimes/Cars] ${kind} poging geregistreerd (${source})`); } catch(_) {}
  }

  function acceptServerDeadline(kind, remaining, source='sync'){
    if (remaining === null) return false;
    const now = Date.now();
    const currentNext = kind === 'crimes' ? crimesNext : carsNext;
    const nextRemaining = Math.max(0, Number(remaining) || 0);

    // Zodra de lokaal bekende timer gereed is, mag een losse/vertraagde sync
    // hem niet terug de toekomst in duwen zonder dat er werkelijk is geklikt.
    // Hiermee blijft Nu staan totdat dezelfde actiecyclus aantoonbaar begon.
    const wasDue = Number(currentNext || 0) <= now + 1500;
    const movesFuture = nextRemaining > 5000;

    // TEST27Z-CCFIX: als de DOM na de klik geen duidelijke overgang liet zien,
    // is een echte toekomstige Mijn Account-cooldown alsnog hard serverbewijs.
    // Alleen dan registreren we de poging. Blijft de server op Nu, dan was de
    // klik niet verwerkt en mag dezelfde actiecyclus opnieuw worden uitgevoerd.
    if (pendingClickRecent(kind)){
      if (movesFuture){
        markAttempt(kind, `serverbevestigd-na-klik:${source}`);
        clearPendingClick();
        try { console.log(`[MRB CCFIX] ${kind} klik bevestigd door servercooldown (${Math.ceil(nextRemaining/1000)}s)`); } catch(_) {}
      } else if (nextRemaining <= 0){
        clearPendingClick();
        try { console.warn(`[MRB CCFIX] ${kind} klik NIET verwerkt: server staat nog op Nu -> opnieuw proberen`); } catch(_) {}
      }
    }

    const ownAttemptRecent = now - lastAttemptAt(kind) <= 60_000;
    if (wasDue && movesFuture && !ownAttemptRecent){
      try { console.warn(`[Crimes/Cars] ${kind} toekomsttimer uit ${source} genegeerd: lokale deadline was al Nu en er is geen poging geregistreerd.`); } catch(_) {}
      return false;
    }
    return true;
  }

  function applyServerDeadline(kind, remaining, source='sync'){
    if (remaining === null || remaining === undefined) return false;
    const now = Date.now();
    const ms = Math.max(0, Number(remaining) || 0);
    const next = now + ms;
    const ready = ms <= 0;

    const awaiting = kind === 'crimes' ? crimesAwaitFreshCooldown : carsAwaitFreshCooldown;
    const awaitSince = kind === 'crimes' ? crimesAwaitFreshSince : carsAwaitFreshSince;
    const awaitAge = awaitSince > 0 ? now - awaitSince : 0;

    // TEST27: direct na een eigen poging kan Mijn Account nog kort de oude Nu/Now
    // tonen. Dat is geen nieuwe server-run. Houd execute-permission dan uit totdat
    // eerst een echte toekomstige cooldown (>5s) is gezien. Bij een 403/mislukte
    // update vervalt deze bescherming begrensd zodat CC later opnieuw kan proberen.
    if (awaiting && ready && awaitAge < CC_STALE_NOW_GRACE_MS){
      if (kind === 'crimes'){
        crimesServerReady = false;
        crimesServerSyncAt = now;
      } else {
        carsServerReady = false;
        carsServerSyncAt = now;
      }
      try { console.debug(`[MRB TEST27] ${kind} stale Nu/Now genegeerd na eigen poging (${source}, ${Math.ceil(awaitAge/1000)}s)`); } catch(_) {}
      return true;
    }

    if (awaiting && (ms > 5000 || awaitAge >= CC_STALE_NOW_GRACE_MS)){
      if (kind === 'crimes'){
        crimesAwaitFreshCooldown = false;
        crimesAwaitFreshSince = 0;
      } else {
        carsAwaitFreshCooldown = false;
        carsAwaitFreshSince = 0;
      }
      if (ms > 5000){
        try { console.debug(`[MRB TEST27] ${kind} nieuwe servercooldown bevestigd (${Math.ceil(ms/1000)}s)`); } catch(_) {}
      }
    }

    // Serverinformatie blijft leidend zodra de stale-Now overgang hierboven is afgehandeld.
    if (kind === 'crimes'){
      crimesNext = next;
      crimesServerReady = ready;
      crimesServerSyncAt = now;
      GM_Set(K_CR_NEXT, crimesNext);
    } else {
      carsNext = next;
      carsServerReady = ready;
      carsServerSyncAt = now;
      GM_Set(K_CA_NEXT, carsNext);
    }
    try {
      if (!ready && ms > 0) console.debug(`[MRB Unified TEST5] ${kind} niet runnable: server ${Math.ceil(ms/1000)}s`);
      if (ready) console.log(`[MRB Unified TEST5] ${kind} runnable door serverbevestiging (${source})`);
    } catch(_) {}
    return true;
  }

  // captcha resume state
  let resumeNeeded = false;
  let resumeKind = '';
  let resumePhase = '';

  // ---- UI
  const block = addBlock(`
    <h4>Crimes</h4>

    <button id="ccToggle" class="gm-btn">${running ? 'Stop' : 'Start'}</button>

    <div class="gm-row" style="gap:10px;margin-top:6px;">
      <label><input type="checkbox" id="ccDoCr"> Crimes</label>
      <label><input type="checkbox" id="ccDoCa"> Cars</label>
      <label><input type="checkbox" id="ccBuy"> Buy out</label>
    </div>

    <div id="ccStatus" class="gm-status" style="margin-top:6px;"></div>
  `,'03-crimes-cars');

  function jailPauseActive(){
    return Date.now() < jailUntil;
  }

  function forcedRetryActive(){
    return !!forcedRetryKind && Date.now() < forcedRetryUntil;
  }

  function statusText(){
    const r = running ? '✅ Actief' : '⛔';
    const cap = pausedCaptcha ? ' — ⏸️ Captcha' : '';
    const gate = gatePaused ? ' — ⏸️ Gate' : '';
    const jail = jailPauseActive() ? ` — ⏸️ Jail ${Math.ceil((jailUntil - Date.now())/1000)}s` : '';
    const early = forcedRetryActive() ? ` — ⏳ Retry ${forcedRetryKind} ${Math.ceil((forcedRetryUntil - Date.now())/1000)}s` : '';
    const conf = confirmPendingKind ? ` — 🔎 Confirm ${confirmPendingKind}` : '';
    return `${r}${cap}${gate}${jail}${early}${conf}`;
  }

  function paint(){
    const tBtn = q('#ccToggle', block);
    if (tBtn) tBtn.textContent = running ? 'Stop' : 'Start';

    const cr = q('#ccDoCr', block);
    const ca = q('#ccDoCa', block);
    const bo = q('#ccBuy',  block);

    if (cr) cr.checked = !!doCrimes;
    if (ca) ca.checked = !!doCars;
    if (bo) bo.checked = !!buyOut;

    const st = q('#ccStatus', block);
    if (st) st.textContent = statusText();
  }

  // ---- beep
  let audioCtx = null;
  function ensureAudio(){
    if (!audioCtx){
      try{ audioCtx = new (unsafeWindow.AudioContext||unsafeWindow.webkitAudioContext)(); }catch{}
    }
    return !!audioCtx;
  }
  function beep(){
    if (!ensureAudio()) return;
    try{
      const o=audioCtx.createOscillator(), g=audioCtx.createGain();
      o.type='square'; o.frequency.value=880;
      o.connect(g); g.connect(audioCtx.destination);
      g.gain.setValueAtTime(0.06, audioCtx.currentTime);
      o.start(); o.stop(audioCtx.currentTime+0.25);
    }catch{}
  }

  function stopWaiters(){
    if (obs){ try{obs.disconnect();}catch{} obs=null; }
    if (clickTimeoutId){ mrbClearTimeout(clickTimeoutId); clickTimeoutId=null; }
    if (outcomeTimeoutId){ mrbClearTimeout(outcomeTimeoutId); outcomeTimeoutId=null; }
    if (crimeActionTimerId){ mrbClearTimeout(crimeActionTimerId); crimeActionTimerId=null; }
  }

  // TEST30A: één begrensde wake na server-backoff. Geen extra loop: iedere
  // nieuwe 403 herarmeert uitsluitend deze ene timeout op de nieuwste until.
  let ccBackoffWakeTimerId = null;
  function releaseForServerBackoff(meta={}){
    let st={};
    try { st=unsafeWindow.mrbServerBackoff?.state?.()||{}; } catch(_) {}
    const until=Math.max(Date.now()+250, Number(meta?.until||st?.until||0)||Date.now()+120000);
    const reason=String(meta?.reason||st?.reason||'HTTP 403');
    const hadActiveCycle=!!(busy || current || confirmPendingKind || forcedRetryKind || ccPendingClickKind);

    clearForcedRetry();
    stopConfirmSync();
    stopWaiters();
    clearPendingClick();
    ccNavLeaseTarget='';
    ccNavLeaseUntil=0;
    busy=false;
    current='';

    if (ccBackoffWakeTimerId){ mrbClearTimeout(ccBackoffWakeTimerId); ccBackoffWakeTimerId=null; }
    ccBackoffWakeTimerId=mrbSetTimeout(()=>{
      ccBackoffWakeTimerId=null;
      if (!running) return;
      try {
        const live=unsafeWindow.mrbServerBackoff?.state?.()||{};
        if (live.active){ releaseForServerBackoff(live); return; }
      } catch(_) {}
      // Hervat via dezelfde centrale owner. Op Mijn Account worden timers eerst
      // opnieuw server-side bevestigd; elders laat de dispatcher de normale
      // CC-preempt naar Mijn Account uitvoeren.
      try { unsafeWindow.mrbUnifiedRunnableDispatcher?.dispatch?.(); } catch(_) {}
      paint();
    }, Math.max(250, until-Date.now()+250));

    if (hadActiveCycle){
      try { console.warn('[MRB TEST30A] CC vrijgegeven door server-backoff', {reason,until,current:'idle'}); } catch(_) {}
      try { unsafeWindow.mrbFlightRecorder?.add?.('CC_403_RELEASE',{reason,until}); } catch(_) {}
    }
    paint();
    return true;
  }

  function clearForcedRetry(){
    if (forcedRetryTimerId){
      mrbClearTimeout(forcedRetryTimerId);
      forcedRetryTimerId = null;
    }
    forcedRetryKind = '';
    forcedRetryUntil = 0;
  }

  function stopConfirmSync(){
    if (confirmObs){ try{ confirmObs.disconnect(); }catch{} confirmObs = null; }
    if (confirmTimeoutId){ mrbClearTimeout(confirmTimeoutId); confirmTimeoutId = null; }
    confirmPendingKind = '';
  }

  function setDDRetry(ms){
    ddRetryAt = Date.now() + Math.max(0, ms);
    GM_Set(K_DD_RETRY, ddRetryAt);
  }

  function finishDD(ms = DD_POST_RUN_GRACE_MS){
    setDDRetry(ms);
    busy = false;
    current = '';
    paint();
  }

  function parkOnInfoDuringJail(){
    const now = Date.now();
    if (onInfoPage()) return;
    // Do not reload a known active PT jail countdown.
    if (mrbPtJailSnapshot(gameContainer()).visible) return;
    if (now - lastJailParkAt < 1500) return;
    lastJailParkAt = now;
    loadPage(INFO_PAGE);
  }

  function enterJailPause(reason=''){
    clearForcedRetry();
    stopConfirmSync();

    jailUntil = Date.now() + JAIL_PAUSE_MS;
    GM_Set(K_JAIL_UNTIL, jailUntil);

    busy = false;
    current = '';
    stopWaiters();

    parkOnInfoDuringJail();

    try{ console.warn('[Crimes/Cars/D&D] Jail-pauze gestart:', { until: jailUntil, ms: JAIL_PAUSE_MS, reason }); }catch{}
    paint();
  }

  function parkForPopupCountdown(kind, remainingMs){
    clearForcedRetry();
    stopConfirmSync();
    stopWaiters();

    const targetTs = Date.now() + Math.max(0, remainingMs) + 200;

    if (kind === 'crimes'){
      crimesNext = targetTs;
      crimesServerReady = false;
      GM_Set(K_CR_NEXT, crimesNext);
    } else if (kind === 'cars'){
      carsNext = targetTs;
      carsServerReady = false;
      GM_Set(K_CA_NEXT, carsNext);
    }

    busy = false;
    current = '';
    loadPage(INFO_PAGE);
    paint();
  }

  // ===================================================================
  // JAIL DETECT
  // ===================================================================
  function jailNowDetected(){
    const gc = gameContainer();
    if (!gc) return false;
    // Exact PT jail text takes precedence over a stale SPA route.
    if (mrbPtJailSnapshot(gc).visible) return true;
    if (!onRelevantJailModule()) return false;

    if (jailBuyoutButton()) return true;

    const t = gameText();
    if (!t) return false;

    const hasTimer = !!gc.querySelector('span[data-time-end]');
    const hasMain  = /You are in jail for the next/i.test(t);
    const hasCops  = /The cops are all over you\./i.test(t);
    const hasWing  = /You'?re in the top security wing\./i.test(t);

    return (hasMain && hasTimer) || (hasMain && hasCops) || (hasMain && hasWing);
  }
  function jailFreeDetected(){
    const t = gameText();
    return /Thanks to your contacts, you are free again! But favours don't last forever|Je zit niet in de gevangenis!?|Je bent niet langer in de gevangenis|Je bent weer vrij|Je hebt je borgsom van\s*\$?[\d.,]+\s*betaald|You (?:have )?paid (?:your )?bail/i.test(t);
  }
  function jailPostBuyoutResultVisible(){
    const t = gameText();
    return /Je hebt je borgsom van\s*\$?[\d.,]+\s*betaald|You (?:have )?paid (?:your )?bail|Je zit niet in de gevangenis!?|Je bent niet langer in de gevangenis|Je bent weer vrij/i.test(t);
  }

  function clearJailReleaseState(reason=''){
    jailReleasePending = false;
    jailReleaseKind = '';
    jailReleaseStage = '';
    jailReleaseStartedAt = 0;
    jailReleaseFreeSeenAt = 0;
    jailReleaseLastClickAt = 0;
    jailReleaseLastNavAt = 0;
    jailUntil = 0;
    GM_Set(K_JAIL_UNTIL, 0);
    if (reason) { try { console.info('[MRB TEST27M] Jail-release afgerond:', reason); } catch(_) {} }
  }

  function beginJailRelease(kind, source=''){
    clearForcedRetry();
    stopConfirmSync();
    stopWaiters();

    jailReleasePending = true;
    jailReleaseKind = kind === 'cars' ? 'cars' : 'crimes';
    jailReleaseStage = 'wait-free';
    jailReleaseStartedAt = Date.now();
    jailReleaseFreeSeenAt = 0;
    jailReleaseLastClickAt = 0;
    jailReleaseLastNavAt = 0;
    jailUntil = 0;
    GM_Set(K_JAIL_UNTIL, 0);

    // De poging is al geregistreerd vóór de crime/car-klik. Houd server-ready uit
    // totdat Mijn Account na vrijlating een verse timer heeft bevestigd.
    if (jailReleaseKind === 'crimes') crimesServerReady = false;
    if (jailReleaseKind === 'cars') carsServerReady = false;

    busy = true;
    current = jailReleaseKind;
    try { console.warn('[MRB TEST27M] WAIT_JAIL_RELEASE gestart', {kind:jailReleaseKind, source}); } catch(_) {}
    progressJailRelease();
    paint();
    return true;
  }

  function progressJailRelease(){
    if (!jailReleasePending) return false;
    if (!running) { clearJailReleaseState('module gestopt'); busy=false; current=''; return true; }
    if (isLoggedOut()) { gatePause('Gate tijdens WAIT_JAIL_RELEASE'); return true; }
    if (captchaActief()) { setCaptchaPaused(true); return true; }
    if (unsafeWindow.mrbManualControl?.isPaused?.()||unsafeWindow.mrbServerBackoff?.active?.()||unsafeWindow.mrbSessionSafeMode?.active?.())return true;

    const now = Date.now();
    const ptJail=mrbPtJailSnapshot(gameContainer());
    if (now - jailReleaseStartedAt > JAIL_RELEASE_MAX_MS) {
      const kind = jailReleaseKind;
      clearJailReleaseState('timeout');
      busy=false; current='';
      enterJailPause(`WAIT_JAIL_RELEASE timeout (${kind})`);
      return true;
    }

    if (jailReleaseStage === 'wait-free') {
      // The visible countdown has reached zero; request server confirmation
      // via Mijn Account. Never pay bail on the stale Now screen.
      if(ptJail.expired){
        jailReleaseStage='sync-info';
        jailReleaseLastNavAt=0;
      } else if (jailNowDetected()) {
        jailReleaseFreeSeenAt = 0;
        const btn = jailBuyoutButton();
        if(ptJail.visible&&(!buyOut||!btn||btn.disabled||!isVisible(btn)))return true;
        if (!buyOut || !btn) {
          const kind = jailReleaseKind;
          clearJailReleaseState('buyout niet beschikbaar');
          busy=false; current='';
          enterJailPause(`jail tijdens ${kind}; buyout niet beschikbaar`);
          return true;
        }
        if (now - jailReleaseLastClickAt >= 1200) {
          jailReleaseLastClickAt = now;
          safeClick(btn);
          try { console.info('[MRB TEST27M] Buy out geklikt; wachten op echte vrij-status'); } catch(_) {}
        }
        return true;
      }

      if(jailReleaseStage==='wait-free'){
        // No visible jail is not proof of fresh Account timers yet.
        if (!jailReleaseFreeSeenAt) jailReleaseFreeSeenAt = now;
        if (now - jailReleaseFreeSeenAt < JAIL_RELEASE_STABLE_MS) return true;
        jailReleaseStage = 'sync-info';
        jailReleaseLastNavAt = 0;
      }
    }

    if (jailReleaseStage === 'sync-info') {
      // A server refresh may still show an active sentence. Wait, rather than
      // treating Now as permission to execute a crime or car attempt.
      if(ptJail.visible&&!ptJail.expired){
        jailReleaseStage='wait-free';
        jailReleaseFreeSeenAt=0;
        return true;
      }
      if (!onInfoPage()||!syncAllFromInfoOnce()) {
        // Same URL can retain a jail/result page. Bounded recovery with the
        // existing navigator, preserving manual/captcha/backoff/circuit guards.
        if (!jailReleaseLastNavAt||now-jailReleaseLastNavAt>=8000) {
          jailReleaseLastNavAt=now;
          ccNavLeaseTarget='';
          ccNavLeaseUntil=0;
          try {
            if(typeof unsafeWindow.mrbNavigate==='function'){
              unsafeWindow.mrbNavigate(INFO_PAGE,{source:'crimes-cars-jail-release',sameRouteRecovery:true});
            }else loadPage(INFO_PAGE);
          } catch(_) {}
        }
        return true;
      }

      const finishedKind = jailReleaseKind;
      clearJailReleaseState(`server-timers opnieuw gelezen na ${finishedKind}`);
      busy = false;
      current = '';
      paint();
      try { unsafeWindow.mrbUnifiedRunnableDispatcher?.dispatch?.(); } catch(_) {}
      return true;
    }

    return true;
  }

  // ===================================================================
  // CAPTCHA PAUSE/RESUME
  // ===================================================================
  function setCaptchaPaused(on){
    if (on === pausedCaptcha) return;
    pausedCaptcha = on;

if (pausedCaptcha){
  if (!resumeNeeded && running && busy && current && current !== 'dd'){
    resumeNeeded = true;
    resumeKind = current;
    resumePhase = outcomeTimeoutId ? 'afterClick' : 'waiting';
  }

  if (!beeped){ beep(); beeped = true; }

  stopWaiters();
  stopConfirmSync();
  clearForcedRetry();

    } else {
      beeped = false;

      if (running && resumeNeeded && resumeKind){
        const k = resumeKind;
        const p = resumePhase;

        resumeNeeded = false;
        resumeKind = '';
        resumePhase = '';

        mrbSetTimeout(()=>{
          if (!running) return;
          if (captchaActief()) return;
          if (jailPauseActive()) return;
          if (forcedRetryActive()) return;
          if (confirmPendingKind) return;

          if (p === 'afterClick'){
            handleOutcome(k);
          } else {
            loadPage(kindToPage(k));
            mrbSetTimeout(()=> waitAndClick(k), 500);
          }
        }, 600);
      }
    }

    paint();
  }

  function attachCaptchaObserver(){
    if (captchaObserver) try{captchaObserver.disconnect();}catch{}
    captchaObserver = new MRBPerfMutationObserver(()=> setCaptchaPaused(captchaActief()) );
    captchaObserver.observe(document.documentElement, {childList:true,subtree:true});
    setCaptchaPaused(captchaActief());
  }

  function detachCaptchaObserver(){
    if (!captchaObserver) return;
    try{captchaObserver.disconnect();}catch{}
    captchaObserver = null;
    pausedCaptcha = false;
    beeped = false;
    resumeNeeded = false;
    resumeKind = '';
    resumePhase = '';
  }

  // ===================================================================
  // INFO TIMER LEZEN
  // ===================================================================
  function parseRemainingToMs(raw){
    return mrbPtDurationMs(raw);
  }

  function getInfoRowText(row){
    if (!row) return '';
    const tds = Array.from(row.querySelectorAll('td')).map(td=>norm(td.textContent));
    const joined = tds.filter(Boolean).join(' | ');
    return joined || norm(row.textContent);
  }

  function readTimersFromRoot(root=document){
    const rows = Array.from(root.querySelectorAll('tr'));

    // Zoek Crimes en Cars op hun zichtbare label in plaats van vaste rijnummers.
    // De Mijn Account-layout kan per account/versie een rij verschuiven.
    const findTimerRow = re => rows.find(row => {
      const cells = Array.from(row.querySelectorAll(':scope > th,:scope > td'));
      const label = norm(mrbPtLabel(cells[0]?.textContent || ''));
      return re.test(label);
    }) || null;

    const ccRows=mrbPtInfoTimerRows(root);
    const rCr=ccRows.crimes;
    const rCa=ccRows.cars;
    const rDdBooze=findTimerRow(/^(?:Booze|Drank|Alcohol)$/i);
    const rDdDrugs=findTimerRow(/^(?:Narcs|Drugs|Drugs transport|Narcotics)$/i);

    const timerValueText = row => {
      if (!row) return '';
      const cells = Array.from(row.querySelectorAll(':scope > th,:scope > td'));
      return norm(mrbPtTime((cells[cells.length - 1] || row).textContent || ''));
    };

    const crimesMs = parseRemainingToMs(timerValueText(rCr));
    const carsMs   = parseRemainingToMs(timerValueText(rCa));

    // Zoek de vluchttimer op label, omdat de rijpositie per layout kan verschillen.
    let flightMs = null;
    for (const row of Array.from(root.querySelectorAll('tr'))) {
      const cells = Array.from(row.querySelectorAll(':scope > th,:scope > td'));
      if (cells.length < 2) continue;
      const label = String(mrbPtLabel(cells[0]?.textContent || '')).replace(/\s+/g,' ').trim();
      if (!/volgende\s+(?:vlucht|reis)|next\s+(?:flight|travel)/i.test(label)) continue;
      flightMs = parseRemainingToMs(String(mrbPtTime(cells[cells.length-1]?.textContent || '')).trim());
      break;
    }

    const ddBoozeReadyNow = mrbPtDurationMs(timerValueText(rDdBooze)) === 0;
    const ddDrugsReadyNow = mrbPtDurationMs(timerValueText(rDdDrugs)) === 0;

    return {
      crimesMs,
      carsMs,
      flightMs,
      ddBoozeReady: ddBoozeReadyNow,
      ddDrugsReady: ddDrugsReadyNow
    };
  }

  function syncAllFromInfoOnce(){
    if (!onInfoPage()) return false;
    // Terug op Mijn Account = vorige Crimes/Cars navigatielease is afgerond.
    ccNavLeaseTarget=''; ccNavLeaseUntil=0;

    const parsed = readTimersFromRoot(gameContainer());
    if(parsed.crimesMs===null||parsed.carsMs===null)return false;

    if (parsed.crimesMs !== null) applyServerDeadline('crimes', parsed.crimesMs, 'Mijn Account');

    if (parsed.carsMs !== null) applyServerDeadline('cars', parsed.carsMs, 'Mijn Account');

    if (parsed.flightMs !== null){
      const now = Date.now();
      const flightMs = Math.max(0, Number(parsed.flightMs) || 0);
      GM_Set('mrb_core_flight_next_ts', now + flightMs);
      GM_Set('mrb_core_flight_sync_at', now);
      GM_Set('mrb_core_flight_ready', flightMs <= 0);
    }

    ddBoozeReady = !!parsed.ddBoozeReady;
    ddDrugsReady = !!parsed.ddDrugsReady;

    return true;
  }

  // ===================================================================
  // ACHTERGROND TIMER-SYNC
  // Leest Information via een normale same-origin GET, zodat handmatig
  // navigeren de opgeslagen cooldowns niet verouderd achterlaat.
  // ===================================================================
  let backgroundSyncBusy = false;
  let backgroundSyncTimer = null;
  let lastBackgroundSyncAt = 0;

  function applyParsedTimers(parsed, source='background'){
    if (!parsed) return false;
    let changed = false;
    const now = Date.now();

    if (parsed.crimesMs !== null){
      const before = crimesNext;
      if (applyServerDeadline('crimes', parsed.crimesMs, source) && Math.abs(crimesNext - before) > 750) changed = true;
    }

    if (parsed.carsMs !== null){
      const before = carsNext;
      if (applyServerDeadline('cars', parsed.carsMs, source) && Math.abs(carsNext - before) > 750) changed = true;
    }

    if (parsed.flightMs !== null){
      const flightMs = Math.max(0, Number(parsed.flightMs) || 0);
      const flightNext = now + flightMs;
      const oldFlight = Number(GM_Get('mrb_core_flight_next_ts', 0)) || 0;
      if (Math.abs(flightNext - oldFlight) > 750) changed = true;
      GM_Set('mrb_core_flight_next_ts', flightNext);
      GM_Set('mrb_core_flight_sync_at', now);
      GM_Set('mrb_core_flight_ready', flightMs <= 0);
    }

    const booze = !!parsed.ddBoozeReady;
    const drugs = !!parsed.ddDrugsReady;
    if (booze !== ddBoozeReady || drugs !== ddDrugsReady) changed = true;
    ddBoozeReady = booze;
    ddDrugsReady = drugs;

    if (changed){
paint();
    }
    return true;
  }

  async function backgroundSyncTimers(source='periodiek'){
    if (!running || backgroundSyncBusy || isLoggedOut() || captchaActief()) return false;
    try { if (unsafeWindow.mrbServerBackoff?.active?.()) return false; } catch(_) {}
    if (busy || confirmPendingKind || forcedRetryActive() || jailPauseActive()) return false;

    const now = Date.now();
    if (source === 'periodiek' && now - lastBackgroundSyncAt < 10_000) return false;
    backgroundSyncBusy = true;
    lastBackgroundSyncAt = now;

    try {
      const response = await fetch(INFO_PAGE, {
        method:'GET',
        credentials:'same-origin',
        cache:'no-store',
        headers:{'X-Requested-With':'XMLHttpRequest'}
      });
      if (!response.ok) {
        if (response.status === 403) {
          try { unsafeWindow.mrbServerBackoff?.trip?.('HTTP 403 background /information.php',120000); } catch(_) {}
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const parsed = readTimersFromRoot(doc);
      // Een geldige vluchttimer is op zichzelf al voldoende. Hierdoor kan
      // D&D worden vrijgegeven, ook wanneer Crimes/Cars tijdelijk niet
      // uit dezelfde response konden worden gelezen.
      if (parsed.crimesMs === null && parsed.carsMs === null && parsed.flightMs === null) return false;
      return applyParsedTimers(parsed, source);
    } catch(e){
      try { console.debug('[MRB TimerSync] achtergrond-sync overgeslagen:', e?.message || e); } catch(_) {}
      return false;
    } finally {
      backgroundSyncBusy = false;
    }
  }

  function scheduleBackgroundSync(source='handmatig', delay=900){
    if (!running) return;
    mrbClearTimeout(backgroundSyncTimer);
    backgroundSyncTimer = mrbSetTimeout(()=>backgroundSyncTimers(source), delay);
  }

  // Handmatige SPA-navigatie en browsernavigatie opnieuw synchroniseren.
  document.addEventListener('click', (event)=>{
    if (!event.isTrusted) return;
    try {
      const target = event.target?.closest?.('button,input[type="submit"],input[type="button"],a');
      if (target && document.querySelector('#module_Crimes')?.contains(target)) markAttempt('crimes','handmatig');
      else if (target && document.querySelector('#module_Cars')?.contains(target)) markAttempt('cars','handmatig');
    } catch(_) {}
    scheduleBackgroundSync('handmatige klik', 1200);
  }, true);
  window.addEventListener('hashchange', ()=>scheduleBackgroundSync('hashchange', 700), true);
  window.addEventListener('popstate', ()=>scheduleBackgroundSync('popstate', 700), true);
  window.addEventListener('focus', ()=>scheduleBackgroundSync('focus', 300), true);
  document.addEventListener('visibilitychange', ()=>{
    if (!document.hidden) scheduleBackgroundSync('tab actief', 300);
  }, true);
  mrbSetInterval(()=>backgroundSyncTimers('periodiek'), 15_000);

  function confirmJobOnInfo(kind){
  if (!running || pausedCaptcha || captchaActief() || isLoggedOut() || jailPauseActive()) return;

    stopConfirmSync();
    confirmPendingKind = kind;

    loadPage(INFO_PAGE);

    const applyConfirm = ()=>{
      const ok = syncAllFromInfoOnce();
      if (!ok) return false;

      stopConfirmSync();
      paint();
      return true;
    };

    if (applyConfirm()) return;

    confirmObs = new MRBPerfMutationObserver(()=>{
      if (applyConfirm()) return;
    });
    confirmObs.observe(document.documentElement,{childList:true,subtree:true});

    confirmTimeoutId = mrbSetTimeout(()=>{
      stopConfirmSync();
      paint();
    }, INFO_CONFIRM_TIMEOUT_MS);

    paint();
  }

  function maybePassiveInfoSync(){
    if (!running) return;
    if (!onInfoPage()) return;
    if (busy || pausedCaptcha || gatePaused) return;
    if (jailPauseActive() || forcedRetryActive() || confirmPendingKind) return;

    const now = Date.now();
    if (now - lastPassiveInfoSyncAt < PASSIVE_INFO_SYNC_MS) return;

    if (syncAllFromInfoOnce()){
      lastPassiveInfoSyncAt = now;
      paint();
    }
  }

  // ===================================================================
  // RESULT DETECTIE
  // ===================================================================
  function successDetected(){
    const t = pageText();
    if (/\bWELL DONE\b/i.test(t)) return true;
    if (document.querySelector('.success-wrapper, .success-wrapper-contents-inner')) return true;
    return false;
  }

  function attemptFailedDetected(){
    return /\bATTEMPT FAILED!\b/i.test(pageText());
  }

  function tiredDetected(){
    return /\bToo tired\b/i.test(pageText()) ||
           /You are too tired to handle another crime attempt right now/i.test(pageText());
  }

  function carSuccessDetected(){
    const t = pageText();
    if (/\bYou Stole\b/i.test(t)) return true;
    if (/\bWELL DONE\b/i.test(t)) return true;
    if (document.querySelector('.success-wrapper, .success-wrapper-contents-inner')) return true;
    return false;
  }

  // ===================================================================
  // CLICK SELECTORS
  // ===================================================================
  function readChancePercent(btn){
    if (!btn) return -1;

    function parseBestPercent(text){
      text = String(text || '').replace(/\s+/g, ' ');
      let best = -1;

      // Zichtbaar percentage, bijvoorbeeld "73%" of "73,5%".
      const pctMatches = Array.from(text.matchAll(/(\d{1,3}(?:[\.,]\d+)?)\s*%/g));
      for (const m of pctMatches){
        const n = parseFloat(String(m[1]).replace(',', '.'));
        if (Number.isFinite(n) && n >= 0 && n <= 100) best = Math.max(best, n);
      }
      if (best >= 0) return best;

      // Data-attributen kunnen bv. "chance72", "chance_72" of "chance-72" zijn.
      const chanceMatches = Array.from(text.matchAll(/chance[^0-9]*(\d{1,3}(?:[\.,]\d+)?)/gi));
      for (const m of chanceMatches){
        const n = parseFloat(String(m[1]).replace(',', '.'));
        if (Number.isFinite(n) && n >= 0 && n <= 100) best = Math.max(best, n);
      }
      return best;
    }

    // 1) Eerst alleen de knop zelf. Dit voorkomt dat een grote parent met
    // meerdere auto-opties per ongeluk het verkeerde percentage meegeeft.
    const ownText = [
      btn.getAttribute?.('data-value') || '',
      btn.getAttribute?.('data-name') || '',
      btn.getAttribute?.('data-chance') || '',
      btn.dataset?.value || '',
      btn.dataset?.name || '',
      btn.dataset?.chance || '',
      btn.value || '',
      btn.textContent || '',
      btn.getAttribute?.('title') || '',
      btn.getAttribute?.('alt') || ''
    ].join(' ');

    let n = parseBestPercent(ownText);
    if (n >= 0) return n;

    // 2) Daarna de kleinste eigen optiekaart. Alleen gebruiken als daar
    // niet meerdere actieknoppen in zitten, anders hoort het percentage
    // mogelijk bij een andere auto.
    let node = btn.parentElement;
    for (let depth = 0; node && depth < 8; depth++, node = node.parentElement){
      const actionButtons = Array.from(node.querySelectorAll('button, input[type="submit"], input[type="button"], a'))
        .filter(el => el === btn || /chance|GA\s+ERVOOR|Go\s+for\s+it|Do\s+it/i.test([
          el.getAttribute?.('data-value') || '',
          el.getAttribute?.('data-name') || '',
          el.value || '',
          el.textContent || ''
        ].join(' ')));

      if (actionButtons.length > 1) continue;

      const txt = [
        node.textContent || '',
        node.getAttribute?.('data-value') || '',
        node.getAttribute?.('data-name') || '',
        node.getAttribute?.('data-chance') || '',
        node.dataset?.value || '',
        node.dataset?.name || '',
        node.dataset?.chance || ''
      ].join(' ');

      n = parseBestPercent(txt);
      if (n >= 0) return n;
    }

    return -1;
  }

  function getActionButtons(kind){
    // TEST9: alleen de echte Crimes/Cars-module mag actieknoppen leveren.
    // Geen #game_container fallback en geen generieke eerste submit/button meer.
    if (!onExactCrimesCarsPage(kind)) return [];

    if (kind === 'cars') {
      const carsRoot = document.querySelector('#nick-car-choices, #car-choices, #cars-choices, [id*="car"][id*="choices"]');
      if (!carsRoot) return [];

      const cards = Array.from(carsRoot.querySelectorAll(':scope > .popup-box-wrapper, .popup-box-wrapper'))
        .filter((card, index, all) => all.indexOf(card) === index);
      const rankedCards = cards
        .map((card, idx) => {
          const head = card.querySelector(':scope > .popup-place-wrapper > .head, .popup-place-wrapper > .head, .head');
          const m = String(head?.textContent || '').match(/(\d{1,3}(?:[\.,]\d+)?)\s*%/);
          const chance = m ? Number(String(m[1]).replace(',', '.')) : -1;
          return {card,idx,chance};
        })
        .filter(x => Number.isFinite(x.chance) && x.chance >= 0 && x.chance <= 100)
        .sort((a,b)=>b.chance!==a.chance ? b.chance-a.chance : a.idx-b.idx);

      const best = rankedCards[0];
      if (!best) return [];
      const place = best.card.querySelector('.popup-place-wrapper') || best.card;
      if (!place.classList.contains('active')) {
        try {
          const clickTarget = best.card.querySelector('.head, .content-wrapper') || place;
          clickTarget.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true,view:window}));
          clickTarget.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,cancelable:true,view:window}));
          clickTarget.click();
        } catch(_) {}
      }
      const action = best.card.querySelector('.foot button, .foot input[type="submit"], .foot input[type="button"], button[data-value^="chance"], input[data-value^="chance"], a[data-value^="chance"]');
      if (!action || action.disabled || !isVisible(action)) return [];
      try { console.log('[Crimes/Cars] Hoogste Cars-kaart gekozen:', best.chance + '%'); } catch(_) {}
      return [action];
    }

    // Crimes: uitsluitend binnen de echte crime-keuzecontainer.
    const root = document.querySelector('#crime-choices, #module_Crimes');
    if (!root) return [];
    const selectors = [
      'button[data-value^="chance"]',
      'button[data-name][data-value]',
      'input[type="submit"][data-value^="chance"]',
      'input[type="button"][data-value^="chance"]',
      'a[data-value^="chance"]',
      '.popup-place-wrapper button',
      '.popup-place-wrapper input[type="submit"]',
      '.popup-place-wrapper input[type="button"]'
    ];
    let buttons=[];
    for (const sel of selectors){
      buttons=Array.from(root.querySelectorAll(sel)).filter(isVisible).filter(btn=>!btn.disabled);
      if(buttons.length) break;
    }
    if(!buttons.length) return [];

    buttons=buttons.filter(btn=>{
      const hay=[btn.value||'',btn.textContent||'',btn.getAttribute('data-value')||'',btn.getAttribute('data-name')||'',btn.id||'',btn.name||''].join(' ');
      return !/cancel|annuleer|back|terug|close|sluit/i.test(hay+" "+mrbPtLabel(btn.value||btn.textContent||""));
    });
    if(!buttons.length) return [];

    // TEST27Z-CCFIX: Crimes gebruikt bewust altijd de laatste beschikbare optie.
    // De oude generieke % parser las o.a. data-value=chance5 als "5%" en koos
    // daardoor niet betrouwbaar de door Gold gewenste vijfde/laatste crime.
    const chosen=buttons[buttons.length-1];
    if(!chosen) return [];
    try { console.log(`[MRB CCFIX] Crimes laatste optie gekozen (${buttons.length}/${buttons.length})`); } catch(_) {}
    return [chosen];
  }

  // ===================================================================
  // D&D HELPERS
  // ===================================================================
  function hasSmugglingPage(){
    return !!document.querySelector('.smuggling-table-container');
  }

  function getPocketCaps(){
    let boozeCap = 50;
    let narcCap  = 16;

    try{
      const spans = Array.from(document.querySelectorAll('span'));
      const pocketSpan = spans.find(sp => /Pocket:\s*\$/i.test(mrbPtText(sp.textContent || '')));

      if (pocketSpan){
        const txt = mrbPtText(pocketSpan.textContent || '');
        const mB = txt.match(/Booze:\s*(\d+)/i);
        const mN = txt.match(/Narcs:\s*(\d+)/i);

        if (mB) boozeCap = parseInt(mB[1],10);
        if (mN) narcCap  = parseInt(mN[1],10);
      }
    }catch(e){
      console.log('[Crimes/Cars/D&D] Fout bij lezen pocket-capaciteit:', e);
    }

    if (!Number.isFinite(boozeCap) || boozeCap < 0) boozeCap = 50;
    if (!Number.isFinite(narcCap)  || narcCap  < 0) narcCap  = 16;

    return { boozeCap, narcCap };
  }

  function getSmugglingSection(kind){
    return document.querySelector(
      kind === 'booze'
        ? '.smuggling-table.smuggling-booze'
        : '.smuggling-table.smuggling-drugs'
    );
  }

  function readSmugglingReady(kind, fallback=false){
    const root = getSmugglingSection(kind);
    if (!root) return fallback;

    const infoTxt = norm(mrbPtTime(root.querySelector('.smuggling-table-info')?.textContent || ''));
    if (/\bnow\b/i.test(infoTxt)) return true;
    if (root.querySelector('[data-time-end]')) return false;

    const ms = parseRemainingToMs(infoTxt);
    if (ms === 0) return true;
    if (ms !== null && ms > 0) return false;

    return fallback;
  }

  function parseSmugglingInventory(kind){
    const root = getSmugglingSection(kind);
    if (!root) return [];

    return Array.from(root.querySelectorAll('input[type="text"][name]')).map(input=>{
      const row = input.closest('tr');
      const tds = row ? row.querySelectorAll('td') : [];
      const unitTxt = tds?.[2] ? norm(tds[2].textContent).replace(/[^\d-]/g,'') : '0';
      const unit = parseInt(unitTxt || '0', 10);

      return {
        name: input.name,
        input,
        unit: Number.isFinite(unit) ? unit : 0
      };
    });
  }

  function clearSmugglingInputs(){
    document.querySelectorAll('.smuggling-table-container input[type="text"][name]')
      .forEach(input => setInputValue(input, 0));
  }

  async function ddGuard(label=''){
    while (running && current === 'dd' && (pausedCaptcha || captchaActief())){
      setCaptchaPaused(captchaActief());
      await sleep(500);
    }

    if (!running || current !== 'dd') return false;

    if (isLoggedOut()){
      gatePause(`Gate tijdens D&D${label ? ` (${label})` : ''}`);
      return false;
    }

    // TEST19B: wanneer Uitkopen actief is, krijgt de gedeelde jail-controller
    // voorrang op een oude jailPause. Zo blijft D&D gecontroleerd uitkopen
    // totdat de server de speler werkelijk heeft vrijgegeven.
    if (jailNowDetected() && buyOut && unsafeWindow.mrbJailBuyoutControl?.ensureFree) {
      const jr = await unsafeWindow.mrbJailBuyoutControl.ensureFree('dnd');
      if (!jr?.free) return false;
      jailUntil = 0;
      GM_Set(K_JAIL_UNTIL, 0);
      await sleep(300);
    }

    if (jailPauseActive()){
      parkOnInfoDuringJail();
      return false;
    }

    if (forcedRetryActive()){
      return false;
    }

    if (jailFreeDetected()){
      await sleep(600);
    }

    if (jailNowDetected()){
      // Uitkopen-uit of controller kon niet vrijgeven: normale jail-pauze.
      enterJailPause(`jail during D&D${label ? ` (${label})` : ''}`);
      return false;
    }

    return true;
  }

  async function waitForSmugglingPage(timeoutMs = 8000){
    const end = Date.now() + timeoutMs;

    while (Date.now() < end){
      if (!await ddGuard('waitForSmugglingPage')) return false;
      if (hasSmugglingPage()) return true;
      await sleep(200);
    }
    return hasSmugglingPage();
  }

  async function ddSubmitAndWait(label=''){
    const btn = getBuySellButton();
    if (!btn) return false;

    // D&D submit-acties 3-5 seconden vertragen
    await sleep(crimeActionDelay());
    if (!await ddGuard(`voor-submit${label ? ` (${label})` : ''}`)) return false;

    safeClick(btn);
    await sleep(1200);

    const ok = await waitForSmugglingPage(8000);
    if (!ok){
      console.warn(`[Crimes/Cars/D&D] Submit timeout (${label})`);
    }
    return ok;
  }

  async function runDD(){
    try{
      if (!await ddGuard('start')){ finishDD(JAIL_PAUSE_MS); return; }

      loadPage(SMUGGLING_QS);

      const pageOk = await waitForSmugglingPage(9000);
      if (!pageOk){
        finishDD(5000);
        return;
      }

      if (!await ddGuard('page-ready')){ finishDD(JAIL_PAUSE_MS); return; }

      const buyBooze = readSmugglingReady('booze', ddBoozeReady);
      const buyDrugs = readSmugglingReady('drugs', ddDrugsReady);

      clearSmugglingInputs();

      const boozeItems = parseSmugglingInventory('booze');
      const drugsItems = parseSmugglingInventory('drugs');

      let hasSellWork = false;

      boozeItems.forEach(item=>{
        if (item.unit > 0){
          setInputValue(item.input, item.unit);
          hasSellWork = true;
        }
      });

      drugsItems.forEach(item=>{
        if (item.unit > 0){
          setInputValue(item.input, item.unit);
          hasSellWork = true;
        }
      });

      if (boozeItems.some(x => x.unit > 0)){
        setRadioValue('typebooze', 'sellbooze');
      }
      if (drugsItems.some(x => x.unit > 0)){
        setRadioValue('typedrugs', 'selldrugs');
      }

      if (hasSellWork){
        const sold = await ddSubmitAndWait('sell-pass');
        if (!sold){
          finishDD(5000);
          return;
        }
        if (!await ddGuard('after-sell')){ finishDD(JAIL_PAUSE_MS); return; }
      }

      clearSmugglingInputs();

      const { boozeCap, narcCap } = getPocketCaps();
      let hasBuyWork = false;

      if (buyBooze){
        const beerInput = document.querySelector('input[type="text"][name="beer"]');
        if (beerInput){
          setInputValue(beerInput, boozeCap);
          setRadioValue('typebooze', 'buybooze');
          hasBuyWork = true;
        }
      }

      if (buyDrugs){
        const glueInput = document.querySelector('input[type="text"][name="glue"]');
        if (glueInput){
          setInputValue(glueInput, narcCap);
          setRadioValue('typedrugs', 'buydrugs');
          hasBuyWork = true;
        }
      }

      if (hasBuyWork){
        const bought = await ddSubmitAndWait('buy-pass');
        if (!bought){
          finishDD(5000);
          return;
        }
        if (!await ddGuard('after-buy')){ finishDD(JAIL_PAUSE_MS); return; }
      }

      finishDD();

    } catch (err){
      console.error('[Crimes/Cars/D&D] runDD error:', err);
      finishDD(5000);
    }
  }

  // ===================================================================
  // RUNNER CORE
  // ===================================================================
  function gatePause(reason=''){
    if (!running) return;
    if (!gatePaused){
      mrbClearTimeout(backgroundSyncTimer);
      backgroundSyncTimer = null;
      clearForcedRetry();
      stopConfirmSync();

      gatePaused = true;
      busy = false;
      current = '';
      stopWaiters();
      detachCaptchaObserver();
      paint();
      try{ console.warn('[Crimes/Cars/D&D] Pauze (gate):', reason || (typeof gm_gateReason==='function' ? gm_gateReason() : 'gate')); }catch{}
    }
  }

  function ddEligible(){
    if (!doDD) return false;
    if (Date.now() < ddRetryAt) return false;
    if (!(ddBoozeReady || ddDrugsReady)) return false;

    const crRemain = remainingMs(crimesNext);
    const caRemain = remainingMs(carsNext);

    return crRemain > DD_MIN_BUFFER_MS && caRemain > DD_MIN_BUFFER_MS;
  }

  function pickNextJob(){
    const now = Date.now();

    // TEST12: na een vreemde/interstitiële resultaatpagina niet opnieuw navigeren
    // voordat de herstelwacht voorbij is. Mijn Account blijft de bron van waarheid.
    if (now < ccForeignRecoveryUntil) return null;

    // TEST3: lokale deadlines geven GEEN execute-permission meer. Alleen een recente
    // servermeting met exact Nu/Now (= 0 ms) mag een module runnable maken.
    const crReady = !!doCrimes && crimesServerReady && (now - crimesServerSyncAt <= SERVER_READY_FRESH_MS);
    const caReady = !!doCars && carsServerReady && (now - carsServerSyncAt <= SERVER_READY_FRESH_MS);

    if (crReady && caReady) return crimesNext <= carsNext ? 'crimes' : 'cars';
    if (crReady) return 'crimes';
    if (caReady) return 'cars';
    return null;
  }

  function startForcedRetry(kind){
    if (!running) return;
    if (pausedCaptcha || captchaActief() || isLoggedOut() || jailPauseActive()) return;

    // TEST3: een 'Too early' resultaat is bewijs dat onze lokale timer niet leidend mag zijn.
    // Geen nieuwe modulepagina openen; eerst de server-timer opnieuw lezen.
    forcedRetryKind = '';
    forcedRetryUntil = 0;
    forcedRetryTimerId = null;
    if (kind === 'crimes') crimesServerReady = false;
    if (kind === 'cars') carsServerReady = false;
    busy = false;
    current = '';
    scheduleBackgroundSync(`too-early-${kind}`, 300);
    paint();
  }

  function scheduleTooEarlyRetry(kind){
    const now = Date.now();

    if (kind === 'crimes'){
      crimesNext = now + TOO_EARLY_RETRY_MS;
      GM_Set(K_CR_NEXT, crimesNext);
    } else if (kind === 'cars'){
      carsNext = now + TOO_EARLY_RETRY_MS;
      GM_Set(K_CA_NEXT, carsNext);
    } else {
      finishDD(TOO_EARLY_RETRY_MS);
      return;
    }

    stopWaiters();
    clearForcedRetry();
    stopConfirmSync();

    busy = false;
    current = '';

    // TEST3: geen 1s navigatieretry meer. Markeer server-ready ongeldig en
    // laat de background timer-sync bepalen wanneer deze actie werkelijk Nu is.
    if (kind === 'crimes') crimesServerReady = false;
    if (kind === 'cars') carsServerReady = false;
    forcedRetryKind = '';
    forcedRetryUntil = 0;
    scheduleBackgroundSync(`too-early-${kind}`, 300);

    paint();
  }

  function tick(){
    if (!running) return;

    if (isLoggedOut()){
      gatePause('Gate gedetecteerd');
      return;
    } else if (gatePaused){
      gatePaused = false;
      attachCaptchaObserver();
      paint();
    }

    if (captchaActief()){
      setCaptchaPaused(true);
      return;
    }

    if (jailReleasePending){
      progressJailRelease();
      return;
    }

    if (jailPauseActive()){
      if(mrbPtJailSnapshot(gameContainer()).expired){
        beginJailRelease(current==='cars'?'cars':'crimes','PT countdown Now tijdens jail-pauze');
        return;
      }
      busy = false;
      current = '';
      parkOnInfoDuringJail();
      paint();
      return;
    }

    if (forcedRetryActive()){
      busy = false;
      current = '';
      paint();
      return;
    }

    if (forcedRetryKind && Date.now() >= forcedRetryUntil){
      startForcedRetry(forcedRetryKind);
      return;
    }

    const ptJail=mrbPtJailSnapshot(gameContainer());
    if ((!busy||ptJail.visible) && jailNowDetected()){
      if(unsafeWindow.mrbBoozenJailControl?.ownsVisibleJail?.())return;
      if(ptJail.visible){
        const kind=current==='cars'?'cars':current==='crimes'?'crimes':carsServerReady&&!crimesServerReady?'cars':'crimes';
        if(ccPendingClickKind===kind){markAttempt(kind,'automatisch-bevestigd:PT jail-resultaat');clearPendingClick();}
        beginJailRelease(kind,'PT jail op zichtbare pagina');
        return;
      }
      const buyBtn = jailBuyoutButton();
      if (buyBtn && buyOut){
        // Zonder actieve kind is dit een rest-jail buiten een CC-poging. Houd de
        // centrale controller eigenaar en synchroniseer daarna beide timers.
        beginJailRelease((crimesServerReady ? 'crimes' : (carsServerReady ? 'cars' : 'crimes')), 'idle jail');
        return;
      }
      enterJailPause('idle on jail');
      return;
    }

    maybePassiveInfoSync();

    if (pausedCaptcha || busy || confirmPendingKind) { paint(); return; }

    // TEST6: Crimes/Cars is de hoogste globale prioriteit. Een Race-wachtfase
    // mag de Crimes/Cars-runner nooit stilzetten; atomaire Race-klikken worden
    // door de centrale yield-watchdog zelf begrensd.

    const job = pickNextJob();
    if (!job) { paint(); return; }

    busy = true;
    current = job;

    const navOk = loadPage(kindToPage(job));
    if (!navOk){
      let backoff=false, backoffState={};
      try { backoffState=unsafeWindow.mrbServerBackoff?.state?.()||{}; backoff=!!backoffState.active; } catch(_) {}
      if (backoff) releaseForServerBackoff(backoffState);
      else { busy=false; current=''; stopWaiters(); paint(); }
      return;
    }
    waitAndClick(job);

    paint();
  }

  function ccOutcomeEvidence(kind, chosen){
    try{
      // Alleen inhoudelijk resultaatbewijs telt. Een verdwenen knop of SPA-routewissel
      // kan ook een rerender/onderbroken load zijn en is daarom GEEN execute-bevestiging.
      if (jailNowDetected() || jailFreeDetected()) return 'jail-resultaat';
      if (attemptFailedDetected()) return 'mislukt-resultaat';
      if (successDetected() || (kind==='cars' && carSuccessDetected())) return 'succes-resultaat';
      if (readPopupCountdownMs() !== null) return 'cooldown-popup';
    }catch(_){}
    return '';
  }

  function verifyCrimesCarsClick(kind, chosen, startedAt){
    if (!running || pausedCaptcha || current !== kind) return;
    const evidence=ccOutcomeEvidence(kind, chosen);
    if(evidence){
      markAttempt(kind, `automatisch-bevestigd:${evidence}`);
      clearPendingClick();
      try { console.log(`[MRB CCFIX] ${kind} klik bevestigd via ${evidence}`); } catch(_) {}
      handleOutcome(kind);
      return;
    }
    const age=Date.now()-startedAt;
    if(age<CC_CLICK_VERIFY_MS){
      outcomeTimeoutId=mrbSetTimeout(()=>{
        outcomeTimeoutId=null;
        verifyCrimesCarsClick(kind, chosen, startedAt);
      },350);
      return;
    }

    // Geen zichtbare overgang: niet gokken en niet als poging boeken.
    // Mijn Account is nu de arbiter. Toekomstige cooldown = verwerkt; Nu = retry.
    try { console.warn(`[MRB CCFIX] ${kind} klik na ${age}ms niet bevestigd -> servercontrole via Mijn Account`); } catch(_) {}
    busy=false;
    current='';
    stopWaiters();
    loadPage(INFO_PAGE);
    mrbSetTimeout(()=>{ try{ resyncFromInfo(); wake(); }catch(_){} },1200);
    paint();
  }

  function waitAndClick(kind){
    stopWaiters();

    const tryOnce = ()=>{
      if (!running || pausedCaptcha) return false;
      if (isLoggedOut()){ gatePause('Gate tijdens waitAndClick'); return false; }
      if (jailReleasePending){ progressJailRelease(); return true; }
      if (jailPauseActive()){ parkOnInfoDuringJail(); return false; }
      if (forcedRetryActive() && forcedRetryKind !== kind){ return false; }

      // TEST12: URL kan al Crimes/Cars zijn terwijl de zichtbare container nog het
      // zojuist afgeronde Race-resultaat toont. Niet blijven herladen; eerst schoon
      // via Mijn Account synchroniseren en daarna pas opnieuw proberen.
      if (ccForeignResultNotice()) {
        recoverFromForeignResult(kind);
        return true;
      }

      if (jailFreeDetected()){
        loadPage(kindToPage(kind));
        return true;
      }

      if (jailNowDetected()){
        const buyBtn = jailBuyoutButton();
        if (mrbPtJailSnapshot(gameContainer()).visible||(buyBtn && buyOut)){
          beginJailRelease(kind, `waitAndClick:${kind}`);
          return true;
        }

        enterJailPause(`jail during waitAndClick (${kind})`);
        return true;
      }

      // Zodra de echte cooldownknop op Now staat, moet die eerst worden
      // aangeklikt. Anders valt de code door naar "Te moe" en plant hij
      // ten onrechte een retry van ongeveer een minuut.
      if (resumeFromReadyPopup(kind)) return true;

      const popupCountdownMs = readPopupCountdownMs();
      if (popupCountdownMs !== null){
        if (popupCountdownMs > 5000){
          parkForPopupCountdown(kind, popupCountdownMs);
          return true;
        }

        return false;
      }

      if (tiredDetected()){
        scheduleTooEarlyRetry(kind);
        return true;
      }

      // TEST9: een vertraagde/onderbroken SPA-load mag nooit een andere handmatige
      // pagina als Crimes/Cars-pagina behandelen. Wacht op de echte module.
      if (!onExactCrimesCarsPage(kind)) return false;

      const buttons = getActionButtons(kind);
      if (buttons.length){
        const chosen = (buttons.length === 1) ? buttons[0] : buttons[Math.floor(Math.random()*buttons.length)];

        // Crimes/Cars klikken pas na een random vertraging van 3-5 seconden.
        stopWaiters();
        crimeActionTimerId = mrbSetTimeout(()=>{
          crimeActionTimerId = null;

          if (!running || pausedCaptcha) return;
          if (isLoggedOut()){ gatePause('Gate vlak voor crime/cars klik'); return; }
          if (jailPauseActive()){ parkOnInfoDuringJail(); return; }
          if (forcedRetryActive() && forcedRetryKind !== kind) return;

          // Heist, Spot, Race of een handmatige klik kan tijdens de menselijke
          // 3-5s vertraging de pagina vervangen. Klik dan nooit op het inmiddels
          // losgekoppelde element, maar herstel dezelfde actiecyclus.
          if (!chosen.isConnected || !isVisible(chosen)) {
            loadPage(kindToPage(kind));
            clickTimeoutId = mrbSetTimeout(()=>{
              clickTimeoutId = null;
              if (!running || pausedCaptcha || current !== kind) return;
              waitAndClick(kind);
            }, 900);
            return;
          }

          // TEST9: vlak voor execute opnieuw module + owner + handmatige pauze valideren.
          if (!safeCrimesCarsActionClick(chosen, kind)) {
            busy = false;
            current = null;
            stopWaiters();
            loadPage('/information.php');
            mrbSetTimeout(()=>{ try{ resyncFromInfo(); wake(); }catch(_){} }, 1200);
            paint();
            return;
          }
          // TEST27Z-CCFIX: een click() call is geen serverbevestiging.
          // Eerst aantoonbare DOM/outcome-overgang; bij twijfel verifieert Mijn Account.
          setPendingClick(kind);
          const verifyStartedAt=Date.now();
          outcomeTimeoutId = mrbSetTimeout(()=>{
            outcomeTimeoutId = null;
            verifyCrimesCarsClick(kind, chosen, verifyStartedAt);
          }, 450);
        }, crimeActionDelay());

        return true;
      }
      return false;
    };

    if (tryOnce()) return;

    // TEST15B: deze DOM-watcher is uitsluitend een wachtmechanisme voor DEZE
    // actiecyclus. Zodra een mutatie daadwerkelijk een volgende stap claimt
    // (popup-Now, jail/recovery of een geplande actie), moet de observer direct
    // los. Anders kan dezelfde #popupButtonNow tijdens de SPA-opbouw meerdere
    // keren worden aangeklikt en identieke GUI.loadPage-calls veroorzaken.
    obs = new MRBPerfMutationObserver(()=>{
      if (!tryOnce()) return;
      if (obs){ try{ obs.disconnect(); }catch{} obs=null; }
    });
    obs.observe(document.documentElement,{childList:true,subtree:true});

    clickTimeoutId = mrbSetTimeout(()=>{
      clickTimeoutId = null;
      if (!running || pausedCaptcha || jailPauseActive()) return;
      if (forcedRetryActive()) return;
      if (tryOnce()) return;
      loadPage(kindToPage(kind));

      // Eén geblokkeerde of onderbroken SPA-navigatie mag busy/current nooit
      // permanent laten staan. Blijf opnieuw armeren tot de echte actieknop
      // zichtbaar is of een geldige pauzestatus de cyclus overneemt.
      clickTimeoutId = mrbSetTimeout(()=>{
        clickTimeoutId = null;
        if (!running || pausedCaptcha || current !== kind) return;
        if (isLoggedOut() || jailPauseActive() || forcedRetryActive()) return;
        waitAndClick(kind);
      }, 1200);
    }, CLICK_TIMEOUT_MS);
  }

  function handleOutcome(kind){
    if (!running) return;

    if (captchaActief()){
      setCaptchaPaused(true);
      return;
    }
    if (pausedCaptcha) return;

    if (isLoggedOut()){ gatePause('Gate tijdens outcome'); return; }
    if (jailReleasePending){ progressJailRelease(); return; }
    if (jailPauseActive()){ parkOnInfoDuringJail(); return; }
    if (forcedRetryActive()) return;

    if (jailFreeDetected()){
      busy = false;
      current = '';
      loadPage(INFO_PAGE);
      paint();
      return;
    }

    if (jailNowDetected()){
      const buyBtn = jailBuyoutButton();
      if (mrbPtJailSnapshot(gameContainer()).visible||(buyBtn && buyOut)){
        beginJailRelease(kind, `outcome:${kind}`);
        return;
      }

      enterJailPause(`jail during outcome (${kind})`);
      return;
    }

    // Bij een direct verlopen cooldown blijft de bestaande cyclus actief.
    // Klik de echte Now-knop en ga daarna lokaal verder; navigeer niet opnieuw
    // en geef busy/current nog niet vrij.
    if (resumeFromReadyPopup(kind)) return;

    if (attemptFailedDetected()){ scheduleCooldown(kind); return; }

    const popupCountdownMs = readPopupCountdownMs();
    if (popupCountdownMs !== null){
      if (popupCountdownMs > 5000){
        parkForPopupCountdown(kind, popupCountdownMs);
        return;
      }

      busy = false;
      current = '';
      loadPage(kindToPage(kind));
      paint();
      return;
    }

    if (tiredDetected()){
      scheduleTooEarlyRetry(kind);
      return;
    }

    if (successDetected() || (kind==='cars' && carSuccessDetected())){
      if (kind === 'cars') {
        try { unsafeWindow.mrbDashMetrics?.recordCarSuccess?.(); } catch(e) {}
      }
      scheduleCooldown(kind);
      return;
    }

    scheduleCooldown(kind);
  }

  function scheduleCooldown(kind){
    const now = Date.now();

    clearForcedRetry();
    stopConfirmSync();

    if (kind === 'crimes'){
      crimesNext = now + FALLBACK_CRIMES_MS;
      crimesServerReady = false;
      GM_Set(K_CR_NEXT, crimesNext);
      confirmJobOnInfo('crimes');
    } else if (kind === 'cars'){
      carsNext = now + FALLBACK_CARS_MS;
      carsServerReady = false;
      GM_Set(K_CA_NEXT, carsNext);
      confirmJobOnInfo('cars');
    } else if (kind === 'dd'){
      setDDRetry(DD_POST_RUN_GRACE_MS);
    }

    busy = false;
    current = '';
    paint();
  }

  // ===================================================================
  // UNIFIED SCHEDULER BRIDGE — TEST14 CC CLEAN
  // Geen lokale 1s-loop en geen plannerMode meer. De centrale Unified
  // Scheduler is de enige eigenaar van periodieke Crimes/Cars wake-ups.
  // Deze bridge exposeert alleen state + expliciete wake/resync hooks.
  // De legacy naam blijft tijdelijk behouden zodat de reeds bewezen
  // Unified Dispatcher niet tegelijk hoeft te worden herschreven.
  // ===================================================================
  function schedulerNextAt(){
    const now = Date.now();
    if (!running) return now + 60_000;
    if (jailReleasePending) return now + 250;
    if (now < ccForeignRecoveryUntil) return ccForeignRecoveryUntil;
    if (busy || confirmPendingKind || forcedRetryActive() || jailPauseActive()) return now + 1000;

    const crReady = !!doCrimes && crimesServerReady && (now - crimesServerSyncAt <= SERVER_READY_FRESH_MS);
    const caReady = !!doCars && carsServerReady && (now - carsServerSyncAt <= SERVER_READY_FRESH_MS);
    if (crReady || caReady) return now + 100;
    return now + 5000;
  }

  // Read-only diagnose voor gemiste CC-navigatie/klik; verandert geen state.
  unsafeWindow.mrbCCDiag = ()=>{
    let navOwner=null, groupOwner=null;
    try{ navOwner=unsafeWindow.mrbV9Planner?.navigationOwner?.() ?? null; }catch(_){}
    try{ groupOwner=unsafeWindow.mrbGroupTransaction?.owner?.() ?? unsafeWindow.mrbGroupTransaction?.state?.()?.owner ?? null; }catch(_){}
    const snap={
      at:new Date().toISOString(), href:String(location.href||''),
      running,busy,current,doCrimes,doCars,pausedCaptcha,gatePaused,
      crimesNext,carsNext,crimesServerReady,carsServerReady,
      crimesServerSyncAt,carsServerSyncAt,
      confirmPendingKind,forcedRetryKind,
      ccNavLeaseTarget,ccNavLeaseRemainingMs:Math.max(0,ccNavLeaseUntil-Date.now()),
      pendingClickKind:ccPendingClickKind,
      pendingClickAgeMs:ccPendingClickAt?Date.now()-ccPendingClickAt:0,
      manualPaused:(()=>{try{return !!unsafeWindow.mrbManualControl?.isPaused?.();}catch(_){return false;}})(),
      navOwner,groupOwner,
      jailReleasePending,jailReleaseStage,jailUntil,buyOut,ptJail:mrbPtJailSnapshot(gameContainer()),infoTimersVisible:onInfoPage()
    };
    try{ console.log('[MRB CCFIX DIAG]',snap); }catch(_){}
    return snap;
  };

  unsafeWindow.mrbV9CrimesCars = {
    version:'11.1.0-test14-cc-clean',
    wake:()=>{ tick(); return schedulerNextAt(); },
    resyncFromInfo:()=>{
      if (!onInfoPage()) return false;
      const ok = syncAllFromInfoOnce();
      if (ok) paint();
      return ok;
    },
    nextAt:schedulerNextAt,
    isRunning:()=>running,
    isBusy:()=>busy,
    onServerBackoff:releaseForServerBackoff,
    setKinds:(crimes,cars,reason='external')=>{
      if (typeof crimes === 'boolean') { doCrimes = crimes; GM_Set(K_DOCR, doCrimes); }
      if (typeof cars === 'boolean')   { doCars   = cars;   GM_Set(K_DOCA, doCars); }
      try { console.log('[Crimes/Cars] Externe moduswijziging:', {doCrimes,doCars,reason}); } catch(_) {}
      paint();
      return {doCrimes,doCars};
    },
    state:()=>({
      running, busy, current, doCrimes, doCars, doDD:false,
      crimesNext, carsNext, crimesServerReady, carsServerReady, crimesServerSyncAt, carsServerSyncAt,
      ddRetryAt, jailUntil, jailReleasePending, jailReleaseKind, jailReleaseStage, pausedCaptcha, gatePaused, confirmPendingKind, forcedRetryKind,
      ccNavLeaseTarget, ccNavLeaseUntil, pendingClickKind:ccPendingClickKind, pendingClickAt:ccPendingClickAt
    })
  };

  // ===================================================================
  // UI EVENTS
  // ===================================================================
  q('#ccToggle', block).addEventListener('click', ()=>{
    if (!running && isLoggedOut()){
      console.warn('[Crimes/Cars] Start geweigerd: je bent uitgelogd.');
      return;
    }

    running = !running;
    GM_Set(K_RUN, running);

    if (running){
      gatePaused = false;
      attachCaptchaObserver();
      if (onInfoPage()) syncAllFromInfoOnce();
      scheduleBackgroundSync('module gestart', 250);
    } else {
      clearForcedRetry();
      stopConfirmSync();
      stopWaiters();
      detachCaptchaObserver();
      clearJailReleaseState('module handmatig gestopt');
      busy = false;
      current = '';
    }

    paint();
  });

  q('#ccDoCr', block).addEventListener('change', (e)=>{
    if (e.target.checked && GM_Get('mrb_obay_bullets_enabled', false)) {
      e.target.checked = false;
      doCrimes = false; GM_Set(K_DOCR, false);
      try { console.warn('[Obay Kogels] Crimes blijft uit zolang Obay actief is.'); } catch(_) {}
      paint();
      return;
    }
    doCrimes = !!e.target.checked;
    GM_Set(K_DOCR, doCrimes);
    paint();
  });

  q('#ccDoCa', block).addEventListener('change', (e)=>{
    if (e.target.checked && GM_Get('mrb_obay_bullets_enabled', false)) {
      e.target.checked = false;
      doCars = false; GM_Set(K_DOCA, false);
      try { console.warn('[Obay Kogels] Cars blijft uit zolang Obay actief is.'); } catch(_) {}
      paint();
      return;
    }
    doCars = !!e.target.checked;
    GM_Set(K_DOCA, doCars);
    paint();
  });

  q('#ccBuy', block).addEventListener('change', (e)=>{
    buyOut = !!e.target.checked;
    GM_Set(K_BUY, buyOut);
    paint();
  });

  // ---- Init
  paint();
  if (running){
    if (isLoggedOut()){
      gatePause('Gate bij init');
    } else {
      attachCaptchaObserver();
      if (onInfoPage()) syncAllFromInfoOnce();
      scheduleBackgroundSync('init', 500);
    }
  }

})();

// =====================================================================
// OBAY KOGELS - TEST30J CLEAN REWRITE
// - Uitsluitend Pak met kogels (3000).
// - Geen eigen poll-loop; alleen centrale round-robin wake vanaf Mijn Account.
// - Exact 1 listing tegelijk: open -> modal lezen -> bieden/annuleren -> serverstatus afwachten -> verse scan.
// - Nooit overbieden: alleen rows die server-side ONGOING_EMPTY / N/A zijn.
// - Geen lokale reservering van biedbedragen. Budgetbron is uitsluitend:
//     startsaldo - werkelijk huidig saldo op zak.
//   Geld dat later bijkomt vergroot dus automatisch de beschikbare ruimte.
// - Een bod telt alleen als geplaatst nadat de serverrow niet meer N/A/ONGOING_EMPTY is.
// =====================================================================
;(function ObayBullets30J(){
  'use strict';

  const K_ENABLED = 'mrb_obay_bullets_enabled';
  const K_MAX_M   = 'mrb_obay_bullets_max_per_pack_m';
  const K_TOTAL_M = 'mrb_obay_bullets_total_budget_m';
  const K_ANON    = 'mrb_obay_bullets_anonymous';
  const K_START   = 'mrb_obay_bullets_start_balance';
  const K_NEXT    = 'mrb_obay_bullets_next_check';
  const K_PREV_CR = 'mrb_obay_bullets_prev_crimes';
  const K_PREV_CA = 'mrb_obay_bullets_prev_cars';
  const K_PLAYER  = 'mrb_obay_bullets_player_name';
  const K_CASH    = 'mrb_obay_bullets_last_cash';

  const INFO = '/information.php';
  const OBAY = '/?module=Obay&action=auctions';
  const MAX_BIDS_PER_VISIT = 10;
  const BETWEEN_BIDS_MIN_MS = 2000;
  const BETWEEN_BIDS_MAX_MS = 5000;
  const RECHECK_EMPTY_MS = 12000;
  const RECHECK_AFTER_BID_MS = 10000;

  let enabled = !!GM_Get(K_ENABLED, false);
  let maxPerPackM = Number(GM_Get(K_MAX_M, 2.5)) || 2.5;
  let totalBudgetM = Number(GM_Get(K_TOTAL_M, 25)) || 25;
  let anonymous = !!GM_Get(K_ANON, false);
  let startBalance = Number(GM_Get(K_START, 0)) || 0;
  let nextCheckAt = Number(GM_Get(K_NEXT, 0)) || 0;
  let playerName = String(GM_Get(K_PLAYER, '') || '');
  let busy = false;
  let lastStatus = enabled ? 'Wacht op centrale beurt' : 'Uit';
  let lastBid = 0;

  const U = () => unsafeWindow.mrbUnifiedTimers;
  const sleep = ms => new Promise(resolve => {
    try { if (U()?.setTimeout) { U().setTimeout(resolve, ms); return; } } catch(_) {}
    setTimeout(resolve, ms);
  });
  const norm = s => String(s || '').replace(/\s+/g, ' ').trim();
  const fmt = n => '$' + Math.max(0, Math.floor(Number(n) || 0)).toLocaleString('en-US');
  const parseMoney = s => {
    const raw = String(s || '').replace(/[^0-9,.-]/g, '').replace(/,/g, '');
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  };
  const onInfo = () => /information\.php/i.test(String(location.href || ''));
  const onObay = () => /module=Obay/i.test(String(location.href || '')) && /action=auctions/i.test(String(location.href || ''));

  function readInfoLabelValue(labels){
    const wanted = labels.map(x => x.toLowerCase());
    const rows = Array.from(document.querySelectorAll('#game_container tr, #game_container .thinline tr, table.thinline tr'));
    for (const row of rows){
      const cells = Array.from(row.querySelectorAll('td,th'));
      if (cells.length < 2) continue;
      const left = norm(mrbPtLabel(cells[0]?.textContent)).toLowerCase();
      if (!wanted.some(w => left === w || left.startsWith(w))) continue;
      return norm(cells[cells.length - 1]?.textContent);
    }
    return '';
  }
  function readCashFromInfo(){ return onInfo() ? parseMoney(readInfoLabelValue(['Op zak','Cash','Pocket'])) : 0; }
  function readPlayerFromInfo(){
    if (!onInfo()) return playerName;
    const n = readInfoLabelValue(['Naam','Name']);
    if (n){ playerName = n; GM_Set(K_PLAYER, n); }
    return playerName;
  }
  function config(){
    return {
      maxPerPack: Math.max(0, maxPerPackM) * 1_000_000,
      totalBudget: Math.max(0, totalBudgetM) * 1_000_000
    };
  }
  function spentFromCash(cash){ return startBalance ? startBalance - Number(cash || 0) : 0; }
  function remainingBudgetFromCash(cash){ return config().totalBudget - spentFromCash(cash); }
  function saveCash(cash){ if (cash > 0) GM_Set(K_CASH, cash); }
  function lastCash(){ return Number(GM_Get(K_CASH, 0)) || 0; }

  const block = addBlock(`
    <h4>Obay Kogels</h4>
    <div class="gm-row" style="gap:6px;align-items:center;">
      <button id="obayBulletsToggle" class="gm-btn">${enabled ? 'Stop' : 'Start'}</button>
      <div id="obayBulletsStatus" class="gm-status" style="margin:0;"></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 92px;gap:5px 7px;align-items:center;margin-top:6px;">
      <label for="obayMaxM">Max / pak ($ mln)</label>
      <input id="obayMaxM" type="number" min="0" step="0.1" value="${maxPerPackM}" style="width:88px;">
      <label for="obayTotalM">Totaalbudget ($ mln)</label>
      <input id="obayTotalM" type="number" min="0" step="0.5" value="${totalBudgetM}" style="width:88px;">
    </div>
    <label style="display:flex;align-items:center;gap:6px;margin-top:6px;">
      <input id="obayAnon" type="checkbox" ${anonymous ? 'checked' : ''}> Anoniem bieden
    </label>
    <div id="obayBudgetLine" style="margin-top:6px;opacity:.9;font-size:12px;"></div>
    <div style="margin-top:3px;opacity:.75;font-size:11px;">Alleen Pak met kogels (3000). Alleen N/A-listings. Max. 10 bevestigde biedingen per Obay-bezoek.</div>
  `, '13-obay-bullets');

  const btn = block.querySelector('#obayBulletsToggle');
  const statusEl = block.querySelector('#obayBulletsStatus');
  const maxInp = block.querySelector('#obayMaxM');
  const totalInp = block.querySelector('#obayTotalM');
  const anonInp = block.querySelector('#obayAnon');
  const budgetEl = block.querySelector('#obayBudgetLine');

  function paint(){
    btn.textContent = enabled ? 'Stop' : 'Start';
    statusEl.innerHTML = enabled ? '<span class="ok">ACTIEF</span>' : '<span class="bad">UIT</span>';
    maxInp.disabled = enabled;
    totalInp.disabled = enabled;
    const cash = lastCash();
    const spent = startBalance && cash ? Math.max(0, spentFromCash(cash)) : 0;
    const bidTxt = lastBid ? ` • laatste bod ${fmt(lastBid)}` : '';
    budgetEl.textContent = `${lastStatus} • startsaldo ${startBalance ? fmt(startBalance) : '-'} • verbruik ${fmt(spent)} / ${fmt(config().totalBudget)}${bidTxt}`;
  }
  function saveConfig(){
    maxPerPackM = Math.max(0, Number(maxInp.value || 0));
    totalBudgetM = Math.max(0, Number(totalInp.value || 0));
    anonymous = !!anonInp.checked;
    GM_Set(K_MAX_M, maxPerPackM);
    GM_Set(K_TOTAL_M, totalBudgetM);
    GM_Set(K_ANON, anonymous);
  }
  function scheduleNext(ms){ nextCheckAt = Date.now() + Math.max(0, ms); GM_Set(K_NEXT, nextCheckAt); }
  function rememberCC(){
    try{
      const st = unsafeWindow.mrbV9CrimesCars?.state?.() || {};
      GM_Set(K_PREV_CR, !!st.doCrimes);
      GM_Set(K_PREV_CA, !!st.doCars);
    }catch(_){
      GM_Set(K_PREV_CR, !!GM_Get('cc_doCrimes', true));
      GM_Set(K_PREV_CA, !!GM_Get('cc_doCars', true));
    }
  }
  function ensureCCOff(){ try { unsafeWindow.mrbV9CrimesCars?.setKinds?.(false, false, 'Obay Kogels actief'); } catch(_) {} }
  function restoreCC(){
    const cr = !!GM_Get(K_PREV_CR, false), ca = !!GM_Get(K_PREV_CA, false);
    try { unsafeWindow.mrbV9CrimesCars?.setKinds?.(cr, ca, 'Obay Kogels gestopt'); }
    catch(_) { GM_Set('cc_doCrimes', cr); GM_Set('cc_doCars', ca); }
  }
  function stop(reason='Gestopt', restore=true){
    enabled = false;
    busy = false;
    nextCheckAt = 0;
    GM_Set(K_ENABLED, false);
    GM_Set(K_NEXT, 0);
    lastStatus = reason;
    if (restore) restoreCC();
    paint();
  }
  function start(){
    saveConfig();
    if (maxPerPackM <= 0 || totalBudgetM <= 0){ lastStatus = 'Vul max / pak en totaalbudget in'; paint(); return; }
    rememberCC();
    ensureCCOff();
    enabled = true;
    busy = false;
    startBalance = 0;
    playerName = '';
    lastBid = 0;
    GM_Set(K_ENABLED, true);
    GM_Set(K_START, 0);
    GM_Set(K_PLAYER, '');
    scheduleNext(0);
    lastStatus = 'Startsaldo wordt op Mijn Account vastgelegd';
    paint();
    if (!onInfo()) try { unsafeWindow.mrbNavigate?.(INFO, {source:'obay-bullets-start', yield:true}); } catch(_) {}
    try { unsafeWindow.mrbUnifiedRunnableDispatcher?.dispatch?.(); } catch(_) {}
  }

  btn.addEventListener('click', () => enabled ? stop('Handmatig gestopt', true) : start());
  maxInp.addEventListener('change', saveConfig);
  totalInp.addEventListener('change', saveConfig);
  anonInp.addEventListener('change', () => { anonymous = !!anonInp.checked; GM_Set(K_ANON, anonymous); paint(); });

  function auctionRows(){
    return Array.from(document.querySelectorAll('tr.obay-data, #game_container table tbody tr'))
      .filter(row => /(?:pak met kogels|pack of bullets)\s*\(\s*3000\s*\)/i.test(norm(mrbPtText(row.textContent))));
  }
  function cells(row){ return Array.from(row.querySelectorAll(':scope > td')); }
  function sellerOf(row){
    const c = cells(row);
    if (c[1]) return norm(c[1].textContent);
    return norm(row.querySelector('.obay-person')?.textContent);
  }
  function minBidOf(row){
    const c = cells(row);
    if (c[2]) return parseMoney(c[2].textContent);
    return 0;
  }
  function bidderOf(row){
    const c = cells(row);
    if (c[3]) return norm(c[3].textContent);
    return '';
  }
  function untouched(row){
    const cls = String(row.className || '');
    if (/ONGOING_EMPTY/i.test(cls)) return true;
    if (/ONGOING(?!_EMPTY)/i.test(cls)) return false;
    return /^(?:n\/?a|-|geen|none)$/i.test(bidderOf(row));
  }
  function bidLinkOf(row){
    return row.querySelector('a[data-bind*="doRaiseBid"]')
      || Array.from(row.querySelectorAll('a')).find(a => /doRaiseBid/i.test(String(a.getAttribute('data-bind') || '')))
      || null;
  }
  function liveCandidates(failedRows){
    const max = config().maxPerPack;
    return auctionRows().map(row => ({
      row,
      seller: sellerOf(row),
      minBid: minBidOf(row),
      bidder: bidderOf(row),
      bidLink: bidLinkOf(row)
    })).filter(x => untouched(x.row))
      .filter(x => !!x.bidLink)
      .filter(x => !playerName || !x.seller || x.seller.toLowerCase() !== playerName.toLowerCase())
      .filter(x => !x.minBid || x.minBid <= max)
      .filter(x => !failedRows.has(x.row))
      .sort((a,b) => (a.minBid || Number.MAX_SAFE_INTEGER) - (b.minBid || Number.MAX_SAFE_INTEGER));
  }

  async function waitRows(timeout=5000){
    const end = Date.now() + timeout;
    while (Date.now() < end){
      if (auctionRows().length) return true;
      await sleep(150);
    }
    return auctionRows().length > 0;
  }
  function visible(el){
    if (!el || !el.isConnected) return false;
    try{
      const st = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return st.display !== 'none' && st.visibility !== 'hidden' && Number(st.opacity) !== 0 && r.width > 0 && r.height > 0;
    }catch(_){ return false; }
  }
  function visibleBidModal(){
    return Array.from(document.querySelectorAll('.jqi')).find(host =>
      visible(host) && /(?:pak met kogels|pack of bullets)\s*\(\s*3000\s*\)/i.test(norm(mrbPtText(host.textContent)))
    ) || null;
  }
  function bidAmountFromModal(host){
    const m = norm(mrbPtText(host?.textContent)).match(/(?:Raise bid to|Verhoog bod naar)\s*\$?\s*([0-9][0-9,.]*)/i);
    return m ? parseMoney(m[1]) : 0;
  }
  function bidButtonIn(host){
    if (!host) return null;
    const buttons = Array.from(host.querySelectorAll('button.jqibutton, input.jqibutton, .jqibuttons button, .jqibuttons input[type="button"], .jqibuttons input[type="submit"]'))
      .filter(el => visible(el) && !el.disabled);
    if (anonymous){
      return buttons.find(el => String(el.name || '') === 'jqi_form_buttonBidAnonymously')
        || buttons.find(el => /^Bid Anonymously$/i.test(norm(mrbPtLabel(el.value || el.textContent))))
        || null;
    }
    // Omerta markeert de normale 'Bid as <naam>' knop als jqidefaultbutton.
    // Gebruik die eerst; dit voorkomt dat een andere JQI-button per ongeluk wordt gekozen.
    const expected = playerName ? new RegExp('^Bid\\s+as\\s+' + playerName.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&') + '$', 'i') : null;
    return buttons.find(el => el.classList?.contains('jqidefaultbutton') && /^jqi_form_buttonBidAs/i.test(String(el.name || '')))
      || (expected ? buttons.find(el => expected.test(norm(mrbPtLabel(el.value || el.textContent)))) : null)
      || buttons.find(el => /^jqi_form_buttonBidAs/i.test(String(el.name || '')))
      || buttons.find(el => /^Bid\s+as\s+/i.test(norm(mrbPtLabel(el.value || el.textContent))))
      || null;
  }
  function cancelButtonIn(host){
    return host?.querySelector('button[name="jqi_form_buttonCancel"], input[name="jqi_form_buttonCancel"]') || null;
  }
  function realClick(el){
    if (!el || !visible(el) || el.disabled) return false;
    try { el.scrollIntoView({block:'center', inline:'center'}); } catch(_) {}
    try { el.focus(); } catch(_) {}
    try { el.dispatchEvent(new MouseEvent('mousedown', {bubbles:true, cancelable:true, view:window})); } catch(_) {}
    try { el.dispatchEvent(new MouseEvent('mouseup', {bubbles:true, cancelable:true, view:window})); } catch(_) {}
    try { el.click(); return true; } catch(_) { return false; }
  }
  async function submitBidModal(modal, row){
    const btn = bidButtonIn(modal);
    if (!btn) return {ok:false, reason:'button-missing'};
    const beforeBidder = bidderOf(row);
    const label = norm(btn.value || btn.textContent || btn.name);
    try { console.log('[Obay Kogels TEST30M] submit', {label, name:btn.name, value:btn.value, anonymous, playerName}); } catch(_) {}

    // Eerste en normale route: echte DOM click op exact de knop in deze modal.
    if (!realClick(btn)) return {ok:false, reason:'native-click-failed'};

    // Geef Omerta tijd om de Impromptu/JQI handler af te werken. Als de modal
    // sluit of de serverrow wijzigt, nooit nog een tweede click sturen.
    const firstDeadline = Date.now() + 1400;
    while (Date.now() < firstDeadline){
      if (!visible(modal) || !row?.isConnected || !untouched(row) || bidderOf(row) !== beforeBidder)
        return {ok:true, route:'native'};
      await sleep(100);
    }

    // Sommige Omerta-layouts hangen de button-handler delegated via jQuery aan
    // de JQI-container. Alleen wanneer de native click aantoonbaar nul effect had,
    // triggeren we diezelfde knop precies één keer via de pagina-jQuery.
    try{
      const jq = unsafeWindow.jQuery || unsafeWindow.$;
      if (jq && visible(modal) && untouched(row)){
        jq(btn).trigger('click');
        try { console.warn('[Obay Kogels TEST30M] native click had geen effect; 1x delegated jQuery click', {label, name:btn.name}); } catch(_) {}
      }
    }catch(_){}

    const end = Date.now() + 5000;
    while (Date.now() < end){
      if (!visible(modal) || !row?.isConnected || !untouched(row) || bidderOf(row) !== beforeBidder)
        return {ok:true, route:'jquery-fallback'};
      await sleep(100);
    }
    return {ok:false, reason:'no-state-change'};
  }
  async function waitModalOpen(timeout=4500){
    const end = Date.now() + timeout;
    while (Date.now() < end){
      const host = visibleBidModal();
      if (host && bidAmountFromModal(host) > 0) return host;
      await sleep(100);
    }
    return null;
  }
  async function waitModalClosed(host, timeout=5500){
    const end = Date.now() + timeout;
    while (Date.now() < end){
      if (!visible(host)) return true;
      await sleep(100);
    }
    return !visible(host);
  }
  async function waitRowChanged(row, timeout=5500){
    const end = Date.now() + timeout;
    while (Date.now() < end){
      if (!row?.isConnected || !untouched(row)) return true;
      await sleep(100);
    }
    return !row?.isConnected || !untouched(row);
  }
  async function returnHome(reason, delay=400){
    lastStatus = reason;
    busy = false;
    paint();
    await sleep(delay);
    try { unsafeWindow.mrbNavigate?.(INFO, {source:'obay-bullets-yield', yield:true}); } catch(_) {}
  }

  async function inspectAndBid(infoCash){
    if (!enabled){ busy = false; return false; }
    if (!onObay()){ scheduleNext(2500); await returnHome('Obay-pagina niet geladen'); return false; }
    await waitRows(5000);

    const failedRows = new WeakSet();
    let confirmed = 0;
    let attempts = 0;

    while (enabled && onObay() && confirmed < MAX_BIDS_PER_VISIT){
      // Nooit een listing openen terwijl er nog een zichtbare popup actief is.
      const existing = visibleBidModal();
      if (existing){
        lastStatus = 'Wachten tot bestaande biedpopup weg is';
        paint();
        const closed = await waitModalClosed(existing, 4000);
        if (!closed) break;
      }

      const candidates = liveCandidates(failedRows);
      try { console.log('[Obay Kogels TEST30M] scan', {rows:auctionRows().length, candidates:candidates.length, maxPerPack:config().maxPerPack, playerName}); } catch(_) {}
      if (!candidates.length) break;

      const c = candidates[0];
      attempts++;

      // 1) Open exact deze listing.
      if (!realClick(c.bidLink)){
        failedRows.add(c.row);
        continue;
      }

      // 2) Wacht op exact één zichtbare biedpopup en lees de echte serverprijs.
      const modal = await waitModalOpen(4500);
      if (!modal){
        failedRows.add(c.row);
        await sleep(400);
        continue;
      }
      const actual = bidAmountFromModal(modal);

      // Budget wordt uitsluitend afgeleid van het startsaldo en werkelijk actuele
      // saldo dat bij deze centrale beurt op Mijn Account is gelezen. Geen lokale
      // bod-reservering meer.
      const remainingBudget = remainingBudgetFromCash(infoCash);
      if (actual <= 0 || actual > config().maxPerPack || actual > Number(infoCash || 0) || actual > remainingBudget){
        if (actual <= 0) lastStatus = 'Werkelijk popup-bod kon niet worden gelezen';
        else if (actual > config().maxPerPack) lastStatus = `Overslaan: popup-bod ${fmt(actual)} > max/pak ${fmt(config().maxPerPack)}`;
        else if (actual > Number(infoCash || 0)) lastStatus = `Overslaan: popup-bod ${fmt(actual)} > saldo ${fmt(infoCash)}`;
        else lastStatus = `Overslaan: popup-bod ${fmt(actual)} > resterend totaalbudget ${fmt(remainingBudget)}`;
        paint();
        realClick(cancelButtonIn(modal));
        await waitModalClosed(modal, 3500);
        failedRows.add(c.row);
        continue;
      }

      // 3) Bevestig exact deze JQI-modal. Deze helper kiest expliciet de
      // anonieme knop of de default/naamgebonden 'Bid as <speler>' knop en
      // accepteert pas succes nadat Omerta zichtbaar state heeft gewijzigd.
      const submit = await submitBidModal(modal, c.row);
      if (!submit.ok){
        lastStatus = submit.reason === 'button-missing'
          ? 'Bid-knop niet gevonden in zichtbare popup'
          : 'Biedknop gaf geen serverreactie';
        paint();
        if (visible(modal)) realClick(cancelButtonIn(modal));
        await waitModalClosed(modal, 3500);
        failedRows.add(c.row);
        continue;
      }

      // 4) Alleen serverbevestiging telt. Geen bevestiging = geen bod, geen budget.
      const modalClosed = await waitModalClosed(modal, 5500);
      if (!modalClosed){
        lastStatus = 'Biedactie gestart maar popup bleef open';
        paint();
        failedRows.add(c.row);
        break;
      }
      const rowChanged = await waitRowChanged(c.row, 5500);
      if (!rowChanged){
        lastStatus = 'Popup sloot maar serverrow bleef N/A; bod niet meegeteld';
        paint();
        failedRows.add(c.row);
        continue;
      }

      confirmed++;
      lastBid = actual;
      lastStatus = `${confirmed} bevestigd bod${confirmed===1?'':'en'} deze beurt`;
      paint();

      if (confirmed < MAX_BIDS_PER_VISIT){
        const gap = BETWEEN_BIDS_MIN_MS + Math.floor(Math.random() * (BETWEEN_BIDS_MAX_MS - BETWEEN_BIDS_MIN_MS + 1));
        await sleep(gap);
      }
    }

    if (confirmed > 0){
      scheduleNext(RECHECK_AFTER_BID_MS);
      await returnHome(`${confirmed} bevestigd bod${confirmed===1?'':'en'} geplaatst; volgende centrale ronde scant opnieuw`, 300);
      return true;
    }

    scheduleNext(RECHECK_EMPTY_MS);
    await returnHome(attempts
      ? `Geen bod bevestigd (${attempts} poging${attempts===1?'':'en'}); volgende ronde probeert actuele N/A-listings opnieuw`
      : `Geen geldige N/A 3000-kogels listing onder ${fmt(config().maxPerPack)}`);
    return true;
  }

  function canWake(){ return enabled && !busy && Date.now() >= nextCheckAt; }
  function wake(source='dispatcher'){
    if (!canWake() || !onInfo()) return false;
    ensureCCOff();
    const cash = readCashFromInfo();
    readPlayerFromInfo();
    if (cash <= 0){ scheduleNext(3000); lastStatus = 'Saldo op Mijn Account kon niet worden gelezen'; paint(); return false; }
    saveCash(cash);
    if (!startBalance){
      startBalance = cash;
      GM_Set(K_START, startBalance);
      lastStatus = `Startsaldo vastgelegd: ${fmt(startBalance)}`;
    }
    const spent = spentFromCash(cash);
    if (spent >= config().totalBudget){ stop(`Totaalbudget bereikt (${fmt(Math.max(0, spent))})`, true); return false; }

    busy = true;
    lastStatus = 'Obay controleren';
    paint();
    const nav = unsafeWindow.mrbNavigate?.(OBAY, {source:'obay-bullets'}) === true;
    if (!nav){ busy = false; scheduleNext(2500); paint(); return false; }
    sleep(900).then(() => inspectAndBid(cash)).catch(async err => {
      try { console.warn('[Obay Kogels TEST30M]', err); } catch(_) {}
      scheduleNext(5000);
      await returnHome('Fout tijdens Obay-controle');
    });
    return true;
  }

  if (enabled) ensureCCOff();
  paint();

  unsafeWindow.mrbObayBullets = {
    version:'6.0.0-test30M-bid-submit-rewrite',
    wake,
    canWake,
    stop:(reason='Extern gestopt') => stop(reason, true),
    state:() => ({enabled,busy,maxPerPackM,totalBudgetM,anonymous,startBalance,nextCheckAt,playerName,lastStatus,lastBid,lastCash:lastCash(),spent:startBalance?spentFromCash(lastCash()):0})
  };
})();

// =====================================================================
// OBAY KOGELS VERKOPEN — centrale dispatcher, één korte plaatsingsfase.
// Wachten op veilinguitslag is passief: geen navigatie, geen eigen loop.
// =====================================================================
;(function ObayBulletSeller(){
  'use strict';
  const K_CFG='mrb_obay_sell_config_v1', K_JOB='mrb_obay_sell_job_v1', K_LAST='mrb_obay_sell_last_v1';
  const ADD='/?module=Obay&action=add&type=10', INFO='/information.php';
  const PACKS=[1000,2000,3000], MAX_PLACEMENT_MS=25000, MAX_FAILS=3, WAIT_MARGIN=10*60000;
  const DEFAULT={pack:3000,price:'',minutes:30,count:1,reserve:0,mode:'count',anon:true,retry:true};
  const norm=v=>String(v??'').replace(/\s+/g,' ').trim();
  const fold=v=>norm(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const money=n=>'$ '+Number(n||0).toLocaleString('nl-NL');
  const readJSON=(k,fallback)=>{try{const raw=GM_Get(k,'');return (typeof raw==='string'?JSON.parse(raw):raw)||fallback;}catch(_){return fallback;}};
  function parseAmount(v){
    const s=norm(v).toLowerCase().replace(/^\$\s*/,'');
    if(!s)return null;
    const suffix=/^(\d+(?:[.,]\d+)?)([kmb])$/.exec(s);
    const n=suffix?Number(suffix[1].replace(',','.'))*({k:1000,m:1000000,b:1000000000}[suffix[2]]):
      /^\d+$/.test(s)||/^\d{1,3}([., ])\d{3}(?:\1\d{3})*$/.test(s)?Number(s.replace(/[., ]/g,'')):NaN;
    const rounded=Math.round(n);return Number.isSafeInteger(rounded)&&n>=0&&Math.abs(n-rounded)<1e-6?rounded:null;
  }
  function configValid(c){
    return c&&PACKS.includes(c.pack)&&Number.isSafeInteger(c.price)&&c.price>0&&
      Number.isInteger(c.minutes)&&c.minutes>=1&&c.minutes<=59&&
      Number.isInteger(c.count)&&c.count>=1&&c.count<=1000&&Number.isSafeInteger(c.reserve)&&c.reserve>=0&&
      ['count','reserve'].includes(c.mode)&&(c.mode!=='reserve'||c.reserve>0)&&typeof c.anon==='boolean'&&typeof c.retry==='boolean';
  }
  let cfg={...DEFAULT,...readJSON(K_CFG,{})};
  let job=readJSON(K_JOB,null);
  if(job&&(!configValid(job.config)||!['READY','WAIT_RESULT','WAIT_EXISTING'].includes(job.phase)||!Number.isInteger(job.done)||job.done<0||typeof job.id!=='string')){job=null;GM_Set(K_JOB,'');}
  // Only an already committed click can be resumed in WAIT_RESULT;
  // transient form phases never survive a refresh.
  let last=readJSON(K_LAST,{done:0,pack:0,status:'Uit'});
  let stage='',deadline=0,stageAt=0,nextAt=0,lastPollAt=0,stock=null,baseResult=null,baseError=false,baselinePending=false,verdictPending=false,verdictExtra=null;
  let formRetries=0,confirmClicked=false,fetchEpoch=0;
  let status=job?(job.phase==='READY'?'Wacht op centrale beurt':'Wacht op veilinguitslag'):last.status||'Uit';

  const block=addBlock(`
    <h4>Obay Kogels verkopen</h4>
    <div class="gm-row" style="align-items:center;gap:6px;">
      <button id="obsToggle" class="gm-btn">Start</button>
      <div id="obsState" class="gm-status" style="margin:0;"></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr minmax(75px,110px);gap:6px;margin-top:8px;align-items:center;">
      <label for="obsPack">Kogels per pakket</label>
      <select id="obsPack"><option value="1000">1.000</option><option value="2000">2.000</option><option value="3000">3.000</option></select>
      <label for="obsPrice">Minimumprijs per pak ($)</label>
      <input id="obsPrice" type="text" inputmode="decimal" placeholder="bv. 2100k" autocomplete="off" style="width:100%;min-width:0;">
      <label for="obsMinutes">Veilingduur (min)</label>
      <input id="obsMinutes" type="number" min="1" max="59" step="1" style="width:100%;min-width:0;">
      <label for="obsMode">Stop bij</label>
      <select id="obsMode"><option value="count">Aantal verkopen</option><option value="reserve">Minimumvoorraad</option></select>
      <label for="obsCount">Aantal pakketten</label>
      <input id="obsCount" type="number" min="1" max="1000" step="1" style="width:100%;min-width:0;">
      <label for="obsReserve">Min. kogels over</label>
      <input id="obsReserve" type="text" inputmode="numeric" placeholder="0" autocomplete="off" style="width:100%;min-width:0;">
    </div>
    <label style="display:block;margin-top:6px;"><input type="checkbox" id="obsAnon"> Anoniem verkopen</label>
    <label style="display:block;margin-top:4px;"><input type="checkbox" id="obsRetry"> Niet verkocht: opnieuw aanbieden (max. 3 retries)</label>
    <div id="obsProgress" style="margin-top:7px;font-size:12px;"></div>
    <div id="obsStatus" style="margin-top:3px;font-size:11px;opacity:.9;"></div>
    <div style="margin-top:4px;font-size:11px;opacity:.75;">Zelfde pakket en prijs bij iedere veiling. Stop annuleert geen reeds geplaatste veiling.</div>
  `,'13-obay-sell');
  const el=id=>block.querySelector('#'+id);
  const fields=['obsPack','obsPrice','obsMinutes','obsMode','obsCount','obsReserve','obsAnon','obsRetry'];
  const initial=job?.config||cfg;
  el('obsPack').value=String(initial.pack);
  el('obsPrice').value=String(initial.price??'');
  el('obsMinutes').value=String(initial.minutes);
  el('obsMode').value=initial.mode;
  el('obsCount').value=String(initial.count);
  el('obsReserve').value=String(initial.reserve);
  el('obsAnon').checked=!!initial.anon;
  el('obsRetry').checked=!!initial.retry;
  function paint(msg){
    if(msg!==undefined)status=String(msg);
    const button=job?'Stop':'Start',badge=job?'<span class="ok">ACTIEF</span>':'<span class="bad">UIT</span>';
    if(el('obsToggle').textContent!==button)el('obsToggle').textContent=button;
    if(el('obsState').innerHTML!==badge)el('obsState').innerHTML=badge;
    for(const id of fields)el(id).disabled=!!job;
    if(!job)el('obsCount').disabled=el('obsMode').value==='reserve';
    const p=job||last;
    const count=job?.config?.mode==='count'?' / '+job.config.count:'';
    const pack=job?.config?.pack||last.pack||0;
    el('obsProgress').textContent='Verkocht: '+(p.done||0)+count+' pakketten · '+((p.done||0)*pack).toLocaleString('nl-NL')+' kogels'+(stock!==null?' · Voorraad '+stock.toLocaleString('nl-NL'):'');
    if(el('obsStatus').textContent!==status)el('obsStatus').textContent=status;
  }
  function readConfig(){
    return {pack:Number(el('obsPack').value),price:parseAmount(el('obsPrice').value),minutes:Number(el('obsMinutes').value),
      count:Number(el('obsCount').value),reserve:parseAmount(el('obsReserve').value||'0'),mode:el('obsMode').value,
      anon:el('obsAnon').checked,retry:el('obsRetry').checked};
  }
  function saveSettings(){
    if(job)return;
    cfg={...readConfig(),price:String(el('obsPrice').value),reserve:String(el('obsReserve').value||'0')};
    GM_Set(K_CFG,JSON.stringify(cfg));paint();
  }
  fields.forEach(id=>el(id).addEventListener('change',saveSettings));
  function persist(){
    const raw=job?JSON.stringify(job):'';
    GM_Set(K_JOB,raw);
    return String(GM_Get(K_JOB,''))===raw;
  }
  function route(){
    const raw=String(location.hash||location.search||'').replace(/^#/,'');
    try{const u=new URL(raw||location.href,location.origin);return u.searchParams;}catch(_){return new URLSearchParams();}
  }
  function onAdd(){
    const p=route();
    return fold(p.get('module'))==='obay'&&fold(p.get('action'))==='add'&&p.get('type')==='10';
  }
  function onAnyObay(){return fold(route().get('module'))==='obay';}
  function root(){return document.querySelector('#module_Obay')||document.querySelector('#game_container');}
  function onInfo(){return /information\.php/i.test(String(location.href||''));}
  function infoSnapshot(){
    if(!onInfo())return null;
    const r=document.querySelector('#game_container');if(!r)return null;
    let player='',bullets=null;
    for(const row of r.querySelectorAll('tr')){
      const cells=row.querySelectorAll(':scope > th,:scope > td');if(cells.length<2)continue;
      const label=fold(cells[0].textContent).replace(/[:?]+$/,'').trim();
      const value=norm(cells[cells.length-1].textContent);
      if(/^(naam|name|nome)$/.test(label))player=value;
      if(/^(kogels|bullets|balas)$/.test(label))bullets=parseAmount(value);
    }
    return player&&bullets!==null?{player,bullets}:null;
  }
  function samePlayer(snap){return snap&&(!job.player||fold(snap.player)===fold(job.player));}
  function blocked(){
    try{
      return !!(gm_isGateVisible()||unsafeWindow.mrbSessionSafeMode?.active?.()||
        unsafeWindow.mrbManualControl?.isPaused?.()||unsafeWindow.mrbServerBackoff?.active?.()||
        document.querySelector('#recaptcha-popup, iframe[src*="recaptcha"], iframe[src*="hcaptcha"]'));
    }catch(_){return true;}
  }
  function otherPageOwner(){
    try{
      const cc=unsafeWindow.mrbV9CrimesCars?.state?.();
      return !!(GM_Get('mrb_obay_bullets_enabled',false)||unsafeWindow.mrbSlotsOwnsPage?.()||
        GM_Get('enteren_on',false)||GM_Get('slots_auto_on',false)||
        unsafeWindow.mrbGroupTransaction?.active?.()||unsafeWindow.mrbRaceTransaction?.active?.()||
        (cc?.running&&(cc.busy||cc.confirmPendingKind||cc.jailReleasePending||cc.forcedRetryKind)));
    }catch(_){return true;}
  }
  function active(){return !!stage&&Date.now()<deadline;}
  function release(leave=true){
    const owned=!!stage;
    stage='';deadline=0;baseResult=null;baseError=false;baselinePending=false;fetchEpoch++;
    if(leave&&owned&&onAnyObay()&&!blocked()){
      try{unsafeWindow.mrbNavigate?.(INFO,{source:'obay-sell-return',yield:true});}catch(_){}
    }
  }
  function finish(msg,leave=true){
    if(job)last={done:job.done,pack:job.config.pack,status:msg};
    else last={...last,status:msg};
    GM_Set(K_LAST,JSON.stringify(last));job=null;persist();release(leave);verdictExtra=null;verdictPending=false;
    paint(msg);
  }
  function start(){
    if(GM_Get('mrb_obay_bullets_enabled',false)){paint('Stop eerst Obay Kogels inkopen.');return;}
    saveSettings();
    const c=readConfig();
    if(!configValid(c)){paint('Controleer prijs, veilingduur, aantal en minimaal te behouden voorraad.');return;}
    job={id:String(Date.now())+'-'+Math.random().toString(36).slice(2,8),config:{...c},done:0,fails:0,busyRetries:0,phase:'READY',player:infoSnapshot()?.player||'',startedAt:Date.now()};
    last={done:0,pack:c.pack,status:'Wacht op centrale beurt'};nextAt=0;lastPollAt=0;verdictExtra=null;verdictPending=false;
    if(!persist()){job=null;paint('Instellingen konden niet veilig worden opgeslagen; niet gestart.');return;}
    paint('Wacht op centrale beurt op Mijn Account');
    if(!onInfo()&&!blocked()&&!otherPageOwner()){
      try{unsafeWindow.mrbNavigate?.(INFO,{source:'obay-sell-start',yield:true});}catch(_){}
    }
    try{unsafeWindow.mrbUnifiedRunnableDispatcher?.dispatch?.();}catch(_){}
  }
  el('obsToggle').addEventListener('click',()=>job?finish('Handmatig gestopt · bestaande veiling blijft staan'):start());

  // Source: supplied Obay helper. Exact form controls, not arbitrary fields.
  function visible(e){return !!e&&e.isConnected&&!e.disabled&&e.offsetParent!==null&&e.getAttribute('aria-disabled')!=='true';}
  function controls(c){
    if(!onAdd())return null;
    const r=root();if(!r)return null;
    const price=r.querySelector('#obay-minbid-input');
    const pack=r.querySelector('input[type="radio"][name="obay_bodyguards"][value="'+c.pack+'"]');
    const anon=r.querySelector('input[type="radio"][name="anon"][value="'+(c.anon?'1':'0')+'"]');
    const hours=r.querySelector('select[name="hours"]'),minutes=r.querySelector('select[name="minutes"]');
    if(![price,pack,anon,hours,minutes].every(visible))return null;
    const form=price.form||price.closest('form');
    if(form&&[pack,anon,hours,minutes].some(e=>e.form&&e.form!==form))return null;
    return {r,price,pack,anon,hours,minutes,form};
  }
  function obs(o,k){try{return typeof o?.[k]==='function'?o[k]():o?.[k];}catch(_){return undefined;}}
  function setObs(o,k,v){try{if(typeof o?.[k]==='function'){const old=o[k]();o[k](typeof old==='number'?Number(v):String(v));}}catch(_){}}
  function model(){
    try{const m=unsafeWindow.omerta?.modules?.Obay?.add,form=obs(m,'form'),bids=obs(m,'bids');return {form,bids,meta:obs(form,'metadata')};}
    catch(_){return {};}
  }
  function setValue(e,v){
    if(!visible(e))return false;
    const target=String(v);
    if(e.value!==target){e.value=target;e.dispatchEvent(new Event('input',{bubbles:true}));if(e.isConnected)e.dispatchEvent(new Event('change',{bubbles:true}));}
    return e.isConnected&&e.value===target;
  }
  function setRadio(e){
    if(!visible(e))return false;
    if(!e.checked)e.click();
    if(e.isConnected&&!e.checked){e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));}
    return e.isConnected&&e.checked===true;
  }
  function sliderBounds(r){
    const range=r.querySelector('#obay_start_bid_range');
    const slider=r.querySelector('#obay_start_bid');
    const out={min:50000,max:10000000};
    if(range){
      const min=Number(range.getAttribute('min')),max=Number(range.getAttribute('max'));
      if(min>0&&max>=min)return {min,max};
    }
    try{
      const jq=unsafeWindow.jQuery||unsafeWindow.$;
      if(slider&&jq&&typeof jq(slider).slider==='function'){
        const min=Number(jq(slider).slider('option','min')),max=Number(jq(slider).slider('option','max'));
        if(min>0&&max>=min)return {min,max};
      }
    }catch(_){}
    return out;
  }
  function fillTime(f,c){
    // Setting time may rerender the form. Reacquire fields on the next pulse.
    const m=model();setObs(m.form,'hours',0);setObs(m.form,'minutes',c.minutes);
    setValue(f.hours,0);setValue(f.minutes,c.minutes);
  }
  function fillFields(f,c){
    if(!setRadio(f.pack)||!setRadio(f.anon))return false;
    const m=model();setObs(m.meta,'bullets',c.pack);setObs(m.form,'anon',c.anon?1:0);
    setObs(m.form,'minbid',c.price);setObs(m.bids,'minbid',c.price);
    try{if(typeof unsafeWindow.obObayApplyMin==='function')unsafeWindow.obObayApplyMin(c.price,true);}catch(_){}
    try{const jq=unsafeWindow.jQuery||unsafeWindow.$,sl=f.r.querySelector('#obay_start_bid');if(sl&&jq&&typeof jq(sl).slider==='function')jq(sl).slider('value',c.price);}catch(_){}
    const live=controls(c);if(!live)return false;
    const range=live.r.querySelector('#obay_start_bid_range');
    if(range&&visible(range))setValue(range,c.price);
    setValue(live.price,c.price);
    return true;
  }
  function verify(c){
    const f=controls(c);
    if(!f||!f.pack.checked||!f.anon.checked||String(f.hours.value)!=='0'||String(f.minutes.value)!==String(c.minutes)||parseAmount(f.price.value)!==c.price||f.price.validity?.valid===false)return null;
    const m=model();
    const expectations=[[m.meta,'bullets',c.pack],[m.form,'anon',c.anon?1:0],[m.form,'hours',0],[m.form,'minutes',c.minutes]];
    for(const [obj,key,want] of expectations){
      let value=obs(obj,key);
      if(value===undefined||value===null||value==='')continue;
      if(key==='anon'&&typeof value==='boolean')value=value?1:0;
      if(String(value)!==String(want))return null;
    }
    for(const obj of [m.form,m.bids]){
      const raw=obs(obj,'minbid');if(raw===undefined||raw===null||raw==='')continue;
      const n=parseAmount(raw);if(n!==null&&n>0&&n!==c.price)return null;
    }
    return f;
  }
  function buttonText(e){return fold(e?.value||e?.textContent||'');}
  function submitButton(f){
    const scope=f.form||f.r;
    const found=[...scope.querySelectorAll('button,input[type="submit"],input[type="button"]')].filter(e=>
      visible(e)&&/^(doorgaan|verder|continue|next|continuar|seguinte|avancar)$/.test(buttonText(e)));
    return found.length===1?found[0]:null;
  }

  // Read-only, fresh notification snapshot before submit. No direct writes
  // to the game, no separate polling loop and no mail-page navigation.
  function messageList(m){
    if(!m||(!Array.isArray(m.alert)&&!Array.isArray(m.inbox)))return null;
    return [...(Array.isArray(m.alert)?m.alert:[]),...(Array.isArray(m.inbox)?m.inbox:[])];
  }
  function msgID(m){const s=String(m?.id??'');return /^\d+$/.test(s)&&Number.isSafeInteger(Number(s))?Number(s):null;}
  function liveMessages(){try{return messageList(unsafeWindow.omerta?.services?.account?.data?.messages)||[];}catch(_){return [];}}
  async function fetchMessages(){
    const res=await fetch('/?module=Services.Account',{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}});
    if(!res.ok){
      if(res.status===403)try{unsafeWindow.mrbServerBackoff?.trip?.('Obay verkoop: HTTP 403 bij meldingen',120000);}catch(_){}
      throw Error('HTTP '+res.status);
    }
    const data=await res.json(),list=messageList(data?.data?.messages||data?.messages);
    if(!list)throw Error('Geen geldige meldingen');
    return list;
  }
  function msgText(m){return norm((m?.sbj||m?.subject||'')+' '+(m?.msg||m?.message||'')).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();}
  function busyMessage(text){
    const t=fold(text);
    return /(?:obay|o\s?bay)/.test(t)&&/(?:maar\s+(?:een|1)\s+pak|(?:een|1)\s+pak\s+kogels\s+per\s+keer|only\s+one\s+pack|only\s+1\s+pack|apenas\s+um\s+pacote|so\s+um\s+pacote)/.test(t);
  }
  function judge(m,allowOutcome){
    const text=fold(msgText(m)),subject=fold(m?.sbj||m?.subject||'').replace(/[.!?]+$/,'');
    if(busyMessage(text))return 'busy';
    if(!allowOutcome||!/\bobay\b/.test(text))return '';
    // A placed/created auction is not a sold auction. Match the source's
    // final result titles, or explicit bullets sold/not sold messages.
    if(/(?:niet verkocht|not sold|nao (?:foi )?vendido|nao vendid[oa])/.test(text)&&
       (/^obay\s*[:\-]?\s*(?:voorwerp niet verkocht|item not sold|artigo nao vendido|objeto nao vendido)/.test(subject)||/kogels|bullets|balas/.test(text)))return 'unsold';
    if(/(?:niet verkocht|not sold|nao (?:foi )?vendido)/.test(text))return '';
    if(/^obay\s*[:\-]?\s*(?:veiling succesvol|auction successful|leilao bem sucedido|leilao bem-sucedido)$/.test(subject)){
      if(/\b(?:bodyguard|guardacostas|guarda-costas|weapon|wapen|arma|car|auto|carro)\b/.test(text)&&!/kogels|bullets|balas/.test(text))return '';
      if(/(?:veiling (?:is )?(?:geplaatst|aangemaakt)|auction (?:has been |was )?(?:created|listed|placed)|leilao (?:foi )?(?:criado|colocado))/.test(text)&&!/(?:\bverkocht\b|\bsold\b|\bvendid[oa]s?\b)/.test(text))return '';
      return 'sold';
    }
    if(/kogels|bullets|balas/.test(text)&&/(?:\bverkocht\b|\bsold\b|\bvendid[oa]s?\b)/.test(text)&&!/(?:gekocht|bought|comprad[oa])/.test(text))return 'sold';
    return '';
  }
  function beginBaseline(){
    baselinePending=true;baseResult=null;baseError=false;
    const token=++fetchEpoch,jobID=job.id;
    fetchMessages().then(list=>{
      if(!job||job.id!==jobID||token!==fetchEpoch||stage!=='BASELINE')return;
      const combined=[...list,...liveMessages()];
      const ids=combined.map(msgID).filter(x=>x!==null);
      if(combined.length&&!ids.length){baseError=true;}else baseResult=ids.length?Math.max(...ids):0;
      baselinePending=false;
    }).catch(()=>{if(job&&job.id===jobID&&token===fetchEpoch){baseError=true;baselinePending=false;}});
  }
  function newVerdict(extra,now){
    const all=[...liveMessages(),...(extra||[])];
    all.sort((a,b)=>(msgID(a)||0)-(msgID(b)||0));
    const allow=job.phase==='WAIT_EXISTING'||now>=job.expectedEnd-5000;
    const early=new Set(job.earlyIds||[]);
    let dirty=false;
    for(const m of all){
      const id=msgID(m);if(id===null||id<=job.base||early.has(id))continue;
      const verdict=judge(m,true);
      if(verdict==='busy'&&job.phase==='WAIT_RESULT'&&now-job.submittedAt<=90000)return {kind:'busy',id};
      if(verdict!=='sold'&&verdict!=='unsold')continue;
      // Do not mistake a placement acknowledgement for a result later.
      if(!allow){early.add(id);dirty=true;continue;}
      if(dirty){job.earlyIds=[...early];persist();}
      return {kind:verdict,id};
    }
    if(dirty){job.earlyIds=[...early];persist();}
    return null;
  }
  function waitingExisting(id){
    if(!job)return;
    if(++job.busyRetries>2){finish('Er staat al een pakket op Obay; gestopt na herhaalde blokkade.');return;}
    job.phase='WAIT_EXISTING';job.earlyIds=[];if(Number.isSafeInteger(id))job.base=Math.max(job.base,id);
    job.expectedEnd=Date.now();job.waitUntil=Date.now()+job.config.minutes*60000+WAIT_MARGIN;
    job.earlyFetched=false;job.midFetched=false;job.finalFetched=false;job.finalUntil=0;persist();
    release(true);paint('Er staat al een pakket online; wacht passief, telt niet mee.');
  }
  function requeue(msg){
    job.phase='READY';job.earlyIds=[];job.base=0;job.submittedAt=0;job.earlyFetched=false;job.midFetched=false;job.finalFetched=false;job.finalUntil=0;
    nextAt=Date.now()+1500;verdictExtra=null;verdictPending=false;
    if(!persist()){finish('Voortgang niet veilig opgeslagen; gestopt.');return;}
    paint(msg);
  }
  function acceptVerdict(v){
    if(v.kind==='busy'){waitingExisting(v.id);return;}
    if(job.phase==='WAIT_EXISTING'){job.busyRetries=0;requeue('Bestaande veiling afgelopen; eigen reeks kan starten.');return;}
    if(v.kind==='sold'){
      job.done++;job.fails=0;job.busyRetries=0;
      if(job.config.mode==='count'&&job.done>=job.config.count){finish('Gewenst aantal pakketten verkocht.');return;}
      requeue('Verkoop bevestigd; volgende pakket met dezelfde instellingen.');return;
    }
    job.fails++;
    if(!job.config.retry||job.fails>MAX_FAILS){finish('Pakket niet verkocht; verkoopreeks gestopt.');return;}
    requeue('Niet verkocht; zelfde pakket en prijs opnieuw aanbieden ('+job.fails+'/'+MAX_FAILS+').');
  }
  function fetchVerdict(){
    if(verdictPending||!job)return;
    verdictPending=true;const id=job.id,submitted=job.submittedAt,phase=job.phase;
    fetchMessages().then(list=>{
      if(job&&job.id===id&&job.submittedAt===submitted&&job.phase===phase)verdictExtra=list;
    }).catch(()=>{}).finally(()=>{if(job&&job.id===id&&job.submittedAt===submitted&&job.phase===phase)verdictPending=false;});
  }
  function waitPulse(now){
    if(!job||!['WAIT_RESULT','WAIT_EXISTING'].includes(job.phase)||now-lastPollAt<3000)return;
    lastPollAt=now;
    const snap=infoSnapshot();
    // Never use another account's mail. Wait until the dispatcher naturally
    // gets back to My Account; do not navigate just to read an outcome.
    if(!snap)return;
    if(!samePlayer(snap)){finish('Ander account gedetecteerd; verkoopreeks gestopt.',false);return;}
    stock=snap.bullets;
    const verdict=newVerdict(verdictExtra,now);
    if(verdict){acceptVerdict(verdict);return;}
    if(now>=job.waitUntil){
      if(!job.finalFetched){job.finalFetched=true;job.finalUntil=now+15000;persist();fetchVerdict();return;}
      if(now>=job.finalUntil){finish('Geen bevestigde veilinguitslag; controleer Obay handmatig.',false);return;}
    }else if(job.phase==='WAIT_RESULT'&&!job.earlyFetched&&now>=job.submittedAt+10000&&now<job.expectedEnd-5000){
      job.earlyFetched=true;persist();fetchVerdict();
    }else if(!job.midFetched&&now>=job.expectedEnd+5000){
      job.midFetched=true;persist();fetchVerdict();
    }
    const left=Math.max(0,Math.ceil((job.waitUntil-now)/60000));
    paint((job.phase==='WAIT_EXISTING'?'Wacht op bestaande veiling':'Wacht op verkoopmelding')+' · max. '+left+' min');
  }

  function scopedDialog(){
    const d=document.querySelector('.jqi');
    if(!visible(d))return null;
    const t=norm(d.querySelector('.jqimessage,.jqistate')?.textContent||'');
    return t?{d,t}:null;
  }
  function ownConfirmation(t){
    const s=fold(t);
    return /\b(obay|veiling|auction|leilao|kogels|bullets|balas)\b/.test(s)&&
      /(?:plaats|aanbied|verkop|sell|list|create|place|vender|colocar|criar|confirm|bevestig)/.test(s)&&
      /(?:\?|zeker|sure|confirm|bevestig|certeza|confirma)/.test(s)&&
      !/(?:error|fout|erro|failed|niet genoeg|not enough|insuficiente)/.test(s)&&!busyMessage(s);
  }
  function scopedClick(btn){
    // Only approve a native confirmation that explicitly concerns the auction
    // being submitted. Never patch confirmAction or accept an unrelated dialog.
    const w=unsafeWindow,original=w.confirm;
    let wrapped=false;
    try{
      if(typeof original==='function'){
        w.confirm=function(msg){return ownConfirmation(msg)?true:original.call(w,msg);};wrapped=true;
      }
      btn.click();
    }finally{if(wrapped)try{w.confirm=original;}catch(_){}}
  }
  function submit(now){
    const f=verify(job.config),btn=f&&submitButton(f);
    if(!f||!btn||blocked()||otherPageOwner()||!onAdd()||baseResult===null){finish('Formulier niet meer volledig bevestigd; niets geplaatst.');return;}
    // Commit the wait state BEFORE the single click; reload can never repeat it.
    job.phase='WAIT_RESULT';job.earlyIds=[];job.base=baseResult;job.submittedAt=now;
    job.expectedEnd=now+job.config.minutes*60000;job.waitUntil=job.expectedEnd+WAIT_MARGIN;
    job.earlyFetched=false;job.midFetched=false;job.finalFetched=false;job.finalUntil=0;
    if(!persist()){finish('Wachtstatus niet veilig opgeslagen; niets geplaatst.');return;}
    stage='SUBMIT';stageAt=now;deadline=now+8000;confirmClicked=false;verdictExtra=null;verdictPending=false;
    paint('Veiling verzonden; controleer reactie van het spel.');
    try{scopedClick(btn);}catch(_){release(true);paint('Klikstatus onzeker; wacht passief op uitslag, geen herhaling.');}
  }
  function placementPulse(now){
    if(!job||!stage)return;
    if(blocked()||otherPageOwner()){
      release(false);
      if(job.phase==='READY'){nextAt=now+5000;paint('Plaatsing onderbroken; wacht op vrije planner.');}
      else paint('Wacht op veilinguitslag; plaatsing niet herhaald.');
      return;
    }
    if(now>=deadline){
      if(job.phase==='WAIT_RESULT'){release(true);paint('Wacht passief op veilinguitslag.');}
      else finish('Veilingformulier niet tijdig bevestigd; niets geplaatst.');
      return;
    }
    if(stage==='SUBMIT'){
      const d=scopedDialog();
      if(d&&onAnyObay()){
        if(busyMessage(d.t)){
          const ok=[...d.d.querySelectorAll('button,input[type="button"],input[type="submit"]')].filter(e=>visible(e)&&/^(ok|okay|oke|sluiten|close|fechar)$/.test(buttonText(e)));
          if(ok.length===1)try{ok[0].click();}catch(_){}
          waitingExisting(null);return;
        }
        if(!confirmClicked&&ownConfirmation(d.t)){
          const yes=[...d.d.querySelectorAll('button,input[type="submit"],input[type="button"]')].filter(e=>visible(e)&&/^(ja|yes|sim|bevestig|confirm|confirmar|ok)$/.test(buttonText(e)));
          if(yes.length===1){confirmClicked=true;try{scopedClick(yes[0]);}catch(_){}return;}
        }else if(!ownConfirmation(d.t)){
          release(false);paint('Melding na veilingklik; wacht op uitslag. Controleer het venster zo nodig.');return;
        }
      }
      if(now-stageAt>=4000&&!d){release(true);paint('Wacht passief op veilinguitslag.');}
      return;
    }
    if(!onAdd())return; // exact route + exact DOM are both required
    const c=job.config,f=controls(c);
    if(!f)return;
    const bounds=sliderBounds(f.r);
    if(c.price<bounds.min||c.price>bounds.max){finish('Minimumprijs buiten toegestane grenzen '+money(bounds.min)+' – '+money(bounds.max)+'.');return;}
    if(stage==='OPEN'){
      fillTime(f,c);stage='TIME';stageAt=now;paint('Veilingduur ingesteld; wacht op formulier.');return;
    }
    if(stage==='TIME'&&now-stageAt>=600){
      fillFields(f,c);stage='VERIFY';stageAt=now;return;
    }
    if(stage==='VERIFY'&&now-stageAt>=600){
      const verified=verify(c);
      if(!verified){
        if(++formRetries>4){finish('Aantal, prijs, anonimiteit of duur niet bevestigd; niets geplaatst.');return;}
        fillTime(f,c);stage='TIME';stageAt=now;return;
      }
      stage='BASELINE';stageAt=now;beginBaseline();paint('Formulier goed; verse meldingen vóór plaatsing ophalen.');return;
    }
    if(stage==='BASELINE'){
      if(baseError||now-stageAt>8000){finish('Verse meldingen niet beschikbaar; niets geplaatst.');return;}
      if(!baselinePending&&baseResult!==null)submit(now);
    }
  }
  function canWake(){
    if(!job||job.phase!=='READY'||stage||Date.now()<nextAt||blocked()||otherPageOwner())return false;
    const nav=unsafeWindow.mrbNavigationGate?.state?.();
    return !nav||Number(nav.activeUntil||0)<=Date.now();
  }
  function wake(){
    if(!canWake())return false;
    const snap=infoSnapshot();
    if(!snap){nextAt=Date.now()+5000;paint('Wacht op actuele kogelvoorraad op Mijn Account.');return false;}
    if(!samePlayer(snap)){finish('Ander account gedetecteerd; gestopt.',false);return false;}
    job.player=snap.player;stock=snap.bullets;
    const c=job.config;
    if(c.mode==='count'&&job.done>=c.count){finish('Gewenst aantal pakketten verkocht.',false);return false;}
    if(snap.bullets-c.pack<c.reserve){finish('Minimumvoorraad bereikt; geen volgend pakket.',false);return false;}
    if(!persist()){finish('Opdracht kon niet veilig worden opgeslagen.',false);return false;}
    stage='OPEN';stageAt=Date.now();deadline=stageAt+MAX_PLACEMENT_MS;formRetries=0;
    paint('Plaatsing: '+c.pack.toLocaleString('nl-NL')+' kogels voor '+money(c.price));
    if(unsafeWindow.mrbNavigate?.(ADD,{source:'obay-sell'})!==true){release(false);nextAt=Date.now()+5000;paint('Navigatie uitgesteld door centrale planner.');return false;}
    return true;
  }
  function pulse(){
    if(!job)return;
    const now=Date.now();
    if(stage){placementPulse(now);return;}
    if(blocked())return;
    if(job.phase==='READY'){
      if(GM_Get('mrb_obay_bullets_enabled',false))paint('Koopmodule actief; verkopen wachten.');
      return;
    }
    waitPulse(now);
  }
  unsafeWindow.mrbObaySeller=Object.freeze({
    version:'1.0-central',canWake,wake,pulse,active,stop:()=>finish('Extern gestopt'),
    state:()=>({running:!!job,active:active(),phase:stage||job?.phase||'OFF',config:job?{...job.config}:null,done:job?.done||last.done||0,stock,status})
  });
  paint();
})();

// =====================================================================
// TEST6 UNIFIED RUNNABLE DISPATCHER + DEADLINE PREEMPTION
// - Mijn Account blijft de bron van waarheid voor Nu/Now.
// - De laatst door de server bevestigde Crimes/Cars-deadlines lopen lokaal af.
// - Bereikt zo'n deadline 0 terwijl Race/Heist/Spot in een veilige WAIT-fase staat,
//   dan preempt de Unified Scheduler naar Mijn Account voor verse serverbevestiging.
// - Leider en Driver gebruiken exact dezelfde preemption-regels.
// =====================================================================
;(function installUnifiedRunnableDispatcherTest6(){
  const wakeAt = new Map();
  const WAKE_GAP = 1800;
  const PREEMPT_RETRY_MS = 700;
  let preemptPending = false;
  let preemptStartedAt = 0;
  let preemptReason = '';
  // TEST30C: GroupCrimes, Race en Obay krijgen round-robin een inspectiebeurt zodra CC vrij is.
  // 'group' omvat Heist + Spot. Obay is alleen runnable wanneer de Obay-module actief en due is.
  let groupLaneNext = 'group';

  // TEST7 diagnostiek: verandert GEEN moduleflow. Alleen beslissingen/stalls loggen.
  const DIAG_KEY='mrb_unified_diag_last_v1';
  const diagSeen=new Map();
  const runnableSince=new Map();
  const anomalyDone=new Set();
  const norm = v => String(v || '').replace(/\s+/g,' ').trim();
  function diagContext(){
    let cc={},spot={},heist={},race={};
    try{ cc=unsafeWindow.mrbV9CrimesCars?.state?.()||{}; }catch(_){}
    try{ spot=unsafeWindow.mrbSpotRaidCoreV3?.getState?.()||{}; }catch(_){}
    try{ heist=unsafeWindow.mrbHeistCoreControl?.getState?.()||{}; }catch(_){}
    try{ race=unsafeWindow.mrbModuleStateRegistry?.get?.('Race')||{}; }catch(_){}
    return {
      raceRole:String(GM_Get('race_role','leader')||'leader'),
      racePhase:String(race.phase||race.state||unsafeWindow.mrbRaceTransaction?.phase?.()||''),
      spotRole:String(spot.role||GM_Get('mrb_spot_complete_v1_role','leader')||'leader'),
      spotState:String(spot.state||''),
      heistRole:String(heist.role||GM_Get('mrb_heist_integrated_role','leader')||'leader'),
      heistPhase:String(heist.phase||''),
      ccBusy:!!cc.busy, ccCurrent:String(cc.current||''),
      route:String((location.pathname||'')+(location.search||'')+(location.hash||''))
    };
  }
  function diag(kind,detail={},key='',gap=1200){
    try{
      const now=Date.now();
      const sig=key||kind+'|'+JSON.stringify(detail);
      const last=diagSeen.get(sig)||0;
      if(now-last<gap)return;
      diagSeen.set(sig,now);
      unsafeWindow.mrbFlightRecorder?.add?.('UNIFIED_'+kind,{...diagContext(),...detail});
      try { unsafeWindow.mrbSchedulerTrace?.('UNIFIED_'+kind,{...detail,readyAgeMs:detail.module&&runnableSince.has(detail.module)?now-runnableSince.get(detail.module):null}); }catch(_){}
    }catch(_){}
  }
  function checkpoint(reason,detail={}){
    try{
      const payload={version:'6.0.0-test8',at:Date.now(),reason:String(reason||'anomaly'),detail:{...diagContext(),...detail},events:unsafeWindow.mrbFlightRecorder?.live?.().slice(-220)||[]};
      GM_Set(DIAG_KEY,JSON.stringify(payload));
      unsafeWindow.mrbFlightRecorder?.add?.('UNIFIED_CHECKPOINT',{reason,...diagContext(),...detail});
      console.warn('[MRB Unified TEST7] diagnostisch checkpoint:',reason,detail);
      return payload;
    }catch(_){return null;}
  }
  function watchRunnable(name,isDue,detail={}){
    const now=Date.now();
    if(!isDue){ runnableSince.delete(name); anomalyDone.delete(name); return; }
    if(!runnableSince.has(name)){ runnableSince.set(name,now); diag('RUNNABLE_SEEN',{module:name,...detail},'runnable:'+name,0); return; }
    const age=now-(runnableSince.get(name)||now);
    if(age>=20000&&!anomalyDone.has(name)){
      anomalyDone.add(name);
      checkpoint(name+'_runnable_stalled',{module:name,ageMs:age,...detail});
    }
  }
  const nowish = v => /^(?:Nu|Now|Ready)$/i.test(norm(v));
  function onInfo(){ return mrbPtHasAccountTimers(); }
  function readDispatcherTimers(){
    const out={crime:'',cars:'',race:'',heist:'',spot:''};
    const rows=Array.from(document.querySelectorAll('tr'));
    for(const row of rows){
      const cells=Array.from(row.querySelectorAll(':scope > th,:scope > td'));
      if(cells.length<2) continue;
      const label=norm(mrbPtLabel(cells[0]?.textContent||'')).replace(/[:?]+$/,'');
      const value=norm(mrbPtTime(cells[cells.length-1]?.textContent||cells[1]?.textContent||''));
      if(!out.crime && /^(?:Volgende\s+misdaadpoging|Next\s+crime)/i.test(label)) out.crime=value;
      else if(!out.cars && /^(?:Volgende\s+autojatpoging|Next\s+(?:car\s+(?:theft\s+)?attempt|gta(?:\s+attempt)?))\b/i.test(label)) out.cars=value;
      else if(!out.race && /^(?:Volgende\s+autorace|Next\s+.*race)/i.test(label)) out.race=value;
      else if(!out.heist && /^(?:Volgende\s+heist|Next\s+heist)/i.test(label)) out.heist=value;
      else if(!out.spot && /^(?:Volgende\s+spot\s+overval|Next\s+spot)/i.test(label)) out.spot=value;
    }
    return out;
  }
  function mayWake(key){
    const n=Date.now(), last=wakeAt.get(key)||0;
    if(n-last<WAKE_GAP) return false;
    wakeAt.set(key,n);
    return true;
  }
  function guardBlocked(){
    try { if(unsafeWindow.mrbSessionSafeMode?.active?.()) return true; } catch(_) {}
    try { if(unsafeWindow.mrbServerBackoff?.active?.()) return true; } catch(_) {}
    try { if(unsafeWindow.mrbManualControl?.isPaused?.()) return true; } catch(_) {}
    return false;
  }
  function raceYieldWatchdog(){
    if(!/races\.php/i.test(String(location.href||''))) return false;
    const phase=String(unsafeWindow.mrbRaceTransaction?.phase?.()||'').toUpperCase();
    // TEST27N: watchdog observeert alleen passieve wachtpagina's. Tijdens een
    // atomaire Leader-inspect/Start of Driver-open/Accept/Car mag hij nooit de
    // interne Race-state naar IDLE of WAITING herschrijven.
    try { if(unsafeWindow.mrbRaceTransaction?.active?.()===true) return false; } catch(_) {}
    const body=norm(mrbPtText(document.body?.innerText||''));
    const hasStart=!!Array.from(document.querySelectorAll('input[type="submit"],button')).find(b=>/^(?:Race!!!|Race|Start Race|Arranca!!!)$/i.test(norm(mrbPtLabel(b.value||b.textContent||''))));
    const leaderWaiting=!hasStart && /\b(?:Invited|Uitgenodigd|Waiting|Wachten)\b/i.test(body);
    const driverReady=/You're ready for the race|wait for the race to end|Je hebt een auto geselecteerd om mee te racen|Je bent klaar voor de race|wacht(?:en)? tot de race/i.test(body);
    if(!leaderWaiting && !driverReady) return false;
    try {
      const nextPhase=driverReady?'DRIVER_READY':'WAITING_DRIVER';
      unsafeWindow.mrbModuleStateRegistry?.set?.('Race',{phase:nextPhase,state:nextPhase,detail:'TEST27N passieve Race-wachtstatus',updatedAt:Date.now(),running:!!GM_Get('race_scriptAan',false)});
      unsafeWindow.mrbGroupTransaction?.release?.('race','race passive watchdog '+nextPhase.toLowerCase());
    } catch(_) {}
    diag('RACE_YIELD',{driverReady,leaderWaiting,phase},'race-yield:'+driverReady,2500);
    return true;
  }
  function atomicFlowBlocksPreempt(){
    try { if(unsafeWindow.mrbObaySeller?.active?.()) return 'obay-sell-atomic'; } catch(_) {}
    try { if (unsafeWindow.mrbSlotsOwnsPage?.()) return 'slots-active'; } catch(_) {}
    // Race: alleen echte atomaire transactiefasen blokkeren. WAITING_DRIVER/DRIVER_READY
    // zijn in TEST6 expliciet yield-fasen en geven de pagina vrij.
    try { if(unsafeWindow.mrbRaceTransaction?.active?.()===true) return 'race-atomic'; } catch(_) {}

    // Spot: alleen niet-wachtende fases op een Spot/GroupCrimes-pagina beschermen.
    try {
      const s=unsafeWindow.mrbSpotRaidCoreV3?.getState?.();
      const state=String(s?.state||'').toUpperCase();
      const spotPage=/module=(?:GroupCrimes|Spots)|groupcrimes|spots/i.test(String(location.href||''));
      const safe=/(?:^|_)(?:WAIT|IDLE|COOLDOWN|READY|PASSIVE|LOCAL_COOLDOWN|DRIVER_WAIT|LEADER_WAIT|WAIT_START_BACKGROUND)/.test(state);
      if(s?.enabled && spotPage && state && !safe) return `spot-atomic:${state}`;
    } catch(_) {}

    // Heist idem. RESULT/WAIT is veilig; create/accept/start/travel blijft atomair.
    try {
      const h=unsafeWindow.mrbHeistCoreControl?.getState?.();
      const phase=String(h?.phase||'').toUpperCase();
      const heistPage=/module=(?:GroupCrimes|Heist)|groupcrimes|heist/i.test(String(location.href||''));
      const safe=/(?:WAIT|IDLE|COOLDOWN|READY|PASSIVE|RESULT)/.test(phase);
      if(h?.enabled && heistPage && phase && !safe) return `heist-atomic:${phase}`;
    } catch(_) {}
    return '';
  }
  // TEST13: centrale Idle Home Watchdog. Mijn Account is het rustpunt van de scheduler.
  // Alleen bij echte inactiviteit; nooit midden in een atomaire moduleactie of handmatige bediening.
  const IDLE_HOME_MS = 120000;
  const IDLE_HOME_CHECK_MS = 5000;
  let idleHomeLastActiveAt = Date.now();
  let idleHomePendingUntil = 0;
  function idleHomeTouch(reason='activity'){
    idleHomeLastActiveAt = Date.now();
    if (onInfo()) idleHomePendingUntil = 0;
  }
  function idleHomeTrustedActivity(ev){
    if (!ev?.isTrusted) return;
    try { if (ev.target?.closest?.('#mrbGoldMenu,#geneoSuperMenu,#mrbManualPauseControl')) return; } catch(_) {}
    idleHomeTouch('user');
  }
  ['pointerdown','click','change','keydown','input'].forEach(type=>document.addEventListener(type,idleHomeTrustedActivity,true));
  window.addEventListener('hashchange',()=>idleHomeTouch('hashchange'),true);
  window.addEventListener('popstate',()=>idleHomeTouch('popstate'),true);

  function idleHomeBusyReason(){
    try { if (GM_Get('slots_auto_on',false) === true) return 'slots-active'; } catch(_) {}
    try { if (unsafeWindow.mrbSessionSafeMode?.active?.()) return 'session-safe-mode'; } catch(_) {}
    try { if (unsafeWindow.mrbServerBackoff?.active?.()) return 'server-backoff'; } catch(_) {}
    try { if (unsafeWindow.mrbManualControl?.isPaused?.()) return 'manual-control'; } catch(_) {}
    const atomic=atomicFlowBlocksPreempt();
    if (atomic) return atomic;
    try {
      const cc=unsafeWindow.mrbV9CrimesCars?.state?.();
      if (cc?.busy || cc?.confirmPendingKind || cc?.forcedRetryKind) return 'crimes-cars-active';
    } catch(_) {}
    return '';
  }
  function idleHomeWatchdog(){
    if (onInfo()){ idleHomeTouch('on-info'); return false; }
    if (mrbContinuousPageActivity()) { idleHomeTouch('continuous-enteren-slots'); return false; }
    const blocker=idleHomeBusyReason();
    if (blocker){ idleHomeTouch(blocker); return false; }
    const now=Date.now();
    if (now-idleHomeLastActiveAt < IDLE_HOME_MS) return false;
    if (now < idleHomePendingUntil) return false;
    idleHomePendingUntil=now+12000;
    const href=String(location.href||'');
    diag('IDLE_HOME_RETURN',{idleMs:now-idleHomeLastActiveAt,href},'idle-home-return',5000);
    try { unsafeWindow.mrbFlightRecorder?.add?.('IDLE_HOME_RETURN',{idleMs:now-idleHomeLastActiveAt,href}); } catch(_) {}
    let ok=false;
    try { ok=unsafeWindow.mrbNavigate?.('/information.php',{source:'unified-idle-home',yield:true})===true; } catch(_) {}
    if(!ok){
      idleHomePendingUntil=now+15000;
      diag('IDLE_HOME_NAV_DEFER',{href},'idle-home-defer',5000);
      return false;
    }
    idleHomeLastActiveAt=now;
    return true;
  }

  function ccDeadlineState(){
    try {
      const cc=unsafeWindow.mrbV9CrimesCars;
      const st=cc?.state?.();
      if(!st?.running) return null;
      const now=Date.now();
      const crimeDue=!!st.doCrimes && Number(st.crimesNext||0)>0 && Number(st.crimesNext||0)<=now;
      const carsDue=!!st.doCars && Number(st.carsNext||0)>0 && Number(st.carsNext||0)<=now;
      return {cc,st,crimeDue,carsDue,due:crimeDue||carsDue};
    } catch(_) { return null; }
  }
  function requestInfoPreempt(reason){
    if(onInfo()) return true;
    if(preemptPending && Date.now()-preemptStartedAt < PREEMPT_RETRY_MS) return false;
    const blocker=atomicFlowBlocksPreempt();
    if(blocker){
      diag('PREEMPT_BLOCKED',{reason,blocker},'preempt-blocked:'+blocker,2500);
      if(preemptStartedAt&&Date.now()-preemptStartedAt>=15000&&!anomalyDone.has('preempt-blocked')){
        anomalyDone.add('preempt-blocked');
        checkpoint('cc_preempt_blocked_too_long',{reason,blocker,ageMs:Date.now()-preemptStartedAt});
      }
      return false;
    }
    raceYieldWatchdog();
    preemptPending=true;
    preemptStartedAt=Date.now();
    preemptReason=reason;
    diag('PREEMPT_REQUEST',{reason},'preempt-request:'+reason,1200);
    let ok=false;
    try { ok=unsafeWindow.mrbNavigate?.('/information.php',{source:'unified-cc-preempt',yield:true,force:true,sameRouteRecovery:/information\.php/i.test(String(location.href||''))&&!onInfo()})===true; } catch(_) {}
    if(ok){
      diag('PREEMPT_NAV_OK',{reason},'preempt-ok:'+reason,1200);
      try { console.log(`[MRB Unified TEST6] Crimes/Cars preempt -> Mijn Account | ${reason}`); } catch(_) {}
    } else {
      diag('PREEMPT_NAV_FAIL',{reason},'preempt-fail:'+reason,1200);
    }
    return ok;
  }
  function preemptDueCrimesCars(){
    if(guardBlocked() || unsafeWindow.mrbObaySeller?.active?.()) return false;
    const x=ccDeadlineState();
    if(!x?.due) return false;
    if(x.st.busy || x.st.confirmPendingKind || x.st.forcedRetryKind) return false;

    // Staat Mijn Account al open, dan meteen verse serverstatus lezen en uitvoeren.
    if(onInfo()){
      preemptPending=false;
      try { x.cc?.resyncFromInfo?.(); } catch(_) {}
      const fresh=x.cc?.state?.();
      const serverReady=!!fresh?.running && ((!!fresh.doCrimes && !!fresh.crimesServerReady) || (!!fresh.doCars && !!fresh.carsServerReady));
      if(serverReady && mayWake('cc-preempt')){
        diag('CC_SERVER_CONFIRMED_WAKE',{crime:!!fresh?.crimesServerReady,cars:!!fresh?.carsServerReady},'cc-server-wake',1000);
        try { console.log('[MRB Unified TEST6] Crimes/Cars serverbevestigd -> direct uitvoeren'); } catch(_) {}
        x.cc?.wake?.();
        return true;
      }
      diag('CC_SERVER_NOT_READY',{crime:!!fresh?.crimesServerReady,cars:!!fresh?.carsServerReady},'cc-not-ready',2500);
      return false;
    }

    // Deadline is lokaal verstreken, maar execute-permission komt pas na de verse
    // Mijn Account-metingen. Hierdoor preempten we snel zonder blind te klikken.
    const reason=`${x.crimeDue?'crime':''}${x.crimeDue&&x.carsDue?'+':''}${x.carsDue?'cars':''} deadline bereikt`;
    return requestInfoPreempt(reason);
  }
  function dispatchInfo(){
    if(!onInfo() || guardBlocked() || unsafeWindow.mrbObaySeller?.active?.()) return;
    preemptPending=false;

    const timers=readDispatcherTimers();
    const crimeRaw=timers.crime, carsRaw=timers.cars, raceRaw=timers.race, heistRaw=timers.heist, spotRaw=timers.spot;

    let ccDiagState={};
    try{ ccDiagState=unsafeWindow.mrbV9CrimesCars?.state?.()||{}; }catch(_){}
    watchRunnable('crimes', nowish(crimeRaw)&&!!ccDiagState.running&&!!ccDiagState.doCrimes, {timer:crimeRaw});
    watchRunnable('cars', nowish(carsRaw)&&!!ccDiagState.running&&!!ccDiagState.doCars, {timer:carsRaw});
    watchRunnable('race', nowish(raceRaw)&&!!GM_Get('race_scriptAan',false), {timer:raceRaw});
    let heistCanWake=true;
    try{heistCanWake=unsafeWindow.mrbHeistCoreControl?.canWake?.()!==false;}catch(_){}
    watchRunnable('heist', nowish(heistRaw)&&!!GM_Get('mrb_heist_integrated_enabled',false)&&heistCanWake, {timer:heistRaw});
    let spotCtlState={};
    try{ spotCtlState=unsafeWindow.mrbSpotRaidCoreV3?.getState?.()||{}; }catch(_){}
    const spotSecondPassPending = !!spotCtlState.secondPassFresh || (
      Number(spotCtlState.startCount||0)===1 && !!String(spotCtlState.secondPass||'') &&
      Number(spotCtlState.startClickedAt||0)>0 && Date.now()-Number(spotCtlState.startClickedAt||0)<=120000
    );
    watchRunnable('spot', (nowish(spotRaw)||spotSecondPassPending)&&!!GM_Get('mrb_spot_complete_v1_enabled',false), {timer:spotRaw,secondPass:spotSecondPassPending});

    // 1) Crimes/Cars absoluut eerst en altijd opnieuw serverbevestigd op Mijn Account.
    try {
      const cc=unsafeWindow.mrbV9CrimesCars;
      cc?.resyncFromInfo?.();
      const st=cc?.state?.();
      const now=Date.now();
      const crReady=!!st?.doCrimes && !!st?.crimesServerReady && (now-Number(st?.crimesServerSyncAt||0) <= 30_000);
      const caReady=!!st?.doCars && !!st?.carsServerReady && (now-Number(st?.carsServerSyncAt||0) <= 30_000);
      // TEST27: alleen echte server-ready CC of een werkelijk lopende actie mag
      // de groepsmodules blokkeren. Een confirmPending op zichzelf is achtergrondwerk.
      const ccDue=!!st?.running && (crReady || caReady || !!st.busy || !!st.forcedRetryKind);
      if(ccDue){ if(mayWake('cc')){ diag('CC_WAKE',{crimeTimer:crimeRaw,carsTimer:carsRaw,crReady,caReady},'cc-wake',1000); cc?.wake?.(); } return; }
    } catch(e){ console.warn('[MRB Unified TEST8] CC dispatch',e); }

    // 2) TEST30B: alleen een ATOMAIRE groepsactie mag ownership vasthouden.
    // Wachten op partner/server is passief en mag de centrale ronde nooit gijzelen.
    let groupOwner='';
    try { groupOwner=String(unsafeWindow.mrbGroupTransaction?.owner?.()||''); } catch(_) {}
    if(groupOwner){
      let atomic=true, phase='';
      try{
        if(groupOwner==='race'){
          phase=String(unsafeWindow.mrbRaceTransaction?.phase?.()||'').toUpperCase();
          atomic=!!unsafeWindow.mrbRaceTransaction?.active?.();
        } else if(groupOwner==='spot'){
          phase=String(unsafeWindow.mrbSpotRaidCoreV3?.getState?.()?.state||'').toUpperCase();
          atomic=!/^(?:IDLE|COOLDOWN|COMPLETE|COMPLETE_COOLDOWN|DRIVER_COOLDOWN|LOCAL_COOLDOWN|DRIVER_LOCAL_COOLDOWN|DRIVER_WAIT_LEADER|DRIVER_WAIT_SERVER|DRIVER_PASSIVE_READY|DRIVER_WAIT_CENTRAL_WAKE|DRIVER_PASSIVE_GROUP|DRIVER_WAIT_INVITE|DRIVER_RECHECK_INVITE)$/.test(phase);
        } else if(groupOwner==='heist'){
          phase=String(unsafeWindow.mrbHeistCoreControl?.getState?.()?.phase||'').toLowerCase();
          atomic=!/^(?:idle|cooldown|check_timer|wait_timer|waiting|wait_race)$/.test(phase);
        }
      }catch(_){}
      if(!atomic){
        try{ unsafeWindow.mrbGroupTransaction?.release?.(groupOwner,`TEST30B passieve owner vrij: ${phase||'wait'}`); }catch(_){}
        diag('GROUP_OWNER_PASSIVE_RELEASE',{owner:groupOwner,phase},'group-passive-release:'+groupOwner,1000);
        groupOwner='';
      } else {
        diag('GROUP_OWNER_HOLD',{owner:groupOwner,phase,raceTimer:raceRaw,heistTimer:heistRaw,spotTimer:spotRaw},'group-owner:'+groupOwner,1800);
        return;
      }
    }

    const tryRaceLane=()=>{
      if(!(nowish(raceRaw) && GM_Get('race_scriptAan',false))) return false;
      try {
        if(mayWake('race') && unsafeWindow.mrbGroupTransaction?.acquire?.('race','WAKE_PENDING')){
          diag('RACE_WAKE',{timer:raceRaw,lane:'race'},'race-wake',900);
          const wake=unsafeWindow.mrbRacePriorityWake;
          if(typeof wake!=='function'){
            unsafeWindow.mrbGroupTransaction?.release?.('race','Race wake ontbreekt');
            return false;
          }
          const accepted=wake('unified-dispatcher-roundrobin');
          if(accepted!==true){
            unsafeWindow.mrbGroupTransaction?.release?.('race','Race wake geweigerd');
            return false;
          }
          groupLaneNext='obay';
          return true;
        }
      } catch(_) {}
      return false;
    };

    const tryGroupLane=()=>{
      // Heist en Spot delen dezelfde GroupCrimes-beurt. Hooguit één wake per ronde.
      if(nowish(heistRaw) && GM_Get('mrb_heist_integrated_enabled',false)){
        try {
          const ctl=unsafeWindow.mrbHeistCoreControl;
          const hs=ctl?.getState?.()||{};
          const canWake=ctl?.canWake?.()!==false;
          if(canWake && mayWake('heist')){
            let accepted=false;
            if(String(hs.role||'').toLowerCase()==='driver'){
              diag('HEIST_DRIVER_PROBE_WAKE',{timer:heistRaw,lane:'group'},'heist-driver-probe-wake',900);
              accepted=ctl?.wake?.()!==false;
            } else if(unsafeWindow.mrbGroupTransaction?.acquire?.('heist','WAKE_PENDING')){
              diag('HEIST_WAKE',{timer:heistRaw,lane:'group'},'heist-wake',900);
              accepted=ctl?.wake?.()!==false;
              if(!accepted) unsafeWindow.mrbGroupTransaction?.release?.('heist','heist wake geweigerd');
            }
            if(accepted){ groupLaneNext='race'; return true; }
          }
        } catch(_) {}
      }
      if((nowish(spotRaw) || spotSecondPassPending) && GM_Get('mrb_spot_complete_v1_enabled',false)){
        try {
          const ctl=unsafeWindow.mrbSpotRaidCoreV3;
          const ss=ctl?.getState?.()||{};
          let accepted=false;
          if(String(ss.role||'').toLowerCase()==='driver'){
            if(mayWake('spot')){
              diag('SPOT_DRIVER_PROBE_WAKE',{timer:spotRaw,lane:'group'},'spot-driver-probe-wake',900);
              accepted=ctl?.wake?.()!==false;
            }
          } else if(mayWake('spot') && unsafeWindow.mrbGroupTransaction?.acquire?.('spot','WAKE_PENDING')){
            diag('SPOT_WAKE',{timer:spotRaw,lane:'group',secondPass:spotSecondPassPending},'spot-wake',900);
            accepted=ctl?.wake?.()!==false;
            if(!accepted) unsafeWindow.mrbGroupTransaction?.release?.('spot','spot wake geweigerd');
          }
          if(accepted){ groupLaneNext='race'; return true; }
        } catch(_) {}
      }
      return false;
    };

    const tryObayLane=()=>{
      try {
        const seller=unsafeWindow.mrbObaySeller;
        if(seller?.canWake?.() && mayWake('obay-sell') && seller.wake()===true){
          groupLaneNext='group'; return true;
        }
      } catch(_) {}
      try {
        const ctl=unsafeWindow.mrbObayBullets;
        if(!ctl?.canWake?.()) return false;
        if(!mayWake('obay')) return false;
        diag('OBAY_WAKE',{lane:'obay'},'obay-wake',900);
        const accepted=ctl.wake('unified-dispatcher-roundrobin')===true;
        if(accepted){ groupLaneNext='group'; return true; }
      } catch(_) {}
      return false;
    };

    // 3) Synchrone ronde: GroupCrimes -> Race -> Obay. Is de geplande lane niet
    // runnable, dan mogen de andere lanes direct door zodat niets stilvalt.
    if(groupLaneNext==='group'){
      if(tryGroupLane()) return;
      if(tryRaceLane()) return;
      if(tryObayLane()) return;
    } else if(groupLaneNext==='race'){
      if(tryRaceLane()) return;
      if(tryObayLane()) return;
      if(tryGroupLane()) return;
    } else {
      if(tryObayLane()) return;
      if(tryGroupLane()) return;
      if(tryRaceLane()) return;
    }
  }

  // TEST25: geen permanente 250ms dispatcher-poll meer. Alleen vlak rond een
  // echte Crimes/Cars-deadline of actieve CC-transactie gebruiken we 250ms;
  // tijdens normale idle/Info-wacht loopt dezelfde owner op 1s.
  let dispatcherTimer=null;
  function dispatcherDelay(){
    try{
      const st=unsafeWindow.mrbV9CrimesCars?.state?.();
      if(st?.jailReleasePending)return st.jailReleaseStage==='wait-free'?1000:500;
      if(st?.busy || st?.confirmPendingKind || st?.forcedRetryKind) return 250;
      const now=Date.now();
      const due=[];
      if(st?.running && st?.doCrimes && Number(st.crimesNext||0)>0) due.push(Number(st.crimesNext));
      if(st?.running && st?.doCars && Number(st.carsNext||0)>0) due.push(Number(st.carsNext));
      if(due.length){
        const delta=Math.min(...due)-now;
        if(delta<=2000) return 250;
        if(delta<=10000) return 500;
      }
      if(unsafeWindow.mrbGroupTransaction?.active?.()) return 500;
    }catch(_){}
    return 1000;
  }
  function dispatcherLoop(){
    dispatcherTimer=null;
    raceYieldWatchdog();

    // TEST27M: WAIT_JAIL_RELEASE is een state van de centrale Crimes/Cars-task,
    // geen eigen poller. De Unified Dispatcher is verantwoordelijk voor het
    // voortzetten van deze state. Zonder deze wake werd beginJailRelease()
    // slechts eenmaal uitgevoerd: Buy out werd geklikt, maar de volgende
    // vrij-status/sync-info stap werd nooit meer uitgevoerd.
    let ccJailReleasePending=false;
    try {
      const cc=unsafeWindow.mrbV9CrimesCars;
      const st=cc?.state?.();
      // A stale PT jail screen is runnable even without ready Account timers.
      // Resume through the existing CC task, never an extra poller.
      const ptVisibleJail=mrbPtJailSnapshot().visible;
      ccJailReleasePending=!!st?.running && (!!st?.jailReleasePending||ptVisibleJail);
      if (ccJailReleasePending&&!guardBlocked()) cc?.wake?.();
    } catch(e) {
      try { console.warn('[MRB TEST27M] Jail-release wake fout', e); } catch(_) {}
    }

    let sellerActive=false;
    try {
      unsafeWindow.mrbObaySeller?.pulse?.();
      sellerActive=unsafeWindow.mrbObaySeller?.active?.()===true;
    } catch(e) {
      try { unsafeWindow.mrbObaySeller?.stop?.(); console.warn('[MRB Obay Sell] veilige stop',e); } catch(_) {}
    }
    if(!ccJailReleasePending && !sellerActive && !preemptDueCrimesCars()) dispatchInfo();
    dispatcherTimer=mrbSetTimeout(dispatcherLoop,dispatcherDelay());
  }
  dispatcherTimer=mrbSetTimeout(dispatcherLoop,250);
  // Draait binnen dezelfde centrale timerkernel; geen aparte native watcher.
  mrbSetInterval(idleHomeWatchdog,IDLE_HOME_CHECK_MS);

  try {
    unsafeWindow.mrbUnifiedRunnableDispatcher={
      version:'6.0.0-test30D',
      dispatch:dispatchInfo,
      raceYield:raceYieldWatchdog,
      preempt:preemptDueCrimesCars,
      idleHome:idleHomeWatchdog,
      state:()=>({preemptPending,preemptStartedAt,preemptReason,groupLaneNext,idleHomeLastActiveAt,idleHomePendingUntil,idleHomeMs:IDLE_HOME_MS})
    };
    unsafeWindow.mrbUnifiedDiagnostics=Object.freeze({
      version:'6.0.0-test17b',
      last:()=>{try{return JSON.parse(GM_Get(DIAG_KEY,'')||'null');}catch(_){return null;}},
      report:()=>{const x=unsafeWindow.mrbUnifiedDiagnostics.last(); try{console.table(x?.events||[]);}catch(_){console.log(x);} return x;},
      checkpoint:(reason='manual')=>checkpoint(reason,{manual:true}),
      clear:()=>{GM_Set(DIAG_KEY,''); return true;}
    });
  } catch(_) {}
})();


// =====================================================================
// BULLETSBLOK
// =====================================================================
;(function BulletsAutoBuyer(){
  'use strict';

  // ---------- URLS ----------
  const URL_INFO    = '/information.php';
  const URL_BULLETS = '/bullets2.php';
  const URL_SLUGGS  = '/?module=Lackeys&action=tab&type=6';

  // ---------- Timings ----------
  const FALLBACK_WAIT_MS     = 60_000;
  const CHECK_MS_PRICE_HIGH  = 60_000;
  const CHECK_MS_RESET_WAIT  = 60_000;
  const CAPTCHA_RETRY_MS     = 60_000;
  const LOOP_TICK_IDLE       = 1200;
  const SLEEP_SMALL          = 400;

  // ---------- Persistente state ----------
  const K_RUN        = 'bullets_running';
  const K_MAXPRICE   = 'bullets_maxprice';
  const K_SLUGGS     = 'bullets_sluggs';
  const K_SLUGGS_ON  = 'bullets_sluggs_hired_flag'; // ons "ik weet zeker hired" vlaggetje

  let running   = GM_Get(K_RUN, false);
  let maxPrice  = Number(GM_Get(K_MAXPRICE, 800)) || 800; // default 800
  let useSluggs = !!GM_Get(K_SLUGGS, false);
  let sluggsHiredFlag = !!GM_Get(K_SLUGGS_ON, false);     // kan true zijn na hire

  // ---------- Runtime ----------
  let taskBusy = false;
  const K_NEXT_AT = 'mrb_bullets_next_at_v1';
  const K_OLD_PLANNER_NEXT = 'v9_bullets_next_at';
  const K_SLUGGS_FIRE_AT = 'mrb_bullets_sluggs_fire_at_v1';
  if (!GM_Get(K_NEXT_AT, 0)) {
    const legacyNext = Number(GM_Get(K_OLD_PLANNER_NEXT, 0)) || 0;
    if (legacyNext) GM_Set(K_NEXT_AT, legacyNext);
  }

  // ---------- UI ----------
  const block = addBlock(`
    <h4>Bullets</h4>

    <div class="gm-row" style="gap:8px; align-items:center; flex-wrap:wrap;">
      <div style="font-size:12px; opacity:.9;">Max prijs:</div>
      <input id="buMaxPrice" type="text" inputmode="numeric" maxlength="4"
             style="width:72px; padding:3px 6px; border-radius:6px; border:none;"
             value="${String(maxPrice)}" />
      <label style="display:flex;align-items:center;gap:6px; margin-left:auto;">
        <input type="checkbox" id="buSluggs" ${useSluggs?'checked':''}>
        Sluggs
      </label>
    </div>

    <div class="gm-row" style="gap:8px; align-items:center; margin-top:6px;">
      <button id="buToggle" class="gm-btn">${running?'Stop':'Start'}</button>
      <div id="buStatus" class="gm-status" style="margin:0;"></div>
    </div>

    <div class="gm-row" style="margin-top:6px;">
      <div id="buInfo" style="opacity:.9;font-size:12px;">-</div>
    </div>
  `,'xx-bullets');

  const q1 = (s,r=document)=> (r||document).querySelector(s);
  const qa = (s,r=document)=> Array.from((r||document).querySelectorAll(s));
  const sleep = (ms)=>new Promise(r=>mrbSetTimeout(r, ms));
  const rdelay = (min,max)=> Math.floor(min + Math.random()*(max-min+1));
  const toInt = (x)=> {
    const n = parseInt(String(x ?? '').replace(/[^\d]/g,''),10);
    return Number.isFinite(n) ? n : null;
  };

  function bodyText(){
    return (mrbPtText(document.body?.innerText || '')).replace(/\s+/g,' ').trim();
  }

  function isVisible(el){
    if (!el) return false;
    try{
      const st = window.getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0') return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    }catch{
      return true;
    }
  }

  function setStatus(){
    const el = q1('#buStatus', block);
    if (!el) return;
    el.innerHTML = running ? '<span class="ok">✅ Actief</span>' : '<span class="bad">⛔</span>';
  }

  let infoCountdownTimer = null;
  let infoCountdownTarget = 0;
  let infoCountdownBuilder = null;

  function stopInfoCountdown(){
    if (infoCountdownTimer){
      mrbClearInterval(infoCountdownTimer);
      infoCountdownTimer = null;
    }
    infoCountdownTarget = 0;
    infoCountdownBuilder = null;
  }

  function setInfo(html, keepCountdown=false){
    if (!keepCountdown) stopInfoCountdown();
    const el = q1('#buInfo', block);
    if (el) el.innerHTML = html ?? '';
  }

  function setInfoCountdown(targetAt, builder){
    stopInfoCountdown();
    infoCountdownTarget = Number(targetAt) || 0;
    infoCountdownBuilder = typeof builder === 'function' ? builder : null;

    const render = ()=>{
      if (!running || !infoCountdownTarget || !infoCountdownBuilder){
        stopInfoCountdown();
        return;
      }
      const remaining = Math.max(0, infoCountdownTarget - Date.now());
      const el = q1('#buInfo', block);
      if (el) el.innerHTML = infoCountdownBuilder(remaining);
      if (remaining <= 0) stopInfoCountdown();
    };

    render();
    infoCountdownTimer = mrbSetInterval(render, 1000);
  }

  function ui(){
    const btn = q1('#buToggle', block);
    if (btn) btn.textContent = running ? 'Stop' : 'Start';
    setStatus();
    if (!running) setInfo('-');
  }

  // --- settings handlers ---
  q1('#buMaxPrice', block).addEventListener('change', (e)=>{
    let v = String(e.target.value||'').replace(/[^\d]/g,'').slice(0,4);
    let n = parseInt(v||'0',10);
    if (!Number.isFinite(n)) n = 0;
    if (n > 9999) n = 9999;
    maxPrice = n;
    e.target.value = String(n);
    GM_Set(K_MAXPRICE, maxPrice);
  });

  q1('#buSluggs', block).addEventListener('change', (e)=>{
    useSluggs = !!e.target.checked;
    GM_Set(K_SLUGGS, useSluggs);
  });

  q1('#buToggle', block).addEventListener('click', ()=>{
    running = !running;
    GM_Set(K_RUN, running);
    ui();

    if (running){
      GM_Set(K_NEXT_AT, Date.now());
    }
  });

  ui();

  // ---------- Navigatie helper ----------
  function loadPage(target){
    if (unsafeWindow.mrbSessionSafeMode?.active?.()) return false;
    return unsafeWindow.mrbNavigate?.(target,{source:'bullets'}) === true;
  }

  // =====================================================================
  // FAILSAFES (gate + captcha)
  // =====================================================================

  function captchaActief(){
    const popup = document.getElementById('recaptcha-popup');
    if (popup && isVisible(popup)) return true;

    const candidates = document.querySelectorAll([
      'iframe[src*="recaptcha" i]',
      '.g-recaptcha',
      'img[src*="captcha" i]',
      'input[name*="captcha" i]'
    ].join(','));

    for (const el of candidates){
      if (isVisible(el)) return true;
    }

    return false;
  }

  async function waitCaptchaSolved(){
    while(running && captchaActief()){
      setStatus();
      setInfo('🧩 Captcha zichtbaar — retry over 60s…');
      await sleep(CAPTCHA_RETRY_MS);
    }
    if(!running) throw new Error('ABORT');
    await sleep(800);
  }

  function normalizeFixedDue(){
    if(!fixedRefreshOn){ fixedRefreshDue=0; fixedRefreshPendingSince=0; GM_Set(K_FIXED_DUE,0); return; }
    if(!fixedRefreshDue) fixedRefreshDue=Date.now()+fixedRefreshMinutes*60_000;
    GM_Set(K_FIXED_DUE,fixedRefreshDue);
  }
  function gateVisible(){
    try{ return typeof gm_isGateVisible === 'function' && gm_isGateVisible(); }
    catch{ return false; }
  }

  function gateReason(){
    try{ return (typeof gm_gateReason === 'function' && gm_gateReason()) || 'Gate'; }
    catch{ return 'Gate'; }
  }

  function clickLimitState(){
    try{ return (typeof gm_getClickLimitState === 'function') ? gm_getClickLimitState() : 0; }
    catch{ return 0; }
  }

  function clickLimitMsg(){
    try{ return (typeof gm_isClickLimitMessageVisible === 'function') ? gm_isClickLimitMessageVisible() : false; }
    catch{ return false; }
  }

  async function waitGateClear(){
    while(running && gateVisible()){
      setStatus();
      setInfo(`⏸ ${gateReason()} — wachten…`);
      await sleep(5000);
    }
    if(!running) throw new Error('ABORT');

    if (running && clickLimitState() === -1 && clickLimitMsg()){
      setStatus();
      setInfo('↩ Click limit klaar → terug naar info…');
      loadPage(URL_INFO);
      await sleep(1200);
    }
  }

  async function gateAndCaptchaSafe(){
    if (gateVisible()) await waitGateClear();
    if (captchaActief()) await waitCaptchaSolved();
    if(!running) throw new Error('ABORT');
  }

  async function waitWithGuards(ms){
    let left = Math.max(0, ms|0);
    while (running && left > 0){
      await gateAndCaptchaSafe();
      const step = Math.min(1000, left);
      await sleep(step);
      left -= step;
    }
    if(!running) throw new Error('ABORT');
  }

  function safeClick(el){
    if(!el) return false;
    try{ el.scrollIntoView({block:'center', inline:'center'}); }catch{}
    try{ el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true,view:window})); }catch{}
    try{ el.dispatchEvent(new MouseEvent('mouseup',  {bubbles:true,cancelable:true,view:window})); }catch{}
    try{ el.click(); }catch{}
    return true;
  }

  async function waitForAny(selectors, timeout=20000){
    const step = 200;
    const t0 = Date.now();

    while (running && (Date.now()-t0) < timeout){
      await gateAndCaptchaSafe();

      for (const s of selectors){
        const el = document.querySelector(s);
        if (el) return el;
      }

      await sleep(step);
    }

    throw new Error('Element niet gevonden (any): ' + selectors.join(' | '));
  }

  // =====================================================================
  // INFO: Waiting times timer (Next bullet deal)
  // =====================================================================

  function getNextBulletDealCell(){
    const rows = Array.from(document.querySelectorAll('table.thinline tr'));
    for (const tr of rows){
      const a = tr.querySelector('td:first-child a[href="/bullets2.php"]');
      if (a){
        const tds = tr.querySelectorAll('td');
        return tds.length >= 2 ? tds[1] : null;
      }
    }
    return null;
  }

  function getNextBulletDealWaitMs(){
    const td = getNextBulletDealCell();
    if (!td) return null;

    const raw = (td.textContent || '').trim();
    if (/^now$/i.test(raw)) return 0;

    const span = td.querySelector('span[data-time-end]');
    if (span){
      const endSec = parseInt(span.getAttribute('data-time-end') || '', 10);
      if (Number.isFinite(endSec) && endSec > 0){
        const nowSec = Math.floor(Date.now() / 1000);
        const diffSec = Math.max(0, endSec - nowSec);
        return diffSec * 1000;
      }
    }

    let mins = 0, secs = 0;
    const m = raw.match(/(\d+)\s*M/i);
    const s = raw.match(/(\d+)\s*S/i);
    if (m) mins = parseInt(m[1], 10) || 0;
    if (s) secs = parseInt(s[1], 10) || 0;

    if (mins || secs) return (mins * 60 + secs) * 1000;
    return null;
  }

  function fmtMs(ms){
    ms = Math.max(0, ms|0);
    const sec = Math.ceil(ms/1000);
    const m = Math.floor(sec/60);
    const s = sec % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  }

  // =====================================================================
  // Activity tabel: reset-check (Bullets bought in Local Bulletfactory)
  // =====================================================================

  function infoBulletsBoughtToday(){
    const tds = qa('td');
    for (let i=0;i<tds.length;i++){
      const a = (tds[i].textContent||'').trim().toLowerCase();
      if (a.includes('bullets bought in local bulletfactory')){
        const td2 = tds[i+1];
        const firstGreen = td2?.querySelector('span.text-green');
        if (!firstGreen) return null;
        return toInt(firstGreen.textContent);
      }
    }
    return null;
  }

  function clockHour(){
    const t = (document.getElementById('omerta_clock')?.textContent || '').trim();
    const m = t.match(/^(\d{2}):\d{2}:\d{2}$/);
    if(!m) return null;
    const hh = parseInt(m[1],10);
    return Number.isFinite(hh) ? hh : null;
  }

  // =====================================================================
  // BULLETS page: detectie / max-detectie / buy
  // =====================================================================

  function isSluggsBulletsPage(){
    const header = Array.from(document.querySelectorAll('.otable .oheader')).some(h => /sluggs/i.test(h.textContent||''));
    const status = document.querySelector('[data-lackey="6"][data-info="status"]');
    const hiredTxt = (mrbPtLabel(status?.textContent || '')).trim().toLowerCase();
    const fireBtn = document.querySelector('input[type="button"][data-lackey="6"][data-action="fire"]');
    return !!(header && status && hiredTxt.includes('hired') && fireBtn);
  }

  function looksLikeBulletsPage(){
    if (document.querySelector('#lbfAmount')) return true;
    if (document.querySelector('input[type="submit"][name="buy_sys"]')) return true;
    if (document.querySelector('[data-lackey="6"][data-info="status"]')) return true;

    const txt = bodyText().toLowerCase();
    if (txt.includes('your bullets limit')) return true;
    if (txt.includes('left to buy today')) return true;
    if (txt.includes('can buy in single purchase')) return true;
    if (txt.includes('you can buy bullets for $')) return true;
    if (txt.includes('kogels') && (txt.includes('koop') || txt.includes('kopen'))) return true;
    if (txt.includes('local bulletfactory')) return true;
    if (txt.includes('sluggs')) return true;

    return false;
  }

  async function waitBulletsPageReady(){
    const timeout = 30_000;
    const step = 250;
    const t0 = Date.now();
    let navRetries = 0;
    let lastNavRetry = 0;

    while (running && (Date.now() - t0) < timeout){
      await gateAndCaptchaSafe();

      if (
        document.querySelector('#lbfAmount') ||
        document.querySelector('[data-lackey="6"][data-info="status"]') ||
        document.querySelector('.otable .oheader') ||
        looksLikeBulletsPage()
      ){
        await sleep(150);
        return true;
      }

      if ((Date.now() - t0) > 5000 && navRetries < 2 && (Date.now() - lastNavRetry) > 4000){
        navRetries++;
        lastNavRetry = Date.now();
        setInfo(`↻ bullets2 laadt niet goed — retry ${navRetries}/2…`);
        loadPage(URL_BULLETS);
        await sleep(LOOP_TICK_IDLE);
        continue;
      }

      await sleep(step);
    }

    throw new Error('Bullets pagina niet herkend (#lbfAmount / Sluggs-status / bullets-tekst ontbreekt)');
  }

  function valueNextToLabel(patterns){
    const cells = qa('td, th');
    for (let i=0;i<cells.length;i++){
      const label = (mrbPtLabel(cells[i].textContent||'')).replace(/\s+/g,' ').trim();
      if (!patterns.some(re => re.test(label))) continue;

      const row = cells[i].closest('tr');
      if (row){
        const rowCells = Array.from(row.querySelectorAll('td, th'));
        const idx = rowCells.indexOf(cells[i]);
        for (let j=idx+1;j<rowCells.length;j++){
          const n = toInt(rowCells[j].textContent);
          if (n != null) return n;
        }
      }

      const next = cells[i+1];
      const n = toInt(next?.textContent);
      if (n != null) return n;
    }
    return null;
  }

  function bulletsCanBuySingle(){
    return valueNextToLabel([
      /can buy in single purchase/i,
      /per aankoop/i,
      /in een keer/i,
      /per keer/i,
      /max(?:imaal)?(?: aantal)? kogels/i
    ]);
  }

  function bulletsLeftToBuyToday(){
    return valueNextToLabel([
      /left to buy today/i,
      /vandaag nog te kopen/i,
      /resterend(?:e)? kogels/i,
      /nog te koop vandaag/i,
      /daglimiet/i
    ]);
  }

  function bulletsAmountInputValue(){
    const v = q1('#lbfAmount')?.value;
    return toInt(v ?? '');
  }

  function bulletsPageSaysCanBuyZero(){
    const txt = bodyText();
    return /you can buy\s+0\s+bullets/i.test(txt);
  }

  function isDailyMaxReached(){
    const canSingle = bulletsCanBuySingle();
    const leftToday = bulletsLeftToBuyToday();
    const amountVal = bulletsAmountInputValue();

    if (canSingle != null && canSingle <= 0) return true;
    if (leftToday != null && leftToday <= 0) return true;
    if (amountVal != null && amountVal <= 0 && bulletsPageSaysCanBuyZero()) return true;

    return false;
  }

  function bulletsPrice(){
    const txt = bodyText();
    const patterns = [
      /(?:You can buy bullets for|kogels kosten|prijs per kogel|koop kogels voor)\s*[$€]?\s*([\d.,]+)/i,
      /[$€]\s*([\d.,]+)\s*(?:a bullet|per kogel|per bullet)/i
    ];
    for (const re of patterns){
      const m = txt.match(re);
      if (m && m[1]) return toInt(m[1]);
    }
    return null;
  }

  function findBulletAmountInput(){
    return document.querySelector('#lbfAmount') ||
           document.querySelector('input[name="amount"], input[name="bullets"], input[name="bulletz"], input[name*="amount" i]') ||
           Array.from(document.querySelectorAll('input[type="number"], input[type="text"]')).find(el => {
             const row = el.closest('tr, div, form, p, td');
             const hay = ((el.name||'')+' '+(el.id||'')+' '+(el.placeholder||'')+' '+(row?.textContent||'')).toLowerCase();
             return /kogel|bullet|amount|aantal/.test(hay) && isVisible(el);
           }) || null;
  }

  function findBulletBuyButton(){
    const all = Array.from(document.querySelectorAll('input[type="submit"], input[type="button"], button'))
      .filter(el => !el.disabled && isVisible(el));
    return document.querySelector('input[type="submit"][name="buy_sys"]') ||
           all.find(el => /^(buy|koop|kopen)$/i.test(String(mrbPtLabel(el.value || el.textContent || '')).trim())) ||
           all.find(el => /buy.*bullet|koop.*kogel|kogels kopen/i.test(String(mrbPtLabel(el.value || el.textContent || '')).trim())) ||
           null;
  }

  function setNativeValue(el, value){
    if (!el) return false;
    const v = String(value);
    try { el.focus(); } catch(e) {}
    try {
      const proto = Object.getPrototypeOf(el);
      const desc = Object.getOwnPropertyDescriptor(proto, 'value');
      if (desc && desc.set) desc.set.call(el, v); else el.value = v;
    } catch(e) { el.value = v; }
    ['input','change','keyup','blur'].forEach(type => {
      try { el.dispatchEvent(new Event(type, {bubbles:true})); } catch(e) {}
    });
    return true;
  }

  async function submitBuy(){
    if (unsafeWindow.mrbSessionSafeMode?.active?.()) throw new Error('SESSION_SAFE');
    const amount = findBulletAmountInput();
    const buyBtn = findBulletBuyButton();
    if (!amount || !buyBtn) throw new Error('Koopformulier niet gevonden (bedragveld of Koop-knop ontbreekt).');

    await gateAndCaptchaSafe();

    // De website kan per aankoop een wisselend maximum toestaan. Het dagmaximum
    // blijft 24.000, maar per refill kan bijvoorbeeld slechts 2.000 beschikbaar
    // zijn. Kies daarom altijd de LAAGSTE positieve limiet die op de pagina staat.
    const DAILY_MAX = 24_000;
    const candidates = [];
    const addLimit = value => {
      const n = toInt(value);
      if (Number.isFinite(n) && n > 0) candidates.push(n);
    };

    addLimit(bulletsCanBuySingle());
    addLimit(bulletsLeftToBuyToday());
    addLimit(amount.value);
    addLimit(amount.getAttribute('max'));
    addLimit(amount.dataset?.max);
    addLimit(amount.dataset?.limit);

    // Wanneer de activiteitentabel op deze layout beschikbaar is, begrens ook
    // op wat er vandaag nog van de 24.000 over is.
    const boughtToday = infoBulletsBoughtToday();
    if (boughtToday != null && boughtToday >= 0){
      addLimit(Math.max(0, DAILY_MAX - boughtToday));
    }

    addLimit(DAILY_MAX);

    const can = candidates.length ? Math.min(...candidates) : 0;
    if (!can || can <= 0) throw new Error('Geen geldig aantal kogels beschikbaar om te kopen.');

    setInfo(`🛒 Beschikbaar voor deze aankoop: ${can.toLocaleString('nl-NL')} kogels.`);
    setNativeValue(amount, can);
    await sleep(300);

    const before = bodyText();
    safeClick(buyBtn);
    await sleep(1200);

    // Bij sommige layouts wordt via een normale form-submit geluisterd.
    if (bodyText() === before && buyBtn.form){
      try { buyBtn.form.requestSubmit ? buyBtn.form.requestSubmit(buyBtn) : buyBtn.form.submit(); } catch(e) {}
      await sleep(1000);
    }

    return true;
  }

  // =====================================================================
  // SLUGGS FLOW (Hire + Fire)
  // =====================================================================

  async function sluggsHire(){
    setStatus();
    setInfo('🧪 Sluggs: Hire…');
    loadPage(URL_SLUGGS);
    await sleep(LOOP_TICK_IDLE);
    await gateAndCaptchaSafe();

    const hireBtn = await waitForAny([
      'input.btn.btn-medium.btn-red[type="button"][data-lackey="6"][data-action="hire"]',
      'input[type="button"][data-lackey="6"][data-action="fire"]'
    ], 20000);

    if (hireBtn.matches('input[type="button"][data-action="fire"]')){
      sluggsHiredFlag = true;
      GM_Set(K_SLUGGS_ON, true);
      setInfo('✅ Sluggs was al hired.');
      return true;
    }

    safeClick(hireBtn);

    await sleep(SLEEP_SMALL);
    await gateAndCaptchaSafe();

    const offerBtn = document.querySelector('button[name="jqi_hello_buttonOffer"][value="1"]');
    if (offerBtn) safeClick(offerBtn);

    await sleep(SLEEP_SMALL);
    await gateAndCaptchaSafe();

    const credits = document.querySelector('input[name="l_credits"][data-number="true"]');
    if (credits) credits.value = '250';

    const hireConfirm = document.querySelector('button[name="jqi_form_buttonHire"][value="1"]');
    if (hireConfirm) safeClick(hireConfirm);

    const okBtn = document.querySelector('button[name="jqi_formSuccess_buttonOK"][value="0"]');
    if (okBtn) safeClick(okBtn);

    sluggsHiredFlag = true;
    GM_Set(K_SLUGGS_ON, true);

    setStatus();
    setInfo('✅ Sluggs hired (250 credits). Nu pauzeren tot 00:00…');
    await sleep(800);
    return true;
  }

  async function sluggsFire(){
    setStatus();
    setInfo('🧪 Sluggs: Fire…');
    loadPage(URL_SLUGGS);
    await sleep(LOOP_TICK_IDLE);
    await gateAndCaptchaSafe();

    const fireBtn = await waitForAny([
      'input[type="button"][data-lackey="6"][data-action="fire"]'
    ], 20000);
    safeClick(fireBtn);

    await sleep(SLEEP_SMALL);
    await gateAndCaptchaSafe();

    const yesBtn = document.querySelector('button[name="jqi_form_buttonYes"][value="1"]');
    if (yesBtn) safeClick(yesBtn);

    sluggsHiredFlag = false;
    GM_Set(K_SLUGGS_ON, false);

    setStatus();
    setInfo('✅ Sluggs fired. Hervat normale bullets…');
    await sleep(800);
    return true;
  }

  // =====================================================================
  // UNIFIED BULLETS TASK
  // Een enkele scheduler-task beheert prijscheck, aankopen en Sluggs.
  // =====================================================================

  function nextHalfHourAt(from=Date.now(), marginMs=5000){
    const d = new Date(from);
    d.setSeconds(0, 0);
    if (d.getMinutes() < 30) d.setMinutes(30);
    else { d.setHours(d.getHours()+1); d.setMinutes(0); }
    return d.getTime() + Math.max(0, marginMs);
  }

  function nextMidnightAt(from=Date.now()){
    const d = new Date(from);
    d.setHours(24, 0, 8, 0);
    return d.getTime();
  }

  function setNextAt(ts){
    ts=Math.max(0,Number(ts)||0);
    GM_Set(K_NEXT_AT,ts);
    return ts;
  }

  function getNextAt(){ return Math.max(0,Number(GM_Get(K_NEXT_AT,0))||0); }

  function ensureSluggsFireAt(){
    let at=Math.max(0,Number(GM_Get(K_SLUGGS_FIRE_AT,0))||0);
    if(!at || at<Date.now()-60_000){ at=nextMidnightAt(); GM_Set(K_SLUGGS_FIRE_AT,at); }
    return at;
  }

  async function bulletsUnifiedTask(){
    if(!running || taskBusy) return;
    const due=getNextAt();
    if(due>Date.now()) return;
    taskBusy=true;
    try{
      if(typeof gm_isGateVisible==='function' && gm_isGateVisible()){
        setInfo('⏸ Gate/captcha — Bullets wacht…');
        setNextAt(Date.now()+10_000);
        return;
      }

      // Sluggs is een toestand binnen dezelfde task, geen tweede loop.
      if(useSluggs && sluggsHiredFlag){
        const fireAt=ensureSluggsFireAt();
        if(Date.now()<fireAt){
          setNextAt(fireAt);
          const when=new Date(fireAt).toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
          setInfoCountdown(fireAt,remaining=>`⏳ Sluggs actief — fire om ${when} (nog ${fmtMs(remaining)}).`);
          return;
        }
        await sluggsFire();
        GM_Set(K_SLUGGS_FIRE_AT,0);
        setNextAt(Date.now()+1500);
        return;
      }

      setInfo('➡️ Bullet-controle gestart — naar kogelfabriek…');
      loadPage(URL_BULLETS);
      await sleep(LOOP_TICK_IDLE);
      await gateAndCaptchaSafe();

      try{ await waitBulletsPageReady(); }
      catch(err){
        setInfo('⚠️ Bullets pagina niet klaar — retry over 30s…');
        setNextAt(Date.now()+30_000);
        return;
      }

      if(useSluggs && isSluggsBulletsPage()){
        sluggsHiredFlag=true; GM_Set(K_SLUGGS_ON,true);
        const fireAt=ensureSluggsFireAt();
        setNextAt(fireAt);
        setInfo('✅ Sluggs actief — eigen bullets wachten tot middernacht.');
        return;
      }

      if(isDailyMaxReached()){
        if(useSluggs){
          await sluggsHire();
          const fireAt=ensureSluggsFireAt();
          setNextAt(fireAt);
          return;
        }
        setInfo('🚫 Daglimiet bereikt — controle over 60s.');
        loadPage(URL_INFO);
        setNextAt(Date.now()+CHECK_MS_RESET_WAIT);
        return;
      }

      const price=bulletsPrice();
      if(price==null){
        setInfo('⚠️ Prijs niet gevonden — retry over 30s…');
        loadPage(URL_INFO);
        setNextAt(Date.now()+30_000);
        return;
      }

      if(price>maxPrice){
        const nextAt=nextHalfHourAt();
        setNextAt(nextAt);
        const refillTime=new Date(nextAt).toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
        setInfoCountdown(nextAt,remaining=>`💸 Prijs $${price} > max $${maxPrice} — refill om ${refillTime} (nog ${fmtMs(remaining)}).`);
        loadPage(URL_INFO);
        return;
      }

      setInfo(`🛒 Prijs OK: $${price} — maximaal aantal kopen…`);
      await submitBuy();
      const nextAt=Date.now()+5000;
      setNextAt(nextAt);
      loadPage(URL_INFO);
      setInfoCountdown(nextAt,remaining=>`✅ Gekocht — directe hercontrole over ${fmtMs(remaining)}.`);
    }catch(e){
      setInfo(`⚠️ Bullets-fout: ${String(e?.message||e)} — retry over 30s…`);
      try{loadPage(URL_INFO);}catch(_){}
      setNextAt(Date.now()+30_000);
    }finally{
      taskBusy=false;
      setStatus();
    }
  }

  // ---------- Auto-start + externe master toggle ----------
  if(running && !getNextAt()) setNextAt(Date.now());

  unsafeWindow.cc_api = unsafeWindow.cc_api || {};
  unsafeWindow.cc_api.bulletsSet = function(on, why='master'){
    on=!!on;
    if(on===running) return;
    running=on;
    GM_Set(K_RUN,running);
    if(running) setNextAt(Date.now());
    ui();
  };

  unsafeWindow.mrbBullets = Object.freeze({
    state:()=>({running,taskBusy,useSluggs,maxPrice,nextAt:getNextAt(),sluggsHired:sluggsHiredFlag})
  });

  // Enige runtime-aansturing: één task in de centrale Unified timerkernel.
  mrbSetInterval(bulletsUnifiedTask,3000);

})();
// =====================================================================
// 4) TRAVEL — CLEAN ROUNDTRIP + HEIST PRIORITY
// Sprint 5.5.0
// - Oude NyBalPhi- en 48-route volledig verwijderd.
// - Een duidelijke rondreis door alleen aangevinkte steden.
// - Routepositie wordt onthouden en na een Heist-onderbreking hervat.
// - Heist-prioriteit pauzeert gewone Travel wanneer Heist binnen de ingestelde buffer valt.
// - Heist kiest en uitvoert daarna zelf de geldige Heiststad; Travel kiest nooit blind een Heiststad.
// =====================================================================
;(function TravelCleanRoundtrip(){
  'use strict';

  const K_ON='mrb_travel_roundtrip_on_v1';
  const K_INDEX='mrb_travel_roundtrip_index_v1';
  const K_CITIES='mrb_travel_roundtrip_cities_v1';
  const K_HEIST_PRIORITY='mrb_travel_heist_priority_v1';
  const K_HEIST_BUFFER='mrb_travel_heist_buffer_minutes_v1';
  const K_NEXT_CHECK='mrb_travel_roundtrip_next_check_v1';
  const K_SYNC='mrb_travel_lockstep_sync_v1';
  const K_HEIST_CITIES='mrb_heist_p1_leader_cities';
  const K_LAST_MODE='mrb_travel_last_mode_v1';
  const K_PENDING_CITY='mrb_travel_pending_city_v2';
  const K_PENDING_MODE='mrb_travel_pending_mode_v2';
  const K_PENDING_INDEX='mrb_travel_pending_index_v2';
  const K_HEIST_AVAIL='mrb_travel_heist_available_cities_v1';
  const K_HEIST_AVAIL_AT='mrb_travel_heist_available_at_v1';
  const K_HEIST_PROBE='mrb_travel_heist_probe_pending_v1';
  const HEIST_AVAIL_TTL=5*60*1000;

  const INFO='/information.php';
  const TRAVEL='/?module=Travel';
  const CITIES=['Detroit','Chicago','Palermo','New York','Las Vegas','Philadelphia','Baltimore','Corleone'];
  const CITY_TO_ID={Detroit:0,Chicago:1,Palermo:2,'New York':3,'Las Vegas':4,Philadelphia:5,Baltimore:6,Corleone:7};
  const DEFAULT_CITIES=Object.fromEntries(CITIES.map(city=>[city,true]));

  let enabled=!!GM_Get(K_ON,false);
  let routeIndex=Math.max(0,Number(GM_Get(K_INDEX,0))||0);
  let heistPriority=GM_Get(K_HEIST_PRIORITY,true)!==false;
  // TEST27T: 30 minuten is de veilige standaard. 0 blijft toegestaan voor handmatig uitschakelen.
  let heistBuffer=Math.max(0,Math.min(180,Number(GM_Get(K_HEIST_BUFFER,30))||30));
  let syncTravel=GM_Get(K_SYNC,false)===true;
  let nextCheck=Math.max(0,Number(GM_Get(K_NEXT_CHECK,0))||0);
  let busy=false;

  function clean(value){return String(value||'').replace(/\s+/g,' ').trim();}
  function loadCities(){
    try{
      const raw=GM_Get(K_CITIES,'');
      const parsed=raw?(typeof raw==='string'?JSON.parse(raw):raw):{};
      return Object.fromEntries(CITIES.map(city=>[city,parsed?.[city]!==false]));
    }catch(_){return {...DEFAULT_CITIES};}
  }
  let allowed=loadCities();
  function saveCities(){GM_Set(K_CITIES,JSON.stringify(allowed));}
  function allowedCities(){return CITIES.filter(city=>allowed[city]!==false);}
  function loadHeistCities(){
    try{
      let raw=GM_Get(K_HEIST_CITIES,{});
      if(typeof raw==='string') raw=JSON.parse(raw||'{}');
      return Object.fromEntries(CITIES.map(city=>[city,!(raw&&raw[city]===false)]));
    }catch(_){return {...DEFAULT_CITIES};}
  }
  function heistAllowedCities(){
    const hs=loadHeistCities();
    return CITIES.filter(city=>allowed[city]!==false && hs[city]!==false);
  }
  function cachedHeistAvailable(){
    try{
      const at=Math.max(0,Number(GM_Get(K_HEIST_AVAIL_AT,0))||0);
      if(!at||Date.now()-at>HEIST_AVAIL_TTL)return [];
      let raw=GM_Get(K_HEIST_AVAIL,'[]');
      if(typeof raw==='string')raw=JSON.parse(raw||'[]');
      if(!Array.isArray(raw))return [];
      const allowedSet=new Set(heistAllowedCities());
      return raw.filter(city=>CITIES.includes(city)&&allowedSet.has(city));
    }catch(_){return [];}
  }
  function saveHeistAvailable(list){
    const cleanList=[...new Set((list||[]).filter(city=>CITIES.includes(city)))];
    GM_Set(K_HEIST_AVAIL,JSON.stringify(cleanList));GM_Set(K_HEIST_AVAIL_AT,Date.now());
    return cleanList;
  }
  function onGroup(){return /module=GroupCrimes/i.test(String(location.href||''));}
  function parseHeistAvailableFromGroup(){
    const root=document.querySelector('#game_container')||document.body;
    const t=clean(mrbPtText(root?.innerText||root?.textContent||''));
    const allowedSet=new Set(heistAllowedCities());
    const explicit=t.match(/(?:You might want to try your luck in|Je kunt je geluk proberen in)\s*[:\-]?\s*([^|]+?)(?=(?:Georganiseerde Misdaad|Mega OC|Overval een zaak|$))/i);
    if(explicit){
      const arr=CITIES.filter(city=>allowedSet.has(city)&&new RegExp('\\b'+city.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(' ','\\s+')+'\\b','i').test(explicit[1]));
      return arr;
    }
    const blockedMatch=t.match(/(?:may not do an? heist in the following cities|mag(?:\s+je)?(?:\s+geen)?\s+heist(?:\s+doen)?\s+in(?:\s+de)?\s+volgende\s+steden)\s*[:\-]?\s*([^|]+?)(?=(?:Georganiseerde Misdaad|Mega OC|Overval een zaak|$))/i);
    const blocked=new Set();
    if(blockedMatch){
      for(const city of CITIES){
        const re=new RegExp('\\b'+city.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(' ','\\s+')+'\\b','i');
        if(re.test(blockedMatch[1]))blocked.add(city);
      }
    }
    return blockedMatch?CITIES.filter(city=>allowedSet.has(city)&&!blocked.has(city)):[];
  }
  function pendingTravel(){
    const city=clean(GM_Get(K_PENDING_CITY,''));
    const mode=clean(GM_Get(K_PENDING_MODE,''));
    const index=Math.max(0,Number(GM_Get(K_PENDING_INDEX,routeIndex))||0);
    return {city:CITIES.includes(city)?city:'',mode:/^(?:rank|prep)$/.test(mode)?mode:'',nextIndex:index};
  }
  function setPendingTravel(city,mode='rank',nextIndex=routeIndex){
    if(!CITIES.includes(city))return false;
    GM_Set(K_PENDING_CITY,city);GM_Set(K_PENDING_MODE,mode==='prep'?'prep':'rank');GM_Set(K_PENDING_INDEX,Math.max(0,Number(nextIndex)||0));
    GM_Set(K_LAST_MODE,mode==='prep'?'prep':'rank');
    return true;
  }
  function clearPendingTravel(){GM_Set(K_PENDING_CITY,'');GM_Set(K_PENDING_MODE,'');GM_Set(K_PENDING_INDEX,0);}

  function loadPage(path){
    if (unsafeWindow.mrbSessionSafeMode?.active?.()) return false;
    try { return unsafeWindow.mrbNavigate?.(path,{source:'travel-roundtrip'}) === true; } catch(_) { return false; }
  }
  function travelVisibleDom(){
    const root=document.querySelector('#game_container')||document.body;
    const cls=String(root?.className||'');
    if(document.querySelector('#module_Travel,.moduleTravel')||/moduletravel/i.test(cls))return true;
    const heading=clean(mrbPtLabel(root?.querySelector('h1,h2,h3,.title,.moduleTitle')?.textContent||''));
    return /^(?:Reis|Travel)$/i.test(heading);
  }
  function infoVisibleDom(){
    const root=document.querySelector('#game_container')||document.body;
    const cls=String(root?.className||'');
    const txt=clean(mrbPtText(root?.innerText||root?.textContent||''));
    if(/moduleInformation|information/i.test(cls))return true;
    return /Volgende\s+vlucht|Next\s+flight/i.test(txt)
      && /Volgende\s+(?:misdaadpoging|autojatpoging|heist)|Next\s+(?:crime|car|heist)/i.test(txt);
  }
  function onInfo(){
    if(infoVisibleDom())return true;
    if(travelVisibleDom())return false;
    const route=[location.pathname||'',location.search||'',location.hash||'',location.href||''].join(' ');
    return /information\.php/i.test(route)||/[?&]module=Information\b/i.test(route);
  }
  function onTravel(){
    if(travelVisibleDom())return true;
    if(infoVisibleDom())return false;
    const route=[location.pathname||'',location.search||'',location.hash||'',location.href||''].join(' ');
    return /module=Travel/i.test(route);
  }
  function visible(el){return !!(el&&!el.disabled&&(el.offsetParent!==null||el.getClientRects?.().length));}

  function activeGroupTravelBlocker(){
    try{
      const tx=unsafeWindow.mrbGroupTransaction?.state?.();
      if(tx?.active && /^(?:race|heist|spot)$/i.test(String(tx.owner||''))){
        return `${String(tx.owner||'groep')} ${String(tx.phase||'actief')}`.trim();
      }
    }catch(_){}
    return '';
  }

  function parseDuration(raw){
    return mrbPtDurationMs(raw) ?? 60000; // unknown never means travel-ready
  }
  function readTimer(labelRx){
    for(const row of document.querySelectorAll('#game_container tr, tr')){
      const cells=[...row.querySelectorAll('th,td')];
      if(cells.length<2)continue;
      if(labelRx.test(clean(mrbPtLabel(cells[0].textContent))))return clean(mrbPtTime(cells[cells.length-1].textContent));
    }
    return '';
  }
  function readTravelTimer(){return readTimer(/^(?:reis|travel|volgende reis|next travel|volgende vlucht|next flight)$/i);}
  function readHeistTimer(){return readTimer(/volgende\s+heist|next\s+heist/i);}
  function currentCity(){
    const root=document.querySelector('#game_container')||document.body;
    for(const row of root.querySelectorAll('tr')){
      const cells=[...row.querySelectorAll('th,td')];
      if(cells.length>1&&/^(?:stad|city|huidige stad|current city)$/i.test(clean(mrbPtLabel(cells[0].textContent)))){
        const value=clean(mrbPtCity(cells[cells.length-1].textContent));
        const city=CITIES.find(c=>new RegExp('^'+c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$','i').test(value));
        if(city)return city;
      }
    }
    const text=clean(mrbPtText(root.innerText));
    return CITIES.find(city=>new RegExp('(?:stad|city)\\s*[:\\-]?\\s*'+city.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(text))||'';
  }

  function heistContext(){
    if(!heistPriority)return {mode:'rank',blocked:false,wait:Infinity,raw:'',reason:'Heist-voorrang uit'};
    const raw=readHeistTimer();
    if(!raw)return {mode:'hold',blocked:true,wait:NaN,raw:'',reason:'Heisttimer nog niet zichtbaar; Travel wacht veilig'};
    const wait=mrbPtDurationMs(raw);
    if(wait===null)return {mode:'hold',blocked:true,wait:NaN,raw,reason:'PT Heisttimer niet herkend'};
    if(wait===0)return {mode:'prep',blocked:false,wait:0,raw,reason:'Heist is Nu · positioneren/blijven in Heiststad'};
    if(wait<=heistBuffer*60000)return {mode:'prep',blocked:false,wait,raw,reason:`Heist over ${raw} · Heist-voorbereiding actief`};
    return {mode:'rank',blocked:false,wait,raw,reason:`Heist over ${raw} · rank-Travel toegestaan`};
  }

  // Beide accounts kunnen zonder gedeelde opslag dezelfde bestemming kiezen.
  // Het absolute halfuurslot is op elke computer gelijk. De lijst moet op beide
  // accounts hetzelfde zijn aangevinkt voor echte lockstep.
  function halfHourSlot(){return Math.floor(Date.now()/1800000);}
  function deterministicDestination(list){
    if(!list.length)return '';
    return list[halfHourSlot()%list.length];
  }

  function nextRankDestination(){
    const list=allowedCities();
    if(!list.length)return {city:'',nextIndex:routeIndex,reason:'Geen steden aangevinkt'};
    const here=currentCity();
    if(syncTravel){
      const city=deterministicDestination(list);
      if(!city)return {city:'',nextIndex:routeIndex,reason:'Geen lockstep-bestemming'};
      // Als dit account al in het slotdoel staat, bewust wachten. Zo convergeert
      // een achterlopende Leader/Driver zonder dat de ander naar een andere stad vliegt.
      if(city===here)return {city:'',nextIndex:routeIndex,reason:`Lockstep-doel ${city}; al aanwezig, wachten op volgend halfuurslot`};
      return {city,nextIndex:routeIndex,reason:`Lockstep halfuursdoel ${city}`};
    }
    for(let step=0;step<list.length;step++){
      const index=(routeIndex+step)%list.length;
      const city=list[index];
      if(city!==here)return {city,nextIndex:(index+1)%list.length,reason:here?`vanaf ${here}`:'huidige stad onbekend'};
    }
    return {city:'',nextIndex:routeIndex,reason:'Alleen huidige stad is toegestaan'};
  }

  function heistPrepDestination(){
    const configured=heistAllowedCities();
    const verified=cachedHeistAvailable();
    const list=verified.length?verified:configured;
    const here=currentCity();
    if(!list.length)return {city:'',nextIndex:routeIndex,reason:'Geen stad is zowel voor Travel als Heist toegestaan'};
    if(here && list.includes(here))return {city:'',nextIndex:routeIndex,reason:`Heist-voorbereiding: ${here} is aantoonbaar geschikt; niet meer reizen`};
    const city=syncTravel?deterministicDestination(list):list[0];
    return {city,nextIndex:routeIndex,reason:`Heist-voorbereiding: naar ${city}${verified.length?' (geverifieerd)':''}`};
  }

  function chooseDestination(ctx){
    return ctx.mode==='prep' ? heistPrepDestination() : nextRankDestination();
  }

  const cityHtml=CITIES.map(city=>`<label style="display:inline-flex;align-items:center;gap:4px;width:108px;margin:2px 0"><input type="checkbox" data-travel-city="${city}" ${allowed[city]!==false?'checked':''}>${city}</label>`).join('');
  const block=addBlock(`
    <h4>Travel</h4>
    <div class="gm-row" style="align-items:center;gap:8px">
      <button id="trRoundToggle" class="gm-btn">${enabled?'Stop':'Start'}</button>
      <div id="trRoundStatus" class="gm-status"></div>
    </div>
    <div style="font-size:11px;margin-top:6px"><b>Rank-Travel + Heist-positionering</b></div>
    <div style="margin-top:4px">${cityHtml}</div>
    <label style="display:flex;align-items:center;gap:6px;margin-top:7px"><input id="trHeistPriority" type="checkbox" ${heistPriority?'checked':''}> Heist heeft voorrang</label>
    <div class="gm-row" style="margin-top:5px;align-items:center;gap:6px"><label>Heist-voorbereiding binnen</label><input id="trHeistBuffer" type="number" min="0" max="180" step="5" value="${heistBuffer}" style="width:54px"><span>min</span></div>
    <label style="display:flex;align-items:center;gap:6px;margin-top:7px"><input id="trSync" type="checkbox" ${syncTravel?'checked':''}> Leider + Driver zelfde halfuursstad</label>
    <div style="font-size:10px;opacity:.8;margin-top:3px">Voor lockstep moeten op beide accounts dezelfde Travel- en Heiststeden aangevinkt zijn.</div>
    <div id="trRoundInfo" style="font-size:11px;line-height:1.35;margin-top:6px"></div>
  `,'04-travel');

  function paint(message=''){
    const status=block.querySelector('#trRoundStatus');
    const button=block.querySelector('#trRoundToggle');
    if(button)button.textContent=enabled?'Stop':'Start';
    if(status)status.innerHTML=enabled?'<span class="ok">Actief</span>':'<span class="bad">Uit</span>';
    const ctx=onInfo()?heistContext():{mode:'rank',reason:'Heiststatus wordt op Mijn Account gecontroleerd'};
    const destination=onInfo()?chooseDestination(ctx):nextRankDestination();
    const info=block.querySelector('#trRoundInfo');
    if(info)info.innerHTML=[
      message||ctx.reason,
      `Modus: <b>${ctx.mode==='prep'?'Heist voorbereiden':ctx.mode==='hold'?'Wachten op timer':'Rank-Travel'}</b>`,
      `Volgende bestemming: <b>${destination.city||'-'}</b>`,
      `Travel toegestaan: ${allowedCities().join(', ')||'geen'}`,
      `Heist toegestaan: ${heistAllowedCities().join(', ')||'geen'}`,
      syncTravel?'Lockstep: aan':'Lockstep: uit'
    ].join('<br>');
  }

  function findCityControl(city){
    const id=CITY_TO_ID[city];
    return document.querySelector(`a[onclick="onTravelData(${id});"]`)||document.querySelector(`a[onclick^="onTravelData(${id})"]`)||[...document.querySelectorAll('#game_container a,a')].find(a=>visible(a)&&new RegExp('^'+city.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$','i').test(clean(mrbPtCity(a.textContent))));
  }
  function travelButton(){return document.querySelector('button[name="jqi_state0_buttonTravel"][value="true"]')||document.querySelector('.jqi .jqibuttons button[name="jqi_state0_buttonTravel"]')||[...document.querySelectorAll('button')].find(b=>visible(b)&&/^travel|reizen?$/i.test(clean(mrbPtLabel(b.textContent))));}
  async function sleep(ms){return new Promise(resolve=>mrbSetTimeout(resolve,ms));}

  async function executeTravel(city,nextIndex,mode='rank'){
    if(!city)return;
    setPendingTravel(city,mode,nextIndex);
    if(!onTravel()){
      // TEST27U: een true-return van de centrale navigator betekent alleen dat het
      // verzoek is geaccepteerd/gesuppressed; de echte SPA-overgang wordt pas op
      // de volgende bestaande Travel-tick bewezen met onTravel().
      loadPage(TRAVEL);
      nextCheck=Date.now()+1800;GM_Set(K_NEXT_CHECK,nextCheck);
      paint(`Travelpagina openen voor ${city}`);
      return;
    }
    const control=findCityControl(city);
    if(!control){
      // Een half geladen/verkeerde Travel-DOM nooit als succes behandelen.
      nextCheck=Date.now()+2200;GM_Set(K_NEXT_CHECK,nextCheck);paint(`${city} nog niet klikbaar; Travelpagina opnieuw verifiëren`);return;
    }
    try{
      if(typeof unsafeWindow.onTravelData==='function')unsafeWindow.onTravelData(CITY_TO_ID[city]);
      else control.click();
    }catch(_){control.click();}
    await sleep(800);
    const button=travelButton();
    if(!button){nextCheck=Date.now()+1200;GM_Set(K_NEXT_CHECK,nextCheck);paint(`Bevestiging voor ${city} afwachten`);return;}
    button.click();
    if(!syncTravel && mode==='rank'){routeIndex=nextIndex;GM_Set(K_INDEX,routeIndex);}
    clearPendingTravel();
    nextCheck=Date.now()+3000;GM_Set(K_NEXT_CHECK,nextCheck);GM_Set(K_LAST_MODE,mode);
    paint(`${mode==='prep'?'Heist-positionering':'Rank-reis'} naar ${city} bevestigd`);
    mrbSetTimeout(()=>{if(enabled)loadPage(INFO);},1500);
  }

  async function tick(){
    if(!enabled||busy)return;

    // TEST27U: lokale deadlines zijn alleen een optimalisatie. Als Mijn Account
    // ondertussen server-side Volgende vlucht=Nu toont, is die serverwaarde leidend
    // en mag een oude/stale nextCheck de reis niet minutenlang tegenhouden.
    if(Date.now()<nextCheck){
      let liveReady=false;
      if(onInfo()){
        const liveRaw=readTravelTimer();
        liveReady=!!liveRaw && parseDuration(liveRaw)===0;
      }
      if(!liveReady)return;
      nextCheck=0;GM_Set(K_NEXT_CHECK,0);
    }
    try{if(typeof gm_isGateVisible==='function'&&gm_isGateVisible())return;}catch(_){}
    busy=true;
    try{
      if(onGroup()&&GM_Get(K_HEIST_PROBE,false)===true){
        const list=saveHeistAvailable(parseHeistAvailableFromGroup());
        GM_Set(K_HEIST_PROBE,false);
        nextCheck=Date.now()+1200;GM_Set(K_NEXT_CHECK,nextCheck);
        loadPage(INFO);paint(`Heist-steden gecontroleerd: ${list.join(', ')||'geen geldige stad'}`);return;
      }
      if(!onInfo()&&!onTravel()){
        loadPage(INFO);nextCheck=Date.now()+2000;GM_Set(K_NEXT_CHECK,nextCheck);paint('Mijn Account openen voor timers');return;
      }

      // TEST27U: op de Travelpagina wordt uitsluitend de bestemming uitgevoerd die
      // op Mijn Account al server-side is vrijgegeven. Niet opnieuw berekenen na
      // een SPA-overgang; zo blijft de handoff single-source-of-truth.
      if(onTravel()){
        const pending=pendingTravel();
        if(!pending.city||!pending.mode){
          clearPendingTravel();loadPage(INFO);nextCheck=Date.now()+1800;GM_Set(K_NEXT_CHECK,nextCheck);paint('Travel zonder geldige pending bestemming; eerst timers opnieuw lezen');return;
        }
        await executeTravel(pending.city,pending.nextIndex,pending.mode);return;
      }

      const ctx=heistContext();
      if(ctx.blocked){nextCheck=Date.now()+5000;GM_Set(K_NEXT_CHECK,nextCheck);paint(ctx.reason);return;}

      const raw=readTravelTimer();
      if(!raw){nextCheck=Date.now()+5000;GM_Set(K_NEXT_CHECK,nextCheck);paint('Reistimer niet gevonden');return;}
      const wait=mrbPtDurationMs(raw);
      if(wait===null){nextCheck=Date.now()+5000;GM_Set(K_NEXT_CHECK,nextCheck);paint('PT: onbekende reistimer');return;}
      if(wait>0){nextCheck=Date.now()+wait+1000;GM_Set(K_NEXT_CHECK,nextCheck);paint(`Reistimer: ${raw}`);return;}

      const groupBlocker=activeGroupTravelBlocker();
      if(groupBlocker){
        clearPendingTravel();
        nextCheck=Date.now()+2000;GM_Set(K_NEXT_CHECK,nextCheck);
        paint(`Travel wacht tot ${groupBlocker} is afgerond`);
        return;
      }

      if(ctx.mode==='prep' && !cachedHeistAvailable().length){
        GM_Set(K_HEIST_PROBE,true);
        loadPage('/?module=GroupCrimes');
        nextCheck=Date.now()+1800;GM_Set(K_NEXT_CHECK,nextCheck);
        paint('Heist-voorbereiding: beschikbare steden controleren');
        return;
      }

      const destination=chooseDestination(ctx);
      if(!destination.city){
        clearPendingTravel();nextCheck=Date.now()+5000;GM_Set(K_NEXT_CHECK,nextCheck);GM_Set(K_LAST_MODE,ctx.mode);
        paint(destination.reason);return;
      }
      setPendingTravel(destination.city,ctx.mode,destination.nextIndex);
      await executeTravel(destination.city,destination.nextIndex,ctx.mode);
    }finally{busy=false;}
  }

  block.querySelector('#trRoundToggle')?.addEventListener('click',()=>{
    enabled=!enabled;GM_Set(K_ON,enabled);nextCheck=0;GM_Set(K_NEXT_CHECK,0);GM_Set(K_LAST_MODE,'');GM_Set(K_HEIST_PROBE,false);clearPendingTravel();paint(enabled?'Travel gestart':'Travel gestopt');
  });
  block.querySelectorAll('[data-travel-city]').forEach(input=>input.addEventListener('change',()=>{
    allowed[input.dataset.travelCity]=!!input.checked;saveCities();routeIndex=0;GM_Set(K_INDEX,0);nextCheck=0;GM_Set(K_NEXT_CHECK,0);GM_Set(K_LAST_MODE,'');paint('Stedenlijst opgeslagen');
  }));
  block.querySelector('#trHeistPriority')?.addEventListener('change',event=>{
    heistPriority=!!event.target.checked;GM_Set(K_HEIST_PRIORITY,heistPriority);nextCheck=0;GM_Set(K_NEXT_CHECK,0);GM_Set(K_LAST_MODE,'');paint('Heist-voorrang opgeslagen');
  });
  block.querySelector('#trHeistBuffer')?.addEventListener('change',event=>{
    heistBuffer=Math.max(0,Math.min(180,Number(event.target.value)||0));event.target.value=heistBuffer;GM_Set(K_HEIST_BUFFER,heistBuffer);nextCheck=0;GM_Set(K_NEXT_CHECK,0);GM_Set(K_LAST_MODE,'');paint('Heistbuffer opgeslagen');
  });
  block.querySelector('#trSync')?.addEventListener('change',event=>{
    syncTravel=!!event.target.checked;GM_Set(K_SYNC,syncTravel);routeIndex=0;GM_Set(K_INDEX,0);nextCheck=0;GM_Set(K_NEXT_CHECK,0);GM_Set(K_LAST_MODE,'');paint(syncTravel?'Lockstep reizen aangezet':'Lockstep reizen uitgezet');
  });

  unsafeWindow.mrbTravelControl=Object.freeze({
    state:()=>({enabled,busy,nextCheck,heistBuffer,syncTravel,pending:pendingTravel(),allowed:allowedCities(),heistAllowed:heistAllowedCities()}),
    wake:()=>{if(!enabled||busy)return false;nextCheck=0;GM_Set(K_NEXT_CHECK,0);return true;}
  });

  paint('Travel-module geladen');
  mrbSetInterval(tick,1000);
  if(enabled){nextCheck=0;GM_Set(K_NEXT_CHECK,0);}
})();;


// [VERWIJDERD] BG Trainer module verwijderd op verzoek.

// [VERWIJDERD] Car Repair module verwijderd op verzoek.
// =====================================================================
// 7) SLOTS
// =====================================================================
;(function Slots(){
  const K_ON = 'slots_auto_on';
  const K_LAST_CLICK = 'slots_last_click_ts_v3';
  // This is a separate setting; K_AMOUNT below remains the jackpot baseline.
  const K_BET = 'slots_bet_amount_v1';
  const storedBet = String(GM_Get(K_BET, '') ?? '');
  let stake = parseStake(storedBet);
  let on = GM_Get(K_ON, false);
  let timer = null;
  const K_JACKPOT = 'slots_jackpot_stopped_v1';
  let jackpot = GM_Get(K_JACKPOT, false) === true;
  const K_DROP = 'slots_jackpot_drop_stopped_v1';
  const K_AMOUNT = 'slots_jackpot_previous_v1';
  let dropped = GM_Get(K_DROP, false) === true;
  let previous = on ? Number(GM_Get(K_AMOUNT, 0)) || 0 : 0;

  const block = addBlock(`
    <h4>Slots</h4>
    <div class="gm-row">
      <button id="slToggle" class="gm-btn">${on?'Stop':'Start'}</button>
      <div id="slStatus" class="gm-status" style="margin:0;">
        ${on?'<span class="ok">✅ Actief</span>':'<span class="bad">⛔</span>'}
      </div>
    </div>
    <div class="gm-row" style="margin-top:6px;gap:6px;align-items:center;">
      <label for="slBet">Inzet per draai ($)</label>
      <input id="slBet" type="text" inputmode="numeric" autocomplete="off" maxlength="24" placeholder="Handmatig" style="flex:1;min-width:0;width:105px;">
    </div>
    <div id="slBetInfo" style="margin-top:3px;font-size:11px;opacity:.9;"></div>
    <div class="gm-row" style="margin-top:6px;">
      <div id="slHint" style="font-size:12px;opacity:.9;"></div>
    </div>
  `,'07-slots');

  const betInput = q('#slBet',block);
  betInput.value = stake===null ? storedBet : stake;

  function parseStake(raw){
    const value=String(raw??'').trim();
    if(value==='')return '';
    // Whole in-game dollars only; accept Dutch/English thousands grouping.
    if(!/^\d+$/.test(value)&&!/^\d{1,3}([., ])\d{3}(?:\1\d{3})*$/.test(value))return null;
    const amount=Number(value.replace(/[., ]/g,''));
    return Number.isSafeInteger(amount)&&amount>0?String(amount):null;
  }

  function showBetSetting(){
    const info=q('#slBetInfo',block);
    betInput.disabled=on;
    if(info)info.textContent=stake===null?'Ongeldige inzet: voer een positief heel bedrag in.':
      stake===''?'Leeg = handmatig invullen op de spelpagina.':
      'Opgeslagen: $ '+Number(stake).toLocaleString('nl-NL')+(on?' · stop om te wijzigen':'');
  }

  function saveBetSetting(){
    const next=parseStake(betInput.value);
    stake=next;
    if(next!==null)GM_Set(K_BET,next);
    showBetSetting();
    return next!==null;
  }
  betInput.addEventListener('input',()=>{if(!on)saveBetSetting();});
  betInput.addEventListener('change',()=>{if(!on&&saveBetSetting())betInput.value=stake;});

  function ui(msg=''){
    showBetSetting();
    q('#slToggle',block).textContent = on ? 'Stop' : 'Start';
    q('#slStatus',block).innerHTML  = on
      ? '<span class="ok">✅ Actief</span>'
      : (jackpot ? '<span class="ok">🏆 Jackpot gewonnen – gestopt</span>' : (dropped ? '<span class="bad">🛑 Jackpot gedaald – gestopt</span>' : '<span class="bad">Handmatig gestopt</span>'));
    const hint = q('#slHint', block);
    if (hint) hint.textContent = msg || (on ? 'Zoekt naar de Slots-knop en blijft actief na refresh/navigation.' : '');
  }

  function actionDelay(){
    return 1500 + Math.floor(Math.random() * 401);
  }

  function remainingClickDelay(){
    const last = Number(GM_Get(K_LAST_CLICK, 0)) || 0;
    const minDelay = 1500;
    return Math.max(0, minDelay - (Date.now() - last));
  }

  function clear(){
    if (timer) mrbClearTimeout(timer);
    timer = null;
  }

  function btnText(el){
    return String(mrbPtLabel(el?.value || el?.textContent || el?.getAttribute?.('title') || '')).replace(/\s+/g,' ').trim();
  }

  function findSlotButton(){
    const candidates = Array.from(document.querySelectorAll('#game_container input[type="submit"], #game_container input[type="button"], #game_container button'))
      .filter(el => !el.disabled && el.offsetParent !== null);

    return candidates.find(el => /^(Pull Handle|Spin|Draai|Draaien|Trek|Trek hendel|Speel)$/i.test(btnText(el)))
        || null;
  }

  // The stake is never searched for outside the game container or across
  // unrelated forms. The spin/jackpot checks must already have succeeded.
  function findStakeField(btn){
    const root=document.querySelector('#game_container');
    if(!root||!btn?.isConnected||!root.contains(btn))return null;
    const form=btn.form||btn.closest('form');
    if(form&&!root.contains(form))return null;
    const fieldSelector='input:not([type]),input[type="text"],input[type="number"],input[type="tel"]';
    const usable=el=>el.isConnected&&root.contains(el)&&!el.disabled&&!el.matches(':disabled')&&!el.readOnly&&el.offsetParent!==null&&
      el.getAttribute('aria-disabled')!=='true'&&getComputedStyle(el).visibility!=='hidden'&&getComputedStyle(el).display!=='none'&&
      (form?el.form===form||(!el.form&&form.contains(el)):!el.form);
    const fold=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
    const named=el=>{
      const identities=[el.name,el.id,el.getAttribute('aria-label'),el.placeholder,...[...(el.labels||[])].map(label=>label.textContent)];
      return identities.some(value=>/^(?:slots?\s*)?(?:bet(?:amount|size)?|stake(?:amount)?|wager(?:amount)?|gok(?:bedrag)?|inzet(?:bedrag)?|aposta|valordaaposta|valordaposta|montantedaposta)\d*$/.test(fold(value).replace(/[\s_:\-]+/g,'')));
    };
    const nearbyLabel=area=>/(?:^|\s)(?:gok|inzet(?:bedrag)?|bet(?:\s+amount)?|stake|wager|aposta|valor\s+d[ae]\s+aposta|montante\s+da\s+aposta)\s*:/i.test(String(area.innerText||area.textContent||'').replace(/\s+/g,' '));
    const candidates=area=>[...area.querySelectorAll(fieldSelector)].filter(usable);
    const clearLever=/^(?:Pull Handle|Trek hendel|Trek)$/i.test(btnText(btn));
    const choose=(list,area,allowSingle)=>{
      const namedFields=list.filter(named);
      if(namedFields.length===1)return namedFields[0];
      if(namedFields.length>1)return null;
      return allowSingle&&list.length===1&&(nearbyLabel(area)||(form&&clearLever))?list[0]:null;
    };
    if(form)return choose(candidates(form),form,true);
    // Some old Omerta layouts do not wrap the slot controls in a form.
    // Walk outward only from the actual lever; anonymous fields require the
    // visible localized stake label in the same container.
    for(let area=btn.parentElement;area&&root.contains(area);area=area.parentElement){
      const list=candidates(area);
      const picked=choose(list,area,area!==root||nearbyLabel(area));
      if(picked)return picked;
      if(list.length>1)return null; // ambiguous: wait, do not guess
      if(area===root)break;
    }
    return null;
  }

  function applyStake(btn){
    if(stake==='')return true; // optional preset; old manual behavior stays available
    if(stake===null){
      ui('Inzet ongeldig; stop en corrigeer de instelling.');
      return false;
    }
    const field=findStakeField(btn);
    if(!field){
      ui('Slots: inzetveld niet eenduidig gevonden; geen draai uitgevoerd.');
      return false;
    }
    try{
      if(parseStake(field.value)!==stake){
        field.value=stake;
        field.dispatchEvent(new Event('input',{bubbles:true}));
        if(field.isConnected)field.dispatchEvent(new Event('change',{bubbles:true}));
      }
      // A server-side limit, HTML validation failure or rerender must never
      // cause a spin with a different value or an unrelated submit button.
      if(!field.isConnected||!btn.isConnected||findSlotButton()!==btn||
         findStakeField(btn)!==field||parseStake(field.value)!==stake||
         (field.validity&&field.validity.valid===false)){
        ui('Slots: gekozen inzet niet bevestigd of buiten de toegestane limiet; geen draai.');
        return false;
      }
    }catch(_){
      ui('Slots: inzet kon niet worden ingesteld; geen draai.');
      return false;
    }
    return true;
  }

  function jackpotVisible(){
    const root = document.querySelector('#game_container');
    return !!root && /YOU\s+WON\s+THE\s+JACKPOT|JE\s+HEBT\s+DE\s+JACKPOT\s+GEWONNEN/i.test(mrbPtText(root.innerText || ''));
  }
  unsafeWindow.mrbSlotsOwnsPage = () => on && (!!findSlotButton() || jackpotVisible());

  function readJackpot(){
    const root = document.querySelector('#game_container');
    const text = mrbPtText(root?.innerText || '');
    const match = text.match(/(?:De\s+Jackpot\s+is\s+momenteel|(?:The\s+)?Jackpot\s+is\s+(?:currently|now)|Current\s+Jackpot)\s*:?\s*(?:R\s*)?\$\s*(\d+(?:[,. ]\d{3})*)(?!\d|[,.]\d| \d)/i);
    if (!match) return null;
    const amount = Number(match[1].replace(/\D/g,''));
    return Number.isSafeInteger(amount) && amount > 0 ? amount : null;
  }

  function safeClick(el){
    if (!el) return false;
    try{ el.focus(); }catch{}
    try{ el.click(); return true; }catch{}
    try{
      el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true,view:window}));
      el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,cancelable:true,view:window}));
      el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));
      return true;
    }catch{}
    return false;
  }

  function schedule(ms){
    clear();
    if (!on) return;
    timer = mrbSetTimeout(tick, Math.max(500, ms || actionDelay()));
  }

  function tick(){
    if (!on) return;

    if (typeof gm_isGateVisible === 'function' && gm_isGateVisible()){
      ui('Gepauzeerd door login/Cloudflare/click-limit.');
      schedule(5000);
      return;
    }

    if (jackpotVisible()){ stop(true); return; }
    const btn = findSlotButton();
    if (btn){
      const amount = readJackpot();
      if (amount === null){
        ui('Jackpotwaarde niet leesbaar; wacht op geldige waarde.');
        schedule(3000);
        return;
      }
      if (previous > 0 && amount < previous){ stop(false, true); return; }
      previous = amount;
      GM_Set(K_AMOUNT, previous);
      const wait = remainingClickDelay();
      if (wait > 0){
        ui('Wacht op veilige klikpauze…');
        schedule(wait + 50);
        return;
      }
      if(!applyStake(btn)){schedule(3000);return;}
      if (jackpotVisible()){ stop(true); return; }
      // Some layouts rerender when the stake changes; reconfirm the jackpot
      // too before the spin, not only before writing the preset.
      if(stake!==''){
        const currentJackpot=readJackpot();
        if(currentJackpot===null){ui('Jackpotwaarde niet leesbaar; wacht op geldige waarde.');schedule(3000);return;}
        if(previous>0&&currentJackpot<previous){stop(false,true);return;}
        previous=currentJackpot;
        GM_Set(K_AMOUNT,previous);
      }
      ui(stake ? 'Slots actief: inzet $ '+Number(stake).toLocaleString('nl-NL')+' per draai.' : 'Slots actief: handmatige inzet.');
      GM_Set(K_LAST_CLICK, Date.now());
      safeClick(btn);
      schedule(actionDelay());
    } else {
      ui('Slots actief: open de Slots-pagina, dan klikt hij automatisch.');
      schedule(3000);
    }
  }

  function start(){
    if(!saveBetSetting()){
      ui('Stel eerst een geldige inzet in, of laat het veld leeg voor handmatig.');
      return;
    }
    betInput.value=stake;
    jackpot = false;
    dropped = false;
    previous = 0;
    GM_Set(K_DROP, false);
    GM_Set(K_AMOUNT, 0);
    GM_Set(K_JACKPOT, false);
    on = true;
    GM_Set(K_ON, true);
    ui();
    schedule(Math.max(250, remainingClickDelay() + 50));
  }

  function stop(won=false, drop=false){
    jackpot = won === true;
    dropped = !jackpot && drop === true;
    GM_Set(K_DROP, dropped);
    GM_Set(K_AMOUNT, 0);
    previous = 0;
    GM_Set(K_JACKPOT, jackpot);
    on = false;
    GM_Set(K_ON, false);
    clear();
    ui();
  }

  q('#slToggle',block).addEventListener('click', ()=>{
    if (on) stop(); else start();
  });

  ui();
  if (on) schedule(Math.max(500, remainingClickDelay() + 50));
})();

// =====================================================================
// 8) SESSION MANAGER
// Vervangt de oude zichtbare pagina-refresh. Controleert alleen sessie/gate
// en triggert bestaande timer-sync zonder location.reload().
// =====================================================================
;(function SessionManager(){
  const K_ACTIVE='rf_active', K_NEXTTS='rf_next_ts';
  const K_IDLE_ON='rf_smart_idle_on_v111213';
  const K_IDLE_MIN='rf_smart_idle_minutes_v111213';
  const K_FREEZE_ON='rf_freeze_recovery_on_v111213';
  const K_LAST_REFRESH='rf_last_safe_refresh_v111213';
  const K_FIXED_ON='rf_fixed_refresh_on_v515';
  const K_FIXED_MIN='rf_fixed_refresh_minutes_v515';
  const K_FIXED_DUE='rf_fixed_refresh_due_v515';
  const PERIOD_MS=30*1000;
  const FREEZE_CONFIRM_MS=20*1000;
  const FREEZE_REFRESH_GUARD_MS=30*1000;
  const K_FREEZE_LAST_REFRESH='mrb_freeze_last_refresh_v30K';
  const REFRESH_GUARD_MS=90*1000;
  const FIXED_MAX_DEFER_MS=20*1000;

  let active=GM_Get(K_ACTIVE,true)!==false;
  let idleRefreshOn=GM_Get(K_IDLE_ON,true)!==false;
  let idleMinutes=Math.max(3,Math.min(120,Number(GM_Get(K_IDLE_MIN,10))||10));
  let freezeRecoveryOn=GM_Get(K_FREEZE_ON,true)!==false;
  let fixedRefreshOn=GM_Get(K_FIXED_ON,false)===true;
  let fixedRefreshMinutes=Math.max(5,Math.min(120,Number(GM_Get(K_FIXED_MIN,10))||10));
  let fixedRefreshDue=Number(GM_Get(K_FIXED_DUE,0))||0;
  let fixedRefreshPendingSince=0;
  let nextTs=Number(GM_Get(K_NEXTTS,0))||0;
  let lastActivity=Date.now();
  let overlaySince=0;
  let lastOverlaySignature='';

  const block = addBlock(`
    <h4>Session Manager</h4>
    <div class="gm-row">
      <button id="rfToggle" class="gm-btn">${active ? 'Stop' : 'Start'}</button>
      <div id="rfStatus" class="gm-status" style="margin:0;"></div>
    </div>
    <label style="display:block;margin-top:6px;"><input id="rfIdleOn" type="checkbox" ${idleRefreshOn?'checked':''}> Smart Idle Refresh</label>
    <div class="gm-row" style="margin-top:4px;gap:5px;">
      <span>na</span><input id="rfIdleMin" type="number" min="3" max="120" step="1" value="${idleMinutes}" style="width:54px;"><span>min idle</span>
    </div>
    <label style="display:block;margin-top:5px;"><input id="rfFreezeOn" type="checkbox" ${freezeRecoveryOn?'checked':''}> Freeze Recovery</label>
    <label style="display:block;margin-top:5px;"><input id="rfFixedOn" type="checkbox" ${fixedRefreshOn?'checked':''}> Vaste periodieke refresh</label>
    <div class="gm-row" style="margin-top:4px;gap:5px;"><span>elke</span><input id="rfFixedMin" type="number" min="5" max="120" step="1" value="${fixedRefreshMinutes}" style="width:54px;"><span>min</span></div>
    <button id="rfSave" class="gm-btn" style="margin-top:6px;">Save</button>
    <div id="rfInfo" style="font-size:11px;opacity:.85;margin-top:5px;">-</div>
  `,'08-refresh');

  function fmt(ms){
    const sec=Math.max(0,Math.ceil(ms/1000));
    const m=Math.floor(sec/60), s=sec%60;
    return m?`${m}m ${s}s`:`${s}s`;
  }
  function normalizeNext(){
    if(!active){ nextTs=0; return; }
    if(!nextTs || nextTs<Date.now()-5000) nextTs=Date.now()+PERIOD_MS;
    GM_Set(K_NEXTTS,nextTs);
  }
  function normalizeFixedDue(){
    if(!fixedRefreshOn){ fixedRefreshDue=0; fixedRefreshPendingSince=0; GM_Set(K_FIXED_DUE,0); return; }
    if(!fixedRefreshDue) fixedRefreshDue=Date.now()+fixedRefreshMinutes*60_000;
    GM_Set(K_FIXED_DUE,fixedRefreshDue);
  }
  function gateVisible(){
    try { return typeof gm_isGateVisible==='function' && gm_isGateVisible(); } catch(e){ return false; }
  }
  function visible(el){ return !!(el && (el.offsetParent!==null || el.getClientRects?.().length)); }
  function realPopupVisible(){
    const sels=['.jqi .jqistate:visible','.jqi .jqiform','.ui-dialog:visible','.modal.show','.modal[style*="display: block"]','[role="dialog"]'];
    for(const sel of sels){
      try{ if([...document.querySelectorAll(sel.replace(':visible',''))].some(visible)) return true; }catch(e){}
    }
    return false;
  }
  const SAFE_MODULE_STATES=new Set([
    '','IDLE','OFF','UIT','STOPPED','DONE','COMPLETE','COMPLETED','COOLDOWN','WAIT_TIMER',
    'CHECK_TIMER','PAUSED_GATE','PREP_WAIT_HTML','DISABLED','READY','PLANNER_READY','LOCAL_MODE'
  ]);
  function plannerBusy(){
    try{
      const group=unsafeWindow.mrbGroupTransaction?.active?.();
      const nav=unsafeWindow.mrbNavigationState||{};
      const navBusy=!!(nav.source||nav.target) && Number(nav.until||0)>Date.now();
      const cc=unsafeWindow.mrbV9CrimesCars?.state?.();
      const ccBusy=!!(cc?.running && (cc?.busy||cc?.confirmPendingKind||cc?.forcedRetryKind));
      return !!(group||navBusy||ccBusy);
    }catch(e){return false;}
  }
  function moduleFlowBusy(){
    try{
      const list=unsafeWindow.mrbModuleStateRegistry?.list?.()||[];
      const now=Date.now();
      return list.some(item=>{
        const enabled=item?.enabled===true || item?.running===true || item?.requestedEnabled===true;
        if(!enabled) return false;
        const updated=Number(item.lastUpdate||item.updatedAt||0);
        // Oude, niet meer bijgewerkte registry-state mag een refresh niet eeuwig blokkeren.
        if(updated && now-updated>5*60_000) return false;
        const state=String(item.state||item.phase||'').trim().toUpperCase();
        // TEST27S: passief Race-wachten is geen actieve transactie en mag een
        // Smart Idle Refresh niet onbeperkt blokkeren. Echte start/accept/car/
        // running-fasen blijven gewoon beschermd door de normale busy-check.
        if(String(item.id||'').toLowerCase()==='race' && /^(?:WAITING_DRIVER|DRIVER_WAIT_INVITE|DRIVER_READY_INFO|DRIVER_POST_RACE_HOME|POST_RACE_HOME)$/.test(state)) return false;
        return !SAFE_MODULE_STATES.has(state);
      });
    }catch(e){return false;}
  }
  function inputBusy(){
    const el=document.activeElement;
    return !!(el && (el.matches?.('input,textarea,select,[contenteditable="true"]')) && !el.closest?.('#mrbGoldMenu'));
  }
  function safeToRefresh(){
    if (unsafeWindow.mrbSlotsOwnsPage?.()) return false;
    if(mrbContinuousPageActivity()) return false;
    if(gateVisible()||plannerBusy()||moduleFlowBusy()||realPopupVisible()||inputBusy()) return false;
    if(document.hidden) return false;
    return true;
  }
  function knownCooldownPopupVisible(){
    const t=String(document.body?.innerText||'').replace(/\s+/g,' ').trim();
    const visible=el=>!!(el&&!el.disabled&&(el.offsetParent!==null||el.getClientRects?.().length));
    const label=el=>String(mrbPtLabel(el?.value||el?.textContent||'')).replace(/\s+/g,' ').trim();
    const nowLabel=/^(?:Now|Nu|Ga\s+ervoor)\s*[.!…]?$/i;
    const nowBtn=[...document.querySelectorAll('#popupButtonNow,[data-timecb="popupButtonNow"],button,a,input[type="button"],input[type="submit"]')]
      .find(el=>visible(el)&&nowLabel.test(label(el)));
    const cooldownText=/\bTe moe\b|\bToo tired\b|Je bent te moe op het moment|You are too tired/i.test(mrbPtText(t));
    return !!(cooldownText || nowBtn);
  }
  function safeForForcedPeriodicRefresh(){
    if (unsafeWindow.mrbSlotsOwnsPage?.()) return false;
    if(mrbContinuousPageActivity()) return false;
    if(gateVisible()||inputBusy()||document.hidden) return false;
    // Periodieke refresh blijft conservatief: onbekende actieve dialogen worden
    // niet zomaar afgebroken. Freeze Recovery heeft hieronder zijn eigen,
    // streng op visuele stilstand gebaseerde veiligheidscheck.
    if(realPopupVisible() && !knownCooldownPopupVisible()) return false;
    if(Date.now()-lastActivity<10_000) return false;
    return true;
  }
  function overlayCandidates(){
    const direct=[...document.querySelectorAll('.jqifade,.ui-widget-overlay,.modal-backdrop,.blockUI.blockOverlay,.popup-overlay,.overlay')];
    const large=[...document.querySelectorAll('body > div, #game_wrapper > div, #wrapper > div')].filter(el=>{
      if(!visible(el)||el.id==='mrbGoldMenu'||el.closest?.('#mrbGoldMenu')) return false;
      const cs=getComputedStyle(el),r=el.getBoundingClientRect();
      const z=Number.parseInt(cs.zIndex,10)||0;
      const alpha=Number.parseFloat(cs.opacity||'1');
      return (cs.position==='fixed'||cs.position==='absolute') && z>=100 && r.width>=innerWidth*.7 && r.height>=innerHeight*.7 && alpha<1;
    });
    return [...new Set([...direct,...large])].filter(visible);
  }
  function visibleDialogCandidates(){
    const sels=['.jqi','.ui-dialog','.modal.show','.modal[style*="display: block"]','[role="dialog"]'];
    const out=[];
    for(const sel of sels){
      try{
        document.querySelectorAll(sel).forEach(el=>{
          if(visible(el) && !el.closest?.('#mrbGoldMenu')) out.push(el);
        });
      }catch(e){}
    }
    return [...new Set(out)];
  }
  function compactFreezeText(el){
    return String(el?.innerText||el?.textContent||'').replace(/\s+/g,' ').trim().slice(0,500);
  }
  function freezeVisualState(){
    const overlays=overlayCandidates();
    const dialogs=visibleDialogCandidates();
    if(!overlays.length && !dialogs.length) return {candidate:false,signature:'',reason:''};

    // Een gewone Too tired / Nu cooldown-popup is functioneel en mag niet als
    // wazig scherm worden herladen. De countdown/knop wordt door de normale
    // Crimes/Cars-flow afgehandeld.
    if(knownCooldownPopupVisible()) return {candidate:false,signature:'cooldown',reason:'bekende cooldown-popup'};

    const parts=[];
    overlays.forEach(el=>parts.push(`O:${el.tagName}#${el.id}.${String(el.className)}`));
    dialogs.forEach(el=>{
      const buttons=[...el.querySelectorAll('button,input[type="button"],input[type="submit"],a')].filter(visible)
        .map(b=>String(b.value||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,80))
        .filter(Boolean).join(',');
      parts.push(`D:${el.tagName}#${el.id}.${String(el.className)}:${compactFreezeText(el)}:B[${buttons}]`);
    });
    const route=`${location.pathname}${location.search}${location.hash}`;
    return {candidate:true,signature:`${route}|${parts.sort().join('|')}`,reason:dialogs.length?'dialoog/overlay staat stil':'overlay staat stil'};
  }
  function safeForFreezeRecovery(){
    if(mrbContinuousPageActivity()) return false;
    if(gateVisible()||inputBusy()||document.hidden) return false;
    // Recente echte gebruikersactiviteit krijgt altijd voorrang. Stale
    // planner/module-busy flags blokkeren freeze recovery bewust NIET meer.
    if(Date.now()-lastActivity<8_000) return false;
    return true;
  }
  function doFreezeRefresh(reason){
    const last=Number(GM_Get(K_FREEZE_LAST_REFRESH,0))||0;
    if(Date.now()-last<FREEZE_REFRESH_GUARD_MS) return false;
    if(!safeForFreezeRecovery()) return false;
    GM_Set(K_FREEZE_LAST_REFRESH,Date.now());
    GM_Set(K_LAST_REFRESH,Date.now());
    try{sessionStorage.setItem('mrb_session_refresh_reason',String(reason||'freeze recovery'));}catch(e){}
    ui(`Freeze Recovery: ${reason}`);
    mrbSetTimeout(()=>{ if(mrbContinuousPageActivity()) return; try{location.reload();}catch(e){} },250);
    return true;
  }
  function markActivity(){ lastActivity=Date.now(); }
  ['click','keydown','pointerdown','touchstart'].forEach(type=>document.addEventListener(type,e=>{
    if(e.target?.closest?.('#mrbGoldMenu')) return;
    markActivity();
  },true));
  window.addEventListener('focus',markActivity,true);
  window.addEventListener('hashchange',markActivity,true);
  window.addEventListener('popstate',markActivity,true);

  function doSafeRefresh(reason, force=false){
    const last=Number(GM_Get(K_LAST_REFRESH,0))||0;
    if(Date.now()-last<REFRESH_GUARD_MS) return false;
    if(force ? !safeForForcedPeriodicRefresh() : !safeToRefresh()) return false;
    GM_Set(K_LAST_REFRESH,Date.now());
    try{sessionStorage.setItem('mrb_session_refresh_reason',String(reason||'veilig herstel'));}catch(e){}
    ui(`Veilige refresh: ${reason}`);
    mrbSetTimeout(()=>{ if(mrbContinuousPageActivity()) return; try{location.reload();}catch(e){} },250);
    return true;
  }
  function ui(message=''){
    block.querySelector('#rfToggle').textContent=active?'Stop':'Start';
    const gated=gateVisible();
    block.querySelector('#rfStatus').innerHTML=active
      ? (gated ? '<span class="bad">⏸ Sessie/gate</span>' : '<span class="ok">✅ Actief</span>')
      : '<span class="bad">⛔</span>';
    const info=block.querySelector('#rfInfo');
    if(info){
      const idleLeft=Math.max(0,idleMinutes*60000-(Date.now()-lastActivity));
      normalizeFixedDue();
      const fixedLeft=fixedRefreshOn?Math.max(0,fixedRefreshDue-Date.now()):0;
      info.textContent=message || (active
        ? `${idleRefreshOn?`Idle over ${fmt(idleLeft)}`:'Idle uit'} • ${fixedRefreshOn?`Vaste refresh over ${fmt(fixedLeft)}`:'Vaste refresh uit'} • ${freezeRecoveryOn?'Freeze aan':'Freeze uit'}`
        : '-');
    }
  }
  function start(){ active=true; nextTs=Date.now()+1000; markActivity(); GM_Set(K_ACTIVE,true); GM_Set(K_NEXTTS,nextTs); ui(); }
  function stop(){ active=false; nextTs=0; GM_Set(K_ACTIVE,false); GM_Set(K_NEXTTS,0); ui(); }
  function save(){
    idleRefreshOn=!!block.querySelector('#rfIdleOn').checked;
    freezeRecoveryOn=!!block.querySelector('#rfFreezeOn').checked;
    fixedRefreshOn=!!block.querySelector('#rfFixedOn').checked;
    fixedRefreshMinutes=Math.max(5,Math.min(120,Number(block.querySelector('#rfFixedMin').value)||10));
    block.querySelector('#rfFixedMin').value=fixedRefreshMinutes;
    fixedRefreshDue=Date.now()+fixedRefreshMinutes*60_000; fixedRefreshPendingSince=0;
    idleMinutes=Math.max(3,Math.min(120,Number(block.querySelector('#rfIdleMin').value)||10));
    block.querySelector('#rfIdleMin').value=idleMinutes;
    GM_Set(K_IDLE_ON,idleRefreshOn); GM_Set(K_FREEZE_ON,freezeRecoveryOn); GM_Set(K_IDLE_MIN,idleMinutes);
    GM_Set(K_FIXED_ON,fixedRefreshOn); GM_Set(K_FIXED_MIN,fixedRefreshMinutes); GM_Set(K_FIXED_DUE,fixedRefreshDue);
    markActivity(); ui('Instellingen opgeslagen');
  }
  async function wake(){
    if(!active) return {enabled:false,delayMs:PERIOD_MS,status:'module staat uit'};
    normalizeNext();
    if(Date.now()<nextTs) return {nextAt:nextTs,status:'wacht op sessiecontrole'};
    if(gateVisible()){
      overlaySince=0; lastOverlaySignature=''; nextTs=Date.now()+15_000; GM_Set(K_NEXTTS,nextTs);
      ui('Planner gepauzeerd zolang login/captcha zichtbaar is');
      return {nextAt:nextTs,status:'sessie/gate zichtbaar'};
    }

    normalizeFixedDue();
    if(fixedRefreshOn && Date.now()>=fixedRefreshDue){
      if(!fixedRefreshPendingSince) fixedRefreshPendingSince=Date.now();
      const forced=Date.now()-fixedRefreshPendingSince>=FIXED_MAX_DEFER_MS;
      if((!forced && safeToRefresh()) || (forced && safeForForcedPeriodicRefresh())){
        const reason=forced?'vaste refresh na maximale uitstel':'vaste periodieke refresh';
        if(doSafeRefresh(reason, forced)){
          fixedRefreshDue=Date.now()+fixedRefreshMinutes*60_000; fixedRefreshPendingSince=0; GM_Set(K_FIXED_DUE,fixedRefreshDue);
          return {delayMs:PERIOD_MS,status:'vaste refresh'};
        }
      }
      nextTs=Date.now()+5000; GM_Set(K_NEXTTS,nextTs);
      ui(forced?'Vaste refresh wacht alleen nog op popup/invoer':'Vaste refresh pending: actieve stap eerst afronden');
      return {nextAt:nextTs,status:'vaste refresh pending'};
    }

    if(freezeRecoveryOn){
      const state=freezeVisualState();
      if(state.candidate){
        // Alleen echte voortgang reset de 20s teller. Een stale .jqi/.jqiform mag
        // hem dus niet meer eeuwig op nul houden doordat hij simpelweg bestaat.
        if(state.signature!==lastOverlaySignature){
          lastOverlaySignature=state.signature;
          overlaySince=Date.now();
        }
        if(!overlaySince) overlaySince=Date.now();
        const frozenFor=Date.now()-overlaySince;
        if(frozenFor>=FREEZE_CONFIRM_MS){
          if(doFreezeRefresh(state.reason||'wazig/grijs scherm zonder voortgang')){
            return {delayMs:PERIOD_MS,status:'freeze recovery refresh'};
          }
        }
        nextTs=Date.now()+3000; GM_Set(K_NEXTTS,nextTs);
        ui(`Freeze Recovery controle (${fmt(Math.max(0,FREEZE_CONFIRM_MS-frozenFor))})`);
        return {nextAt:nextTs,status:'freeze wordt geverifieerd'};
      }
      overlaySince=0; lastOverlaySignature='';
    }

    const idleFor=Date.now()-lastActivity;
    if(idleRefreshOn && idleFor>=idleMinutes*60000){
      if(safeToRefresh() && doSafeRefresh(`${idleMinutes} minuten idle`)) return {delayMs:PERIOD_MS,status:'smart idle refresh'};
      // Niet veilig: stel uit en begin niet opnieuw vanaf nul; zodra vrij wordt alsnog vernieuwd.
      nextTs=Date.now()+15_000; GM_Set(K_NEXTTS,nextTs);
      ui('Idle refresh pending: planner/module/popup eerst afronden');
      return {nextAt:nextTs,status:'idle refresh wacht op veilige planner-idle'};
    }

    nextTs=Date.now()+PERIOD_MS; GM_Set(K_NEXTTS,nextTs);
    ui('Sessie geldig; timers bijgewerkt');
    return {nextAt:nextTs,status:'sessie geldig'};
  }

  block.querySelector('#rfToggle').addEventListener('click',()=>active?stop():start());
  // v5.8.52: de vaste refresh-schakelaar werkt direct en persistent.
  // Voorheen werd de checkbox pas bij 'Save' naar GM storage geschreven; daardoor
  // bleef de lopende timer zichtbaar en kwam de checkbox na een refresh terug.
  block.querySelector('#rfFixedOn').addEventListener('change',()=>{
    fixedRefreshOn=!!block.querySelector('#rfFixedOn').checked;
    fixedRefreshPendingSince=0;
    fixedRefreshDue=fixedRefreshOn ? Date.now()+fixedRefreshMinutes*60_000 : 0;
    GM_Set(K_FIXED_ON,fixedRefreshOn);
    GM_Set(K_FIXED_DUE,fixedRefreshDue);
    ui(fixedRefreshOn?'Vaste periodieke refresh aangezet':'Vaste periodieke refresh uitgezet');
  });
  block.querySelector('#rfSave').addEventListener('click',save);
  unsafeWindow.mrbV11Refresh={
    isRunning(){ return !!active; }, nextAt(){ normalizeNext(); return active?nextTs:Date.now()+PERIOD_MS; }, wake,
    safeToRefresh, markActivity
  };
  async function sessionRefreshUnifiedTask(){
    if(active) await wake();
    ui();
  }
  normalizeNext(); normalizeFixedDue(); ui();
  mrbSetInterval(sessionRefreshUnifiedTask,3000);
})();
// =====================================================================
// =====================================================================
// XX) FILL LACKEY (6 uur) — LEAN
// Empty Cars en Ship Cars zijn volledig verwijderd.
// =====================================================================
;(function FillLackeyLean(){
  const K_ON='fl_running', K_NEXT='fl_nextAt';
  const PERIOD_MS=6*60*60*1000;
  let running=!!GM_Get(K_ON,false);
  let nextAt=Number(GM_Get(K_NEXT,0))||0;
  let busy=false;

  const block=addBlock(`
    <h4>Fill lackey</h4>
    <div class="gm-row" style="align-items:center;gap:8px;">
      <button id="flToggle" class="gm-btn">${running?'Stop':'Start'}</button>
      <div id="flStatus" class="gm-status" style="margin:0;"></div>
    </div>
    <div class="gm-row" style="margin-top:6px;"><div id="flNext" style="font-size:12px;opacity:.9;"></div></div>
  `,'xx-fill-lackey');

  const sleep=ms=>new Promise(r=>mrbSetTimeout(r,ms));
  const fmt=ts=>ts?new Date(ts).toLocaleString():'-';
  function paint(msg=''){
    const btn=block.querySelector('#flToggle'), st=block.querySelector('#flStatus'), nx=block.querySelector('#flNext');
    if(btn) btn.textContent=running?'Stop':'Start';
    if(st) st.innerHTML=msg || (running?'<span class="ok">✅ Actief</span>':'<span class="bad">⛔</span>');
    if(nx) nx.textContent=`Volgende run: ${running?fmt(nextAt):'-'}`;
  }
  function plan(ts){ nextAt=ts; GM_Set(K_NEXT,nextAt); paint(); }
  const RETRY_MS=5*60*1000;
  const RETRY_LIMIT=2;
  const RETRY_COOLDOWN_MS=30*60*1000;
  let consecutiveErrors=0;
  const PAGE_READY_TIMEOUT=30000;
  const FILL_COMPLETE_TIMEOUT=25000;
  function loadLackeys(){
    try { return unsafeWindow.mrbNavigate?.('/?module=Lackeys',{source:'fill-lackey'}) === true; } catch(_) { return false; }
  }
  function lackeysDomReady(){
    const text=String(document.querySelector('#game_container')?.innerText || document.body?.innerText || '');
    const hasNames=/\bSpats\b/i.test(text) && /\bNoodles\b/i.test(text);
    const hasControls=!!document.querySelector(
      '[data-lackey="1"][data-action="send"], [data-lackey="1"][data-action="hire"], '+
      '[data-lackey="2"][data-action="send"], [data-lackey="2"][data-action="hire"]'
    );
    return hasNames && hasControls;
  }
  async function waitForLackeysPage(timeout=PAGE_READY_TIMEOUT){
    const start=Date.now();
    while(running && Date.now()-start<timeout){
      if(lackeysDomReady()) return true;
      await sleep(200);
    }
    return false;
  }
  async function waitForFillButton(timeout=10000){
    const start=Date.now();
    while(running && Date.now()-start<timeout){
      const el=document.querySelector('#btnFillAllLackeysInline');
      if(el && (el.offsetParent!==null || el.getClientRects().length)) return el;
      await sleep(150);
    }
    return null;
  }
  async function waitForFillComplete(btn, timeout=FILL_COMPLETE_TIMEOUT){
    const start=Date.now();
    let started=false;
    while(running && Date.now()-start<timeout){
      const filling=!!btn?.disabled || /filling/i.test(String(btn?.value || btn?.textContent || ''));
      if(filling) started=true;
      if(started && !filling) return true;
      await sleep(150);
    }
    return false;
  }
  async function runOnce(){
    if(!running||busy) return;
    busy=true; paint('<span class="ok">▶ Lackeys…</span>');
    try{
      if(!lackeysDomReady()){
        paint('<span class="ok">▶ Lackeys laden…</span>');
        loadLackeys();
      }
      const pageReady=await waitForLackeysPage();
      if(!pageReady) throw new Error('Lackeys-pagina werd niet volledig geladen.');

      const btn=await waitForFillButton();
      if(!btn) throw new Error('Fill all lackeys knop niet gevonden op geladen Lackeys-pagina.');
      if(unsafeWindow.mrbManualControl?.isPaused?.()) throw new Error('Handmatige bediening actief; automatische Lackey-actie geannuleerd.');
      if(unsafeWindow.mrbSessionSafeMode?.active?.()) throw new Error('Sessie niet actief; automatische Lackey-actie geannuleerd.');

      paint('<span class="ok">▶ Lackeys bijvullen…</span>');
      btn.click();
      const completed=await waitForFillComplete(btn);
      if(!completed) throw new Error('Fill all lackeys actie gaf geen bevestigde afronding.');

      consecutiveErrors=0;
      plan(Date.now()+PERIOD_MS);
      paint('<span class="ok">✅ Lackeys bijgewerkt</span>');
    }catch(e){
      console.warn('[FillLackeyLean]',e);
      consecutiveErrors+=1;
      const wait=consecutiveErrors>=RETRY_LIMIT?RETRY_COOLDOWN_MS:RETRY_MS;
      if(consecutiveErrors>=RETRY_LIMIT) consecutiveErrors=0;
      plan(Date.now()+wait);
      paint(`<span class="bad">⛔ Lackey-run afgebroken — nieuwe poging over ${Math.round(wait/60000)} min</span>`);
    }finally{ busy=false; }
  }
  block.querySelector('#flToggle')?.addEventListener('click',()=>{
    running=!running; GM_Set(K_ON,running);
    if(running){ nextAt=Date.now(); GM_Set(K_NEXT,nextAt); paint(); }
    else paint();
  });
  async function fillLackeyUnifiedTask(){
    if(!running||busy)return;
    if(!nextAt) plan(Date.now()+500);
    if(Date.now()>=nextAt) await runOnce();
  }
  unsafeWindow.mrbFillLackey=Object.freeze({
    state:()=>({running,busy,nextAt})
  });
  paint();
  if(running && (!nextAt || nextAt<Date.now())) plan(Date.now()+500);
  // Enige runtime-aansturing: een task in de centrale Unified timerkernel.
  mrbSetInterval(fillLackeyUnifiedTask,3000);
})();

// Lackeys knoppen "Fill all lackeys" + "Start lackeys"
// =====================================================================
// [SPRINT 3.1 HOTFIX] War modules en Milestones hersteld na te brede opschoning.
;(function PrefillCombined(){
  // Detectives keys
  const K_NAME     = 'ta_detectives_name';
  const K_BULLETS  = 'ta_detectives_bullets';
  const K_MINUTES  = 'ta_detectives_minutes'; // ✅ SH timer

  // Blood buy key
  const K_BBMODE   = 'bloedbankPrefillMode'; // '16' | 'Free'

  const getV = (k,d)=> (typeof GM_getValue === 'function') ? GM_getValue(k,d) : GM_Get(k,d);
  const setV = (k,v)=> (typeof GM_setValue === 'function') ? GM_setValue(k,v) : GM_Set(k,v);

  let targetName = String(getV(K_NAME, '') || '');
  let bulletsAmt = String(getV(K_BULLETS, '') || '');
  let shMinutes  = String(getV(K_MINUTES, '') || ''); // ✅ SH timer value
  let bbMode     = String(getV(K_BBMODE, 'Free') || 'Free'); // '16' | 'Free'

  const block = addBlock(`
    <h4>Prefill</h4>

    <div class="gm-row" style="gap:8px;align-items:center;flex-wrap:wrap;">
      <label style="display:flex;align-items:center;gap:6px;">
        Target
        <input id="taName" type="text" class="gm-input" placeholder="naam..." value="${escapeHtml(targetName)}" style="width:160px;">
      </label>

      <label style="display:flex;align-items:center;gap:6px;">
        Amount
        <input id="taBullets" type="text" class="gm-input" placeholder="kogels..." value="${escapeHtml(bulletsAmt)}" style="width:110px;">
      </label>
    </div>

    <!-- ✅ SH timer onder bullets -->
    <div class="gm-row" style="gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px;">
      <label style="display:flex;align-items:center;gap:6px;">
        SH timer
        <input id="taMinutes" type="text" class="gm-input" placeholder="min..." value="${escapeHtml(shMinutes)}" style="width:110px;">
      </label>
    </div>

    <div style="margin:10px 0;border-top:1px solid rgba(255,255,255,0.12)"></div>

    <div style="font-weight:bold;margin-bottom:6px;">Blood buy</div>
    <div class="gm-row" style="gap:14px;flex-wrap:wrap;">
      <label style="display:flex;align-items:center;gap:6px;">
        <input type="radio" name="bbmode" value="16" ${bbMode==='16'?'checked':''}> <span>16</span>
      </label>
      <label style="display:flex;align-items:center;gap:6px;">
        <input type="radio" name="bbmode" value="Free" ${bbMode!=='16'?'checked':''}> <span>Free</span>
      </label>
    </div>
  `,'14-prefill');

  function escapeHtml(s){
    return String(s ?? '').replace(/[&<>"']/g, m => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[m]));
  }

  function pickVisible(nodeList){
    const arr = [...nodeList];
    return arr.find(el =>
      el &&
      el.type !== 'hidden' &&
      el.offsetParent !== null &&
      getComputedStyle(el).visibility !== 'hidden'
    ) || arr[0] || null;
  }

  // ---------------------------
  // Detectives: find inputs
  // ---------------------------
  function findNameInput(){
    return pickVisible(document.querySelectorAll('input[name="name"][autocomplete="off"], input[name="name"]'));
  }
  function findBulletsInput(){
    return pickVisible(document.querySelectorAll('input[name="bullets"][autocomplete="off"], input[name="bullets"]'));
  }
  function findMinutesInput(){
    // ✅ jouw input + fallback
    return pickVisible(document.querySelectorAll(
      '#detectives-minutes-input, input[name="minutes"], input#detectives-minutes-input[name="minutes"]'
    ));
  }

  function setInputValue(el, val){
    if (!el) return;
    if (String(el.value ?? '') === String(val ?? '')) return; // extra guard
    el.value = val;
    el.setAttribute('value', val);
    el.dispatchEvent(new Event('input',  { bubbles:true }));
    el.dispatchEvent(new Event('change', { bubbles:true }));
  }

  // ---------------------------
  // Blood buy: find input
  // ---------------------------
  function getUnits(){
    return document.querySelector('#UnitsToBuy') || document.querySelector('input[name="UnitsToBuy"]');
  }

  // ---------------------------
  // Apply (both) with guards
  // ---------------------------
  function applyDetectives(){
    const nameEl    = findNameInput();
    const bulletsEl = findBulletsInput();
    const minutesEl = findMinutesInput();

    // Alleen als er iets van Detectives te vinden is
    if (!nameEl && !bulletsEl && !minutesEl) return;

    // Prefill alleen als opgeslagen waarde NIET leeg is
    if (nameEl && String(targetName).trim()){
      if (String(nameEl.value || '').trim() !== String(targetName).trim()){
        setInputValue(nameEl, targetName);
      }
    }
    if (bulletsEl && String(bulletsAmt).trim()){
      if (String(bulletsEl.value || '').trim() !== String(bulletsAmt).trim()){
        setInputValue(bulletsEl, bulletsAmt);
      }
    }
    // ✅ SH timer
    if (minutesEl && String(shMinutes).trim()){
      if (String(minutesEl.value || '').trim() !== String(shMinutes).trim()){
        setInputValue(minutesEl, shMinutes);
      }
    }
  }

  function applyBloodBuy(){
    const el = getUnits();
    if (!el) return;

    if (bbMode === '16'){
      if (String(el.value || '').trim() !== '16'){
        setInputValue(el, '16');
      }
    }
    // bbMode === 'Free' => niets overrulen
  }

  function applyAll(){
    applyDetectives();
    applyBloodBuy();
  }

  // ---------------------------
  // UI events
  // ---------------------------
  const nameInp = block.querySelector('#taName');
  const bulInp  = block.querySelector('#taBullets');
  const minInp  = block.querySelector('#taMinutes'); // ✅

  if (nameInp){
    nameInp.addEventListener('input', (e)=>{
      targetName = String(e.target.value || '');
      setV(K_NAME, targetName);
      applyAll();
    });
  }

  if (bulInp){
    bulInp.addEventListener('input', (e)=>{
      bulletsAmt = String(e.target.value || '');
      setV(K_BULLETS, bulletsAmt);
      applyAll();
    });
  }

  if (minInp){
    minInp.addEventListener('input', (e)=>{
      shMinutes = String(e.target.value || '');
      setV(K_MINUTES, shMinutes);
      applyAll();
    });
  }

  block.querySelectorAll('input[name="bbmode"]').forEach(inp=>{
    inp.addEventListener('change', (e)=>{
      bbMode = (e.target.value === '16') ? '16' : 'Free';
      setV(K_BBMODE, bbMode);
      applyAll();
    });
  });

  // ---------------------------
  // Observer (SPA/partial reloads) - debounced
  // ---------------------------
  let tObs = null;
  const mo = new MRBPerfMutationObserver(()=>{
    if (tObs) return;
    tObs = mrbSetTimeout(()=>{
      tObs = null;
      applyAll();
    }, 200);
  });

  mo.observe(document.documentElement, { childList:true, subtree:true });

  applyAll();
})();

// =====================================================================
// 15) SNIPER
// =====================================================================
;(function Sniper(){
  const K_RUN             = 'sniper_running';
  const K_PREFILL_BULLETS = 'ta_detectives_bullets';
  const K_CHECK_MS        = 'sniper_check_ms'; // ✅ 5s / 10s keuze

  const LOOP_MS        = 400;    // lichtgewicht tick (geen DOM-scan spam)
  const AFTER_SET_MS   = 80;
  const AFTER_KILL_MS  = 150;

  const getV = (k,d)=> (typeof GM_getValue === 'function') ? GM_getValue(k,d) : GM_Get(k,d);
  const setV = (k,v)=> (typeof GM_setValue === 'function') ? GM_setValue(k,v) : GM_Set(k,v);

  let running = !!getV(K_RUN, false);
  let busy = false;
  let timerId = null;

  // ✅ instelbaar via radio (default 10s)
  const normCheckMs = (v)=>{
    const n = Number(v);
    return (n === 5000 || n === 10000) ? n : 10000;
  };
  let checkEveryMs = normCheckMs(getV(K_CHECK_MS, 10000));

  let nextCheckTs = 0;
  let flipRoute = false;     // option B toggle
  let lastShotName = '';
  let lastShotTs = 0;

  // ---- UI ----
  const block = addBlock(`
    <h4>Sniper</h4>
    <div class="gm-row" style="gap:8px;align-items:center;">
      <button id="snToggle" class="gm-btn">${running?'Stop':'Start'}</button>
      <div id="snStatus" class="gm-status" style="margin:0;">
        ${running?'<span class="ok">✅ Actief</span>':'<span class="bad">⛔</span>'}
      </div>
    </div>

    <div class="gm-row" style="margin-top:6px; gap:10px; align-items:center; flex-wrap:wrap;">
      <div style="font-size:12px;opacity:.9;">Check:</div>
      <label style="display:flex;gap:6px;align-items:center;">
        <input type="radio" name="snCheck" value="5000"> 5s
      </label>
      <label style="display:flex;gap:6px;align-items:center;">
        <input type="radio" name="snCheck" value="10000"> 10s
      </label>
      <div id="snCheckLabel" style="font-size:12px;opacity:.85;margin-left:auto;"></div>
    </div>

    <div class="gm-row" style="margin-top:6px;">
      <div id="snInfo" style="opacity:.9;font-size:12px;">Laatste target: <b>-</b></div>
    </div>
  `,'15-sniper');

  const q1=(s,r=document)=>r.querySelector(s);
  const qAll=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const sleep = (ms)=>new Promise(r=>mrbSetTimeout(r,ms));

  function setStatus(html){
    const st=q1('#snStatus',block);
    if(!st) return;
    st.innerHTML = html;
  }
  function setCheckLabel(){
    const el = q1('#snCheckLabel', block);
    if(!el) return;
    el.textContent = `Elke ${Math.round(checkEveryMs/1000)}s`;
  }
  function ui(){
    const btn=q1('#snToggle',block);
    if(btn) btn.textContent = running ? 'Stop' : 'Start';
    if(!running){
      setStatus('<span class="bad">⛔</span>');
    } else {
      setStatus('<span class="ok">✅ Actief</span>');
    }
    setCheckLabel();
  }
  function info(html){
    const el=q1('#snInfo',block);
    if(el) el.innerHTML = html;
  }

  // ---- Captcha ----
  function captchaActief(){
    return document.getElementById('recaptcha-popup') !== null;
  }

  // ---- Error dialog detectie ----
  function isShown(el){
    if(!el) return false;
    try{
      const cs=getComputedStyle(el);
      if(cs.display==='none' || cs.visibility==='hidden' || Number(cs.opacity)===0) return false;
    }catch{}
    const r=el.getBoundingClientRect();
    return !!(r.width && r.height);
  }

  function hasErrorDialog(){
    const candidates = [
      ...qAll('.jqi, .jqibox, .jqiwrapper, .modal, .ui-dialog, .swal2-container, .sweet-alert'),
      ...qAll('[role="dialog"], [aria-modal="true"]')
    ];
    for(const root of candidates){
      if(!isShown(root)) continue;
      const txt=(root.textContent||'').toLowerCase();
      if(!txt.trim()) continue;
      if(txt.includes('error') || txt.includes('failed')) return true;
    }
    return false;
  }

  function stopShotFailed(){
    running = false;
    setV(K_RUN,false);
    if(timerId){ mrbClearInterval(timerId); timerId=null; }

    const btn=q1('#snToggle',block);
    if(btn) btn.textContent = 'Start';
    setStatus('<span class="bad" style="font-weight:700;">Shot failed</span>');
    info(`Laatste target: <b>${lastShotName||'-'}</b> — <b style="color:#ffb3b3;">Shot failed</b>`);
  }

  // ---- Hash routing (Option B) ----
  function onDetectives(){
    const s = (location.hash||'') + ' ' + (location.href||'');
    return /module=Detectives\b/i.test(s);
  }

  function goHashRoute(route){
    const wants = `#${route}`;
    const full = `${location.origin}/index.php${wants}`;
    const onIndex = (location.pathname || '').toLowerCase().endsWith('/index.php');

    try{
      if(onIndex){
        (unsafeWindow || window).location.hash = route;
      }else{
        (unsafeWindow || window).location.href = full;
      }
    }catch{
      if(onIndex) location.hash = route;
      else location.href = full;
    }
  }

  function goDetectivesForce(){
    const route = flipRoute ? '/?module=Detectives&action=display' : '/?module=Detectives';
    flipRoute = !flipRoute;
    goHashRoute(route);
  }

  // ---- FOUND parsing ----
  function findFoundName(){
    const rows = qAll('#detectives-hired-div table tr, #detectives-hired-div tr');
    for(const tr of rows){
      const td = tr.querySelector('td');
      if(!td) continue;
      const raw = String(td.textContent||'').replace(/\s+/g,' ').trim();
      const low = raw.toLowerCase();

      // TEST27E: NL en EN Detectives-resultaten ondersteunen.
      // NL voorbeeld: "22 detectives vonden Koek in Chicago."
      // EN voorbeeld: "22 detectives found Koek in Chicago."
      if(!/detectives\s+(?:found|vonden|hebben\s+.+?\s+gevonden)/i.test(raw)) continue;

      // Eerst expliciet uit de zin halen; dit is betrouwbaarder dan de positie van <b>.
      let m = raw.match(/detectives\s+found\s+([A-Za-z0-9_\-]+)\s+in\b/i);
      if(!m) m = raw.match(/detectives\s+vonden\s+([A-Za-z0-9_\-]+)\s+in\b/i);
      if(!m) m = raw.match(/detectives\s+hebben\s+([A-Za-z0-9_\-]+)\s+in\s+.+?\s+gevonden/i);
      if(m && m[1]) return m[1].trim();

      // Fallback voor layouts waarin de targetnaam apart vetgedrukt staat.
      const bs = [...td.querySelectorAll('b')].map(b=>String(b.textContent||'').trim()).filter(Boolean);
      for(const name of bs){
        if(!/^\d+$/.test(name) && !/detective/i.test(name)) return name;
      }
    }
    return '';
  }

  function pickVisible(els){
    return els.find(el =>
      el &&
      el.type !== 'hidden' &&
      el.offsetParent !== null &&
      getComputedStyle(el).visibility !== 'hidden'
    ) || els[0] || null;
  }

  function setInputValue(el, val){
    if(!el) return;
    el.value = val;
    el.setAttribute('value', val);
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
  }

  function clickKillIfPresent(){
    // TEST27E: scope expliciet op het Detectives shoot-formulier uit de huidige NL-layout.
    const shootForm = document.querySelector('form[data-action="shoot"], form[data-shot]');
    const candidates = shootForm
      ? [...shootForm.querySelectorAll('input[type="submit"], button[type="submit"]')]
      : qAll('input[type="submit"], button[type="submit"]');
    const kill = pickVisible(candidates.filter(el => String(el.value||el.textContent||'').trim().toLowerCase()==='kill'));
    if(!kill) return false;

    const form = kill.form || kill.closest('form') || shootForm;
    try{ kill.focus(); }catch{}

    // Omerta's shoot-formulier eerst via de native submitter-route uitvoeren.
    try{
      if(form && typeof form.requestSubmit === 'function'){
        form.requestSubmit(kill);
        return true;
      }
    }catch{}

    try{ kill.click(); return true; }catch{}
    try{ if(form){ HTMLFormElement.prototype.submit.call(form); return true; } }catch{}
    return false;
  }

  async function doKill(name){
    const shootForm = document.querySelector('form[data-action="shoot"], form[data-shot]') || document;
    const nameEl    = pickVisible([...shootForm.querySelectorAll('input[name="name"][type="text"], input[name="name"]')]);
    const bulletsEl = pickVisible([...shootForm.querySelectorAll('input[name="bullets"][type="text"], input[name="bullets"]')]);

    if(nameEl) setInputValue(nameEl, name);

    const storedBullets = String(getV(K_PREFILL_BULLETS, '') || '').trim();
    if(bulletsEl && storedBullets){
      setInputValue(bulletsEl, storedBullets);
    }

    await sleep(AFTER_SET_MS);

    const didKill = clickKillIfPresent();
    if(didKill){
      lastShotName = name;
      lastShotTs = Date.now();
      info(`Laatste target: <b>${name}</b> — kill geklikt ✅`);
      await sleep(AFTER_KILL_MS);
    }
  }

  async function tick(){
    if(!running || busy) return;
    busy = true;
    try{
      // Captcha -> pauze
      if(captchaActief()){
        setStatus('<span class="bad" style="font-weight:600;">⏸ Captcha</span>');
        return;
      } else {
        setStatus('<span class="ok">✅ Actief</span>');
      }

      // Error -> stoppen
      if(hasErrorDialog()){
        stopShotFailed();
        return;
      }

      const now = Date.now();

      // ✅ elke (5/10)s: force refresh/check (option B)
      if(now >= nextCheckTs){
        nextCheckTs = now + checkEveryMs;
        info(`Laatste target: <b>${lastShotName||'-'}</b> — check…`);
        goDetectivesForce();
        return;
      }

      // Tussen checks door: als we op Detectives zijn, kijk of er FOUND is
      if(onDetectives()){
        const found = findFoundName();
        if(found){
          // anti-spam: dezelfde naam niet binnen 15s opnieuw proberen
          if(found === lastShotName && (Date.now()-lastShotTs) < 15000) return;

          info(`FOUND: <b>${found}</b> — kill…`);
          await doKill(found);
        }
      }
    } finally {
      busy = false;
    }
  }

  function start(){
    if(running) return;
    running=true;
    setV(K_RUN,true);
    ui();

    nextCheckTs = 0; // meteen checken bij start
    if(timerId) mrbClearInterval(timerId);
    timerId = mrbSetInterval(tick, LOOP_MS);
    mrbSetTimeout(tick, 50);
  }

  function stop(){
    running=false;
    setV(K_RUN,false);
    if(timerId){ mrbClearInterval(timerId); timerId=null; }
    ui();
  }

  // ✅ radio init + listeners
  function initRadio(){
    const radios = qAll('input[name="snCheck"]', block);
    for(const r of radios){
      if(Number(r.value) === checkEveryMs) r.checked = true;

      r.addEventListener('change', ()=>{
        if(!r.checked) return;
        checkEveryMs = normCheckMs(r.value);
        setV(K_CHECK_MS, checkEveryMs);

        // direct effect: volgende cyclus meteen opnieuw plannen
        nextCheckTs = 0;
        setCheckLabel();
        info(`Laatste target: <b>${lastShotName||'-'}</b> — check interval: <b>${Math.round(checkEveryMs/1000)}s</b>`);
      });
    }
    setCheckLabel();
  }

  q1('#snToggle',block).addEventListener('click', ()=> running ? stop() : start());
  initRadio();
  ui();
  if(running) start();
})();

// =====================================================================
// 9) ENTEREN
// =====================================================================
;(function Enteren(){
  const K_ON='enteren_on';
  const LOOP_MS = 2000;
  const AFTER_OK_MS = 120;    // kleine wacht om DOM te verversen na OK
  const AFTER_KILL_MS = 200;  // kleine wacht om popup te laten verschijnen

  let on = typeof GM_getValue==='function' ? GM_getValue(K_ON,false) : false;

  let it = null, mo = null;

  // --- Outcome alarm (1x) ---
  let outcomeAlerted = false;
  let audioCtx = null;

  function unlockAudio(){
    try{
      const AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return;
      if(!audioCtx) audioCtx = new AC();
      if(audioCtx.state === 'suspended') audioCtx.resume();

      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      g.gain.value = 0;
      o.connect(g); g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + 0.01);
    }catch{}
  }

  function beepOnce(){
    try{
      unlockAudio();
      if(!audioCtx) return;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type='square';
      o.frequency.setValueAtTime(880, audioCtx.currentTime);
      g.gain.setValueAtTime(0.2, audioCtx.currentTime);
      o.connect(g); g.connect(audioCtx.destination);
      o.start();
      mrbSetTimeout(()=>{ try{o.stop();}catch{}; try{g.disconnect();}catch{} }, 300);
    }catch{}
  }

  function speakShotDone(){
    try{
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance("Shot is done.");
      u.rate=1; u.pitch=1; u.volume=1;
      speechSynthesis.speak(u);
    }catch{}
  }

  function fireOutcomeAlertOnce(){
    if (outcomeAlerted) return;
    outcomeAlerted = true;
    beepOnce();
    speakShotDone();
  }

  // UI block (Reset-knop verwijderd)
  const block = addBlock(`
    <h4>Enteren</h4>
    <div class="gm-row" style="gap:8px;align-items:center;">
      <button id="enToggle" class="gm-btn">${on?'Stop':'Start'}</button>
      <div id="enStatus" class="gm-status" style="margin:0;">
        ${on?'<span class="ok">✅ Actief</span>':'<span class="bad">⛔</span>'}
      </div>
    </div>
  `,'09-enteren');

  function setPersist(v){ try{ if(typeof GM_setValue==='function') GM_setValue(K_ON,v);}catch{} }

  const sleep = (ms)=>new Promise(r=>mrbSetTimeout(r,ms));
  const q1=(s,r=document)=>r.querySelector(s);
  const qAll=(s,r=document)=>Array.from(r.querySelectorAll(s));

  function isShown(el){
    if(!el) return false;
    try{
      const cs = getComputedStyle(el);
      if(cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
    }catch{}
    const r = el.getBoundingClientRect();
    return !!(r.width && r.height);
  }

  function ui(reason=''){
    const btn=q1('#enToggle',block), st=q1('#enStatus',block);
    if(btn) btn.textContent=on?'Stop':'Start';
    if(st)  st.innerHTML  = on
      ? '<span class="ok">✅ Actief</span>'
      : `<span class="bad">⛔</span>${reason}`;
  }

  // -------- Outcome detectie (FIX) --------
  function findVisibleOutcomeDialog(){
    const needles = ['outcome']; // indien nodig kun je hier extra woorden toevoegen
    const candidates = [
      ...qAll('.jqi, .jqibox, .jqiwrapper, .modal, .ui-dialog, .swal2-container, .sweet-alert'),
      ...qAll('[role="dialog"], [aria-modal="true"]')
    ];

    for(const root of candidates){
      if(!isShown(root)) continue;
      const txt = (root.textContent || '').toLowerCase();
      if(needles.some(n => txt.includes(n))) return root;
    }
    return null;
  }

  function hasOutcome(){
    return !!findVisibleOutcomeDialog();
  }

  // Deze gebruiken we om NOOIT “OK” te klikken als er echt een zichtbare outcome popup staat
  function hasVisibleOutcomeEvenIfIgnored(){
    return !!findVisibleOutcomeDialog();
  }

  function clickOkIfPresent(){
    if (hasVisibleOutcomeEvenIfIgnored()) return false; // nooit OK bij zichtbare Outcome
    const jqOK = q1('button.jqidefaultbutton');
    if (jqOK && /^(ok|oke|okay)$/i.test((jqOK.textContent||'').trim())) { jqOK.click(); return true; }
    const btn = qAll('button, input[type="button"], input[type="submit"]')
      .find(b=>{
        const t=(b.value||b.textContent||'').trim().toLowerCase();
        return isShown(b) && /^(ok|oke|okay|close|sluiten)$/i.test(t);
      });
    if(btn){ btn.click(); return true; }
    return false;
  }

  function clickKillIfPresent(){
    const kill = qAll('input[type="submit"]').find(el => (el.value||'').trim()==='Kill' && isShown(el));
    if (kill){ try{ kill.click(); return true; }catch{} }
    return false;
  }

  async function tick(){
    if (!on) return;

    // 1) Stop direct bij Outcome + alarm 1x
    if (hasOutcome()){
      fireOutcomeAlertOnce();
      stop(' (Outcome)');
      return;
    }

    // 2) Sluit bestaande Error-popup
    if (clickOkIfPresent()){ await sleep(AFTER_OK_MS); }

    if (!on) return;
    if (hasOutcome()){
      fireOutcomeAlertOnce();
      stop(' (Outcome)');
      return;
    }

    // 3) Klik Kill
    const didKill = clickKillIfPresent();

    if (didKill){
      await sleep(AFTER_KILL_MS);
      if (hasOutcome()){
        fireOutcomeAlertOnce();
        stop(' (Outcome)');
        return;
      }
      // 4) Sluit de zojuist ontstane Error-popup meteen
      clickOkIfPresent();
    }
  }

  function start(){
    if (on) return;
    on = true; setPersist(true);

    // reset 1x alarm op start
    outcomeAlerted = false;

    unlockAudio();
    try{ document.addEventListener('click', unlockAudio, { once:true, capture:true }); }catch{}

    ui();
    it = mrbSetInterval(tick, LOOP_MS);

    // Snelle detectie van Outcome zonder op volgende tick te wachten
    try{
      mo = new MRBPerfMutationObserver(()=>{
        if(on && hasOutcome()){
          fireOutcomeAlertOnce();
          stop(' (Outcome)');
        }
      });
      mo.observe(document.body, {childList:true, subtree:true, characterData:true});
    }catch{}

    mrbSetTimeout(tick, 50);
  }

  function stop(reason=''){
    if (!on) return;
    on=false; setPersist(false);
    if (it){ mrbClearInterval(it); it=null; }
    if (mo){ try{ mo.disconnect(); }catch{} mo=null; }
    ui(reason);
  }

  // Knop
  q1('#enToggle',block).addEventListener('click', ()=>{ on ? stop() : start(); });

  ui();
  if (on) start();
})();

// =====================================================================
// 10) MILESTONES — V10.0.1 ROBUUSTE POPUP/PLANNER FLOW
// =====================================================================
;(function MilestonesV1001(){
  'use strict';

  const K_ACTIVE='mc_active', K_COUNTERS='mc_counters';
  const OWNER='v10-milestones';
  const saved=GM_Get(K_COUNTERS,{Bullets:0,RP:0,BO:0,'Rank Progress':0,Bustouts:0});
  let counts={
    Bullets:Number(saved.Bullets||0),
    RP:Number((saved.RP ?? saved['Rank Progress'])||0),
    BO:Number((saved.BO ?? saved.Bustouts)||0)
  };
  let active=!!GM_Get(K_ACTIVE,false);
  let busy=false;
  let lastAction=0;
  let plannerRegistered=false;
  let localNextAt=Number(GM_Get('mrb_milestones_local_next_at',0))||0;

  const block=addBlock(`
    <h4>Milestones</h4>
    <div class="gm-row">
      <button id="mcToggle" class="gm-btn">${active?'Stop':'Start'}</button>
      <div id="mcStatus" class="gm-status" style="margin:0;"></div>
    </div>
    <div class="gm-row" style="gap:12px;margin-top:6px;">
      <div>Bullets: <b id="mcB">${counts.Bullets}</b></div>
      <div>RP: <b id="mcR">${counts.RP}</b></div>
      <div>BO: <b id="mcU">${counts.BO}</b></div>
    </div>
    <div id="mcInfo" style="font-size:11px;margin-top:5px;opacity:.9;">-</div>
  `,'10-milestones');

  const sleep=ms=>new Promise(r=>mrbSetTimeout(r,ms));
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
  const visible=el=>!!(el && el.offsetParent !== null && !el.disabled);
  function q(sel,root=document){ return root?.querySelector?.(sel)||null; }
  function setInfo(s){ const el=q('#mcInfo',block); if(el) el.textContent=s||'-'; }
  function ui(){
    const btn=q('#mcToggle',block), st=q('#mcStatus',block);
    if(btn) btn.textContent=active?'Stop':'Start';
    if(st) st.innerHTML=active?'<span class="ok">✅ Actief — V10</span>':'<span class="bad">⛔ Uit</span>';
  }
  function saveCounters(){
    GM_Set(K_COUNTERS,counts);
    const a=q('#mcB',block),b=q('#mcR',block),c=q('#mcU',block);
    if(a)a.textContent=counts.Bullets;if(b)b.textContent=counts.RP;if(c)c.textContent=counts.BO;
  }
  function keyFor(name){
    const s=clean(name).toLowerCase();
    if(s.includes('rank'))return 'RP';
    if(s.includes('bust'))return 'BO';
    if(s.includes('bullet')||s.includes('kogel'))return 'Bullets';
    return null;
  }
  function planner(){ return unsafeWindow.mrbV9Planner||null; }
  function acquire(){ const p=planner(); return !p || p.acquireNavigation(OWNER,45000); }
  function touch(){ try{ planner()?.touchNavigation?.(OWNER,45000); }catch(e){} }
  function release(){ try{ planner()?.releaseNavigation?.(OWNER); }catch(e){} }
  function loadPage(path){
    if (unsafeWindow.mrbSessionSafeMode?.active?.()) return false;
    touch();
    if (unsafeWindow.mrbNavigate?.(path,{owner:OWNER,source:'milestones',ttl:45000})) return true;
    try{ unsafeWindow.omerta?.GUI?.container?.loadPage?.(path); return; }catch(e){}
    location.href=path;
  }
  function onMilestones(){
    return /(?:[?&#]|\/)(?:module=)?Milestone\b/i.test(String(location.href)) ||
      !!document.querySelector('.module_Milestones_box, a[href*="module=Milestone"][href*="action=Redeem"]');
  }
  function popupRoot(){
    const candidates=[...document.querySelectorAll('.Milestones_popup_top, .jqi, [role="dialog"], .modal, div')];
    return candidates.find(el=>{
      if(!visible(el))return false;
      const t=clean(mrbPtText(el.innerText||el.textContent||''));
      return /COLLECT MILESTONE|milestone to collect|mijlpaal.*(?:ophalen|verzamelen)|mijlpaal beschikbaar/i.test(t) &&
             /VIEW MILESTONES|BEKIJK.*MIJLPALEN|MIJLPALEN|MILESTONES/i.test(t);
    })||null;
  }
  function findViewButton(root=popupRoot()||document){
    return [...root.querySelectorAll('button,a,input[type="button"],input[type="submit"]')]
      .find(el=>visible(el) && /VIEW\s*MILESTONES|BEKIJK\s*MIJLPALEN|MIJLPALEN\s*BEKIJKEN/i.test(clean(mrbPtLabel(el.value||el.textContent||el.getAttribute('title')||''))))||null;
  }
  function robustClick(el){
    if(!el)return false;
    try{ el.focus(); }catch(e){}
    try{ el.click(); return true; }catch(e){}
    try{
      ['mousedown','mouseup','click'].forEach(type=>el.dispatchEvent(new MouseEvent(type,{bubbles:true,cancelable:true,view:window})));
      return true;
    }catch(e){}
    return false;
  }
  async function waitUntil(test,timeout=12000,step=150){
    const end=Date.now()+timeout;
    while(Date.now()<end){ const v=test(); if(v)return v; await sleep(step); }
    return null;
  }
  function redeemLinks(){
    return [...document.querySelectorAll('a,button,input[type="button"],input[type="submit"]')]
      .filter(el=>visible(el))
      .map(el=>({
        el,
        href:el.getAttribute?.('href')||'',
        txt:clean(mrbPtLabel(el.value||el.textContent||'')),
        box:el.closest?.('.module_Milestones_box, .milestone, .box, article, tr, div')
      }))
      .filter(x=>/OPHALEN|COLLECT|REDEEM/i.test(x.txt) && (/action=Redeem/i.test(x.href)||/OPHALEN|COLLECT|REDEEM/i.test(x.txt)));
  }
  async function redeemAll(){
    const links=redeemLinks();
    if(!links.length){ setInfo('Geen mijlpalen om op te halen.'); return 0; }
    let done=0;
    for(const item of links){
      touch();
      const name=clean(item.box?.querySelector?.('h4,h3,.title')?.textContent||item.box?.textContent||'');
      const key=keyFor(name);
      if(item.href && /action=Redeem/i.test(item.href)){
        try{
          const url=new URL(item.href,location.href).href;
          const res=await fetch(url,{method:'POST',credentials:'include'});
          if(!res.ok) throw new Error('HTTP '+res.status);
          done++;
          if(key)counts[key]=(counts[key]||0)+1;
        }catch(e){
          if(robustClick(item.el)){ done++; if(key)counts[key]=(counts[key]||0)+1; await sleep(500); }
        }
      }else if(robustClick(item.el)){
        done++; if(key)counts[key]=(counts[key]||0)+1; await sleep(500);
      }
    }
    saveCounters();
    setInfo(`${done} mijlpaal/mijlpalen opgehaald.`);
    return done;
  }
  async function processPopup(){
    if(!active||busy||Date.now()-lastAction<1200)return false;
    const root=popupRoot();
    if(!root)return false;
    if(!acquire()){ setInfo('Wacht op vrije navigatie…'); return false; }
    busy=true;lastAction=Date.now();
    try{
      setInfo('Milestone-popup gevonden — openen…');
      const btn=findViewButton(root);
      if(!btn)throw new Error('VIEW MILESTONES-knop niet gevonden');
      if(!robustClick(btn))throw new Error('VIEW MILESTONES kon niet worden aangeklikt');
      touch();
      await waitUntil(()=>onMilestones(),12000,200);
      await sleep(800);
      await redeemAll();
      await sleep(1200);
      loadPage('/information.php');
      return true;
    }catch(e){
      setInfo('Fout: '+clean(e?.message||e));
      try{ unsafeWindow.mrbV9Diagnostics?.add?.('Milestones',clean(e?.stack||e),'v10.0.1'); }catch(_){}
      return false;
    }finally{
      busy=false;
      mrbSetTimeout(release,1500);
    }
  }
  async function hardCheck(){
    if(!active)return {delayMs:30000,status:'module staat uit'};
    if(busy)return {delayMs:5000,status:'al bezig'};
    if(typeof gm_isGateVisible==='function' && gm_isGateVisible())return {delayMs:15000,status:'gate actief'};
    if(popupRoot()){ await processPopup(); return {delayMs:5000,status:'popup verwerkt'}; }
    if(!acquire())return {delayMs:5000,status:'wacht op navigatie'};
    busy=true;
    try{
      setInfo('Periodieke Milestones-controle…');
      if(!onMilestones())loadPage('/?module=Milestone');
      await waitUntil(()=>onMilestones(),12000,200);
      await sleep(700);
      const n=await redeemAll();
      if(n===0||onMilestones()){ await sleep(500); loadPage('/information.php'); }
      return {delayMs:50*60*1000,status:n?`${n} opgehaald`:'niets beschikbaar'};
    }finally{
      busy=false;mrbSetTimeout(release,1200);
    }
  }

  const observer=new MRBPerfMutationObserver(()=>{
    if(!active||busy)return;
    mrbClearTimeout(unsafeWindow.__mrbMilestonePopupDebounce);
    unsafeWindow.__mrbMilestonePopupDebounce=mrbSetTimeout(processPopup,350);
  });
  const milestoneRoot=document.querySelector('#game_container');
  if(milestoneRoot) observer.observe(milestoneRoot,{childList:true,subtree:true});
  mrbSetInterval(()=>{ if(active&&!busy&&popupRoot())processPopup(); },1000);


  // V10.0.4.24: zelfstandige Milestones-fallback.
  // De module blijft hierdoor werken als de centrale planner ontbreekt,
  // wel gekoppeld lijkt maar geen taken uitvoert, of na handmatige navigatie hapert.
  async function localMilestoneTick(){
    if(!active || busy) return;
    if(Date.now() < localNextAt) return;
    localNextAt = Date.now() + 15000;
    GM_Set('mrb_milestones_local_next_at', localNextAt);
    try{
      const result = await hardCheck();
      const delay = Math.max(5000, Number(result?.delayMs || 50*60*1000));
      localNextAt = Date.now() + delay;
      GM_Set('mrb_milestones_local_next_at', localNextAt);
    }catch(e){
      setInfo('Lokale controlefout: '+clean(e?.message||e));
      localNextAt = Date.now() + 30000;
      GM_Set('mrb_milestones_local_next_at', localNextAt);
    }
  }
  mrbSetInterval(localMilestoneTick,5000);

  q('#mcToggle',block)?.addEventListener('click',()=>{
    active=!active;GM_Set(K_ACTIVE,active);ui();
    if(active){ localNextAt=Date.now()+250; GM_Set('mrb_milestones_local_next_at',localNextAt); mrbSetTimeout(processPopup,50); mrbSetTimeout(localMilestoneTick,300); }
  });

  ui();saveCounters();
  if(active){ if(!localNextAt || localNextAt<Date.now()) localNextAt=Date.now()+1000; mrbSetTimeout(processPopup,300); mrbSetTimeout(localMilestoneTick,1200); }
})();


// =====================================================================
// 11) MOLOTOV BUYER
// =====================================================================
;(function MolotovBuyer(){
  const URL8='?module=Shop&action=display_section&id=8', URL0='?module=Shop&action=display_section&id=0';
  const WAIT_TO_0=610000, BACK_TO_8=5000, RENDER_PAUSE=400;

  let running=GM_Get('shop_running',false);
  let tA=null,tB=null;
  let gateTimer=null;

  // interne counters (blijven bestaan, maar NIET zichtbaar in menu)
  let qtyGrenade = null; // item 5
  let qtyMolotov = null; // item 6

  const block = addBlock(`
    <h4>Molotov</h4>
    <div class="gm-row">
      <button id="mbToggle" class="gm-btn">${running?'Stop':'Start'}</button>
      <div id="mbStatus" class="gm-status" style="margin:0;">
        ${running?'<span class="ok">✅ Actief</span>':'<span class="bad">⛔</span>'}
      </div>
    </div>
  `,'11-molotov');

  // lokale helpers
  const $  = (sel,root=block)=> (root||document).querySelector(sel);

  function ui(){
    const btn = $('#mbToggle');
    if(btn) btn.textContent = running ? 'Stop' : 'Start';
    const st = $('#mbStatus');
    if (st)  st.innerHTML   = running ? '<span class="ok">✅ Actief</span>' : '<span class="bad">⛔</span>';
  }

  function loadPage(t){
    if (unsafeWindow.mrbSessionSafeMode?.active?.()) return false;
    if (unsafeWindow.mrbNavigate?.(t,{source:'module'})) return true;
    try { if(unsafeWindow.mrbNavigate){ unsafeWindow.mrbNavigate(t,{source:'module'}); return; } } catch(e) {}
    if (t.startsWith('?')) location.search=t; else location.href=t;
  }

  // ---------- UITLOG-GUARD ----------
  function isLoggedOut(){ return gm_isGateVisible(); }

  function findKoop(id){
    return document.querySelector(`a[href*="module=Shop"][href*="action=buy_item"][href*="item=${id}"]`);
  }

  function readCnt(a){
    if(!a) return null;
    let n=a;
    for(let i=0;i<5 && n;i++){
      const m=(mrbPtText(n.textContent||'')).match(/Quantity:\s*(\d+)/i);
      if(m) return +m[1];
      n=n.parentElement;
    }
    const fr=a.closest('div')?.querySelector('div[style*="float: right"]');
    if(fr){
      const m=(mrbPtText(fr.textContent||'')).match(/Quantity:\s*(\d+)/i);
      if(m) return +m[1];
    }
    return null;
  }

  function updCounts(){
    const a5=findKoop(5), a6=findKoop(6);
    const n5=readCnt(a5), n6=readCnt(a6);

    if(n5!==null) qtyGrenade = n5;
    if(n6!==null) qtyMolotov = n6;

    // ✅ Auto-stop zodra Molotov 3/3 is
    if(qtyMolotov!==null && qtyMolotov>=3) stop('Molotov 3/3 bereikt');
  }

  function clickKoop(){
    // eerst echte aantallen lezen (kan meteen al stop triggeren)
    updCounts();
    if(!running) return false;

    // koop voorkeur: item 5, anders item 6
    let link=findKoop(5);
    if(!link) link=findKoop(6);

    if(link){
      link.click();

      // na klik: niet optellen in UI, maar later opnieuw lezen
      mrbSetTimeout(()=>{ if(running) updCounts(); }, 650);
      return true;
    }
    return false;
  }

  function cycle(){
    if(!running) return;

    // ✅ stop direct als login gedetecteerd is
    if (isLoggedOut()) return pauseForGate('Uitgelogd/Cloudflare gedetecteerd');

    loadPage(URL8);

    mrbSetTimeout(()=>{
      if(!running) return;
      if (isLoggedOut()) return pauseForGate('Uitgelogd/Cloudflare gedetecteerd');
      clickKoop();
    }, RENDER_PAUSE);

    mrbClearTimeout(tA); mrbClearTimeout(tB);
    tA=mrbSetTimeout(()=>{
      if(!running) return;
      if (isLoggedOut()) return pauseForGate('Uitgelogd/Cloudflare gedetecteerd');

      loadPage(URL0);

      tB=mrbSetTimeout(()=>{
        if(!running) return;
        if (isLoggedOut()) return pauseForGate('Uitgelogd/Cloudflare gedetecteerd');
        cycle();
      }, BACK_TO_8);

    }, WAIT_TO_0);
  }

  function start(){
    // ✅ Start weigeren als je uitgelogd bent
    if (!running && isLoggedOut()){
      running = false;
      GM_Set('shop_running', false);
      ui();
      console.warn('[Molotov-Buyer] Start geweigerd: je bent uitgelogd.');
      return;
    }

    if(running) return;
    running=true;
    GM_Set('shop_running',true);
    ui();
    cycle();
  }

  function pauseForGate(reason=''){
    if(!running) return;
    // pauze: stop huidige timers, maar laat running=true staan zodat hij vanzelf hervat
    mrbClearTimeout(tA); mrbClearTimeout(tB);
    if (gateTimer) mrbClearTimeout(gateTimer);
    ui();
    try{ console.warn('[Molotov-Buyer] Pauze (gate):', reason || gm_gateReason()); }catch{}
    gateTimer = mrbSetTimeout(()=>{
      if(!running) return;
      if (isLoggedOut()) return pauseForGate(reason);
      gateTimer = null;
      cycle();
    }, 5000);
  }

  function stop(reason=''){
    if(!running) return;
    running=false;
    GM_Set('shop_running',false);
    ui();
    mrbClearTimeout(tA); mrbClearTimeout(tB);
    try{ console.log('[Molotov-Buyer] Gestopt:', reason, { qtyGrenade, qtyMolotov }); }catch{}
  }

  const btn = $('#mbToggle');
  if(btn) btn.addEventListener('click', ()=>{ running ? stop('Handmatig') : start(); });

  ui();

  // ✅ init: als running=true maar je bent uitgelogd → uitzetten
  if (running){
    if (isLoggedOut()){
      pauseForGate('Uitgelogd/Cloudflare bij init');
    } else {
      cycle();
    }
  }
})();


// [VERWIJDERD] Spot Repair module verwijderd op verzoek.
// =====================================================================
// Lackeys knoppen "Fill all lackeys" + "Start lackeys"
// =====================================================================

(function LackeysInlineFillButton_persist(){
  if (unsafeWindow.__LF_BOUND__) return; // voorkom dubbel binden
  unsafeWindow.__LF_BOUND__ = true;

  const MAX_CREDITS = 999;

  // ---- Transfer Mercedes target cars
  const MERCEDES_TARGETS = new Set([
    'Mercedes-Benz W25',
    'Mercedes-Benz W25 Avus Streamliner',
    'Mercedes-Benz W125',
  ]);

  const sleep = (ms)=>new Promise(r=>mrbSetTimeout(r,ms));
  function onLackeys(){ return /[?&]module=Lackeys\b/i.test(location.href); }
  function readInt(el){
    if(!el) return 0;
    const s = (el.textContent ?? el.value ?? '').replace(/[.,\s]/g,'');
    const n = parseInt(s,10);
    return Number.isFinite(n) ? n : 0;
  }
  async function waitFor(sel, timeout=5000){
    const t0 = Date.now();
    while (Date.now()-t0 < timeout){
      const el = document.querySelector(sel);
      if (el) return el;
      await sleep(50);
    }
    return null;
  }

  function norm(s){ return String(s ?? '').trim(); }

  // --------- Guards om gelijktijdige runs te voorkomen ---------
  let busy = false;
  function isBusy(){ return busy; }
  function setBusy(v){ busy = v; }

  // --------- Credits vullen naar 999 voor bestaande lackeys ---------
  function lackeyIsWorking(lid){
    const statusEl = document.querySelector(`[data-lackey="${lid}"][data-info="status"]`);
    const text = String(statusEl?.textContent || statusEl?.value || '').replace(/\s+/g,' ').trim();
    if (!text) return false;

    // NL + EN statussen die aangeven dat de lackey echt actief aan het werk is.
    return /\b(working|work|werkt|werkend|aan het werk|active|actief|busy|bezig)\b/i.test(text) &&
           !/\b(not working|inactive|inactief|idle|vrij|gestopt|stopped|fired|ontslagen)\b/i.test(text);
  }

  async function fillOne(lid, onlyWorking=false){
    // ALS "Hire" zichtbaar is => lackey niet gehuurd => skip vullen.
    const hireBtn = document.querySelector(`input[type="button"][data-action="hire"][data-lackey="${lid}"]`);
    const hireVisible = !!(hireBtn && hireBtn.getClientRects().length > 0);
    if (hireVisible) return false;

    // Automatische startvulling: uitsluitend lackeys die op dit moment werken.
    if (onlyWorking && !lackeyIsWorking(lid)) return false;

    const td = document.querySelector(`td[data-lackey="${lid}"][data-info="credits"]`);
    if (!td) return false;

    const cur = readInt(td);
    if (cur >= MAX_CREDITS) return true;

    let need = MAX_CREDITS - cur;
    const poolEl = document.getElementById('lackey_credits_available');
    if (poolEl){
      const avail = readInt(poolEl);
      if (avail <= 0) return false;
      if (need > avail) need = avail;
    }
    if (need <= 0) return true;

    const openBtn = document.querySelector(`input.btn.btn-blue.btn-small[data-action="send"][data-lackey="${lid}"]`);
    if (!openBtn) return false; // Send credits niet beschikbaar => skip

    openBtn.click();

    const input = await waitFor(`input[name="l_credits"][data-number="true"]`, 3000);
    if (!input) return;

    input.value = String(need);
    input.dispatchEvent(new Event('input', {bubbles:true}));

    const sendBtn = document.querySelector('button[name="jqi_form_buttonSend"], input[name="jqi_form_buttonSend"], button[value="Send"], input[type="submit"][value="Send"]')
      || Array.from(document.querySelectorAll('.jqi button, .jqi input[type="button"], .jqi input[type="submit"], button, input[type="submit"]')).find(el => /^(send|verstuur|stuur)$/i.test(String(mrbPtLabel(el.value || el.textContent || '')).trim()) && el.offsetParent !== null);
    if (sendBtn) { sendBtn.click(); await sleep(600); return true; }
    return false;
  }

  async function fillAll(btn, onlyWorking=false){
    if (isBusy()) return;
    setBusy(true);
    if (btn){ btn.disabled = true; btn.value = 'Filling…'; }
    try{
      for (const lid of [1,2,3,4]){
        try{
          await fillOne(lid, onlyWorking);
        } catch(e){
          // als er tóch iets misgaat bij 1 lackey: sla over en ga door met de volgende
          console.warn('[Lackeys] fillOne error for lackey', lid, e);
        }
        await sleep(800);
      }
    } finally {
      if (btn){ btn.disabled = false; btn.value = 'Fill all lackeys'; }
      setBusy(false);
    }
  }

  // --------- Huren + direct 999 credits geven (Start lackeys) ---------
  async function hireOne(lid){
    // 1) Huur-knop
    const hireBtn = document.querySelector(`input[type="button"][data-action="hire"][data-lackey="${lid}"]`);
    if (!hireBtn) return; // niet zichtbaar / al gehuurd
    hireBtn.click();

    // 2) Offer
    const offerBtn = await waitFor(`button[name="jqi_hello_buttonOffer"], input[name="jqi_hello_buttonOffer"]`, 4000);
    if (!offerBtn) return;
    offerBtn.click();

    // 3) Credits -> 999
    const input = await waitFor(`input[name="l_credits"][data-number="true"]`, 4000);
    if (!input) return;
    input.value = String(MAX_CREDITS);
    input.dispatchEvent(new Event('input', {bubbles:true}));

    // 4) Hire
    const hireConfirm = await waitFor(`button[name="jqi_form_buttonHire"], input[name="jqi_form_buttonHire"]`, 4000);
    if (hireConfirm) hireConfirm.click();

    // 5) OK (succes)
    const okBtn = await waitFor(`button[name="jqi_formSuccess_buttonOK"], input[name="jqi_formSuccess_buttonOK"]`, 6000);
    if (okBtn) okBtn.click();

    await sleep(300);
  }

  async function startAll(btn){
    if (isBusy()) return;
    setBusy(true);
    if (btn){ btn.disabled = true; btn.value = 'Starting…'; }
    try{
      for (const lid of [1,2,3,4]){
        await hireOne(lid);
        await sleep(700);
      }
    } finally {
      if (btn){ btn.disabled = false; btn.value = 'Start lackeys'; }
      setBusy(false);
    }
  }

  // --------- Transfer Mercedes (selecteer specifieke auto's en submit) ---------
  function insertAfter(newNode, referenceNode){
    referenceNode.parentNode.insertBefore(newNode, referenceNode.nextSibling);
  }

  async function transferMercedes(form, submitBtn, btn){
    if (isBusy()) return;
    setBusy(true);
    if (btn){ btn.disabled = true; btn.value = 'Transferring…'; }
    try{
      const table = form.querySelector('table[data-info="items"]') || form.querySelector('table');
      if (!table) return;

      let picked = 0;

      const itemCbs = table.querySelectorAll(`input[type="checkbox"][name="items_selected"][data-lackeyitem="true"]`);
      itemCbs.forEach(cb=>{
        const tr = cb.closest('tr');
        const tds = tr ? tr.querySelectorAll('td') : [];
        const carName = norm(tds[1]?.textContent);
        const match = MERCEDES_TARGETS.has(carName);

        cb.checked = match;
        cb.dispatchEvent(new Event('change', {bubbles:true}));

        if (match) picked++;
      });

      if (picked <= 0){
        console.warn('[Lackeys] Transfer Mercedes: geen target Mercedes gevonden.');
        // Geen submit, zodat je niet per ongeluk niks wegstuurt
        return;
      }

      // submit zoals normaal
      submitBtn.click();
    } finally {
      // meestal navigatie/reload, maar voor de zekerheid:
      if (btn){ btn.disabled = false; btn.value = 'Transfer Mercedes'; }
      setBusy(false);
    }
  }

  function ensureTransferMercedesButtons(){
    if (!onLackeys()) return;

    // Voor elke lackey transferCars-form: voeg knop naast "Transfer to garage"
    const submits = document.querySelectorAll(
      `form[data-action="transferCars"] input[type="submit"]:is([value="Transfer to garage"],[value="Transferir para garagem"],[value="Transferir para a garagem"])`
    );

    submits.forEach(submitBtn=>{
      const form = submitBtn.closest('form');
      if (!form) return;

      const lid = form.getAttribute('data-lackey') || 'x';
      const btnId = `btnTransferMercedes_${lid}`;

      // al aanwezig?
      if (form.querySelector(`#${CSS.escape(btnId)}`)) return;

      const b = document.createElement('input');
      b.type = 'button';
      b.id = btnId;
      b.className = 'btn btn-blue btn-small';
      b.value = 'Transfer Mercedes';
      b.style.marginLeft = '8px';

      b.addEventListener('click', (e)=>{
        e.preventDefault();
        e.stopPropagation();
        transferMercedes(form, submitBtn, b);
      });

      insertAfter(b, submitBtn);
    });
  }

  // --------- UI inprikken (inline) ---------
  function ensureButtons(){
    if (!onLackeys()) return;

    // Zoek de rij met de credits-knoppen/“lackey_credits_available”
    const row = [...document.querySelectorAll('.otable table tbody tr')].find(tr =>
      tr.querySelector('#lackey_credits_available') ||
      tr.querySelector('input[data-lackey="user"][data-action="addCredits"]') ||
      tr.querySelector('input:is([value="Add extra credits"],[value="Adicionar créditos extra"],[value="Adicionar mais créditos"])') ||
      tr.querySelector('input:is([value="Fire All"],[value="Demitir todos"],[value="Despedir todos"])')
    );
    if (!row) {
      // ook al is die rij er niet: Mercedes-knoppen kunnen wél al zichtbaar zijn
      ensureTransferMercedesButtons();
      return;
    }

    const tds = [...row.children].filter(n=>n.tagName==='TD');
    let host = null;
    if (tds.length >= 3) host = tds[1];                // middenkolom
    else if (tds.length === 2){                         // maak middenkolom
      host = document.createElement('td');
      host.style.textAlign = 'center';
      row.insertBefore(host, tds[1]);
    } else host = tds[0];
    if (!host) {
      ensureTransferMercedesButtons();
      return;
    }

    // Zorg dat we één container hebben om beide knoppen netjes naast elkaar te zetten
    let box = host.querySelector('#lackeyInlineBtnBox');
    if (!box){
      box = document.createElement('div');
      box.id = 'lackeyInlineBtnBox';
      box.style.display = 'inline-flex';
      box.style.gap = '8px';
      box.style.marginLeft = '8px';
      host.appendChild(box);
    }

    // Fill all lackeys
    if (!box.querySelector('#btnFillAllLackeysInline')){
      const b1 = document.createElement('input');
      b1.type = 'button';
      b1.id = 'btnFillAllLackeysInline';
      b1.className = 'btn btn-blue btn-small';
      b1.value = 'Fill all lackeys';
      b1.addEventListener('click', ()=>fillAll(b1));
      box.appendChild(b1);
    }

    // Start lackeys
    if (!box.querySelector('#btnStartLackeysInline')){
      const b2 = document.createElement('input');
      b2.type = 'button';
      b2.id = 'btnStartLackeysInline';
      b2.className = 'btn btn-blue btn-small';
      b2.value = 'Start lackeys';
      b2.addEventListener('click', ()=>startAll(b2));
      box.appendChild(b2);
    }

    // Daarnaast: per lackey-items tabel een "Transfer Mercedes" knop
    ensureTransferMercedesButtons();
  }

  // Publieke API voor de V9-starttaak. Deze vult uitsluitend lackeys die werken.
  unsafeWindow.mrbFillWorkingLackeys = async function(){
    if (!onLackeys()) return { ok:false, reason:'niet op Lackeys-pagina' };
    await fillAll(null, true);
    return { ok:true };
  };

  // Initial try + persistente watchers (AJAX/tabs)
  ensureButtons();
  const target = document.getElementById('game_container') || document.body;
  const mo = new MRBPerfMutationObserver(()=>ensureButtons());
  mo.observe(target, {childList:true, subtree:true});

  window.addEventListener('hashchange', ensureButtons, true);
  window.addEventListener('popstate',  ensureButtons, true);
})();


// =====================================================================
// GARAGE — Quick Action knoppen (legacy-safe) — v3
// =====================================================================
;(function () {
  const MATCH = {
    heist: /heist/i,
    oc: /(oc|moc)/i,
    raid: /(spotoverval|raid)/i,
    repair: /(repareer|repair)/i,
  };

  function onPage() {
    return document.querySelector('#game_container.moduleLegacyGarage, form#cars');
  }

  function findForm() {
    return (
      document.querySelector('form#cars') ||
      document.querySelector('form[action^="/garage.php"]') ||
      document.querySelector('form[action*="garage.php"]') ||
      document.querySelector('#game_container form')
    );
  }

  function findBottom(which) {
    // 1) exacte name (als die bestaat)
    const byName = document.querySelector(
      `input[type="submit"][name="${which}"], input[type="button"][name="${which}"]`
    );
    if (byName) return byName;

    // 2) op knop-tekst (value) in de game container
    const cands = Array.from(
      document.querySelectorAll(
        '#game_container input[type="submit"], #game_container input[type="button"]'
      )
    );
    return cands.find(el => MATCH[which].test(el.value || ''));
  }

  function clickOrSubmit(which) {
    const btn = findBottom(which);
    const form = (btn && btn.form) || findForm();
    if (!form) return;

    if (btn) {
      btn.click(); // gebruik de originele game-actie (incl. confirm/handlers)
      return;
    }

    // Fallback: hidden + submit (werkt ook zonder onderknoppen)
    if (which === 'repair') {
      const ok = (window.confirmAction
        ? window.confirmAction("Do you want to repair these cars?")
        : window.confirm("Do you want to repair these cars?"));
      if (!ok) return;
    }
    let hidden = form.querySelector(`input[type="hidden"][name="${which}"]`);
    if (!hidden) {
      hidden = document.createElement('input');
      hidden.type = 'hidden';
      hidden.name = which; // verwacht: heist | oc | raid | repair
      hidden.value = '1';
      form.appendChild(hidden);
    }
    form.submit();
  }

  function installBar() {
    if (!onPage()) return;
    if (document.getElementById('gmGarageTopBar')) return;

    const form = findForm();
    if (!form) return;

    const bar = document.createElement('div');
    bar.id = 'gmGarageTopBar';
    bar.innerHTML = `
      <div class="gm-inner">
        <input type="button" class="gm-btn" id="gm_heist"  value="Heist Auto">
        <input type="button" class="gm-btn" id="gm_oc"     value="OC/MOC Auto">
        <input type="button" class="gm-btn" id="gm_raid"   value="Spotoverval Auto">
        <input type="button" class="gm-btn" id="gm_repair" value="Repareer">
      </div>
    `;

    // Zet ‘m zichtbaar bovenaan, binnen het <center> blok als dat er is.
    const center = form.querySelector('center');
    if (center && center.firstChild) center.insertBefore(bar, center.firstChild);
    else form.insertBefore(bar, form.firstChild);

    bar.querySelector('#gm_heist').onclick  = () => clickOrSubmit('heist');
    bar.querySelector('#gm_oc').onclick     = () => clickOrSubmit('oc');
    bar.querySelector('#gm_raid').onclick   = () => clickOrSubmit('raid');
    bar.querySelector('#gm_repair').onclick = () => clickOrSubmit('repair');

    // Stijltje + hoge z-index zodat niets het verbergt
    const css = `
      #gmGarageTopBar{margin:6px 0 8px; padding:8px 10px; border:1px solid #444;
        border-radius:8px; background:rgba(0,0,0,.6); display:block; position:relative; z-index:9999;}
      #gmGarageTopBar .gm-inner{display:flex; flex-wrap:wrap; gap:8px; align-items:center}
      #gmGarageTopBar .gm-btn{padding:6px 10px; cursor:pointer}
    `;
    const style = document.createElement('style');
    style.textContent = css;
    document.documentElement.appendChild(style);
  }

  const tick = () => { try { installBar(); } catch(e){ console.warn('[GarageTopBar v3]', e); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  else tick();
  // CPU-hotfix: geen permanente full-body observer. SPA-navigatie en een rustige
  // controle zijn voldoende om de balk te plaatsen.
  window.addEventListener('hashchange', tick, true);
  window.addEventListener('popstate', tick, true);
  mrbSetInterval(() => { if (onPage()) tick(); }, 3000);
})();


// [VERWIJDERD] Sell Bullets module verwijderd op verzoek.
// =====================================================================
// 15) KEYBOARD SHORTCUTS — altijd actief, geen UI
// =====================================================================
(function KeyboardShortcutsAlwaysOn(){
  // voorkom dubbel binden bij herinjecties
  if (unsafeWindow.__KB_SHORTCUTS_BOUND__) return;
  unsafeWindow.__KB_SHORTCUTS_BOUND__ = true;

  const GUI=()=>{
    try{ const g=unsafeWindow?.omerta?.GUI?.container;
      if(unsafeWindow.mrbNavigate) return (p)=>unsafeWindow.mrbNavigate(p,{source:'shortcuts'});
      if(g&&typeof g.loadPage==='function') return (p)=>unsafeWindow.mrbNavigate?.(p,{source:'shortcuts'}) ?? false;
    }catch{}
    return (p)=>{ if(unsafeWindow.mrbNavigate) return unsafeWindow.mrbNavigate(p,{source:'fallback'}); if(p.startsWith('?')) location.search=p; else location.href=p; };
  };
  const loadPage = GUI();

  const shortcutKeys = { 74:'J',65:'A',67:'C',78:'N',83:'S',84:'T',71:'G',66:'B' };

  function clickSelector(sel){ const el=document.querySelector(sel); if(el){ try{el.click();}catch{} } }
  function clickInputValue(val){
    const el=[...document.querySelectorAll('input[type="submit"],input[type="button"],button')]
      .find(b=>((b.value||b.textContent||'').trim()===val));
    if(el){ try{el.click();}catch{} }
  }

  function handler(e){
    // geen interferentie met invoervelden of ctrl/meta-combo's
    if (e.target && (e.target.matches('input[type=text], input[type=password], textarea') || e.ctrlKey || e.metaKey)) return;

    // ` of Q → buymeout
    if (e.keyCode===192 || e.keyCode===81){
      clickSelector("input[name='buymeout']");
      try{ e.preventDefault(); }catch{}
    }

    // accesskey map
    if (shortcutKeys[e.keyCode]){
      const k = shortcutKeys[e.keyCode];
      const a = document.querySelector(`a[accesskey="${k}"]`);
      if (a){ try{ a.click(); e.preventDefault(); }catch{} }
    }

    // directe navigatie / acties
    switch(e.keyCode){
      case 82: loadPage('/races.php'); break;                        // R
      case 89: loadPage('/?module=Bodyguards'); break;               // Y
      case 79: loadPage('/?module=Obay&action=auctions'); break;     // O
      case 75: loadPage('/?module=Detectives'); break;               // K
      case 77: loadPage('/?module=Mail'); break;                     // M
      case 87: clickInputValue('Bust out'); clickInputValue(' Try it '); loadPage('/gambling/gambling.php'); break; // W
      case 72: loadPage('/?module=Bloodbank'); break;                // H
      case 85: loadPage('/allusers.php?start=0&order=lastrank&sort=DESC&dead=HIDE'); break; // U
      case 80: loadPage('/?module=RankRequirements'); break;         // P
      case 81: loadPage('/?module=Obay&action=add&type=8'); break;   // Q
      case 86: loadPage('/index.php?module=Spots'); break;           // V
      case 76: loadPage('/index.php?module=Lackeys'); break;         // L
      case 90: loadPage('/?module=Poker'); break;                    // Z
      case 73: loadPage('/?module=Statistics&action=global_stats'); break; // I
      case 69: loadPage('/garage.php'); break;                       // E
      case 70: loadPage('/?module=Shop&action=display_section&id=3'); break; // F
      case 68: loadPage('/?module=Shop&action=display_section&id=8'); break; // D
    }
  }

  const isFF = navigator.userAgent.toLowerCase().includes('firefox');
  (isFF ? window : unsafeWindow).addEventListener('keydown', handler, true);
})();

// =====================================================================
// BREAKOUT HELPER — Instant auto-submit (alleen Jail) • per-waarde guard + focus ver
// =====================================================================
;(function BreakoutHelperInstant(){
  const FIELD_ID = 'ver';
  const BTN_ID   = 'submitAction';

  function onJail(){
    const h=(location.hash||'').toLowerCase();
    const p=(location.pathname||'').toLowerCase();
    const q=(location.search||'').toLowerCase();
    return h.includes('/jail.php') || p.endsWith('/jail.php') || q.includes('module=jail');
  }

  // ✅ Force focus (autofocus werkt vaak niet bij hash/SPA)
  function focusVer(){
    if (!onJail()) return false;
    const el = document.getElementById(FIELD_ID);
    if (!el) return false;

    // alleen focusen als het nog niet actief is
    if (document.activeElement !== el){
      try { el.focus({ preventScroll: true }); } catch { el.focus(); }
      if (typeof el.select === 'function') el.select();
    }
    return true;
  }

  // korte “burst” met meerdere pogingen (voor als de pagina net rendert / AJAX vervangt)
  function focusBurst(durationMs = 1500){
    if (!onJail()) return;
    const start = performance.now();

    const tick = () => {
      if (!onJail()) return;
      focusVer();
      if (performance.now() - start < durationMs) {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  }

  function trySubmit(el){
    if (!onJail() || !el || el.id !== FIELD_ID) return;

    const val = (el.value || '').trim();

    // Reset guard zodra waarde niet 3 tekens is
    if (val.length !== 3){
      if (el.dataset.mrbGoldLastSubmit) el.dataset.mrbGoldLastSubmit = '';
      return;
    }

    // Per-waarde guard: dezelfde 3 letters niet dubbel klikken
    if (el.dataset.mrbGoldLastSubmit === val) return;

    // Zoek de knop (eerst binnen het form)
    const form = el.form || document;
    const btn = form.querySelector('#' + BTN_ID) || document.getElementById(BTN_ID);
    if (!btn) return;

    // Onthoud laatst verstuurde waarde en klik direct
    el.dataset.mrbGoldLastSubmit = val;
    btn.click();

    // na submit vaak rerender → opnieuw focusen
    focusBurst(1200);
  }

  // Vuur zo vroeg mogelijk (capturing) op input/keyup/change
  document.addEventListener('input',  e => trySubmit(e.target), true);
  document.addEventListener('keyup',  e => trySubmit(e.target), true);
  document.addEventListener('change', e => trySubmit(e.target), true);

  // Bij SPA-navigatie opnieuw “armen” + focusen
  window.addEventListener('hashchange', ()=>{
    const el = document.getElementById(FIELD_ID);
    if (el) el.dataset.mrbGoldLastSubmit = '';
    focusBurst(2000);
  });

  // Eerste opportunistische check + focus
  (function initial(){
    focusBurst(2000);
    const el = document.getElementById(FIELD_ID);
    if (el && (el.value||'').trim().length === 3) trySubmit(el);
  })();

  // Als Jail de input vervangt via AJAX: guard leegmaken + focus burst
  const mo = new MRBPerfMutationObserver(muts=>{
    if (!onJail()) return;
    for (const m of muts){
      if (!m.addedNodes?.length) continue;
      for (const node of m.addedNodes){
        if (node.nodeType !== 1) continue;

        if (node.id === FIELD_ID) {
          node.dataset.mrbGoldLastSubmit = '';
          focusBurst(1500);
        }

        const el = node.querySelector?.('#' + FIELD_ID);
        if (el) {
          el.dataset.mrbGoldLastSubmit = '';
          focusBurst(1500);
        }
      }
    }
  });
  const jailRoot = document.querySelector('#game_container');
  if (jailRoot) mo.observe(jailRoot, {childList:true, subtree:true});
})();

// === GroupCrimes + OrgCrime auto-gedrag (altijd actief) ===
(function () {

    function hrefLower() {
        return window.location.href.toLowerCase();
    }

    // /?module=GroupCrimes (ongeacht index.php of niet, hoofd-/centerframe etc.)
    function isOnGroupCrimes() {
        return hrefLower().indexOf('module=groupcrimes') !== -1;
    }

    function isOrgCrimeUrl() {
        return hrefLower().indexOf('orgcrime2.php') !== -1;
    }

    function ocCoreOwnsFlow() {
        // Lees ook rechtstreeks de opgeslagen OC-toggle. Daardoor werkt de blokkade
        // al voordat de nieuwe OC-core volledig aan unsafeWindow is gekoppeld.
        try {
            if (GM_Get('oc_scriptAan', false)) return true;
            return !!unsafeWindow.mrbOC2Control?.ownsFlow?.() || !!unsafeWindow.mrbOC2Control?.isEnabled?.();
        } catch (e) {
            try { return !!GM_Get('oc_scriptAan', false); } catch (_) { return false; }
        }
    }

    function spotCoreOwnsFlow() {
        try {
            if (GM_Get('mrb_spot_raid_on_v2', false)) return true;
            return !!unsafeWindow.mrbSpotOvervalV3?.getState?.().enabled;
        } catch (e) {
            try { return !!GM_Get('mrb_spot_raid_on_v2', false); } catch (_) { return false; }
        }
    }

    // /orgcrime2.php zonder takepart=yes
    function isOrgCrimeMain() {
        const h = hrefLower();
        return isOrgCrimeUrl() && h.indexOf('takepart=yes') === -1;
    }

    function firstLinkMatching(predicate) {
        const links = document.querySelectorAll('a[href]');
        for (let i = 0; i < links.length; i++) {
            if (predicate(links[i])) return links[i];
        }
        return null;
    }

    function hrefHas(a, needle) {
        const href = (a.getAttribute('href') || '').toLowerCase();
        return href.indexOf(needle.toLowerCase()) !== -1;
    }

    function hasText(a, re) {
        const txt = (a.textContent || '').trim();
        return re.test(txt);
    }

    function safeClick(link, flagName) {
        if (!link) return;
        flagName = flagName || 'gcClicked';
        if (link.dataset[flagName] === '1') return;
        link.dataset[flagName] = '1';
        link.click();
    }

    // ------ module=GroupCrimes: Accept/Lead logica ------
    function handleGroupCrimesList() {
        if (!isOnGroupCrimes()) return;

        // Nieuwe OC- en Spot-controllers beheren deze pagina exclusief.
        if (ocCoreOwnsFlow() || spotCoreOwnsFlow()) return;

        let link;

        // 2. OC: legacy auto-accept alleen als OC 2.0 de flow niet beheert
        if (!ocCoreOwnsFlow()) link = firstLinkMatching(function (a) {
            return hrefHas(a, 'orgcrime2.php') &&
                   hasText(a, /(Accept|Accepteer)/i);
        });
        if (!ocCoreOwnsFlow() && link) {
            safeClick(link, 'gcOcAccept');
            return;
        }

        // 4. Focus op: Lead an OC / Leid een OC
        link = firstLinkMatching(function (a) {
            return hrefHas(a, 'orgcrime2.php') &&
                   hasText(a, /(Lead an OC|Leid een OC)/i);
        });
        if (link) {
            link.focus();
            return;
        }
    }

    // ------ /orgcrime2.php: auto-klik Yes/Ja naar ?takepart=yes ------
    function handleOrgCrimeAutoYes() {
        if (ocCoreOwnsFlow() || spotCoreOwnsFlow()) return;
        if (!isOrgCrimeMain()) return;

        const yesLink = firstLinkMatching(function (a) {
            return hrefHas(a, 'orgcrime2.php?takepart=yes') &&
                   hasText(a, /(Yes|Ja)/i);
        });

        if (yesLink) {
            safeClick(yesLink, 'ocTakepartYes');
        }
    }

    // ------ OC Participants autoform (100 bullets, guns=2, exploz checked) ------
    function handleOcParticipantsAutoForm() {
        if (ocCoreOwnsFlow() || spotCoreOwnsFlow()) return;
        // Zo werkt het zowel op module=GroupCrimes (form-frame)
        // als op orgcrime2.php?takepart=yes
        const bullets = document.querySelector('input[name="bulletz"]');
        const guns    = document.querySelector('select[name="guns"]');
        const exploz  = document.querySelector('input[type="radio"][name="exploz"]');
        const submit  = document.querySelector('input[type="submit"], button[type="submit"]');

        // Als geen enkel veld bestaat, gewoon niets doen
        if (!bullets && !guns && !exploz && !submit) return;

        // Flag per formulier-element, zodat nieuwe formulieren weer gevuld worden
        const flagElem = bullets || guns || exploz || submit;
        if (flagElem && flagElem.dataset.ocAutoFilled === '1') {
            return;
        }

        // WE bullets
        if (bullets) bullets.value = '100';
        if (guns) {
            if (guns.querySelector('option[value="2"]')) {
                guns.value = '2';
            }
        }
        // EE
        if (exploz) exploz.checked = true;

        // ALL
        if (submit && typeof submit.focus === 'function') {
            submit.focus();
        }

        if (flagElem) {
            flagElem.dataset.ocAutoFilled = '1';
        }
    }

    // ------ Centrale dispatcher ------
    function handlePages() {
        handleGroupCrimesList();
        handleOrgCrimeAutoYes();
        handleOcParticipantsAutoForm();
    }

    // Meteen één keer draaien
    handlePages();

    // CPU fix: alleen de spelcontainer observeren en wijzigingen bundelen.
    const target = document.querySelector('#game_container');
    if (target) {
        let prefillTimer = 0;
        new MRBPerfMutationObserver(() => {
            const href = String(location.href || '');
            if (!/module=(GroupCrimes|OrgCrime)/i.test(href)) return;
            mrbClearTimeout(prefillTimer);
            prefillTimer = mrbSetTimeout(handlePages, 500);
        }).observe(target, { childList:true, subtree:true });
    }

})();


})();


// VERWIJDERD IN v11.12.1 DND BUY FIX: losse Cars hoogste-percentage autoklikker
// Centrale planner/core blijft de enige uitvoerder.
// =====================================================================

// MRB MODERN UI PATCH
// Alleen styling: geen wijzigingen aan functies, knoppen of opslag.
// =====================================================================
(function MRBModernUIPatch(){
  try {
    GM_addStyle(`
      #mrbGoldMenu{
        width:270px !important;
        max-height:88vh !important;
        background:
          radial-gradient(circle at top left, rgba(255,214,102,.16), transparent 38%),
          linear-gradient(180deg, rgba(19,20,24,.96), rgba(7,8,11,.96)) !important;
        color:#f5f1df !important;
        font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif !important;
        font-size:13px !important;
        border:1px solid rgba(255,214,102,.38) !important;
        border-radius:18px !important;
        box-shadow:
          0 20px 55px rgba(0,0,0,.58),
          0 0 0 1px rgba(255,255,255,.045) inset,
          0 0 28px rgba(255,196,54,.10) !important;
        backdrop-filter: blur(12px);
        scrollbar-color: rgba(255,214,102,.55) rgba(255,255,255,.05) !important;
      }

      #mrbGoldMenu .gm-header{
        padding:9px 10px !important;
        gap:8px !important;
        background:
          linear-gradient(180deg, rgba(255,214,102,.16), rgba(255,214,102,.045)) !important;
        border-bottom:1px solid rgba(255,214,102,.25) !important;
        border-top-left-radius:18px !important;
        border-top-right-radius:18px !important;
      }

      #mrbGoldMenu .gm-drag-handle{
        background:rgba(255,255,255,.07) !important;
        border:1px solid rgba(255,214,102,.30) !important;
        color:#ffd86a !important;
        border-radius:10px !important;
        padding:2px 7px !important;
      }

      #mrbGoldMenu .gm-title{
        color:#ffe08a !important;
        font-size:14px !important;
        letter-spacing:.35px !important;
        text-shadow:0 0 14px rgba(255,214,102,.35) !important;
      }

      #mrbGoldMenu .gm-actions .gm-icon,
      #mrbGoldMenu .gm-block-tools .gm-min{
        background:rgba(255,255,255,.07) !important;
        border:1px solid rgba(255,214,102,.26) !important;
        color:#ffe5a1 !important;
        border-radius:10px !important;
        transition:transform .12s ease, background .12s ease, border-color .12s ease !important;
      }

      #mrbGoldMenu .gm-actions .gm-icon:hover,
      #mrbGoldMenu .gm-block-tools .gm-min:hover{
        background:rgba(255,214,102,.14) !important;
        border-color:rgba(255,214,102,.50) !important;
        transform:translateY(-1px);
      }

      #mrbGoldMenu .gm-blocks{
        padding:8px !important;
        gap:8px !important;
      }

      #mrbGoldMenu .gm-block{
        background:
          linear-gradient(180deg, rgba(255,255,255,.065), rgba(255,255,255,.028)) !important;
        border:1px solid rgba(255,255,255,.095) !important;
        border-radius:15px !important;
        box-shadow:
          0 8px 22px rgba(0,0,0,.28),
          0 0 0 1px rgba(255,214,102,.035) inset !important;
      }

      #mrbGoldMenu .gm-block-header{
        padding:7px 8px !important;
        background:
          linear-gradient(180deg, rgba(255,214,102,.12), rgba(255,214,102,.035)) !important;
        border-bottom:1px solid rgba(255,214,102,.12) !important;
      }

      #mrbGoldMenu .gm-block-title{
        color:#ffe08a !important;
        font-weight:800 !important;
        letter-spacing:.2px !important;
        text-shadow:none !important;
      }

      #mrbGoldMenu .gm-block-body{
        padding:8px !important;
        color:#f4edd2 !important;
      }

      #mrbGoldMenu .gm-row{
        gap:7px !important;
      }

      #mrbGoldMenu .gm-btn,
      #mrbGoldMenu .gm-btn-mini{
        background:linear-gradient(180deg, #ffd86a, #b98719) !important;
        color:#15120a !important;
        border:1px solid rgba(255,236,169,.62) !important;
        border-radius:10px !important;
        font-weight:800 !important;
        box-shadow:
          0 1px 0 rgba(255,255,255,.32) inset,
          0 6px 14px rgba(0,0,0,.28) !important;
        transition:transform .12s ease, filter .12s ease, box-shadow .12s ease !important;
      }

      #mrbGoldMenu .gm-btn{
        padding:5px 10px !important;
      }

      #mrbGoldMenu .gm-btn-mini{
        padding:2px 8px !important;
      }

      #mrbGoldMenu .gm-btn:hover,
      #mrbGoldMenu .gm-btn-mini:hover{
        filter:brightness(1.08) !important;
        transform:translateY(-1px);
        box-shadow:
          0 1px 0 rgba(255,255,255,.38) inset,
          0 8px 18px rgba(0,0,0,.32) !important;
      }

      #mrbGoldMenu input,
      #mrbGoldMenu select,
      #mrbGoldMenu textarea{
        background:rgba(255,255,255,.075) !important;
        color:#fff4c8 !important;
        border:1px solid rgba(255,214,102,.24) !important;
        border-radius:10px !important;
        padding:4px 6px !important;
        box-shadow:0 0 0 1px rgba(0,0,0,.08) inset !important;
      }

      #mrbGoldMenu input[type="checkbox"],
      #mrbGoldMenu input[type="radio"]{
        accent-color:#d4af37;
        box-shadow:none !important;
      }

      #mrbGoldMenu input:focus,
      #mrbGoldMenu select:focus,
      #mrbGoldMenu textarea:focus{
        border-color:#ffd86a !important;
        box-shadow:
          0 0 0 2px rgba(255,214,102,.18),
          0 0 16px rgba(255,214,102,.10) !important;
      }

      #mrbGoldMenu label{
        color:#f4edd2 !important;
      }

      #mrbGoldMenu .gm-status,
      #mrbGoldMenu .gm-pill{
        border-radius:999px !important;
      }

      #mrbGoldMenu .gm-pill{
        background:rgba(0,0,0,.30) !important;
        border:1px solid rgba(255,214,102,.22) !important;
        color:#ffe08a !important;
      }

      #mrbGoldMenu .ok{
        color:#86ff9b !important;
        text-shadow:0 0 12px rgba(76,255,120,.22) !important;
      }

      #mrbGoldMenu .bad{
        color:#ff9c9c !important;
        text-shadow:0 0 12px rgba(255,80,80,.20) !important;
      }

      #mrbGoldMenu hr{
        border:0 !important;
        border-top:1px solid rgba(255,214,102,.16) !important;
      }
    `);
  } catch(e) {
    try { console.warn('[MRB Modern UI] styling kon niet geladen worden:', e); } catch(_) {}
  }
})();


// =====================================================================
// MRB V9 DIAGNOSE — veilige foutregistratie zonder modulelogica te wijzigen
// [SPRINT 3] V9 Diagnose volledig verwijderd.

// =====================================================================
// SPRINT 1 - PLANNERLESS TEST
// De V9 Central Planner, het planner-menu, mrbNavigate en alle planner-adapters
// zijn vanaf dit punt fysiek verwijderd. Modules vallen terug op hun eigen
// bestaande lokale loop of blijven bewust stil voor de functionele inventarisatie.
// =====================================================================




// =====================================================================
// SPRINT 5.6.0 - HEIST COM ARCHITECTURE CLEAN REBUILD
// SPRINT 5.8.2 — uitsluitend Heist UI-normalisatie.
// De dubbele lege statusbadge is verwijderd en de bestaande toggle gebruikt nu
// de normale MRB Gold knop/statusklassen. De Heist-flow blijft ongewijzigd.
// Eén zelfstandige Heist-module met één timer. Geen gedeelde FSM, jobs,
// scheduler-adapters of patchlagen. Gebaseerd op de bewezen COM-opbouw.
// =====================================================================
(function MRBHeistComArchitectureNL(){
  'use strict';
  // TEST3: deze module staat buiten de hoofd-IIFE en kreeg in TEST2 daarom
  // ReferenceError op mrbSetInterval/mrbSetTimeout. Gebruik expliciet de
  // centraal geëxporteerde timerkernel.
  const __ut=unsafeWindow.mrbUnifiedTimers;
  const mrbSetInterval=(...a)=>__ut.setInterval(...a);
  const mrbClearInterval=(...a)=>__ut.clearInterval(...a);
  const mrbSetTimeout=(...a)=>__ut.setTimeout(...a);
  const mrbClearTimeout=(...a)=>__ut.clearTimeout(...a);

  const K_ON='mrb_heist_integrated_enabled';
  const K_ROLE='mrb_heist_integrated_role';
  const K_STATUS='mrb_heist_integrated_status';
  const K_CITIES='mrb_heist_p1_leader_cities';
  // Read-only forecast: never used by the actual travel/Heist selection.
  const K_PREVIEW_LIST='mrb_heist_preview_list_v1';
  const K_PREVIEW_USED='mrb_heist_preview_used_v1';
  const K_PREVIEW_START='mrb_heist_preview_start_v1';
  const K_PREVIEW_PROBE='mrb_heist_preview_probe_v1';
  const K_DRIVER='race_partner_name';
  const K_MIG='mrb_heist_560_com_clean_done';
  const K_INVITE_PENDING='mrb_heist_5812_invite_pending';
  const K_DRIVER_PROBE_AFTER='mrb_heist_driver_probe_after_v1';
  const DRIVER_PROBE_MIN_MS=15000;
  const DRIVER_PROBE_MAX_MS=30000;
  const CITIES=['Detroit','Chicago','New York','Las Vegas','Philadelphia','Baltimore','Corleone','Palermo'];
  const CITY_ID={Detroit:0,Chicago:1,Palermo:2,'New York':3,'Las Vegas':4,Philadelphia:5,Baltimore:6,Corleone:7};
  const get=(k,d)=>{try{return GM_getValue(k,d);}catch(_){return d;}};
  const set=(k,v)=>{try{GM_setValue(k,v);}catch(_){}};
  const del=k=>{try{GM_deleteValue(k);}catch(_){try{GM_setValue(k,undefined);}catch(__){}}};
  const norm=v=>String(v||'').replace(/\s+/g,' ').trim();
  const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
  const enabled=()=>get(K_ON,false)===true;
  const role=()=>String(get(K_ROLE,'leader')).toLowerCase()==='driver'?'driver':'leader';
  const driverName=()=>norm(get(K_DRIVER,'Invullen'))||'Invullen';
  const status=s=>set(K_STATUS,s);
  const invitePending=()=>get(K_INVITE_PENDING,false)===true;
  const setInvitePending=v=>set(K_INVITE_PENDING,v===true);
  const driverProbeAfter=()=>Number(get(K_DRIVER_PROBE_AFTER,0)||0);
  const driverProbeAllowed=()=>role()!=='driver'||Date.now()>=driverProbeAfter();
  const deferDriverProbe=()=>{const until=Date.now()+rand(DRIVER_PROBE_MIN_MS,DRIVER_PROBE_MAX_MS);set(K_DRIVER_PROBE_AFTER,until);return until;};
  const clearDriverProbeBackoff=()=>set(K_DRIVER_PROBE_AFTER,0);
  const sessionAllowsHeist=()=>unsafeWindow.mrbHeistSessionBatch?.managed?.()!==true||unsafeWindow.mrbHeistSessionBatch?.allows?.('heist')===true;

  if(get(K_MIG,false)!==true){
    [
      'mrb_heist_p6_leader_state','mrb_heist_p6_leader_target','mrb_heist_p6_leader_travel_started',
      'mrb_heist_p6_invite_clicked_at','mrb_heist_p6_invite_signature','mrb_heist_p6_invite_confirmed',
      'mrb_heist_p6_heist_start_clicked_at','mrb_heist_p6_heist_start_signature','mrb_heist_p6_last_ready_refresh',
      'mrb_heist_p67_profit_clicked_at','mrb_heist_p67_profit_signature','mrb_heist_p67_profit_confirm_clicked',
      'mrb_heist_p67_result_check_at','mrb_heist_driver_state','mrb_heist_driver_job',
      'mrb_heist_driver_accept_clicked','mrb_heist_driver_ready_clicked','mrb_heist_driver_last_navigation',
      'mrb_heist_p5_driver_job','mrb_heist_p5_driver_state','mrb_heist_p5_accept_clicked',
      'mrb_heist_p5_ready_clicked','mrb_heist_p5_ready_clicked_at','mrb_heist_p5_ready_before'
    ].forEach(del);
    set(K_MIG,true);
  }

  let loopTimer=null;
  let phase='idle';
  let heistLastGroupNavAt=0;
  const HEIST_GROUP_RENAV_MIN_MS=10000;
  let acceptChecks=0;
  let travelTarget='';
  let lastPageLoad=0;
  const MAX_ACCEPT_CHECKS=30;

  function clearLoop(){ if(loopTimer){mrbClearTimeout(loopTimer);loopTimer=null;} }
  function next(fn,ms){
    clearLoop();
    loopTimer=mrbSetTimeout(()=>{
      if(!enabled()) return;
      if(unsafeWindow.mrbSessionSafeMode?.active?.()){
        status('Uitgelogd · Heist gepauzeerd');
        next(fn,5000);return;
      }
      // TEST30O: een reeds verzonden Leader-Heist mag niet meer minutenlang
      // achter Session Manager/Race/Spot batch-gates blijven hangen. Tijdens de
      // invite/wait/start-fase blijft de Heist-flow zelf actief; passief wachten
      // gebeurt nog steeds op Mijn Account zodat Crimes/Cars tussendoor kunnen.
      const leaderInviteFlow = role()==='leader' && (invitePending() || /^(?:inviting|waiting|started|leader_start_pending)$/i.test(String(phase||'')));
      if(!sessionAllowsHeist() && !leaderInviteFlow){
        status('Sessie Manager: Heist wacht tot Race en Spot Overval klaar zijn');
        next(fn,1000);return;
      }
      if(unsafeWindow.mrbManualControl?.isPaused?.()){
        const wait=Math.min(1000,Math.max(250,unsafeWindow.mrbManualControl.remaining?.()||1000));
        status(`Handmatige pauze · hervat over ${Math.max(1,Math.ceil((unsafeWindow.mrbManualControl.remaining?.()||0)/1000))}s`);
        next(fn,wait);return;
      }
      try{fn();}catch(e){console.warn('[MRB Heist 5.6.0]',e);status(`Fout: ${e?.message||e}`);next(goInfo,15000);}
    },Math.max(0,ms||0));
  }
  function load(path){
    if (unsafeWindow.mrbSessionSafeMode?.active?.()) return false;
    if(Date.now()-lastPageLoad<900) return false;
    lastPageLoad=Date.now();
    try{unsafeWindow.mrbNavigate?.(path,{source:'heist'});}catch(_){}
  }
  function text(){return norm(mrbPtText(document.body?.innerText||''));}
  function heistVisibleRoot(){return document.querySelector('#game_container, #game_container_wrapper, main')||document.body;}
  function heistVisibleText(){return norm(mrbPtText(heistVisibleRoot()?.innerText||''));}
  function onGroup(){
    const root=heistVisibleRoot(), cls=String(root?.className||'').toLowerCase(), t=heistVisibleText();
    if(/modulegroupcrimes/.test(cls)||document.querySelector('#module_GroupCrimes,.moduleGroupCrimes'))return true;
    if(/^(?:GROEPSMISDADEN|GROUP CRIMES)\b/i.test(t))return true;
    return /module=GroupCrimes/i.test(location.href)&&!onHeist()&&!onTravel();
  }
  function onHeist(){return !!document.querySelector('#module_Heist,.moduleHeist')||/moduleheist/.test(String(heistVisibleRoot()?.className||'').toLowerCase())||/module=Heist/i.test(location.href);}
  function onTravel(){return !!document.querySelector('#module_Travel,.moduleTravel')||/moduletravel/.test(String(heistVisibleRoot()?.className||'').toLowerCase())||/module=Travel/i.test(location.href);}
  function onInfo(){
    const root=heistVisibleRoot(), cls=String(root?.className||'').toLowerCase(), t=heistVisibleText();
    // Zichtbare GroupCrimes/Heist/Travel wint altijd van een achterlopende information.php URL.
    if(onGroup()||onHeist()||onTravel())return false;
    if(/moduleinformation/.test(cls)||document.querySelector('.moduleInformation,#module_Information,#game_container.moduleInformation'))return true;
    if(/\bWachttijden\b/i.test(t)&&/Volgende\s+(?:misdaadpoging|autojatpoging|heist)/i.test(t))return true;
    return /information\.php/i.test(location.href);
  }
  function visible(el){return !!(el&&!el.disabled&&(el.offsetParent!==null||el.getClientRects?.().length));}

  function parseTimer(raw){
    const s=norm(mrbPtTime(raw));
    if(/^(Nu|Now|Ready)$/i.test(s)) return 0;
    let total=0;
    const re=/(\d+)\s*(D|H|M|S|dag(?:en)?|uur|uren|min(?:uten)?|sec(?:onden)?)/gi;
    let m; while((m=re.exec(s))){const n=+m[1],u=m[2].toLowerCase();if(u.startsWith('d'))total+=n*864e5;else if(u.startsWith('h')||u.startsWith('u'))total+=n*36e5;else if(u.startsWith('m'))total+=n*6e4;else total+=n*1e3;}
    return total;
  }
  // 5.8.47: deze helpers moeten binnen MRBHeistComArchitectureNL leven.
  // In 5.8.46 stonden ze alleen in de aparte Sessie Manager-IIFE, waardoor
  // inspectLeaderGroup() een ReferenceError kreeg zodra Groepsmisdaden open stond.
  function readGroupHeistCooldown(){
    if(!onGroup())return '';
    const t=heistVisibleText();
    const m=t.match(/(?:Je kunt weer een heist doen in|You can do another heist in)\s*((?:(?:\d+)\s*(?:D|H|M|S|dag(?:en)?|uur|uren|min(?:uten)?|sec(?:onden)?)\s*)+)/i);
    return norm(m?.[1]||'');
  }
  function hardStopHeistCooldown(raw,source='server'){
    const wait=parseTimer(raw);
    if(!(wait>0))return false;
    confirmPreviewStart();
    rememberPreviewList();
    phase='cooldown';
    try{unsafeWindow.mrbGroupTransaction?.release?.('heist','heist servercooldown');}catch(_){}
    acceptChecks=0;
    travelTarget='';
    heistLastGroupNavAt=0;
    setInvitePending(false);
    clearDriverProbeBackoff();
    status(`Heist cooldown (${source}): ${raw} · flow volledig gestopt`);
    load('/information.php');
    next(checkAvailability,Math.min(wait+rand(5000,15000),2147480000));
    return true;
  }

  function readHeistTimer(){
    for(const row of document.querySelectorAll('tr')){
      const cells=[...row.querySelectorAll(':scope > th,:scope > td')];
      for(let i=0;i<cells.length;i++){
        if(!/^(Volgende\s+heist|Next\s+heist)$/i.test(norm(mrbPtLabel(cells[i].textContent)).replace(/[:?]+$/,''))) continue;
        return norm(mrbPtTime((cells[i+1]||cells[cells.length-1])?.textContent||''));
      }
    }
    const m=text().match(/(?:Volgende\s+heist|Next\s+heist)\s*[:?\-]?\s*(Nu|Now|Ready|(?:(?:\d+)\s*(?:D|H|M|S|dag(?:en)?|uur|uren|min(?:uten)?|sec(?:onden)?)\s*)+)/i);
    return norm(m?.[1]||'');
  }
  function citySettings(){
    let raw=get(K_CITIES,{});
    // Oudere builds konden dezelfde instelling als JSON-tekst bewaren.
    // Normaliseer beide vormen, zodat een bestaande uitvinkkeuze niet stil
    // terugvalt naar "alle steden toegestaan".
    if(typeof raw==='string'){
      try{raw=JSON.parse(raw)||{};}catch(_){raw={};}
    }
    const out={};
    for(const c of CITIES)out[c]=!(raw&&raw[c]===false);
    return out;
  }
  function currentCity(){
    const top=norm(mrbPtCity(document.querySelector('.top-city-text a,.top-city-text,#cityName,.cityName')?.textContent||''));
    const c=CITIES.find(x=>new RegExp(`\\b${x.replace(' ','\\s+')}\\b`,'i').test(top));
    if(c)return c;
    const bg=[document.body?.style?.backgroundImage||'',getComputedStyle(document.body||document.documentElement).backgroundImage||''].join(' ');
    const m=bg.match(/backgrounds\/(detroit|chicago|newyork|lasvegas|philadelphia|baltimore|corleone|palermo)\.jpg/i);
    return m?({detroit:'Detroit',chicago:'Chicago',newyork:'New York',lasvegas:'Las Vegas',philadelphia:'Philadelphia',baltimore:'Baltimore',corleone:'Corleone',palermo:'Palermo'})[m[1].toLowerCase()]:'Onbekend';
  }
  function previewRead(key,fallback){
    try{const raw=get(key,fallback);return typeof raw==='string'?JSON.parse(raw):raw;}catch(_){return fallback;}
  }
  function parsePreviewCities(t){
    // Read the explicit server list, never assume that the full city list is free.
    const positive=/(?:You might want to try your luck in|Je kunt je geluk proberen in)\s*[:\-]?\s*/i;
    const negative=/(?:may not do an? heist in the following cities|(?:cannot|can not|can't) (?:do|plan) an? heist in the following cities|(?:mag|kunt|kan)(?:\s+je)?\s+geen\s+heist(?:\s+meer)?(?:\s+doen)?\s+in(?:\s+de)?\s+volgende\s+steden)\s*[:\-]?\s*/i;
    function readAfter(re){
      const m=re.exec(t);if(!m)return null;
      let rest=t.slice(m.index+m[0].length).trim(),found=[];
      for(let i=0;i<CITIES.length;i++){
        const c=CITIES.find(city=>new RegExp('^'+city.replace(' ','\\s+')+'\\b','i').test(rest));
        if(!c)break;
        found.push(c);
        rest=rest.replace(new RegExp('^'+c.replace(' ','\\s+')+'\\b','i'),'').replace(/^(?:\s|[,;\/]|\b(?:en|and|e)\b)*/i,'');
      }
      return found.length?[...new Set(found)]:null;
    }
    const available=readAfter(positive),blocked=readAfter(negative);
    if(available || blocked)return CITIES.filter(c=>(!available||available.includes(c))&&(!blocked||!blocked.includes(c)));
    return null;
  }
  function previewGroupVisible(){
    const root=heistVisibleRoot(),cls=String(root?.className||'');
    return /modulegroupcrimes/i.test(cls)||!!document.querySelector('#module_GroupCrimes,.moduleGroupCrimes')||/^(?:GROEPSMISDADEN|GROUP CRIMES)\b/i.test(heistVisibleText());
  }
  function rememberPreviewList(){
    if(role()!=='leader'||!previewGroupVisible())return false;
    const list=parsePreviewCities(heistVisibleText());
    if(list===null)return false;
    const prior=previewRead(K_PREVIEW_LIST,null);
    if(!prior||JSON.stringify(prior.list)!==JSON.stringify(list)||Date.now()-Number(prior.at||0)>60000)set(K_PREVIEW_LIST,{list,at:Date.now(),server:true});
    return true;
  }
  function previewCanNavigate(){
    const cc=unsafeWindow.mrbV9CrimesCars?.state?.();
    return enabled()&&role()==='leader'&&!unsafeWindow.mrbManualControl?.isPaused?.()&&!unsafeWindow.mrbSessionSafeMode?.active?.()&&!unsafeWindow.mrbServerBackoff?.active?.()&&!unsafeWindow.mrbGroupTransaction?.active?.()&&!unsafeWindow.mrbRaceTransaction?.active?.()&&!(cc?.busy||cc?.confirmPendingKind||cc?.forcedRetryKind);
  }
  function cooldownPreviewProbe(wait){
    const until=Date.now()+wait, prior=previewRead(K_PREVIEW_PROBE,null),snap=previewRead(K_PREVIEW_LIST,null);
    if(role()!=='leader'||wait<20000||!onInfo()||!previewCanNavigate()||!CITIES.some(c=>citySettings()[c]))return false;
    if(snap?.server&&Date.now()-Number(snap.at||0)<120000)return false;
    if(prior&&Math.abs(Number(prior.until||0)-until)<120000)return false;
    set(K_PREVIEW_PROBE,{until,at:Date.now()});
    // Exactly one read-only page visit per cooldown; no invitation, travel or start.
    load('/?module=GroupCrimes');
    next(()=>{
      const finish=()=>{
        if(role()!=='leader'){goInfo();return;}
        rememberPreviewList();
        if(previewGroupVisible()&&previewCanNavigate())load('/information.php');
        next(goInfo,Math.max(1000,until-Date.now()+rand(5000,15000)));
      };
      if(!previewGroupVisible()&&previewCanNavigate())next(finish,1500);else finish();
    },3000);
    return true;
  }
  function rememberPreviewStart(){
    if(role()!=='leader')return;
    const city=currentCity();
    if(CITIES.includes(city))set(K_PREVIEW_START,{city,at:Date.now()});
  }
  function confirmPreviewStart(){
    if(role()!=='leader')return;
    const pending=previewRead(K_PREVIEW_START,null);
    if(!pending)return;
    if(CITIES.includes(pending.city)&&Date.now()-Number(pending.at||0)<30*60*1000){
      const used=previewRead(K_PREVIEW_USED,{})||{};
      used[pending.city]=Date.now();
      set(K_PREVIEW_USED,used);
    }
    set(K_PREVIEW_START,null);
  }
  function nextHeistPreview(){
    const allowed=citySettings();
    if(travelTarget && allowed[travelTarget])return 'Reisdoel: '+travelTarget;
    const enabledCities=CITIES.filter(c=>allowed[c]);
    if(!enabledCities.length)return 'Volgende stad: geen steden aangevinkt';
    const now=Date.now(), snap=previewRead(K_PREVIEW_LIST,null), used=previewRead(K_PREVIEW_USED,{})||{};
    const recent=c=>Number(used[c]||0)>now-86400000;
    const fresh=snap&&Array.isArray(snap.list)&&Number(snap.at||0)>now-86400000;
    const hasUsed=enabledCities.some(recent);
    if(!fresh&&!hasUsed)return 'Volgende stad: serverlijst nog niet gelezen';
    const list=enabledCities.filter(c=>(!fresh||snap.list.includes(c))&&(!recent(c)||(fresh&&Number(snap.at||0)>=Number(used[c]||0))));
    if(!list.length)return 'Volgende stad: nieuwe servercontrole nodig';
    const cur=currentCity();
    const city=list.includes(cur)?cur:list[0];
    return 'Verwachte volgende stad: '+city+' (nog te controleren)';
  }

  function availableCities(){
    const available=parsePreviewCities(text()),allowed=citySettings();
    return Array.isArray(available)?available.filter(c=>allowed[c]):[];
  }

  function setInput(el,value){
    if(!el)return false;
    const d=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
    try{d?.set?d.set.call(el,String(value)):el.value=String(value);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));return String(el.value)===String(value);}catch(_){return false;}
  }
  function selectTommy(sel){
    if(!sel)return false;
    const opt=[...sel.options].find(o=>/tommy\s*gun/i.test(norm(o.textContent))&&/36\s*[.,]?\s*000/i.test(norm(o.textContent))&&!/nep|fake/i.test(norm(o.textContent)));
    if(!opt)return false;sel.value=opt.value;sel.dispatchEvent(new Event('change',{bubbles:true}));return String(sel.value)===String(opt.value);
  }
  function groupLeadLink(){
    return [...document.querySelectorAll('a')].find(a=>{
      const label=norm(mrbPtLabel(a.textContent||''));
      const href=a.getAttribute('href')||'';
      const all=`${label} ${href}`;
      if(/annuleer|cancel|verwijder|remove|kick|wijs af|decline|reject/i.test(all)) return false;
      return /^(?:Lead a Heist|Leid een heist)$/i.test(label)||/module=Heist(?:&|&amp;)action=(?:lead|create|new)?(?:&|$)/i.test(href);
    });
  }
  function driverInviteCity(){
    // COM TEST9: lees alleen een expliciete Heist-reismelding op de actieve
    // GroupCrimes/Heist-pagina. Generieke stadlinks zijn geen uitnodigingsbewijs.
    if(!onGroup()&&!onHeist())return '';
    const travelLinks=[...document.querySelectorAll('#game_container a[href*="module=Travel" i][href*="CityId=" i]')];
    for(const link of travelLinks){
      const context=norm(mrbPtText((link.closest('tr')||link.closest('p')||link.parentElement)?.textContent||''));
      if(!/\b(?:heist|overval|assalto)\b/i.test(context) || !/\b(?:travel|reis|city|stad|cidade|viajar)\b/i.test(context))continue;
      try{
        const url=new URL(link.getAttribute('href')||'',location.href);
        const id=Number(url.searchParams.get('CityId'));
        const byId=Object.entries(CITY_ID).find(([,cityId])=>cityId===id)?.[0];
        if(byId)return byId;
      }catch(_){}
    }
    // Alleen een uitdrukkelijke reisaanwijzing, niet een willekeurige stadnaam.
    const t=text();
    const patterns=[
      /(?:reis|travel)\s+(?:naar|to)\s+(Detroit|Chicago|New York|Las Vegas|Philadelphia|Baltimore|Corleone|Palermo)/i,
      /(?:not in the (?:right )?city|niet in de (?:juiste )?stad)[^.!?]{0,160}?(Detroit|Chicago|New York|Las Vegas|Philadelphia|Baltimore|Corleone|Palermo)/i
    ];
    for(const re of patterns){const m=t.match(re);if(m)return CITIES.find(c=>c.toLowerCase()===m[1].toLowerCase())||'';}
    return '';
  }
  function driverMustTravelTo(inviteCity){
    if(!inviteCity)return false;
    const cur=currentCity();
    if(cur!=='Onbekend')return cur!==inviteCity;
    return /niet\s+in\s+de\s+stad.*(?:reis\s+naar)|not\s+in\s+the\s+(?:right\s+)?city.*(?:travel\s+to)|reis\s+naar|travel\s+to/i.test(text());
  }
  // COM TEST5: dezelfde robuuste Accept-herkenning als het oude werkende COM-script.
  // Alleen echte Heist-links accepteren; geen generieke knoppen van andere modules.
  function acceptLink(){
    return [...document.querySelectorAll('a[href*="module=Heist" i]')].find(a=>{
      const label=norm(mrbPtLabel(a.textContent||''));
      const href=a.getAttribute('href')||'';
      return /\b(?:Accept|Accepteer)\b/i.test(label) &&
        !/\b(?:Decline|Reject|Cancel|Weiger|Annuleer)\b/i.test(label) &&
        !/\b(?:Lead a Heist|Leid een heist)\b/i.test(label) &&
        /module=Heist/i.test(href);
    });
  }
  function finalStart(){return [...document.querySelectorAll('input[type="submit"],button')].find(b=>/^(Start Heist|Start overval)$/i.test(norm(mrbPtLabel(b.value||b.textContent))));}
  function transferLink(){return [...document.querySelectorAll('a[href^="javascript:MakeTransfer("],a[onclick*="MakeTransfer"]')].find(a=>/Make Transfer|Verstuur|Transfer/i.test(norm(mrbPtLabel(a.textContent)))||/MakeTransfer/i.test((a.getAttribute('href')||'')+(a.getAttribute('onclick')||'')));}

  function goInfo(){
    if(!enabled())return;
    phase='check_timer';
    if(heistRaceOwnPriority()){
      phase='wait_race';
      status('Heisttimer wacht: actieve of geplande Race wordt eerst volledig afgerond');
      next(goInfo,3000);
      return;
    }
    status('Heist: Mijn Account controleren');
    load('/information.php');
    next(()=>{
      checkAvailability();
    },rand(1400,2600));
  }
  function checkAvailability(){
    if(!enabled())return;
    phase='check_timer';
    if(heistRaceOwnPriority()){
      phase='wait_race';
      status('Heistcontrole wacht: Race heeft voorrang');
      next(checkAvailability,3000);
      return;
    }
    if(!onInfo()){goInfo();return;}
    const raw=readHeistTimer();
    if(!raw){phase='wait_timer';try{unsafeWindow.mrbGroupTransaction?.release?.('heist','heisttimer niet gevonden');}catch(_){}status('Heisttimer niet gevonden; over 15 sec opnieuw');next(checkAvailability,15000);return;}
    const wait=parseTimer(raw);
    if(wait>0){confirmPreviewStart();phase='cooldown';try{unsafeWindow.mrbGroupTransaction?.release?.('heist','heist cooldown');}catch(_){}setInvitePending(false);status(`Heist cooldown: ${raw}`);if(!cooldownPreviewProbe(wait))next(goInfo,wait+rand(5000,15000));return;}
    if(!/^(Nu|Now|Ready)$/i.test(raw)){phase='wait_timer';try{unsafeWindow.mrbGroupTransaction?.release?.('heist','heist niet runnable');}catch(_){}status(`Heiststatus: ${raw}`);next(checkAvailability,10000);return;}
    if(role()==='leader'){
      try{unsafeWindow.mrbGroupTransaction?.acquire?.('heist','READY');}catch(_){}
      phase='leader_start_pending';
      status('Heist Nu · Leider start over enkele seconden');
      next(leaderStart,rand(4000,10000));
    } else {
      // TEST27J: een Driver die alleen zoekt of er een uitnodiging bestaat is nog
      // geen echte groeps-transactie. Geen ownership claimen; Race blijft vrij om
      // direct te starten/accepten wanneer die intussen runnable wordt.
      phase='driver_start_pending';
      status('Heist Nu · Driver doet één passieve uitnodigingscontrole');
      next(driverStart,rand(8000,14000));
    }
  }

  function readRaceTimerForHeist(){
    if(!onInfo()) return '';
    for(const row of document.querySelectorAll('tr')){
      const cells=[...row.querySelectorAll(':scope > th,:scope > td')];
      if(cells.length<2) continue;
      const label=norm(mrbPtLabel(cells[0]?.textContent||'')).replace(/[:?]+$/,'');
      if(!/^(?:Volgende\s+.*race.*|Next\s+.*race.*)$/i.test(label)) continue;
      return norm(mrbPtTime(cells[1]?.textContent||cells[cells.length-1]?.textContent||''));
    }
    return '';
  }
  function releaseStaleRaceBeforeHeist(){
    const raw=readRaceTimerForHeist();
    if(!raw || /^(Nu|Now|Ready)$/i.test(raw)) return false;
    const wait=parseTimer(raw);
    if(!(wait>0)) return false;

    // De server bevestigt dat Race al klaar/cooldown is. Een in-memory
    // WAITING_DRIVER/RUNNING of achtergebleven startplan is dan per definitie stale.
    try{unsafeWindow.mrbRaceTransaction?.release?.();}catch(_){}
    try{
      const saved=get('race_idlePlan_v1','');
      const plan=typeof saved==='string'&&saved?JSON.parse(saved):saved;
      if(plan?.type==='start') set('race_idlePlan_v1','');
    }catch(_){set('race_idlePlan_v1','');}
    try{
      const race=unsafeWindow.mrbModuleStateRegistry?.get?.('race');
      const phase=String(race?.phase||race?.state||'').toUpperCase();
      if(/^(?:STARTING|LEADER_OPEN|LEADER_INVITE|WAITING_DRIVER|RUNNING|DRIVER_OPEN|DRIVER_ACCEPT|DRIVER_CAR)$/.test(phase)){
        unsafeWindow.mrbModuleStateRegistry?.set?.('Race',{phase:'IDLE',state:'IDLE',detail:`servercooldown bevestigd: ${raw}`,updatedAt:Date.now(),running:!!get('race_scriptAan',false)});
      }
    }catch(_){}
    return true;
  }
  function heistRaceOwnPriority(){
    try{
      const owner=String(unsafeWindow.mrbGroupTransaction?.owner?.()||'');
      // Als Heist zelf eigenaar is, mag geen oude Race-state de lopende Heist
      // meer pauzeren. Is Race eigenaar, dan wacht Heist wel netjes.
      if(owner==='heist') return false;
      if(owner==='race') return true;
      releaseStaleRaceBeforeHeist();
      return unsafeWindow.mrbRaceTransaction?.active?.()===true;
    }catch(_){return false;}
  }
  function waitForRaceBefore(fn,context='Heist-actie'){
    if(!heistRaceOwnPriority())return false;
    let detail='actieve Race wordt eerst afgemaakt';
    try{
      const phase=unsafeWindow.mrbRaceTransaction?.phase?.();
      if(phase)detail+=` (${phase})`;
    }catch(_){}
    status(`${context} wacht: ${detail}`);
    next(fn,3000);
    return true;
  }
  function leaderStart(){
    if(waitForRaceBefore(leaderStart,'Heist Leider'))return;
    // 5.8.41: een eerder geplande start mag nooit blind GroupCrimes openen.
    // Op Mijn Account is de actuele server-timer opnieuw de bron van waarheid.
    if(onInfo()){
      const raw=readHeistTimer();
      if(raw){
        const wait=parseTimer(raw);
        if(wait>0){confirmPreviewStart();setInvitePending(false);phase='cooldown';status(`Heist start geannuleerd · cooldown: ${raw}`);next(goInfo,wait+rand(5000,15000));return;}
        if(!/^(Nu|Now|Ready)$/i.test(raw)){status(`Heist start wacht op geldige timerstatus: ${raw}`);next(goInfo,10000);return;}
      }
    }
    phase='inviting';acceptChecks=0;load('/?module=GroupCrimes');next(()=>inspectLeaderGroup(true),rand(1500,3000));
  }
  function inspectLeaderGroup(initial=false){
    if(!enabled()||role()!=='leader')return;
    rememberPreviewList();

    // TEST30O: server-side Driver-ready is de beslissende handoff. Als GroupCrimes
    // de finale Start Heist-knop al toont, start de Leider direct. Deze check moet
    // VOOR Race-prioriteit staan; anders kan een reeds geaccepteerde Heist nog
    // minuten wachten op een andere groepsflow terwijl de Driver al klaarstaat.
    if(onGroup()){
      const readyStart=finalStart();
      if(readyStart){
        try{unsafeWindow.mrbGroupTransaction?.acquire?.('heist','LEADER_DRIVER_READY');}catch(_){}
        setInvitePending(false);
        phase='starting';
        status('Driver gereed · Heist direct starten');
        rememberPreviewStart();readyStart.click();
        phase='started';
        next(()=>inspectLeaderGroup(false),rand(5000,8000));
        return;
      }
    }

    if(waitForRaceBefore(()=>inspectLeaderGroup(initial),'Heist Leider-controle'))return;
    // 5.8.41: GroupCrimes zelf kan al aantonen dat de vorige Heist is afgerond.
    // Stop dan onmiddellijk de stale Leider-flow voordat enige hernavigatie plaatsvindt.
    if(onGroup()){
      const cooldownRaw=readGroupHeistCooldown();
      if(cooldownRaw&&hardStopHeistCooldown(cooldownRaw,'Groepsmisdaden'))return;
    }
    if(!onGroup()){
      const since=Date.now()-heistLastGroupNavAt;
      if(since>=HEIST_GROUP_RENAV_MIN_MS){
        heistLastGroupNavAt=Date.now();
        load('/?module=GroupCrimes');
        status('Heist: Groepsmisdaden éénmalig geopend; wachten op zichtbare pagina');
        next(()=>inspectLeaderGroup(initial),rand(2500,4000));
      }else{
        status(`Heist: SPA-pagina wordt nog opgebouwd; geen hernavigatie (${Math.ceil((HEIST_GROUP_RENAV_MIN_MS-since)/1000)}s)`);
        next(()=>inspectLeaderGroup(initial),Math.max(1200,HEIST_GROUP_RENAV_MIN_MS-since));
      }
      return;
    }
    heistLastGroupNavAt=0;
    const transfer=transferLink();
    if(transfer){setInvitePending(false);status(`Heist winst versturen naar ${driverName()}`);transfer.click();next(goInfo,rand(5000,10000));return;}
    const start=finalStart();
    if(start){setInvitePending(false);status('Driver gereed · Heist starten');rememberPreviewStart();start.click();phase='started';next(()=>inspectLeaderGroup(false),rand(5000,8000));return;}
    if(/Wanna kick him out for his lazy behaviour|wachten op.*(?:driver|bestuurder)|driver.*(?:accepted|geaccepteerd)|verwijder(?:en|d)?\s+als\s+bestuurder|remove.*driver|huidige\s+bestuurder/i.test(text())){phase='waiting';scheduleLeaderCheck();return;}
    // Controleer de Leider-stad vóórdat "Leid een heist" mag worden geopend.
    // Voorheen stond deze controle pas na groupLeadLink(), waardoor een
    // zichtbare link in een uitgevinkte huidige stad onmiddellijk werd gevolgd.
    const allowed=citySettings(),av=availableCities(),cur=currentCity();
    if(cur==='Onbekend'){status('PT: huidige stad niet herkend; Heist wacht veilig');next(goInfo,30000);return;}
    if(cur!=='Onbekend'&&allowed[cur]===false){
      if(!av.length){
        travelTarget='';
        status(`Heist geblokkeerd: ${cur} is uitgevinkt en er is geen toegestane beschikbare stad.`);
        next(goInfo,30000);
        return;
      }
      travelTarget=av[0];
      status(`${cur} is uitgevinkt · reizen naar toegestane stad ${travelTarget}`);
      load('/?module=Travel');
      next(travelFlow,rand(900,1600));
      return;
    }
    if(av.length&&cur!=='Onbekend'&&!av.includes(cur)){
      travelTarget=av[0];
      status(`Huidige stad ongeschikt · reizen naar ${travelTarget}`);
      load('/?module=Travel');
      next(travelFlow,rand(900,1600));
      return;
    }
    const lead=groupLeadLink();
    if(lead){status('Leid een heist openen');lead.click();next(leaderActionPage,rand(1500,3000));return;}
    if(invitePending()){
      phase='waiting';
      status('Uitnodiging loopt · over 8-12 sec opnieuw controleren');
      scheduleLeaderCheck();
      return;
    }
    if(initial){status('Geen Heistactie zichtbaar; over 30 sec opnieuw');next(goInfo,30000);return;}
    scheduleLeaderCheck();
  }
  function leaderActionPage(){
    if(!enabled()||role()!=='leader')return;
    if(!onHeist()){load('/?module=Heist&action=');next(leaderActionPage,rand(1200,2200));return;}
    const root=document.querySelector('#module_Heist,.moduleHeist,#game_container')||document;
    const driver=root.querySelector('input[name="driver"],input[name*="driver" i]');
    const bullets=root.querySelector('input[name*="bullet" i],input[name*="kogel" i],input[name*="ammo" i]');
    const gun=root.querySelector('select[name="gun"],select[name*="weapon" i]');
    if(driver&&norm(driver.value).toLowerCase()!==driverName().toLowerCase()){setInput(driver,driverName());return next(leaderActionPage,450);}
    if(bullets&&String(bullets.value).replace(/\D/g,'')!=='50'){setInput(bullets,'50');return next(leaderActionPage,450);}
    if(gun&&!/tommy\s*gun/i.test(norm(gun.selectedOptions?.[0]?.textContent))){selectTommy(gun);return next(leaderActionPage,450);}
    const btn=[...root.querySelectorAll('input[type="submit"],button')].find(b=>/^Start$/i.test(norm(mrbPtLabel(b.value||b.textContent))));
    if(btn&&driver&&bullets&&gun){status(`Heist uitnodiging versturen aan ${driverName()}`);setInvitePending(true);btn.click();phase='waiting';acceptChecks=0;next(()=>inspectLeaderGroup(false),rand(8000,12000));return;}
    status('Heistformulier wordt opgebouwd');next(leaderActionPage,1500);
  }
  function scheduleLeaderCheck(){
    acceptChecks++;
    if(acceptChecks>=MAX_ACCEPT_CHECKS){setInvitePending(false);try{unsafeWindow.mrbGroupTransaction?.release?.('heist','driver-wachtlimiet');}catch(_){}status('Driver niet gereed na 30 controles; terug naar Mijn Account');next(goInfo,3000);return;}
    const delay=rand(8000,12000);
    phase='waiting';
    try{unsafeWindow.mrbGroupTransaction?.release?.('heist','Heist Leider wacht passief op Driver');}catch(_){}
    status(`Wachten op Driver · controle ${acceptChecks}/${MAX_ACCEPT_CHECKS} over 8-12 sec · overige timers vrij`);
    // TEST30B: wachten bezit GroupCrimes niet. Mijn Account is het rustpunt; de
    // centrale dispatcher kan Race/Spot/Crimes/Cars tussendoor laten lopen.
    load('/information.php');
    next(()=>inspectLeaderGroup(false),delay);
  }

  function driverStart(){
    if(waitForRaceBefore(driverStart,'Heist Driver'))return;
    phase='driver';load('/?module=GroupCrimes');next(driverAcceptLoop,rand(1500,3000));
  }
  function driverAcceptLoop(){
    if(!enabled()||role()!=='driver')return;
    if(waitForRaceBefore(driverAcceptLoop,'Heist-uitnodiging'))return;
    if(onHeist()){driverFinalize();return;}
    // COM TEST5: zichtbare Heist-uitnodiging gaat voor URL/pagina-herkenning.
    // De COM-site kan via AJAX al GroupCrimes tonen terwijl location nog op information.php staat.
    const visibleInvite=acceptLink();
    if(!onGroup()&&!visibleInvite){load('/?module=GroupCrimes');next(driverAcceptLoop,rand(1500,3000));return;}
    const inviteCity=driverInviteCity();
    const cur=currentCity();
    if(driverMustTravelTo(inviteCity)){
      travelTarget=inviteCity;
      status(`Uitnodiging is in ${inviteCity} · Driver reist vanaf ${cur}`);
      load('/?module=Travel');
      next(travelFlow,rand(900,1600));
      return;
    }
    const acc=visibleInvite||acceptLink();
    if(acc){
      // TEST27J: pas een echte uitnodiging maakt Heist atomair. Tot dit moment was
      // de Driver-probe volledig yieldable en kon Race zonder vertraging voorgaan.
      const owned=unsafeWindow.mrbGroupTransaction?.acquire?.('heist','DRIVER_INVITE_FOUND')!==false;
      if(!owned){
        status('Heist-uitnodiging gevonden · wachten tot actieve groepsflow vrij is');
        next(driverAcceptLoop,1000);
        return;
      }
      clearDriverProbeBackoff();
      phase='driver_accept';
      status('Heist-uitnodiging accepteren');
      acc.click();
      next(driverFinalize,rand(1500,4000));
      return;
    }
    // TEST27J structureel: geen zelfstandige Heist Driver-loop meer. Na precies
    // één lege probe gaat ownership vrij, wordt alleen een deadline opgeslagen
    // en stopt de module. De Unified Dispatcher beslist wanneer Heist opnieuw mag.
    const until=deferDriverProbe();
    phase='idle';
    try{unsafeWindow.mrbGroupTransaction?.release?.('heist','lege Driver-probe; yield aan dispatcher');}catch(_){}
    status(`Geen Heist-uitnodiging zichtbaar · Driver yieldt; volgende centrale probe over ongeveer ${Math.max(1,Math.ceil((until-Date.now())/1000))}s`);
    load('/information.php');
    clearLoop();
  }
  function driverFinalize(){
    if(!enabled()||role()!=='driver')return;
    if(waitForRaceBefore(driverFinalize,'Heist Driver-auto/reis'))return;
    // Vanaf acceptatie/Heist-detail is er een echte opdracht en hoort Heist de
    // gedeelde groepsflow te bezitten tot ready/result/cooldown.
    try{
      const owner=String(unsafeWindow.mrbGroupTransaction?.owner?.()||'');
      if(!owner) unsafeWindow.mrbGroupTransaction?.acquire?.('heist','DRIVER_ACTIVE');
    }catch(_){}
    if(!onHeist()){load('/?module=Heist&action=');next(driverFinalize,rand(1200,2400));return;}

    // De 'je bent niet in de stad'-melding is zelf al een moduleHeist-pagina.
    // Controleer daarom vóór het zoeken naar een auto altijd eerst de Travel-link.
    const inviteCity=driverInviteCity();
    if(driverMustTravelTo(inviteCity)){
      const cur=currentCity();
      travelTarget=inviteCity;
      status(`Heist is in ${inviteCity} · Driver reist vanaf ${cur}`);
      load('/?module=Travel');
      next(travelFlow,rand(900,1600));
      return;
    }

    const root=document.querySelector('#module_Heist,.moduleHeist,#game_container')||document;
    const select=root.querySelector('select[name*="car" i],select[name*="auto" i],select');
    if(select){
      const opt=[...select.options].find(o=>!o.disabled&&!/^(?:|0|-1|-)$/.test(norm(o.value))&&!/kies|choose|select|geen auto|no car/i.test(norm(mrbPtText(mrbPtLabel(o.textContent)))));
      if(opt&&String(select.value)!==String(opt.value)){select.value=opt.value;select.dispatchEvent(new Event('change',{bubbles:true}));return next(driverFinalize,450);}
    }
    const ready=[...root.querySelectorAll('input[type="submit"],button')].find(b=>/^(Ready|Klaar|Gereed)$/i.test(norm(mrbPtLabel(b.value||b.textContent))));
    if(ready){status('Auto gekozen · Klaar bevestigen');ready.click();next(goInfo,rand(18000,30000));return;}
    if(/wacht.*leider|wait.*leader|you are ready|je bent klaar/i.test(text())){status('Driver staat klaar · wachten op Leider');next(goInfo,rand(10000,20000));return;}
    status('Driver-autoformulier wordt opgebouwd');next(driverFinalize,3000);
  }

  function travelFlow(){
    if(!enabled()||!travelTarget)return;
    if(waitForRaceBefore(travelFlow,'Heist-reis'))return;
    if(role()==='leader'){
      const allowed=citySettings();
      if(allowed[travelTarget]!==true){
        const rejected=travelTarget;
        travelTarget='';
        status(`Reis geannuleerd: ${rejected} is inmiddels uitgevinkt.`);
        next(goInfo,500);
        return;
      }
    }
    // COM TEST9: na handmatige reis een oude Driver-bestemming niet blind uitvoeren.
    if(role()==='driver' && currentCity()!=='Onbekend' && currentCity()===travelTarget){
      const arrived=travelTarget;travelTarget='';status(`Al in ${arrived}; geen nieuwe reis nodig`);next(driverStart,300);return;
    }
    if(!onTravel()){load('/?module=Travel');next(travelFlow,1000);return;}
    if(currentCity()===travelTarget){const arrived=travelTarget;travelTarget='';status(`Aangekomen in ${arrived}`);if(role()==='leader')leaderStart();else driverStart();return;}
    const confirm=document.querySelector('button[name="jqi_state0_buttonTravel"],.jqi button[name*="buttonTravel"]');
    if(confirm){confirm.click();next(()=>{if(role()==='leader')leaderStart();else driverStart();},rand(1800,3200));return;}
    const id=CITY_ID[travelTarget];
    try{if(typeof unsafeWindow.onTravelData==='function'){unsafeWindow.onTravelData(id);next(travelFlow,700);return;}}catch(_){}
    const a=document.querySelector(`a[onclick^="onTravelData(${id})"]`);
    if(a){a.click();next(travelFlow,700);return;}
    status(`Reis naar ${travelTarget} kon niet worden geopend`);next(goInfo,15000);
  }

  function syncMenu(){
    const old=document.getElementById('mrb-heist-integrated-block');
    if(old) old.remove();
    const root=document.querySelector('#mrbGoldMenu .gm-blocks');
    if(!root){mrbSetTimeout(syncMenu,500);return;}
    const block=document.createElement('div');block.className='gm-block';block.dataset.id='02-heist-rebuild';block.id='mrb-heist-integrated-block';
    const cs=citySettings();
    block.innerHTML=`<div class="gm-block-header"><div class="gm-block-title">Heist</div><div class="gm-block-tools"><button class="gm-min">↧</button></div></div><div class="gm-block-body"><div class="gm-row" style="align-items:center;gap:8px"><button data-heist-toggle class="gm-btn">Start</button><div data-heist-state class="gm-status" style="margin:0">Uit</div></div><div style="margin-top:6px"><label><input type="radio" name="mrb-heist-role" value="leader"> Leider</label> <label><input type="radio" name="mrb-heist-role" value="driver"> Driver</label></div><div style="margin-top:6px;font-size:11px"><b>Driver:</b> <span data-heist-driver>-</span></div><div data-heist-status style="margin-top:5px;font-size:11px;color:#d8c98f">Gestopt</div><div data-heist-preview style="margin-top:4px;font-size:11px;color:#d8c98f"></div><div data-heist-cities-wrap style="margin-top:7px;border-top:1px solid rgba(255,214,102,.16);padding-top:6px"><b style="font-size:11px">Leider: steden gebruiken</b><div style="margin-top:3px">${CITIES.map(c=>`<label style="display:inline-flex;align-items:center;gap:4px;width:47%;margin:2px 0"><input type="checkbox" data-heist-city="${c}" ${cs[c]?'checked':''}> ${c}</label>`).join('')}</div></div></div>`;
    root.appendChild(block);
    const render=()=>{const on=enabled(),r=role();if(on&&r==='leader'&&previewGroupVisible())rememberPreviewList();block.querySelector('[data-heist-toggle]').textContent=on?'Stop':'Start';block.querySelector('[data-heist-state]').textContent=on?`Actief · ${r==='leader'?'Leider':'Driver'}`:'Uit';block.querySelector('[data-heist-driver]').textContent=driverName();block.querySelector('[data-heist-status]').textContent=on?String(get(K_STATUS,'Wachten op controle')):'Gestopt';const preview=block.querySelector('[data-heist-preview]');preview.textContent=on&&r==='leader'&&(/cooldown/i.test(String(get(K_STATUS,'')))||phase==='cooldown'||travelTarget)?nextHeistPreview():'';preview.style.display=preview.textContent?'':'none';block.querySelector('[data-heist-cities-wrap]').style.display=r==='leader'?'block':'none';block.classList.toggle('gm-block-active',on);block.querySelectorAll('input[name="mrb-heist-role"]').forEach(x=>x.checked=x.value===r);};
    block.querySelector('.gm-min').onclick=()=>block.classList.toggle('gm-collapsed');
    function setEnabled(on){
      on=on===true;
      if(enabled()===on){render();return;}
      set(K_ON,on);clearLoop();phase='idle';acceptChecks=0;if(!on){setInvitePending(false);clearDriverProbeBackoff();try{unsafeWindow.mrbGroupTransaction?.release?.('heist','heist uit');}catch(_){}}status(on?'Heist gestart':'Gestopt');render();if(on&&sessionAllowsHeist())next(goInfo,300);
    }
    unsafeWindow.mrbHeistSessionSetEnabled=setEnabled;
    block.querySelector('[data-heist-toggle]').onclick=()=>setEnabled(!enabled());
    block.querySelectorAll('input[name="mrb-heist-role"]').forEach(x=>x.onchange=()=>{if(x.checked){set(K_ROLE,x.value);clearDriverProbeBackoff();clearLoop();phase='idle';status(`Rol: ${x.value==='leader'?'Leider':'Driver'}`);render();if(enabled())next(goInfo,300);}});
    block.querySelectorAll('input[data-heist-city]').forEach(x=>x.onchange=()=>{
      const city=x.dataset.heistCity;
      const s=citySettings();
      s[city]=x.checked;
      set(K_CITIES,s);
      if(!x.checked&&role()==='leader'&&travelTarget===city){
        travelTarget='';
        status(`Reisdoel ${city} gewist omdat de stad is uitgevinkt.`);
        clearLoop();
        if(enabled())next(goInfo,300);
      }
      render();
    });
    render();mrbSetInterval(render,1000);
    try{window.__mrbAddManualOrderButtons?.(block);window.__mrbRefreshCategories?.();mrbSetTimeout(()=>window.__mrbRefreshCategories?.(),250);}catch(_){}
  }

  syncMenu();
  function unifiedCanWake(){
    if(!enabled()||!sessionAllowsHeist())return false;
    if(role()==='driver'&&!driverProbeAllowed())return false;
    const p=String(phase||'idle').toLowerCase();
    return /^(?:idle|cooldown)$/.test(p);
  }
  function unifiedWake(){
    if(!unifiedCanWake())return false;
    clearLoop();
    phase='check_timer';
    next(goInfo,150);
    return true;
  }
  unsafeWindow.mrbHeistCoreControl=Object.freeze({
    setEnabled:on=>unsafeWindow.mrbHeistSessionSetEnabled?.(on===true),
    wake:unifiedWake,
    canWake:unifiedCanWake,
    getState:()=>({enabled:enabled(),role:role(),phase,status:String(get(K_STATUS,'')||''),driverProbeAfter:driverProbeAfter()})
  });
  if(enabled()) next(goInfo,600);
})();
// ==========================================================
// TEST27Z CC+SPOT LOGOUT DIAG
// Read-only diagnose bovenop de bestaande Flight Recorder.
// Bewaart geen extra navigatie/actie-state en wijzigt geen moduleflow.
// Console: mrbLogoutDiag() / mrbLogoutDiag(true)
// ==========================================================
(function MRBLogoutDiag(){
  'use strict';
  if (unsafeWindow.__mrbLogoutDiagInstalled) return;
  unsafeWindow.__mrbLogoutDiagInstalled = true;

  const clean=v=>String(v==null?'':v).replace(/\s+/g,' ').trim();
  function safe(fn,fallback=null){ try{return fn();}catch(_){return fallback;} }
  function snapshot(){
    const cc=safe(()=>unsafeWindow.mrbV9CrimesCars?.state?.(),{})||{};
    const spot=safe(()=>unsafeWindow.mrbSpotRaidCoreV3?.getState?.(),{})||{};
    const heist=safe(()=>unsafeWindow.mrbHeistCoreControl?.getState?.(),{})||{};
    const race=safe(()=>unsafeWindow.mrbModuleStateRegistry?.get?.('Race')||unsafeWindow.mrbModuleStateRegistry?.get?.('race'),{})||{};
    const group=safe(()=>unsafeWindow.mrbGroupTransaction?.state?.(),{})||{};
    const nav=safe(()=>unsafeWindow.mrbNavigationGate?.state?.(),{})||{};
    const session=safe(()=>unsafeWindow.mrbSessionSafeMode?.state?.(),{})||{};
    const backoff=safe(()=>unsafeWindow.mrbServerBackoff?.state?.(),{})||{};
    return {
      at:new Date().toISOString(),
      href:String(location.href||''),
      sessionSafe:session,
      serverBackoff:backoff,
      navigation:nav,
      groupOwner:group,
      crimesCars:{
        running:!!cc.running,busy:!!cc.busy,current:clean(cc.current),
        crimesServerReady:!!cc.crimesServerReady,carsServerReady:!!cc.carsServerReady,
        confirmPendingKind:clean(cc.confirmPendingKind),forcedRetryKind:clean(cc.forcedRetryKind),
        jailReleasePending:!!cc.jailReleasePending
      },
      race:{enabled:!!(race.running||race.enabled),phase:clean(race.phase||race.state)},
      heist:{enabled:!!heist.enabled,role:clean(heist.role),phase:clean(heist.phase||heist.state)},
      spot:{enabled:!!spot.enabled,role:clean(spot.role),state:clean(spot.state),nextAt:Number(spot.nextAt||0)}
    };
  }

  function importantEvents(events){
    const re=/(INCIDENT|ENV_CHANGE|MODULE_STATES|SERVER_BACKOFF|GROUP_OWNER|NAV|ROUTE|SESSION|SAFE|JS_ERROR|UNHANDLED|CLICK_LIMIT|UNIFIED_|CC_|SPOT|HEIST|RACE)/i;
    const rows=(Array.isArray(events)?events:[]).filter(e=>re.test(String(e?.kind||'')));
    return rows.slice(-60);
  }

  function report(verbose=false){
    const rec=unsafeWindow.mrbFlightRecorder;
    const incident=safe(()=>rec?.lastIncident?.(),null);
    const live=safe(()=>rec?.live?.(),[])||[];
    const source=incident?.events?.length?'lastIncident':'live';
    const sourceEvents=incident?.events?.length?incident.events:live;
    const events=verbose?sourceEvents.slice(-180):importantEvents(sourceEvents);
    const result={source,incidentReason:clean(incident?.reason||''),incidentAt:incident?.frozenAt||0,current:snapshot(),events};
    try{
      console.group('[MRB Logout Diagnose]');
      console.log('Bron:',source,'Reden:',result.incidentReason||'-');
      console.log('Huidige status:',result.current);
      console.table(events);
      console.groupEnd();
    }catch(_){ try{console.log('[MRB Logout Diagnose]',result);}catch(__){} }
    return result;
  }

  const clearDiag=()=>safe(()=>unsafeWindow.mrbFlightRecorder?.clearIncident?.(),false);
  try { unsafeWindow.mrbLogoutDiag=report; unsafeWindow.mrbLogoutDiagClear=clearDiag; } catch(_) {}
  // Extra publicatiepaden voor loaders/userscript-isolatie zodat de gewone DevTools-console
  // de diagnosefunctie ook kan vinden.
  try { window.mrbLogoutDiag=report; window.mrbLogoutDiagClear=clearDiag; } catch(_) {}
  try { globalThis.mrbLogoutDiag=report; globalThis.mrbLogoutDiagClear=clearDiag; } catch(_) {}
  try { if(unsafeWindow?.window){ unsafeWindow.window.mrbLogoutDiag=report; unsafeWindow.window.mrbLogoutDiagClear=clearDiag; } } catch(_) {}
})();

