import './inks.css';
/** Return seven distinct print inks as canvas-compatible CSS colors. @returns {string[]} */
export function pieceInks(){const root=document.documentElement;const css=getComputedStyle(root);const red=css.getPropertyValue('--color-destructive').trim(),green=css.getPropertyValue('--brand-green').trim(),paper=css.getPropertyValue('--surface-soft').trim();return [red,green,`color-mix(in srgb, ${red} 55%, white)`,`color-mix(in srgb, ${green} 48%, white)`,`color-mix(in srgb, ${green} 68%, ${paper})`,`color-mix(in srgb, ${red} 78%, white)`,paper]}
