function Fb({ ws: t, load: e }) {
  const [revision,renew]=z.useState(0);
  let [l, a] = (0, z.useState)(!1),
    [n, i] = (0, z.useState)(!1),
    [s, setInlineMessage] = (0, z.useState)(""),
    o = (message) => maskanFeedback(setInlineMessage,message,'error');
  const h=z.default.createElement,[term,T]=z.useState(''),[groups,G]=z.useState(false),[filter,S]=z.useState('');
 const columns=z.useMemo(()=>[['name','نام و نام خانوادگی'],['role','نقش'],['teamGroup','گروه'],['status','وضعیت']].map(([field,title])=>({field,title})),[]),norm=v=>String(v||'').replace(/ي/g,'ی').replace(/ك/g,'ک').trim().toLowerCase();
 const data=z.useMemo(()=>t.team.map(u=>({id:u.id,name:u.name,role:u.role==='admin'?'مدیر کل':u.role==='office_manager'?'مدیر دفتر':'مشاور',teamGroup:t.groups?.find(g=>g.id===u.group_id)?.name||'—',status:u.active===false||u.active===0?'غیرفعال':'فعال'})).filter(r=>(!filter||r.role===filter)&&norm([r.name,r.role,r.teamGroup].join(' ')).includes(norm(term))),[t.team,t.groups,term,filter]);
 const toolbar=()=>h('div',{className:'tools'},h('label',{className:'search'},h('input',{type:'search',value:term,'aria-label':'جست‌وجوی عضو',placeholder:'نام، نقش یا گروه…',onChange:e=>T(e.target.value)})),h('select',{'aria-label':'فیلتر نقش',value:filter,onChange:e=>S(e.target.value)},['','مدیر کل','مدیر دفتر','مشاور'].map(r=>h('option',{key:r,value:r},r||'همهٔ نقش‌ها'))),h('button',{'aria-expanded':groups,onClick:()=>G(!groups)},groups?'بستن گروه‌ها':'مدیریت گروه‌ها'),h('button',{type:'button',className:'primary',onClick:()=>{o('');a(true)}},'＋ افزودن عضو'));
 return h(z.default.Fragment,null,h(MaskanDataGrid,{columns,data,group:'',toolbar,label:'اعضای تیم',empty:'عضوی پیدا نشد.',countLabel:n=>F.format(n)+' عضو'}),groups&&h(im,{ws:t,load:e}),
    l &&
      z.default.createElement(
        mmDialog,
        {
          title: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0639\u0636\u0648",
          key:revision, guardCancel: true,
          blocked: n,
          close: () => !n && a(!1),
        },
        z.default.createElement(
          "form",
          {
            onSubmit: async (u) => {
              (u.preventDefault(), i(!0), o(""));
              const another=u.nativeEvent?.submitter?.value==='new';let r = Object.fromEntries(new FormData(u.currentTarget));
              try {
                (await sl("team", "POST", r), another?renew(x=>x+1):a(!1), await e());
              } catch (c) {
                o(c.message);
              } finally {
                i(!1);
              }
            },
          },
          z.default.createElement(
            "div",
            { className: "form-grid" },
            z.default.createElement(
              "label",
              null,
              "\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC",
              z.default.createElement("input", {
                name: "name",
                required: !0,
                maxLength: 120,
              }),
            ),
            z.default.createElement(
              "label",
              null,
              "\u0627\u06CC\u0645\u06CC\u0644",
              z.default.createElement("input", {
                name: "email",
                type: "email",
                dir: "ltr",
                required: !0,
              }),
            ),
            z.default.createElement(
              "label",
              null,
              "\u0631\u0645\u0632 \u0645\u0648\u0642\u062A (\u062D\u062F\u0627\u0642\u0644 \u06F1\u06F2 \u0646\u0648\u06CC\u0633\u0647)",
              z.default.createElement("input", {
                name: "password",
                type: "password",
                minLength: 12,
                maxLength: 200,
                autoComplete: "new-password",
                required: !0,
              }),
            ),
            z.default.createElement(
              "label",
              null,
              "\u0646\u0642\u0634",
              z.default.createElement(
                "select",
                { name: "role" },
                z.default.createElement(
                  "option",
                  { value: "agent" },
                  "\u0645\u0634\u0627\u0648\u0631",
                ),
                z.default.createElement(
                  "option",
                  { value: "office_manager" },
                  "\u0645\u062F\u06CC\u0631 \u062F\u0641\u062A\u0631",
                ),
                z.default.createElement(
                  "option",
                  { value: "admin" },
                  "\u0645\u062F\u06CC\u0631 \u06A9\u0644",
                ),
              ),
            ),
          ),
          s &&
            z.default.createElement(
              "p",
              { role: "alert", className: "error" },
              s,
            ),
          z.default.createElement(
            "footer",
            {'data-mm-create':''},
            mmCreateActions(()=>a(false),n),
          ),
        ),
      ),
  );
}

/* mmTeamProfile1 */

/* mm-team-profile-v2 */
