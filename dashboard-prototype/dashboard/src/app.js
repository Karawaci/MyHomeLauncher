'use strict'
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)], copy=structuredClone
const phone=$('#phone'),over=$('#overlay'),main=$('main'),foot=$('footer'),dots=$('#dots')
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const I=n=>icons[n]||icons.layers, cap=s=>s[0].toUpperCase()+s.slice(1).replaceAll('_',' ')
const uid=()=>Math.random().toString(36).slice(2), join=(a,f)=>a.map(f).join('')
let seq=0, callbacks=new Map()
function hook(fn,type='click'){
 const id=++seq;callbacks.set(id,fn)
 return ' data-'+type+'="'+id+'"'
}
for(const type of ['click','change','input','hold'])phone.addEventListener(type,ev=>{
 const t=ev.target.closest('[data-'+type+']')
 if(t&&!t.disabled)callbacks.get(+t.dataset[type])?.(t,ev)
})
function mounted(){queueMicrotask(()=>{
 const keep=new Set(all('[data-click],[data-change],[data-input],[data-hold]').flatMap(el=>Object.values(el.dataset).map(Number)))
 for(const id of callbacks.keys())if(!keep.has(id))callbacks.delete(id)
})}
const b=(html,fn,cls='',attrs='')=>'<button type=button class="'+cls+'" '+attrs+hook(fn)+'>'+html+'</button>'
const icon=(n,label,fn,attrs='')=>b(I(n),fn,'side','aria-label="'+e(label)+'" '+attrs)
const row=(l,r)=>'<div class=row>'+l+r+'</div>',group=h=>'<div class=group>'+h+'</div>',small=s=>'<small>'+e(s)+'</small>',h=s=>'<h4>'+e(s)+'</h4>'
const link=(n,name,fn,sub='')=>b(I(n)+'<span class=grow>'+'<span>'+e(name)+'</span>'+small(sub)+'</span>'+I('chevron-right'),fn,'line')
const line=(name,v)=>'<label class=line>'+e(name)+v+'</label>'
const toggle=(l,v,f)=>line(l,'<input type=checkbox '+(v?'checked':'')+hook(t=>f(t.checked),'change')+'>')
const select=(l,v,opt,f,id='')=>line(l,'<select id="'+id+'"'+hook(t=>f(t.value),'change')+'>'+join(opt,s=>'<option value="'+e(s)+'" '+(s===v?'selected':'')+'>'+e(cap(s))+'</option>')+'</select>')
const range=(l,v,min,max,f)=>line(l,'<output>'+v+'</output><input type=range min='+min+' max='+max+' value='+v+hook(t=>{t.previousElementSibling.value=t.value;f(+t.value)},'input')+'>')
const field=(v,f)=>'<input type=text maxlength=60 value="'+e(v)+'"'+hook(t=>f(t.value),'input')+'>'
const tabs=(a,v,fn)=>'<div class=strip>'+join(a,k=>b(e(k),()=>fn(k),'tab '+(v===k?'on':'')))+'</div>'
let timer,returnTo=null
function toast(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2500)}
function close(){over.classList.remove("settings");over.innerHTML='';returnTo=null;mounted()}
function sheet(name,html,done,label='Save',prev=null,full=false){
 full=full||over.classList.contains("settings")
 returnTo=prev||close
 over.innerHTML='<article role=dialog aria-modal=true aria-label="'+e(name)+'" class="'+(full?'full':'')+'"><div class="row bar">'+(prev?icon('arrow-left','Back',prev):'')+'<h2 class=grow>'+e(name)+'</h2>'+icon('x','Close',close)+'</div><div class=scroll>'+html+'</div>'+(done?'<div class=actions>'+b('Cancel',close,'cancel')+b(label,done,'save')+'</div>':'')+'</article>'
 mounted()
}
over.onclick=ev=>{if(ev.target===over)close()}
const names={briefing:'Daily brief',weather:'Weather',calendar:'Calendar',notes:'Notes',notifications:'Notifications',tasks:'Tasks',media:'Media',home:'Home Assistant',travel:'Travel',custom:'Custom card'}
const symbols=['sparkles','cloud-sun','calendar-days','sticky-note','bell','list-checks','music','house','navigation','code']
const types=Object.keys(names),symbol=k=>symbols[types.indexOf(k)]
const formats=Object.fromEntries(config.cards.map(c=>[c.id,c.formats]))
for(const t of types.slice(5))formats[t]=['standard','compact']
const fresh=k=>({id:uid(),type:k,format:config.cards.find(c=>c.id===k)?.default_format||'standard',size:'Standard',unit:'C',text:'My custom card'})
const page=name=>({id:uid(),name,cards:[],Home:{},Away:{},visibility:'Always'})
const apps={phone:'Phone','message-circle':'Messages',globe:'Browser',camera:'Camera','map-pin':'Maps',mail:'Mail',image:'Gallery',notebook:'Notes',headphones:'Music','calendar-days':'Calendar',clock:'Clock',folder:'Essentials'}
const themes={default:['Lagoon','#102226','#9debd4'],pharos:['Ouranios Pharos','#0d1d1e','#f3ae51'],cloud:['Cloud Atelier','#0c151d','#85caff']}
const news=[['WhatsApp','Maya confirmed lunch.'],['Gmail','The project notes are ready.'],['Delivery','Your parcel is on its way.']]
const agenda=[['10:00','Project review'],['13:30','Lunch with Maya'],['16:00','Dentist']]
const initial={version:2,pages:[{...page('Primary'),cards:types.slice(0,5).map(fresh)}],presence:'Home',name:'Alex',apps:Object.keys(apps).slice(0,5),folder:['clock','mail','image'],count:5,height:64,icon:41,radius:20,theme:'default',crops:{},image:0,imports:{},notes:['Shopping · Coffee, oats and pears','Weekend · Book train tickets'],muted:[],tasks:['Send project proposal','Buy groceries'],hidden:[],history:[]}
const key='myhome.preview.v2'
let s=copy(initial)
try{const old=JSON.parse(localStorage.getItem(key));if(old?.version===2&&old.pages?.length)s=old}catch{}
let active=s.primary||s.pages[0].id,edit=null,ctx='Default',preview=false,undo=[],redo=[],sizes={},offsets={},date=20
const model=()=>edit||s,where=()=>edit?ctx:s.presence
function pages(){return model().pages.filter((p,i)=>edit||p.id===initialPrimary()||p.visibility==='Always'||p.visibility===s.presence)}
function current(){return pages().find(p=>p.id===active)||pages()[0]}
function persist(){try{localStorage.setItem(key,JSON.stringify(s))}catch{toast('Storage unavailable. Changes last for this session.')}}
function save(){persist();close();render()}
function layout(p=current(),mode=where(),m=model()){
 const o=p[mode]||{}
 const list=p.cards.concat(o.add||[]).map(c=>({...resolved(c,m),...o.changes?.[c.id]})).filter(c=>!o.hide?.includes(c.id))
 const rank=c=>o.order?.includes(c.id)?o.order.indexOf(c.id):9999
 return list.sort((a,b)=>rank(a)-rank(b))
}
function change(fn){
 if(edit){undo.push(copy(edit));redo=[]}
 fn();if(!edit)persist();close();render()
}
function put(c,old){
 const p=current(),o=p[where()]
 const lib=model().library
 if(!c.ref){const src={...c,id:uid(),name:c.name||names[c.type]};delete src.ref;lib.push(src);c={...c,ref:src.id}}
 const src=lib.find(v=>v.id===c.ref)
 const local={...differences(c,src),id:c.id,ref:c.ref}
 if(!o){if(old)p.cards[p.cards.findIndex(i=>i.id===c.id)]=local;else p.cards.push(local);return}
 if(!old){o.order?.push(c.id);(o.add??=[]).push(local);return}
 const source=p.cards.find(i=>i.id===c.id)
 if(!source){o.add[o.add.findIndex(i=>i.id===c.id)]=local;return}
 ;(o.changes??={})[c.id]=differences(c,resolved(source))
}
function enter(id=active){edit=copy(s);active=id;ctx='Default';undo=[];redo=[];preview=false;close();render()}
function finish(yes){if(yes){s=edit;persist()}edit=null;preview=false;close();render()}
function historyStep(from,to){if(!from.length)return;to.push(edit);edit=from.pop();render()}
function switchTo(id){if(id===active){main.scrollTop=0;return}offsets[active]=main.scrollTop;active=id;render();main.scrollTop=offsets[id]||0}
function presence(fromSettings=false){
 sheet(fromSettings===true?'Context':'Current context',small('Manual simulation · no location access')+group(join(['Home','Away'],p=>link(p==='Home'?'house':'navigation',p,()=>{s.presence=p;save()},s.presence===p?'Selected':''))),null,'',fromSettings===true?settings:null)
}
function back(){if(returnTo)returnTo();if(preview){preview=false;render()}else if(edit){if(JSON.stringify(edit)===JSON.stringify(s)||confirm('Discard dashboard changes?'))finish(false)}else switchTo(initialPrimary())}
document.onkeydown=ev=>{if(ev.key==='Escape')back()}
$('#status').innerHTML=I('signal')+' '+I('wifi')+' 85% '+I('battery-full')
$('nav').innerHTML=b('Ⅲ',()=>toast('Android Recents · preview'),'','aria-label="Recents"')+b('▢',()=>{close();if(edit){preview=false;render()}else switchTo(initialPrimary())},'','aria-label="Home"')+b('〈',back,'','aria-label="Back"')
function paint(m){
 const t=themes[m.theme]||m.imports[m.theme]||themes.default
 phone.style.setProperty('--bg',t[1]);phone.style.setProperty('--a',m.theme==='default'?m.accent||t[2]:t[2]);phone.style.setProperty('--r',m.radius+'px')
 phone.classList.toggle('compact',!!m.compact)
 $('#wall').innerHTML=m.wall?photo(m):''
}
function photo(m){
 const src=walls[m.theme]?.[m.image],c=m.crops[m.theme+m.image]||[50,50,100]
 return src?'<img alt="" src="'+src+'" style="object-position:'+c[0]+'% '+c[1]+'%;transform-origin:'+c[0]+'% '+c[1]+'%;transform:scale('+c[2]/100+');opacity:.58">':''
}
function body(c,size){
 const f=c.format,k=c.type,x=size==='Expanded',temp=n=>(c.unit==='F'?Math.round(n*1.8+32):n)+'°'
 const brief='Leave by 15:30 for the dentist. Take an umbrella for the walk from the station.'
 const nm=news.filter(([n])=>!(c.muted||s.muted).includes(n))
 if(size==='Collapsed'||f==='compact')return e(({weather:temp(24)+' – '+temp(30)+' · Showers after 15:00',calendar:'10:00 · Project review',notes:s.notes.length+' saved',briefing:'Leave by 15:30 for the dentist.',notifications:nm.length+' apps',tasks:s.tasks.length+' tasks',home:'Living room',media:'Midnight City · M83',travel:'Work · 28 min',custom:c.text})[k])
 if(k==='briefing')return '<p>'+ (f==='bullets'?brief.replace('. ','.<br>'):brief)+(x||f==='detailed'?'<br><br>Your project review starts at 10:00. Maya confirmed lunch at 13:30.':'')+'</p>'
 if(k==='weather'){
 const hourly='<div class="strip hours">'+join([28,29,30,29,27,26],(v,i)=>b(small(['Now','11:00','13:00','15:00','17:00','19:00'][i])+I(['sun','sun','cloud-sun','cloud-rain','cloud-rain','cloud'][i])+'<b style="color:white">'+temp(v)+'</b>',()=>toast(temp(v)+c.unit+' · '+[0,5,20,75,60,35][i]+'% chance of rain'),i<3?'sun':'accent'))+'</div>'
 const daily=join(['Today · Showers','Tue · Cloudy','Wed · Clear'],(d,i)=>line(d,temp(24-i)+' / '+temp(30+i)))
 const details='<p>Humidity 72% · Wind 12 km/h · UV 5</p>'
 return (f==='graph'?'<div class=row>'+join([28,29,30,29,27,26],n=>'<div style="border-top:'+((n-24)*8)+'px solid var(--a)">'+temp(n)+'</div>')+'</div>':['current','detailed','minimal'].includes(f)?'Mostly sunny · '+temp(28)+c.unit:f==='daily'?'':hourly)+(x||f==='daily'?daily:'')+(x||f==='detailed'?details:'')+small('Sample forecast · °'+c.unit)
 }
 if(k==='calendar'){
 const month=x||f.startsWith('month'),week=f.startsWith('week')
 const head=month||week?h('July 2026')+'<div class=week>'+join([... 'MTWTFSS'],small)+(month?'<span></span><span></span>':'')+join(Array.from({length:month?31:7},(_,i)=>i+(month?1:20)),n=>b(n,()=>{date=n;render()},date===n?'on':''))+'</div>':''
 const d=month||week?date:20
 const a=d===20?agenda.filter((_,i)=>!(c.exclude||[]).includes(i)):d===21?[['09:00','Weekly planning']]:[]
 return head+small(d===20?'Today · Monday 20':d+' July')+(join(a,([t,n],i)=>b('<time>'+t+'</time><span class="event grow" style="border-color:'+['var(--a)','#fac18b','#b8a7ff'][i%3]+'">'+e(n)+'</span>',()=>sheet(n,group(line('Time',t)+line('Date',d+' July 2026'))+small('Sample calendar · '+(c.service||'Android'))),'line'))||'No events')+(!month&&!week&&f==='agenda'?small('Tomorrow · 09:00   Weekly planning'):'')
 }
 if(k==='notes'||k==='tasks'){
 let items=k==='tasks'?s.tasks:s.notes.filter((_,i)=>!c.exclude?.includes(i))
 if(!x)items=items.slice(0,f==='single_note'?1:3)
 return '<div class="'+(['grid','masonry'].includes(f)?'grid':'')+'">'+join(items,(n,i)=>k==='tasks'||f==='checklist'?toggle(n,c.checked?.includes(n),v=>{const a=new Set(c.checked);v?a.add(n):a.delete(n);change(()=>put({...c,checked:[...a]},c))}):b('<span class=grow>'+e(n.split(' · ')[0])+small(n.split(' · ').slice(1).join(' · '))+'</span>',()=>write(k,s.notes.indexOf(n)),'line'))+'</div>'
 }
 if(k==='notifications')return (x||f==='summary'?h('Summary · sample')+e(nm.map(v=>v[1]).join(' ')):'')+(f!=='summary'||x?join(nm,([n,t])=>link('bell',n,()=>toast(t),t)):'')
 if(k==='media')return join(['Midnight City · M83','Living room · Radio','TV · Documentary'].slice(0,x?3:2),(n,i)=>row(n,icon(s.play?.[i]?'pause':'play','Play or pause '+n,()=>{s.play??={};s.play[i]=!s.play[i];save()})))+small('Simulated players')
 if(k==='home')return toggle('Living room light',s.light,v=>{s.light=v;save()})+small('Sample home · 21.5°C · Humidity 48%')
 if(k==='travel')return '<b>Home → Work · 28 min</b><p>Leave by 08:15 for a 5 minute buffer.</p>'+(x?line('Cycling','55 min')+line('Public transport','42 min'):'')
 return '<p>'+e(c.text)+'</p>'
}
function write(k,i){
 let val=s[k][i]||''
 sheet((val?'Edit ':'New ')+(k==='notes'?'note':'task'),field(val,v=>val=v),()=>{if(!val.trim())return toast('Enter some text');if(i==null)s[k].unshift(val);else s[k][i]=val;save()})
}
function cardStyle(c){return c.style==='Minimal'?'minimal':c.style==='Outline'?'outline':''}
function card(c,i){
 const size=sizes[c.id]||c.size,editing=edit&&!preview
 const toggleSize=()=>{sizes[c.id]=size==='Expanded'?'Standard':'Expanded';render()}
 const manage=()=>configure(c)
 const ov=current()[ctx]
 const badge=!editing?'':s.hidden.includes(c.type)?'Disabled':c.visible&&c.visible!=='Always'?c.visible+' only':ov?.add?.some(a=>a.id===c.id)?ctx+' only':Object.keys(ov?.changes?.[c.id]||{}).length?'Customized':''
 return '<section class="'+c.type+' '+cardStyle(c)+'" data-pos="'+i+'"><div class="row heading"'+hook(()=>edit?manage():enter(),'hold')+'>'+(editing?grip(i):'')+'<span class=accent>'+I(symbol(c.type))+'</span>'+b(e(c.name||names[c.type])+(badge?small(badge):''),editing?manage:toggleSize,'grow')+
 (!edit&&['tasks','notes'].includes(c.type)?icon('plus','Add '+c.type,()=>write(c.type)):'')+
 (editing||s.gears&&!preview?icon('settings-2',c.type+' settings',manage):'')+
 (editing?icon('ellipsis','Manage '+c.type,()=>manageCard(c)):icon(size==='Expanded'?'chevron-up':'chevron-down','Toggle '+c.type,toggleSize))+'</div><div '+(edit?'inert':'')+'>'+body(c,size)+'</div></section>'
}
function render(){
 paint(s)
 const y=main.scrollTop,scroll=$('#apps')?.scrollLeft||0,editing=edit&&!preview,p=current()
 active=p.id
 $('header').innerHTML=editing?row(b('Cancel',()=>finish(false))+'<h2 class=grow>Edit '+e(p.name)+'</h2>',b('Save',()=>finish(true),'save'))+tabs(['Default','Home','Away'],ctx,v=>{ctx=v;render()}):
 row('<h1 class=grow>Good morning'+(s.name?', '+e(s.name):'')+'</h1>',b(I(s.presence==='Home'?'house':'navigation')+s.presence,presence,'','id=presence'))+
 '<div class=dateLine>'+b('Monday, 20 July 2026',()=>focusCard('calendar'),'','id=date')+icon('settings','Launcher settings',settings,'id=greetingSettings')+'</div>'+b(I('cloud-sun')+'Mostly sunny · 28°C',()=>focusCard('weather'),'','id=temp')+
 '<div class=row id=chat>'+b('<span class=accent>'+I('sparkles')+'</span> Search or ask…',()=>search(),'grow')+icon('mic','Voice preview',()=>search(true))+'</div>'
 const list=layout()
 main.innerHTML='<div id="page'+(model().pages.indexOf(p)+1)+'">'+join(list,(c,i)=>!editing&&((c.visible&&c.visible!=='Always'&&c.visible!==where()&&where()!=='Default')||s.hidden.includes(c.type)||c.type==='notifications'&&news.every(([n])=>(c.muted||s.muted).includes(n)))?'':card(c,i))+'</div>'+
 (editing?b('+ Add card',catalog,'line accent')+(p[ctx]?b('Reset '+ctx+' overrides',()=>change(()=>p[ctx]={}),'line'):''):(!list.length||list.every(c=>s.hidden.includes(c.type)))?b('Edit dashboard',()=>enter(),'line'):'')
 main.scrollTop=y
 dots.innerHTML=pages().length>1?join(pages(),q=>b(e(q.name),()=>switchTo(q.id),q.id===active?'on':'',hook(()=>enter(q.id),'hold'))):''
 dots.hidden=!dots.innerHTML
 foot.innerHTML=editing?row(b(I('undo')+' Undo',()=>historyStep(undo,redo),'',undo.length?'':'disabled')+b(I('redo')+' Redo',()=>historyStep(redo,undo),'',redo.length?'':'disabled'),b(I('eye')+' Preview',()=>{preview=true;render()})):preview?b('Return to editor',()=>{preview=false;render()},'line accent'):appRow()
 if($('#apps'))$('#apps').scrollLeft=scroll
 if(preview){$('header').inert=true}else $('header').inert=false
 if(!editing&&!main.querySelector('section,button'))main.innerHTML=small('No active cards')+b('Edit dashboard',()=>enter(),'line')
 if(editing)drag(main,(i,j)=>change(()=>{const arr=list.map(c=>c.id);move(arr,i,j);if(p[ctx])p[ctx].order=arr;else move(p.cards,i,j)}))
 mounted()
}
function focusCard(k){const el=main.querySelector('.'+k);if(el)el.scrollIntoView({block:'start'});else toast('No '+k+' card on this dashboard')}
function manageCard(c){
 const o=current()[ctx],inherit=o&&current().cards.some(v=>v.id===c.id)
 const detach=()=>change(()=>{
  const item=placements(current()).find(v=>v.id===c.id)
  const {ref,...source}=resolved(item)
  source.name=(source.name||names[c.type])+' copy'
  source.id=uid()
  edit.library.push(source)
  item.ref=source.id
 })
 sheet(c.name||names[c.type],small('Changes here apply only to this placement.')+group(link('pencil','Card settings',()=>configure(c))+(!inherit?link('link','Unlink as independent copy',detach):'')+link('refresh-cw',inherit?'Restore default layout settings':'Restore library settings',()=>change(()=>{
 const item=placements(current()).find(v=>v.id===c.id)
 if(inherit){delete (o.changes||{})[c.id];return}
 for(const key of Object.keys(item))if(!['ref','id'].includes(key))delete item[key]
 })) +link('layers','Duplicate',()=>change(()=>put({...copy(c),name:(c.name||names[c.type])+' copy',id:uid(),ref:undefined})))+

 link('trash-2',inherit?'Hide in '+ctx:'Remove from dashboard',()=>change(()=>{
 if(inherit)(o.hide??=[]).push(c.id)
 else{const a=o?o.add:current().cards;a.splice(a.findIndex(v=>v.id===c.id),1)}
 }))))
}
// Library definitions outlive their placements. Migrate the original inline cards once.
function placements(p){return [...p.cards,...p.Home.add||[],...p.Away.add||[]]}
function migrate(m){
 m.templates??=[]
 m.defaults??={size:'Standard',style:'Filled'}
 if(!m.library){
  m.library=[]
  for(const p of m.pages)for(const item of placements(p)){
   const source={...item,id:uid(),name:names[item.type]}
   m.library.push(source)
   const id=item.id
   for(const k of Object.keys(item))delete item[k]
   Object.assign(item,{id,ref:source.id})
  }
 }
 return m
}
migrate(s)
function resolved(item,m=model()){
 const src=m.library.find(v=>v.id===item.ref)
 if(!src)throw Error('Missing library card')
 return {...src,...item}
}
function differences(c,base){
 return Object.fromEntries(Object.entries(c).filter(([k,v])=>JSON.stringify(base[k])!==JSON.stringify(v)))
}
function usage(c){return s.pages.filter(p=>placements(p).some(v=>v.ref===c.id))}
function storeDefinition(c){
 const i=s.library.findIndex(a=>a.id===c.id)
 if(i<0)s.library.push(c)
 else s.library[i]=c
 persist();render();library()
}
function library(){
 sheet('Cards',b(I('plus')+' Create card',createPicker,'save wide')+
 h('Card library')+'<input type=search placeholder="Search cards">'+
 (s.library.length?group(join(s.library,c=>{
 const used=usage(c)
 return '<div class=line>'+b(I(symbol(c.type))+'<span class=grow><span>'+e(c.name)+'</span>'+small(used.length?'Used on '+used.map(p=>p.name).join(', '):'Unassigned')+'</span>',()=>configure(c,c.type,'library'),'grow line')+icon('ellipsis','Manage '+c.name,()=>libraryMenu(c))+'</div>'
 })):small('Create a card, then add it to any dashboard.'))+
 h('Library tools')+group(link('layers','Templates',templates,s.templates.length+' saved')+link('sliders-horizontal','Card defaults',defaultsPage,'For new cards')+link('code','Import YAML',importCard)),null,'',settings)
 filter()
}
function defaultsPage(){
 const a=copy(s.defaults)
 sheet('Card defaults',group(select('Initial state',a.size,['Collapsed','Standard','Expanded'],v=>a.size=v)+select('Appearance',a.style,['Filled','Outline','Minimal'],v=>a.style=v))+small('Applies to new cards. Existing cards keep their settings.'),()=>{s.defaults=a;persist();library()},'Save',library)
}
function createPicker(){
 sheet('Create card','<input type=search placeholder="Search card types">'+group(join(types,k=>link(symbol(k),names[k],()=>configure(null,k,'library')))),null,'',library)
 filter()
}
function templates(){
 sheet('Templates',s.templates.length?group(join(s.templates,(t,i)=>'<div class=line>'+b(e(t.name),()=>configure({...copy(t),id:uid()},t.type,'copy'),'grow')+icon('trash-2','Delete template',()=>{s.templates.splice(i,1);persist();templates()})+'</div>')):small('Open a card’s menu and choose Save as template.'),null,'',library)
}
function libraryMenu(c){
 const used=usage(c)
 sheet(c.name,small(used.length?'Linked to '+used.map(p=>p.name).join(', '):'Unassigned')+
 group(link('pencil','Edit or rename',()=>configure(c,c.type,'library'))+
 link('layers','Duplicate',()=>configure({...copy(c),name:c.name+' copy',id:uid()},c.type,'copy'))+
 link('pin','Save as template',()=>{s.templates.push({...copy(c),id:uid()});persist();library();toast('Template saved')})+
 link('code','Export YAML',()=>{const {id,...card}=c
 sheet('Export YAML','<textarea readonly rows=12>'+e(jsyaml.dump({schema:1,kind:'card',...card}))+'</textarea>',()=>{const a=$('textarea');a.select();toast(document.execCommand('copy')?'Copied':'Select the text to copy')},'Copy',()=>libraryMenu(c))}))+
 b('Delete from library',()=>{
 if(used.length)return toast('Remove this card from its dashboards first.')
 if(confirm('Delete this library card?')){s.library=s.library.filter(v=>v.id!==c.id);persist();library()}
 },'danger line'),null,'',library)
}
function importCard(){
 sheet('Import YAML','<textarea rows=10 placeholder="Paste an exported card"></textarea>',()=>{
 try{
 const raw=$('textarea').value
 if(raw.length>16000)throw Error()
 const a=jsyaml.load(raw,{schema:jsyaml.JSON_SCHEMA})
 if(a.schema!==1||a.kind!=='card'||!types.includes(a.type)||!formats[a.type].includes(a.format)||!['Collapsed','Standard','Expanded'].includes(a.size))throw Error()
 const c={...fresh(a.type),name:names[a.type]}
 for(const k of ['name','format','size','unit','text','style','visible','service']){
 if(a[k]!==undefined){if(typeof a[k]!=='string')throw Error();c[k]=a[k]}
 }
 for(const k of ['exclude','muted','checked'])if(a[k]){
 if(!Array.isArray(a[k])||a[k].some(v=>typeof v!=='string'&&!Number.isInteger(v)))throw Error()
 c[k]=a[k]
 }
 configure(c,c.type,'copy')
 }catch{toast('Paste a supported MyHome card export.')}
 },'Preview',library)
}
function catalog(){
 sheet('Add card','<input type=search placeholder="Search library">'+h('Saved cards')+
 (model().library.length?group(join(model().library,c=>link(symbol(c.type),c.name,()=>configure({...c,id:uid(),ref:c.id},c.type,'place'),'Linked · '+cap(c.format)))):small('No saved cards yet.'))+
 h('Create and add')+group(join(types,k=>b(I(symbol(k))+'<span class=grow>'+e(names[k])+'</span>'+I('plus'),()=>configure(null,k),'line','aria-label="Add '+k+'"'))))
 filter()
}
function filter(){const input=$('article input[type=search]');input.oninput=()=>all('article .group>.line').forEach(t=>t.hidden=!t.innerText.toLowerCase().includes(input.value.toLowerCase())&&!t.textContent.toLowerCase().includes(input.value.toLowerCase()))}
function configure(orig,k=orig?.type,mode='dashboard'){
 const shared=['library','copy'].includes(mode),placing=mode==='place'
 let c=orig?copy(orig):{...fresh(k),...model().defaults,name:names[k]},muted=[...(c.muted||s.muted)]
 function form(){
 const refresh=()=>{$('.previewBody').className='previewBody '+cardStyle(c);$('.previewBody').innerHTML=body(c,c.size);mounted()}
 const set=(a,v)=>{c[a]=v;refresh()}
 let options=(shared||!orig?line('Card name',field(c.name,v=>c.name=v)):'')+select('Display format',c.format,formats[k],v=>set('format',v),'choice')+select('Default state',c.size,['Collapsed','Standard','Expanded'],v=>set('size',v))
 if(k==='weather')options+=select('Temperature unit',c.unit,['C','F'],v=>set('unit',v),'temperatureUnit')
 if(['calendar','notes'].includes(k)){
 const services=k==='calendar'?['Android','Google Calendar','Outlook']:['MyHome Notes','Google Keep','Samsung Notes']
 options+=select('Sample service',c.service||services[0],services,v=>{c.service=v;c.exclude=[];form()})+join(k==='calendar'?['Work','Personal','Health']:s.notes,(n,i)=>toggle(n,!c.exclude?.includes(i),v=>{const a=new Set(c.exclude);v?a.delete(i):a.add(i);set('exclude',[...a])}))
 }
 if(k==='notifications')options+=h('Sample applications')+join(news,([n])=>toggle(n,!muted.includes(n),v=>{muted=muted.filter(a=>a!==n);if(!v)muted.push(n);set('muted',muted)}))
 options+=select('Appearance',c.style||'Filled',['Filled','Outline','Minimal'],v=>set('style',v))+select('Show when',c.visible||'Always',['Always','Home','Away'],v=>set('visible',v))
 if(k==='custom')options+=line('Content',field(c.text,v=>set('text',v)))
 sheet((placing?'Place ':shared&&!orig?'Create ':orig?'Edit ':'Add ')+names[k],'<div id=cardPopup><section class=previewBody inert></section>'+group(options)+b(I('code')+' Edit YAML',yamlEditor,'accent')+small(shared?'Shared settings apply to all linked placements.':placing||orig?'Overrides apply to this placement only.':'Also saved in your card library.')+'</div>',()=>{
 if(shared||!orig){c.name=c.name.trim();if(!c.name)return toast('Enter a card name')}
 if(shared)return storeDefinition(c)
 change(()=>{put(c,placing?null:orig);delete sizes[c.id]})
 if(!orig||placing)main.scrollTop=main.scrollHeight
 },shared?'Save':placing||!orig?'Add card':edit?'Apply':'Save',shared?library:placing||!orig?catalog:null)
 refresh()
 }
 function yamlEditor(){
 const doc={type:k,format:c.format,size:c.size,...(k==='custom'?{text:c.text}:{})}
 sheet('Card YAML','<textarea rows=9>'+e(jsyaml.dump(doc))+'</textarea>'+small('Edit this card’s presentation. Other settings are preserved.'),()=>{
 try{const a=jsyaml.load($('textarea').value,{schema:jsyaml.JSON_SCHEMA})
 if(a.type!==k||!formats[k].includes(a.format)||!['Collapsed','Standard','Expanded'].includes(a.size)||Object.keys(a).some(key=>!Object.hasOwn(doc,key))||k==='custom'&&typeof a.text!=='string')throw Error()
 Object.assign(c,a);form()
 }catch{toast('Check the type, format, size and supported fields.')}
 },'Preview',form)
 }
 form()
}
const grip=i=>b(I('grip-vertical'),()=>{},'grip','aria-label="Move item '+(i+1)+'"')
function move(a,i,j){a.splice(j,0,a.splice(i,1)[0])}
function drag(root,fn){
 const rows=[...root.querySelectorAll('[data-pos]')]
 rows.forEach((r,i)=>{
 const el=r.querySelector('.grip')
 el.onkeydown=ev=>{let j=i+(ev.key==='ArrowDown'?1:ev.key==='ArrowUp'?-1:0);if(rows[j]&&i!==j){ev.preventDefault();fn(i,j)}}
 el.onpointerdown=ev=>{
 let j=i;el.setPointerCapture(ev.pointerId)
 el.onpointermove=t=>{rows.forEach((v,n)=>{let rect=v.getBoundingClientRect();if(t.clientY>rect.top&&t.clientY<rect.bottom)j=n;v.classList.toggle('target',j===n)})}
 el.onpointerup=()=>{rows.forEach(v=>v.classList.remove('target'));if(i!==j)fn(i,j)}
 }
 })
}
function tile(k){return '<i class=app style="width:'+Math.min(s.icon,Math.floor((phone.clientWidth-26)/s.count)-4)+'px;background:'+['#8ae1bc','#9bcaff','#f8ca83','#d6b3f8','#ffab98'][Object.keys(apps).indexOf(k)%5]+'">'+I(k)+'</i>'}
function launch(k){if(s.recentApps&&k!=='folder'){s.recent=[k,...(s.recent||[]).filter(v=>v!==k)].slice(0,4);persist()}if(k==='folder'){sheet('Essentials',appGrid(s.folder)+link('settings','Edit folder',appSettings));return}close();toast(apps[k]+' · app launch simulated')}
function appRow(){return '<div class=strip id=apps style="height:'+s.height+'px">'+join(s.apps,k=>b(tile(k),()=>launch(k),'','style="width:'+100/s.count+'%" aria-label="'+apps[k]+'"'+hook(appSettings,'hold')))+'</div>'+b('⌃',drawer,'','aria-label="Open app drawer" style="position:absolute;right:2px;bottom:40px;width:19px"')}
function appGrid(a){return '<div class=grid>'+join(a,k=>b(tile(k)+apps[k],()=>launch(k),'','data-app="'+apps[k]+'"'))+'</div>'}
function drawer(){
 sheet('Applications','<input type=search placeholder="Search applications">'+h('Sample apps')+appGrid(Object.keys(apps).filter(k=>k!=='folder').sort((a,b)=>apps[a].localeCompare(apps[b])))+link('settings','Configure app row',appSettings),null,'',close,true)
 $('article input').oninput=t=>all('[data-app]').forEach(el=>el.hidden=!el.dataset.app.toLowerCase().includes(t.target.value.toLowerCase()))
}
function appSettings(){
 const m=copy(s)
 function show(){
 const editList=(a,k,v)=>{if(v)a.push(k);else a.splice(a.indexOf(k),1);show()}
 const y=$('article[aria-label=Applications] .scroll')?.scrollTop||0
 sheet('Applications',h('Application row')+group(range('Visible icons',m.count,3,7,v=>m.count=v)+range('Icon size',m.icon,28,48,v=>m.icon=v)+range('Row height',m.height,56,88,v=>m.height=v))+
 h('Row · drag to reorder')+group(join(m.apps,(k,i)=>'<div class=line data-pos="'+i+'">'+grip(i)+I(k)+'<span class=grow>'+apps[k]+'</span>'+icon('x','Remove '+apps[k],()=>editList(m.apps,k,false))+'</div>'))+
 h('Add to row')+group(join(Object.keys(apps).filter(k=>!m.apps.includes(k)),k=>link(k,apps[k],()=>editList(m.apps,k,true))))+
 h('Essentials folder')+group(join(Object.keys(apps).filter(k=>k!=='folder'),k=>toggle(apps[k],m.folder.includes(k),v=>editList(m.folder,k,v)))),()=>{if(!m.apps.length)return toast('Keep at least one shortcut');s=m;save()},'Save',settings)
 $('article .scroll').scrollTop=y
 drag(over,(i,j)=>{move(m.apps,i,j);show()})
 }
 show()
}
function search(voice=false){
 sheet('Search or ask','<form class=row><input type=search placeholder="Search or ask…" aria-label="Search">'+icon('send-horizontal','Submit',submit)+'</form><div id=results></div>'+small('Local sample data · no model or microphone access'))
 const box=$('article input'),out=$('#results')
 function result(){
 const q=box.value.toLowerCase(),a=q?Object.keys(apps).filter(k=>apps[k].toLowerCase().includes(q)):s.recentApps&&s.recent?.length?s.recent:s.apps
 out.innerHTML=(a.length?h(q?'Applications':s.recentApps&&s.recent?.length?'Recent apps':'Favorites')+appGrid(a.slice(0,4)):'')+(q?join([['Calendar',s.skipAgenda?[]:agenda.flat()],['Notes',s.skipNotes?[]:s.notes]],([n,items])=>{const hits=items.filter(v=>v.toLowerCase().includes(q));return hits.length?h(n)+join(hits,v=>link('search',v,()=>{close();focusCard(n.toLowerCase())})):''})+b('Ask about “'+e(box.value)+'”',submit,'line accent'):h('Recent conversations')+join(s.history,v=>link('clock',v,()=>{box.value=v;submit()})))
 mounted()
 }
 function submit(){
 const q=box.value.trim();if(!q)return
 if(s.noAnswers){toast('Sample answers are disabled in Assistant settings');return}
 const answer=/weather|rain|sun/i.test(q)?'Expect showers around 15:00.':!s.skipAgenda&&/meeting|calendar|today|next/i.test(q)?'Project review at 10:00, lunch at 13:30 and a dentist appointment at 16:00.':'Try “What’s on today?” or “Will it rain?”'
 out.innerHTML=h('Sample answer')+group('<p>'+e(q)+'</p><p>'+answer+'</p>')
 if(s.remember){s.history=[q,...s.history.filter(x=>x!==q)].slice(0,5);persist()}
 box.value='';box.placeholder='Ask a follow-up…'
 }
 $('article form').onsubmit=t=>{t.preventDefault();submit()};box.oninput=result
 if(voice)box.value='What’s on today?'
 result();box.focus()
}
function settings(){
 over.classList.add("settings")
 const groups=[
 ['Personalization',['palette','Appearance',appearance,'Themes, wallpaper and roundness'],['settings-2','General',general,'Greeting, card controls and gestures']],
 ['Workspace',['layers','Dashboards',dashboards,'Layouts, context and order'],['panels-top-left','Cards',library,s.library.length+' saved · Create, edit and reuse'],['layout-grid','Applications',appSettings,'Row, icons and folders']],
 ['Intelligence',['sparkles','Assistant',assistantPage,'Search sources and sample answers'],['users','Adaptive learning',learningPage,'Local suggestions'],['house','Context',()=>presence(true),s.presence+' · Manual preview'],['zap','Automations',rulesPage,'Card visibility rules']],
 ['Integrations',['link','Connections',connections,'Sample data sources'],['cpu','Modules',modules,'Card availability'],['layers','Plugins',plugins,'Extension support']],
 ['System',['shield','Privacy and permissions',privacy,'Local history and data access'],['database','Backup and restore',backup,'Export and restore settings'],['sliders-horizontal','Advanced',advanced,'Preview diagnostics'],['info','About',about,'MyHomeLawnLauncher']]]
 sheet('Launcher settings','<input type=search placeholder="Search settings">'+join(groups,([n,...items])=>'<div class=category>'+h(n)+group(join(items,v=>link(...v)))+'</div>')+'<p class=soft id=noResults hidden>No matching settings</p>',null,'',null,true)
 filter()
 $('article input').addEventListener('input',()=>{
 all('.category').forEach(t=>t.hidden=!t.querySelector('.line:not([hidden])'))
 $('#noResults').hidden=!!$('.category:not([hidden])')
 })
}
function prefs(title,build){
 const m=copy(s)
 sheet(title,build(m),()=>{s=m;save()},'Save',settings)
}
function assistantPage(){
 prefs('Assistant',m=>h('Search sources')+group(toggle('Calendar',!m.skipAgenda,v=>m.skipAgenda=!v)+toggle('Notes',!m.skipNotes,v=>m.skipNotes=!v))+h('Local preview')+group(toggle('Show sample answers',!m.noAnswers,v=>m.noAnswers=!v))+small('App search always works. Voice uses sample text. No microphone or AI model is connected.'))
}
function learningPage(){
 prefs('Adaptive learning',m=>h('On this device')+group(toggle('Suggest recently opened apps',m.recentApps,v=>{m.recentApps=v;if(!v)m.recent=[]}))+small('When enabled, search shows up to four recently opened sample apps. Turning this off clears the list. Your app row stays fixed.'))
}
function rulesPage(){
 const a=s.library.filter(c=>c.visible&&c.visible!=='Always')
 sheet('Automations',h('Library visibility')+(a.length?group(join(a,c=>link(symbol(c.type),c.name,()=>configure(c,c.type,'library'),c.visible+' only'))):small('Set Show when in a card to make it appear only at Home or Away.'))+group(link('panels-top-left','Open card library',library))+small('Device actions and scheduled triggers require Android.'),null,'',settings)
}
function connections(){
 sheet('Connections',h('Sample sources')+group(line('Weather','Sample forecast')+line('Home Assistant','Demo home')+line('Media','Sample players'))+
 h('Card sources')+group(join(s.library.filter(c=>['calendar','notes'].includes(c.type)),c=>link(symbol(c.type),c.name,()=>configure(c,c.type,'library'),c.service||(c.type==='calendar'?'Android':'MyHome Notes')))||small('No calendars or notes configured.'))+small('You can change sample sources here. Account sign-in requires Android.'),null,'',settings)
}
function plugins(){
 sheet('Plugins',h('Extensions')+group(line('Installed plugins','0')+line('Android host','Unavailable'))+small('This browser preview supports declarative cards. External Android plugins require the launcher host.')+group(link('code','Import card YAML',importCard)+link('layers','Templates',templates)),null,'',settings)
}
function advanced(){
 sheet('Advanced',h('Preview diagnostics')+group(line('Saved cards',s.library.length)+line('Dashboards',s.pages.length)+line('Placements',s.pages.reduce((n,p)=>n+placements(p).length,0))+line('Configuration',Math.ceil(new Blob([JSON.stringify(s)]).size/1024)+' KiB'))+h('Recovery')+group(link('database','Backup and restore',backup))+b('Reset preview settings',()=>{if(confirm('Clear your preview settings, cards and history?')){s=migrate(copy(initial));s.primary=s.pages[0].id;active=s.primary;sizes={};offsets={};save()}},'line danger'),null,'',settings)
}
function about(){
 sheet('About',h('MyHomeLawnLauncher')+group(line('Edition','Galaxy S23 preview')+line('Runtime','Browser')+line('Release target','One Android APK'))+small('Sample date and data. Android system actions, accounts and model inference are simulated.'),null,'',settings)
}
function general(){
 let m=copy(s)
 sheet('General',h('Home screen')+group(line('Name',field(m.name,v=>m.name=v))+toggle('Compact greeting',m.compact,v=>m.compact=v)+toggle('Show card settings icons',m.gears,v=>m.gears=v))+h('Gestures')+group(select('Swipe up on apps',m.up||'Drawer',['Drawer','Search','Settings'],v=>m.up=v)+select('Double-tap greeting',m.double||'Edit',['Edit','Drawer','Search','Settings'],v=>m.double=v)+toggle('Swipe dashboards',!m.noSwipe,v=>m.noSwipe=!v))+small('Long-press a card header to edit. Use the app row to scroll shortcuts.'),()=>{s=m;save()},'Save',settings)
}
function modules(){sheet('Modules',small('Choose which sample cards appear. Hidden cards retain their configuration.')+group(join(types,k=>toggle(names[k],!s.hidden.includes(k),v=>{s.hidden=s.hidden.filter(a=>a!==k);if(!v)s.hidden.push(k);persist();render()}))),null,'',settings)}
function privacy(){sheet('Privacy and permissions',group(toggle('Keep last five questions',s.remember,v=>{s.remember=v;if(!v)s.history=[];persist()})+link('trash-2','Clear question history',()=>{s.history=[];persist();toast('Cleared')}))+small('Only explicit theme imports contact GitHub. All assistant answers are local samples.'),null,'',settings)}
function backup(){
 sheet('Backup and restore',small('Copy this local preview configuration or paste a previous export. Review before sharing.')+'<textarea rows=12>'+e(JSON.stringify({...s,history:[]},null,2))+'</textarea>',()=>{
 try{const a=JSON.parse($('textarea').value)
 if((a.recent&&!a.recent.every(k=>Object.hasOwn(apps,k)))||a.version!==2||!a.pages?.length||!a.apps.length||!a.apps.concat(a.folder).every(k=>Object.hasOwn(apps,k))||!['Home','Away'].includes(a.presence)||!Number.isInteger(a.count)||a.count<3||a.count>7||!Number.isInteger(a.icon)||!Number.isInteger(a.height)||!Object.hasOwn({...themes,...a.imports},a.theme))throw Error()
 migrate(a)
 for(const c of [...a.library,...a.templates])if(!types.includes(c.type)||!formats[c.type].includes(c.format)||typeof c.name!=='string')throw Error()
 for(const p of a.pages)for(const mode of ['Default','Home','Away'])for(const c of layout(p,mode,a))if(!types.includes(c.type)||!formats[c.type].includes(c.format)||! /^[a-z0-9]+$/.test(c.id))throw Error()
 for(const k of ['notes','tasks','history','muted','hidden'])if(!Array.isArray(a[k])||a[k].some(t=>typeof t!=='string'))throw Error()
 if(Object.values(a.crops).some(v=>!Array.isArray(v)||v.length!==3||!v.every(Number.isFinite)))throw Error()
 const hex=v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v)
 if(!a.pages.some(p=>p.id===a.primary)||!Array.isArray(a.apps)||!Array.isArray(a.folder)||!Number.isInteger(a.radius)||![0,1].includes(a.image)||a.accent&&!hex(a.accent))throw Error()
 if(![a.imports,a.crops].every(v=>v&&v.constructor===Object)||Object.entries(a.imports).some(([k,v])=>!/^[a-z0-9]+$/.test(k)||Object.hasOwn(themes,k)||!Array.isArray(v)||typeof v[0]!=='string'||!hex(v[1])||!hex(v[2])))throw Error()
 if(a.pages.some(p=>typeof p.name!=='string'||!Array.isArray(p.cards)||p.Default||!p.Home||!p.Away))throw Error()
 if(confirm('Replace current preview settings?')){s=a;active=a.primary;save()}
 }catch{toast('Invalid preview backup')}
 },'Restore',settings)
}
function dashboards(){
 const m=copy(s)
 function show(){
 sheet('Dashboards',h('Order and layouts')+small('Drag to reorder. Tap a dashboard to edit its live layout.')+group(join(m.pages,(p,i)=>'<div class=line data-pos="'+i+'">'+grip(i)+b(e(p.name)+small(p.visibility),()=>{enter(p.id);edit=m;render()},'grow')+icon('pencil','Manage '+p.name,()=>rename(p))+'</div>'))+b('+ New dashboard',()=>rename(page('')),'line accent'),()=>{s=m;save()},'Save',settings)
 drag(over,(i,j)=>{move(m.pages,i,j);show()})
 }
 function rename(p){
 const a=copy(p),primary=p.id===initialPrimary(),exists=m.pages.includes(p)
 sheet(exists?'Dashboard details':'New dashboard',group(line('Name',field(a.name,v=>a.name=v))+(primary?'':select('Visibility',a.visibility,['Always','Home','Away'],v=>a.visibility=v)))+(exists&&!primary?b('Delete dashboard',()=>{m.pages=m.pages.filter(v=>v!==p);show()},'danger'):''),()=>{
 a.name=a.name.trim()
 if(!a.name||m.pages.some(v=>v!==p&&v.name.toLowerCase()===a.name.toLowerCase()))return toast('Choose a unique name')
 if(exists)Object.assign(p,a);else m.pages.push(a)
 show()
 },exists?'Apply':'Create',show)
 }
 show()
}
function appearance(){
 const m=copy(s)
 function show(){
 const opts={...themes,...m.imports},photos=walls[m.theme],t=opts[m.theme]
 const scroll=$('article[aria-label=Appearance] .scroll')?.scrollTop||0
 const crop=m.crops[m.theme+m.image]??=[50,50,100]
 const cropping=m.wall&&photos
 const stage=cropping?'<div id=cropStage tabindex=0 aria-label="Wallpaper crop. Move with arrow keys and zoom with plus or minus."><img alt="Wallpaper" src="'+photos[m.image]+'"><div id=cropFrame><span></span></div></div>'+row(small('Drag the frame · Pinch to zoom'),b('Reset crop',()=>{crop.splice(0,3,50,50,100);update()},'accent')):''
 const tools=cropping?'<div class=strip>'+join(photos,(url,i)=>b(m.image===i?I('check'):'',()=>{m.image=i;show()},'thumb','aria-label="Wallpaper '+(i+1)+'" style="background-image:url('+url+')"'))+'</div>'+'<div id=cropTools>'+join(['Horizontal','Vertical','Zoom'],(n,i)=>range(n,crop[i],i===2?100:0,i===2?300:100,v=>{crop[i]=v;update()}))+'</div>':''
 const background=photos?h('Background')+'<div class=group id=backgroundEditor>'+
 toggle('Use wallpaper',m.wall,v=>{m.wall=v;show()})+stage+tools+'</div>':stage
 sheet('Appearance',h('Themes')+
 group(join(Object.entries(opts),([id,v])=>b('<i style="background:'+v[2]+';width:19px;height:19px;border-radius:50%"></i><span class=grow>'+e(v[0])+'</span>'+(id===m.theme?I('check'):''),()=>{m.theme=id;m.image=0;m.wall=!!walls[id];show()},'line'))+link('link','Import GitHub palette',addTheme)+(Object.hasOwn(m.imports,m.theme)?link('trash-2','Remove imported theme',()=>{delete m.imports[m.theme];m.theme='default';show()}):''))+
 background+h('Style')+
 group(range('Roundness',m.radius,0,36,v=>{m.radius=v;update()})+(m.theme==='default'?line('Accent','<input type=color value="'+(m.accent||t[2])+'"'+hook(el=>{m.accent=el.value;update()},'input')+'>'):'')),()=>{s=m;save()},'Apply',settings)
 $('article .scroll').scrollTop=scroll
 const area=$('#cropStage'),frame=$('#cropFrame')
 function update(){
 if(area){
 const image=area.querySelector('img')
 if(!image.naturalWidth)return
 const ratio=phone.clientWidth*image.naturalHeight/(phone.clientHeight*image.naturalWidth)
 const w=100*Math.min(1,ratio)/crop[2],height=100*Math.min(1,1/ratio)/crop[2]
 Object.assign(frame.style,{width:w*100+'%',height:height*100+'%',left:crop[0]*(1-w)+'%',top:crop[1]*(1-height)+'%'})
 frame.firstElementChild.textContent=crop[2]+'%'
 all('#cropTools input').forEach((el,i)=>{el.value=crop[i];el.previousElementSibling.value=crop[i]})
 return
 }


 }
 if(area){
 area.querySelector('img').onload=()=>{update();area.closest('.scroll').scrollTop=scroll}
 const points=new Map()
 const clamp=(v,lo=0,hi=100)=>Math.round(Math.max(lo,Math.min(hi,v)))
 function zoom(value){crop[2]=clamp(value,100,300);update()}
 function distance(){const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 let offsetX,offsetY,resize,start
 function anchor(ev){
 const r=frame.getBoundingClientRect()
 offsetX=ev.clientX-r.left;offsetY=ev.clientY-r.top
 resize=offsetX>r.width-18&&offsetY>r.height-18
 start={top:r.top,left:r.left,height:r.height,zoom:crop[2]}
 }
 function position(left,top){
 const box=area.getBoundingClientRect(),r=frame.getBoundingClientRect()
 if(box.width-r.width>0.1)crop[0]=clamp(100*(left-box.left)/(box.width-r.width))
 if(box.height-r.height>0.1)crop[1]=clamp(100*(top-box.top)/(box.height-r.height))
 update()
 }
 area.onpointerdown=ev=>{
 area.setPointerCapture(ev.pointerId);points.set(ev.pointerId,ev)
 if(points.size===1){
 if(!frame.contains(ev.target))position(ev.clientX-frame.offsetWidth/2,ev.clientY-frame.offsetHeight/2)
 anchor(ev)
 }else if(points.size===2)start={distance:Math.max(distance(),1),zoom:crop[2]}
 }
 area.onpointermove=ev=>{
 if(!points.has(ev.pointerId))return
 points.set(ev.pointerId,ev)
 if(points.size>=2)zoom(start.zoom*distance()/start.distance)
 else if(resize){zoom(start.zoom*start.height/Math.max(1,start.height+ev.clientY-start.top-offsetY));position(start.left,start.top)}
 else position(ev.clientX-offsetX,ev.clientY-offsetY)
 }
 area.onpointerup=area.onpointercancel=area.onlostpointercapture=ev=>{
 if(points.delete(ev.pointerId)&&points.size===1)anchor(points.values().next().value)
 }
 area.onkeydown=ev=>{
 if(ev.key==='+'||ev.key==='=')zoom(crop[2]+5)
 else if(ev.key==='-')zoom(crop[2]-5)
 else if(ev.key.startsWith('Arrow')){
 const axis=['ArrowUp','ArrowDown'].includes(ev.key)?1:0
 crop[axis]=clamp(crop[axis]+(['ArrowUp','ArrowLeft'].includes(ev.key)?-2:2));update()
 }else return
 ev.preventDefault()
 }
 }
 update()
 }
 function addTheme(){
 let url=''
 sheet('Import GitHub palette',field(url,v=>url=v)+small('Public GitHub repository URL. Reads colors.toml only.'),async()=>{
 const parts=url.trim().match(/^https:\/\/github\.com\/([\w-]+\/[\w.-]+)\/?$/)
 if(!parts)return toast('Enter a GitHub repository URL')
 try{
 const res=await fetch('https://raw.githubusercontent.com/'+parts[1]+'/HEAD/colors.toml',{credentials:'omit'})
 const text=await res.text()
 const color=k=>text.match(new RegExp('^'+k+'\\s*=\\s*["\\x27](#[a-f0-9]{6})','im'))?.[1]
 const bg=color('background'),ac=color('accent')||color('color4')
 if(!res.ok||!bg||!ac)throw Error()
 if($('article')?.getAttribute('aria-label')!=='Import GitHub palette')return
 m.theme=uid();m.imports[m.theme]=[parts[1].split('/')[1],bg,ac];m.wall=false;show()
 }catch{toast('Could not read a compatible palette. Check connection and repository.')}
 },'Import',show)
 }
 show()
}
const initialPrimary=()=>s.primary||s.pages[0].id
s.primary=initialPrimary()
function gesture(action){({Drawer:drawer,Search:()=>search(),Settings:settings,Edit:()=>enter()})[action]?.()}
$('header').ondblclick=ev=>{if(!edit&&ev.target.matches('h1'))gesture(s.double||'Edit')}
main.addEventListener('hold',ev=>{if(ev.target===main&&!edit)enter()})
let start,held=false
phone.addEventListener('pointerdown',ev=>{
 held=false
 const el=ev.target.closest('[data-hold]')||(!edit&&ev.target.closest('main')&&!ev.target.closest('section')?main:null)
 start={x:ev.clientX,y:ev.clientY,target:ev.target}
 if(el)start.timer=setTimeout(()=>{held=true;el.dispatchEvent(new Event('hold',{bubbles:true}))},550)
})
phone.addEventListener('pointermove',ev=>{if(start&&Math.hypot(ev.clientX-start.x,ev.clientY-start.y)>9)clearTimeout(start.timer)})
phone.onpointercancel=()=>{clearTimeout(start?.timer);start=null}
phone.onpointerup=ev=>{
 if(!start)return
 const {x,y,target}=start;clearTimeout(start.timer);start=null
 if(held||target.closest('.grip')||over.childElementCount)return
 const dx=ev.clientX-x,dy=ev.clientY-y
 if(target.closest('#apps')&&dy< -35&&Math.abs(dx)<-dy){held=true;gesture(s.up||'Drawer')}
 if(!s.noSwipe&&target.closest('main')&&!target.closest('.strip')&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){
 held=true;const a=pages(),p=a[a.indexOf(current())+(dx<0?1:-1)];if(p)switchTo(p.id)
 }
}
phone.addEventListener('click',ev=>{if(held&&ev.detail){held=false;ev.stopImmediatePropagation()}},true)
render()
