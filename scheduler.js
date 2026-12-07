'use strict';
const days=['Mon','Tue','Wed','Thu','Fri'];
const courses=['Operations research','Data analytics','Simulation'];
// Each meeting gives a weekday, a start and an end hour. A lab travels with its lecture.
const catalog=[
 [{id:'OR1',preferred:false,times:[[0,9,10],[2,9,10]]},{id:'OR2',preferred:true,times:[[1,10,11],[3,10,11]]},{id:'OR3',preferred:false,times:[[0,13,14],[2,13,14]]}],
 [{id:'DA1',preferred:false,times:[[0,12,13],[2,12,13]]},{id:'DA2',preferred:false,times:[[1,11,12],[3,11,12]]},{id:'DA3',preferred:true,times:[[2,10,11],[4,10,11]]}],
 [{id:'SM1',preferred:false,times:[[0,15,16],[2,15,16],[2,16,17,'lab']]},{id:'SM2',preferred:false,times:[[1,9,10],[3,9,10],[4,11,13,'lab']]},{id:'SM3',preferred:true,times:[[0,9,10],[2,9,10],[3,14,16,'lab']]}]
];
const presets={days:[90,5,5],gaps:[5,90,5],staff:[5,5,90],balanced:[34,33,33]};
const criteria=['Fewer campus days','Shorter breaks','Preferred instructors'];
function schedules(excluded,weights){
 const rows=[];
 for(const a of catalog[0])for(const b of catalog[1])for(const c of catalog[2]){
  const sections=[a,b,c];if(sections.some(s=>s.id===excluded))continue;
  const week=days.map(()=>[]);
  sections.forEach((s,i)=>s.times.forEach(([d,start,end,type])=>week[d].push({start,end,type,id:s.id,i})));
  week.forEach(day=>day.sort((a,b)=>a.start-b.start));
  if(week.some(day=>day.some((m,i)=>i>0 && m.start<day[i-1].end)))continue;
  const visits=week.filter(day=>day.length).length;
  const gap=week.reduce((sum,day)=>sum+Math.max(0,...day.slice(1).map((m,i)=>(m.start-day[i].end)*60)),0);
  const preferred=sections.filter(s=>s.preferred).length;
  // Fixed scales: 5 weekdays, 5 eight-hour windows, and 3 instructor assignments.
  const cost=weights[0]*visits/5+weights[1]*gap/2400+weights[2]*(3-preferred)/3;
  rows.push({sections,week,visits,gap,preferred,cost});
 }
 return rows.sort((a,b)=>a.cost-b.cost);
}
function rebalance(weights,i,value){
 const other=[0,1,2].filter(j=>j!==i),remaining=100-value;
 const sum=weights[other[0]]+weights[other[1]];
 const first=Math.round(remaining*(sum?weights[other[0]]/sum:.5));
 const next=weights.slice();next[i]=value;next[other[0]]=first;next[other[1]]=remaining-first;return next;
}
function launch(){
 const q=id=>document.getElementById(id);
 const preset=q('preset'),exclude=q('exclude');let weights=presets.days.slice();
 catalog.forEach((group,i)=>group.forEach(s=>exclude.add(new Option(courses[i]+' · '+s.id,s.id))));
 const sliders=criteria.map((name,i)=>{
  const label=document.createElement('label'),range=document.createElement('input'),percent=document.createElement('span');
  range.type='range';range.min=0;range.max=100;range.id='weight-'+i;label.htmlFor=range.id;
  label.append(name,percent);q('sliders').append(label,range);
  range.oninput=()=>{weights=rebalance(weights,i,Number(range.value));preset.value='custom';render()};
  return {range,percent};
 });
 function render(){
  sliders.forEach(({range,percent},i)=>{range.value=weights[i];percent.textContent=weights[i]+'%';range.setAttribute('aria-valuetext',weights[i]+' percent')});
  const all=schedules(exclude.value,weights),best=all[0],next=all[1];
  q('count').textContent=all.length+' feasible weeks';
  q('stats').innerHTML=[[best.visits,'campus days'],[best.gap+' min','sum of daily longest gaps'],[best.preferred+'/3','preferred instructors']].map(([v,l])=>'<div><b>'+v+'</b><small>'+l+'</small></div>').join('');
  q('calendar').innerHTML=best.week.map((day,i)=>'<div class="day"><strong>'+days[i]+'</strong>'+(day.map(m=>'<div class="meeting c'+m.i+'" style="grid-row:'+(m.start-9+2)+' / span '+(m.end-m.start)+'"><b>'+m.start+':00–'+m.end+':00</b><span>'+courses[m.i]+(m.type?' lab':'')+'</span><small>'+m.id+'</small></div>').join('')||'<small class="off">Off campus</small>')+'</div>').join('');
  const diff=[best.visits-next.visits,best.gap-next.gap,best.preferred-next.preferred];
  const units=['campus day','minute of weekly gaps','preferred instructor'];
  const comparisons=diff.map((n,i)=>n?Math.abs(n)+' '+(n>0?'more ':'fewer ')+(Math.abs(n)===1?units[i]:['campus days','minutes of weekly gaps','preferred instructors'][i]):'').filter(Boolean);
  q('why').textContent=(Math.abs(best.cost-next.cost)<1e-8?'Two or more weeks tie for the lowest weighted penalty. ':'This week has the lowest weighted penalty. ')+(comparisons.length?'Compared with the next option, it has '+comparisons.join(' and ')+'.':'The next option uses different sections with the same three outcomes.');
  q('alternatives').innerHTML='<table><thead><tr><th>Sections</th><th>Days</th><th>Gaps</th><th>Preferred</th></tr></thead><tbody>'+all.slice(0,3).map(r=>'<tr><th>'+r.sections.map(s=>s.id).join(' · ')+'</th><td>'+r.visits+'</td><td>'+r.gap+' min</td><td>'+r.preferred+'/3</td></tr>').join('')+'</tbody></table>';
 }
 preset.onchange=()=>{weights=presets[preset.value].slice();render()};exclude.onchange=render;
 q('reset').onclick=()=>{preset.value='days';exclude.value='';weights=presets.days.slice();render()};render();
}
if(typeof document!=='undefined')launch();
