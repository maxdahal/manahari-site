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
export const light={
  background:'#EEEDE2', foreground:'#263326', card:'#F8F7F0', 'card-foreground':'#263326', popover:'#F8F7F0', 'popover-foreground':'#263326',
  primary:'#435B3D', 'primary-foreground':'#FFFFFF', 'primary-hover':'#344A30', secondary:'#E1E5D6', 'secondary-foreground':'#344A30',
  muted:'#E8E7DC', 'muted-foreground':'#626958', accent:'#E1E5D6', 'accent-foreground':'#344A30',
  destructive:'#C42020', 'destructive-foreground':'#FFFFFF', border:'#D5D6C8', input:'#7D8473', ring:'#435B3D', link:'#435B3D', error:'#B91C1C',
  redline:R[500], 'redline-foreground':'#FFFFFF', 'redline-text':R[600], green:'#B6D77A', 'green-text':'#435B3D'};
export const dark={
  background:'#101D16', foreground:'#F8F5EA', card:'#192A20', 'card-foreground':'#F8F5EA', popover:'#192A20', 'popover-foreground':'#F8F5EA',
  primary:'#B6D77A', 'primary-foreground':'#101D16', 'primary-hover':'#C6E58F', secondary:'#2B3D28', 'secondary-foreground':'#C6E58F',
  muted:'#192A20', 'muted-foreground':'#D0D5C9', accent:'#2B3D28', 'accent-foreground':'#C6E58F',
  destructive:'#C42020', 'destructive-foreground':'#FFFFFF', border:'#344A36', input:'#8A9A86', ring:'#B6D77A', link:'#B6D77A', error:'#F87171',
  redline:R[400], 'redline-foreground':'#101D16', 'redline-text':R[300], green:'#B6D77A', 'green-text':'#B6D77A'};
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

