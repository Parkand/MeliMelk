function tm({ user: t, password: e, logout: l, appearance: a }) {
  let [n, i] = (0, V.useState)(""),
    [s, o] = (0, V.useState)(""),
    [u, r] = (0, V.useState)(""),
    c = (0, V.useRef)(null),
    [h, f, d, y] = a,
    v = "daftar.avatar." + t.id,
    [b, p] = V.useState(null), [busy,setBusy]=V.useState(true),
    g =
      t.role === "admin"
        ? "\u0645\u062F\u06CC\u0631 \u06A9\u0644"
        : t.role === "office_manager"
          ? "\u0645\u062F\u06CC\u0631 \u062F\u0641\u062A\u0631"
          : "\u0645\u0634\u0627\u0648\u0631 \u0627\u0645\u0644\u0627\u06A9";
  (0, V.useEffect)(() => {
    if (!n) return;
    let x = (T) => {
        c.current?.contains(T.target) || i("");
      },
      M = (T) => {
        T.key === "Escape" &&
          (c.current?.querySelector('[aria-expanded="true"]')?.focus(), i(""));
      };
    return (
      document.addEventListener("pointerdown", x),
      document.addEventListener("keydown", M),
      () => {
        (document.removeEventListener("pointerdown", x),
          document.removeEventListener("keydown", M));
      }
    );
  }, [n]);
  V.useEffect(()=>{let live=true;p(null);setBusy(true);fetch('/api/my-avatar',{cache:'no-store'}).then(async res=>{if(!res.ok)throw Error();return res.json()}).then(data=>{if(live)p(data.pixels)}).catch(()=>{if(live)r('خواندن تصویر از سرور ممکن نشد.')}).finally(()=>{if(live)setBusy(false)});return ()=>{live=false}},[t.id]);
  async function persist(pixels){const res=await fetch('/api/my-avatar',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({pixels})});if(!res.ok)throw Error();p(pixels);try{localStorage.removeItem(v)}catch{}r(pixels?'تصویر در حساب شما ذخیره شد.':'تصویر حذف شد.')}
  function m(x) {
    (i(""), r(""), o(x));
  }
  async function _(x) {
    if (x && !busy)
      try { setBusy(true);
        if (
          x.size > 5e6 ||
          !["image/jpeg", "image/png", "image/webp"].includes(x.type)
        )
          throw Error();
        let M = await createImageBitmap(x),
          T = document.createElement("canvas");
        T.width = T.height = 48;
        let N = T.getContext("2d"),
          E = Math.min(M.width, M.height);
        (N.drawImage(
          M,
          (M.width - E) / 2,
          (M.height - E) / 2,
          E,
          E,
          0,
          0,
          48,
          48,
        ),
          M.close());
        let S = btoa(String.fromCharCode(...N.getImageData(0, 0, 48, 48).data));
        await persist(S);
      } catch {r('ذخیره نشد. اتصال و فرمت تصویر (PNG، JPEG یا WebP، حداکثر ۵ مگابایت) را بررسی کنید.')} finally {setBusy(false)}
  }
  return V.default.createElement(
    "div",
    { className: "da-account", ref: c },
    V.default.createElement(
      "button",
      {
        type: "button",
        className: "da-mode",
        "aria-label":
          "\u0638\u0627\u0647\u0631 \u0628\u0631\u0646\u0627\u0645\u0647",
        title: "\u0638\u0627\u0647\u0631 \u0628\u0631\u0646\u0627\u0645\u0647",
        "aria-expanded": n === "theme",
        onClick: () => i(n === "theme" ? "" : "theme"),
      },
      V.default.createElement(
        "svg",
        {
          width: "21",
          height: "21",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.7",
          "aria-hidden": "true",
        },
        V.default.createElement("rect", {
          x: "2",
          y: "3",
          width: "20",
          height: "14",
          rx: "2",
        }),
        V.default.createElement("path", { d: "M8 21h8m-4-4v4" }),
      ),
    ),
    V.default.createElement(
      "button",
      {
        className: "da-user",
        "aria-label":
          "\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC " +
          t.name,
        "aria-expanded": n === "account",
        onClick: () => i(n === "account" ? "" : "account"),
      },
      V.default.createElement(Qb, { name: t.name, pixels: b }),
      V.default.createElement(
        "span",
        { className: "da-id" },
        V.default.createElement("b", null, t.name),
        V.default.createElement("small", null, g),
      ),
    ),
    n &&
      V.default.createElement(
        "div",
        { className: "da-pop" },
        n === "theme"
          ? V.default.createElement(
              V.default.Fragment,
              null,
              V.default.createElement(Xb, { value: d, change: y }),
              V.default.createElement(
                "strong",
                null,
                "\u062D\u0627\u0644\u062A \u0646\u0645\u0627\u06CC\u0634",
              ),
              Object.entries(Pd).map(([x, M]) =>
                V.default.createElement(
                  "button",
                  {
                    key: x,
                    "aria-pressed": h === x,
                    onClick: () => {
                      (f(x), i(""));
                    },
                  },
                  M,
                  h === x ? " \u2713" : "",
                ),
              ),
            )
          : V.default.createElement(
              V.default.Fragment,
              null,
              V.default.createElement(
                "strong",
                null,
                t.name,
                V.default.createElement("small", null, g),
              ),
              V.default.createElement(
                "button",
                { onClick: () => m("profile") },
                "\u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u0645\u0646",
              ),
              V.default.createElement(
                "button",
                { onClick: () => m("settings") },
                "\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u062D\u0633\u0627\u0628",
              ),
              V.default.createElement(
                "button",
                {
                  onClick: () => {
                    (i(""), l());
                  },
                },
                "\u062E\u0631\u0648\u062C",
              ),
            ),
      ),
    s === "profile" ? V.default.createElement(MmTabbedSelf,{key:t.id,user:t,role:g,avatar:b,avatarBusy:busy,updated:p,close:()=>o("")}) : s &&
      V.default.createElement(
        mmDialog,
        {
          title:
            s === "profile"
              ? "\u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u0645\u0646"
              : "\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u062D\u0633\u0627\u0628",
          close: () => o(""),
        },
        V.default.createElement(
          "div",
          { className: s === "profile" ? "da-body mm-profile-wide" : "da-body mm-account-form" },
          s === "profile"
            ? V.default.createElement(
                V.default.Fragment,
                null,
                V.default.createElement("section",{className:"mm-profile-photo"},V.default.createElement(Qb, { name: t.name, pixels: b }),
                V.default.createElement("b", null, t.name, " \xB7 ", g),
                V.default.createElement("span", { dir: "ltr" }, t.email),
                V.default.createElement(
                  "label",
                  null,
                  "انتخاب تصویر حساب (حداکثر ۵ مگابایت)",
                  V.default.createElement("input", {
                    type: "file", disabled:busy,
                    accept: "image/png,image/jpeg,image/webp",
                    onChange: (x) => _(x.target.files[0]),
                  }),
                ),
                b && V.default.createElement("button",{type:"button",disabled:busy,onClick:async()=>{setBusy(true);try{await persist(null)}catch{r("حذف تصویر انجام نشد.")}finally{setBusy(false)}}},"حذف تصویر"), V.default.createElement("small", { role: "status" }, busy?"در حال ارتباط با سرور…":u)), V.default.createElement(MmPrivateDetails,{key:t.id,userId:t.id}),
              )
            : V.default.createElement(
                V.default.Fragment,
                null,
                V.default.createElement(Xb, { value: d, change: y }),
                V.default.createElement(
                  "label",
                  null,
                  "\u062D\u0627\u0644\u062A \u0646\u0645\u0627\u06CC\u0634",
                  V.default.createElement(
                    "select",
                    { value: h, onChange: (x) => f(x.target.value) },
                    Object.entries(Pd).map(([x, M]) =>
                      V.default.createElement(
                        "option",
                        { key: x, value: x },
                        M,
                      ),
                    ),
                  ),
                ),
                V.default.createElement(
                  "button",
                  {
                    onClick: () => {
                      (o(""), e(() => o("settings")));
                    },
                  },
                  "\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631",
                ),
              ),
        ),
      ),
  );
}

