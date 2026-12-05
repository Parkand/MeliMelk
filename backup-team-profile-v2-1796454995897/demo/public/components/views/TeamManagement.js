function Fb({ ws: t, load: e }) {
  const [revision,renew]=z.useState(0);
  let [l, a] = (0, z.useState)(!1),
    [n, i] = (0, z.useState)(!1),
    [s, setInlineMessage] = (0, z.useState)(""),
    o = (message) => maskanFeedback(setInlineMessage,message,'error');
  const [term,setTerm]=z.useState(''),[groups,showGroups]=z.useState(false),h=z.default.createElement,role=u=>u.role==='admin'?'مدیر کل':u.role==='office_manager'?'مدیر دفتر':'مشاور',norm=s=>String(s||'').replace(/ي/g,'ی').replace(/ك/g,'ک').toLowerCase().trim(),rows=t.team.filter(u=>norm([u.name,u.email,role(u)].join(' ')).includes(norm(term)));
  return h('section',{className:'mm-team-view panel'},h('header',null,h('h2',null,'اعضای تیم'),h('div',null,h('button',{type:'button','aria-expanded':groups,onClick:()=>showGroups(!groups)},groups?'بستن گروه‌ها':'مدیریت گروه‌ها'),h('button',{className:'primary',onClick:()=>{o('');a(true)}},'افزودن عضو'))),groups&&h(im,{ws:t,load:e}),h('label',null,'جست‌وجوی اعضا',h('input',{type:'search',value:term,placeholder:'نام، ایمیل یا نقش',onChange:ev=>setTerm(ev.target.value)})),rows.length?h('ul',null,rows.map(u=>h('li',{key:u.id},h('div',null,h('strong',null,u.name),h('small',{dir:'auto'},u.email||'—')),h('span',null,role(u)),h('small',null,u.active===false||u.active===0?'غیرفعال':'فعال')))):h('p',{role:'status'},'عضوی برای نمایش نیست.'),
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
