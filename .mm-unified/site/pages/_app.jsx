import {useEffect,useState} from 'react';
const key='maskan-public-theme';
export default function PublicApp({Component,pageProps,router}){
 const [light,setLight]=useState(false);
 useEffect(()=>{const mq=window.matchMedia('(prefers-color-scheme: light)');function sync(){let mode;try{mode=localStorage.getItem(key)}catch{}const on=mode==='light'||(mode!=='dark'&&mq.matches);document.documentElement.dataset.meliTheme=on?'light':'dark';setLight(on)}sync();mq.addEventListener('change',sync);window.addEventListener('storage',sync);return()=>{mq.removeEventListener('change',sync);window.removeEventListener('storage',sync)}},[]);
 function toggle(){const on=!light;document.documentElement.dataset.meliTheme=on?'light':'dark';setLight(on);try{localStorage.setItem(key,on?'light':'dark')}catch{}}
 return <><Component {...pageProps}/>{!['/robots.txt','/sitemap.xml'].includes(router.pathname)&&<button type="button" className="meliThemeSwitch" onClick={toggle} aria-label="تم روشن" aria-pressed={light} title={light?'تغییر به تم تیره':'تغییر به تم روشن'}><span aria-hidden="true">{light?'☾':'☀'}</span> {light?'تم تیره':'تم روشن'}</button>}</>;
}
