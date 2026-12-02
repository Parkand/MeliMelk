import {gallery} from '../model.mjs';
export const projection='p.title,p.gallery_v1,p.photo_url,p.photo_url_2,p.photo_url_3';
export function ids(row){try{return gallery(row).map(s=>typeof s==='string'&&/^\/api\/property-photo\/([a-f0-9-]{36})$/i.exec(s)?.[1]).filter(Boolean)}catch{return []}}
export function previewCard(h,r,t){const names=ids(r);return {...h,title:[h.title,r.title].filter(Boolean).join(' · '),photos:names.map((_,i)=>`/api/preview-photo/${t}/${i}`)}}
