import {scale,contrast} from './palette.mjs';
// Colour strategy: see the Nov 27 2026 note below. SEED (Himalayan blue) stays only as a scale
// for Nepal's flag dot and the In progress badge; it is no longer a UI colour.
const SEED='#003893';
// Nov 27 2026 (owner's brief): two themes, one identity. "Natural paper & forest" in light,
// "Rich evergreen" in dark. One accent per theme: forest #435B3D / evergreen-lime #B6D77A. Every
// UI colour comes from these two sets; rhododendron stays only as the case studies' annotation
// pins. White button text (#FFFFFF) is the owner's call over the old no-pure-white rule.
const P=scale(SEED), R=scale('#DC143C'), G=scale('#435B3D');
const N=scale('#263326');
export const scales={primary:P,neutral:N,redline:R,green:G};
// Dec 6 2026 (owner's call): shared Apple HIG design system (~/Desktop/Projects/design-system).
// Apple System Blue (#0071E3 / #0066CC light, #0071E3 buttons & #4DA3FF links dark),
// crisp #FFFFFF light canvas + #F5F5F7 grouped cards, #1C1C1E dark canvas + #262629 cards.
// Dec 12 2026 (owner's call): Apple's own surface pattern, no white slabs with shadows.
// Light: white #FFFFFF page, #F5F5F7 cards, #1D1D1F text (apple.com). Dark: true black #000000
// page, #1C1C1E cards, #2C2C2E fills (iOS secondary/tertiary backgrounds). Cards separate by tone,
// not shadow. Every pair passes WCAG AA in light and dark via check-contrast.mjs.
export const light={
  background:'#FFFFFF', foreground:'#1D1D1F', card:'#F5F5F7', 'card-foreground':'#1D1D1F', popover:'#FFFFFF', 'popover-foreground':'#1D1D1F',
  primary:'#0066CC', 'primary-foreground':'#FFFFFF', 'primary-hover':'#004FA3', secondary:'#C7DFFF', 'secondary-foreground':'#003A80',
  muted:'#E8E8ED', 'muted-foreground':'#5E5E63', accent:'#C7DFFF', 'accent-foreground':'#003A80',
  destructive:'#C40014', 'destructive-foreground':'#FFFFFF', border:'#D2D2D7', input:'#86868B', ring:'#0066CC', link:'#0056B3', error:'#C40014',
  redline:R[500], 'redline-foreground':'#FFFFFF', 'redline-text':R[600], green:'#249F47', 'green-text':'#0056B3'};
export const dark={
  background:'#000000', foreground:'#F5F5F7', card:'#1C1C1E', 'card-foreground':'#F5F5F7', popover:'#2C2C2E', 'popover-foreground':'#F5F5F7',
  primary:'#0071E3', 'primary-foreground':'#FFFFFF', 'primary-hover':'#005BB5', secondary:'#123354', 'secondary-foreground':'#8CC4FF',
  muted:'#2C2C2E', 'muted-foreground':'#A1A1A6', accent:'#123354', 'accent-foreground':'#8CC4FF',
  destructive:'#D70015', 'destructive-foreground':'#FFFFFF', border:'#38383A', input:'#7C7C85', ring:'#0A84FF', link:'#4DA3FF', error:'#FF6961',
  redline:R[400], 'redline-foreground':'#000000', 'redline-text':R[300], green:'#30D158', 'green-text':'#4DA3FF'};
// pairs from the skill's verification checklist: [fg, bg, min, label]
export const pairs=()=>[
 ['foreground','background',4.5,'Body text'],['card-foreground','card',4.5,'Card text'],['popover-foreground','popover',4.5,'Popover text'],
 ['primary-foreground','primary',4.5,'Primary button text'],['primary-foreground','primary-hover',4.5,'Primary button text on hover'],['secondary-foreground','secondary',4.5,'Secondary button text'],
 ['muted-foreground','muted',4.5,'Muted text on muted'],['muted-foreground','background',4.5,'Muted text on page'],
 ['accent-foreground','accent',4.5,'Accent text'],['link','background',4.5,'Links on page'],['link','card',4.5,'Links on card'],
 ['error','background',4.5,'Error text'],['error','card',4.5,'Error text on card'],['destructive-foreground','destructive',4.5,'Destructive button text'],
 ['redline-foreground','redline',4.5,'Annotation tag text'],['redline','background',3,'Annotation frame'],['redline','card',3,'Annotation frame on card'],['redline-text','background',4.5,'Annotation text on page'],['redline-text','card',4.5,'Annotation text on card'],['green-text','background',4.5,'Green accent text on page'],['green-text','card',4.5,'Green accent text on card'],
 ['input','background',3,'Input borders'],['ring','background',3,'Focus ring']];
export function check(){let fail=0;for(const [mode,t] of [['light',light],['dark',dark]]){for(const [f,b,min,l] of pairs(t)){const r=contrast(t[f],t[b]);const ok=r>=min;if(!ok)fail++;console.log(`${mode.padEnd(5)} ${ok?'pass':'FAIL'} ${r.toFixed(2).padStart(5)}:1 (min ${min}) ${l}: ${f} ${t[f]} on ${b} ${t[b]}`);}}return fail;}

