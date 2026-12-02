const createMaskanDataGrid = (A,F) => {
function MaskanDataGrid({data,group,columns,onAction,toolbar,label,empty,countLabel}) {
  const React=A.default,h=React.createElement,host=React.useRef(null),pages=React.useRef(null),table=React.useRef(null),built=React.useRef(false),latest=React.useRef(null);
  latest.current={data,group,onAction};
  React.useEffect(()=>{
    const initial=latest.current,compare=new Intl.Collator('fa',{numeric:true});
    const defs=columns.map(c=>c.display?{title:c.title,width:c.width,headerSort:false,hozAlign:'center',headerHozAlign:'center',resizable:false,formatter:c.display}:c.action?{title:c.title,width:c.width||100,headerSort:false,formatter:cell=>{const b=document.createElement('button');b.type='button';b.className='link';b.textContent=c.caption;b.onclick=()=>latest.current.onAction(c.action,cell.getRow().getData());return b;}}:{title:c.title,field:c.field,minWidth:c.minWidth||125,formatter:cell=>document.createTextNode(String(cell.getValue()??'')),sorter:(a,b)=>compare.compare(a??'',b??'')});
    defs.unshift({title:'ردیف',cssClass:'maskan-index',formatter:()=>'',headerSort:false,width:64,hozAlign:'center',headerHozAlign:'center',resizable:false});
    // mm-single-pager-v1
    const pagerSlot=document.createElement('span');
    pagerSlot.style.display='contents';
    pages.current.replaceChildren(pagerSlot);
    const t=new globalThis.Tabulator(host.current,{index:'id',textDirection:'rtl',layout:'fitColumns',renderVertical:'basic',pagination:true,paginationMode:'local',paginationSize:25,paginationSizeSelector:false,paginationButtonCount:3,paginationElement:pagerSlot,locale:'fa',langs:{fa:{pagination:{first:'اول',first_title:'صفحهٔ اول',last:'آخر',last_title:'صفحهٔ آخر',prev:'قبلی',prev_title:'صفحهٔ قبلی',next:'بعدی',next_title:'صفحهٔ بعدی',page_title:'صفحه'}}},height:'min(65vh, 650px)',data:initial.data,columns:defs,groupBy:initial.group||false,groupStartOpen:true,placeholder:empty,groupHeader:(v,n)=>{const b=document.createElement('strong');b.textContent=v+' ('+F.format(n)+')';return b;}});
    const renumber=()=>{const start=(Math.max(1,t.getPage()||1)-1)*t.getPageSize();host.current?.querySelectorAll('.tabulator-row .tabulator-cell.maskan-index').forEach((cell,i)=>{cell.textContent=F.format(start+i+1);});};
    t.on('renderComplete',renumber);t.on('pageLoaded',renumber);
    table.current=t;t.on('tableBuilt',()=>{if(table.current!==t)return;built.current=true;const s=latest.current;if(s.data!==initial.data)t.setData(s.data);if(s.group!==initial.group)t.setGroupBy(s.group||false);});
    return ()=>{built.current=false;table.current=null;try { t.destroy(); } finally { pagerSlot.remove(); }};
  },[columns,empty]);
  React.useEffect(()=>{if(built.current)table.current.setData(data);},[data]);
  React.useEffect(()=>{if(built.current)table.current.setGroupBy(group||false);},[group]);
  return h('section',{className:'panel ledger maskan-grid',dir:'rtl'},toolbar(()=>table.current?.getData('active')??data),h('div',{ref:host,'aria-label':label}),h('div',{className:'pager'},h('span',{'aria-live':'polite'},countLabel(data.length)),h('nav',{ref:pages,className:'maskan-pages','aria-label':'صفحه‌بندی جدول'})));
}
// Opt-in only: mounting a grid does not activate KPI filtering.
MaskanDataGrid.useKpi=function useKpi(){
 const [keys,set]=A.default.useState([]);
 const has=k=>keys.includes(k), toggle=k=>set(old=>old.includes(k)?old.filter(x=>x!==k):[...old,k]);
 return {keys,set, accepts:matches=>!keys.length||keys.some(matches),
 card:(k,enabled=true)=>enabled?{role:'button',tabIndex:0,'aria-pressed':has(k),style:{cursor:'pointer'},onClick:()=>toggle(k),onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)toggle(k)}}}:{'aria-disabled':true},
 icon:k=>has(k)?{outline:'2px solid var(--accent,currentColor)',outlineOffset:'2px'}:undefined};
};
return MaskanDataGrid;
};
