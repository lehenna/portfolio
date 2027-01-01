import { detectAtmosphere, STORAGE_KEY } from './detect';
import { ATMOSPHERE_IDS } from './meta';
import { pickAtmosphere } from './resolve';

/** `[month * 100 + day, season]` for each day a season starts, in a leap year. */
function calendar(): [number, string][] {
  const starts: [number, string][] = [];
  for (let date = new Date(2024, 0, 1); date.getFullYear() === 2024; date.setDate(date.getDate() + 1)) {
    const season = detectAtmosphere(date);
    if (starts.at(-1)?.[1] === season) continue;
    starts.push([(date.getMonth() + 1) * 100 + date.getDate(), season]);
  }
  return starts;
}

/** Inline script for <head>: the season is set before the first paint. */
export function atmosphereHeadScript(): string {
  return `(()=>{const pick=${pickAtmosphere.toString()};
const now=new Date(),today=(now.getMonth()+1)*100+now.getDate();
const byDate=${JSON.stringify(calendar())}.filter(([start])=>start<=today).pop()[1];
let stored=null;
try{stored=localStorage.getItem(${JSON.stringify(STORAGE_KEY)})}catch(error){console.warn('Saved ambiance not readable',error)}
document.documentElement.dataset.atmosphere=pick(new URLSearchParams(location.search).get('atmosphere'),stored,${JSON.stringify(ATMOSPHERE_IDS)},byDate)})()`;
}
