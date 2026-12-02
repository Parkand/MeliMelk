function DetailPin({lat,lon}) {
 const R=O.default,h=R.createElement,host=R.useRef(null),[failed,fail]=R.useState(false);
 const ok=[lat,lon].every(x=>x!=null&&String(x).trim()!==''&&Number.isFinite(Number(x)))&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
 R.useEffect(()=>{if(!ok)return;let map,observer;try{const L=window.L,key=document.querySelector('meta[name="neshan-web-key"]')?.content;if(!key||!L)throw Error();map=new L.Map(host.current,{key,maptype:'dreamy',center:[+lat,+lon],zoom:16,scrollWheelZoom:false,traffic:false,poi:false});L.marker([+lat,+lon],{icon:L.divIcon({className:'pr-map-pin',iconSize:[18,18],iconAnchor:[9,9]})}).addTo(map);observer=new ResizeObserver(()=>map.invalidateSize());observer.observe(host.current);fail(false)}catch{fail(true)}return()=>{observer?.disconnect();map?.remove()}},[ok,lat,lon]);
 return h('section',null,ok?h(R.Fragment,null,h('div',{ref:host,className:'pd6-map','aria-label':'موقعیت ملک'}),failed&&h('small',null,'نقشه در دسترس نیست'),h('a',{href:'https://neshan.org/maps/@'+Number(lat)+','+Number(lon)+',16.0z,0.0p',target:'_blank',rel:'noopener noreferrer'},'نمایش در نقشه')):'موقعیت ثبت نشده');
}
function Pd6Gallery({value}) {
 const R=O.default,h=R.createElement,{items,cover}=value,[index,set]=R.useState(cover||0),i=Math.max(0,Math.min(index,items.length-1));
 const arrow=(dir,label)=>h('button',{type:'button','aria-label':label,title:label,disabled:i+dir<0||i+dir>=items.length,onClick:()=>set(i+dir)},h('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true},h('path',{d:dir<0?'M9 5l7 7-7 7':'M15 5l-7 7 7 7'})));
 return h('div',null,h('div',{className:'pd6-stage'},items[i]?h('img',{src:items[i],alt:'عکس ملک',referrerPolicy:'no-referrer'}):'بدون عکس',items.length>1&&arrow(-1,'عکس قبلی'),items.length>1&&arrow(1,'عکس بعدی')),items.length>0&&h('small',null,'تصویر '+F.format(i+1)+' از '+F.format(items.length)));
}
function Pd6Body({row:e,model:u,data:r,team,photo,history}){
 const h=O.default.createElement, field=k=>u.fields.find(d=>d.key===k), val=k=>field(k)&&e[k]!=null&&e[k]!==''?Xe(field(k),e[k],r):null, cell=(k,title,suffix='')=>h('div',{key:k,'data-fact':k,'data-tone':field(k)?$d(field(k)):undefined},h('small',null,field(k)&&h(Qr,{field:k,f:field(k)}),title),h('strong',null,k==='assignee'?(team.find(v=>v.id===e.assignee)?.name||'—'):val(k)!=null?String(val(k))+suffix:'—')), coords=[e.latitude,e.longitude], valid=coords.every((v,i)=>v!=null&&String(v).trim()!==''&&Number.isFinite(Number(v))&&Math.abs(Number(v))<=(i?180:90));
 return h('div',{className:'pd6'},h('style',null,`dialog.mm-shell[open][data-size=wide]:has(.pd6)>.modal-scroll{display:block!important;overflow-y:auto!important;flex:1 1 auto!important;min-height:0!important;padding:0!important}dialog.mm-shell[open][data-size=wide]:has(.pd6)>footer{overflow:visible!important;height:auto!important;flex:0 0 auto!important;flex-wrap:wrap}dialog.mm-shell[open][data-size=wide]:has(.pd6)>footer button{margin:0}.pd6{--stage:clamp(52px,20dvh,145px);box-sizing:border-box;width:100%;min-height:0;display:grid;grid-template-rows:auto auto;gap:clamp(6px,2vh,16px);padding:clamp(8px,2vh,18px) clamp(10px,3vw,34px);color:var(--mp-text)}.pd6-media{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,3vw,28px)}.pd6-media>div{min-width:0}.pd6-media b{display:block;margin-bottom:6px;font-weight:550}.pd6-media section{margin:0;padding:0;border:0;display:block}.pd6-stage,.pd6-map{box-sizing:border-box;height:var(--stage)!important;overflow:hidden;border:1px solid var(--mp-line,#d9e1df);border-radius:9px;background:#ebefeb}.pd6-stage{position:relative;display:grid;place-items:center}.pd6-stage img{height:100%;width:100%;min-height:0;object-fit:contain}.pd6-stage button{position:absolute;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:32px;height:32px;min-height:0;padding:0;right:5px}.pd6-stage button:last-child{right:auto;left:5px}.pd6-media small,.pd6-media section>a{display:inline-block;font-size:.85em;margin-top:4px} .pd6 .pd6-info>.property-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));direction:rtl;gap:0 clamp(12px,3vw,28px);padding:0;margin:0;background:transparent}.pd6 .pd6-info>.property-facts>div{min-width:0;grid-column:auto;padding:12px 0;border-bottom:1px solid var(--mp-line,#ddd);overflow-wrap:anywhere}.pd6-info .property-facts strong{display:block;margin-top:4px}@media(max-width:520px){.pd6 .pd6-info>.property-facts,.pd6-media{grid-template-columns:minmax(0,1fr)}}.pd6-coords{display:inline-block;margin-inline:6px;font-size:.75em;font-weight:400;opacity:.72}.pd6 .property-history{margin:8px 0}@media(max-height:450px){.pd6{--stage:48px;gap:4px;padding-block:4px}.pd6-media b{margin:0}.pd6-lead{padding:4px 0}}`),h('div',{className:'pd6-media'},h('div',null,h('b',null,'گالری ملک'),h(Pd6Gallery,{key:e.id,value:galleryOf(e)})),h('div',null,h('b',null,'موقعیت ملک',valid&&h('bdi',{dir:'ltr',className:'pd6-coords'},coords.map(Number).join(', '))),h(DetailPin,{lat:e.latitude,lon:e.longitude}))),h('div',{className:'pd6-info',role:'region','aria-label':'خلاصه و جزئیات ملک'},h('div',{className:'detail-grid property-facts'},cell('kind','نوع ملک'),cell('owner_id','مالک'),cell('title','نام یا کد داخلی ملک'),cell('built_year','سال ساخت'),cell('area','مساحت',' متر مربع'),cell('rooms','تعداد اتاق'),cell('floor_count','تعداد طبقات ساختمان'),cell('unit_floor','طبقهٔ واحد'),cell('district','محله'),cell('address','نشانی'),cell('elevator','آسانسور'),cell('storage_room','انباری'),cell('parking','پارکینگ'),cell('assignee','مسئول'),cell('note','یادداشت')),history));
}
function VisitDetail({detail,frame,row,ws,related,canEdit,edit,open}) {
  const R=O.default,h=R.createElement, body=R.useRef(null);
  const [compact,setCompact]=R.useState(false),[page,setPage]=R.useState(0),[cursor,setCursor]=R.useState(0);
  R.useLayoutEffect(()=>{const el=body.current, measure=()=>setCompact(el.clientWidth<640 || el.clientHeight<385);measure();const observer=new ResizeObserver(measure);observer.observe(el);return ()=>observer.disconnect()},[]);
  const value=k=>Xe(ne.visits.fields.find(f=>f.key===k),row[k],ws.data)||'—';
  const fact=(label,v)=>h('div',{key:label},h('dt',null,label),h('dd',{title:v},v));
  const group=(title,...facts)=>h('section',{key:title},h('h3',null,title),h('dl',null,...facts));
  const title=value('contact_id'),labels=['زمان‌بندی','ارتباط‌ها','بازخورد','سوابق'];
  const parts=[group(labels[0],fact('شروع',value('starts_at')),fact('پایان',value('ends_at')),fact('وضعیت',value('status')),fact('مسئول',ws.team.find(p=>p.id===row.assignee)?.name||'—')),group(labels[1],fact('بازدیدکننده',title),fact('فایل مرتبط',value('listing_id')))];
  const feedback=h('section',null,h('h3',null,'بازخورد و دلیل رد یا پسند'),row.feedback?h('button',{className:'visit-text',type:'button',title:'نمایش متن کامل بازخورد',onClick:()=>maskanMessage({kind:'info',title:'بازخورد بازدید',message:row.feedback,action:'بستن',cancel:''})},row.feedback):h('p',null,'هنوز بازخوردی ثبت نشده است.'));
  const index=Math.min(cursor,Math.max(0,related.length-1)),pair=related[index];
  const history=h('section',null,h('h3',null,'سوابق مرتبط · '+F.format(related.length)),pair?h('div',{className:'visit-history'},h('button',{type:'button',className:'visit-text',onClick:()=>open(pair[0].key,pair[1])},pair[0].single+' | '+Ee(pair[0].key,pair[1],ws.data)),related.length>1&&h(R.Fragment,null,h('button',{type:'button',disabled:index===0,onClick:()=>setCursor(index-1),'aria-label':'سابقه قبلی'},'‹'),h('small',null,F.format(index+1)+'/'+F.format(related.length)),h('button',{type:'button',disabled:index+1===related.length,onClick:()=>setCursor(index+1),'aria-label':'سابقه بعدی'},'›'))):h('p',null,'هنوز سابقه‌ای برای این بازدید ثبت نشده است.'));
  return h(MaskanModal,{frame,title:'بازدید | '+title,expand:true,extra:{className:'task-detail visit-detail'},heading:h('div',{className:'pc-card-heading task-heading'},h('span',{className:'pc-card-avatar','aria-hidden':true},h(j,{name:'calendar',size:24})),h('small',null,'برنامهٔ بازدید'),h('h2',{title},title))},h('div',{ref:body,className:'modal-scroll task-content'},compact?h(R.Fragment,null,h('nav',{'aria-label':'بخش‌های بازدید'},labels.map((v,i)=>h('button',{key:v,type:'button','aria-pressed':page===i,onClick:()=>setPage(i)},v))),[...parts,feedback,history][page]):h(R.Fragment,null,h('div',{className:'task-pair'},...parts),feedback,history)),h('footer',{className:'mp-foot mm-detail-foot'},detail()));
}
function DemandDetail43({demandId,detail,frame,title,facts,matches,count,history,canEdit,edit}) {
  const el=O.default.createElement,[page,setPage]=O.useState(0);
  const labels=['مشخصات تقاضا','فایل‌های منطبق ('+F.format(count)+')','سوابق مرتبط'];
  const icons=['demands','listings','tasks'];
  return el(MaskanModal,{frame,title:'جزئیات تقاضا | '+title,expand:true,size:'wide',extra:{className:'te13 task22 te-edit demand44'},heading:el('div',{className:'te-identity'},el(j,{name:'demands'}),el('div',null,el('strong',null,'جزئیات تقاضا'),el('small',null,title)),el('a',{href:'/desk/demands?advisor=1&demand='+encodeURIComponent(demandId)},'یافتن فایل مناسب'))},
    el('form',{className:'te-form',onSubmit:event=>event.preventDefault()},
      el('nav',{'aria-label':'بخش‌های جزئیات تقاضا'},labels.map((label,i)=>el('button',{type:'button',key:i,'aria-pressed':page===i,onClick:()=>setPage(i)},el(j,{name:icons[i]}),label))),
      el('div',{key:page,className:'modal-scroll te-body','aria-label':labels[page]},[facts,matches,history][page]),
      el('footer',{className:'mp-foot mm-detail-foot'},detail())));
}
function mmDetailActions({frame,allowed,edit,remove,extras}){
 const R=O.default,h=R.createElement,[busy,setBusy]=R.useState(false),[err,setErr]=R.useState(''),lock=R.useRef(false);
 async function run(){if(lock.current)return;lock.current=true;try{if(!await maskanMessage({kind:'confirm',title:'حذف این مورد؟',message:'رکورد از فهرست فعال کنار می‌رود؛ سوابق مرتبط باقی می‌مانند.'}))return;setBusy(true);await remove()}catch(e){setErr(e.message||'حذف انجام نشد.')}finally{lock.current=false;setBusy(false)}}
 const btn=(label,key,path,click)=>h('button',{type:'button','data-detail-action':key,disabled:busy,onClick:click},h('svg',{width:17,height:17,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:path})),label);
 return h(R.Fragment,null,h('span',{className:'mm-detail-extra'},extras,err&&h('span',{role:'alert'},err)),btn('انصراف','cancel','M6 6l12 12M18 6L6 18',frame.back),allowed&&btn('حذف','delete','M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',run),allowed&&btn('ویرایش','edit','M4 16l-1 5 5-1L20 8l-4-4zM14 6l4 4',edit));}
function Yb({
  frame,
  k: t,
  row: e,
  ws: l,
  close: a,
  edit: n,
  create: i,
  open: s,
  nested: o,
  refresh,
}) {
  function photoLink(value){if(typeof value!=='string')return null;let url;try{url=new URL(value)}catch{return null}return /^https:\/\//i.test(value)&&url.protocol==='https:'&&!url.username&&!url.password&&!/[\s\\]/.test(value)?url:null;}
  const gallery=['photo_url','photo_url_2','photo_url_3'];
  function renderPhoto(d){const photo=photoLink(e[d.key]);return photo ? O.default.createElement('a',{href:photo.href,target:'_blank',rel:'noopener noreferrer',dir:'auto'},d.label+' ('+photo.hostname+')') : 'ثبت نشده';}
  let u = t==='properties'?physicalPropertyModel():t==='demands'?demandFormModel():ne[t],
    r = Object.fromEntries(Object.entries(l.data).map(([k,v])=>[k,[...v,...(l.archivedRefs?.[k]||[])]])),
    c =
      (l.user.role === "admin" ||
        e.assignee === l.user.id ||
        (t === "tasks" &&
          l.user.role === "office_manager" &&
          e.creator_id === l.user.id &&
          l.targets.includes(e.assignee))) &&
      (!['payments','contracts'].includes(t)||(l.user.role==='admin'&&!Object.values(ne).some(meta=>meta.fields.some(f=>f.target===t&&l.data[meta.key]?.some(row=>row[f.key]===e.id)))) ) &&
      !(
        (t === "deals" && e.stage === "won") ||
        (t === "listings" && e.status === "closed")
      ),
    h = Object.values(ne).flatMap((d) =>
      l.data[d.key]
        .filter((y) =>
          d.fields.some((v) => v.target === t && y[v.key] === e.id),
        )
        .map((y) => [d, y]),
    ),
    f = t === "demands" ? Bb(e, l.data.listings, l.data.properties) : [];
  const detail=(extras)=>O.default.createElement(mmDetailActions,{frame,extras,allowed:c&&!e.archived,edit:()=>n(t,e),remove:async()=>{await sl(t==='contacts'?'contact-archive/'+encodeURIComponent(e.id):'archive-record/'+t+'/'+encodeURIComponent(e.id),'PUT',{version:e.version,archived:true});if(!await refresh())throw Error('حذف ثبت شد؛ صفحه را تازه کنید.');a()}});
  const viewWs={...l,data:r};
  if (t === 'visits') return O.default.createElement(VisitDetail,{key:e.id,frame,row:e,detail,ws:viewWs,related:h,canEdit:c,edit:n,open:s});
  if (t === "tasks") return O.default.createElement(TaskDetail, {frame, row:e, detail,ws:viewWs, related:h, canEdit:c, edit:n, create:i, open:s});
  if (t === "contacts")
    return O.default.createElement(MaskanPersonCard, {
      frame,
      refresh: refresh,
      detail,person: e,
      ws: l,
      related: h,
      canEdit: c,
      close: a,
      nested: o,
      edit: n,
      create: i,
      open: s,
    });
  const history=O.default.createElement(
      "section",
      {
        className: "property-history",
        "aria-label":
          "\u0633\u0648\u0627\u0628\u0642 \u0645\u0631\u062A\u0628\u0637",
      },
      O.default.createElement(
        "h3",
        null,
        "\u0633\u0648\u0627\u0628\u0642 \u0645\u0631\u062A\u0628\u0637 ",
        O.default.createElement("small", null, F.format(h.length)),
      ),
      h.length
        ? h.map(([d, y]) =>
            O.default.createElement(
              "button",
              {
                type: "button",
                key: d.key + ":" + y.id,
                onClick: () => s(d.key, y),
              },
              O.default.createElement(j, { name: d.key }),
              O.default.createElement(
                "span",
                null,
                O.default.createElement("small", null, d.single),
                O.default.createElement("b", null, Ee(d.key, y, r)),
              ),
              O.default.createElement("i", { "aria-hidden": "true" }, "\u2039"),
            ),
          )
        : O.default.createElement(
            "p",
            null,
            "\u0647\u0646\u0648\u0632 \u0633\u0627\u0628\u0642\u0647\u200C\u0627\u06CC \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 ",
            u.single,
            " \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.",
          ),
    );
  if(t==='payments'){
    const el=O.default.createElement,title=Ee(t,e,r),fact=(name,value)=>el('div',{key:name},el('dt',null,name),el('dd',null,value));
    const row=key=>{const field=u.fields.find(z=>z.key===key);return fact(field.label,Xe(field,e[key],r)+(field.type==='money'&&e[key]!=null?' تومان':''))};
    const card=(name,...rows)=>el('section',null,el('h3',null,name),el('dl',null,...rows));
    return el(MaskanModal,{frame,title,expand:true,size:'wide',extra:{className:'task-detail'},heading:el('div',{className:'pc-card-heading task-heading'},el('span',{className:'pc-card-avatar','aria-hidden':true},el(j,{name:'payments',size:24})),el('small',null,'دریافت‌ها'),el('h2',{title},title))},
      el('div',{className:'modal-scroll task-content'},el('div',{className:'task-pair'},card('مشخصات رسید',row('receipt'),row('contract_id'),fact('مسئول',l.team.find(p=>p.id===e.assignee)?.name||'—')),card('اطلاعات وصول',row('amount'),row('paid_on'))),el('section',null,el('h3',null,'یادداشت'),el('p',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}},String(e.note??'').trim()||'یادداشتی ثبت نشده است.')), !c&&el('p',{className:'notice'},'این دریافت سابقهٔ وابسته دارد و قابل ویرایش یا حذف نیست.'),history),el('footer',{className:'mp-foot mm-detail-foot'},detail()));
  }
  if(t==='contracts'){
    const el=O.default.createElement,title=Ee(t,e,r),fact=(name,value)=>el('div',{key:name},el('dt',null,name),el('dd',null,value));
    const row=key=>{const field=u.fields.find(z=>z.key===key);return fact(field.label,Xe(field,e[key],r)+(field.type==='money'&&e[key]!=null?' تومان':''))};
    const card=(name,...rows)=>el('section',null,el('h3',null,name),el('dl',null,...rows));
    const received=r.payments.filter(p=>p.contract_id===e.id).reduce((sum,p)=>sum+p.amount,0);
    return el(MaskanModal,{frame,title,expand:true,size:'wide',extra:{className:'task-detail'},heading:el('div',{className:'pc-card-heading task-heading'},el('span',{className:'pc-card-avatar','aria-hidden':true},el(j,{name:'contracts',size:24})),el('small',null,'قراردادها'),el('h2',{title},title))},
      el('div',{className:'modal-scroll task-content'},el('div',{className:'task-pair'},card('مشخصات قرارداد',row('code'),row('deal_id'),fact('مسئول',l.team.find(p=>p.id===e.assignee)?.name||'—')),card('تاریخ‌ها و کمیسیون',row('signed_on'),row('end_on'),row('commission'),fact('ماندهٔ کمیسیون',F.format(e.commission-received)+' تومان'))),el('section',null,el('h3',null,'خلاصه تعهدات'),el('p',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}},String(e.terms??'').trim()||'تعهدی ثبت نشده است.')), !c&&el('p',{className:'notice'},'این قرارداد دارای وصولی یا سابقهٔ وابسته است و قابل ویرایش یا حذف نیست.'),history),el('footer',{className:'mp-foot mm-detail-foot'},detail()));
  }
  if(t==='deals') {
    const el=O.default.createElement,title=Ee(t,e,r), field=k=>u.fields.find(f=>f.key===k);
    const fact=(label,value)=>el('div',{key:label},el('dt',null,label),el('dd',null,value));
    const row=k=>fact(field(k).label,Xe(field(k),e[k],r));
    const card=(name,...rows)=>el('section',null,el('h3',null,name),el('dl',null,...rows));
    const note=(name,k,empty)=>el('section',null,el('h3',null,name),el('p',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}},String(e[k]??'').trim()||empty));
    const contract=l.user.role==='admin'&&!['won','lost'].includes(e.stage)&&el('button',{type:'button',onClick:()=>i('contracts',{deal_id:e.id})},'ثبت قرارداد');
    return el(MaskanModal,{frame,title,expand:true,size:'wide',extra:{className:'task-detail'},heading:el('div',{className:'pc-card-heading task-heading'},el('span',{className:'pc-card-avatar','aria-hidden':true},el(j,{name:'deals',size:24})),el('small',null,'پرونده‌های معامله'),el('h2',{title},title))},
      el('div',{className:'modal-scroll task-content'},el('div',{className:'task-pair'},card('مشخصات پرونده',row('contact_id'),row('listing_id')),card('وضعیت و پیگیری',row('stage'),row('follow_on'),fact('مسئول',l.team.find(p=>p.id===e.assignee)?.name||'—'))),note(field('next_step').label,'next_step','توضیحی ثبت نشده است.'),note(field('terms').label,'terms','شرط یا پیشنهادی ثبت نشده است.'),history),
      el('footer',{className:'mp-foot mm-detail-foot'},detail(contract)));
  }
  if(t==='listings') {
    const el=O.default.createElement, title=Ee(t,e,r);
    const fact=key=>{const field=u.fields.find(item=>item.key===key); if(!field)return null;
      const value=Xe(field,e[key],r);
      return el('div',{key},el('dt',null,field.label),el('dd',null,value,field.type==='money'&&e[key]!=null&&e[key]!==''?' تومان':''));};
    const card=(label,keys)=>el('section',null,el('h3',null,label),el('dl',null,keys.map(fact)));
    const action=(label,type)=>el('button',{type:'button',onClick:()=>i(type,{listing_id:e.id})},label);
    return el(MaskanModal,{frame,title,expand:true,size:'wide',extra:{className:'task-detail'},heading:el('div',{className:'pc-card-heading task-heading'},el('span',{className:'pc-card-avatar','aria-hidden':true},el(j,{name:'listings',size:24})),el('small',null,'فایل‌های عرضه'),el('h2',{title},title))},
      el('div',{className:'modal-scroll task-content'},el('div',{className:'task-pair'},card('مشخصات عرضه',['property_id','kind','status']),card('قیمت و تأیید موجودی',[...(e.kind==='rent'?['deposit','rent']:['price']),'verified'])),
        el('section',null,el('h3',null,'توضیحات و شرایط بازدید'),el('p',{style:{whiteSpace:'pre-wrap'}},String(e.visit_terms??'').trim()||'شرایط بازدید برای این فایل ثبت نشده است.')),history),
      el('footer',{className:'mp-foot mm-detail-foot'},detail(e.status==='active'&&el(O.default.Fragment,null,action('تنظیم بازدید','visits'),action('شروع مذاکره','deals')))));
  }
  const facts=t==='properties'?O.default.createElement(Pd6Body,{key:e.id,row:e,model:u,data:r,team:l.team,photo:renderPhoto,history}):
    O.default.createElement(
      "div",
      { className: "detail-grid property-facts" },
      u.fields.map((d) =>
        O.default.createElement(
          "div",
          { key: d.key, "data-tone": $d(d), "data-fact": d.key },
          O.default.createElement(
            "small",
            null,
            O.default.createElement(Qr, { field: d.key, f: d }),
            d.label,
          ),
          O.default.createElement(
            "strong",
            null,
            t==='properties' && gallery.includes(d.key) ? renderPhoto(d) : t==='properties' && ['elevator','storage_room'].includes(d.key) && !e[d.key] ? 'نامشخص' : Xe(d, e[d.key], r),
            d.type === "money" && e[d.key] != null
              ? " \u062A\u0648\u0645\u0627\u0646"
              : "",
          ),
        ),
      ),
      O.default.createElement(
        "div",
        null,
        O.default.createElement(
          "small",
          null,
          O.default.createElement(Qr, { field: "assignee" }),
          "\u0645\u0633\u0626\u0648\u0644",
        ),
        O.default.createElement(
          "strong",
          null,
          l.team.find((d) => d.id === e.assignee)?.name,
        ),
      ),
      t === "contracts" &&
        O.default.createElement(
          "div",
          { "data-tone": "spec" },
          O.default.createElement(
            "small",
            null,
            O.default.createElement(j, { name: "payments" }),
            "\u0645\u0627\u0646\u062F\u0647\u0654 \u06A9\u0645\u06CC\u0633\u06CC\u0648\u0646",
          ),
          O.default.createElement(
            "strong",
            null,
            F.format(
              e.commission -
                r.payments
                  .filter((d) => d.contract_id === e.id)
                  .reduce((d, y) => d + y.amount, 0),
            ),
            " \u062A\u0648\u0645\u0627\u0646",
          ),
        ),
    );
    const matches=t === "demands" &&
      O.default.createElement(
        "section",
        { className: "property-history" },
        O.default.createElement(
          "h3",
          null,
          "\u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u0645\u0646\u0637\u0628\u0642 (",
          F.format(f.length),
          ")",
        ),
        O.default.createElement(
          "p",
          { className: "hint" },
          "\u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644 \u0645\u0637\u0627\u0628\u0642 \u0634\u0631\u0648\u0637 \u062B\u0628\u062A\u200C\u0634\u062F\u0647\u060C \u0628\u0647 \u062A\u0631\u062A\u06CC\u0628 \u0622\u062E\u0631\u06CC\u0646 \u062A\u0623\u06CC\u06CC\u062F.",
        ),
        f.map((d) =>
          O.default.createElement(
            "button",
            { key: d.id, onClick: () => s("listings", d) },
            O.default.createElement(j, { name: "listings" }),
            O.default.createElement("span", null, Ee("listings", d, r)),
            O.default.createElement("i", { "aria-hidden": "true" }, "\u2039"),
          ),
        ),
        !f.length &&
          O.default.createElement(
            re,
            null,
            "\u0641\u0627\u06CC\u0644\u06CC \u0645\u0646\u0637\u0628\u0642 \u0628\u0627 \u0627\u06CC\u0646 \u0634\u0631\u0627\u06CC\u0637 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.",
          ),
      );
    if(t==='demands')return O.default.createElement(DemandDetail43,{key:e.id,demandId:e.id,frame,title:Ee(t,e,r),facts,matches,count:f.length,history,detail,canEdit:c,edit:()=>n(t,e)});
    return O.default.createElement(mmDialog,{frame,icon:t,title:u.single+' | '+Ee(t,e,r),nested:o,close:a},facts,
    t!=='properties' && history,
    O.default.createElement(
      "footer",
      {className:"mm-detail-foot"},detail(O.default.createElement(O.default.Fragment,null,
      t === "tasks" &&
        Kd(e, l).length > 0 &&
        O.default.createElement(
          "button",
          {
            onClick: () =>
              i("tasks", {
                parent_id: e.id,
                assignee: "",
                due_at: e.due_at,
                contact_id: e.contact_id,
                listing_id: e.listing_id,
              }),
          },
          "\u062A\u0639\u0631\u06CC\u0641 \u0632\u06CC\u0631\u06A9\u0627\u0631",
        ),
      t === "properties" && O.default.createElement("button", {onClick: () => i("listings", {property_id:e.id})}, "عرضهٔ این ملک"),
      t === "contacts" &&
        O.default.createElement(
          O.default.Fragment,
          null,
          O.default.createElement(
            "button",
            { onClick: () => i("tasks", { contact_id: e.id }) },
            "\u062B\u0628\u062A \u067E\u06CC\u06AF\u06CC\u0631\u06CC",
          ),
          O.default.createElement(
            "button",
            { onClick: () => i("demands", { contact_id: e.id }) },
            "\u062B\u0628\u062A \u062A\u0642\u0627\u0636\u0627",
          ),
        ),
      t === "listings" &&
        e.status === "active" &&
        O.default.createElement(
          O.default.Fragment,
          null,
          O.default.createElement(
            "button",
            { onClick: () => i("visits", { listing_id: e.id }) },
            "\u062A\u0646\u0638\u06CC\u0645 \u0628\u0627\u0632\u062F\u06CC\u062F",
          ),
          O.default.createElement(
            "button",
            { onClick: () => i("deals", { listing_id: e.id }) },
            "\u0634\u0631\u0648\u0639 \u0645\u0630\u0627\u06A9\u0631\u0647",
          ),
        ),
      t === "deals" &&
        l.user.role === "admin" &&
        !["won", "lost"].includes(e.stage) &&
        O.default.createElement(
          "button",
          { onClick: () => i("contracts", { deal_id: e.id }) },
          "\u062B\u0628\u062A \u0642\u0631\u0627\u0631\u062F\u0627\u062F",
        ),
      )),
    ),
  );
}
