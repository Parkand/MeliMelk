function mmCreateActions(cancel,busy){const h=O.default.createElement;return h(O.default.Fragment,null,h('button',{type:'button',disabled:busy,onClick:cancel},'انصراف'),h('button',{type:'submit',value:'new',disabled:busy},'ذخیره و جدید'),h('button',{type:'submit',value:'close',className:'primary',disabled:busy},'✓ ذخیره و بستن'))}
function pcDispatch(props) {
  return O.default.createElement(props.k === "contacts" ? pcForm : jb, props);
}
