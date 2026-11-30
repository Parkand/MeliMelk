function mmEditActions(cancel,busy){
 const h=O.default.createElement;
 const btn=(key,label,path,click)=>h('button',{type:key==='edit'?'submit':'button',value:key==='edit'?'close':undefined,'data-detail-action':key,disabled:busy,onClick:click},h('svg',{viewBox:'0 0 24 24',width:17,height:17,fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:path})),label);
 return h('span',{className:'mm-edit-strip'},btn('cancel','انصراف','M6 6l12 12M18 6L6 18',cancel),btn('edit',busy?'در حال ذخیره…':'ذخیرهٔ تغییرات','M4 16l-1 5 5-1L20 8l-4-4zM14 6l4 4'));
}
function mmCreateActions(cancel,busy){const h=O.default.createElement;return h(O.default.Fragment,null,h('button',{type:'button',disabled:busy,onClick:cancel},'انصراف'),h('button',{type:'submit',value:'new',disabled:busy},'ذخیره و جدید'),h('button',{type:'submit',value:'close',className:'primary',disabled:busy},'✓ ذخیره و بستن'))}
function pcDispatch(props) {
  return O.default.createElement(props.k === "contacts" ? pcForm : jb, props);
}
