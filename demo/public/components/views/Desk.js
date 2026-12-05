function om({ section: t = "home" }) {
  let [e, l] = (0, U.useState)(!1);
  (0, U.useEffect)(() => {
    try {
      l(localStorage.getItem("desk-icon-rail") === "1");
    } catch {}
  }, []);
  function a() {
    l(!e);
    try {
      localStorage.setItem("desk-icon-rail", e ? "0" : "1");
    } catch {}
  }
  let n = Zr(),
    [i, s] = (0, U.useState)(null),
    [o, u] = (0, U.useState)(null),
    [r, c] = (0, U.useState)(!1),
    [h, setInlineMessage] = (0, U.useState)(""),
    f = (message) => maskanFeedback(setInlineMessage,message,'error'),
    [d, y] = (0, U.useState)(""),
    v = (0, U.useCallback)(async () => {
      f("");
      try {
        let S = await sl("workspace");
        if (!Fr(t, S.user.role)) {
          location.replace("/desk/home");
          return;
        }
        return (s(S), S);
      } catch (S) {
        S.status === 401
          ? location.replace("/login")
          : f(
              t === "home" && !/[آ-ی]/.test(S.message)
                ? "\u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062F\u0641\u062A\u0631 \u0645\u0645\u06A9\u0646 \u0646\u0634\u062F. \u0627\u062A\u0635\u0627\u0644 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F."
                : S.message,
            );
      }
    }, [t]);
  ((0, U.useEffect)(() => {
    v();
  }, [v]),
    (0, U.useEffect)(() => {
      if (!d) return;
      let S = setTimeout(() => y(""), 3600);
      return () => clearTimeout(S);
    }, [d]));
  const [pageBusy,setPageBusy]=U.useState(false), refreshLock=U.useRef(false);
  async function manualRefresh(modal=false){
    if(refreshLock.current)throw new Error('بازخوانی دیگری در جریان است.');
    refreshLock.current=true;if(!modal)setPageBusy(true);
    try {
      const fresh=await sl('workspace');
      if(!Fr(t,fresh.user.role)){location.replace('/desk/home');return}
      const row=o?.row && fresh.data[o.k]?.find(item=>item.id===o.row.id);
      if(modal&&o?.row&&!row)throw new Error('این رکورد دیگر در دسترس نیست.');
      s(fresh);f('');
      if(modal&&o?.type==='editor')u(current=>current===o?{...o,row,revision:(o.revision||0)+1}:current);
    }catch(err){if(err.status===401)location.replace('/login');if(modal)throw err;f(err.message||'بازخوانی ناموفق بود.')}finally{refreshLock.current=false;if(!modal)setPageBusy(false)}
  }
  let b = (S) => u((k) => ({ ...S, prev: k })),
    p = () => u((S) => S?.prev ?? null),
    g = (S) => {
      location.href = "/desk/" + S;
    },
    m = (S, k) => b({ type: "detail", k: S, row: k }),
    _ = (S, k = {}) => b({ type: "editor", k: S, preset: k }),
    x = (S, k) => b({ type: "editor", k: S, row: k }),
    M = { ws: i, go: g, open: m, create: _ };
  async function T(S) {
    let k = o.k;
    y(
      "\u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F.",
    );
    let K = (await v())?.data[k]?.find((q) => q.id === S);
    if (!o.row) { u(q=>q===o?(o.prev??null):q); return; }
    u((q) =>
      q !== o
        ? q
        : K
          ? {
              type: "detail",
              k,
              row: K,
              prev:
                q.prev?.k === k && q.prev?.row?.id === S ? q.prev.prev : q.prev,
            }
          : (q.prev ?? null),
    );
  }
  async function N() {
    try {
      (await sl("logout", "POST", {}), location.replace("/login"));
    } catch (S) {
      f(S.message);
    }
  }
  if (!i)
    return U.default.createElement(
      "main",
      { className: "loading" },
      U.default.createElement(po, null),
      U.default.createElement(
        "p",
        { role: "status" },
        h ||
          "\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062F\u0641\u062A\u0631\u2026",
      ),
      h &&
        U.default.createElement(
          "button",
          { onClick: v },
          "\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647",
        ),
    );
  const advisor=t==='demands'&&new URLSearchParams(location.search).has('advisor');
  let E = [
    [
      "\u0645\u06CC\u0632 \u06A9\u0627\u0631",
      ["home", "tasks", "visits", "workflow"],
    ],
    [
      "\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062F\u0641\u062A\u0631",
      ["contacts", "properties", "listings", "demands", "advisor"],
    ],
    [
      "\u0645\u0639\u0627\u0645\u0644\u0647 \u0648 \u0645\u0627\u0644\u06CC",
      ["deals", "contracts", "payments", "reports"],
    ],
    ["\u0645\u062F\u06CC\u0631\u06CC\u062A", ["team", "audit"]],
  ];
  return U.default.createElement(MaskanModal.RefreshContext.Provider,{value:()=>manualRefresh(true)},U.default.createElement(
    "div",
    {
      className: "shell",
      "data-rail": e,
      "data-desk": t,
      onInvalidCapture: ["home", "tasks"].includes(t) ? iE : void 0,
      onChangeCapture: ["home", "tasks"].includes(t)
        ? (S) => S.target.setCustomValidity?.("")
        : void 0,
    },
    r &&
      U.default.createElement("button", {
        className: "veil",
        "aria-label": "\u0628\u0633\u062A\u0646 \u0645\u0646\u0648",
        onClick: () => c(!1),
      }),
    U.default.createElement(
      "aside",
      { className: r ? "sidebar show" : "sidebar" },
      U.default.createElement(po, null),
      U.default.createElement(
        "button",
        {
          type: "button",
          className: "icon rail-switch",
          title: e
            ? "\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u0645\u0646\u0648"
            : "\u062C\u0645\u0639 \u06A9\u0631\u062F\u0646 \u0645\u0646\u0648",
          "aria-label": e
            ? "\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u0645\u0646\u0648"
            : "\u062C\u0645\u0639 \u06A9\u0631\u062F\u0646 \u0645\u0646\u0648",
          "aria-controls": "desk-navigation",
          "aria-expanded": !e,
          onClick: a,
        },
        U.default.createElement(j, { name: "menu" }),
      ),
      U.default.createElement(
        "nav",
        {
          id: "desk-navigation",
          "aria-label": "\u0645\u0646\u0648\u06CC \u062F\u0641\u062A\u0631",
        },
        E.map(
          ([S, k]) =>
            k.some((B) => Fr(B==='advisor'?'demands':B, i.user.role)) &&
            U.default.createElement(
              "div",
              { key: S },
              U.default.createElement("small", null, S),
              k
                .filter((B) => Fr(B==='advisor'?'demands':B, i.user.role))
                .map((B) =>
                  U.default.createElement(
                    "a",
                    {
                      key: B,
                      title: e ? (B==='advisor'?'دستیار مشاور':Xi[B]) : void 0,
                      "aria-label": (B==='advisor'?'دستیار مشاور':Xi[B]),
                      href: B==='advisor'?'/desk/demands?advisor=1':'/desk/'+B,
                      className: (advisor?B==='advisor':t===B) ? "selected" : "",
                      "aria-current": (advisor?B==='advisor':t===B) ? "page" : void 0,
                    },
                    U.default.createElement(j, {
                      name: B==='advisor'?'demands':B === "workflow" ? "tasks" : B,
                    }),
                    U.default.createElement(
                      "span",
                      { className: "rail-label" },
                      (B==='advisor'?'دستیار مشاور':Xi[B]),
                    ),
                  ),
                ),
            ),
        ),
      ),
    ),
    U.default.createElement(
      "div",
      { className: "workspace" },
      U.default.createElement(
        "header",
        { className: "topbar" },
        U.default.createElement(
          "button",
          {
            className: "icon menu-btn",
            "aria-label": "\u0645\u0646\u0648\u06CC \u062F\u0641\u062A\u0631",
            onClick: () => c(!r),
          },
          U.default.createElement(j, { name: "menu" }),
        ),
        U.default.createElement(
          "h1",
          { className: "desk-page-name" },
          t === "home" && i.user.role !== "agent"
            ? "\u0645\u06CC\u0632 \u0645\u062F\u06CC\u0631\u06CC\u062A \u062F\u0641\u062A\u0631"
            : advisor?(new URLSearchParams(location.search).get('advisor')==='settings'?'تنظیمات AI':'AI'):Xi[t],
        ),
        U.default.createElement("span", { className: "spacer" }),
        U.default.createElement("a", {className:"mm-public-site-link",href:"/",target:"_blank",rel:"noopener noreferrer",referrerPolicy:"no-referrer",title:"باز کردن سایت عمومی در تب جدید",style:{display:"inline-flex",alignItems:"center",whiteSpace:"nowrap",textDecoration:"none",fontWeight:600,fontSize:".85rem",border:"1px solid currentColor",borderRadius:"8px",padding:".3em .65em",color:"inherit"}}, "نمایش سایت"),
        U.default.createElement("small", null, Tt(zt().slice(0, 10))),
        U.default.createElement(
          "button",
          {
            className: "icon",
            title: "\u062A\u0627\u0632\u0647\u200C\u0633\u0627\u0632\u06CC",
            "aria-label":
              "\u062A\u0627\u0632\u0647\u200C\u0633\u0627\u0632\u06CC",
            onClick: () => manualRefresh(), disabled:pageBusy,
          },
          U.default.createElement(j, { name: "refresh" }),
        ),
        pageBusy&&U.default.createElement('div',{className:'mm-page-refresh'},MaskanModal.refreshStatus(U.default)),
        U.default.createElement(tm, {
          user: i.user,
          appearance: n,
          password: (S) => u({ type: "password", restore: S }),
          logout: N,
        }),
      ),
      U.default.createElement(
        "main",
        { className: "content" },
        h &&
          U.default.createElement(
            "p",
            { className: "error", role: "alert" },
            h,
            " ",
            U.default.createElement(
              "button",
              { onClick: v },
              "\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647",
            ),
          ),
        advisor ? U.default.createElement(new URLSearchParams(location.search).get('advisor')==='settings'?AdvisorSetup:AdvisorDesk,M) : t === "workflow"
          ? U.default.createElement(Rh, null)
          : t === "home"
            ? i.user.role === "agent"
              ? U.default.createElement(Kb, { ...M })
              : U.default.createElement(Zd, { ...M })
            : Object.hasOwn(ne, t)
              ? U.default.createElement(Jb, { key: t, k: t, ...M })
              : t === "reports"
                ? U.default.createElement(Ib, { ...M })
                : t === "team"
                  ? U.default.createElement(Fb, { ws: i, load: v })
                  : U.default.createElement(Wb, { ...M }),
      ),
    ),
    o?.type === "detail" &&
      U.default.createElement(Yb, {
        frame: mmScope(o, () => u(null), p),
        refresh: v,
        key: o.row.id,
        k: o.k,
        row: i.data[o.k].find((S) => S.id === o.row.id) ?? o.row,
        ...M,
        close: p,
        nested: !!o.prev,
        edit: x,
      }),
    o?.type === "editor" &&
      U.default.createElement(pcDispatch, {
        frame: mmScope(o, () => u(null), p),
        key: o.k + (o.row?.id ?? "new") + ':' + (o.revision||0),
        k: o.k,
        ws: i,
        row: o.row,
        preset: o.preset,
        onNew: !o.row?async()=>{await v();u(current=>current===o?{type:"editor",k:o.k,preset:o.preset,prev:o.prev,revision:(o.revision||0)+1}:current);y("ذخیره شد؛ پروندهٔ جدید آماده است.")}:undefined,
        onArchived: async()=>{u(null);await v();y('رکورد از فهرست فعال حذف شد.')},
        onDone: T,
        close: p,
        nested: !!o.prev,
      }),
    o?.type === "password" &&
      U.default.createElement(sE, {
        all: () => u(null),
        close: () => {
          (u(null), o.restore?.());
        },
      }),
    d &&
      U.default.createElement(
        "div",
        { className: "toast", role: "status" },
        U.default.createElement(j, { name: "check" }),
        d,
      ),
  ));
}

