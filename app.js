'use strict';

const STORAGE_KEY = 'gotejar-kit-vender-system-v1'; // Mantida para preservar os cadastros já existentes no navegador.
const SYNC_META_KEY = 'cookie-pricer-cloud-sync-v1';
const GOOGLE_LINK_PENDING_KEY = 'cookie-pricer-google-link-pending-v1';
const SUPABASE_URL = 'https://swfvpycywqelztafjwnq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_fqDSUG_q0hcK6yjR2xWUZQ_8XjZ2nul';
const SUPABASE_TABLE = 'cookie_pricer_data';
const APP_REDIRECT_URL = 'https://nataliarochaz.github.io/cookie-pricer/';
const DEFAULT_STATE = {
  version: 1,
  ingredients: [
    { id:'ing-sugar', name:'Açúcar refinado', price:2.99, packQty:1000, unit:'g', note:'' },
    { id:'ing-brown-sugar', name:'Açúcar mascavo', price:8.49, packQty:500, unit:'g', note:'' },
    { id:'ing-egg', name:'Ovo', price:20, packQty:30, unit:'un', note:'Cartela de 30' },
    { id:'ing-butter', name:'Manteiga sem sal', price:8.49, packQty:200, unit:'g', note:'Confira a composição no rótulo' },
    { id:'ing-flour', name:'Farinha de trigo tipo 1', price:2.79, packQty:1000, unit:'g', note:'Tipo 1' },
    { id:'ing-baking-powder', name:'Fermento químico em pó', price:5.49, packQty:100, unit:'g', note:'' },
    { id:'ing-choc-drops', name:'Gotas de chocolate', price:110, packQty:1000, unit:'g', note:'Vai dentro da massa' },
    { id:'ing-milk-choc', name:'Chocolate ao leite (barra 2 kg)', price:208, packQty:2000, unit:'g', note:'Vai no recheio' },
    { id:'ing-white-choc', name:'Chocolate branco', price:122, packQty:1000, unit:'g', note:'' },
    { id:'ing-semi-choc', name:'Chocolate meio amargo (145 g)', price:16.49, packQty:145, unit:'g', note:'Terceiro chocolate do Triplo Choco' },
    { id:'ing-choc-powder', name:'Chocolate em pó 70%', price:21.49, packQty:200, unit:'g', note:'' },
    { id:'ing-black-cocoa', name:'Cacau em pó / black', price:8, packQty:100, unit:'g', note:'' },
    { id:'ing-nutella', name:'Nutella', price:50, packQty:700, unit:'g', note:'Pote de 700 g' },
    { id:'ing-ovo-cream', name:'Creme de Ovomaltine', price:49, packQty:700, unit:'g', note:'' },
    { id:'ing-crunchy', name:'Flocos crocantes', price:13, packQty:160, unit:'g', note:'Crocante do Ovomaltine' },
    { id:'ing-dulce', name:'Doce de leite', price:8.90, packQty:400, unit:'g', note:'' },
    { id:'ing-alpino', name:'Creme Alpino / avelã', price:10, packQty:80, unit:'g', note:'' }
  ],
  doughs: [
    { id:'dough-traditional', name:'Tradicional', yield:11, components:[
      {id:'dc-trad-sugar',ingredientId:'ing-sugar',qty:180},{id:'dc-trad-brown',ingredientId:'ing-brown-sugar',qty:70},{id:'dc-trad-egg',ingredientId:'ing-egg',qty:2},{id:'dc-trad-butter',ingredientId:'ing-butter',qty:100},{id:'dc-trad-flour',ingredientId:'ing-flour',qty:380},{id:'dc-trad-powder',ingredientId:'ing-baking-powder',qty:8},{id:'dc-trad-drops',ingredientId:'ing-choc-drops',qty:100}
    ]},
    { id:'dough-chocolate', name:'Chocolate', yield:10, components:[
      {id:'dc-choc-sugar',ingredientId:'ing-sugar',qty:180},{id:'dc-choc-brown',ingredientId:'ing-brown-sugar',qty:70},{id:'dc-choc-egg',ingredientId:'ing-egg',qty:2},{id:'dc-choc-butter',ingredientId:'ing-butter',qty:110},{id:'dc-choc-flour',ingredientId:'ing-flour',qty:320},{id:'dc-choc-powder',ingredientId:'ing-baking-powder',qty:8},{id:'dc-choc-drops',ingredientId:'ing-choc-drops',qty:100},{id:'dc-choc-cocoa',ingredientId:'ing-choc-powder',qty:20}
    ]},
    { id:'dough-red-velvet', name:'Red Velvet', yield:10, components:[
      {id:'dc-rv-sugar',ingredientId:'ing-sugar',qty:240},{id:'dc-rv-egg',ingredientId:'ing-egg',qty:2},{id:'dc-rv-butter',ingredientId:'ing-butter',qty:80},{id:'dc-rv-flour',ingredientId:'ing-flour',qty:320},{id:'dc-rv-powder',ingredientId:'ing-baking-powder',qty:8},{id:'dc-rv-white',ingredientId:'ing-white-choc',qty:100},{id:'dc-rv-cocoa',ingredientId:'ing-choc-powder',qty:35}
    ]},
    { id:'dough-black', name:'Black', yield:10, components:[
      {id:'dc-black-sugar',ingredientId:'ing-sugar',qty:200},{id:'dc-black-brown',ingredientId:'ing-brown-sugar',qty:70},{id:'dc-black-egg',ingredientId:'ing-egg',qty:2},{id:'dc-black-butter',ingredientId:'ing-butter',qty:120},{id:'dc-black-flour',ingredientId:'ing-flour',qty:320},{id:'dc-black-powder',ingredientId:'ing-baking-powder',qty:8},{id:'dc-black-cocoa',ingredientId:'ing-black-cocoa',qty:40}
    ]},
    { id:'dough-brownie', name:'Brownie', yield:9, components:[
      {id:'dc-brownie-sugar',ingredientId:'ing-sugar',qty:140},{id:'dc-brownie-egg',ingredientId:'ing-egg',qty:2},{id:'dc-brownie-butter',ingredientId:'ing-butter',qty:100},{id:'dc-brownie-flour',ingredientId:'ing-flour',qty:105},{id:'dc-brownie-drops',ingredientId:'ing-choc-drops',qty:150},{id:'dc-brownie-cocoa',ingredientId:'ing-black-cocoa',qty:20}
    ]}
  ],
  fillings: [
    { id:'filling-nutella', name:'Nutella', other:0, note:'', components:[{id:'fc-nutella-nutella',ingredientId:'ing-nutella',qty:40}] },
    { id:'filling-ovo', name:'Ovomaltine', other:0, note:'', components:[{id:'fc-ovo-cream',ingredientId:'ing-ovo-cream',qty:32},{id:'fc-ovo-crunchy',ingredientId:'ing-crunchy',qty:8}] },
    { id:'filling-triple', name:'Triplo Choco', other:0, note:'', components:[{id:'fc-trip-milk',ingredientId:'ing-milk-choc',qty:13},{id:'fc-trip-white',ingredientId:'ing-white-choc',qty:13},{id:'fc-trip-semi',ingredientId:'ing-semi-choc',qty:13}] },
    { id:'filling-red-velvet', name:'Red Velvet', other:1.05, note:'Valor direto por cookie, conforme a ficha original.', components:[] },
    { id:'filling-dulce', name:'Doce de Leite', other:0, note:'', components:[{id:'fc-dulce-dulce',ingredientId:'ing-dulce',qty:40}] },
    { id:'filling-duo', name:'Duo', other:0, note:'', components:[{id:'fc-duo-milk',ingredientId:'ing-milk-choc',qty:12},{id:'fc-duo-white',ingredientId:'ing-white-choc',qty:12}] },
    { id:'filling-alpino', name:'Alpino', other:0.67, note:'Valor direto por cookie, conforme a ficha original.', components:[{id:'fc-alpino-alpino',ingredientId:'ing-alpino',qty:20}] },
    { id:'filling-kinder', name:'Kinder', other:5.32, note:'Valor direto por cookie, conforme a ficha original.', components:[] },
    { id:'filling-brookie', name:'Brookie', other:1.28, note:'Valor direto por cookie, conforme a ficha original.', components:[{id:'fc-brookie-ovo',ingredientId:'ing-ovo-cream',qty:20}] },
    { id:'filling-traditional', name:'Tradicional', other:0, note:'', components:[{id:'fc-trad-milk',ingredientId:'ing-milk-choc',qty:22}] }
  ],
  cookies: [
    {id:'cookie-nutella',name:'Nutella',doughId:'dough-traditional',fillingId:'filling-nutella',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:15,platformFee:0.27},
    {id:'cookie-ovo',name:'Ovomaltine',doughId:'dough-chocolate',fillingId:'filling-ovo',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:15,platformFee:0.27},
    {id:'cookie-triple',name:'Triplo Choco',doughId:'dough-chocolate',fillingId:'filling-triple',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:15,platformFee:0.27},
    {id:'cookie-red-velvet',name:'Red Velvet',doughId:'dough-red-velvet',fillingId:'filling-red-velvet',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:12,platformFee:0.27},
    {id:'cookie-dulce',name:'Doce de Leite',doughId:'dough-chocolate',fillingId:'filling-dulce',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:12,platformFee:0.27},
    {id:'cookie-duo',name:'Duo',doughId:'dough-black',fillingId:'filling-duo',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:10,platformFee:0.27},
    {id:'cookie-alpino',name:'Alpino',doughId:'dough-black',fillingId:'filling-alpino',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:16,platformFee:0.27},
    {id:'cookie-kinder',name:'Kinder',doughId:'dough-chocolate',fillingId:'filling-kinder',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:18,platformFee:0.27},
    {id:'cookie-brookie',name:'Brookie',doughId:'dough-traditional',fillingId:'filling-brookie',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:16,platformFee:0.27},
    {id:'cookie-traditional',name:'Tradicional',doughId:'dough-traditional',fillingId:'filling-traditional',packagingKitId:'pack-kit-default',fixed:1.5,labor:0,markup:3,currentPrice:12,platformFee:0.27}
  ],
  kits: [
    {id:'kit-4',name:'Caixa com 4',qty:4,baseCookieId:'cookie-traditional',discount:0.05},
    {id:'kit-6',name:'Caixa com 6',qty:6,baseCookieId:'cookie-traditional',discount:0.10},
    {id:'kit-12',name:'Caixa com 12',qty:12,baseCookieId:'cookie-traditional',discount:0.15}
  ],
  packagings: [
    {id:'pack-ref-individual',name:'Embalagem por cookie (referência da planilha)',price:1,packQty:1,unit:'un',note:'Valor de referência de R$ 1,00 da planilha original. Atualize com o preço da sua embalagem real.'}
  ],
  packagingKits: [
    {id:'pack-kit-default',name:'Embalagem base (referência da planilha)',note:'Substitua os itens desta combinação pelas embalagens reais usadas no cookie.',components:[{id:'pack-component-default',packagingId:'pack-ref-individual',qty:1}],freightEnabled:false,freightTotal:10,freightCookieQty:12}
  ],
  unitBaseVersion: 2,
  packagingModelVersion: 1
};

let state = null;
let currentView = 'home';
let pendingConfirm = null;
let pendingScrollTo = null;
let floatingMenuOpen = false;
const expandedRecipeCards = new Set();
const expandedPackagingKitCards = new Set();
// Filtros locais da interface: não são gravados no banco nem no backup.
const liveSearchQueries = {ingredients:'',doughs:'',fillings:'',packagings:'',packagingKits:'',cookies:'',kits:''};

