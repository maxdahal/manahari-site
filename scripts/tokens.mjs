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
// Dec 6 2026 (owner's call): the shared Material 3 design system used by all the owner's projects
// (~/Desktop/Projects/design-system), with Google's own Material 3 blue (as in Gmail and Drive):
// primary #0B57D0 light / #A8C7FA dark, containers #D3E3FD / #004A77, Google neutrals.
// Dark keeps the owner's pure black page (#000); cards use Google's dark containers.
export const light={
  background:'#F8FAFD', foreground:'#1F1F1F', card:'#F0F4F9', 'card-foreground':'#1F1F1F', popover:'#FFFFFF', 'popover-foreground':'#1F1F1F',
  primary:'#0B57D0', 'primary-foreground':'#FFFFFF', 'primary-hover':'#0842A0', secondary:'#D3E3FD', 'secondary-foreground':'#041E49',
  muted:'#E9EEF6', 'muted-foreground':'#444746', accent:'#D3E3FD', 'accent-foreground':'#041E49',
  destructive:'#B3261E', 'destructive-foreground':'#FFFFFF', border:'#C4C7C5', input:'#747775', ring:'#0B57D0', link:'#0B57D0', error:'#B3261E',
  redline:R[500], 'redline-foreground':'#FFFFFF', 'redline-text':R[600], green:'#6DD58C', 'green-text':'#0B57D0'};
export const dark={
  background:'#000000', foreground:'#E3E3E3', card:'#1E1F20', 'card-foreground':'#E3E3E3', popover:'#282A2C', 'popover-foreground':'#E3E3E3',
  primary:'#A8C7FA', 'primary-foreground':'#062E6F', 'primary-hover':'#D3E3FD', secondary:'#004A77', 'secondary-foreground':'#C2E7FF',
  muted:'#1E1F20', 'muted-foreground':'#C4C7C5', accent:'#004A77', 'accent-foreground':'#C2E7FF',
  destructive:'#B3261E', 'destructive-foreground':'#FFFFFF', border:'#444746', input:'#8E918F', ring:'#A8C7FA', link:'#A8C7FA', error:'#F2B8B5',
  redline:R[400], 'redline-foreground':'#000000', 'redline-text':R[300], green:'#6DD58C', 'green-text':'#A8C7FA'};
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