function AdvisorSetup({ws}){
 const localSettingsUrl='http://127.0.0.1'+(location.port?':'+location.port:'')+'/desk/demands?advisor=settings';
 const E=U.default.createElement,[cfg,C]=U.useState(null),[model,M]=U.useState(''),[secret,S]=U.useState(''),[msg,N]=U.useState(''),[busy,B]=U.useState(false),local=location.hostname==='127.0.0.1',admin=ws.user.role==='admin';
 async function call(method,body){const r=await fetch('/api/advisor/settings',{method,cache:'no-store',...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});const d=await r.json();if(!r.ok)throw Error(d.error||'تنظیمات دریافت نشد.');return d}
 U.useEffect(()=>{let live=true;if(admin)call('GET').then(d=>{if(live){C(d);M(d.model)}}).catch(e=>live&&N(e.message));return()=>{live=false}},[admin]);
 async function save(action){if(!cfg||busy||action==='clear'&&!confirm('کلید ذخیره‌شده حذف شود؟'))return;B(true);N('');try{const d=await call('PUT',{version:cfg.version,model,action,...(action==='replace'?{secret:secret.trim()}:{})});C(d);M(d.model);N('ذخیره شد؛ از پیام بعدی اعمال می‌شود.')}catch(e){N(e.message)}finally{S('');B(false)}}
 return E('section',{className:'panel',dir:'rtl',style:{padding:'1rem',display:'grid',gap:'.75rem',width:'100%',maxWidth:'44rem',minWidth:0,boxSizing:'border-box',marginInline:'auto'}},E('a',{href:'/desk/demands?advisor=1'},'بازگشت به AI'),!admin?'فقط مدیر کل به تنظیمات دسترسی دارد.':!cfg?(msg||'در حال دریافت تنظیمات…'):E('form',{style:{display:'grid',gap:'.75rem'},onSubmit:e=>{e.preventDefault();save(secret.trim()?'replace':'keep')}},E('label',null,'مدل گفت‌وگو ',E('select',{value:model,disabled:busy,onChange:e=>M(e.target.value)},cfg.models.map(x=>E('option',{key:x,value:x},x)))),E('small',null,'مدل باید فراخوانی ابزار و پاسخ جریانی را برای حساب شما پشتیبانی کند. ',E('a',{href:'https://gapgpt.ir/platform-v2/pricing',target:'_blank',rel:'noopener noreferrer'},'مدل‌ها و قیمت‌های GapGPT')),E('p',null,'منبع کلید: '+(cfg.stored?'دیتابیس (رمزگذاری‌شده)':cfg.envKey?'محیط سرور':'تنظیم نشده')),local?E('label',null,'کلید جدید GapGPT ',E('input',{type:'password',dir:'ltr',autoComplete:'new-password',spellCheck:false,value:secret,disabled:busy,maxLength:2048,onChange:e=>S(e.target.value),placeholder:'خالی بماند: کلید فعلی حفظ می‌شود'})):E('small',null,'برای ثبت یا حذف کلید، روی خود کامپیوتر سرور وارد این نشانی شو: ',E('a',{href:localSettingsUrl,target:'_blank',rel:'noopener noreferrer',dir:'ltr',style:{display:'block',textAlign:'start',marginTop:'.25rem',overflowWrap:'anywhere'}},localSettingsUrl)),E('button',{type:'submit',disabled:busy},busy?'در حال ذخیره…':'ذخیره تنظیمات'),local&&cfg.stored&&E('button',{type:'button',disabled:busy,onClick:()=>save('clear')},'حذف کلید ذخیره‌شده'),E('small',{role:'status'},msg)));
}
function AdvisorLocalMedia({p}) {
 const h=U.default.createElement, host=U.useRef(null), [failed,fail]=U.useState(false);
 let g;try{g=JSON.parse(p.gallery_v1||'null')}catch{} const photos=(Array.isArray(g?.items)?g.items:[p.photo_url,p.photo_url_2,p.photo_url_3]).filter(x=>typeof x==='string'&&x.trim());
 const [index,set]=U.useState(Number(g?.cover)||0),i=Math.min(photos.length-1,Math.max(0,Math.floor(index))), lat=p.latitude,lon=p.longitude,valid=[lat,lon].every((x,n)=>x!=null&&String(x).trim()!==''&&Number.isFinite(+x)&&Math.abs(+x)<=(n?180:90));
 U.useEffect(()=>{if(!valid)return;let map,obs;try{const key=document.querySelector('meta[name="neshan-web-key"]')?.content,L=window.L;if(!key||!L)throw Error();map=new L.Map(host.current,{key,maptype:'dreamy',center:[+lat,+lon],zoom:16,scrollWheelZoom:false});L.marker([+lat,+lon],{icon:L.divIcon({className:'pr-map-pin',iconSize:[18,18],iconAnchor:[9,9]})}).addTo(map);obs=new ResizeObserver(()=>map.invalidateSize());obs.observe(host.current);fail(false)}catch{fail(true)}return()=>{obs?.disconnect();map?.remove()}},[lat,lon,valid]);
 return h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,16rem),1fr))',gap:'1rem',marginBlock:'1rem'}},photos.length>0&&h('section',null,h('b',null,'گالری ملک'),h('img',{src:photos[i],alt:'تصویر ملک',referrerPolicy:'no-referrer',style:{width:'100%',height:'13rem',objectFit:'contain',display:'block'}}),photos.length>1&&h('div',null,h('button',{type:'button',disabled:i<=0,onClick:()=>set(i-1)},'قبلی'),' '+(i+1).toLocaleString('fa-IR')+' از '+photos.length.toLocaleString('fa-IR')+' ',h('button',{type:'button',disabled:i>=photos.length-1,onClick:()=>set(i+1)},'بعدی'))),valid&&h('section',null,h('b',null,'موقعیت ملک'),h('div',{ref:host,style:{height:failed?'1px':'13rem'}}),failed&&h('p',null,'نقشه در دسترس نیست'),h('a',{href:'https://neshan.org/maps/@'+Number(lat)+','+Number(lon)+',16.0z,0.0p',target:'_blank',rel:'noopener noreferrer'},'نمایش در نقشهٔ نشان')))
}
function AdvisorDesk({ws,open}){
const R=U,E=R.default.createElement,params=new URLSearchParams(location.search),demand=ws.data.demands.find(d=>d.id===params.get('demand')),names={kind:'نوع معامله',property_kind:'نوع ملک',district:'محله‌ها (با ویرگول جدا کنید)',min_area:'حداقل متراژ',rooms:'تعداد اتاق',built_year:'سال ساخت',unit_floor:'طبقه واحد',floor_count:'تعداد طبقات',parking:'پارکینگ',elevator:'آسانسور',storage_room:'انباری',budget:'قیمت خرید',max_deposit:'ودیعه',max_rent:'اجارهٔ ماهانه'},enums={kind:{sale:'خرید',rent:'اجاره'},property_kind:{apartment:'آپارتمان',villa:'ویلایی',office:'اداری',shop:'مغازه',land:'زمین',warehouse:'انبار'}},feature={yes:'الزامی',prefer:'ترجیحی'};for(const k of ['parking','elevator','storage_room'])enums[k]=feature;
const [c,C]=R.useState(()=>Object.fromEntries(Object.keys(names).filter(k=>demand?.[k]!=null&&demand[k]!=='any').map(k=>[k,demand[k]]))),[tol,T]=R.useState({}),[text,X]=R.useState(''),[note,N]=R.useState(''),[busy,B]=R.useState(false),[rows,V]=R.useState(null);const money=c.kind==='sale'?['budget']:c.kind==='rent'?['max_deposit','max_rent']:[],fmt=x=>new Intl.NumberFormat('fa-IR').format(x),clear=()=>{V(null);N('')};
const freeMode=params.get('edition')!=='v1',otherEdition=new URL(location.href);otherEdition.searchParams.set('edition',freeMode?'v1':'v2');
const [manual,setManual]=R.useState(()=>params.get('advisor')==='manual'),[expanded,expand]=R.useState({});
R.useEffect(()=>{const sync=()=>setManual(new URLSearchParams(location.search).get('advisor')==='manual');window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync)},[]);
const panelRef=R.useRef(null);R.useEffect(()=>{const el=panelRef.current;if(!el||manual)return;const adjust=()=>{const v=window.visualViewport;el.style.setProperty('--advisor-room',Math.floor((v?.height??window.innerHeight)+(v?.offsetTop??0)-el.getBoundingClientRect().top-10)+'px')};adjust();window.addEventListener('resize',adjust);window.visualViewport?.addEventListener('resize',adjust);return()=>{window.removeEventListener('resize',adjust);window.visualViewport?.removeEventListener('resize',adjust)}},[manual]);
const dest=new URL(location.href);dest.searchParams.set('advisor',manual?'1':'manual');const switchPage=E('a',{href:dest.pathname+dest.search,onClick:e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();history.pushState(null,'',dest);setManual(!manual)}},style:{fontSize:'.82rem'}},manual?'بازگشت به گفت‌وگو':'جست‌وجوی دستی');
const [copyStatus,setCopyStatus]=R.useState(''),toastTimer=R.useRef(null);R.useEffect(()=>()=>clearTimeout(toastTimer.current),[]);
const [pageBy,setPageBy]=R.useState({});
const [views,setViews]=R.useState({}),viewAnchor=R.useRef(null);
R.useLayoutEffect(()=>{const a=viewAnchor.current;viewAnchor.current=null;if(a?.button.isConnected&&end.current){end.current.scrollTop+=a.button.getBoundingClientRect().top-a.top}},[views]);
const [previewId,setPreviewId]=R.useState(null),previewRef=R.useRef(null);
R.useLayoutEffect(()=>{if(previewId&&previewRef.current&&!previewRef.current.open)previewRef.current.showModal()},[previewId]);
function viewButton(file){const ok=file?.status==='active';return E('button',{type:'button',disabled:!ok,onClick:()=>ok&&setPreviewId(file.id)},ok?'مشاهدهٔ فایل':'فایل در دسترس نیست')}
function preview(){if(!previewId)return null;const l=listingMap.get(previewId),ok=l?.status==='active',p=ok?propertyMap.get(l.property_id):null,num=(x,u='')=>x==null||x===''?'مشخص نیست':fmt(x)+u;const owner=p?.owner_id?(ws.data.contacts||[]).find(c=>c.id===p.owner_id):null;const fields=!ok?[]:[['نام ملک',p?.title],['مالک',owner?.name],['شماره تماس مالک',owner?.phone],['نوع معامله',({sale:'فروش',rent:'اجاره'})[l.kind]],['نوع ملک',enums.property_kind[p?.kind]],['محله',p?.district],['متراژ',num(p?.area,' متر مربع')],['تعداد اتاق',num(p?.rooms)],['سال ساخت',num(p?.built_year)],['طبقه',num(p?.unit_floor)],...(l.kind==='sale'?[['قیمت فروش',num(l.price,' تومان')]]:l.kind==='rent'?[['ودیعه',num(l.deposit,' تومان')],['اجارهٔ ماهانه',num(l.rent,' تومان')]]:[])];return E('dialog',{ref:previewRef,dir:'rtl','aria-label':'نمایش فایل',onClose:()=>setPreviewId(null),style:{margin:'auto',width:'min(58rem,92vw)',maxHeight:'80vh',overflow:'auto',padding:'1.25rem',border:'1px solid var(--line)',borderRadius:'1rem'}},E('strong',null,'پروندهٔ ملک · فقط نمایش'),ok&&p&&E(AdvisorLocalMedia,{key:p.id,p}),ok?E('dl',null,fields.map(([k,v])=>E('div',{key:k,style:{display:'flex',justifyContent:'space-between',paddingBlock:'.3rem'}},E('dt',null,k),E('dd',null,v||'مشخص نیست')))):E('p',null,'فایل در دسترس نیست'),E('button',{type:'button',onClick:()=>previewRef.current.close()},'بستن'))}
function freeBody(text,msgIndex){const message=log[msgIndex],clean=v=>v.replace(/\*/g,'').trim().replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);const lines=text.split('\n'),out=[],cells=s=>s.trim().replace(/^\||\|$/g,'').split('|').map(v=>v.trim()),inline=s=>s.split(/(\*\*[^*]+\*\*)/g).map((v,i)=>v.startsWith('**')&&v.endsWith('**')?E('strong',{key:i},v.slice(2,-2)):v);for(let i=0;i<lines.length;){const start=i++,head=cells(lines[start]);if(head.length>1&&lines[i]&&cells(lines[i]).length===head.length&&cells(lines[i]).every(v=>/^:?-{3,}:?$/.test(v))){i++;const body=[];while(i<lines.length&&lines[i].includes('|')&&cells(lines[i]).length===head.length)body.push(cells(lines[i++]));const idCol=head.findIndex((_,j)=>body.length&&body.every(r=>/^مورد\s+/.test(clean(r[j]))));const k=msgIndex+':'+start,mode=views[k]||message.prefer||(body.length>6?'table':'cards'),switcher=idCol<0||!message.ready?null:E('button',{type:'button',className:'ac-view-switch',onClick:e=>{const button=e.currentTarget;viewAnchor.current={button,top:button.getBoundingClientRect().top};setViews(v=>({...v,[k]:mode==='table'?'cards':'table'}))}},mode==='table'?'نمایش کارت‌ها':'نمایش جدول');if(idCol>=0&&message.ready&&mode==='cards'){const pages=Math.ceil(body.length/3),page=Math.min(pageBy[k]||0,pages-1),go=p=>setPageBy(s=>({...s,[k]:p}));out.push(E('section',{key:start,dir:'rtl'},switcher,E('div',{className:'ac-file-page'},body.slice(page*3,page*3+3).map((r,n)=>E('article',{className:'ac-file-card',key:n},E('strong',null,inline(r[idCol])),viewButton(listingMap.get(message.refs?.[clean(r[idCol])])),head.map((h,j)=>j!==idCol&&E('div',{key:j},inline(h),': ',inline(r[j]==='null'?'مشخص نیست':r[j])))))),pages>1&&E('nav',{'aria-label':'صفحات فایل‌ها',className:'ac-file-nav'},E('button',{type:'button',disabled:page===0,onClick:()=>go(page-1)},'قبلی'),E('span',null,'صفحهٔ '+(page+1).toLocaleString('fa-IR')+' از '+pages.toLocaleString('fa-IR')),E('button',{type:'button',disabled:page+1===pages,onClick:()=>go(page+1)},'بعدی'))));continue}const row=(r,t,n)=>E('tr',{key:n},r.map((v,j)=>E(t,{key:j},inline(v))),idCol>=0&&message.ready&&E(t,null,t==='th'?'پرونده':viewButton(listingMap.get(message.refs?.[clean(r[idCol])]))));out.push(E('section',{key:start,dir:'rtl'},switcher,E('div',{className:'ac-table-wrap'},E('table',null,E('thead',null,row(head,'th',0)),E('tbody',null,body.map((r,n)=>row(r,'td',n)))))))}else out.push(E('div',{key:start},inline(lines[start]) ))}return out}
async function copyChat(){const content=log.map(m=>[(m.role==='user'?'شما':m.model?'AI · '+m.model:'AI')+': '+m.body,m.memory?(freeMode?m.memory:'دامنه: '+m.memory):'',...(m.transcriptLines||[])].filter(Boolean).join('\n')).join('\n\n');let ok=false;try{if(navigator.clipboard){await navigator.clipboard.writeText(content);ok=true}}catch{}if(!ok){const area=document.createElement('textarea'),active=document.activeElement;area.value=content;area.style.cssText='position:fixed;inset:0;opacity:0;pointer-events:none';document.body.append(area);try{area.focus();area.select();ok=document.execCommand('copy')}catch{}finally{area.remove();active?.focus()}}clearTimeout(toastTimer.current);setCopyStatus(ok?'متن گفتگو کپی شد.':'مرورگر اجازهٔ کپی نداد.');toastTimer.current=setTimeout(()=>setCopyStatus(''),3000)}
const [log,L]=R.useState([]),end=R.useRef(null),lock=R.useRef(false);R.useEffect(()=>{const el=end.current;if(el)el.scrollTop=el.scrollHeight},[log,busy,manual]);
const [marked,mark]=R.useState([]),[waiting,waitFor]=R.useState(''),[criteriaTurn,setCriteriaTurn]=R.useState(false);
const toggle=(report,n,id,message)=>{if(!report||busy)return;mark(xs=>xs.some(x=>x.report===report&&x.n===n)?xs.filter(x=>x.report!==report||x.n!==n):[...xs,{report,n,id,message,label:'پیام '+fmt(message)}])};
async function run(ai,command=''){
 if(lock.current||(ai&&!text.trim()&&!(command&&waiting)&&!(command==='apply'&&marked.length)))return;
 lock.current=true;B(true);N('');
 const update=patch=>L(xs=>xs.map((m,i)=>i===xs.length-1?{...m,...patch}:m));
 try{
  if(!ai){V(await sl('advisor/search','POST',{criteria:c,tolerance:tol}));return}
  if(freeMode){const msg=text.trim(),history=log.filter(m=>!m.failed).slice(-10).map(m=>({role:m.role,text:m.body.slice(0,1800)}));while(history.length&&new TextEncoder().encode(JSON.stringify({text:msg,history})).length>30000)history.shift();X('');L(xs=>[...xs,{role:'user',body:msg},{role:'assistant',body:'',phase:'در انتظار پاسخ مدل…'}]);const res=await fetch('/api/advisor/free-chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:msg,history})});const data=await res.json();if(!res.ok)throw Error(data.error||'پاسخ دریافت نشد.');update({model:data.model});const chars=Array.from(data.answer);let shown='';for(let i=0;i<chars.length;){const n=i<40?1:Math.max(2,Math.ceil(chars.length/350));shown+=chars.slice(i,i+n).join('');i+=n;update({body:shown,phase:''});if(i<chars.length)await new Promise(r=>setTimeout(r,18))}update({body:data.answer,memory:data.scope,phase:'',ready:true,refs:data.refs,prefer:/کارت(?:ی|[‌ ]?ها)?\s*(?:نده|نمی[‌ ]?خوام|نباش)|جدول/.test(msg)&&!/جدول\s*(?:نده|نمی[‌ ]?خوام|نباش)/.test(msg)?'table':/کارت/.test(msg)?'cards':null});return}
  const typed=text.trim(),yes=/^(آره|اره|بله|باشه|تایید|تأیید|اوکی)[.!؟\s]*$/.test(typed),no=/^(نه|خیر|لغو)[.!؟\s]*$/.test(typed);let msg=typed;
  const replyTo=log.slice().reverse().find(m=>!m.failed&&Array.isArray(m.rows));const followClarify=criteriaTurn||!!replyTo?.pendingMoney||!!replyTo?.valueScope;
  if(waiting&&!marked.length&&no&&!command){waitFor('');X('');L(xs=>[...xs,{role:'user',body:typed},{role:'assistant',body:'باشه، جست‌وجویی انجام ندادم.'}]);return}
  const hasChoices=log.some(m=>m.report&&m.rows?.length&&!m.failed);const fresh=(!marked.length&&!hasChoices)||command==='fresh'||(!marked.length&&waiting&&yes)||(!marked.length&&followClarify);
  if(!marked.length&&!fresh){waitFor(typed);X('');L(xs=>[...xs,{role:'user',body:typed},{role:'assistant',body:'فایلی انتخاب نکردی. جست‌وجوی تازه انجام بدم؟'}]);return}
  if(command==='fresh'||waiting&&yes||command==='apply')msg=waiting||typed||(marked.length>1?'این فایل‌های انتخاب‌شده رو مقایسه کن':'این فایل انتخاب‌شده رو توضیح بده');
  const history=log.filter(m=>!m.failed).slice(-10).map(m=>({role:m.role,text:m.body.slice(0,650)}));
  const memory=log.slice().reverse().find(m=>typeof m.memory==='string')?.memory||'';
  const latest=log.slice().reverse().find(m=>!m.failed&&Array.isArray(m.rows));const scope=latest?.scope||null,previous=latest?.cardIds||latest?.rows.map(r=>r.id)||[],pendingMoney=latest?.pendingMoney||'',valueScope=latest?.valueScope||null;
  const snapshotRows=latest?.cardIds||previous,normalized=msg.replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));const ordinal=Number(normalized.match(/(?:شماره|ردیف|گزینه|مورد)\s*(\d+)/)?.[1]);const refId=ordinal>0?snapshotRows[ordinal-1]:null;
  const shownIds=latest?.allShown||expanded[latest?.viewKey]?snapshotRows:snapshotRows.slice(0,3);const references=[...new Set([...snapshotRows.slice(0,24),...(refId?[refId]:[])])];
  const display=command==='fresh'?'بله، جست‌وجوی تازه انجام بده.':command==='apply'&&waiting?'درخواست قبلی رو روی فایل‌های انتخاب‌شده انجام بده.':typed||msg;
  X('');L(xs=>[...xs,{role:'user',body:display},{role:'assistant',body:''}]);
  const res=await fetch('/api/advisor/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:msg,selectionUI:true,freshTopic:!!fresh&&!followClarify,newInventory:!!fresh,marked:command==='fresh'?[]:marked.map(({report,n,id,message})=>({report,n,id,message})),history,previous:references,report:latest?.report,fullReport:latest?.allShown===true||expanded[latest?.viewKey]===true,scope,form:c,memory,pendingMoney,valueScope,ordinal:Number.isSafeInteger(ordinal)&&ordinal>0?ordinal:null,focusId:refId||latest?.focusId||null,shownIds:references.filter(id=>shownIds.includes(id))})});
  if(!res.ok)throw Error((await res.json().catch(()=>({}))).error||'اتصال به سرور برقرار نشد.');
  if(!res.body)throw Error('جریان پاسخ در دسترس نیست.');
  const reader=res.body.getReader(),dec=new TextDecoder();let buf='',body='',complete=false;
  try{while(!complete){const {value,done}=await reader.read();buf+=dec.decode(value,{stream:!done});const lines=buf.split('\n');buf=lines.pop();for(const line of lines){if(!line.startsWith('data:'))continue;const event=JSON.parse(line.slice(5));if(event.error)throw Error(event.error);if(typeof event.phase==='string'&&!body)update({phase:event.phase});if(typeof event.text==='string'){const parts=event.text.match(/\s+|\S+\s*/gu)||[];for(let k=0;k<parts.length;k++){body+=parts[k];update({body});if(k+1<parts.length&&!document.hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)await new Promise(r=>setTimeout(r,18))}}if(event.done){complete=true;waitFor('');setCriteriaTurn(!!event.needCriteria);if(event.newInventory)mark([]);update({body,rows:event.rows,report:event.preserveCards?latest?.report:event.report,allShown:event.preserveCards?latest?.allShown:event.textOnly===true,comparison:event.comparison,transcriptLines:event.comparison?comparisonMatrix(event.comparison).map(cells=>cells.join(' | ')):event.rows?.map((r,i)=>fmt(i+1)+'. '+rowText(r)),scope:event.scope,memory:event.memory,focusId:event.focusId===undefined?latest?.focusId:event.focusId,textOnly:event.textOnly===true,viewKey:event.preserveCards?latest?.viewKey:log.length+1,cardIds:event.preserveCards?previous:event.rows?.map(r=>r.id),valueScope:event.valueScope||null,pendingMoney:event.pendingMoney||''});break}}if(done)break}}
  finally{await reader.cancel().catch(()=>{})}
  if(!complete)throw Error('پاسخ کامل نرسید. لطفاً دوباره تلاش کنید.');
 }catch(e){if(ai)update({body:e.message||'پاسخ دریافت نشد.',failed:true,rows:null});else N(e.message)}finally{lock.current=false;B(false)}
}
const label=(k,child)=>E('label',{key:k,style:{display:'grid',gap:'.3rem'}},names[k],child),input=k=>label(k,enums[k]?E('select',{value:c[k]??'',onChange:e=>{C({...c,[k]:e.target.value});clear()}},E('option',{value:''},'تعیین نشده'),Object.entries(enums[k]).map(([v,t])=>E('option',{key:v,value:v},t))):E('input',{type:k==='district'?'text':'number',step:1,value:c[k]??'',onChange:e=>{C({...c,[k]:e.target.value});clear()}}));const grid={display:'grid',gap:'.75rem',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,12rem),1fr))'};
function rowText(r){const l=listingMap.get(r.id),p=propertyMap.get(r.property);if(!l||!p)return 'این فایل در فهرست فعلی در دسترس نیست.';const cost=(l.kind==='sale'?[['فروش',l.price]]:[['ودیعه',l.deposit],['اجاره',l.rent]]).map(([label,v])=>label+': '+(v==null?'ثبت نشده':fmt(v)+' تومان')).join('، ');return [enums.property_kind[p.kind],p.district,p.area!=null?fmt(p.area)+' متر':null,p.rooms!=null?fmt(p.rooms)+(['apartment','villa'].includes(p.kind)?' خواب':' اتاق'):null,cost].filter(Boolean).join(' · ')}
const listingMap=R.useMemo(()=>new Map(ws.data.listings.map(x=>[x.id,x])),[ws.data.listings]),propertyMap=R.useMemo(()=>new Map(ws.data.properties.map(x=>[x.id,x])),[ws.data.properties]);
function comparisonMatrix(xs){const missing='ثبت نشده',num=x=>x==null?missing:fmt(x),money=x=>x==null?missing:fmt(x)+' تومان',feature=x=>x==='yes'?'دارد':x==='no'?'ندارد':missing;const lines=[['مشخصات',...xs.map(x=>x.caption||[enums.property_kind[x.property_kind]||'ملک',x.district,x.area==null?'':num(x.area)+' متر'].filter(Boolean).join(' · '))],...[
 ['معامله',x=>x.kind==='sale'?'فروش':'اجاره'],['نوع ملک',x=>enums.property_kind[x.property_kind]||missing],['محله',x=>x.district||missing],['مساحت (متر)',x=>num(x.area)],['تعداد اتاق',x=>num(x.rooms)],['سال ساخت',x=>num(x.built_year)],...(xs.some(x=>x.kind==='sale')?[['قیمت فروش',x=>x.kind==='sale'?money(x.price):'—'],['قیمت هر متر',x=>x.kind==='sale'?money(x.toman_per_m2):'—']]:[]),...(xs.some(x=>x.kind==='rent')?[['ودیعه',x=>x.kind==='rent'?money(x.deposit):'—'],['اجارهٔ ماهانه',x=>x.kind==='rent'?money(x.rent):'—']]:[]),['پارکینگ',x=>feature(x.parking)],['آسانسور',x=>feature(x.elevator)],['انباری',x=>feature(x.storage_room)]].map(([label,get])=>[label,...xs.map(get)])];return lines}
