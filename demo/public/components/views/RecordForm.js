function jb({
  frame,
  k: t,
  row: e,
  preset: l = {},
  ws: a,
  onDone: n, onNew,
  close: i,
  nested: s,
}) {
  /* listing-create-tabs-v1 */
  const listingTabs=t==='listings',[listingTab,selectListingTab]=O.default.useState(0),invalidPending=O.default.useRef(false);
  function revealListingError(ev){const input=ev.target,section=input.closest('[data-listing-step]');if(!section||invalidPending.current==='report')return;ev.preventDefault();if(invalidPending.current)return;invalidPending.current=true;selectListingTab(Number(section.dataset.listingStep));requestAnimationFrame(()=>{try{invalidPending.current='report';input.focus();input.reportValidity?.()}finally{invalidPending.current=false}})}
  let o = t==='properties'?physicalPropertyModel():t==='demands'?demandFormModel():ne[t],
    u = zt().slice(0, 10),
    [r, c] = (0, O.useState)(() =>
      Object.assign(
        Object.fromEntries(
          o.fields.map((E) => [
            E.key,
            E.choices
              ? Object.keys(E.choices)[0]
              : ["signed_on", "paid_on", "verified"].includes(E.key)
                ? u
                : "",
          ]),
        ),
        { assignee: a.user.id },
        e,
        l,
      ),
    ),
    [h, f] = (0, O.useState)(!1),
    [d, y] = (0, O.useState)(""),
    [v, b] = (0, O.useState)(""),
    [p, g] = (0, O.useState)(""),
    [m, _] = (0, O.useState)(!1),
    x = (E, S) => c((k) => ({ ...k, [E]: S })),
    M = async (E) => {
      E.preventDefault();
      const another=!e && E.nativeEvent?.submitter?.value==='new';
      let S = E.currentTarget.querySelector('[data-missing="yes"]');
      if (S) {
        (g(
          "\u0644\u0637\u0641\u0627\u064B \u062A\u0627\u0631\u06CC\u062E \u0627\u0644\u0632\u0627\u0645\u06CC \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.",
        ),
          S.focus());
        return;
      }
      (_(!0), g(""));
      try {
        let k = await sl(
          "records/" + t + (e ? "/" + e.id : ""),
          e ? "PUT" : "POST",
          { ...r, ...(h ? { followup: { title: d, due_at: v } } : {}) },
        );
        await maskanMessage({kind:'success',title:'ذخیره شد',message:'اطلاعات با موفقیت ذخیره شد.'});
        if(another) await onNew(k.id); else await n(k.id);
      } catch (k) {
        g(k.message||'وضعیت اتصال را بررسی کنید.');
      } finally {
        _(!1);
      }
    };
  const [ownerMode,setOwnerMode]=O.useState(''), [query,setQuery]=O.useState(''), [added,setAdded]=O.useState([]);
  const [taskTab,setTaskTab]=O.useState(0);
  const [lookup,setLookup]=O.useState('');
  function T(E) {
    if (
      t === "tasks" &&
      !qr(e, a.user) &&
      !["status", "result"].includes(E.key)
    )
      return O.default.createElement(
        "div",
        { key: E.key },
        O.default.createElement("small", null, E.label),
        O.default.createElement("p", null, Xe(E, r[E.key], a.data)),
      );
    if (R4(t, E, r.kind)) return null;
    let S = r[E.key] ?? "",
      k =
        E.required ||
        (t === "deals" && E.key === "follow_on" && r.stage !== "lost") ||
        (E.key === "result" && ["done", "help"].includes(r.status)) ||
        (E.key === "feedback" && r.status === "done"),
      B = {
        value: S,
        required: k,
        onChange: (q) => x(E.key, q.target.value),
        name: E.key,
        disabled: !!(
          e &&
          t === "listings" &&
          ["property_id", "kind"].includes(E.key)
        ),
      },
      K;
    if(t==='properties' && E.key==='owner_id'){
      const el=O.default.createElement, people=[...added.filter(p=>!a.data.contacts.some(q=>q.id===p.id)),...a.data.contacts].filter(p=>!p.archived||p.id===S);
      const norm=v=>String(v??'').normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[\s\u200c-]/g,'').toLowerCase();
      const matches=people.filter(p=>[p.name,p.phone].some(v=>norm(v).includes(norm(query))));
      const btn=(text,fn,props={})=>el('button',{type:'button',disabled:m,onClick:fn,...props},text);
      return el('div',{key:E.key,className:'pr-owner-field'},el('div',{className:'pr-owner-actions'},el('label',null,E.label,btn(people.find(p=>p.id===S)?.name||'انتخاب مالک',()=>{setQuery('');setOwnerMode('search')})),btn(el('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true},el('circle',{cx:10,cy:10,r:6}),el('path',{d:'m15 15 6 6'})),()=>{setQuery('');setOwnerMode(ownerMode==='search'?'':'search')},{className:'pr-owner-toggle',title:'جست‌وجوی مالک','aria-label':'جست‌وجوی مالک','aria-expanded':ownerMode==='search'}),btn('＋',()=>setOwnerMode('create'),{title:'افزودن مالک','aria-label':'افزودن مالک'})),ownerMode==='search'&&el(PropertyOwnerDialog,{close:()=>setOwnerMode('')},el('input',{autoFocus:true,'aria-label':'جست‌وجوی مالک با نام یا موبایل',placeholder:'نام یا موبایل',value:query,onChange:ev=>setQuery(ev.target.value),onKeyDown:ev=>{if(ev.key==='Enter')ev.preventDefault()}}),el('div',{className:'pr-owner-results'},matches.length?matches.map(p=>btn([p.name,p.phone].filter(Boolean).join(' — '),()=>{x(E.key,p.id);setOwnerMode('')},{key:p.id})):'شخصی پیدا نشد.')));
    }
    if(t==='properties'&&['parking','storage_room','elevator'].includes(E.key))return O.default.createElement('div',{key:E.key,className:'pr-switch-field'},O.default.createElement('span',null,E.label),O.default.createElement('button',{type:'button',role:'switch','aria-label':E.label,'aria-checked':S==='yes',disabled:m,onClick:()=>x(E.key,S==='yes'?'no':'yes')},S==='yes'?'دارد':S==='no'?'ندارد':'نامشخص'));
    if(t==='contracts'&&e&&E.key==='deal_id')return O.default.createElement('label',{key:E.key},E.label,O.default.createElement('input',{readOnly:true,value:Ee('deals',a.data.deals.find(d=>d.id===e.deal_id),a.data)}));
    if (E.type === "ref") {
      let q = a.data[E.target];
      if (E.target === "contacts")
        q = q.filter((y) => !y.archived || y.id === e?.[E.key]);
      (E.key === "deal_id" &&
        (q = q.filter(
          (Y) =>
            !["won", "lost"].includes(Y.stage) &&
            a.data.listings.find((bt) => bt.id === Y.listing_id)?.status ===
              "active",
        )),
        E.key === "listing_id" &&
          ["visits", "deals"].includes(t) &&
          (q = q.filter((Y) => Y.status === "active" || S === Y.id)),
        (K = O.default.createElement(
          O.default.Fragment,
          null,
          O.default.createElement(
            "select",
            { ...B },
            O.default.createElement(
              "option",
              { value: "" },
              "\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F",
            ),
            q.map((Y) =>
              O.default.createElement(
                "option",
                { key: Y.id, value: Y.id },
                Ee(E.target, Y, a.data),
              ),
            ),
          ),
          !q.length &&
            O.default.createElement(
              "small",
              null,
              "\u0627\u0628\u062A\u062F\u0627 \u06CC\u06A9 \u0645\u0648\u0631\u062F \u062F\u0631 \xAB",
              ne[E.target].label,
              "\xBB \u062B\u0628\u062A \u06A9\u0646\u06CC\u062F.",
            ),
        )));
      if(e&&t==='tasks'&&['contact_id','listing_id'].includes(E.key)){
        const el=O.default.createElement,title='جست‌وجوی '+E.label;
        const norm=text=>String(text??'').normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c]+/g,'').toLowerCase();
        const matches=lookup===E.key?q.filter(item=>norm(Ee(E.target,item,a.data)).includes(norm(query))):[];
        return el('div',{key:E.key,className:'te-lookup'},el('label',null,E.label,K),
          el('button',{type:'button',title,'aria-label':title,onClick:()=>{setQuery('');setLookup(E.key)}},el('svg',{width:18,height:18,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true},el('circle',{cx:10,cy:10,r:6}),el('path',{d:'m15 15 6 6'}))),
          lookup===E.key&&el('dialog',{className:'te-picker','aria-label':title,ref:dialog=>{if(dialog&&!dialog.open)dialog.showModal()},onCancel:event=>{event.preventDefault();event.stopPropagation();setLookup('')},onKeyDown:event=>event.stopPropagation()},
            el('strong',null,title),el('button',{type:'button',onClick:()=>setLookup('')},'بستن'),
            el('input',{autoFocus:true,type:'search',value:query,'aria-label':title,placeholder:'جست‌وجو…',onChange:event=>setQuery(event.target.value),onKeyDown:event=>{if(event.key==='Enter')event.preventDefault()}}),
            el('div',{className:'te-matches'},matches.length?matches.map(item=>el('button',{type:'button',key:item.id,onClick:()=>{x(E.key,item.id);setLookup('')}},Ee(E.target,item,a.data))):'موردی پیدا نشد.')));
      }
    } else if (E.choices)
      K = O.default.createElement(
        "select",
        { ...B },
        Object.entries(E.choices)
          .filter(
            ([q]) =>
              !(
                (t === "tasks" && q === "cancelled" && !qr(e, a.user)) ||
                (t === "deals" && q === "won") ||
                (t === "listings" && q === "closed")
              ),
          )
          .map(([q, Y]) =>
            O.default.createElement("option", { key: q, value: q }, Y),
          ),
      );
    else {
      if (["date", "datetime"].includes(E.type))
        return O.default.createElement(
          "div",
          { key: E.key, className: "pd-field" },
          O.default.createElement(
            "span",
            { className: "fact-caption", "data-tone": $d(E) },
            O.default.createElement(Qr, { field: E.key, f: E }),
            E.label,
            k ? " *" : "",
          ),
          O.default.createElement(Xr, {
            label: E.label,
            required: k,
            value: S,
            timed: E.type === "datetime",
            shortClock: t==='visits' || (t==='tasks' && !!e),
            change: (q) => x(E.key, q),
          }),
        );
      E.type === "long"
        ? (K = O.default.createElement("textarea", {
            ...B,
            rows: "3",
            maxLength: "3000",
          }))
        : (K = O.default.createElement(
            O.default.Fragment,
            null,
            O.default.createElement("input", {
              ...B,
              dir: ["number", "date", "datetime", "phone", "money"].includes(
                E.type,
              )
                ? "ltr"
                : "rtl",
              type:
                { datetime: "datetime-local", date: "date", phone: "tel" }[
                  E.type
                ] ?? "text",
              inputMode: ["money", "number"].includes(E.type)
                ? "numeric"
                : void 0,
              ...(t==='properties' && ['latitude','longitude'].includes(E.key) ? {dir:"ltr",placeholder:E.key==='latitude'?"35.6892":"51.3890"} : {}),
              maxLength: ['photo_url','photo_url_2','photo_url_3'].includes(E.key) ? 2048 : 240,
              ...(['photo_url','photo_url_2','photo_url_3'].includes(E.key)?{type:'url',dir:'ltr',placeholder:'https://example.com/photo.jpg'}:{}),
            }),
            ["date", "datetime"].includes(E.type) &&
              S &&
              O.default.createElement(
                "small",
                null,
                Tt(S, E.type === "datetime"),
              ),
          ));
    }
    return O.default.createElement(
      "label",
      { key: E.key, className: E.type === "long" ? "full" : "" },
      O.default.createElement(
        "span",
        { className: "fact-caption", "data-tone": $d(E) },
        O.default.createElement(Qr, { field: E.key, f: E }),
        E.label,
        E.type === "money" ? " (\u062A\u0648\u0645\u0627\u0646)" : "",
        k ? " *" : "",
      ),
      K,
    );
  }
  let N =
    t === "properties"
      ? [
          [
            "\u0647\u0648\u06CC\u062A \u0648 \u0645\u0627\u0644\u06A9\u06CC\u062A",
            "properties",
            ["title", "kind", "owner_id"],
          ],
          [
            "\u0645\u0648\u0642\u0639\u06CC\u062A \u0648 \u0646\u0634\u0627\u0646\u06CC",
            "home",
            ["district", "address", "latitude", "longitude"],
          ],
          ["گالری ملک", "properties", ["photo_url", "photo_url_2", "photo_url_3"]],
          [
            "\u0645\u0634\u062E\u0635\u0627\u062A \u0648 \u0627\u0645\u06A9\u0627\u0646\u0627\u062A",
            "demands",
            ["area", "rooms", "parking", "built_year", "unit_floor", "floor_count", "elevator", "storage_room"],
          ],
        ]
      : [
          [
            "\u0627\u0637\u0644\u0627\u0639\u0627\u062A " + o.single,
            t,
            o.fields.filter((E) => E.type !== "long").map((E) => E.key),
          ],
        ];
  if(listingTabs){const money=['price','rent','deposit'],keys=N.flatMap(group=>group[2]);N=[['مشخصات عرضه','listings',keys.filter(k=>!money.includes(k))],['قیمت و شرایط مالی','contracts',keys.filter(k=>money.includes(k))]].filter(group=>group[2].length)}
  /* deal-create-layout-v1 */
  const dc=false,[dcPage,dcSet]=O.default.useState(0),dcPending=O.default.useRef(false),dcEl=O.default.createElement;
  function dcInvalid(ev){const input=ev.target,panel=input.closest('[data-dc]');if(!panel||dcPending.current==='report')return;ev.preventDefault();if(dcPending.current)return;dcPending.current=true;dcSet(Number(panel.dataset.dc));requestAnimationFrame(()=>{try{dcPending.current='report';input.focus();input.reportValidity?.()}finally{dcPending.current=false}})}
  function dcPanel(i){return dc?{'data-dc':i,hidden:dcPage!==i}:{} }
  /* deal-create-visit-layout-v2 */
  const dv=t==='deals'&&!e,[dvPage,dvGo]=O.useState(0),dvEl=O.default.createElement;
  function dvSubmit(ev){const bad=ev.currentTarget.querySelector(':invalid,[data-missing="yes"]');if(!bad)return M(ev);ev.preventDefault();const panel=bad.closest('[data-dv]');if(panel)dvGo(+panel.dataset.dv);requestAnimationFrame(()=>{bad.focus();if(bad.matches('[data-missing="yes"]'))g('تاریخ الزامی را انتخاب کنید.');else bad.reportValidity?.()})}
  function dvLayout(){const el=dvEl,names=['اطلاعات پرونده','زمان‌بندی','توضیحات و پیگیری',...(h?['پیگیری بعدی']:[])],icons=['deals','calendar','contracts','tasks'], panel=(i,...children)=>el('section',{'data-dv':i,hidden:i!==dvPage,'aria-label':names[i]},...children), date=z=>z.key==='follow_on'||['date','datetime'].includes(z.type);
  return el('div',{className:'dv-create',dir:'rtl'},el('style',null,'.dv-create nav{display:flex;border-bottom:1px solid #8884}.dv-create nav button{flex:1;display:flex;align-items:center;justify-content:center;gap:.5rem;border:0;border-bottom:3px solid transparent;border-radius:0;background:transparent;color:inherit;padding:1rem .35rem}.dv-create nav button[aria-pressed=true]{border-bottom-color:currentColor;font-weight:bold}.dv-create section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;gap:1rem;padding:1.3rem;min-height:min(40vh,330px)}.dv-create [hidden]{display:none!important}.dv-create section>*{min-width:0}.dv-create section :is(textarea,select,input:not([type=checkbox])){max-width:100%;box-sizing:border-box}.dv-create .full,.dv-create .dv-toggle,.dv-create label:has(textarea){grid-column:1/-1}.dv-create .dv-toggle{justify-self:start;display:inline-flex;align-items:center;gap:.5rem;border:1px solid #8885;background:#8881;padding:.5rem .75rem;border-radius:.6rem}.dv-toggle input{margin:0;width:auto}.dv-create~footer{direction:ltr;justify-content:flex-start}.dv-create~footer button{direction:rtl}@media(max-width:640px){.dv-create nav{flex-wrap:wrap}.dv-create nav button{flex-basis:45%}.dv-create section{grid-template-columns:minmax(0,1fr)}}'),el('nav',{'aria-label':'بخش‌های ثبت پرونده'},names.map((name,i)=>el('button',{key:name,type:'button','aria-pressed':dvPage===i,onClick:()=>dvGo(i)},el(j,{name:icons[i]}),name))),panel(0,...o.fields.filter(z=>!date(z)&&z.type!=='long').map(T)),panel(1,...o.fields.filter(date).map(T)),panel(2,...o.fields.filter(z=>z.type==='long').map(T),a.user.role==='admin'&&el('label',null,'مسئول',el('select',{value:r.assignee,onChange:E=>x('assignee',E.target.value)},a.team.filter(z=>z.active).map(z=>el('option',{key:z.id,value:z.id},z.name)))),el('label',{className:'dv-toggle'},el('input',{type:'checkbox',checked:h,onChange:E=>f(E.target.checked)}),'هم‌زمان وظیفهٔ پیگیری بعدی ساخته شود')),h&&panel(3,el('label',null,'عنوان پیگیری بعدی *',el('input',{value:d,required:true,onChange:E=>y(E.target.value)})),el('div',{className:'pd-field'},'موعد پیگیری بعدی *',el(Xr,{label:'موعد پیگیری بعدی',timed:true,value:v,change:b,required:true}))));}
  const baseline = O.useRef(r);
  const mmDirty =
    JSON.stringify(baseline.current) !== JSON.stringify(r) || h || !!d || !!v;
  const mmCancel = async () => {
    if (!m && (!frame || !mmDirty || await maskanMessage({kind:'confirm',title:'خروج بدون ذخیره؟',message:'تغییرات این فرم ذخیره نشده‌اند.'}))) i();
  };
  const localEntry=O.useRef({prev:s}).current;
  if(t==='properties') return O.default.createElement(O.default.Fragment,null,O.default.createElement(MaskanPropertyForm,{frame:frame||{entry:localEntry,back:i,all:i},row:e,groups:N,gallery:galleryOf(r),changeGallery:g=>x('galleryDraft',g),work:_,fields:o.fields,renderField:T,address:r.address,lat:r.latitude,lon:r.longitude,pick:(latitude,longitude,address)=>c(prev=>({...prev,latitude,longitude,address})),team:a.team,admin:a.user.role==='admin',assignee:r.assignee,setAssignee:value=>x('assignee',value),cancel:mmCancel,save:M,busy:m,dirty:mmDirty,error:p}),ownerMode==='create'&&O.default.createElement(pcForm,{ws:a,nested:true,preset:{category:'owner'},close:()=>setOwnerMode(''),onDone:(id,person)=>{setAdded(prev=>[...prev,{...person,id}]);x('owner_id',id);setOwnerMode('')}}));
  if(t==='demands'){
    const el=O.default.createElement, title=e?'ویرایش تقاضا':'ثبت تقاضا';
    const pages=['متقاضی','مشخصات ملک'];
    const step=k=>['contact_id','kind','status'].includes(k)?0:['property_kind','district','min_area','rooms','built_year','unit_floor','floor_count','parking','elevator','storage_room'].includes(k)?1:['budget','max_deposit','max_rent'].includes(k)?2:3;
    function submit(ev){
      ev.preventDefault(); const bad=ev.currentTarget.querySelector(':invalid');
      if(!bad)return M(ev);
      setTaskTab(Number(bad.closest('[data-step]').dataset.step));
      requestAnimationFrame(()=>{bad.focus();bad.reportValidity()});
    }
    return el(MaskanModal,{frame:frame||{entry:localEntry,back:i,all:i},title,expand:true,size:'wide',dirty:mmDirty,blocked:m,extra:{className:'te13 task22 demand40'}},
      el('form',{className:'te-form',onSubmit:submit,noValidate:true},
        el('nav',{'aria-label':'بخش‌های تقاضا'},pages.map((name,j)=>el('button',{key:name,type:'button','aria-pressed':taskTab===j,onClick:()=>setTaskTab(j)},name))),
        el('div',{className:'modal-scroll te-body'},pages.map((name,j)=>el('section',{key:name,'aria-label':name,'data-step':j,hidden:taskTab!==j,className:'te-grid'},...o.fields.filter(z=>step(z.key)===j).map(T),el('h3',{className:'demand-subheading'},j===0?'بودجه':'یادداشت'),...o.fields.filter(z=>step(z.key)===j+2).map(T),j===1&&a.user.role==='admin'&&el('label',null,'مسئول',el('select',{value:r.assignee,onChange:ev=>x('assignee',ev.target.value)},a.team.filter(person=>person.active).map(person=>el('option',{key:person.id,value:person.id},person.name))))))),
        p&&el('p',{className:'error',role:'alert'},p),el('footer',{className:'mp-foot','data-mm-create':e?undefined:''},!e?mmCreateActions(mmCancel,m):mmEditActions(mmCancel,m))));
  }
  if(t==='deals' && e){
    const el=O.default.createElement, names=['اطلاعات پرونده','شروط و واگذاری','زمان‌بندی و پیگیری',...(h?['پیگیری بعدی']:[])];
    const pane=(index,...kids)=>el('section',{className:index===3?'te-grid te-next':'te-grid','data-step':index,hidden:index!==taskTab,'aria-label':names[index]},...kids);
    const fields=(...keys)=>keys.map(key=>T(o.fields.find(spec=>spec.key===key)));
    function submit(ev){ev.preventDefault();const bad=ev.currentTarget.querySelector(':invalid,[data-missing="yes"]');if(!bad)return M(ev);const section=bad.closest('[data-step]');if(section)setTaskTab(Number(section.dataset.step));g('لطفاً فیلد مشخص‌شده را تکمیل کنید.');requestAnimationFrame(()=>{bad.focus();bad.reportValidity?.()})}
    return el(MaskanModal,{frame:frame||{entry:localEntry,back:i,all:i},title:'ویرایش پرونده',heading:el('div',{className:'te-identity'},el(j,{name:'deals'}),el('div',null,el('strong',null,'ویرایش پرونده'),el('small',null,Ee('deals',e,a.data)))),expand:true,size:'wide',dirty:mmDirty,blocked:m,extra:{className:'te13 task22 te-edit'}},
      el('form',{className:'te-form',onSubmit:submit,noValidate:true},el('nav',{'aria-label':'بخش‌های پرونده'},names.map((label,k)=>el('button',{type:'button',key:label,'aria-pressed':k===taskTab,onClick:()=>setTaskTab(k)},el(j,{name:['deals','contacts','calendar','tasks'][k]}),label))),
      el('div',{className:'modal-scroll te-body'},pane(0,...fields('contact_id','listing_id','stage')),pane(1,...fields('terms'),a.user.role==='admin'&&el('label',null,'مسئول',el('select',{value:r.assignee,onChange:ev=>x('assignee',ev.target.value)},a.team.filter(person=>person.active).map(person=>el('option',{key:person.id,value:person.id},person.name))))),pane(2,...fields('next_step','follow_on'),el('div',{className:'te-follow'},el('label',{className:'te-toggle'},el('input',{type:'checkbox',checked:h,onChange:ev=>{f(ev.target.checked);if(ev.target.checked)setTaskTab(3)}}),'هم‌زمان وظیفهٔ پیگیری بعدی ساخته شود'))),h&&pane(3,el('label',null,'عنوان پیگیری بعدی *',el('input',{required:true,value:d,onChange:ev=>y(ev.target.value)})),el('div',{className:'pd-field'},'موعد پیگیری بعدی *',el(Xr,{label:'موعد پیگیری بعدی',shortClock:true,timed:true,value:v,change:b,required:true})),el('button',{type:'button',className:'te-cancel-next',title:'انصراف از پیگیری بعدی','aria-label':'انصراف از پیگیری بعدی',onClick:()=>{f(false);setTaskTab(2)}},el('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true},el('path',{d:'M9 5 4 10l5 5M5 10h9a5 5 0 0 1 0 10'})))),p&&el('p',{className:'error',role:'alert'},p)),el('footer',{className:'mp-foot'},mmEditActions(mmCancel,m))));
  }
  if(t==='payments'){
    const el=O.default.createElement, pages=['مشخصات رسید','مبلغ و تاریخ وصول','یادداشت و مسئول'], groups=[['receipt','contract_id'],['amount','paid_on'],['note']];
    const submit=ev=>{ev.preventDefault();const bad=ev.currentTarget.querySelector(':invalid,[data-missing="yes"]');if(!bad)return M(ev);const pane=bad.closest('[data-step]');if(pane)setTaskTab(Number(pane.dataset.step));g('لطفاً فیلد مشخص‌شده را تکمیل کنید.');requestAnimationFrame(()=>{bad.focus();bad.reportValidity?.()})};
    return el(MaskanModal,{frame:frame||{entry:localEntry,back:i,all:i},title:e?'ویرایش دریافت':'ثبت دریافت',expand:true,size:'wide',dirty:mmDirty,blocked:m,extra:{className:'te13 task22'}},el('form',{className:'te-form',onSubmit:submit,noValidate:true},
      el('nav',{'aria-label':'بخش‌های دریافت'},pages.map((name,k)=>el('button',{key:name,type:'button','aria-pressed':taskTab===k,onClick:()=>setTaskTab(k)},name))),
      el('div',{className:'modal-scroll te-body'},pages.map((name,k)=>el('section',{key:name,className:'te-grid','aria-label':name,'data-step':k,hidden:taskTab!==k,style:taskTab!==k?{display:"none"}:undefined},...groups[k].map(key=>T(o.fields.find(z=>z.key===key))),k===2&&a.user.role==='admin'&&el('label',null,'مسئول',el('select',{value:r.assignee,onChange:ev=>x('assignee',ev.target.value)},a.team.filter(person=>person.active).map(person=>el('option',{key:person.id,value:person.id},person.name)))) )),el('p',{className:'notice'},'مبلغ وصولی نباید از ماندهٔ قابل دریافت قرارداد بیشتر باشد.'),p&&el('p',{className:'error',role:'alert'},p)),el('footer',{className:'mp-foot','data-mm-create':e?undefined:''},e?mmEditActions(mmCancel,m):mmCreateActions(mmCancel,m))));
  }
  if(t==='contracts'){
    const el=O.default.createElement, pages=['مشخصات قرارداد','تاریخ‌ها و کمیسیون','تعهدات و مسئول'], groups=[['code','deal_id'],['signed_on','end_on','commission'],['terms']];
    const submit=ev=>{ev.preventDefault();const bad=ev.currentTarget.querySelector(':invalid,[data-missing="yes"]');if(!bad)return M(ev);const pane=bad.closest('[data-step]');if(pane)setTaskTab(Number(pane.dataset.step));g('لطفاً فیلد مشخص‌شده را تکمیل کنید.');requestAnimationFrame(()=>{bad.focus();bad.reportValidity?.()})};
    return el(MaskanModal,{frame:frame||{entry:localEntry,back:i,all:i},title:e?'ویرایش قرارداد':'ثبت قرارداد',expand:true,size:'wide',dirty:mmDirty,blocked:m,extra:{className:'te13 task22'}},el('form',{className:'te-form',onSubmit:submit,noValidate:true},
      el('nav',{'aria-label':'بخش‌های قرارداد'},pages.map((name,k)=>el('button',{key:name,type:'button','aria-pressed':taskTab===k,onClick:()=>setTaskTab(k)},name))),
      el('div',{className:'modal-scroll te-body'},pages.map((name,k)=>el('section',{key:name,className:'te-grid','aria-label':name,'data-step':k,hidden:taskTab!==k},...groups[k].map(key=>T(o.fields.find(z=>z.key===key))),k===2&&a.user.role==='admin'&&el('label',null,'مسئول',el('select',{value:r.assignee,onChange:ev=>x('assignee',ev.target.value)},a.team.filter(person=>person.active).map(person=>el('option',{key:person.id,value:person.id},person.name)))) )),el('p',{className:'notice'},'تا پیش از ثبت وصولی یا سابقهٔ وابسته، مدیر می‌تواند قرارداد را اصلاح یا حذف کند.'),p&&el('p',{className:'error',role:'alert'},p)),el('footer',{className:'mp-foot','data-mm-create':e?undefined:''},e?mmEditActions(mmCancel,m):mmCreateActions(mmCancel,m))));
  }
  if(t==='tasks'||t==='visits'){
    const visit=t==='visits';
    const nextTab=visit||e?3:2;
    const el=O.default.createElement, field=key=>{const spec=o.fields.find(z=>z.key===key);return spec && T(spec)}, keys=['title','contact_id','listing_id','due_at','priority','status'], tabs=visit?['اطلاعات بازدید','زمان‌بندی','توضیحات و پیگیری',...(h?['پیگیری بعدی']:[])]:e?['اطلاعات وظیفه','واگذاری و نتیجه','زمان‌بندی و پیگیری',...(h?['پیگیری بعدی']:[])]:['اطلاعات وظیفه','واگذاری و پیگیری',...(h?['پیگیری بعدی']:[])];
    const toggle=el('label',{className:'te-toggle'},el('input',{type:'checkbox',checked:h,onChange:event=>{f(event.target.checked);if(event.target.checked)setTaskTab(nextTab)}}),'هم‌زمان وظیفهٔ پیگیری بعدی ساخته شود');
    const settings=el(O.default.Fragment,null,
      el('label',null,'عنوان پیگیری بعدی',el('input',{required:true,value:d,onChange:event=>y(event.target.value)})),
      el('div',{className:'pd-field'},'موعد پیگیری بعدی *',el(Xr,{label:'موعد پیگیری بعدی',shortClock:true,timed:true,value:v,change:b,required:true})));
    const followUp=el('div',{className:'te-follow'},toggle);
    function taskIcon({index}){return el(j,{name:index===nextTab?'tasks':(visit?['visits','calendar','tasks']:['tasks','contacts','calendar'])[index]})}
    async function submit(ev){ev.preventDefault();const form=ev.currentTarget, bad=form.querySelector(':invalid,[data-missing="yes"]');if(!bad)return M(ev);const pane=bad.closest('[data-step]');if(pane)setTaskTab(Number(pane.dataset.step));g(bad.dataset.missing?'لطفاً تاریخ الزامی را انتخاب کنید.':'لطفاً فیلد مشخص‌شده را بررسی کنید.');requestAnimationFrame(()=>bad.focus())}
    const title=visit?(e?'ویرایش بازدید':'ثبت بازدید'):(e?'ویرایش وظیفه':'ثبت وظیفه');
    const visitPane=(index,children)=>el('section',{className:'te-grid visit-pane','data-step':index,hidden:taskTab!==index,key:index},...children);
    const visitDates=spec=>['date','datetime'].includes(spec.type);
    const visitPanes=visit&&[
      visitPane(0,o.fields.filter(spec=>!visitDates(spec)&&spec.type!=='long').map(T)),
      visitPane(1,o.fields.filter(visitDates).map(T)),
      visitPane(2,[...o.fields.filter(spec=>spec.type==='long').map(T),
        a.user.role==='admin'&&el('label',{key:'assignee'},'مسئول',el('select',{value:r.assignee,onChange:event=>x('assignee',event.target.value)},a.team.filter(person=>person.active).map(person=>el('option',{key:person.id,value:person.id},person.name)))),
        followUp])
    ];
    return el(MaskanModal,{frame:frame||{entry:localEntry,back:i,all:i},title,heading:el('div',{className:'te-identity'},el(j,{name:visit?'visits':'tasks'}),el('div',null,el('strong',null,title),!visit&&el('small',null,e?.title||'پروندهٔ جدید وظیفه'))),expand:true,size:'wide',blocked:m,dirty:mmDirty,extra:{className:visit?'te13 task22 visit-form':e?'te13 task22 te-edit':'te13 task22'}},
      el('form',{onSubmit:submit,noValidate:true,className:'te-form'},el('nav',{'aria-label':visit?'بخش‌های بازدید':'بخش‌های وظیفه'},tabs.map((s,j)=>el('button',{key:s,type:'button','aria-pressed':taskTab===j,onClick:()=>setTaskTab(j)},el(taskIcon,{index:j}),s))),el('div',{className:'modal-scroll te-body'},!visit&&!e&&taskTab!==nextTab&&el('h3',{className:'te-section-title'},el(taskIcon,{index:taskTab}),tabs[taskTab]),visit?visitPanes:el(O.default.Fragment,null,el('section',{className:'te-grid task-info','data-step':0,hidden:taskTab!==0},...keys.filter(key=>!e||key!=='due_at').map(field),...o.fields.filter(z=>!keys.includes(z.key)&&z.key!=='result').map(T)),el('section',{className:'te-grid','data-step':1,hidden:taskTab!==1},!e&&field('result'),el(Jd,{ws:a,row:e,form:r,set:c}),e&&field('result'),!e&&followUp),e&&el('section',{className:'te-grid','data-step':2,hidden:taskTab!==2},field('due_at'),followUp)),h&&el('section',{className:'te-grid te-next','data-step':nextTab,hidden:taskTab!==nextTab},settings,el('button',{type:'button',className:'te-cancel-next',title:'انصراف از پیگیری بعدی','aria-label':'انصراف از پیگیری بعدی',onClick:()=>{f(false);setTaskTab(nextTab-1)}},el('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true},el('path',{d:'M9 5 4 10l5 5M5 10h9a5 5 0 0 1 0 10'})))),p&&el('p',{role:'alert',className:'error'},p)),
      el('footer',{className:'mp-foot','data-mm-create':e?undefined:''},!e?mmCreateActions(mmCancel,m):mmEditActions(mmCancel,m))));
  }
  return O.default.createElement(
    mmDialog,
    {
      frame,
      dirty: mmDirty,
      blocked: m,
      icon: t,
      heading:listingTabs?O.default.createElement('div',{className:'cl-identity',dir:'rtl'},O.default.createElement('span',{className:'cl-avatar'},O.default.createElement(j,{name:'listings',size:28})),O.default.createElement('div',null,O.default.createElement('strong',null,e?'ویرایش فایل':'ثبت فایل جدید'),O.default.createElement('small',null,'پروندهٔ عرضهٔ ملک'))):undefined,
      title:
        (e ? "\u0648\u06CC\u0631\u0627\u06CC\u0634 " : "\u062B\u0628\u062A ") +
        o.single,
      ...(dc?{heading:dcEl('div',{className:'cl-identity',dir:'rtl'},dcEl('span',{className:'cl-avatar'},dcEl(j,{name:'deals',size:28})),dcEl('div',null,dcEl('strong',null,'ثبت پرونده'),dcEl('small',null,'پروندهٔ معامله')))}:{}),
      nested: s,
      close: () => !m && i(),
    },
    O.default.createElement(
      "form",
      { noValidate:dv, onSubmit:dv?dvSubmit:M, onInvalidCapture:listingTabs?revealListingError:undefined, className: listingTabs ? (e?'customer-editor listing-create-editor listing-edit-editor':'customer-editor listing-create-editor') : t === "tasks" && e ? "task-edit" : undefined, ...(dc?{className:'customer-editor deal-create',onInvalidCapture:dcInvalid}:{}) },
      listingTabs && O.default.createElement('div',{className:'pc-form'},O.default.createElement('nav',{dir:'rtl','aria-label':e?'بخش‌های ویرایش فایل':'بخش‌های ثبت فایل'},[...N.map(group=>group[0]),'توضیحات و پیگیری'].map((name,idx)=>O.default.createElement('button',{key:idx,type:'button','aria-pressed':listingTab===idx,onClick:()=>selectListingTab(idx)},name)))),
      dc&&dcEl('div',{className:'pc-form'},dcEl('style',null,'.deal-create [data-dc][hidden]{display:none!important}.deal-create .ms-sections{padding:0;margin:1rem 0}.deal-create section[data-dc]{border:0;padding:0;margin:0;background:none;box-shadow:none}.deal-create [data-dc]>h3{display:none}.deal-create [data-dc]>.form-grid{padding:.25rem;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem 1.25rem}.deal-create .form-grid>*{min-width:0}.deal-create .form-grid :is(select,input:not([type=checkbox]),textarea){box-sizing:border-box;max-width:100%}.deal-create footer{direction:ltr;justify-content:flex-start}.deal-create footer button{direction:rtl}@media(max-width:640px){.deal-create [data-dc]>.form-grid{grid-template-columns:minmax(0,1fr)}}'),dcEl('nav',{dir:'rtl','aria-label':'بخش‌های ثبت پرونده'},['اطلاعات پرونده','توضیحات و پیگیری'].map((label,i)=>dcEl('button',{key:i,type:'button','aria-pressed':dcPage===i,onClick:()=>dcSet(i)},label)))),
      dv ? dvLayout() : O.default.createElement(
        "div",
        { className: "ms-sections" },
        N.map(([E, S, k], B) =>
          O.default.createElement(
            "section",
            { ...dcPanel(B), key: E, className: "ms-card", ...(listingTabs?{'data-listing-step':B,hidden:listingTab!==B,style:listingTab!==B?{display:'none'}:undefined}:{}) },
            O.default.createElement(
              "h3",
              null,
              t === "properties" && !e
                ? O.default.createElement(Wd, { kind: S })
                : O.default.createElement(j, { name: S }),
              E,
              O.default.createElement("small", null, F.format(B + 1)),
            ),
            O.default.createElement(
              "div",
              { className: "form-grid" },
              k.map((K) => T(o.fields.find((q) => q.key === K))),
            ),
          ),
        ),
        O.default.createElement(
          "section",
          { ...dcPanel(N.length), className: "ms-card", ...(listingTabs?{'data-listing-step':N.length,hidden:listingTab!==N.length,style:listingTab!==N.length?{display:'none'}:undefined}:{}) },
          O.default.createElement(
            "h3",
            null,
            t === "properties" && !e
              ? O.default.createElement(Wd, { kind: "contracts" })
              : O.default.createElement(j, { name: "contracts" }),
            "\u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0648 \u067E\u06CC\u06AF\u06CC\u0631\u06CC",
            O.default.createElement("small", null, F.format(N.length + 1)),
          ),
          O.default.createElement(
            "div",
            { className: "form-grid" },
            o.fields.filter((E) => E.type === "long").map(T),
            t === "tasks"
              ? O.default.createElement(Jd, { ws: a, row: e, form: r, set: c })
              : a.user.role === "admin" &&
                  O.default.createElement(
                    "label",
                    null,
                    "\u0645\u0633\u0626\u0648\u0644",
                    O.default.createElement(
                      "select",
                      {
                        value: r.assignee,
                        onChange: (E) => x("assignee", E.target.value),
                      },
                      a.team
                        .filter((E) => E.active)
                        .map((E) =>
                          O.default.createElement(
                            "option",
                            { key: E.id, value: E.id },
                            E.name,
                          ),
                        ),
                    ),
                  ),
            ["tasks", "visits", "deals"].includes(t) &&
              O.default.createElement(
                "label",
                { className: "full inline" },
                O.default.createElement("input", {
                  type: "checkbox",
                  checked: h,
                  onChange: (E) => f(E.target.checked),
                }),
                "\u0647\u0645\u200C\u0632\u0645\u0627\u0646 \u0648\u0638\u06CC\u0641\u0647\u0654 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC \u0633\u0627\u062E\u062A\u0647 \u0634\u0648\u062F",
              ),
            h &&
              O.default.createElement(
                O.default.Fragment,
                null,
                O.default.createElement(
                  "label",
                  null,
                  "\u0639\u0646\u0648\u0627\u0646 \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC",
                  O.default.createElement("input", {
                    value: d,
                    onChange: (E) => y(E.target.value),
                    required: !0,
                  }),
                ),
                O.default.createElement(
                  "div",
                  { className: "pd-field" },
                  "\u0645\u0648\u0639\u062F \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC *",
                  O.default.createElement(Xr, {
                    label:
                      "\u0645\u0648\u0639\u062F \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0628\u0639\u062F\u06CC",
                    timed: !0,
                    value: v,
                    change: b,
                    required: !0,
                  }),
                ),
              ),
          ),
        ),
      ),
      ["contracts", "payments"].includes(t) &&
        O.default.createElement(
          "p",
          { className: "notice" },
          "\u0627\u06CC\u0646 \u0633\u0646\u062F \u0628\u0639\u062F \u0627\u0632 \u062B\u0628\u062A \u0646\u0647\u0627\u06CC\u06CC \u0642\u0627\u0628\u0644 \u0648\u06CC\u0631\u0627\u06CC\u0634 \u0646\u06CC\u0633\u062A.",
          t === "contracts"
            ? " \u0628\u0627 \u062B\u0628\u062A \u0642\u0631\u0627\u0631\u062F\u0627\u062F\u060C \u0641\u0627\u06CC\u0644 \u0639\u0631\u0636\u0647 \u0628\u0633\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."
            : "",
        ),
      O.default.createElement(
        "p",
        { className: "hint" },
        "\u062A\u0627\u0631\u06CC\u062E\u200C\u0647\u0627 \u0634\u0645\u0633\u06CC \u0648 \u0633\u0627\u0639\u062A\u200C\u0647\u0627 \u0628\u0647 \u0648\u0642\u062A \u062A\u0647\u0631\u0627\u0646 \u0647\u0633\u062A\u0646\u062F.",
      ),
      p &&
        O.default.createElement("p", { role: "alert", className: "error" }, p),
      O.default.createElement(
        "footer",
        t === "tasks" && e ? {className:"mp-foot"} : e ? null : {'data-mm-create':''},
        !e?mmCreateActions(mmCancel,m):mmEditActions(mmCancel,m),
      ),
    ),
  );
}

/* listing-customer-layout-v2 */

/* listing-edit-layout-v1 */