// Estado de autenticação e sincronização em nuvem.
let supabaseClient = null;
let authUser = null;
let cloudSyncReady = false;
let cloudSaveTimer = null;
let cloudPollTimer = null;
let cloudSaveInProgress = false;
let cloudSaveRequested = false;
let activatingUserId = null;
let activationPromise = null;
let passwordSetupInProgress = false;
let authReturnType = typeof window !== 'undefined' ? (new URLSearchParams((window.location.hash || '').replace(/^#/, '')).get('type') || '') : '';
let pendingLocalData = null;
let pendingCloudData = null;
let pendingCloudUpdatedAt = null;

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function makeId(prefix='item') { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`; }
function esc(value) { return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function mi(name, extraClass='') { return `<span class="material-symbols-outlined ${extraClass}" aria-hidden="true">${name}</span>`; }
function num(value) { const n = Number(value); return Number.isFinite(n) ? n : 0; }
function money(value) { return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(num(value)); }
function decimal(value, digits=2) { return new Intl.NumberFormat('pt-BR',{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(num(value)); }
function percent(value, digits=1) { return `${decimal(num(value)*100,digits)}%`; }
function findById(list,id) { return list.find(item => item.id === id) || null; }
const SORT_COLLECTIONS = {
  ingredients: {label:'Insumos', fields:[['name','Nome'],['packQty','Quantidade comprada'],['price','Preço pago'],['unitCost','Custo por unidade']]},
  doughs: {label:'Massas', fields:[['name','Nome'],['yield','Rendimento'],['totalQty','Soma das quantidades'],['cost','Custo da receita'],['unitCost','Custo por cookie']]},
  fillings: {label:'Recheios e finalizações', fields:[['name','Nome'],['kind','Tipo'],['totalQty','Soma das quantidades'],['componentCount','Nº de ingredientes'],['cost','Custo por cookie']]},
  packagings: {label:'Embalagens', fields:[['name','Nome'],['packQty','Quantidade comprada'],['price','Preço pago'],['unitCost','Custo unitário']]},
  packagingKits: {label:'Kits de embalagem', fields:[['name','Nome'],['componentCount','Nº de itens'],['cost','Custo por cookie']]},
  cookies: {label:'Sabores', fields:[['name','Nome'],['total','Custo total'],['doughCost','Custo da massa'],['fillingCost','Custo do recheio'],['finishingCost','Custo da finalização'],['packaging','Custo da embalagem'],['suggestedPrice','Preço sugerido'],['currentPrice','Preço atual'],['profitToday','Lucro atual'],['marginToday','Margem atual'],['platformPrice','Preço para plataforma'],['markup','Markup alvo']]},
  kits: {label:'Kits de venda', fields:[['name','Nome'],['qty','Quantidade'],['cost','Custo estimado'],['suggestedPrice','Preço sugerido'],['discount','Desconto'],['saving','Economia']]}
};
function collectionForSort(key) {
  const map={ingredients:'ingredients',doughs:'doughs',fillings:'fillings',packagings:'packagings',packagingKits:'packagingKits',cookies:'cookies',kits:'kits'};
  return state?.[map[key]] || [];
}
function sortValue(collection,item,field) {
  switch(collection) {
    case 'ingredients':
      if(field==='unitCost') return unitCost(item);
      if(field==='unit') return item.unit || '';
      return field==='name' ? (item.name||'') : num(item[field]);
    case 'doughs': {
      const stats=doughStats(item);
      if(field==='cost') return stats.cost;
      if(field==='unitCost') return stats.unitCost;
      if(field==='totalQty') return stats.totalQty;
      return field==='name' ? (item.name||'') : num(item[field]);
    }
    case 'fillings': {
      const stats=fillingStats(item);
      if(field==='cost') return stats.cost;
      if(field==='componentCount') return (item.components||[]).length;
      if(field==='totalQty') return stats.totalQty;
      if(field==='kind') return item.kind==='finishing'?'Finalização':'Recheio';
      return item.name||'';
    }
    case 'packagings':
      if(field==='unitCost') return packagingUnitCost(item);
      return field==='name' ? (item.name||'') : num(item[field]);
    case 'packagingKits': {
      const stats=packagingKitStats(item);
      if(field==='cost') return stats.cost;
      if(field==='componentCount') return (item.components||[]).length;
      return item.name||'';
    }
    case 'cookies': {
      const stats=cookieStats(item);
      if(field in stats) return num(stats[field]);
      return field==='name' ? (item.name||'') : num(item[field]);
    }
    case 'kits': {
      const stats=kitStats(item);
      if(field in stats) return num(stats[field]);
      if(field==='discount') return num(item.discount);
      return field==='name' ? (item.name||'') : num(item[field]);
    }
    default: return item?.[field] ?? '';
  }
}
function sortedRecords(collection,records) {
  const mode=state?.sortOrders?.[collection] || 'manual';
  if(mode==='manual') return records.slice();
  const [field,direction]=mode.split('-');
  const sign=direction==='desc'?-1:1;
  return records.map((item,index)=>({item,index,value:sortValue(collection,item,field)})).sort((a,b)=>{
    let cmp;
    if(typeof a.value==='number' && typeof b.value==='number') cmp=a.value-b.value;
    else cmp=String(a.value??'').localeCompare(String(b.value??''),'pt-BR',{numeric:true,sensitivity:'base'});
    return cmp===0 ? a.index-b.index : cmp*sign;
  }).map(entry=>entry.item);
}
function sortToolbar(collection) {
  const config=SORT_COLLECTIONS[collection];
  if(!config) return '';
  const selected=state?.sortOrders?.[collection] || 'manual';
  const options=[['manual','Ordem manual']];
  config.fields.forEach(([field,label])=>{
    const textField=['name','kind'].includes(field);
    options.push([`${field}-asc`,textField?`${label}: A–Z`:`${label}: menor → maior`]);
    options.push([`${field}-desc`,textField?`${label}: Z–A`:`${label}: maior → menor`]);
  });
  return `<div class="list-toolbar"><label for="sort-${collection}">Ordenar ${esc(config.label.toLowerCase())}</label><select id="sort-${collection}" class="field field-sm sort-select" data-sort-list-select="${collection}">${options.map(([value,label])=>`<option value="${value}" ${value===selected?'selected':''}>${esc(label)}</option>`).join('')}</select></div>`;
}
function sortItemControls(collection,id,index,length) {
  return `<div class="sort-item-controls" aria-label="Reordenar item">
    <button class="drag-handle" type="button" draggable="true" title="Arraste para reorganizar" aria-label="Arrastar item" data-sort-handle="true">${mi('drag_indicator')}</button>
    <button class="sort-move" type="button" title="Mover para cima" aria-label="Mover para cima" data-action="move-item" data-list-key="${collection}" data-id="${esc(id)}" data-direction="up" ${index===0?'disabled':''}>${mi('arrow_upward')}</button>
    <button class="sort-move" type="button" title="Mover para baixo" aria-label="Mover para baixo" data-action="move-item" data-list-key="${collection}" data-id="${esc(id)}" data-direction="down" ${index===length-1?'disabled':''}>${mi('arrow_downward')}</button>
  </div>`;
}
function moveItem(collection,id,directionOrTarget) {
  const list=collectionForSort(collection);
  if(!list.length) return;
  const currentMode=state?.sortOrders?.[collection] || 'manual';
  // Mantém a movimentação coerente com o que está visível quando há uma busca.
  const fullOrder=sortedRecords(collection,list);
  const query=liveSearchQueries[collection] || '';
  const visibleOrder=searchRecords(collection,fullOrder,query);
  const from=visibleOrder.findIndex(item=>item.id===id);
  if(from<0) return;
  let to=-1;
  if(directionOrTarget==='up') to=from-1;
  else if(directionOrTarget==='down') to=from+1;
  else to=visibleOrder.findIndex(item=>item.id===directionOrTarget);
  if(to<0 || to>=visibleOrder.length || to===from) return;
  const [item]=visibleOrder.splice(from,1);
  visibleOrder.splice(to,0,item);

  if(query.trim()) {
    // Reposiciona os resultados nas mesmas posições da lista completa, sem
    // deslocar os registros que não correspondem ao filtro.
    const visibleIds=new Set(searchRecords(collection,fullOrder,query).map(entry=>entry.id));
    let visibleIndex=0;
    const reorderedFull=fullOrder.map(entry=>visibleIds.has(entry.id)?visibleOrder[visibleIndex++]:entry);
    list.splice(0,list.length,...reorderedFull);
  } else {
    list.splice(0,list.length,...visibleOrder);
  }
  state.sortOrders=state.sortOrders||{};
  state.sortOrders[collection]='manual';
  saveState(); render();
  if(currentMode!=='manual') showToast('Ordem manual ativada. A posição do item foi atualizada.');
}

function renderFloatingAdd() {
  const config={
    ingredients:{type:'ingredient',label:'Novo insumo'},
    doughs:{type:'dough',label:'Nova massa'},
    fillings:{type:'filling',label:'Nova composição'},
    cookies:{type:'cookie',label:'Novo sabor'},
    prices:{type:'kit',label:'Novo kit de venda'}
  }[currentView];
  if(currentView==='packaging') return `<div class="floating-add"><div class="floating-add-menu ${floatingMenuOpen?'is-open':''}" aria-hidden="${!floatingMenuOpen}"><button class="floating-menu-item" data-action="add" data-type="packaging">Nova embalagem</button><button class="floating-menu-item" data-action="add" data-type="packagingKit">Novo kit de embalagem</button></div><button class="floating-add-button" type="button" data-action="toggle-add-menu" aria-label="Adicionar cadastro" aria-expanded="${floatingMenuOpen}">${mi('add')}</button></div>`;
  if(!config) return '';
  return `<div class="floating-add"><span class="floating-add-label">${esc(config.label)}</span><button class="floating-add-button" type="button" data-action="add" data-type="${config.type}" aria-label="${esc(config.label)}">${mi('add')}</button></div>`;
}
function lastUsed(entity, field, fallback) {
  const values = state && state.lastUsedDefaults && state.lastUsedDefaults[entity];
  return values && Object.prototype.hasOwnProperty.call(values, field) ? values[field] : fallback;
}
function rememberLastUsed(entity, field, value) {
  if (!state.lastUsedDefaults || typeof state.lastUsedDefaults !== 'object') state.lastUsedDefaults = {};
  if (!state.lastUsedDefaults[entity] || typeof state.lastUsedDefaults[entity] !== 'object') state.lastUsedDefaults[entity] = {};
  state.lastUsedDefaults[entity][field] = value;
}
function previousValue(list, field, fallback) {
  const last = Array.isArray(list) && list.length ? list[list.length - 1] : null;
  return last && last[field] !== undefined && last[field] !== null ? last[field] : fallback;
}
function fieldDefault(entity, field, list, fallback) {
  return lastUsed(entity, field, previousValue(list, field, fallback));
}
function relationDefault(entity, field, records, options, fallback='') {
  const candidate = fieldDefault(entity, field, records, fallback);
  if (options.some(item => item.id === candidate)) return candidate;
  if (options.some(item => item.id === fallback)) return fallback;
  return options[0]?.id || '';
}
function itemName(list,id,missing='Não definido') { return (findById(list,id)?.name) || missing; }
function getIngredient(id) { return findById(state.ingredients,id); }
function baseUnit(unit) { return unit === 'kg' ? 'g' : (unit || 'un'); }
function normalizedPurchaseQty(ingredient) {
  const qty = Math.max(0,num(ingredient?.packQty));
  return ingredient?.unit === 'kg' ? qty * 1000 : qty;
}
function unitCost(ingredient) {
  if (!ingredient) return 0;
  const qty = normalizedPurchaseQty(ingredient);
  return qty > 0 ? num(ingredient.price) / qty : 0;
}
function unitCostText(value, unit) {
  const absolute=Math.abs(num(value));
  const digits = unit === 'un' ? (absolute < 0.01 ? 4 : absolute < 0.1 ? 3 : 2) : 6;
  return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',minimumFractionDigits:digits,maximumFractionDigits:digits}).format(num(value)) + ` / ${unit}`;
}
function packagingUnitCost(packaging) {
  if (!packaging) return 0;
  const qty = Math.max(0,num(packaging.packQty));
  return qty > 0 ? Math.max(0,num(packaging.price))/qty : 0;
}
function packagingKitStats(kit) {
  if (!kit) return {cost:0,componentsCost:0,freight:0,freightTotal:0,freightCookieQty:12,freightEnabled:false,missing:0};
  let componentsCost=0, missing=0;
  (kit.components||[]).forEach(component=>{
    const item=findById(state.packagings||[],component.packagingId);
    if(!item){missing++;return;}
    componentsCost += Math.max(0,num(component.qty))*packagingUnitCost(item);
  });
  const freightEnabled=kit.freightEnabled===true;
  const freightTotal=Math.max(0,num(kit.freightTotal ?? 10));
  const freightCookieQty=Math.max(1,Math.floor(num(kit.freightCookieQty ?? 12) || 12));
  const freight=freightEnabled ? freightTotal/freightCookieQty : 0;
  return {cost:componentsCost+freight,componentsCost,freight,freightTotal,freightCookieQty,freightEnabled,missing};
}
function doughStats(dough) {
  if (!dough) return {cost:0,yield:0,unitCost:0,totalQty:0,missing:1};
  const comps = Array.isArray(dough.components) ? dough.components : [];
  let cost = 0, totalQty = 0, missing = 0;
  comps.forEach(comp => {
    const ing = getIngredient(comp.ingredientId);
    if (!ing) { missing++; return; }
    const qty = Math.max(0,num(comp.qty));
    totalQty += qty;
    cost += qty * unitCost(ing);
  });
  const yieldCount = Math.max(0,num(dough.yield));
  return {cost,totalQty,yield:yieldCount,unitCost:yieldCount>0?cost/yieldCount:0,missing};
}
function fillingStats(filling) {
  if (!filling) return {cost:0,gramCost:0,other:0,totalQty:0,missing:1};
  const comps = Array.isArray(filling.components) ? filling.components : [];
  let gramCost = 0, totalQty = 0, missing = 0;
  comps.forEach(comp => {
    const ing = getIngredient(comp.ingredientId);
    if (!ing) { missing++; return; }
    const qty = Math.max(0,num(comp.qty));
    totalQty += qty;
    gramCost += qty * unitCost(ing);
  });
  const other = Math.max(0,num(filling.other));
  return {cost:gramCost+other,gramCost,other,totalQty,missing};
}
function cookieStats(cookie) {
  const dough = findById(state.doughs,cookie.doughId);
  const fillingRecord = findById(state.fillings,cookie.fillingId);
  const finishingRecord = findById(state.fillings,cookie.finishingId);
  const filling = fillingRecord?.kind === 'finishing' ? null : fillingRecord;
  const finishing = finishingRecord?.kind === 'finishing' ? finishingRecord : null;
  const doughCost = doughStats(dough).unitCost;
  const fillingCost = fillingStats(filling).cost;
  const finishingCost = fillingStats(finishing).cost;
  const ingredientCost = doughCost + fillingCost + finishingCost;
  const selectedPackagingKit = findById(state.packagingKits||[],cookie.packagingKitId);
  const packaging = cookie.packagingKitId !== undefined
    ? packagingKitStats(selectedPackagingKit).cost
    : Math.max(0,num(cookie.packaging)); // compatibilidade com dados antigos até a migração
  const fixed = Math.max(0,num(cookie.fixed));
  const labor = Math.max(0,num(cookie.labor));
  const total = ingredientCost + packaging + fixed + labor;
  const markup = Math.max(0,num(cookie.markup));
  const suggestedPrice = total * markup;
  const currentPrice = Math.max(0,num(cookie.currentPrice));
  const profitToday = currentPrice - total;
  const marginToday = currentPrice > 0 ? profitToday/currentPrice : 0;
  const actualMarkup = total > 0 ? currentPrice/total : 0;
  const fee = Math.max(0,Math.min(0.9999,num(cookie.platformFee)));
  const platformPrice = currentPrice / (1-fee);
  return {doughCost,fillingCost,finishingCost,ingredientCost,packaging,packagingKit:selectedPackagingKit,fixed,labor,total,markup,suggestedPrice,currentPrice,profitToday,marginToday,actualMarkup,platformFee:fee,platformPrice,
    needsDough:!dough,needsFilling:!filling,needsFinishing:Boolean(cookie.finishingId)&&!finishing,needsPackaging:cookie.packagingKitId !== undefined && !selectedPackagingKit};
}
function kitStats(kit) {
  const base = findById(state.cookies,kit.baseCookieId);
  const baseCost = base ? cookieStats(base).total : 0;
  const basePrice = base ? num(base.currentPrice) : 0;
  const qty = Math.max(0,num(kit.qty));
  const discount = Math.max(0,Math.min(1,num(kit.discount)));
  return {baseCost,basePrice,qty,discount,cost:baseCost*qty,suggestedPrice:basePrice*qty*(1-discount),saving:basePrice*qty*discount};
}
function counts() { return {ingredients:state.ingredients.length,doughs:state.doughs.length,fillings:state.fillings.filter(x=>x.kind!=='finishing').length,finishings:state.fillings.filter(x=>x.kind==='finishing').length,packagings:(state.packagings||[]).length,packagingKits:(state.packagingKits||[]).length,cookies:state.cookies.length,kits:state.kits.length}; }
function normalizeState(raw) {
  const data=clone(raw||DEFAULT_STATE);
  data.ingredients=Array.isArray(data.ingredients)?data.ingredients:[];
  data.doughs=Array.isArray(data.doughs)?data.doughs:[];
  data.fillings=Array.isArray(data.fillings)?data.fillings:[];
  data.fillings.forEach(item=>{ if(item.kind!=='finishing') item.kind='filling'; });
  data.cookies=Array.isArray(data.cookies)?data.cookies:[];
  data.cookies.forEach(cookie=>{ if(cookie.finishingId===undefined || cookie.finishingId===null) cookie.finishingId=''; });
  data.sortOrders=data.sortOrders && typeof data.sortOrders==='object' ? data.sortOrders : {};
  Object.keys(SORT_COLLECTIONS).forEach(key=>{ if(!data.sortOrders[key]) data.sortOrders[key]='manual'; });
  data.kits=Array.isArray(data.kits)?data.kits:[];
  data.packagings=Array.isArray(data.packagings)?data.packagings:[];
  data.packagingKits=Array.isArray(data.packagingKits)?data.packagingKits:[];
  data.lastUsedDefaults = data.lastUsedDefaults && typeof data.lastUsedDefaults === 'object' ? data.lastUsedDefaults : {};
  // Per-kit optional freight allocation. Existing kits default to freight off.
  data.packagingKits.forEach(kit=>{
    if(typeof kit.freightEnabled!=='boolean') kit.freightEnabled=false;
    if(kit.freightTotal===undefined || kit.freightTotal===null) kit.freightTotal=10;
    if(kit.freightCookieQty===undefined || kit.freightCookieQty===null || num(kit.freightCookieQty)<1) kit.freightCookieQty=12;
  });

  // Older versions converted recipe quantities to kg when the purchase unit was changed.
  // Recipe quantities are now always g/ml/un, so restore quantities of kg-purchased items to grams once.
  if(data.unitBaseVersion !== 2) {
    const kgIds=new Set(data.ingredients.filter(item=>item.unit==='kg').map(item=>item.id));
    [...data.doughs,...data.fillings].forEach(recipe=>(recipe.components||[]).forEach(comp=>{
      if(kgIds.has(comp.ingredientId)) comp.qty=Number((Math.max(0,num(comp.qty))*1000).toFixed(6));
    }));
    data.unitBaseVersion=2;
  }

  // Migrate the old per-cookie packaging amount to editable packaging items and a default kit.
  if(data.packagingModelVersion !== 1) {
    const kitByCost=new Map();
    data.cookies.forEach(cookie=>{
      if(cookie.packagingKitId && data.packagingKits.some(k=>k.id===cookie.packagingKitId)) { delete cookie.packaging; return; }
      const legacyCost=Math.max(0,num(cookie.packaging));
      if(legacyCost===0) { cookie.packagingKitId=''; delete cookie.packaging; return; }
      const key=legacyCost.toFixed(6);
      let kit=kitByCost.get(key);
      if(!kit) {
        let item=data.packagings.find(p=>p.migratedLegacyCost===key);
        if(!item) {
          item={id:makeId('packaging'),name:`Embalagem base antiga (${money(legacyCost)})`,price:legacyCost,packQty:1,unit:'un',note:'Migrado do custo por cookie da versão anterior. Atualize pelo preço real.',migratedLegacyCost:key};
          data.packagings.push(item);
        }
        kit={id:makeId('pack-kit'),name:`Embalagem migrada (${money(legacyCost)})`,note:'Migrado automaticamente do valor antigo por cookie. Edite os itens para refletir sua embalagem real.',components:[{id:makeId('pack-component'),packagingId:item.id,qty:1}]};
        data.packagingKits.push(kit); kitByCost.set(key,kit);
      }
      cookie.packagingKitId=kit.id;
      delete cookie.packaging;
    });
    data.packagingModelVersion=1;
  } else {
    data.cookies.forEach(cookie=>{ if(cookie.packagingKitId===undefined) cookie.packagingKitId=''; delete cookie.packaging; });
  }
  return data;
}
function readLocalSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.ingredients)) return normalizeState(parsed);
  } catch (_) { /* um backup JSON continua sendo alternativa de recuperação */ }
  return null;
}
function writeLocalState(snapshot) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}
function readSyncMeta() {
  try { return JSON.parse(localStorage.getItem(SYNC_META_KEY) || 'null'); }
  catch (_) { return null; }
}
function writeSyncMeta(meta) {
  try { localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta)); }
  catch (_) { /* metadados de sincronização não devem bloquear o salvamento local */ }
}
function setSaveStatus(label, mode='saved') {
  ['save-status','save-status-mobile'].forEach(id => { const status = document.getElementById(id); if (status) status.textContent = label; });
  document.querySelectorAll('.save-dot').forEach(dot => { dot.dataset.status = mode; });
  document.querySelectorAll('.save-indicator-floating').forEach(indicator => {
    indicator.classList.remove('status-local','status-syncing','status-error','status-saved');
    indicator.classList.add(`status-${mode}`);
  });
}
function saveState() {
  try {
    writeLocalState(state);
    if (authUser && cloudSyncReady) {
      const meta = readSyncMeta() || {};
      writeSyncMeta({ ...meta, userId: authUser.id, pending: true, localUpdatedAt: new Date().toISOString() });
      setSaveStatus('Salvo neste dispositivo · sincronizando', 'syncing');
      scheduleCloudSave();
    } else {
      setSaveStatus('Salvo neste dispositivo', 'local');
    }
  } catch (err) {
    showToast('Não foi possível salvar automaticamente. Exporte um backup.');
  }
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.ingredients)) {
        const normalized=normalizeState(parsed);
        // Persistir a migração uma única vez evita reconverter unidades a cada recarga.
        if (JSON.stringify(normalized)!==JSON.stringify(parsed)) {
          try { localStorage.setItem(STORAGE_KEY,JSON.stringify(normalized)); } catch (_) { /* mantém os dados migrados em memória se o armazenamento estiver indisponível */ }
        }
        return normalized;
      }
    }
  } catch (err) { /* use fresh defaults below */ }
  return normalizeState(DEFAULT_STATE);
}
function closeMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  const openButtons = [document.getElementById('btn-open-drawer'), document.getElementById('btn-bottom-menu')].filter(Boolean);
  if (drawer) { drawer.classList.add('hidden'); drawer.classList.remove('flex'); drawer.setAttribute('aria-hidden', 'true'); }
  if (backdrop) { backdrop.classList.add('hidden'); backdrop.setAttribute('aria-hidden', 'true'); }
  openButtons.forEach(button => button.setAttribute('aria-expanded', 'false'));
}
function toggleMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  const openButton = document.getElementById('btn-open-drawer');
  if (!drawer || !backdrop) return;
  const willOpen = drawer.classList.contains('hidden');
  drawer.classList.toggle('hidden', !willOpen);
  drawer.classList.toggle('flex', willOpen);
  backdrop.classList.toggle('hidden', !willOpen);
  drawer.setAttribute('aria-hidden', String(!willOpen));
  backdrop.setAttribute('aria-hidden', String(!willOpen));
  if (openButton) openButton.setAttribute('aria-expanded', String(willOpen));
}
function setView(view) {
  currentView = view;
  document.querySelectorAll('.stitch-nav-item[data-view]').forEach(item => { const active = item.dataset.view === view; item.classList.toggle('active', active); if (active) item.setAttribute('aria-current','page'); else item.removeAttribute('aria-current'); });
  const titles={home:'Comece aqui',ingredients:'Insumos',doughs:'Massas',fillings:'Recheios e Finalizações',packaging:'Embalagens',cookies:'Custo por Cookie',prices:'Preço e Kits de Venda'};
  const title=document.getElementById('current-view-title');
  if(title) title.textContent=titles[view]||'Comece aqui';
  closeMobileDrawer();
  render();
  window.scrollTo({top:0,behavior:'smooth'});
}
function pageHeading(eyebrow,title,description,actions='') {
  return `<div class="page-heading"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p class="page-description">${esc(description)}</p></div>${actions?`<div class="heading-actions">${actions}</div>`:''}</div>`;
}
function actionButtons(type,id) {
  return `<div class="actions-cell"><button class="button button-quiet button-icon" title="Duplicar" aria-label="Duplicar" data-action="duplicate" data-type="${esc(type)}" data-id="${esc(id)}">${mi('content_copy')}</button><button class="button button-danger button-icon" title="Excluir" aria-label="Excluir" data-action="delete" data-type="${esc(type)}" data-id="${esc(id)}">${mi('delete_outline')}</button></div>`;
}
function input(entity,id,field,value,options={}) {
  const type = options.type || 'text';
  const subid = options.subId ? ` data-subid="${esc(options.subId)}"` : '';
  const step = options.step ? ` step="${options.step}"` : '';
  const min = options.min !== undefined ? ` min="${options.min}"` : '';
  const max = options.max !== undefined ? ` max="${options.max}"` : '';
  const klass = options.className || 'field field-sm';
  const placeholder = options.placeholder ? ` placeholder="${esc(options.placeholder)}"` : '';
  return `<input class="${klass}" type="${type}" data-entity="${esc(entity)}" data-id="${esc(id)}" data-field="${esc(field)}"${subid} value="${esc(value)}"${step}${min}${max}${placeholder}>`;
}
function select(entity,id,field,value,items,options={}) {
  const placeholder = options.placeholder || 'Selecione';
  const subid = options.subId ? ` data-subid="${esc(options.subId)}"` : '';
  const none = options.allowBlank ? `<option value="">${esc(placeholder)}</option>` : '';
  return `<select class="${options.className||'field field-sm field-select'}" data-entity="${esc(entity)}" data-id="${esc(id)}" data-field="${esc(field)}"${subid}>${none}${items.map(item=>`<option value="${esc(item.id)}" ${item.id===value?'selected':''}>${esc(item.name)}</option>`).join('')}</select>`;
}
function enhanceResponsiveTables(root) {
  root.querySelectorAll('.table-wrap table').forEach(table=>{
    const labels=Array.from(table.querySelectorAll('thead th')).map(th=>th.textContent.trim());
    table.querySelectorAll('tbody tr').forEach(row=>{
      Array.from(row.children).forEach((cell,index)=>{
        if(cell.tagName==='TD' && !cell.hasAttribute('colspan')) cell.dataset.label=labels[index]||'Ações';
      });
    });
  });
}

function stitchDashboardData() {
  const c = counts();
  const compositions = Array.isArray(state.fillings) ? state.fillings.length : 0;
  const computed = sortedRecords('cookies', state.cookies).map(cookie => ({ cookie, stats: cookieStats(cookie) }));
  const pending = computed.filter(({ stats }) => stats.needsDough || stats.needsFilling || stats.needsFinishing || stats.needsPackaging);
  return { c, compositions, computed, pending };
}
function stitchPendingDetails(cookie, stats) {
  const missing = [];
  if (stats.needsDough) missing.push('sem massa');
  if (stats.needsFilling) missing.push('sem recheio');
  if (stats.needsFinishing) missing.push('sem finalização');
  if (stats.needsPackaging) missing.push('sem embalagem');
  return `${cookie.name}: ${missing.join(', ')}`;
}
function stitchDesktopAlert(pending) {
  if (!pending.length) return '';
  const detail = pending.slice(0, 3).map(x => stitchPendingDetails(x.cookie, x.stats)).join('. ');
  const remainder = pending.length > 3 ? ` E mais ${pending.length - 3} sabor(es).` : '';
  return `<section aria-label="Alertas de vínculos pendentes">
    <div role="alert" data-component-id="alert-warning" data-component-type="alert" data-component-variant="warning" class="flex items-center justify-between gap-gutter-md p-gutter-lg rounded-md bg-warning-container text-on-warning-container border border-warning/30">
      <div class="flex items-start gap-gutter-md min-w-0">
        <span class="material-symbols-outlined text-[20px] shrink-0 mt-0.5" aria-hidden="true">warning</span>
        <div class="flex flex-col gap-gutter-xs min-w-0">
          <span data-design-text-token="title-md" class="font-title text-title-md">${pending.length} sabor(es) com vínculos pendentes</span>
          <span data-design-text-token="body-sm" class="font-body text-body-sm">${esc(detail + remainder)}</span>
        </div>
      </div>
      <button type="button" data-action="go" data-view="cookies" class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-surface-card text-on-surface border border-outline-strong font-label hover:bg-surface-secondary shrink-0 transition-colors duration-state-change">
        <span data-design-text-token="label-md" class="text-label-md">Revisar vínculos</span><span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
      </button>
    </div>
  </section>`;
}
function stitchMobileAlert(pending) {
  if (!pending.length) return '';
  const detail = pending.slice(0, 3).map(x => stitchPendingDetails(x.cookie, x.stats)).join('. ');
  const remainder = pending.length > 3 ? ` E mais ${pending.length - 3} sabor(es).` : '';
  return `<section aria-label="Alerta de pendências">
    <div role="alert" data-component-id="alert-warning" data-component-type="alert" data-component-variant="warning" class="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-warning-container text-on-warning-container border border-warning/30">
      <div class="flex items-start gap-gutter-sm"><span class="material-symbols-outlined text-[20px] shrink-0 mt-0.5" aria-hidden="true">warning</span><div class="flex flex-col gap-gutter-xs"><span data-design-text-token="label-lg" class="font-label text-label-lg font-semibold">${pending.length} sabor(es) com vínculos pendentes</span><span data-design-text-token="body-sm" class="font-body text-body-sm">${esc(detail + remainder)}</span></div></div>
      <button type="button" data-action="go" data-view="cookies" class="inline-flex items-center justify-center gap-gutter-xs w-full min-h-[40px] rounded bg-surface-card text-on-surface border border-outline-strong font-label"><span data-design-text-token="label-md" class="text-label-md font-semibold">Revisar em Custo por Cookie</span><span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></button>
    </div>
  </section>`;
}
function stitchKpiCard(label, value, suffix, icon) {
  return `<article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="h-full bg-surface-card text-on-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
    <header class="flex items-center justify-between gap-gutter-sm"><h3 data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">${label}</h3><span class="w-8 h-8 rounded-md bg-surface-tint text-on-surface-tint inline-flex items-center justify-center shrink-0" aria-hidden="true"><span class="material-symbols-outlined text-[18px]">${icon}</span></span></header>
    <div class="flex items-center gap-gutter-xs"><p data-design-text-token="display-md" class="font-display text-display-md text-on-surface tabular-nums">${value}</p><span data-design-text-token="body-sm" class="font-body text-body-sm text-text-secondary">${suffix}</span></div>
  </article>`;
}
function stitchDesktopPriceRows(computed) {
  if (!computed.length) return `<tr><td colspan="4" class="px-gutter-lg py-gutter-xl text-center text-text-secondary">Nenhum sabor cadastrado. Cadastre seu primeiro sabor em Custo por Cookie.</td></tr>`;
  return computed.map(({ cookie, stats }) => {
    const pending = [];
    if (stats.needsDough) pending.push('Sem massa');
    if (stats.needsFilling) pending.push('Sem recheio');
    if (stats.needsFinishing) pending.push('Sem finalização');
    if (stats.needsPackaging) pending.push('Sem embalagem');
    const marginBadge = !pending.length && stats.marginToday < 0.35
      ? `<span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" role="status" class="inline-flex items-center px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container"><span data-design-text-token="label-md" class="font-label text-label-md">Margem &lt; 35%</span></span>` : '';
    const pendingBadges = pending.map(label => `<span role="status" class="inline-flex items-center px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container"><span data-design-text-token="label-md" class="font-label text-label-md">${label}</span></span>`).join('');
    return `<tr class="hover:bg-surface-tint/30 transition-colors duration-state-change">
      <td class="px-gutter-lg py-gutter-md"><div class="flex items-center gap-gutter-sm flex-wrap"><span data-design-text-token="body-md" class="font-body text-body-md font-medium text-on-surface">${esc(cookie.name)}</span>${pendingBadges}${marginBadge}</div></td>
      <td class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="body-md" class="font-body text-body-md text-on-surface tabular-nums">${money(stats.total)}</span></td>
      <td class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="body-md" class="font-body text-body-md text-text-secondary tabular-nums">${money(stats.suggestedPrice)}</span></td>
      <td class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="body-md" class="font-body text-body-md font-semibold text-on-surface tabular-nums">${money(stats.currentPrice)}</span></td>
    </tr>`;
  }).join('');
}
function stitchMobilePriceCards(computed) {
  if (!computed.length) return `<div class="bg-surface-card border border-outline rounded-lg p-gutter-lg text-center text-text-secondary">Nenhum sabor cadastrado. Cadastre seu primeiro sabor em Custo por Cookie.</div>`;
  return computed.map(({ cookie, stats }) => {
    const missing = stats.needsDough || stats.needsFilling || stats.needsFinishing || stats.needsPackaging;
    const statusText = missing ? 'Vínculo pendente' : (stats.marginToday < 0.35 ? 'Margem < 35%' : 'Ativo');
    const statusClass = missing || stats.marginToday < 0.35 ? 'bg-warning-container text-on-warning-container' : 'bg-surface-tint text-on-surface-tint';
    return `<article class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
      <div class="flex items-center justify-between gap-gutter-sm"><h3 data-design-text-token="title-md" class="font-title text-title-md text-on-surface">${esc(cookie.name)}</h3><span data-design-text-token="label-md" class="font-label text-label-md ${statusClass} px-2.5 py-0.5 rounded-full whitespace-nowrap">${statusText}</span></div>
      <div class="grid grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-outline">
        <div class="flex flex-col gap-0.5"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Custo</span><span data-design-text-token="body-md" class="font-body text-body-md text-on-surface tabular-nums">${money(stats.total)}</span></div>
        <div class="flex flex-col gap-0.5"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Sugerido</span><span data-design-text-token="body-md" class="font-body text-body-md text-text-secondary tabular-nums">${money(stats.suggestedPrice)}</span></div>
        <div class="flex flex-col gap-0.5 text-right"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Atual</span><span data-design-text-token="body-md" class="font-body text-body-md font-semibold text-on-surface tabular-nums">${money(stats.currentPrice)}</span></div>
      </div>
    </article>`;
  }).join('');
}
function stitchQuickLink(view, href, icon, title, description) {
  return `<a href="${href}" data-action="go" data-view="${view}" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="h-full bg-surface-card text-on-surface-card border border-outline rounded-lg p-gutter-lg hover:border-primary-deep hover:bg-surface-tint/40 transition-colors duration-state-change flex items-center justify-between gap-gutter-md">
    <div class="flex items-center gap-gutter-md"><span class="w-10 h-10 rounded-md bg-surface-tint text-on-surface-tint inline-flex items-center justify-center shrink-0" aria-hidden="true"><span class="material-symbols-outlined text-[20px]">${icon}</span></span><div class="flex flex-col"><span data-design-text-token="title-md" class="font-title text-title-md text-on-surface">${title}</span><span data-design-text-token="body-sm" class="font-body text-body-sm text-text-secondary">${description}</span></div></div>
    <span class="material-symbols-outlined text-[20px] text-text-secondary" aria-hidden="true">arrow_forward</span>
  </a>`;
}
function renderStitchHomeDesktop() {
  const { c, compositions, computed, pending } = stitchDashboardData();
  return `${stitchDesktopAlert(pending)}
    <section aria-labelledby="sec-indicadores" class="flex flex-col gap-gutter-md">
      <h2 id="sec-indicadores" data-design-text-token="title-md" class="font-title text-title-md text-on-surface">Resumo dos cadastros</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-gutter-lg items-stretch">
        ${stitchKpiCard('Insumos', c.ingredients, 'itens', 'inventory_2')}
        ${stitchKpiCard('Massas', c.doughs, 'receitas', 'bakery_dining')}
        ${stitchKpiCard('Recheios', compositions, 'composições', 'layers')}
        ${stitchKpiCard('Sabores', c.cookies, 'sabores', 'cookie')}
        ${stitchKpiCard('Kits de venda', c.kits, 'combos', 'redeem')}
      </div>
    </section>
    <section aria-labelledby="sec-precificacao" class="flex flex-col gap-gutter-md">
      <div class="flex items-center justify-between gap-gutter-md"><div><h2 id="sec-precificacao" data-design-text-token="title-md" class="font-title text-title-md text-on-surface">Resumo de precificação por sabor</h2><p data-design-text-token="body-sm" class="font-body text-body-sm text-text-secondary">Comparativo direto entre custo real, preço sugerido pelo markup alvo e preço praticado.</p></div>
        <button type="button" data-action="go" data-view="prices" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm min-h-[40px] rounded bg-primary text-on-primary font-label hover:bg-primary-deep hover:text-on-primary-deep transition-colors duration-state-change shrink-0"><span data-design-text-token="label-md" class="text-label-md">Abrir Precificação</span><span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></button>
      </div>
      <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" class="bg-surface-card border border-outline rounded-lg overflow-hidden shadow-sm">
        <div class="overflow-x-auto"><table class="w-full text-left border-collapse">
          <thead class="bg-surface-secondary/60 border-b border-outline"><tr>
            <th scope="col" class="px-gutter-lg py-gutter-md"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Sabor</span></th>
            <th scope="col" class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Custo total por cookie</span></th>
            <th scope="col" class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Preço sugerido</span></th>
            <th scope="col" class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Preço atual de venda</span></th>
          </tr></thead><tbody class="divide-y divide-outline">${stitchDesktopPriceRows(computed)}</tbody>
        </table></div>
      </div>
    </section>
    <section aria-labelledby="sec-acesso-rapido" class="flex flex-col gap-gutter-md">
      <h2 id="sec-acesso-rapido" data-design-text-token="title-md" class="font-title text-title-md text-on-surface">Acesso rápido aos módulos</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        ${stitchQuickLink('ingredients','#insumos','inventory_2','Insumos','Custos por g, ml e unidade')}
        ${stitchQuickLink('doughs','#massas','bakery_dining','Massas','Fichas técnicas e rendimento')}
        ${stitchQuickLink('fillings','#recheios','layers','Recheios e Finalizações','Composições por cookie')}
        ${stitchQuickLink('packaging','#embalagens','package_2','Embalagens','Itens, kits e frete opcional')}
        ${stitchQuickLink('cookies','#custo-por-cookie','calculate','Custo por Cookie','Vínculos, fixos e mão de obra')}
        ${stitchQuickLink('prices','#preco','sell','Preço e Kits de Venda','Markup, margem e combos')}
      </div>
    </section>`;
}
function renderStitchHomeMobile() {
  const { c, compositions, computed, pending } = stitchDashboardData();
  return `<div class="flex flex-col gap-gutter-xs"><h1 data-design-text-token="display-md-mobile" class="font-display text-display-md-mobile text-on-surface">Comece Aqui</h1><p data-design-text-token="body-sm" class="font-body text-body-sm text-text-secondary">Resumo dos seus cadastros e precificação atual.</p></div>
    ${stitchMobileAlert(pending)}
    <section aria-labelledby="sec-mobile-indicadores" class="flex flex-col gap-gutter-md"><h2 id="sec-mobile-indicadores" data-design-text-token="title-md" class="font-title text-title-md text-on-surface">Cadastros ativos</h2>
      <div class="grid grid-cols-2 gap-gutter-md">
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Insumos</span><p data-design-text-token="display-md-mobile" class="font-display text-display-md-mobile text-on-surface tabular-nums">${c.ingredients}</p></article>
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Massas</span><p data-design-text-token="display-md-mobile" class="font-display text-display-md-mobile text-on-surface tabular-nums">${c.doughs}</p></article>
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Recheios e finaliz.</span><p data-design-text-token="display-md-mobile" class="font-display text-display-md-mobile text-on-surface tabular-nums">${compositions}</p></article>
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Sabores</span><p data-design-text-token="display-md-mobile" class="font-display text-display-md-mobile text-on-surface tabular-nums">${c.cookies}</p></article>
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="col-span-2 bg-surface-card border border-outline rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md"><div class="flex flex-col gap-gutter-xs"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Kits de venda</span><p data-design-text-token="display-md-mobile" class="font-display text-display-md-mobile text-on-surface tabular-nums">${c.kits} combos</p></div><button type="button" data-action="go" data-view="prices" class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-surface-tint text-on-surface-tint font-label"><span data-design-text-token="label-md" class="text-label-md">Ver combos</span></button></article>
      </div>
    </section>
    <section aria-labelledby="sec-mobile-precos" class="flex flex-col gap-gutter-md"><div class="flex items-center justify-between gap-gutter-sm"><h2 id="sec-mobile-precos" data-design-text-token="title-md" class="font-title text-title-md text-on-surface">Precificação por sabor</h2><button type="button" data-action="go" data-view="prices" class="font-label text-label-md text-primary-contrast underline">Ver tudo</button></div><div class="flex flex-col gap-gutter-md">${stitchMobilePriceCards(computed)}</div></section>
    <section aria-labelledby="sec-mobile-acesso-rapido" class="flex flex-col gap-gutter-md"><h2 id="sec-mobile-acesso-rapido" data-design-text-token="title-md" class="font-title text-title-md text-on-surface">Acesso rápido</h2>
      <div class="grid grid-cols-2 gap-gutter-md">
        <a href="#insumos" data-action="go" data-view="ingredients" class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-sm hover:border-primary-deep"><span class="w-9 h-9 rounded-md bg-surface-tint text-on-surface-tint inline-flex items-center justify-center"><span class="material-symbols-outlined text-[18px]">inventory_2</span></span><span data-design-text-token="label-lg" class="font-label text-label-lg text-on-surface">Insumos</span></a>
        <a href="#massas" data-action="go" data-view="doughs" class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-sm hover:border-primary-deep"><span class="w-9 h-9 rounded-md bg-surface-tint text-on-surface-tint inline-flex items-center justify-center"><span class="material-symbols-outlined text-[18px]">bakery_dining</span></span><span data-design-text-token="label-lg" class="font-label text-label-lg text-on-surface">Massas</span></a>
        <a href="#recheios" data-action="go" data-view="fillings" class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-sm hover:border-primary-deep"><span class="w-9 h-9 rounded-md bg-surface-tint text-on-surface-tint inline-flex items-center justify-center"><span class="material-symbols-outlined text-[18px]">layers</span></span><span data-design-text-token="label-lg" class="font-label text-label-lg text-on-surface">Recheios</span></a>
        <a href="#embalagens" data-action="go" data-view="packaging" class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-sm hover:border-primary-deep"><span class="w-9 h-9 rounded-md bg-surface-tint text-on-surface-tint inline-flex items-center justify-center"><span class="material-symbols-outlined text-[18px]">package_2</span></span><span data-design-text-token="label-lg" class="font-label text-label-lg text-on-surface">Embalagens</span></a>
      </div>
    </section>`;
}

function render() {
  const mainDesktop = document.getElementById('main-content');
  const mainMobile = document.getElementById('mobile-main-content');
  if (!mainDesktop) return;
  const views = {home:renderHome,ingredients:renderIngredients,doughs:renderDoughs,fillings:renderFillings,packaging:renderPackaging,cookies:renderCookies,prices:renderPrices};
  if (currentView === 'home' && mainMobile) {
    mainDesktop.innerHTML = renderStitchHomeDesktop();
    mainMobile.innerHTML = renderStitchHomeMobile();
  } else if (currentView === 'ingredients' && mainMobile) {
    mainDesktop.innerHTML = renderIngredients() + renderFloatingAdd();
    mainMobile.innerHTML = renderIngredientsMobile() + renderFloatingAdd();
  } else {
    const content = (views[currentView] || renderHome)() + renderFloatingAdd();
    mainDesktop.innerHTML = content;
    if (mainMobile) mainMobile.innerHTML = content;
  }
  enhanceResponsiveTables(mainDesktop);
  if (mainMobile) enhanceResponsiveTables(mainMobile);
  if (pendingScrollTo) {
    const targetInfo = pendingScrollTo; pendingScrollTo = null;
    window.requestAnimationFrame(() => {
      const selector = `[data-sort-list="${targetInfo.collection}"][data-sort-item="${CSS.escape(targetInfo.id)}"]`;
      const roots = [mainDesktop, mainMobile].filter(Boolean);
      let target = null;
      for (const root of roots) {
        const candidate = root.querySelector(selector);
        if (candidate && candidate.getClientRects().length) { target = candidate; break; }
      }
      if (!target) return;
      const root = target.closest('#main-content, #mobile-main-content') || mainDesktop;
      const editorPanel = root.querySelector('.recipe-expanded-panel');
      const scrollTarget = editorPanel || target;
      scrollTarget.scrollIntoView({behavior:'smooth', block:'center'});
      scrollTarget.classList.add('new-item-highlight');
      window.setTimeout(() => scrollTarget.classList.remove('new-item-highlight'), 2200);
      const field = editorPanel?.querySelector('.field') || target.querySelector('.recipe-card-details:not([hidden]) .field, .field');
      if (field) window.setTimeout(() => field.focus({preventScroll:true}), 280);
    });
  }
}
function renderHome() {
  const c = counts();
  const computed = sortedRecords('cookies',state.cookies).map(cookie=>({cookie,stats:cookieStats(cookie)}));
  const missing = computed.filter(x=>x.stats.needsDough||x.stats.needsFilling||x.stats.needsFinishing||x.stats.needsPackaging).length;
  return `${pageHeading('PAINEL INICIAL','Sua ficha técnica, conectada.','Edite os cadastros uma vez e acompanhe automaticamente o custo e o preço de cada sabor.',`<button class="button button-primary" data-action="go" data-view="ingredients">Atualizar insumos</button>`)}
    <div class="grid grid-5">
      <div class="card kpi"><div class="kpi-label">Insumos</div><div class="kpi-value">${c.ingredients}</div><div class="kpi-caption">Preços por g, ml ou unidade</div></div>
      <div class="card kpi"><div class="kpi-label">Massas</div><div class="kpi-value">${c.doughs}</div><div class="kpi-caption">Receitas cadastradas</div></div>
      <div class="card kpi"><div class="kpi-label">Recheios e finalizações</div><div class="kpi-value">${c.fillings+c.finishings}</div><div class="kpi-caption">Composições por cookie</div></div>
      <div class="card kpi"><div class="kpi-label">Sabores</div><div class="kpi-value">${c.cookies}</div><div class="kpi-caption">Fichas de custo cadastradas</div></div>
      <div class="card kpi"><div class="kpi-label">Kits de venda</div><div class="kpi-value">${c.kits}</div><div class="kpi-caption">Combos configurados</div></div>
    </div>
    <div class="callout" style="margin-top:16px"><div class="callout-icon">${mi('check_circle')}</div><div><strong>Como o cálculo funciona</strong><p>Insumos → massa, recheio e finalização → custo por cookie → preço sugerido, margem e preço para plataforma. Cadastros podem ser adicionados, duplicados ou excluídos sem depender da posição na tabela.</p></div></div>
    ${missing?`<div class="notice notice-danger" style="margin-top:13px">${missing} sabor(es) estão sem massa ou recheio associado. Revise a aba Custo por cookie para completar os vínculos.</div>`:''}
    <div class="section-head"><div><h2>Resumo por sabor</h2><p>Valores calculados a partir dos dados cadastrados.</p></div><button class="button button-quiet" data-action="go" data-view="prices">Ver precificação ↗</button></div>
    <div class="card card-pad"><div class="home-price-row"><div class="home-price-label">Sabor</div><div class="home-price-label">Custo total</div><div class="home-price-label">Preço sugerido</div><div class="home-price-label hide-mobile">Preço atual</div></div>
      <div class="home-price-list">${computed.map(({cookie,stats})=>`<div class="home-price-row"><div>${esc(cookie.name)}${stats.needsDough||stats.needsFilling||stats.needsFinishing||stats.needsPackaging?'<small class="price-bad">Vínculo pendente</small>':''}</div><div class="money">${money(stats.total)}</div><div class="money strong">${money(stats.suggestedPrice)}</div><div class="money hide-mobile">${money(stats.currentPrice)}</div></div>`).join('') || '<div class="empty-state">Cadastre seu primeiro sabor na aba Custo por cookie.</div>'}</div>
    </div>
    <div class="section-head"><div><h2>Fluxo de trabalho</h2><p>Atualize a base, depois confira os resultados.</p></div></div>
    <div class="grid grid-3">
      <div class="card card-pad"><div class="eyebrow">01 · BASE</div><h3>Insumos</h3><p class="muted small">Informe preço e tamanho da embalagem comprada. O custo por unidade sai automaticamente.</p><button class="button button-quiet button-small" data-action="go" data-view="ingredients">Abrir insumos →</button></div>
      <div class="card card-pad"><div class="eyebrow">02 · RECEITAS</div><h3>Massas e recheios</h3><p class="muted small">Cadastre quantidades usadas nas receitas e o rendimento de cada massa.</p><div class="row-actions"><button class="button button-quiet button-small" data-action="go" data-view="doughs">Massas →</button><button class="button button-quiet button-small" data-action="go" data-view="fillings">Recheios →</button></div></div>
      <div class="card card-pad"><div class="eyebrow">03 · VENDA</div><h3>Custo e preço</h3><p class="muted small">Combine massa e recheio por sabor, informe custos adicionais e revise preço, lucro e kits.</p><div class="row-actions"><button class="button button-quiet button-small" data-action="go" data-view="cookies">Custo →</button><button class="button button-quiet button-small" data-action="go" data-view="prices">Preço →</button></div></div>
    </div>
    <p class="bottom-note">Os cadastros iniciais reproduzem os exemplos da planilha original. Revise os preços de compra e os valores preenchidos antes de usar os resultados como referência comercial.</p>`;
}
function normalizeSearchText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .trim();
}
function searchableRecordText(collection,item) {
  switch(collection) {
    case 'ingredients': return `${item?.name||''} ${item?.note||''}`;
    case 'doughs': return `${item?.name||''}`;
    case 'fillings': return `${item?.name||''} ${item?.note||''} ${item?.kind==='finishing'?'finalização':'recheio'}`;
    case 'packagings': return `${item?.name||''} ${item?.note||''}`;
    case 'packagingKits': return `${item?.name||''} ${item?.note||''}`;
    case 'cookies': return `${item?.name||''}`;
    case 'kits': return `${item?.name||''}`;
    default: return `${item?.name||''}`;
  }
}
function searchRecords(collection,records,query) {
  const needle=normalizeSearchText(query);
  if(!needle) return records.slice();
  return records.filter(item=>normalizeSearchText(searchableRecordText(collection,item)).includes(needle));
}
function stitchIngredientSortSelect(mobile=false) {
  const selected=state?.sortOrders?.ingredients || 'manual';
  const options=[
    ['manual','Ordem manual (salva)'],
    ['name-asc','Nome (A–Z)'],
    ['name-desc','Nome (Z–A)'],
    ['price-desc','Preço pago (maior–menor)'],
    ['price-asc','Preço pago (menor–maior)'],
    ['unitCost-desc','Custo unitário (maior–menor)'],
    ['unitCost-asc','Custo unitário (menor–maior)'],
    ['packQty-desc','Quantidade comprada (maior–menor)'],
    ['packQty-asc','Quantidade comprada (menor–maior)'],
    ['unit-asc','Unidade de compra']
  ];
  const label=mobile?'Ordenação: ':'Ordenar por: ';
  return `<select ${mobile?'aria-label="Ordenar insumos"':'id="sort-insumos"'} data-sort-list-select="ingredients" class="${mobile?'w-full min-h-[40px] px-gutter-md rounded bg-surface-card text-on-surface border border-outline-strong font-body text-body-sm focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary':'min-h-[40px] px-gutter-md py-gutter-xs rounded bg-surface-card text-on-surface border border-outline-strong font-body text-body-sm focus:border-primary-deep focus:ring-2 focus:ring-surface-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'}">${options.map(([value,text])=>`<option value="${value}" ${selected===value?'selected':''}>${esc(label+text)}</option>`).join('')}</select>`;
}
function stitchIngredientSearchInput(mobile=false) {
  const query=liveSearchQueries.ingredients || '';
  return `<div class="relative flex items-center ${mobile?'':'w-full sm:w-80'}">
    <span class="material-symbols-outlined text-[18px] text-text-subtle absolute left-3 pointer-events-none" aria-hidden="true">search</span>
    <input type="search" data-search-list="ingredients" value="${esc(query)}" placeholder="${mobile?'Buscar insumo...':'Buscar insumo por nome ou observação...'}" aria-label="Buscar insumo por nome ou observação" class="w-full min-h-[${mobile?'44':'40'}px] pl-10 pr-gutter-md ${mobile?'':'py-gutter-xs'} rounded bg-surface-card text-on-surface border border-outline-strong font-body text-body-md placeholder:text-text-subtle focus:border-primary-deep ${mobile?'focus:outline-none':'focus:ring-2 focus:ring-surface-tint focus:outline-none'} focus-visible:ring-2 focus-visible:ring-primary">
  </div>`;
}
function ingredientMoveControls(id,index,length,mobile=false) {
  const buttonClass=mobile?'w-9 h-9 rounded border border-outline inline-flex items-center justify-center text-text-secondary':'w-7 h-7 rounded hover:bg-surface-secondary inline-flex items-center justify-center text-text-secondary';
  const iconClass=mobile?'text-[18px]':'text-[16px]';
  return `<div class="inline-flex items-center ${mobile?'gap-1':'gap-0.5'}" aria-label="Reordenar insumo">
    <button type="button" class="${buttonClass}" title="Mover para cima" aria-label="Mover para cima" data-action="move-item" data-list-key="ingredients" data-id="${esc(id)}" data-direction="up" ${index<=0?'disabled':''}><span class="material-symbols-outlined ${iconClass}" aria-hidden="true">arrow_upward</span></button>
    <button type="button" class="${buttonClass}" title="Mover para baixo" aria-label="Mover para baixo" data-action="move-item" data-list-key="ingredients" data-id="${esc(id)}" data-direction="down" ${index<0||index>=length-1?'disabled':''}><span class="material-symbols-outlined ${iconClass}" aria-hidden="true">arrow_downward</span></button>
  </div>`;
}
function stitchIngredientDesktopActions(id) {
  return `<div class="inline-flex items-center gap-gutter-xs">
    <button type="button" aria-label="Duplicar insumo" title="Duplicar" data-action="duplicate" data-type="ingredient" data-id="${esc(id)}" class="w-8 h-8 rounded hover:bg-surface-secondary inline-flex items-center justify-center text-text-secondary">${mi('content_copy','text-[18px]')}</button>
    <button type="button" aria-label="Excluir insumo" title="Excluir" data-action="delete" data-type="ingredient" data-id="${esc(id)}" class="w-8 h-8 rounded hover:bg-error-container inline-flex items-center justify-center text-error">${mi('delete','text-[18px]')}</button>
  </div>`;
}
function stitchIngredientMobileActions(id) {
  return `<div class="flex items-center gap-gutter-sm">
    <button type="button" data-action="duplicate" data-type="ingredient" data-id="${esc(id)}" class="inline-flex items-center gap-1 px-gutter-md min-h-[40px] rounded border border-outline text-on-surface font-label text-label-md">${mi('content_copy','text-[16px]')}<span>Duplicar</span></button>
    <button type="button" aria-label="Excluir insumo" title="Excluir" data-action="delete" data-type="ingredient" data-id="${esc(id)}" class="inline-flex items-center justify-center w-9 h-9 rounded border border-error/30 text-error">${mi('delete','text-[18px]')}</button>
  </div>`;
}
function ingredientSearchRowAttrs(ing,query) {
  const text=normalizeSearchText(searchableRecordText('ingredients',ing));
  return `data-search-item="ingredients" data-search-text="${esc(text)}"${searchRecords('ingredients',[ing],query).length?'':' hidden'}`;
}
function renderIngredients() {
  const items=sortedRecords('ingredients',state.ingredients);
  const query=liveSearchQueries.ingredients || '';
  const visible=searchRecords('ingredients',items,query);
  const visiblePositions=new Map(visible.map((item,index)=>[item.id,index]));
  const rows = items.map(ing=>{
    const orderIndex=visiblePositions.has(ing.id)?visiblePositions.get(ing.id):-1;
    return `<tr data-sort-list="ingredients" data-sort-item="${esc(ing.id)}" ${ingredientSearchRowAttrs(ing,query)} class="hover:bg-surface-tint/20 transition-colors duration-state-change">
      <td class="px-gutter-sm py-gutter-sm text-center">${ingredientMoveControls(ing.id,orderIndex,visible.length,false)}</td>
      <td class="px-gutter-md py-gutter-sm"><input class="w-full min-h-[36px] px-gutter-sm rounded bg-surface-card text-on-surface border border-outline font-body text-body-md focus:border-primary-deep focus:ring-1 focus:ring-surface-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" type="text" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="name" value="${esc(ing.name)}" aria-label="Nome do insumo"></td>
      <td class="px-gutter-md py-gutter-sm"><div class="relative flex items-center"><span class="text-body-sm text-text-secondary absolute left-2.5 pointer-events-none">R$</span><input class="w-full min-h-[36px] pl-8 pr-2 rounded bg-surface-card text-on-surface border border-outline font-body text-body-md text-right tabular-nums focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" type="number" step="0.01" min="0" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="price" value="${esc(ing.price)}" aria-label="Preço pago"></div></td>
      <td class="px-gutter-md py-gutter-sm"><input class="w-full min-h-[36px] px-gutter-sm rounded bg-surface-card text-on-surface border border-outline font-body text-body-md text-right tabular-nums focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" type="number" step="0.01" min="0" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="packQty" value="${esc(ing.packQty)}" aria-label="Quantidade comprada"></td>
      <td class="px-gutter-md py-gutter-sm"><select class="w-full min-h-[36px] px-gutter-sm rounded bg-surface-card text-on-surface border border-outline font-body text-body-sm focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="unit" aria-label="Unidade de compra">${['kg','g','ml','un'].map(unit=>`<option value="${unit}" ${ing.unit===unit?'selected':''}>${unit}</option>`).join('')}</select></td>
      <td class="px-gutter-md py-gutter-sm text-right"><span data-design-text-token="mono-sm" class="font-mono text-mono-sm text-on-surface-tint bg-surface-tint px-2 py-1 rounded tabular-nums">${unitCostText(unitCost(ing),baseUnit(ing.unit))}</span></td>
      <td class="px-gutter-md py-gutter-sm"><input class="w-full min-h-[36px] px-gutter-sm rounded bg-surface-card text-text-secondary border border-outline font-body text-body-sm focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" type="text" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="note" value="${esc(ing.note||'')}" aria-label="Observação" placeholder="Observação"></td>
      <td class="px-gutter-md py-gutter-sm text-right">${stitchIngredientDesktopActions(ing.id)}</td>
    </tr>`;
  }).join('');
  const emptyText=query?`Nenhum insumo encontrado para “${esc(query)}”.`:'Nenhum insumo cadastrado.';
  const noResults=visible.length? ' hidden':'';
  return `<section aria-label="Filtros e ordenação" class="flex flex-wrap items-center justify-between gap-gutter-md">
      ${stitchIngredientSearchInput(false)}
      <div class="flex items-center gap-gutter-sm"><label for="sort-insumos" data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Ordenar por:</label>${stitchIngredientSortSelect(false)}</div>
    </section>
    <section aria-label="Listagem de insumos">
      <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" class="bg-surface-card border border-outline rounded-lg overflow-hidden shadow-sm">
        <div class="overflow-x-auto"><table class="w-full text-left border-collapse">
          <thead class="bg-surface-secondary/60 border-b border-outline"><tr>
            <th scope="col" class="px-gutter-sm py-gutter-md w-16 text-center"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Ordem</span></th>
            <th scope="col" class="px-gutter-md py-gutter-md min-w-[200px]"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Nome do insumo</span></th>
            <th scope="col" class="px-gutter-md py-gutter-md w-32"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Preço pago</span></th>
            <th scope="col" class="px-gutter-md py-gutter-md w-28"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Qtd. comprada</span></th>
            <th scope="col" class="px-gutter-md py-gutter-md w-28"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Unidade</span></th>
            <th scope="col" class="px-gutter-md py-gutter-md text-right w-40"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Custo unitário</span></th>
            <th scope="col" class="px-gutter-md py-gutter-md min-w-[160px]"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Observação</span></th>
            <th scope="col" class="px-gutter-md py-gutter-md w-24 text-right"><span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-secondary">Ações</span></th>
          </tr></thead>
          <tbody class="divide-y divide-outline">${rows}<tr data-search-empty="ingredients"${noResults}><td colspan="8" class="px-gutter-lg py-gutter-xl text-center text-text-secondary"><span data-search-empty-text="ingredients">${emptyText}</span></td></tr></tbody>
        </table></div>
      </div>
    </section>`;
}
function renderIngredientsMobile() {
  const items=sortedRecords('ingredients',state.ingredients);
  const query=liveSearchQueries.ingredients || '';
  const visible=searchRecords('ingredients',items,query);
  const visiblePositions=new Map(visible.map((item,index)=>[item.id,index]));
  const cards=items.map(ing=>{
    const orderIndex=visiblePositions.has(ing.id)?visiblePositions.get(ing.id):-1;
    return `<article data-sort-list="ingredients" data-sort-item="${esc(ing.id)}" ${ingredientSearchRowAttrs(ing,query)} class="bg-surface-card border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
      <div class="flex items-start justify-between gap-gutter-sm"><label class="flex-1 flex flex-col gap-1"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Nome do insumo</span><input type="text" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="name" value="${esc(ing.name)}" aria-label="Nome do insumo" class="w-full min-h-[40px] px-gutter-md rounded bg-surface-card text-on-surface border border-outline-strong font-body text-body-md focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"></label><div class="flex items-center gap-1 pt-5">${ingredientMoveControls(ing.id,orderIndex,visible.length,true)}</div></div>
      <div class="grid grid-cols-3 gap-gutter-sm">
        <label class="flex flex-col gap-1"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Pago (R$)</span><input type="number" step="0.01" min="0" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="price" value="${esc(ing.price)}" aria-label="Preço pago" class="w-full min-h-[40px] px-gutter-sm rounded bg-surface-card text-on-surface border border-outline-strong font-body text-body-md tabular-nums focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"></label>
        <label class="flex flex-col gap-1"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Qtd.</span><input type="number" step="0.01" min="0" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="packQty" value="${esc(ing.packQty)}" aria-label="Quantidade comprada" class="w-full min-h-[40px] px-gutter-sm rounded bg-surface-card text-on-surface border border-outline-strong font-body text-body-md tabular-nums focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"></label>
        <label class="flex flex-col gap-1"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Unid.</span><select data-entity="ingredient" data-id="${esc(ing.id)}" data-field="unit" aria-label="Unidade de compra" class="w-full min-h-[40px] px-gutter-sm rounded bg-surface-card text-on-surface border border-outline-strong font-body text-body-md focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">${['kg','g','ml','un'].map(unit=>`<option value="${unit}" ${ing.unit===unit?'selected':''}>${unit}</option>`).join('')}</select></label>
      </div>
      <label class="flex flex-col gap-1"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Observação</span><input type="text" data-entity="ingredient" data-id="${esc(ing.id)}" data-field="note" value="${esc(ing.note||'')}" aria-label="Observação" placeholder="Observação" class="w-full min-h-[40px] px-gutter-md rounded bg-surface-card text-text-secondary border border-outline font-body text-body-sm focus:border-primary-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"></label>
      <div class="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline"><div class="flex flex-col"><span data-design-text-token="label-md" class="font-label text-label-md text-text-secondary">Custo calculado</span><span data-design-text-token="mono-sm" class="font-mono text-mono-sm text-on-surface-tint bg-surface-tint px-2 py-0.5 rounded tabular-nums mt-0.5">${unitCostText(unitCost(ing),baseUnit(ing.unit))}</span></div>${stitchIngredientMobileActions(ing.id)}</div>
    </article>`;
  }).join('');
  const emptyText=query?`Nenhum insumo encontrado para “${esc(query)}”.`:'Nenhum insumo cadastrado.';
  return `<div class="flex flex-col gap-gutter-xs"><h1 data-design-text-token="display-md-mobile" class="font-display text-display-md-mobile text-on-surface">Insumos</h1><p data-design-text-token="body-sm" class="font-body text-body-sm text-text-secondary">Toque nos campos para editar valores e unidades.</p></div>
    <div class="flex flex-col gap-gutter-sm">${stitchIngredientSearchInput(true)}${stitchIngredientSortSelect(true)}</div>
    <section aria-label="Lista de insumos" class="flex flex-col gap-gutter-md">${cards}<div data-search-empty="ingredients" class="bg-surface-card border border-outline rounded-lg p-gutter-lg text-center text-text-secondary"${visible.length?' hidden':''}><span data-search-empty-text="ingredients">${emptyText}</span></div></section>`;
}
function updateLiveSearch(collection,query) {
  liveSearchQueries[collection]=String(query||'');
  const normalized=normalizeSearchText(query);
  const allItems=collectionForSort(collection);
  const visibleIds=new Set();
  const collectionSelector=CSS.escape(collection);
  // A aplicação mantém desktop e mobile no DOM ao mesmo tempo. Contamos IDs
  // únicos para que o resumo não dobre a quantidade de resultados.
  document.querySelectorAll(`[data-search-item="${collectionSelector}"]`).forEach(element=>{
    const matches=!normalized || normalizeSearchText(element.dataset.searchText||'').includes(normalized);
    element.hidden=!matches;
    if(matches) visibleIds.add(element.dataset.sortItem || element.dataset.searchId || '');
  });
  const visibleCount=visibleIds.size;
  const empty=visibleCount===0;
  document.querySelectorAll(`[data-search-empty="${collectionSelector}"]`).forEach(element=>{
    element.hidden=!empty;
    const message=element.querySelector(`[data-search-empty-text="${collectionSelector}"]`);
    if(message) message.textContent=normalized?`Nenhum resultado encontrado para “${String(query).trim()}”.`:'Nenhum cadastro encontrado.';
  });
  document.querySelectorAll(`[data-search-summary="${collectionSelector}"]`).forEach(element=>{
    element.textContent=normalized?`${visibleCount} de ${allItems.length} itens`:`${allItems.length} itens cadastrados`;
  });
  document.querySelectorAll(`[data-search-list="${collectionSelector}"]`).forEach(input=>{
    if(input.value!==String(query||'')) input.value=String(query||'');
  });
}