function comparisonTable(xs){if(!xs?.length)return null;const [head,...body]=comparisonMatrix(xs);return E('div',{className:'ac-table-wrap',tabIndex:0},E('table',null,E('caption',null,'مقایسهٔ فایل‌های انتخاب‌شده'),E('thead',null,E('tr',null,head.map((v,i)=>E('th',{key:i,scope:'col'},v)))),E('tbody',null,body.map(([label,...values])=>E('tr',{key:label},E('th',{scope:'row'},label),values.map((v,i)=>E('td',{key:i},v)))))))}
const cards=(rows,c,key,textList=false)=>{if(!rows?.length)return null;const visible=textList||key==null||expanded[key]?rows:rows.slice(0,3);const items=visible.map((r,idx)=>{const report=key!=null?log[key]?.report:null;const check=report&&E('label',{className:'ac-check'},E('input',{type:'checkbox','aria-label':'انتخاب فایل '+fmt(idx+1),disabled:busy,checked:marked.some(x=>x.report===report&&x.n===idx+1),onChange:()=>toggle(report,idx+1,r.id,key+1)}));const money=(r.kind||c?.kind)==='sale'?['budget']:['max_deposit','max_rent'];const l=listingMap.get(r.id),p=propertyMap.get(r.property);if(textList)return E('li',{key:r.id},check,' ',rowText(r));if(!l||!p)return null;return E('article',{className:'panel',key:r.id,style:{padding:'.65rem',display:'grid',gap:'.25rem',alignContent:'start',minWidth:0,overflowWrap:'anywhere'}},check,E('strong',null,[enums.property_kind[p.kind]||'ملک',p.district].filter(Boolean).join(' · ')),E('small',null,[p.area!=null?fmt(p.area)+' متر':'',p.rooms!=null?fmt(p.rooms)+(['apartment','villa'].includes(p.kind)?' خواب':' اتاق'):''].filter(Boolean).join(' · ')),E('span',null,money.map(k=>{const v=l[{budget:'price',max_deposit:'deposit',max_rent:'rent'}[k]];return names[k]+': '+(v==null?'ثبت نشده':fmt(v)+' تومان')}).join(' | ')),!r.ai&&E('small',null,Object.keys(r.extra).length?Object.entries(r.extra).map(([k,v])=>names[k]+': '+fmt(v)+' تومان ('+fmt(v*100/c[k])+'٪) بالاتر از بودجه، در محدودهٔ تلورانس').join(' · '):'مطابق شرط‌های الزامی'+(money.some(k=>c[k]!=null&&c[k]!=='')?' و داخل بودجه':'')),r.hits.length>0&&E('small',null,'ترجیح‌های تأمین‌شده: '+r.hits.map(k=>names[k]).join('، ')),manual?E('button',{onClick:()=>open('listings',l)},'مشاهدهٔ فایل'):viewButton(l))});return E('div',{style:{containerType:'inline-size',width:'100%',minWidth:0}},!textList&&rows.some(r=>r.ai)&&E('small',null,'پیشنهادها از بین فایل‌های فعال'),textList?E('ol',null,items):E('div',{className:'advisor-result-grid'},items),!textList&&key!=null&&rows.length>3&&E('div',{className:'ac-count'},E('small',{'aria-live':'polite'},fmt(visible.length)+' از '+fmt(rows.length)),E('button',{type:'button','aria-expanded':!!expanded[key],onClick:()=>expand(xs=>({...xs,[key]:!xs[key]}))},expanded[key]?'کمتر':'بیشتر')))};
return E('section',{dir:'rtl',style:{display:'grid',gap:'1rem'}},E('style',null,'.advisor-result-grid{display:grid;gap:.5rem;grid-template-columns:minmax(0,1fr)}@container(min-width:30rem){.advisor-result-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@container(min-width:47rem){.advisor-result-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}'),manual?E('section',{className:'panel mm-manual-criteria-v1',style:{padding:'clamp(.8rem,2vw,1.6rem)'}},E('style',null,".mm-manual-criteria-v1{direction:rtl;container-type:inline-size;min-width:0}.mm-manual-criteria-v1>header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.75rem;margin-bottom:1.25rem}.mm-manual-criteria-v1 h2,.mm-manual-criteria-v1 h3{margin:0}.mm-manual-criteria-v1 fieldset{margin:0}.mm-manual-criteria-v1 legend{padding-inline:.6rem}.mm-manual-criteria-v1 .mc-group{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:1rem 1.3rem;align-items:end}.mm-manual-criteria-v1 .mc-box{min-width:0;padding:clamp(.8rem,2%,1.4rem);border:1px solid var(--line);border-radius:.85rem;background:var(--paper);display:grid;gap:1rem}.mm-manual-criteria-v1 h3{font-size:1rem;border-inline-start:3px solid var(--accent,currentColor);padding-inline-start:.6rem}.mm-manual-criteria-v1 fieldset label{min-width:0;display:grid;gap:.45rem}.mm-manual-criteria-v1 fieldset :is(input,select){width:100%;min-width:0;max-width:100%;box-sizing:border-box;margin:0}.mm-manual-criteria-v1 .mc-money{display:grid;gap:.6rem;min-width:0}.mm-manual-criteria-v1 input[type=range]{padding:0}.mm-manual-criteria-v1 fieldset>button{justify-self:end;padding-inline:1.4rem}.mm-manual-criteria-v1 .mc-box p{margin:0;line-height:1.8}@container(max-width:32rem){.mm-manual-criteria-v1 fieldset>button{width:100%}}"),E('header',null,E('h2',null,'جست‌وجوی دستی و تنظیم تلورانس'),switchPage),E('fieldset',{disabled:busy,style:{display:'grid',gap:'.8rem',minWidth:0,border:'1px solid var(--line)',borderRadius:'1rem',padding:'1rem'}},E('legend',null,demand?'جست‌وجو برای تقاضای '+(ws.data.contacts.find(x=>x.id===demand.contact_id)?.name||demand.id):'جست‌وجوی فایل عرضه'),[['معامله و موقعیت',['kind','property_kind','district']],['مشخصات ملک',Object.keys(names).filter(k=>!['kind','property_kind','district','parking','elevator','storage_room','budget','max_deposit','max_rent'].includes(k))],['امکانات',['parking','elevator','storage_room']]].map(([title,keys])=>keys.some(k=>k in names)&&E('section',{key:title,className:'mc-box'},E('h3',null,title),E('div',{className:'mc-group'},keys.filter(k=>k in names).map(input)))),E('section',{className:'mc-box'},E('h3',null,'بودجه و تلورانس'),!money.length&&E('p',null,'برای تنظیم بودجه و تلورانس، نوع معامله را انتخاب کنید.'),E('div',{className:'mc-group'},money.map(k=>E('section',{className:'panel mc-money',style:{padding:'.85rem'},key:k},input(k),E('small',null,'تومان'),E('label',{style:{display:'grid'}},'تلورانس '+fmt(tol[k]||0)+'٪',E('input',{type:'range',min:0,max:100,value:tol[k]||0,onChange:e=>{T({...tol,[k]:+e.target.value});clear()}})),E('small',null,c[k]!=null&&c[k]!==''?'سقف جست‌وجو: '+fmt(Math.floor(Number(c[k])*(100+(tol[k]||0))/100))+' تومان':'بدون سقف تعیین‌شده'))))),E('button',{disabled:!c.kind,onClick:()=>run(false)},'یافتن فایل با همین شرط‌ها')),note,rows?.length===0?'فایلی پیدا نشد.':null,cards(rows,c)):E('section',{className:'ac-chat panel',ref:panelRef},preview(),E('style',null,`.ac-chat{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:.45rem;padding:.6rem;min-width:0;height:max(16rem,var(--advisor-room,calc(100dvh - 11.8rem)));box-sizing:border-box}.ac-check,.ac-selection{display:inline-flex;align-items:center;flex-wrap:wrap;gap:.4rem}.ac-table-wrap{max-width:100%;min-width:0;overflow-x:auto;margin-block:.6rem}.ac-table-wrap table{border-collapse:collapse;width:100%;color:var(--ink);background:var(--paper)}.ac-table-wrap caption{text-align:start;font-weight:bold;padding:.4rem}.ac-table-wrap th,.ac-table-wrap td{text-align:start;white-space:nowrap;padding:.4rem .65rem;border:1px solid var(--line)}.ac-check input{width:auto;margin:0;vertical-align:middle}.ac-selection{padding:.4rem;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:.6rem}.ac-chat header{display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap}.ac-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.65rem 1.15rem}.ac-actions>a,.ac-actions>button{padding:.3rem .5rem;line-height:1.6}.ac-chat ol>li{line-height:1.8;padding-block:.22rem}.ac-chat .ac-toast{position:fixed;inset-inline:0;bottom:1.2rem;margin-inline:auto;width:max-content;max-width:90vw;z-index:1000;pointer-events:none;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:.7rem;padding:.55rem 1rem}.ac-toast:empty{display:none}.ac-log{min-height:0;overflow:auto;display:flex;flex-direction:column;gap:.65rem;padding:.4rem}.ac-msg{flex:none;min-width:0;border:1px solid var(--line);border-radius:.85rem;padding:.5rem .75rem;overflow-wrap:anywhere;white-space:pre-wrap}.ac-view-switch{display:block;margin-block:.6rem 1rem}.ac-file-page{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem}.ac-file-card{border:1px solid var(--line);border-radius:.65rem;padding:.55rem;overflow-wrap:anywhere}.ac-file-nav{display:flex;justify-content:center;align-items:center;gap:.65rem;margin:.5rem}.ac-file-card strong{display:block;margin-bottom:.3rem}@media(max-width:540px){.ac-file-page{grid-template-columns:1fr}}@keyframes acThink{50%{opacity:.28}}.ac-thinking{animation:acThink 1s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.ac-thinking{animation:none}}.ac-msg p{margin:.2rem 0}.ac-user{align-self:flex-start;max-width:85%;background:color-mix(in srgb,var(--brand) 10%,var(--paper))}.ac-ai{align-self:stretch;margin-inline-start:3%;background:color-mix(in srgb,var(--brand) 3%,var(--paper))}.ac-compose{position:relative}.ac-compose textarea{box-sizing:border-box;width:100%;padding:.7rem;padding-inline-end:6rem;min-height:3.15rem;resize:vertical}.ac-compose button{position:absolute;inset-inline-end:.45rem;bottom:.6rem;font-size:.8rem}.ac-notice{display:block;font-size:.7rem;line-height:1.5;color:var(--muted);border:1px solid color-mix(in srgb,var(--bad) 38%,var(--line));background:color-mix(in srgb,var(--bad) 3%,var(--paper));border-radius:.5rem;padding:.2rem .5rem}.ac-count{display:flex;align-items:center;gap:.5rem;color:var(--muted);margin-top:.25rem}.ac-count button{font:inherit;font-size:.77rem;background:none;color:var(--brand);padding:.15rem .45rem;border:1px solid var(--line)}`),E('header',null,E('strong',null,'AI'),E('div',{className:'ac-actions'},E('div',{className:'ac-toast',role:'status','aria-live':'polite'},copyStatus),E('button',{type:'button',disabled:busy||!log.length,onClick:copyChat,style:{fontSize:'.82rem'}},'کپی متن گفتگو'),E('a',{href:otherEdition.pathname+otherEdition.search},freeMode?'V2 آزاد · رفتن به V1':'V1 · رفتن به V2 آزاد'),switchPage,ws.user.role==='admin'&&E('a',{style:{fontSize:'.82rem'},href:'/desk/demands?advisor=settings',target:'_blank',rel:'noopener'},'تنظیمات AI'))),E('div',{ref:end,role:'log','aria-label':'پیام‌های گفتگو',className:'ac-log'},!log.length&&E('p',null,'برای مشتری‌ات دنبال چه ملکی می‌گردی؟ محله، متراژ یا بودجه را به زبان خودت بنویس.'),log.map((m,i)=>E('article',{key:i,className:'ac-msg '+(m.role==='user'?'ac-user':'ac-ai')},E('strong',null,m.role==='user'?'شما':m.model?'AI · '+m.model:'AI'),freeMode&&m.role==='assistant'?(m.body?E('div',null,freeBody(m.body,i)):E('p',{className:'ac-thinking',role:'status'},'در حال بررسی •••')):E('p',null,m.body||m.phase||'در حال بررسی درخواست…'),m.memory&&E('small',null,(freeMode?'':m.scope?'دامنهٔ جست‌وجو: ':'برداشت دستیار: ')+m.memory),m.rows&&cards(m.rows,m.criteria,i,m.textOnly),comparisonTable(m.comparison)))),E('form',{onSubmit:e=>{e.preventDefault();run(true)},style:{display:'grid',gap:'.2rem'}},(marked.length>0||waiting)&&E('div',{className:'ac-selection'},marked.length>0?E('small',null,'انتخاب‌شده: '+marked.map(x=>x.label+' / '+fmt(x.n)).join('، ')):E('small',null,'در انتظار تأیید جست‌وجو'),marked.length>0&&E('button',{type:'button',disabled:busy,onClick:()=>run(true,'apply')},waiting?'اجرای درخواست قبلی روی انتخاب‌ها':marked.length>1?'مقایسهٔ انتخاب‌ها':'نمایش انتخاب'),marked.length>0&&E('button',{type:'button',disabled:busy,onClick:()=>mark([])},'پاک کردن انتخاب'),waiting&&!marked.length&&E('button',{type:'button',disabled:busy,onClick:()=>run(true,'fresh')},'بله، جست‌وجوی تازه')),E('div',{className:'ac-compose'},E('textarea',{'aria-label':'پیام به دستیار',placeholder:'پیامت را بنویس…',rows:2,maxLength:1500,value:text,onChange:e=>X(e.target.value),onKeyDown:e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();run(true)}}}),E('button',{type:'submit',disabled:busy||!text.trim()},busy?'…':'ارسال')),E('small',{className:'ac-notice'},'متن گفت‌وگو و مشخصات مقایسه‌ای فایل‌های مجاز برای GapGPT ارسال می‌شود. نام، نشانی دقیق یا شماره تماس ننویسید. Shift+Enter برای خط جدید.'))))}
