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
            : advisor?'دستیار مشاور':Xi[t],
        ),
        U.default.createElement("span", { className: "spacer" }),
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
        advisor ? U.default.createElement(AdvisorDesk,M) : t === "workflow"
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

function AdvisorDesk({ws,open}){
const R=U,E=R.default.createElement,params=new URLSearchParams(location.search),demand=ws.data.demands.find(d=>d.id===params.get('demand')),names={kind:'نوع معامله',property_kind:'نوع ملک',district:'محله‌ها (با ویرگول جدا کنید)',min_area:'حداقل متراژ',rooms:'تعداد اتاق',built_year:'سال ساخت',unit_floor:'طبقه واحد',floor_count:'تعداد طبقات',parking:'پارکینگ',elevator:'آسانسور',storage_room:'انباری',budget:'قیمت خرید',max_deposit:'ودیعه',max_rent:'اجارهٔ ماهانه'},enums={kind:{sale:'خرید',rent:'اجاره'},property_kind:{apartment:'آپارتمان',villa:'ویلایی',office:'اداری',shop:'مغازه',land:'زمین',warehouse:'انبار'}},feature={yes:'الزامی',prefer:'ترجیحی'};for(const k of ['parking','elevator','storage_room'])enums[k]=feature;
const [c,C]=R.useState(()=>Object.fromEntries(Object.keys(names).filter(k=>demand?.[k]!=null&&demand[k]!=='any').map(k=>[k,demand[k]]))),[tol,T]=R.useState({}),[text,X]=R.useState(''),[note,N]=R.useState(''),[busy,B]=R.useState(false),[rows,V]=R.useState(null);const money=c.kind==='sale'?['budget']:c.kind==='rent'?['max_deposit','max_rent']:[],fmt=x=>new Intl.NumberFormat('fa-IR').format(x),clear=()=>{V(null);N('')};
const [log,L]=R.useState([]),end=R.useRef(null),lock=R.useRef(false);R.useEffect(()=>{const el=end.current;if(el)el.scrollTop=el.scrollHeight},[log,busy]);
async function run(ai){
 if(lock.current||(ai&&!text.trim()))return;
 lock.current=true;B(true);N('');
 const update=patch=>L(xs=>xs.map((m,i)=>i===xs.length-1?{...m,...patch}:m));
 try{
  if(!ai){V(await sl('advisor/search','POST',{criteria:c,tolerance:tol}));return}
  const msg=text.trim(),history=log.filter(m=>!m.failed).slice(-10).map(m=>({role:m.role,text:m.body.slice(0,650)}));
  const memory=log.slice().reverse().find(m=>typeof m.memory==='string')?.memory||'';
  const latest=log.slice().reverse().find(m=>!m.failed&&Array.isArray(m.rows));const scope=latest?.scope||null,previous=latest?.rows.map(r=>r.id)||[],pendingMoney=latest?.pendingMoney||'';
  X('');L(xs=>[...xs,{role:'user',body:msg},{role:'assistant',body:''}]);
  const res=await fetch('/api/advisor/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:msg,history,previous,scope,form:c,memory,pendingMoney})});
  if(!res.ok)throw Error((await res.json().catch(()=>({}))).error||'اتصال به سرور برقرار نشد.');
  if(!res.body)throw Error('جریان پاسخ در دسترس نیست.');
  const reader=res.body.getReader(),dec=new TextDecoder();let buf='',body='',complete=false;
  try{while(!complete){const {value,done}=await reader.read();buf+=dec.decode(value,{stream:!done});const lines=buf.split('\n');buf=lines.pop();for(const line of lines){if(!line.startsWith('data:'))continue;const event=JSON.parse(line.slice(5));if(event.error)throw Error(event.error);if(typeof event.text==='string'){body+=event.text;update({body})}if(event.done){complete=true;update({body,rows:event.rows,scope:event.scope,memory:event.memory,pendingMoney:event.pendingMoney||''});break}}if(done)break}}
  finally{await reader.cancel().catch(()=>{})}
  if(!complete)throw Error('پاسخ کامل نرسید. لطفاً دوباره تلاش کنید.');
 }catch(e){if(ai)update({body:e.message||'پاسخ دریافت نشد.',failed:true,rows:null});else N(e.message)}finally{lock.current=false;B(false)}
}
const label=(k,child)=>E('label',{key:k,style:{display:'grid',gap:'.3rem'}},names[k],child),input=k=>label(k,enums[k]?E('select',{value:c[k]??'',onChange:e=>{C({...c,[k]:e.target.value});clear()}},E('option',{value:''},'تعیین نشده'),Object.entries(enums[k]).map(([v,t])=>E('option',{key:v,value:v},t))):E('input',{type:k==='district'?'text':'number',step:1,value:c[k]??'',onChange:e=>{C({...c,[k]:e.target.value});clear()}}));const grid={display:'grid',gap:'.75rem',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,12rem),1fr))'};
const cards=(rows,c)=>{if(!rows?.length)return null;const items=rows.map(r=>{const money=(r.kind||c?.kind)==='sale'?['budget']:['max_deposit','max_rent'];const l=ws.data.listings.find(x=>x.id===r.id),p=ws.data.properties.find(x=>x.id===r.property);if(!l||!p)return null;return E('article',{className:'panel',key:r.id,style:{padding:'.65rem',display:'grid',gap:'.25rem',alignContent:'start',minWidth:0,overflowWrap:'anywhere'}},E('strong',null,[enums.property_kind[p.kind]||'ملک',p.district].filter(Boolean).join(' · ')),E('small',null,[p.area!=null?fmt(p.area)+' متر':'',p.rooms!=null?fmt(p.rooms)+(p.kind==='office'?' اتاق':' خواب'):''].filter(Boolean).join(' · ')),E('span',null,money.map(k=>{const v=l[{budget:'price',max_deposit:'deposit',max_rent:'rent'}[k]];return names[k]+': '+(v==null?'ثبت نشده':fmt(v)+' تومان')}).join(' | ')),!r.ai&&E('small',null,Object.keys(r.extra).length?Object.entries(r.extra).map(([k,v])=>names[k]+': '+fmt(v)+' تومان ('+fmt(v*100/c[k])+'٪) بالاتر از بودجه، در محدودهٔ تلورانس').join(' · '):'مطابق شرط‌های الزامی'+(money.some(k=>c[k]!=null&&c[k]!=='')?' و داخل بودجه':'')),r.hits.length>0&&E('small',null,'ترجیح‌های تأمین‌شده: '+r.hits.map(k=>names[k]).join('، ')),E('button',{onClick:()=>open('listings',l)},'مشاهدهٔ فایل'))});return E('div',{style:{containerType:'inline-size',width:'100%',minWidth:0}},rows.some(r=>r.ai)&&E('small',null,'پیشنهادها از بین فایل‌های فعال'),E('div',{className:'advisor-result-grid'},items))};
return E('section',{dir:'rtl',style:{display:'grid',gap:'1rem'}},E('style',null,'.advisor-result-grid{display:grid;gap:.5rem;grid-template-columns:minmax(0,1fr)}@container(min-width:30rem){.advisor-result-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@container(min-width:47rem){.advisor-result-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}'),E('details',{className:'panel',style:{padding:'.8rem'}},E('summary',null,'جست‌وجوی دستی و تنظیم تلورانس'),E('fieldset',{disabled:busy,style:{display:'grid',gap:'.8rem',minWidth:0,border:'1px solid var(--line)',borderRadius:'1rem',padding:'1rem'}},E('legend',null,demand?'جست‌وجو برای تقاضای '+(ws.data.contacts.find(x=>x.id===demand.contact_id)?.name||demand.id):'جست‌وجوی فایل عرضه'),E('h3',null,'شرط‌های قابل ویرایش'),E('div',{style:grid},Object.keys(names).filter(k=>!['budget','max_deposit','max_rent'].includes(k)).map(input)),E('div',{style:grid},money.map(k=>E('section',{className:'panel',style:{padding:'.75rem'},key:k},input(k),E('small',null,'تومان'),E('label',{style:{display:'grid'}},'تلورانس '+fmt(tol[k]||0)+'٪',E('input',{type:'range',min:0,max:100,value:tol[k]||0,onChange:e=>{T({...tol,[k]:+e.target.value});clear()}})),E('small',null,c[k]!=null&&c[k]!==''?'سقف جست‌وجو: '+fmt(Math.floor(Number(c[k])*(100+(tol[k]||0))/100))+' تومان':'بدون سقف تعیین‌شده')))),E('button',{disabled:!c.kind,onClick:()=>run(false)},'یافتن فایل با همین شرط‌ها')),note,rows?.length===0?'فایلی پیدا نشد.':null,cards(rows,c)),E('details',{open:true,className:'panel',style:{padding:'1rem'}},E('summary',null,'گفت‌وگو با دستیار مشاور'),E('div',{ref:end,role:'log','aria-label':'پیام‌های گفتگو',style:{height:'clamp(18rem,50vh,40rem)',overflowY:'auto',padding:'1rem',display:'flex',flexDirection:'column',gap:'1rem'}},!log.length&&E('p',null,'برای مشتری‌ات دنبال چه ملکی می‌گردی؟ محله، متراژ یا بودجه را به زبان خودت بنویس.'),log.map((m,i)=>E('article',{key:i,style:{alignSelf:m.role==='user'?'flex-start':'stretch',maxWidth:'95%',borderInlineStart:'3px solid var(--line)',padding:'0 .8rem',whiteSpace:'pre-wrap',overflowWrap:'anywhere'}},E('strong',null,m.role==='user'?'شما':'دستیار مشاور'),E('p',null,m.body||'در حال بررسی درخواست…'),m.memory&&E('small',null,(m.scope?'دامنهٔ جست‌وجو: ':'برداشت دستیار: ')+m.memory),m.rows&&cards(m.rows,m.criteria)))),E('form',{onSubmit:e=>{e.preventDefault();run(true)},style:{display:'grid',gap:'.4rem',borderTop:'1px solid var(--line)',paddingTop:'.8rem'}},E('textarea',{'aria-label':'پیام به دستیار',placeholder:'پیامت را بنویس…',rows:3,maxLength:1500,value:text,onChange:e=>X(e.target.value),onKeyDown:e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();run(true)}}}),E('button',{type:'submit',disabled:busy||!text.trim()},busy?'در حال پاسخ…':'ارسال پیام'),E('small',null,'متن گفت‌وگو و مشخصات مقایسه‌ای فایل‌های مجاز برای GapGPT ارسال می‌شود. نام، نشانی دقیق یا شماره تماس ننویسید. Shift+Enter برای خط جدید.'))))}