function componentRows(type, recipe, components) {
  const entity = type==='dough'?'doughComponent':'fillingComponent';
  const removeAction = type==='dough'?'remove-dough-component':'remove-filling-component';
  const rows = components.map(comp=>{
    const ing = getIngredient(comp.ingredientId);
    const rowUnit = baseUnit(ing?.unit);
    return `<div class="recipe-line">
      ${select(entity,recipe.id,'ingredientId',comp.ingredientId,sortedRecords('ingredients',state.ingredients).map(i=>({id:i.id,name:i.name})),{className:'field field-sm field-select',placeholder:'Selecione insumo',allowBlank:true,subId:comp.id})}
      <div class="qty-control">${input(entity,recipe.id,'qty',comp.qty,{type:'number',step:rowUnit==='un'?'1':'0.01',min:0,className:'field field-sm field-number qty-field',subId:comp.id})}<span class="unit-suffix">${esc(rowUnit)}</span></div>
      <button class="button button-danger button-icon" title="Remover ingrediente da receita" aria-label="Remover ingrediente" data-action="${removeAction}" data-id="${esc(recipe.id)}" data-subid="${esc(comp.id)}">${mi('close')}</button>
    </div>`;
  }).join('');
  return `<div class="recipe-line-head"><span>Ingrediente</span><span style="text-align:right">Quantidade na unidade cadastrada</span><span></span></div>${rows||'<p class="muted small">Nenhum ingrediente adicionado.</p>'}`;
}
function renderDoughEditor(dough) {
  const stats=doughStats(dough);
  return `<section class="card recipe-card recipe-expanded-panel" aria-label="Ficha expandida da massa ${esc(dough.name||'')}">
    <div class="recipe-expanded-heading">
      <div class="recipe-expanded-title-group"><span class="composition-tag recipe-kind-dough">Ficha expandida</span><span class="muted small">Edite os dados da receita selecionada.</span></div>
      <div class="recipe-expanded-actions"><button class="button button-quiet button-small" type="button" data-action="toggle-card" data-id="${esc(dough.id)}">${mi('expand_less')} Recolher</button>${actionButtons('dough',dough.id)}</div>
    </div>
    <div class="recipe-editor-overview">
      <div class="form-field recipe-name-field"><label class="label">Nome da massa</label>${input('dough',dough.id,'name',dough.name,{className:'field field-name'})}</div>
      <div class="form-field"><label class="label">Rendimento</label>${input('dough',dough.id,'yield',dough.yield,{type:'number',step:'1',min:0,className:'field field-sm field-number'})}</div>
      <div class="recipe-stat"><span>Custo da receita</span><strong>${money(stats.cost)}</strong></div>
      <div class="recipe-stat"><span>Custo por cookie</span><strong>${money(stats.unitCost)}</strong></div>
    </div>
    <div class="recipe-list"><div class="recipe-list-top"><div><h3>Ingredientes da receita</h3><div class="muted small">Informe em g, ml ou un. Mesmo comprando o insumo em kg, a receita usa gramas.</div></div><button class="button button-quiet button-small" data-action="add-dough-component" data-id="${esc(dough.id)}">${mi('add')} Ingrediente</button></div>
      ${componentRows('dough',dough,dough.components||[])}
    </div>
    <div class="recipe-footer"><span>Quantidade total registrada: <strong>${decimal(stats.totalQty,2)}</strong></span><span>Rendimento: <strong>${decimal(stats.yield,0)} cookies</strong></span><span>Custo da receita: <strong>${money(stats.cost)}</strong></span></div>
  </section>`;
}
function renderDoughs() {
  const items=sortedRecords('doughs',state.doughs);
  const activeDough=items.find(item=>expandedRecipeCards.has(item.id));
  const cards = items.map((dough,index)=>{
    const stats=doughStats(dough);
    const expanded=activeDough?.id===dough.id;
    return `<section class="card recipe-card recipe-tile ${expanded?'is-selected':''}" data-sort-list="doughs" data-sort-item="${esc(dough.id)}">
      <div class="recipe-tile-top">${sortItemControls('doughs',dough.id,index,items.length)}
        <button type="button" class="recipe-card-toggle" data-action="toggle-card" data-id="${esc(dough.id)}" aria-expanded="${expanded}">
          <span class="recipe-card-title">${esc(dough.name||'Massa sem nome')}</span>
          <span class="recipe-card-meta"><span>${decimal(stats.yield,0)} cookies</span><span>${money(stats.cost)} / receita</span><strong>${money(stats.unitCost)} / cookie</strong></span>
          <span class="expand-caret" aria-hidden="true">${mi(expanded?'expand_less':'expand_more')}</span>
        </button>
        ${actionButtons('dough',dough.id)}
      </div>
    </section>`;
  }).join('');
  return `${pageHeading('FICHA TÉCNICA','Massas','Informe quanto de cada insumo entra em uma receita e quantos cookies essa receita rende. O custo é calculado pela composição cadastrada.')}
    ${sortToolbar('doughs')}
    <div class="recipe-grid">${cards||'<div class="empty-state"><strong>Nenhuma massa cadastrada</strong>Adicione uma massa para começar.</div>'}</div>
    ${activeDough?renderDoughEditor(activeDough):''}
    <p class="bottom-note">O custo da receita soma quantidade utilizada × custo por unidade de cada insumo. O custo por cookie é o custo da receita dividido pelo rendimento informado. O sistema não presume um rendimento fixo.</p>`;
}
function renderFillingEditor(filling) {
  const stats=fillingStats(filling);
  const kind=filling.kind==='finishing'?'finishing':'filling';
  const kindLabel=kind==='finishing'?'Finalização':'Recheio';
  return `<section class="card recipe-card recipe-expanded-panel" aria-label="Ficha expandida da composição ${esc(filling.name||'')}">
    <div class="recipe-expanded-heading">
      <div class="recipe-expanded-title-group"><span class="composition-tag ${kind}">Ficha expandida · ${kindLabel}</span><span class="muted small">Edite a composição selecionada.</span></div>
      <div class="recipe-expanded-actions"><button class="button button-quiet button-small" type="button" data-action="toggle-card" data-id="${esc(filling.id)}">${mi('expand_less')} Recolher</button>${actionButtons('filling',filling.id)}</div>
    </div>
    <div class="recipe-editor-overview filling-editor-overview">
      <div class="form-field recipe-name-field"><label class="label">Nome da composição</label>${input('filling',filling.id,'name',filling.name,{className:'field field-name'})}<div class="helper">${esc(filling.note||'Custo por unidade de cookie.')}</div></div>
      <div class="form-field"><label class="label">Tipo</label>${select('filling',filling.id,'kind',kind,[{id:'filling',name:'Recheio'},{id:'finishing',name:'Finalização'}],{className:'field field-sm field-select'})}</div>
      <div class="recipe-stat"><span>Insumos</span><strong>${(filling.components||[]).length}</strong></div>
      <div class="recipe-stat"><span>Outros custos</span><strong>${money(stats.other)}</strong></div>
      <div class="recipe-stat"><span>Custo por cookie</span><strong>${money(stats.cost)}</strong></div>
    </div>
    <div class="recipe-list"><div class="recipe-list-top"><div><h3>Composição de ${kindLabel.toLowerCase()}</h3><div class="muted small">Informe a quantidade usada em um cookie, sempre em g, ml ou un. Uma composição pode ter vários ingredientes.</div></div><button class="button button-quiet button-small" data-action="add-filling-component" data-id="${esc(filling.id)}">${mi('add')} Ingrediente</button></div>
      ${componentRows('filling',filling,filling.components||[])}
      <div class="divider"></div><div class="form-grid filling-extra-fields"><div class="form-field"><label class="label">Outros custos por cookie (R$)</label>${input('filling',filling.id,'other',filling.other,{type:'number',step:'0.01',min:0,className:'field field-money'})}<div class="helper">Valor direto por cookie, quando aplicável.</div></div><div class="form-field"><label class="label">Observação</label>${input('filling',filling.id,'note',filling.note||'',{className:'field',placeholder:'Opcional'})}</div></div>
    </div>
    <div class="recipe-footer"><span>Custo dos ingredientes: <strong>${money(stats.gramCost)}</strong></span><span>Outros: <strong>${money(stats.other)}</strong></span><span>Custo da composição: <strong>${money(stats.cost)}</strong></span></div>
  </section>`;
}
function renderFillings() {
  const items=sortedRecords('fillings',state.fillings);
  const activeFilling=items.find(item=>expandedRecipeCards.has(item.id));
  const cards = items.map((filling,index)=>{
    const stats=fillingStats(filling);
    const expanded=activeFilling?.id===filling.id;
    const kind=filling.kind==='finishing'?'finishing':'filling';
    const kindLabel=kind==='finishing'?'Finalização':'Recheio';
    return `<section class="card recipe-card recipe-tile ${expanded?'is-selected':''}" data-sort-list="fillings" data-sort-item="${esc(filling.id)}">
      <div class="recipe-tile-top">${sortItemControls('fillings',filling.id,index,items.length)}
        <button type="button" class="recipe-card-toggle" data-action="toggle-card" data-id="${esc(filling.id)}" aria-expanded="${expanded}">
          <span class="recipe-card-title">${esc(filling.name||'Composição sem nome')}</span>
          <span class="recipe-card-meta"><span class="composition-tag ${kind}">${kindLabel}</span><span>${(filling.components||[]).length} ingredientes</span><strong>${money(stats.cost)} / cookie</strong></span>
          <span class="expand-caret" aria-hidden="true">${mi(expanded?'expand_less':'expand_more')}</span>
        </button>
        ${actionButtons('filling',filling.id)}
      </div>
    </section>`;
  }).join('');
  return `${pageHeading('FICHA TÉCNICA','Recheios','Cadastre recheios e finalizações na mesma aba. Cada composição pode reunir vários ingredientes e é calculada individualmente por cookie.')}
    ${sortToolbar('fillings')}
    <div class="recipe-grid">${cards||'<div class="empty-state"><strong>Nenhuma composição cadastrada</strong>Adicione um recheio ou uma finalização para começar.</div>'}</div>
    ${activeFilling?renderFillingEditor(activeFilling):''}
    <p class="bottom-note">Custo por cookie = soma de quantidade usada × preço por unidade dos insumos + outros custos por cookie. Finalizações são cadastradas aqui, mas selecionadas separadamente na aba Custo por cookie.</p>`;
}