/* mmTeamProfile1 */

function MmPrivateDetails({userId}) {
 const R=V.default,h=R.createElement,[data,set]=R.useState(null),[busy,B]=R.useState(false),[msg,M]=R.useState(''),[attempt,retry]=R.useState(0);
 R.useEffect(()=>{let live=true;set(null);M('در حال خواندن پروفایل…');fetch('/api/my-profile',{cache:'no-store'}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{if(live){set(d);M('')}}).catch(()=>{if(live)M('خواندن اطلاعات ممکن نشد.')});return ()=>{live=false}},[userId,attempt]);
 const fields=[['ارتباط و محل سکونت',[['birth','تاریخ تولد (میلادی)','date'],['mobile','موبایل','tel'],['office','تلفن کاری','tel'],['city','شهر'],['address','نشانی','textarea']]],['حساب‌های کاری و شبکه‌های اجتماعی',[['workEmail','ایمیل کاری','email'],['website','وب‌سایت (با https://)','url'],['telegram','شناسهٔ تلگرام'],['instagram','شناسهٔ اینستاگرام'],['linkedin','نشانی لینکدین (با https://)','url']]]];
 return h('form',{className:'mm-private-form',onSubmit:async e=>{e.preventDefault();if(!data||busy)return;B(true);M('');try{const r=await fetch('/api/my-profile',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw Error(r.status===422?'تاریخ، تلفن یا نشانی واردشده معتبر نیست.':'اطلاعات ذخیره نشد.');M('اطلاعات پروفایل ذخیره شد.')}catch(err){M(err.message||'ارتباط با سرور برقرار نشد.')}finally{B(false)}}},h('p',null,'این اطلاعات اختیاری است و در جدول تیم یا سایت عمومی نمایش داده نمی‌شود.'), data&&fields.map(([section,items])=>h('fieldset',{key:section,disabled:busy},h('legend',null,section),items.map(([k,label,type='text'])=>h('label',{key:k},label,h(type==='textarea'?'textarea':'input',{type:type==='textarea'?undefined:type,value:data[k]||'',dir:['city','address'].includes(k)?'auto':'ltr',maxLength:k==='address'?600:220,onChange:e=>{set({...data,[k]:e.target.value});M('')}}))))),data?h('button',{type:'submit',className:'primary',disabled:busy},busy?'در حال ذخیره…':'ذخیرهٔ اطلاعات'):msg==='خواندن اطلاعات ممکن نشد.'&&h('button',{type:'button',onClick:()=>retry(attempt+1)},'تلاش دوباره'),h('small',{role:'status'},msg));
}

/* mm-team-profile-v2 */

function MmTabbedSelf({user,role,avatar,avatarBusy,updated,close}) {
 const R=V.default,h=R.createElement,[tab,T]=R.useState(0),[data,D]=R.useState(null),[draft,P]=R.useState(undefined),[busy,B]=R.useState(false),[msg,M]=R.useState(''),[reload,L]=R.useState(0),[dirty,A]=R.useState(false),lock=R.useRef(false);
 const tabs=['حساب و تصویر','مشخصات فردی','راه‌های ارتباط','حساب‌های کاری و اجتماعی'];
 const fields=[[],[['birth','تاریخ تولد (میلادی)','date'],['city','شهر'],['address','نشانی','textarea']], [['mobile','موبایل','tel'],['office','تلفن کاری','tel'],['workEmail','ایمیل کاری','email']], [['website','وب‌سایت','url'],['telegram','شناسهٔ تلگرام'],['instagram','شناسهٔ اینستاگرام'],['linkedin','نشانی لینکدین','url']]];
 R.useEffect(()=>{let live=true;fetch('/api/my-profile',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(x=>{if(live){D(x);M('')}}).catch(()=>{if(live)M('خواندن پروفایل ممکن نشد.')});return()=>{live=false}},[reload]);
 async function photo(file){if(!file||lock.current)return;lock.current=true;B(true);try{if(file.size>5e6||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error();const img=await createImageBitmap(file);try{const c=document.createElement('canvas');c.width=c.height=48;const ctx=c.getContext('2d'),n=Math.min(img.width,img.height);ctx.drawImage(img,(img.width-n)/2,(img.height-n)/2,n,n,0,0,48,48);P(btoa(String.fromCharCode(...ctx.getImageData(0,0,48,48).data)));A(true);M('')}finally{img.close()}}catch{M('تصویر PNG، JPEG یا WebP تا ۵ مگابایت انتخاب کنید.')}finally{lock.current=false;B(false)}}
 async function save(again){if(lock.current||!data)return;for(let i=1;i<fields.length;i++)for(const [k,label,type] of fields[i]){const v=(data[k]||'').trim();if(!v)continue;let ok=true;if(type==='tel')ok=/^[+0-9۰-۹٠-٩() .-]{5,30}$/.test(v);if(type==='email')ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);if(type==='url'){try{ok=['https:','http:'].includes(new URL(v).protocol)}catch{ok=false}}if(type==='date')ok=v<=new Date().toISOString().slice(0,10);if(!ok){T(i);M(label+' را بررسی کنید.');return}}
 lock.current=true;B(true);try{const r=await fetch('/api/my-profile',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,...(draft===undefined?{}:{pixels:draft})})});if(!r.ok)throw Error();if(draft!==undefined)updated(draft);P(undefined);A(false);if(again){T(0);M('ذخیره شد؛ می‌توانید ویرایش تازه‌ای را شروع کنید.')}else close()}catch{M('ذخیره انجام نشد. اطلاعات فرم برای تلاش دوباره باقی مانده است.')}finally{lock.current=false;B(false)}}
 function cancel(){if(!lock.current&&(!dirty||confirm('بدون ذخیره خارج می‌شوید؟')))close()}
 const pic=draft===undefined?avatar:draft;
 return h(mmDialog,{title:'پروفایل من',close:cancel,dirty:false,blocked:busy},h('form',{className:'customer-editor',dir:'rtl',noValidate:true,onSubmit:e=>{e.preventDefault();save(false)}},h('fieldset',{className:'pc-form',disabled:busy},h('nav',{'aria-label':'بخش‌های پروفایل'},tabs.map((name,i)=>h('button',{key:name,type:'button','aria-pressed':tab===i,onClick:()=>T(i)},name))),h('section',null,!data?h('div',null,msg?h('button',{type:'button',onClick:()=>{M('');L(reload+1)}},'تلاش دوباره'):'در حال خواندن…'):tab===0?h(R.Fragment,null,h('div',{className:'ce-wide'},h(Qb,{name:user.name,pixels:pic}),' ',user.name,' · ',role,' · ',user.email),h('label',null,'تصویر حساب',h('input',{type:'file',accept:'image/jpeg,image/png,image/webp',disabled:avatarBusy,onChange:e=>{photo(e.target.files[0]);e.target.value=''}})),pic&&h('button',{type:'button',disabled:avatarBusy,onClick:()=>{P(null);A(true)}},'حذف تصویر')):fields[tab].map(([k,label,type='text'])=>h('label',{key:k},label,h(type==='textarea'?'textarea':'input',{type:type==='textarea'?undefined:type,dir:['address','city'].includes(k)?'rtl':'ltr',maxLength:k==='address'?600:220,value:data[k]||'',onChange:e=>{D({...data,[k]:e.target.value});A(true);M('')}}))))),h('footer',null,h('button',{type:'submit',disabled:busy||!data},'✓ ذخیره و بستن'),h('button',{type:'button',className:'primary',disabled:busy||!data,onClick:()=>save(true)},'＋ ذخیره و جدید'),h('button',{type:'button',disabled:busy,onClick:cancel},'× انصراف'),h('div',{className:'ce-errors',role:'status'},msg))));
}

/* mm-profile-tabs-1 */
