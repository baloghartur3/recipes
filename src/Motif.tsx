import type {CSSProperties} from 'react';
import type {Category,Recipe} from './types';

// Kékfestő (Hungarian blue-dye) motifs. Each is drawn around 0,0 within ±15 units
// and used as a CSS mask, so its colour comes from the stylesheet.
const around=(count:number,shape:string,offset=0)=>Array.from({length:count},(_,i)=>`<g transform="rotate(${i*360/count+offset})">${shape}</g>`).join('');
const stroke=(d:string,width=1.8)=>`<path d="${d}" fill="none" stroke="#000" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

const motifs:Record<Category,string>={
  // Rosette
  'Torták':around(8,'<path d="M0-5C3.4-8 3.2-12 0-14.5C-3.2-12-3.4-8 0-5Z"/>')+'<circle r="2.8"/>',
  // Tulip
  'Desszertek':'<path d="M0 3C-9 3-10-6-8-13L-3.6-8L0-14L3.6-8L8-13C10-6 9 3 0 3Z"/>'+stroke('M0 3V14')+'<path d="M0 13C-8 13-10 8-10 5C-5 5-1 8 0 13ZM0 13C8 13 10 8 10 5C5 5 1 8 0 13Z"/>',
  // Crescent roll
  'Péksütemények':'<mask id="k"><path d="M-16-16H16V16H-16Z" fill="#fff"/><path d="M-3-14L-2 6M3-14L2 6M-10-12L-5 6M10-12L5 6" stroke="#000" stroke-width="1.5"/></mask><g transform="rotate(-24)"><path mask="url(#k)" d="M-14 9C-17-3-9-10 0-10S17-3 14 9C11 4 6 1.5 0 1.5S-11 4-14 9Z"/></g>',
  // Ear of wheat
  'Kenyerek':stroke('M0-6V15')+'<path d="M0-15C3-12 3-9 0-6C-3-9-3-12 0-15Z"/>'+[-4,2,8].map(y=>`<path d="M0 ${y+3}C1-1 5 ${y-4} 8 ${y-5}C8 ${y} 5 ${y+3} 0 ${y+3}ZM0 ${y+3}C-1-1-5 ${y-4}-8 ${y-5}C-8 ${y}-5 ${y+3} 0 ${y+3}Z"/>`).join(''),
  // Sun
  'Reggelik':'<circle r="5.5"/>'+around(12,'<circle cy="-9.5" r="1.3"/>')+around(12,'<circle cy="-13.5" r="1.1"/>',15),
  // Paprika
  'Sós ételek':'<path d="M-6-7C-2-10 7-9 8-2C9 6 2 13-8 14C-3 9-3 6-5 2C-7-2-8-5-6-7Z"/>'+stroke('M0-9C0-12 2-14 5-14.5',2.2),
  // Diamond of dots
  'Egyéb':[[0,-12],[-6,-6],[6,-6],[-12,0],[0,0],[12,0],[-6,6],[6,6],[0,12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join(''),
};
const dots='<circle r="1.7"/>'+around(4,'<circle cy="-5" r="1.1"/>');
const uri=(viewBox:string,body:string)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>`)}")`;
const at=(x:number,y:number,body:string)=>`<g transform="translate(${x} ${y})">${body}</g>`;

const icons=Object.fromEntries(Object.entries(motifs).map(([c,m])=>[c,uri('-16 -16 32 32',m)]));
const patterns=Object.fromEntries(Object.entries(motifs).map(([c,m])=>[c,uri('0 0 72 72',at(18,18,m)+at(54,54,m)+at(54,18,dots)+at(18,54,dots))]));

const tones=['deep','mid','pale'];
const sizes=[56,76,104];
const hash=(s:string)=>{const h=[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261);return Math.imul(h^(h>>>15),1540483477)>>>8};

export function MotifIcon({category}:{category:Category}){
  return <span className="motif-icon" aria-hidden="true" style={{'--motif':icons[category]} as CSSProperties}/>;
}

/** Fabric swatch shown when a recipe has no photo: pattern by category, colour and scale by recipe. */
export function MotifSwatch({recipe}:{recipe:Recipe}){
  const h=hash(recipe.id);
  return <span className={`motif-swatch ${tones[h%3]}`} aria-hidden="true" style={{'--motif':patterns[recipe.category]??patterns['Egyéb'],'--motif-size':`${sizes[(h>>>4)%3]}px`} as CSSProperties}/>;
}