function packagingComponentRows(kit) {
  const rows=(kit.components||[]).map(component=>{
    const item=findById(state.packagings,component.packagingId);
    return `<div class="recipe-line">
      ${select('packagingComponent',kit.id,'packagingId',component.packagingId,sortedRecords('packagings',state.packagings).map(p=>({id:p.id,name:p.name})),{className:'field field-sm field-select',placeholder:'Selecione embalagem',allowBlank:true,subId:component.id})}
      <div class="qty-control">${input('packagingComponent',kit.id,'qty',component.qty,{type:'number',step:'0.01',min:0,className:'field field-sm field-number qty-field',subId:component.id})}<span class="unit-suffix">un/cookie</span></div>
      <div class="small muted num">${item?unitCostText(packagingUnitCost(item),'un'):'Sem embalagem selecionada'}</div>
      <button class="button button-danger button-icon" title="Remover item do kit" aria-label="Remover embalagem do kit" data-action="remove-packaging-component" data-id="${esc(kit.id)}" data-subid="${esc(component.id)}">${mi('close')}</button>
    </div>`;
  }).join('');
  return `<div class="recipe-line-head packaging-line-head"><span>Item de embalagem</span><span>Quantidade por cookie</span><span>Custo unitário</span><span></span></div>${rows||'<p class="muted small">Nenhuma embalagem nesta combinação.</p>'}`;
}
function renderPackagingKitEditor(kit) {
  const stats=packagingKitStats(kit);
  return `<section class="card recipe-card recipe-expanded-panel packaging-kit-expanded-panel" aria-label="Ficha expandida do kit ${esc(kit.name||'')}">
    <div class="recipe-expanded-heading">
      <div class="recipe-expanded-title-group"><span class="composition-tag recipe-kind-dough">Ficha expandida · Kit de embalagem</span><span class="muted small">Edite a combinação selecionada.</span></div>
      <div class="recipe-expanded-actions"><button class="button button-quiet button-small" type="button" data-action="toggle-packaging-kit" data-id="${esc(kit.id)}">${mi('expand_less')} Recolher</button>${actionButtons('packagingKit',kit.id)}</div>
    </div>
    <div class="recipe-editor-overview packaging-kit-overview">
      <div class="form-field recipe-name-field"><label class="label">Nome do kit de embalagem</label>${input('packagingKit',kit.id,'name',kit.name,{className:'field field-name'})}<div class="helper">${esc(kit.note||'Combinação de embalagens usada em um cookie.')}</div></div>
      <div class="recipe-stat"><span>Itens</span><strong>${(kit.components||[]).length}</strong></div>
      <div class="recipe-stat"><span>Custo por cookie</span><strong>${money(stats.cost)}</strong></div>
      <div class="recipe-stat"><span>Frete por cookie</span><strong>${stats.freightEnabled?money(stats.freight):'Não aplicado'}</strong></div>
    </div>
    <div class="recipe-list">
      <div class="recipe-list-top"><div><h3>Composição da embalagem</h3><div class="muted small">Combine sacos, etiquetas, fitas e outros itens. A quantidade é por cookie; use frações se uma embalagem atender a vários cookies.</div></div><button class="button button-quiet button-small" data-action="add-packaging-component" data-id="${esc(kit.id)}">${mi('add')} Item de embalagem</button></div>
      ${packagingComponentRows(kit)}
      <div class="divider"></div>
      <div class="freight-panel">
        <label class="freight-toggle"><input type="checkbox" class="freight-checkbox" data-entity="packagingKit" data-id="${esc(kit.id)}" data-field="freightEnabled" ${stats.freightEnabled?'checked':''}><span><strong>Adicionar frete neste kit</strong><small>Ative somente nos kits que precisam incluir o custo de transporte.</small></span></label>
        <div class="form-grid freight-fields">
          <div class="form-field"><label class="label">Valor total do frete (R$)</label>${input('packagingKit',kit.id,'freightTotal',kit.freightTotal??10,{type:'number',step:'0.01',min:0,className:'field field-money'})}</div>
          <div class="form-field"><label class="label">Dividir entre quantos cookies?</label>${input('packagingKit',kit.id,'freightCookieQty',kit.freightCookieQty??12,{type:'number',step:'1',min:1,className:'field field-number'})}<div class="helper">Padrão: R$ 10,00 ÷ 12 cookies = ${money(10/12)} por cookie.</div></div>
          <div class="form-field freight-result"><label class="label">Frete incluído por cookie</label><div class="freight-value">${stats.freightEnabled?money(stats.freight):money(0)}</div><div class="helper">${stats.freightEnabled?'Este valor já está incluído no custo do kit.':'Frete desativado para este kit.'}</div></div>
        </div>
      </div>
      <div class="divider"></div><div class="form-grid packaging-kit-note-grid"><div class="form-field"><label class="label">Observação do kit</label>${input('packagingKit',kit.id,'note',kit.note||'',{className:'field',placeholder:'Opcional'})}</div></div>
    </div>
    <div class="recipe-footer"><span>Custo das embalagens por cookie: <strong>${money(stats.componentsCost)}</strong></span><span>Frete rateado: <strong>${stats.freightEnabled?money(stats.freight):money(0)}</strong></span><span>Custo total por cookie: <strong>${money(stats.cost)}</strong></span>${stats.missing?`<span class="price-bad">${stats.missing} item(ns) sem embalagem associada</span>`:''}</div>
  </section>`;
}
function renderPackaging() {
  const packagingItems=sortedRecords('packagings',state.packagings);
  const rows=packagingItems.map((item,index)=>`<tr data-sort-list="packagings" data-sort-item="${esc(item.id)}">
    <td>${sortItemControls('packagings',item.id,index,packagingItems.length)}</td>
    <td class="name-cell">${input('packaging',item.id,'name',item.name,{className:'field field-sm field-name'})}</td>
    <td class="num">${input('packaging',item.id,'price',item.price,{type:'number',step:'0.01',min:0,className:'field field-sm field-money'})}</td>
    <td class="num">${input('packaging',item.id,'packQty',item.packQty,{type:'number',step:'1',min:0,className:'field field-sm field-number'})}</td>
    <td class="num strong money">${unitCostText(packagingUnitCost(item),'un')}</td>
    <td>${input('packaging',item.id,'note',item.note||'',{className:'field field-sm',placeholder:'Observação'})}</td>
    <td>${actionButtons('packaging',item.id)}</td>
  </tr>`).join('');
  const orderedKits=sortedRecords('packagingKits',state.packagingKits);
  const activePackagingKit=orderedKits.find(kit=>expandedPackagingKitCards.has(kit.id));
  const kits=orderedKits.map((kit,index)=>{
    const stats=packagingKitStats(kit);
    const expanded=activePackagingKit?.id===kit.id;
    return `<section class="card recipe-card recipe-tile packaging-kit-tile ${expanded?'is-selected':''}" data-sort-list="packagingKits" data-sort-item="${esc(kit.id)}">
      <div class="recipe-tile-top">
        ${sortItemControls('packagingKits',kit.id,index,orderedKits.length)}
        <button type="button" class="recipe-card-toggle" data-action="toggle-packaging-kit" data-id="${esc(kit.id)}" aria-expanded="${expanded}">
          <span class="recipe-card-title">${esc(kit.name||'Kit sem nome')}</span>
          <span class="recipe-card-meta"><span>${(kit.components||[]).length} ${(kit.components||[]).length===1?'item':'itens'}</span><strong>${money(stats.cost)} / cookie</strong><span>${stats.freightEnabled?'Frete incluído':'Sem frete'}</span></span>
          <span class="expand-caret" aria-hidden="true">${mi(expanded?'expand_less':'expand_more')}</span>
        </button>
        ${actionButtons('packagingKit',kit.id)}
      </div>
    </section>`;
  }).join('');
  return `${pageHeading('BASE DE CUSTOS','Embalagens','Cadastre cada embalagem comprada. Depois crie combinações e selecione o kit usado em cada sabor.')}
    ${sortToolbar('packagings')}
    <div class="card"><div class="card-header"><div><h2>Embalagens compradas</h2><p>${state.packagings.length} itens · informe o preço pago e quantas unidades vieram na compra.</p></div><span class="pill pill-info">Custo unitário automático</span></div>
      <div class="table-wrap"><table><thead><tr><th class="sort-column">Ordem</th><th>Embalagem</th><th class="num">Preço pago (R$)</th><th class="num">Qtd. comprada (un)</th><th class="num">Preço por unidade</th><th>Observação</th><th></th></tr></thead><tbody>${rows||'<tr><td colspan="7"><div class="empty-state">Nenhuma embalagem cadastrada.</div></td></tr>'}</tbody></table></div>
      <div class="card-body"><div class="notice">O cadastro inicial “Embalagem por cookie” preserva o valor de referência de R$ 1,00 da planilha anterior. Atualize esse registro pelo preço real ou cadastre suas embalagens reais.</div></div>
    </div>
    <div class="section-head"><div><h2>Kits de embalagem</h2><p>Monte combinações reutilizáveis. O custo por cookie é a soma do custo de cada item × quantidade usada.</p></div></div>
    ${sortToolbar('packagingKits')}
    <div class="recipe-grid packaging-kit-grid">${kits||'<div class="empty-state"><strong>Nenhum kit de embalagem</strong>Cadastre um kit para combinar suas embalagens.</div>'}</div>
    ${activePackagingKit?renderPackagingKitEditor(activePackagingKit):''}
    <p class="bottom-note">Os kits de embalagem são independentes dos kits de venda. Se uma caixa acomoda quatro cookies, você pode considerar 0,25 unidade dessa caixa por cookie ou criar uma composição apropriada para o kit de venda.</p>`;
}
function renderCookies() {
  const items=sortedRecords('cookies',state.cookies);
  const fillingOptions=sortedRecords('fillings',state.fillings.filter(x=>x.kind!=='finishing')).map(x=>({id:x.id,name:x.name}));
  const finishingOptions=sortedRecords('fillings',state.fillings.filter(x=>x.kind==='finishing')).map(x=>({id:x.id,name:x.name}));
  const doughOptions=sortedRecords('doughs',state.doughs).map(x=>({id:x.id,name:x.name}));
  const packagingOptions=sortedRecords('packagingKits',state.packagingKits).map(x=>({id:x.id,name:x.name}));
  const cards=items.map((cookie,index)=>{
    const stats=cookieStats(cookie);
    const hasPending=stats.needsDough||stats.needsFilling||stats.needsFinishing||stats.needsPackaging;
    return `<section class="card cost-editor-card" data-sort-list="cookies" data-sort-item="${esc(cookie.id)}">
      <div class="cost-card-heading">
        ${sortItemControls('cookies',cookie.id,index,items.length)}
        <div class="cost-card-name-field"><label class="label">Sabor</label>${input('cookie',cookie.id,'name',cookie.name,{className:'field field-name'})}</div>
        <div class="cost-card-total"><span>Custo total por cookie</span><strong>${money(stats.total)}</strong>${hasPending?'<em>Vínculo pendente</em>':''}</div>
        ${actionButtons('cookie',cookie.id)}
      </div>
      <div class="cost-editor-grid">
        <div class="cost-editor-field"><label class="label">Massa usada</label>${select('cookie',cookie.id,'doughId',cookie.doughId,doughOptions,{className:'field field-sm field-select',placeholder:'Sem massa',allowBlank:true})}<div class="cost-field-value">Custo da massa <strong>${money(stats.doughCost)}</strong></div></div>
        <div class="cost-editor-field"><label class="label">Recheio</label>${select('cookie',cookie.id,'fillingId',cookie.fillingId,fillingOptions,{className:'field field-sm field-select',placeholder:'Sem recheio',allowBlank:true})}<div class="cost-field-value">Custo do recheio <strong>${money(stats.fillingCost)}</strong></div></div>
        <div class="cost-editor-field"><label class="label">Finalização</label>${select('cookie',cookie.id,'finishingId',cookie.finishingId||'',finishingOptions,{className:'field field-sm field-select',placeholder:'Sem finalização',allowBlank:true})}<div class="cost-field-value">Custo da finalização <strong>${money(stats.finishingCost)}</strong></div></div>
        <div class="cost-editor-field"><label class="label">Kit de embalagem</label>${select('cookie',cookie.id,'packagingKitId',cookie.packagingKitId||'',packagingOptions,{className:'field field-sm field-select',placeholder:'Sem embalagem',allowBlank:true})}<div class="cost-field-value">Custo da embalagem <strong>${money(stats.packaging)}</strong></div></div>
      </div>
      <div class="cost-editor-bottom">
        <div class="cost-editor-field"><label class="label">Custos fixos por cookie (R$)</label>${input('cookie',cookie.id,'fixed',cookie.fixed,{type:'number',step:'0.01',min:0,className:'field field-sm field-money'})}</div>
        <div class="cost-editor-field"><label class="label">Mão de obra por cookie (R$)</label>${input('cookie',cookie.id,'labor',cookie.labor,{type:'number',step:'0.01',min:0,className:'field field-sm field-money'})}</div>
        <div class="cost-summary-metric"><span>Ingredientes</span><strong>${money(stats.ingredientCost)}</strong></div>
        <div class="cost-summary-metric cost-summary-total"><span>Custo total</span><strong>${money(stats.total)}</strong></div>
      </div>
    </section>`;
  }).join('');
  return `${pageHeading('CUSTO DO PRODUTO','Custo por cookie','Combine massa, recheio e, quando houver, uma finalização cadastrada na aba Recheios. O kit de embalagem é configurado separadamente.')}
    ${sortToolbar('cookies')}
    <div class="card card-header cost-list-intro"><div><h2>Ficha de custos dos sabores</h2><p>${state.cookies.length} sabores · massa, recheio e finalização alimentam o custo automaticamente.</p></div><span class="pill pill-info">Atualização automática</span></div>
    <div class="cost-editor-list">${cards||'<div class="empty-state"><strong>Nenhum sabor cadastrado</strong>Adicione um sabor para configurar seu custo.</div>'}</div>
    <div class="card-body cost-list-note"><div class="notice">O custo do kit de embalagem vem da aba Embalagens. Fixos e mão de obra continuam sendo valores por cookie. A finalização é opcional e calculada separadamente do recheio.</div></div>`;
}
function renderPrices() {
  const priceItems=sortedRecords('cookies',state.cookies);
  const priceCards = priceItems.map((cookie,index)=>{
    const stats = cookieStats(cookie);
    const marginClass = stats.marginToday < 0.35 ? 'price-bad' : 'price-good';
    return `<section class="card price-editor-card" data-sort-list="cookies" data-sort-item="${esc(cookie.id)}">
      <div class="price-card-heading">
        ${sortItemControls('cookies',cookie.id,index,priceItems.length)}
        <div class="price-card-name"><strong>${esc(cookie.name)}</strong><span>${money(stats.total)} de custo por cookie</span></div>
        <div class="price-card-suggested"><span>Preço sugerido</span><strong>${money(stats.suggestedPrice)}</strong></div>
      </div>
      <div class="price-card-inputs">
        <div class="cost-editor-field"><label class="label">Markup alvo (vezes o custo)</label>${input('cookie',cookie.id,'markup',cookie.markup,{type:'number',step:'0.1',min:0,className:'field field-sm field-number'})}</div>
        <div class="cost-editor-field"><label class="label">Preço praticado hoje (R$)</label>${input('cookie',cookie.id,'currentPrice',cookie.currentPrice,{type:'number',step:'0.01',min:0,className:'field field-sm field-money'})}</div>
        <div class="cost-editor-field"><label class="label">Taxa da plataforma (%)</label>${input('cookie',cookie.id,'platformFeePct',(num(cookie.platformFee)*100).toFixed(2),{type:'number',step:'0.1',min:0,max:99.99,className:'field field-sm field-number'})}</div>
      </div>
      <div class="price-card-metrics">
        <div class="price-card-metric"><span>Lucro hoje</span><strong class="${stats.profitToday>=0?'price-good':'price-bad'}">${money(stats.profitToday)}</strong></div>
        <div class="price-card-metric"><span>Margem hoje</span><strong class="${marginClass}">${percent(stats.marginToday,1)}</strong></div>
        <div class="price-card-metric"><span>Markup real</span><strong>${decimal(stats.actualMarkup,2)}x</strong></div>
        <div class="price-card-metric price-platform-metric"><span>Preço na plataforma</span><strong>${money(stats.platformPrice)}</strong></div>
      </div>
    </section>`;
  }).join('');
  const orderedSalesKits=sortedRecords('kits',state.kits);
  const kits = orderedSalesKits.map((kit,index)=>{
    const stats = kitStats(kit);
    return `<div class="kit-card" data-sort-list="kits" data-sort-item="${esc(kit.id)}"><div class="kit-card-heading">${sortItemControls('kits',kit.id,index,orderedSalesKits.length)}<div style="flex:1"><label class="label">Nome do kit</label>${input('kit',kit.id,'name',kit.name,{className:'field field-sm'})}</div>${actionButtons('kit',kit.id)}</div>
      <div class="form-grid" style="grid-template-columns:1fr 1fr;gap:10px"><div><label class="label">Quantidade</label>${input('kit',kit.id,'qty',kit.qty,{type:'number',step:'1',min:1,className:'field field-sm field-number'})}</div><div><label class="label">Desconto (%)</label>${input('kit',kit.id,'discountPct',(num(kit.discount)*100).toFixed(1),{type:'number',step:'0.5',min:0,max:100,className:'field field-sm field-number'})}</div><div style="grid-column:span 2"><label class="label">Sabor usado como base</label>${select('kit',kit.id,'baseCookieId',kit.baseCookieId,sortedRecords('cookies',state.cookies).map(x=>({id:x.id,name:x.name})),{className:'field field-sm field-select',placeholder:'Sem sabor base',allowBlank:true})}</div></div>
      <div class="kit-metrics"><div class="kit-metric"><span>Custo estimado do kit</span><strong>${money(stats.cost)}</strong></div><div class="kit-metric"><span>Preço sugerido do kit</span><strong>${money(stats.suggestedPrice)}</strong></div></div><div class="helper">Economia pelo desconto: ${money(stats.saving)}</div></div>`;
  }).join('');
  return `${pageHeading('PRECIFICAÇÃO','Preço de venda','Compare o preço atual com o custo total. O preço sugerido preserva a regra original: custo × markup.')}
    ${sortToolbar('cookies')}
    <div class="card card-header cost-list-intro"><div><h2>Preço por sabor</h2><p>A margem é calculada sobre o preço praticado hoje. Valores abaixo de 35% ficam sinalizados.</p></div></div>
    <div class="price-editor-list">${priceCards||'<div class="empty-state">Cadastre um sabor na aba Custo por cookie.</div>'}</div>
    <div class="card-body cost-list-note"><div class="notice">O preço para plataforma usa preço atual ÷ (1 − taxa), seguindo a planilha original. Confirme a taxa no seu contrato. Markup é multiplicador sobre custo, não é a mesma coisa que margem.</div></div>
    <div class="section-head"><div><h2>Kits e combos</h2><p>O custo considera quantidade × custo unitário do sabor base. O preço considera o preço atual do sabor base e o desconto informado.</p></div></div>
    ${sortToolbar('kits')}
    <div class="kit-grid">${kits||'<div class="empty-state">Nenhum kit cadastrado.</div>'}</div>
    <p class="bottom-note">A planilha original calcula kits a partir do sabor base e do preço atual. Embalagem exclusiva do kit e custos logísticos não são adicionados automaticamente ao custo do kit.</p>`;
}
function showToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.textContent = message; region.appendChild(toast);
  window.setTimeout(()=>toast.remove(),3200);
}
function showConfirm(title,description,onConfirm,confirmText='Excluir item') {
  pendingConfirm = onConfirm;
  const old = document.getElementById('confirm-modal'); if (old) old.remove();
  const modal = document.createElement('div'); modal.className='modal-backdrop'; modal.id='confirm-modal';
  modal.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title"><h2 id="confirm-title">${esc(title)}</h2><p>${esc(description)}</p><div class="modal-actions"><button class="button button-quiet" data-action="cancel-confirm">Cancelar</button><button class="button button-danger" data-action="confirm">${esc(confirmText)}</button></div></div>`;
  document.body.appendChild(modal);
}
function duplicateRecord(type,id) {
  let list,source,prefix;
  if (type==='ingredient') { list=state.ingredients; source=findById(list,id); prefix='ing'; }
  if (type==='dough') { list=state.doughs; source=findById(list,id); prefix='dough'; }
  if (type==='filling') { list=state.fillings; source=findById(list,id); prefix='filling'; }
  if (type==='cookie') { list=state.cookies; source=findById(list,id); prefix='cookie'; }
  if (type==='kit') { list=state.kits; source=findById(list,id); prefix='kit'; }
  if (type==='packaging') { list=state.packagings; source=findById(list,id); prefix='packaging'; }
  if (type==='packagingKit') { list=state.packagingKits; source=findById(list,id); prefix='pack-kit'; }
  if (!source || !list) return;
  const copy = clone(source); copy.id=makeId(prefix);
  copy.name = `${source.name || 'Item'} (cópia)`;
  if (type==='dough' || type==='filling' || type==='packagingKit') copy.components=(source.components||[]).map(c=>({...c,id:makeId(type==='dough'?'dc':type==='filling'?'fc':'pack-component')}));
  list.splice(list.findIndex(x=>x.id===id)+1,0,copy);
  if(type==='dough'||type==='filling') { expandedRecipeCards.clear(); expandedRecipeCards.add(copy.id); }
  if(type==='packagingKit') { expandedPackagingKitCards.clear(); expandedPackagingKitCards.add(copy.id); }
  const collections={ingredient:'ingredients',dough:'doughs',filling:'fillings',cookie:'cookies',kit:'kits',packaging:'packagings',packagingKit:'packagingKits'};
  pendingScrollTo={collection:collections[type],id:copy.id};
  saveState(); render(); showToast('Item duplicado.');
}
function deleteRecord(type,id) {
  const map={ingredient:'ingredients',dough:'doughs',filling:'fillings',cookie:'cookies',kit:'kits',packaging:'packagings',packagingKit:'packagingKits'};
  const list=state[map[type]]; const item=findById(list,id); if(!item) return;
  const name=item.name || 'este item';
  let message='O item será removido do cadastro.';
  if (type==='ingredient') message=`“${name}” será removido dos insumos e de todas as composições de massas e recheios que o utilizam. Os custos serão recalculados.`;
  if (type==='dough') message=`“${name}” será removida. Os sabores que a utilizam ficarão sem massa associada, até você escolher outra.`;
  if (type==='filling') message=`“${name}” será removido. Os sabores que o utilizam ficarão sem recheio associado, até você escolher outro.`;
  if (type==='cookie') message=`“${name}” será removido da ficha de custos e da precificação. Kits que o usam como base ficarão sem sabor base.`;
  if (type==='kit') message=`“${name}” será removido dos kits de venda cadastrados.`;
  if (type==='packaging') message=`“${name}” será removida e retirada de todas as combinações de embalagens que a utilizam.`;
  if (type==='packagingKit') message=`“${name}” será removido. Os sabores que o utilizam ficarão sem kit de embalagem, até você selecionar outro.`;
  showConfirm('Excluir cadastro?',message,()=>{
    state[map[type]]=state[map[type]].filter(x=>x.id!==id);
    if (type==='ingredient') {
      state.doughs.forEach(r=>r.components=(r.components||[]).filter(c=>c.ingredientId!==id));
      state.fillings.forEach(r=>r.components=(r.components||[]).filter(c=>c.ingredientId!==id));
    }
    if (type==='dough') state.cookies.forEach(c=>{if(c.doughId===id)c.doughId='';});
    if (type==='filling') state.cookies.forEach(c=>{if(c.fillingId===id)c.fillingId='';if(c.finishingId===id)c.finishingId='';});
    if (type==='cookie') state.kits.forEach(k=>{if(k.baseCookieId===id)k.baseCookieId='';});
    if (type==='packaging') state.packagingKits.forEach(k=>k.components=(k.components||[]).filter(c=>c.packagingId!==id));
    if (type==='packagingKit') { state.cookies.forEach(c=>{if(c.packagingKitId===id)c.packagingKitId='';}); expandedPackagingKitCards.delete(id); }
    saveState(); render(); showToast('Cadastro excluído e referências ajustadas.');
  });
}
function addRecord(type) {
  if(type==='ingredient') liveSearchQueries.ingredients='';
  const id=makeId(type);
  if (type==='ingredient') state.ingredients.push({
    id,name:'Novo insumo',
    price:fieldDefault('ingredient','price',state.ingredients,0),
    packQty:fieldDefault('ingredient','packQty',state.ingredients,1000),
    unit:fieldDefault('ingredient','unit',state.ingredients,'g'),note:''
  });
  if (type==='dough') { state.doughs.push({id,name:'Nova massa',yield:fieldDefault('dough','yield',state.doughs,1),components:[]}); expandedRecipeCards.clear(); expandedRecipeCards.add(id); }
  if (type==='filling') { state.fillings.push({id,name:'Nova composição',kind:fieldDefault('filling','kind',state.fillings,'filling'),other:fieldDefault('filling','other',state.fillings,0),note:'',components:[]}); expandedRecipeCards.clear(); expandedRecipeCards.add(id); }
  if (type==='cookie') state.cookies.push({
    id,name:'Novo sabor',
    doughId:relationDefault('cookie','doughId',state.cookies,state.doughs,state.doughs[0]?.id||''),
    fillingId:relationDefault('cookie','fillingId',state.cookies,state.fillings.filter(x=>x.kind!=='finishing'),state.fillings.find(x=>x.kind!=='finishing')?.id||''),
    finishingId:relationDefault('cookie','finishingId',state.cookies,state.fillings.filter(x=>x.kind==='finishing'),state.fillings.find(x=>x.kind==='finishing')?.id||''),
    packagingKitId:relationDefault('cookie','packagingKitId',state.cookies,state.packagingKits,state.packagingKits[0]?.id||''),
    fixed:fieldDefault('cookie','fixed',state.cookies,1.5),
    labor:fieldDefault('cookie','labor',state.cookies,0),
    markup:fieldDefault('cookie','markup',state.cookies,3),
    currentPrice:fieldDefault('cookie','currentPrice',state.cookies,0),
    platformFee:fieldDefault('cookie','platformFee',state.cookies,0.27)
  });
  if (type==='kit') state.kits.push({
    id,name:'Novo kit',qty:fieldDefault('kit','qty',state.kits,1),
    baseCookieId:relationDefault('kit','baseCookieId',state.kits,state.cookies,state.cookies[0]?.id||''),
    discount:fieldDefault('kit','discount',state.kits,0)
  });
  if (type==='packaging') state.packagings.push({
    id,name:'Nova embalagem',price:fieldDefault('packaging','price',state.packagings,0),
    packQty:fieldDefault('packaging','packQty',state.packagings,1),
    unit:fieldDefault('packaging','unit',state.packagings,'un'),note:''
  });
  if (type==='packagingKit') { state.packagingKits.push({
    id,name:'Novo kit de embalagem',note:'',components:[],freightEnabled:false,
    freightTotal:fieldDefault('packagingKit','freightTotal',state.packagingKits,10),
    freightCookieQty:fieldDefault('packagingKit','freightCookieQty',state.packagingKits,12)
  }); expandedPackagingKitCards.clear(); expandedPackagingKitCards.add(id); }
  const collections={ingredient:'ingredients',dough:'doughs',filling:'fillings',cookie:'cookies',kit:'kits',packaging:'packagings',packagingKit:'packagingKits'};
  pendingScrollTo={collection:collections[type],id};
  floatingMenuOpen=false;
  saveState(); render(); showToast('Novo cadastro criado com os últimos valores usados como padrão.');
}
function addComponent(type,id) {
  if(type==='packagingKit') {
    const kit=findById(state.packagingKits,id); if(!kit) return;
    if(!state.packagings.length) { showToast('Cadastre primeiro uma embalagem.'); return; }
    kit.components=kit.components||[];
    const previous=kit.components[kit.components.length-1];
    kit.components.push({
      id:makeId('pack-component'),
      packagingId:relationDefault('packagingComponent','packagingId',kit.components,state.packagings,previous?.packagingId||state.packagings[0].id),
      qty:lastUsed('packagingComponent','qty',previous?.qty??1)
    });
    saveState(); render(); return;
  }
  const list=type==='dough'?state.doughs:state.fillings;
  const recipe=findById(list,id); if(!recipe) return;
  if(!state.ingredients.length) { showToast('Cadastre primeiro um insumo.'); return; }
  const key=type==='dough'?'doughComponent':'fillingComponent';
  const previous=(recipe.components||[])[(recipe.components||[]).length-1];
  const componentId=makeId(type==='dough'?'dc':'fc');
  recipe.components=recipe.components||[];
  recipe.components.push({
    id:componentId,
    ingredientId:relationDefault(key,'ingredientId',recipe.components,state.ingredients,previous?.ingredientId||state.ingredients[0].id),
    qty:lastUsed(key,'qty',previous?.qty??0)
  });
  saveState(); render();
}
function removeComponent(type,id,subid) {
  if(type==='packagingKit') {
    const kit=findById(state.packagingKits,id); if(!kit) return;
    kit.components=(kit.components||[]).filter(c=>c.id!==subid);
    saveState(); render(); showToast('Embalagem removida da combinação.'); return;
  }
  const list=type==='dough'?state.doughs:state.fillings;
  const recipe=findById(list,id); if(!recipe) return;
  recipe.components=(recipe.components||[]).filter(c=>c.id!==subid);
  saveState(); render(); showToast('Ingrediente removido da composição.');
}
function updateField(el) {
  const entity=el.dataset.entity,id=el.dataset.id,field=el.dataset.field;
  if(!entity||!field) return;
  let val=el.type==='checkbox' ? el.checked : el.value;
  let kindChanged=false;
  if(el.type==='number') val=num(val);
  if(entity==='ingredient') {
    const obj=findById(state.ingredients,id);
    if(obj) {
      if(field==='unit' && obj.unit!==val && ((obj.unit==='g' && val==='kg') || (obj.unit==='kg' && val==='g'))) {
        const factor = val==='kg' ? 0.001 : 1000;
        obj.packQty = Number((num(obj.packQty) * factor).toFixed(6));
      }
      obj[field]=val;
      if(['price','packQty','unit'].includes(field)) rememberLastUsed('ingredient',field,val);
    }
  }
  else if(entity==='packaging') {
    const obj=findById(state.packagings,id);
    if(obj) { obj[field]=val; if(['price','packQty','unit'].includes(field)) rememberLastUsed('packaging',field,val); }
  }
  else if(entity==='packagingKit') {
    const obj=findById(state.packagingKits,id);
    if(obj) {
      if(field==='freightEnabled') obj[field]=Boolean(val);
      else if(field==='freightTotal') obj[field]=Math.max(0,num(val));
      else if(field==='freightCookieQty') obj[field]=Math.max(1,Math.floor(num(val)||12));
      else obj[field]=val;
      if(field==='freightTotal' || field==='freightCookieQty') rememberLastUsed('packagingKit',field,obj[field]);
    }
  }
  else if(entity==='packagingComponent') {
    const obj=findById(state.packagingKits,id); const comp=obj&&(obj.components||[]).find(c=>c.id===el.dataset.subid);
    if(comp) {
      comp[field]=field==='qty'?Math.max(0,num(val)):val;
      if(['qty','packagingId'].includes(field)) rememberLastUsed('packagingComponent',field,comp[field]);
    }
  }
  else if(entity==='dough') {
    const obj=findById(state.doughs,id);
    if(obj) { obj[field]=val; if(field==='yield') rememberLastUsed('dough','yield',val); }
  }
  else if(entity==='filling') {
    const obj=findById(state.fillings,id);
    if(obj) {
      if(field==='kind') {
        const nextKind=val==='finishing'?'finishing':'filling';
        if(obj.kind!==nextKind) {
          obj.kind=nextKind;
          if(nextKind==='finishing') state.cookies.forEach(cookie=>{if(cookie.fillingId===id)cookie.fillingId='';});
          else state.cookies.forEach(cookie=>{if(cookie.finishingId===id)cookie.finishingId='';});
          kindChanged=true;
        }
        rememberLastUsed('filling','kind',obj.kind);
      } else {
        obj[field]=val;
        if(field==='other') rememberLastUsed('filling','other',val);
      }
    }
  }
  else if(entity==='cookie') {
    const obj=findById(state.cookies,id);
    if(obj) {
      if(field==='platformFeePct') {
        obj.platformFee=Math.max(0,Math.min(.9999,num(val)/100));
        rememberLastUsed('cookie','platformFee',obj.platformFee);
      } else {
        obj[field]=val;
        if(['doughId','fillingId','finishingId','packagingKitId','fixed','labor','markup','currentPrice'].includes(field)) rememberLastUsed('cookie',field,val);
      }
    }
  }
  else if(entity==='kit') {
    const obj=findById(state.kits,id);
    if(obj) {
      if(field==='discountPct') {
        obj.discount=Math.max(0,Math.min(1,num(val)/100));
        rememberLastUsed('kit','discount',obj.discount);
      } else {
        obj[field]=val;
        if(['qty','baseCookieId'].includes(field)) rememberLastUsed('kit',field,val);
      }
    }
  }
  else if(entity==='doughComponent') {
    const obj=findById(state.doughs,id); const comp=obj&&(obj.components||[]).find(c=>c.id===el.dataset.subid);
    if(comp) {
      comp[field]=field==='qty'?Math.max(0,num(val)):val;
      if(['qty','ingredientId'].includes(field)) rememberLastUsed('doughComponent',field,comp[field]);
    }
  }
  else if(entity==='fillingComponent') {
    const obj=findById(state.fillings,id); const comp=obj&&(obj.components||[]).find(c=>c.id===el.dataset.subid);
    if(comp) {
      comp[field]=field==='qty'?Math.max(0,num(val)):val;
      if(['qty','ingredientId'].includes(field)) rememberLastUsed('fillingComponent',field,comp[field]);
    }
  }
  saveState();
  // Recalcula sem perder o foco/cursor no campo editado.
  const active = document.activeElement;
  render();
  if(active && active.dataset && active.dataset.entity) {
    const selector=`[data-entity="${CSS.escape(entity)}"][data-id="${CSS.escape(id)}"][data-field="${CSS.escape(field)}"]${el.dataset.subid?`[data-subid="${CSS.escape(el.dataset.subid)}"]`:''}`;
    const replacement=document.querySelector(selector);
    if(replacement) { replacement.focus({preventScroll:true}); try { replacement.setSelectionRange(replacement.value.length,replacement.value.length); } catch(_){} }
  }
  if(kindChanged) showToast('Tipo atualizado. Confira os sabores vinculados e selecione esta composição no campo correspondente.');
}
function exportBackup() {
  const blob=new Blob([JSON.stringify({app:'Cookie Pricer',version:1,exportedAt:new Date().toISOString(),data:state},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`cookie-pricer-backup-${new Date().toISOString().slice(0,10)}.json`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url); showToast('Backup exportado.');
}
function importBackup(file) {
  const reader=new FileReader();
  reader.onload=()=>{
    try {
      const parsed=JSON.parse(reader.result); const data=parsed.data||parsed;
      const required=['ingredients','doughs','fillings','cookies','kits'];
      if(!data||!required.every(k=>Array.isArray(data[k]))) throw new Error('O arquivo não parece ser um backup compatível.');
      showConfirm('Importar este backup?', 'Os dados atuais neste navegador serão substituídos pelos dados do arquivo selecionado. Exporte um backup atual antes de continuar.',()=>{
        state=normalizeState(data);
        saveState(); render(); showToast('Backup importado.');
      },'Substituir dados');
    } catch(err) { showToast(err.message||'Não foi possível importar esse arquivo.'); }
  };
  reader.onerror=()=>showToast('Falha ao ler o arquivo.'); reader.readAsText(file);
}
function handleAction(button) {
  const action=button.dataset.action,id=button.dataset.id,type=button.dataset.type;
  if(action==='go') setView(button.dataset.view);
  else if(action==='add') addRecord(type);
  else if(action==='toggle-add-menu') { floatingMenuOpen=!floatingMenuOpen; render(); }
  else if(action==='toggle-mobile-drawer') toggleMobileDrawer();
  else if(action==='close-mobile-drawer') closeMobileDrawer();
  else if(action==='toggle-card') { const cardId=id; if(expandedRecipeCards.has(cardId)) expandedRecipeCards.delete(cardId); else { expandedRecipeCards.clear(); expandedRecipeCards.add(cardId); } render(); }
  else if(action==='toggle-packaging-kit') { if(expandedPackagingKitCards.has(id)) expandedPackagingKitCards.delete(id); else { expandedPackagingKitCards.clear(); expandedPackagingKitCards.add(id); } render(); }
  else if(action==='move-item') moveItem(button.dataset.listKey,id,button.dataset.direction);
  else if(action==='duplicate') duplicateRecord(type,id);
  else if(action==='delete') deleteRecord(type,id);
  else if(action==='add-dough-component') addComponent('dough',id);
  else if(action==='add-filling-component') addComponent('filling',id);
  else if(action==='add-packaging-component') addComponent('packagingKit',id);
  else if(action==='remove-packaging-component') removeComponent('packagingKit',id,button.dataset.subid);
  else if(action==='remove-dough-component') removeComponent('dough',id,button.dataset.subid);
  else if(action==='remove-filling-component') removeComponent('filling',id,button.dataset.subid);
  else if(action==='export') exportBackup();
  else if(action==='import-trigger') document.getElementById('import-file').click();
  else if(action==='link-google') handleGoogleIdentityLink();
  else if(action==='signout') { if(supabaseClient) supabaseClient.auth.signOut({scope:'local'}); }
  else if(action==='reset') showConfirm('Restaurar dados de exemplo?', 'Isso substituirá os cadastros deste navegador pelos dados originais da planilha. Exporte um backup antes se quiser preservar suas alterações.',()=>{state=clone(DEFAULT_STATE);saveState();render();showToast('Dados de exemplo restaurados.');},'Restaurar exemplos');
  else if(action==='cancel-confirm') { const modal=document.getElementById('confirm-modal'); if(modal) modal.remove(); pendingConfirm=null; }
  else if(action==='confirm') { const modal=document.getElementById('confirm-modal'); if(modal) modal.remove(); const cb=pendingConfirm; pendingConfirm=null; if(cb) cb(); }
}
function hasGoogleIdentity(user) {
  return Array.isArray(user?.identities) && user.identities.some(identity => identity?.provider === 'google');
}
function updateGoogleIdentityControl(user) {
  const linked = hasGoogleIdentity(user);
  const buttons = [document.getElementById('link-google-button'),document.getElementById('mobile-link-google-button'),document.getElementById('mobile-header-link-google-button')].filter(Boolean);
  const statuses = [document.getElementById('google-linked-status'),document.getElementById('mobile-google-linked-status'),document.getElementById('mobile-header-google-status')].filter(Boolean);
  buttons.forEach(button=>{button.hidden=linked;button.disabled=false;button.textContent='Vincular Google';});
  statuses.forEach(status=>status.hidden=!linked);
}
async function handleGoogleIdentityLink() {
  if (!supabaseClient) {
    showToast('A conexão com o serviço de autenticação não está disponível. Atualize a página.');
    return;
  }
  const { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();
  if (sessionError) {
    showToast(authErrorMessage(sessionError));
    return;
  }
  const sessionUser = sessionData?.session?.user;
  if (!sessionUser) {
    showToast('Entre primeiro com seu e-mail e senha para vincular o Google.');
    return;
  }
  if (hasGoogleIdentity(sessionUser)) {
    updateGoogleIdentityControl(sessionUser);
    showToast('Sua conta Google já está vinculada.');
    return;
  }
  const buttons = [document.getElementById('link-google-button'),document.getElementById('mobile-link-google-button'),document.getElementById('mobile-header-link-google-button')].filter(Boolean);
  buttons.forEach(button=>{button.disabled=true;button.textContent='Abrindo Google…';});
  try {
    sessionStorage.setItem(GOOGLE_LINK_PENDING_KEY, '1');
    const { error } = await supabaseClient.auth.linkIdentity({
      provider: 'google',
      options: {
        redirectTo: APP_REDIRECT_URL,
        queryParams: { prompt: 'select_account' }
      }
    });
    if (error) {
      sessionStorage.removeItem(GOOGLE_LINK_PENDING_KEY);
      buttons.forEach(button=>{button.disabled=false;button.textContent='Vincular Google';});
      showToast(authErrorMessage(error));
    }
  } catch (error) {
    sessionStorage.removeItem(GOOGLE_LINK_PENDING_KEY);
    buttons.forEach(button=>{button.disabled=false;button.textContent='Vincular Google';});
    showToast(authErrorMessage(error));
  }
}
function setAppVisible(user) {
  const authRoot = document.getElementById('auth-root');
  const appRoot = document.getElementById('app-root');
  if (authRoot) authRoot.hidden = true;
  if (appRoot) appRoot.hidden = false;
  const account = document.getElementById('account-email');
  const mobileAccount = document.getElementById('mobile-account-email');
  if (account) account.textContent = user?.email || '';
  if (mobileAccount) mobileAccount.textContent = user?.email || '';
  updateGoogleIdentityControl(user);
  render();
  if (hasGoogleIdentity(user)) {
    try {
      if (sessionStorage.getItem(GOOGLE_LINK_PENDING_KEY) === '1') {
        sessionStorage.removeItem(GOOGLE_LINK_PENDING_KEY);
        setTimeout(() => showToast('Conta Google vinculada com sucesso. Agora você poderá entrar pelos dois métodos.'), 250);
      }
    } catch (_) {}
  }
}
function summarizeData(snapshot) {
  const data = snapshot || {};
  return [
    `${(data.ingredients||[]).length} insumos`,
    `${(data.doughs||[]).length} massas`,
    `${(data.fillings||[]).length} composições`,
    `${(data.cookies||[]).length} sabores`,
    `${(data.packagings||[]).length} embalagens`
  ].join(' · ');
}
function renderAuthView(view='login', message='', messageType='info') {
  const authRoot = document.getElementById('auth-root');
  const appRoot = document.getElementById('app-root');
  if (!authRoot || !appRoot) return;
  appRoot.hidden = true;
  authRoot.hidden = false;
  let content = '';
  const notice = message ? `<div class="auth-notice ${messageType}">${esc(message)}</div>` : '';
  if (view === 'loading') {
    content = `<div class="auth-card auth-loading"><div class="auth-spinner"></div><h1>Conectando ao Cookie Pricer</h1><p>Verificando seu acesso e buscando seus dados na nuvem…</p></div>`;
  } else if (view === 'login') {
    content = `<div class="auth-card">
      <div class="auth-brand"><div class="auth-brand-mark" aria-hidden="true">${mi('cookie')}</div><div><strong>Cookie Pricer</strong><span>Ficha técnica e precificação</span></div></div>
      <div class="auth-eyebrow">ACESSO PRIVADO</div><h1>Bem-vinda de volta</h1><p class="auth-description">Entre para acessar suas receitas, custos e preços em qualquer dispositivo.</p>
      ${notice}
      <form id="login-form" class="auth-form">
        <label for="login-email">E-mail</label><input id="login-email" name="email" type="email" autocomplete="username" placeholder="seu@email.com" required>
        <label for="login-password">Senha</label><input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Sua senha" required>
        <button class="auth-primary" type="submit">Entrar</button>
      </form>
      <div class="auth-separator"><span>ou</span></div>
      <button class="auth-google" type="button" data-auth-action="google"><span class="google-g">G</span> Continuar com Google</button>
      <p class="auth-footnote">Primeiro acesso com Google? Entre inicialmente com e-mail e senha e, dentro da calculadora, use “Vincular Google”. Depois disso, poderá entrar diretamente pelo Google.</p>
      <button class="auth-link" type="button" data-auth-action="forgot-view">Primeiro acesso ou esqueci minha senha</button>
      <p class="auth-footnote">Este é um sistema privado. Novas contas não podem ser criadas pela página de login.</p>
    </div>`;
  } else if (view === 'forgot') {
    content = `<div class="auth-card">
      <div class="auth-brand"><div class="auth-brand-mark" aria-hidden="true">${mi('cookie')}</div><div><strong>Cookie Pricer</strong><span>Recuperação de acesso</span></div></div>
      <div class="auth-eyebrow">PRIMEIRO ACESSO OU RECUPERAÇÃO</div><h1>Definir ou recuperar senha</h1><p class="auth-description">Informe o e-mail da sua conta. Enviaremos um link seguro para você criar uma senha.</p>
      ${notice}
      <form id="recovery-form" class="auth-form">
        <label for="recovery-email">E-mail</label><input id="recovery-email" name="email" type="email" autocomplete="email" placeholder="seu@email.com" required>
        <button class="auth-primary" type="submit">Enviar link</button>
      </form>
      <button class="auth-link" type="button" data-auth-action="back-login">Voltar ao login</button>
    </div>`;
  } else if (view === 'set-password') {
    content = `<div class="auth-card">
      <div class="auth-brand"><div class="auth-brand-mark" aria-hidden="true">${mi('cookie')}</div><div><strong>Cookie Pricer</strong><span>Configuração da conta</span></div></div>
      <div class="auth-eyebrow">PROTEJA SUA CONTA</div><h1>Crie sua senha</h1><p class="auth-description">Escolha uma senha com pelo menos 8 caracteres. Ela será usada no acesso por e-mail.</p>
      ${notice}
      <form id="set-password-form" class="auth-form">
        <label for="new-password">Nova senha</label><input id="new-password" name="password" type="password" autocomplete="new-password" minlength="8" required>
        <label for="confirm-password">Confirme a senha</label><input id="confirm-password" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" required>
        <button class="auth-primary" type="submit">Salvar senha</button>
      </form>
    </div>`;
  } else if (view === 'migration') {
    const snapshot = pendingLocalData || state || {};
    content = `<div class="auth-card">
      <div class="auth-brand"><div class="auth-brand-mark" aria-hidden="true">${mi('cookie')}</div><div><strong>Cookie Pricer</strong><span>Primeira sincronização</span></div></div>
      <div class="auth-eyebrow">MIGRAÇÃO DOS SEUS CADASTROS</div><h1>Encontramos seus dados neste navegador</h1><p class="auth-description">Vamos transferir seus cadastros atuais para sua conta. A cópia local será mantida como proteção.</p>
      <div class="auth-data-summary">${esc(summarizeData(snapshot))}</div>${notice}
      <button class="auth-primary" type="button" data-auth-action="migrate-local">Transferir meus dados para a nuvem</button>
      <button class="auth-secondary" type="button" data-auth-action="start-examples">Começar com dados de exemplo</button>
      <p class="auth-footnote">A transferência não altera receitas, ingredientes nem cálculos.</p>
    </div>`;
  } else if (view === 'conflict') {
    content = `<div class="auth-card">
      <div class="auth-brand"><div class="auth-brand-mark" aria-hidden="true">${mi('cookie')}</div><div><strong>Cookie Pricer</strong><span>Conferência de sincronização</span></div></div>
      <div class="auth-eyebrow">DUAS VERSÕES ENCONTRADAS</div><h1>Qual versão deseja manter?</h1><p class="auth-description">Encontramos alterações neste navegador e dados já salvos na nuvem. Escolha qual conjunto será a versão principal.</p>
      <div class="auth-choice-grid"><div><strong>Neste dispositivo</strong><span>${esc(summarizeData(pendingLocalData))}</span></div><div><strong>Na nuvem</strong><span>${esc(summarizeData(pendingCloudData))}</span></div></div>
      ${notice}
      <button class="auth-primary" type="button" data-auth-action="keep-local">Enviar dados deste dispositivo para a nuvem</button>
      <button class="auth-secondary" type="button" data-auth-action="keep-cloud">Usar os dados que já estão na nuvem</button>
      <p class="auth-footnote">Nenhuma das versões será apagada antes da sua escolha.</p>
    </div>`;
  } else if (view === 'connection-error') {
    content = `<div class="auth-card">
      <div class="auth-brand"><div class="auth-brand-mark" aria-hidden="true">${mi('cookie')}</div><div><strong>Cookie Pricer</strong><span>Conexão segura</span></div></div>
      <div class="auth-eyebrow">NÃO FOI POSSÍVEL CARREGAR OS DADOS</div><h1>Vamos tentar novamente</h1><p class="auth-description">Sua conta foi autenticada, mas não conseguimos consultar a tabela na nuvem. Seus dados locais não foram substituídos.</p>
      ${notice}<button class="auth-primary" type="button" data-auth-action="retry-data">Tentar novamente</button>
      <button class="auth-link" type="button" data-auth-action="signout">Sair da conta</button>
    </div>`;
  }
  authRoot.innerHTML = `<main class="auth-stage"><div class="auth-stage-glow"></div>${content}<div class="auth-copyright">Cookie Pricer · Acesso privado</div></main>`;
}
function authErrorMessage(error) {
  const msg = String(error?.message || error || 'Não foi possível concluir a operação.');
  if (/invalid login credentials/i.test(msg)) return 'E-mail ou senha incorretos. Se este é seu primeiro acesso, use “Primeiro acesso ou esqueci minha senha”.';
  if (/email not confirmed/i.test(msg)) return 'Confirme seu e-mail antes de entrar. Verifique sua caixa de entrada.';
  if (/identity_already_exists|identity already exists/i.test(msg)) return 'Esta conta Google já está vinculada a outro usuário do Supabase. Não foi criada uma segunda conta no Cookie Pricer.';
  if (/manual.*link.*disabled|linking.*disabled/i.test(msg)) return 'O vínculo manual está desativado no Supabase. Ative “Allow manual linking” e tente novamente.';
  if (/signup is disabled|signups not allowed|user not allowed/i.test(msg)) return 'Esta conta não está autorizada neste projeto. Confira se está usando o mesmo e-mail cadastrado no Supabase.';
  if (/network|fetch/i.test(msg)) return 'Falha de conexão. Confira sua internet e tente novamente.';
  return msg;
}
function localDataSummaryExists() { return !!readLocalSavedState(); }
async function handleLoginSubmit(form) {
  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true; button.textContent = 'Entrando…';
  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) renderAuthView('login', authErrorMessage(error), 'error');
}
async function handleGoogleLogin() {
  const button = document.querySelector('[data-auth-action="google"]');
  if (button) { button.disabled = true; button.textContent = 'Abrindo Google…'; }
  const { error } = await supabaseClient.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: APP_REDIRECT_URL, queryParams: { prompt: 'select_account' } }
  });
  if (error) renderAuthView('login', authErrorMessage(error), 'error');
}
async function handleRecoverySubmit(form) {
  const email = form.elements.email.value.trim();
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true; button.textContent = 'Enviando…';
  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: APP_REDIRECT_URL });
  if (error) renderAuthView('forgot', authErrorMessage(error), 'error');
  else renderAuthView('forgot', 'Se o endereço estiver cadastrado, você receberá um link para definir ou recuperar sua senha. Confira também o spam.', 'success');
}
async function handleSetPasswordSubmit(form) {
  const password = form.elements.password.value;
  const confirmation = form.elements.confirmPassword.value;
  if (password.length < 8) return renderAuthView('set-password', 'A senha precisa ter pelo menos 8 caracteres.', 'error');
  if (password !== confirmation) return renderAuthView('set-password', 'As senhas não coincidem. Digite novamente.', 'error');
  if (!currentAuthUser) return renderAuthView('login', 'A sessão de configuração expirou. Solicite um novo link de primeiro acesso.', 'error');
  passwordSetupInProgress = true;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true; button.textContent = 'Salvando…';
  const { error } = await supabaseClient.auth.updateUser({ password });
  passwordSetupInProgress = false;
  if (error) return renderAuthView('set-password', authErrorMessage(error), 'error');
  authReturnType = '';
  window.history.replaceState({}, document.title, `${window.location.pathname}${window.location.search}`);
  showAuthToastMessage = 'Senha definida com sucesso.';
  await activateAuthenticatedUser(currentAuthUser, true);
}
let showAuthToastMessage = '';
function getLocalStateOrNull() { return readLocalSavedState(); }
function persistSyncedSnapshot(snapshot, user, updatedAt) {
  state = normalizeState(snapshot);
  writeLocalState(state);
  writeSyncMeta({ userId: user.id, pending: false, localUpdatedAt: new Date().toISOString(), lastSyncedAt: new Date().toISOString(), cloudUpdatedAt: updatedAt || null });
  cloudSyncReady = true;
  authUser = user;
  setAppVisible(user);
  setSaveStatus('Sincronizado na nuvem', 'saved');
  startCloudPolling();
  if (showAuthToastMessage) { showToast(showAuthToastMessage); showAuthToastMessage = ''; }
}
async function writeSnapshotToCloud(snapshot, user, expectedUpdatedAt=null) {
  const { data, error } = await supabaseClient.rpc('cookie_pricer_save', {
    p_data: normalizeState(snapshot),
    p_expected_updated_at: expectedUpdatedAt || null
  });
  if (error) throw error;
  return data || null;
}
function isCloudConflict(error) {
  return /COOKIE_PRICER_CONFLICT|could not serialize access|duplicate key/i.test(String(error?.message || error || ''));
}
async function showLatestCloudConflict(localSnapshot, user, message='A nuvem recebeu uma alteração mais recente em outro dispositivo.') {
  const { data: latest, error } = await supabaseClient.from(SUPABASE_TABLE)
    .select('data, updated_at').eq('user_id', user.id).maybeSingle();
  if (error || !latest) {
    renderAuthView('connection-error', authErrorMessage(error || 'Não foi possível ler a versão mais recente da nuvem.'), 'error');
    return;
  }
  pendingLocalData = normalizeState(localSnapshot);
  pendingCloudData = normalizeState(latest.data);
  pendingCloudUpdatedAt = latest.updated_at;
  cloudSyncReady = false;
  renderAuthView('conflict', message, 'warning');
}
async function initializeUserData(user, forceRetry=false) {
  authUser = user;
  const { data: cloudRow, error } = await supabaseClient.from(SUPABASE_TABLE)
    .select('data, updated_at').eq('user_id', user.id).maybeSingle();
  if (error) {
    state = getLocalStateOrNull() || normalizeState(DEFAULT_STATE);
    cloudSyncReady = false;
    renderAuthView('connection-error', authErrorMessage(error), 'error');
    return;
  }
  const local = getLocalStateOrNull();
  const meta = readSyncMeta();
  if (cloudRow) {
    if (local && meta?.pending && meta.userId === user.id) {
      if (meta.cloudUpdatedAt && meta.cloudUpdatedAt === cloudRow.updated_at) {
        state = local;
        cloudSyncReady = true;
        await syncCurrentStateToCloud();
        if (cloudSyncReady) setAppVisible(user);
        return;
      }
      pendingLocalData = local;
      pendingCloudData = normalizeState(cloudRow.data);
      pendingCloudUpdatedAt = cloudRow.updated_at;
      cloudSyncReady = false;
      renderAuthView('conflict');
      return;
    }
    if (local && (!meta || meta.userId !== user.id) && JSON.stringify(local) !== JSON.stringify(normalizeState(cloudRow.data))) {
      pendingLocalData = local;
      pendingCloudData = normalizeState(cloudRow.data);
      pendingCloudUpdatedAt = cloudRow.updated_at;
      cloudSyncReady = false;
      renderAuthView('conflict', 'Este navegador já tem cadastros locais e a conta também possui dados na nuvem.', 'info');
      return;
    }
    pendingLocalData = null; pendingCloudData = null; pendingCloudUpdatedAt = null;
    persistSyncedSnapshot(cloudRow.data, user, cloudRow.updated_at);
    return;
  }
  if (local) {
    pendingLocalData = local;
    pendingCloudData = null;
    pendingCloudUpdatedAt = null;
    state = local;
    cloudSyncReady = false;
    renderAuthView('migration');
    return;
  }
  const initial = normalizeState(DEFAULT_STATE);
  try {
    const updatedAt = await writeSnapshotToCloud(initial, user);
    persistSyncedSnapshot(initial, user, updatedAt);
    showToast('Conta conectada. Os dados de exemplo foram preparados.');
  } catch (writeError) {
    state = initial; cloudSyncReady = false;
    renderAuthView('connection-error', authErrorMessage(writeError), 'error');
  }
}
async function activateAuthenticatedUser(user, forceRetry=false) {
  if (!user) return;
  currentAuthUser = user;
  if (passwordSetupInProgress) return;
  if (authReturnType === 'invite' || authReturnType === 'recovery') {
    renderAuthView('set-password');
    return;
  }
  if (activatingUserId === user.id && activationPromise) return activationPromise;
  const authRoot = document.getElementById('auth-root');
  if (authUser?.id === user.id && cloudSyncReady && authRoot?.hidden) return;
  activatingUserId = user.id;
  activationPromise = initializeUserData(user, forceRetry);
  try { await activationPromise; }
  finally { activatingUserId = null; activationPromise = null; }
}
function startCloudPolling() {
  if (cloudPollTimer) clearInterval(cloudPollTimer);
  cloudPollTimer = setInterval(async () => {
    if (!authUser || !cloudSyncReady || !navigator.onLine || document.visibilityState !== 'visible' || cloudSaveInProgress) return;
    const meta = readSyncMeta() || {};
    const { data: row, error } = await supabaseClient.from(SUPABASE_TABLE)
      .select('data, updated_at').eq('user_id', authUser.id).maybeSingle();
    if (error || !row || row.updated_at === meta.cloudUpdatedAt) return;
    if (meta.pending) {
      pendingLocalData = clone(state);
      pendingCloudData = normalizeState(row.data);
      pendingCloudUpdatedAt = row.updated_at;
      cloudSyncReady = false;
      renderAuthView('conflict', 'Outro dispositivo salvou alterações enquanto este navegador tinha mudanças pendentes.', 'warning');
      return;
    }
    persistSyncedSnapshot(row.data, authUser, row.updated_at);
    showToast('Dados atualizados a partir de outro dispositivo.');
  }, 20000);
}
function scheduleCloudSave() {
  if (!authUser || !cloudSyncReady) return;
  if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(() => { cloudSaveTimer = null; syncCurrentStateToCloud(); }, 700);
}
async function syncCurrentStateToCloud() {
  if (!authUser || !cloudSyncReady || !state || !supabaseClient) return;
  if (cloudSaveInProgress) { cloudSaveRequested = true; return; }
  cloudSaveInProgress = true;
  try {
    do {
      cloudSaveRequested = false;
      const snapshot = clone(state);
      setSaveStatus('Sincronizando na nuvem…', 'syncing');
      const meta = readSyncMeta() || {};
      const expectedUpdatedAt = meta.cloudUpdatedAt || null;
      let updatedAt;
      try {
        // A funcao SQL compara e grava em uma unica transacao para evitar sobrescrita silenciosa entre dispositivos.
        updatedAt = await writeSnapshotToCloud(snapshot, authUser, expectedUpdatedAt);
      } catch (error) {
        if (isCloudConflict(error)) {
          await showLatestCloudConflict(snapshot, authUser);
          return;
        }
        throw error;
      }
      writeSyncMeta({ userId: authUser.id, pending: false, localUpdatedAt: new Date().toISOString(), lastSyncedAt: new Date().toISOString(), cloudUpdatedAt: updatedAt });
      setSaveStatus('Sincronizado na nuvem', 'saved');
    } while (cloudSaveRequested);
  } catch (error) {
    const meta = readSyncMeta() || {};
    writeSyncMeta({ ...meta, userId: authUser.id, pending: true, localUpdatedAt: new Date().toISOString() });
    setSaveStatus('Não sincronizado · dados locais preservados', 'error');
    showToast('Não foi possível sincronizar. Seus dados continuam salvos neste dispositivo.');
  } finally {
    cloudSaveInProgress = false;
  }
}
async function chooseLocalMigration() {
  if (!authUser || !pendingLocalData) return;
  const button = document.querySelector('[data-auth-action="migrate-local"], [data-auth-action="keep-local"]');
  if (button) { button.disabled = true; button.textContent = 'Transferindo…'; }
  const snapshot = normalizeState(pendingLocalData);
  try {
    const updatedAt = await writeSnapshotToCloud(snapshot, authUser, pendingCloudUpdatedAt || null);
    pendingLocalData = null; pendingCloudData = null; pendingCloudUpdatedAt = null;
    persistSyncedSnapshot(snapshot, authUser, updatedAt);
    showToast('Seus cadastros foram transferidos para a nuvem.');
  } catch (error) {
    if (isCloudConflict(error)) await showLatestCloudConflict(snapshot, authUser, 'Os dados da nuvem mudaram enquanto você escolhia. Confira novamente antes de substituir.');
    else renderAuthView('migration', `Não foi possível transferir agora: ${authErrorMessage(error)}`, 'error');
  }
}
async function chooseCloudVersion() {
  if (!authUser || !pendingCloudData) return;
  if (pendingLocalData) {
    try { localStorage.setItem(`${STORAGE_KEY}:before-cloud-choice`, JSON.stringify(pendingLocalData)); } catch (_) {}
  }
  const snapshot = pendingCloudData;
  const updatedAt = pendingCloudUpdatedAt;
  pendingLocalData = null; pendingCloudData = null; pendingCloudUpdatedAt = null;
  persistSyncedSnapshot(snapshot, authUser, updatedAt);
  showToast('Dados da nuvem carregados neste dispositivo.');
}
async function chooseExampleData() {
  if (!authUser) return;
  const snapshot = normalizeState(DEFAULT_STATE);
  try {
    const updatedAt = await writeSnapshotToCloud(snapshot, authUser);
    pendingLocalData = null;
    persistSyncedSnapshot(snapshot, authUser, updatedAt);
    showToast('Dados de exemplo preparados. Seus cadastros locais antigos foram mantidos na cópia deste navegador até a confirmação da substituição.');
  } catch (error) { renderAuthView('migration', authErrorMessage(error), 'error'); }
}
async function handleAuthAction(action) {
  if (action === 'google') await handleGoogleLogin();
  else if (action === 'forgot-view') renderAuthView('forgot');
  else if (action === 'back-login') renderAuthView('login');
  else if (action === 'migrate-local' || action === 'keep-local') await chooseLocalMigration();
  else if (action === 'keep-cloud') await chooseCloudVersion();
  else if (action === 'start-examples') {
    if (pendingLocalData) {
      localStorage.setItem(`${STORAGE_KEY}:before-example-reset`, JSON.stringify(pendingLocalData));
    }
    await chooseExampleData();
  }
  else if (action === 'retry-data') {
    const user = currentAuthUser || authUser;
    if (user) await activateAuthenticatedUser(user, true);
  }
  else if (action === 'signout') {
    if (supabaseClient) await supabaseClient.auth.signOut({ scope: 'local' });
  }
}
function handleAuthSignedOut() {
  closeMobileDrawer();
  authUser = null; currentAuthUser = null; cloudSyncReady = false; state = null;
  if (cloudSaveTimer) { clearTimeout(cloudSaveTimer); cloudSaveTimer = null; }
  if (cloudPollTimer) { clearInterval(cloudPollTimer); cloudPollTimer = null; }
  renderAuthView('login', 'Você saiu da sua conta.', 'success');
}
let currentAuthUser = null;
async function initializeSupabaseAuth() {
  renderAuthView('loading');
  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    renderAuthView('login', 'Não foi possível carregar a biblioteca de conexão. Atualize a página e tente novamente.', 'error');
    return;
  }
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
  });
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') { setTimeout(handleAuthSignedOut, 0); return; }
    if (event === 'PASSWORD_RECOVERY') {
      currentAuthUser = session?.user || currentAuthUser;
      authReturnType = 'recovery';
      setTimeout(() => renderAuthView('set-password'), 0);
      return;
    }
    if (session?.user && !passwordSetupInProgress) setTimeout(() => activateAuthenticatedUser(session.user), 0);
  });
  const { data, error } = await supabaseClient.auth.getSession();
  if (error) { renderAuthView('login', authErrorMessage(error), 'error'); return; }
  if (data?.session?.user) {
    currentAuthUser = data.session.user;
    if (authReturnType === 'invite' || authReturnType === 'recovery') renderAuthView('set-password');
    else await activateAuthenticatedUser(data.session.user);
  } else {
    renderAuthView('login');
  }
}
function initAppUI() {
  document.querySelectorAll('.stitch-nav-item[data-view]').forEach(item=>item.addEventListener('click',event=>{event.preventDefault();setView(item.dataset.view);}));
  document.addEventListener('keydown',event=>{if(event.key==='Escape') closeMobileDrawer();});
  document.body.addEventListener('click',event=>{
    const authButton = event.target.closest('[data-auth-action]');
    if (authButton) { handleAuthAction(authButton.dataset.authAction); return; }
    const button=event.target.closest('[data-action]'); if(button) { if (button.tagName === 'A') event.preventDefault(); handleAction(button); }
  });
  document.body.addEventListener('submit',event=>{
    const form=event.target;
    if (form.id === 'login-form') { event.preventDefault(); handleLoginSubmit(form); }
    else if (form.id === 'recovery-form') { event.preventDefault(); handleRecoverySubmit(form); }
    else if (form.id === 'set-password-form') { event.preventDefault(); handleSetPasswordSubmit(form); }
  });
  document.body.addEventListener('input',event=>{
    const target=event.target;
    if(target.matches('[data-search-list]')) {
      updateLiveSearch(target.dataset.searchList,target.value);
    }
  });
  document.body.addEventListener('search',event=>{
    const target=event.target;
    if(target.matches('[data-search-list]')) updateLiveSearch(target.dataset.searchList,target.value);
  });
  document.body.addEventListener('change',event=>{
    const target=event.target;
    if(target.matches('[data-sort-list-select]')) {
      state.sortOrders=state.sortOrders||{}; state.sortOrders[target.dataset.sortListSelect]=target.value; saveState(); render(); return;
    }
    if(target.matches('[data-entity][data-field]')) updateField(target);
  });
  let draggedSortItem=null;
  document.body.addEventListener('dragstart',event=>{
    const handle=event.target.closest('[data-sort-handle]'); if(!handle) { event.preventDefault(); return; }
    const item=handle.closest('[data-sort-item]'); if(!item) { event.preventDefault(); return; }
    draggedSortItem={collection:item.dataset.sortList,id:item.dataset.sortItem};
    item.classList.add('is-dragging');
    if(event.dataTransfer) { event.dataTransfer.effectAllowed='move'; event.dataTransfer.setData('text/plain',item.dataset.sortItem); }
  });
  document.body.addEventListener('dragover',event=>{
    const target=event.target.closest('[data-sort-item]');
    if(!draggedSortItem || !target || target.dataset.sortList!==draggedSortItem.collection) return;
    event.preventDefault(); target.classList.add('drop-target');
  });
  document.body.addEventListener('dragleave',event=>{ const target=event.target.closest('[data-sort-item]'); if(target) target.classList.remove('drop-target'); });
  document.body.addEventListener('drop',event=>{
    const target=event.target.closest('[data-sort-item]'); if(!draggedSortItem || !target || target.dataset.sortList!==draggedSortItem.collection) return;
    event.preventDefault(); moveItem(draggedSortItem.collection,draggedSortItem.id,target.dataset.sortItem); draggedSortItem=null;
  });
  document.body.addEventListener('dragend',()=>{ draggedSortItem=null; document.querySelectorAll('.is-dragging,.drop-target').forEach(el=>el.classList.remove('is-dragging','drop-target')); });
  document.getElementById('import-file').addEventListener('change',event=>{
    const file=event.target.files&&event.target.files[0]; if(file) importBackup(file); event.target.value='';
  });
}
function init() {
  initAppUI();
  initializeSupabaseAuth();
  window.addEventListener('online', () => {
    if (authUser && cloudSyncReady) syncCurrentStateToCloud();
    else if (currentAuthUser && !cloudSyncReady) activateAuthenticatedUser(currentAuthUser, true);
  });
}
if (typeof document !== 'undefined') init();
if (typeof module !== 'undefined' && module.exports) module.exports={DEFAULT_STATE,unitCost,unitCostText,baseUnit,packagingUnitCost,packagingKitStats,doughStats,fillingStats,cookieStats,kitStats,normalizeState,clone,renderIngredients,renderIngredientsMobile,renderDoughs,renderFillings,renderPackaging,renderCookies,renderPrices,renderHome,sortedRecords,sortValue,moveItem,updateField,searchRecords,normalizeSearchText,cookieStats,setStateForTest:value=>{state=normalizeState(value);},getStateForTest:()=>state};
