import type {Attack} from './attack';
import type {SpeedwayTrack} from './track';
import {scopedMark,paints} from './courseMarks';
import {formatDelta,formatTime} from './hud';
import './attackResults.css';

export function showAttackResults(run:ReturnType<Attack['results']>,track:SpeedwayTrack,gear:string,speed:string){
  const {course:{id,name},direction}=track;
  const {sectors,number,previous,reference,count,fastest,pb}=run;
  const root=document.getElementById('attack-results')!;
  const [accent,mid,deep]=paints[id];
  root.style.setProperty('--accent',accent);
  root.style.setProperty('--mid',mid);
  root.style.setProperty('--deep',deep);
  const time=(t:number)=>Number.isFinite(t)?formatTime(t):'—';
  const delta=(t:number,other?:number)=>{
    if(other===undefined)return '<td>—</td>';
    const d=t-other;
    return '<td class="'+(d<0?'gain':d>0?'loss':'')+'">'+formatDelta(d)+'</td>';
  };
  const label=previous!==undefined?'Purana best':reference!==undefined?'Round 1':'';
  const status=!count?'Koi poora round nahi':previous===undefined?'Pehla best record':
    fastest<previous?'Naya best record':fastest===previous?'Best barabar':'Is bar ka best';
  const detail=!count||fastest>pb?'Personal best　<b>'+time(pb)+'</b>':
    reference!==undefined&&fastest<reference?'Tez hai　<b>'+formatDelta(reference-fastest).slice(1)+'</b>':
    'Round '+number+' / '+count;
  const rows=sectors.map(({time:t,comparison},i)=>
    '<tr><th scope="row">S'+(i+1)+'</th><td>'+time(t)+'</td>'+
    (label?'<td>'+time(comparison??Infinity)+'</td>'+delta(t,comparison):'')+'</tr>').join('');
  root.innerHTML=`
    <header><b id="attack-title">Time Race</b><span>${direction===-1?'Ulta':'Seedha'}　/　${gear==='MT'?'Manual':'Auto'}</span></header>
    <div class="ta-summary">
      <div class="ta-logo">${scopedMark(id,name,'attack')}</div>
      <h2>${status}</h2>
      <strong>${time(fastest)}</strong>
      <p>${detail}</p>
    </div>
    <div class="ta-sheet">
      ${count?`<h3>Sabse tez round　<span>#${number}</span></h3>
      <table aria-label="Sabse tez round sector times">
        <thead><tr><th>Hissa</th><th>Time</th>${label?'<th>'+label+'</th><th>Fark</th>':''}</tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr><th>Round</th><td>${time(fastest)}</td>${label?'<td>'+time(reference!)+'</td>'+delta(fastest,reference):''}</tr></tfoot>
      </table>`:'<h3>Race khatam hui</h3><p>Sector time dekhne ke liye ek round poora karo.</p>'}
    </div>
    <footer><span>${count} round</span><span>Sabse tez speed　<b>${speed}</b></span></footer>`;
}
