'use strict';

// No external requests. Only recorded decisions and aggregate measurements enter the page.
const $ = (s, parent = document) => parent.querySelector(s);
const $$ = (s, parent = document) => Array.from(parent.querySelectorAll(s));
const choice = name => $('input[name="'+name+'"]:checked').value;
const setText = (id, value) => { $(id).textContent = value; };
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const theme = window.matchMedia('(prefers-color-scheme: dark)');
let userColor;
function setColor(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('meta[name="theme-color"]').content = dark ? '#101e1e' : '#f8f8f2';
  $('.theme').setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
setColor(theme.matches);
theme.addEventListener('change', () => { if (userColor === undefined) setColor(theme.matches); });
$('.theme').addEventListener('click', () => {
  userColor = document.documentElement.dataset.theme !== 'dark';
  setColor(userColor);
});

const svgNS = 'http://www.w3.org/2000/svg';
function node(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}
function vector(tag, attributes) {
  const el = document.createElementNS(svgNS, tag);
  for (const [k,v] of Object.entries(attributes)) el.setAttribute(k,v);
  return el;
}

// Draw a bundle of fine paths on each side of the same four records. These are
// explanatory marks, not a view of hidden units, magnitude or individual scores.
function threads(side, lane) {
  const svg = vector('svg', {viewBox:'0 0 260 60',preserveAspectRatio:'none',class:'threads '+side,'aria-hidden':'true'});
  const d = side === 'before' ? -1 : 1;
  const tilt = (lane - 1) * d;
  const mid = side === 'before' ? 137 : 123;
  const path = z => {
    const delta = z * (side === 'before' ? 4.7 : 4.3);
    const height = Math.cos(z * .6 + lane) * 5 + tilt * 6;
    const x1 = mid - 32 + height, x2 = mid + 32 + height;
    return 'M0 30 C '+(44+z*4)+' 30 '+(x1-11)+' '+(30+delta+height)+' '+mid+' '+(30+delta)
      +' S '+(208-z*4)+' 30 260 30';
  };
  for (let j = -4; j <= 4; j++) {
    svg.append(vector('path',{d:path(j),class:j===0?'main-wire':'wire','vector-effect':'non-scaling-stroke'}));
  }
  svg.append(vector('path',{d:path(0),class:'pulse',pathLength:100,'vector-effect':'non-scaling-stroke'}));
  return svg;
}
const rows = [];
let focusLane = null;
function highlightLane(i) {
  focusLane = focusLane === i ? null : i;
  rows.forEach((r,k) => {
    r.lane.classList.toggle('dimmed', focusLane !== null && focusLane !== k);
    r.old.setAttribute('aria-pressed',String(focusLane === k));
  });
}
for (let i=0;i<3;i++) {
  const lane = node('div','lane');
  const old = node('button','old');
  old.type='button';
  old.setAttribute('aria-pressed','false');
  const group=node('div','current');
  group.setAttribute('aria-label','Current letters');
  const papers=[...'BCCD'].map(letter=>{
    const card=node('span','example',letter);
    group.append(card);
    return card;
  });
  const answer=node('span','answer');
  old.addEventListener('click',()=>highlightLane(i));
  lane.append(old,threads('before',i),group,threads('after',i),answer);
  $('#lanes').append(lane);
  rows.push({lane,old,papers,answer});
}
function replay() {
  const lanes=$('#lanes');
  lanes.classList.remove('play');
  // Force completion of the class change so successive button presses restart the drawing.
  lanes.getBoundingClientRect();
  lanes.classList.add('play');
  if(motion.matches) {
    lanes.classList.toggle('outline-replay');
    $('#replay').lastChild.textContent=lanes.classList.contains('outline-replay')?'Clear trace':'Replay';
  }
}
function updateDemo(animate) {
  const record=OBS.example[$('#model').value];
  const mode=$('#mode').value;
  const site=Number(choice('site'));
  const plan=choice('plan');
  const trial=record.sites[site];
  const replies=trial.choices[plan+'_'+mode];
  const different=new Set(replies).size>1;
  const summary=record[mode];
  if(focusLane!==null) highlightLane(focusLane);
  $('.stage').classList.toggle('fixed',plan==='fixed');
  rows.forEach(({lane,old,papers,answer},k)=>{
    old.textContent=trial.old[k];
    old.setAttribute('aria-label','Trace earlier answer '+trial.old[k]+', current example '+site+' now '+papers[site-1].textContent+', new reply '+replies[k]);
    old.title='Highlight this run';
    papers.forEach((cell,i)=>{
      cell.classList.toggle('corrected',i+1===site);
      cell.classList.toggle('inherited',i+1<site);
      cell.setAttribute('aria-label','Example '+(i+1)+', '+cell.textContent+(i+1===site?', corrected':''));
    });
    answer.textContent=replies[k];
    answer.setAttribute('aria-label','Reply '+replies[k]);
    lane.classList.toggle('changed',different && replies[k]!==replies[0]);
  });
  let message;
  if (different) {
    message='Only the earlier letter changes. The new replies are '+[...replies].join(', ')+'.';
  } else if (replies==='AAA') {
    message='All three replies agree on A. The correct answer is C.';
  } else {
    message='All three replies agree on '+replies[0]+'. '+(replies[0]==='C'?'This answer is correct.':'The correct answer is C.');
  }
  const description=plan==='fixed'
    ?'The same four calls give stable choices on all 128 questions.'
    :trial.retained+' earlier token positions reused. A choice changes on '+summary[0]+' of 128 questions across the three tested sites.';
  const outcome=$('#outcome');
  outcome.replaceChildren(node('strong',null,message),node('span',null,description));
  if(animate && !motion.matches) replay();
}
$$('input[name="plan"], input[name="site"], #model, #mode').forEach(e=>e.addEventListener('change',()=>updateDemo(true)));
$('#replay').addEventListener('click',()=>{
  if(focusLane!==null)highlightLane(focusLane);
  replay();
});
updateDemo(true);

function schedule() {
  const selected=Number(choice('edit'));
  const kept=selected-1;
  const run=(start,end,style,caption)=>{
    const segment=node('div','span-block '+style);
    segment.style.gridColumn=start+' / '+(end+1);
    segment.style.gridTemplateColumns='repeat('+(end+1-start)+', 1fr)';
    segment.setAttribute('aria-label',caption);
    for(let i=start;i<=end;i++){
      const label=node('span',i===selected?'edited':'',String(i));
      segment.append(label);
    }
    return segment;
  };
  const cut=$('#fromCut');
  const fixed=$('#fromPlan');
  cut.replaceChildren();
  fixed.replaceChildren();
  if(kept)cut.append(run(1,kept,'kept','Reused part of one earlier call'));
  cut.append(run(selected,4,'computed','Recomputed in one new call'));
  for(let i=1;i<=4;i++){
    fixed.append(run(i,i,i<selected?'kept':'computed',i<selected?'Complete call reused':'One new call'));
  }
  const description=[
    'Both plans start at record 1. Suffix repair processes all four records in one call. The fixed plan runs four calls.',
    'Suffix repair groups records 2 to 4 in one call. The fixed plan reuses the complete first call and reruns three.',
    'Suffix repair processes records 3 and 4 together. The fixed plan reuses two complete calls and reruns the last two separately.',
    'Both plans rerun only record 4. The fixed plan reuses three complete calls. Suffix repair takes a prefix from the earlier combined call.'
  ];
  setText('#run-description',description[kept]);
}
$$('input[name="edit"]').forEach(x=>x.addEventListener('change',schedule));
schedule();

function tableRow(label,tag,role='cell') {
  const cell=node('div',tag,label);
  cell.setAttribute('role',role);
  return cell;
}
const scienceRows=[];
const table=$('#bars');
const header=tableRow(null,'bar-row bar-head','row');
header.append(tableRow('Checkpoint','checkpoint','columnheader'),tableRow('Questions with a change','axis-name','columnheader'),tableRow('Count / eligible','count','columnheader'));
table.append(header);
OBS.science.forEach(([name,ablated,all,unique,n])=>{
  const row=tableRow(null,'bar-row'+(ablated?' alt':''),'row');
  const title=tableRow(name,'checkpoint','rowheader');
  if (ablated)title.append(node('span','tag','Abliterated'));
  const space=tableRow(null,'bar-wrap');
  const bar=node('div','bar');
  space.append(bar);
  const count=tableRow(null,'count');
  row.append(title,space,count);
  table.append(row);
  scienceRows.push({bar,space,count,all,unique,n});
});
function chart() {
  const strict=choice('filter')==='unique';
  const numbers=[];
  for (const {bar,space,count,all,unique,n} of scienceRows) {
    const value=strict?unique:all;
    const eligible=strict?n:500;
    bar.style.width=(value*100/20)+'%';
    space.setAttribute('aria-label',value+' changes');
    count.replaceChildren(node('b',null,value),document.createTextNode(' / '+eligible));
    numbers.push(value);
  }
  const result=strict?'After excluding questions with tied top scores, the range is ':'Across all 500 questions, the range is ';
  setText('#chart-status',result+Math.min(...numbers)+' to '+Math.max(...numbers)+' changes per checkpoint. '+(strict?'Every history must have a unique best letter.':'Switch the filter to see how ties affect the counts.'));
}
$$('input[name="filter"]').forEach(x=>x.addEventListener('change',chart));
chart();

function notes(){
  const sender=choice('writer');
  const v=OBS.notes[sender];
  const group=$('#flow');
  group.replaceChildren();
  for (const [k,label,count] of [
    [1,'Questions tested',256],
    [2,'Four correct, untied titles and completed notes',v.eligible],
    [3,'The note’s wording changes',v.words],
    [4,'The reader’s answer changes',v.answers],
    [5,'Exact-match status changes',v.flip]
  ]){
    const line=node('div','flow-item');
    const number=node('strong',null,count);
    const ruler=node('span','ruler');
    ruler.setAttribute('aria-hidden','true');
    const extent=node('i');
    extent.style.width=(100*count/256)+'%';
    ruler.append(extent);
    line.append(number,node('span',null,label),ruler);
    group.append(line);
  }
  setText('#note-caption','With the cache held fixed, varying only the summary vector changes note wording on '+v.vector+' of 256 questions. These cases can differ from the '+v.words+' above. Fixing the calls eliminates observed note differences.');
  setText('#observer','With a uniformly chosen site, chance is 25%. Guessing from the title gives '+v.title.toFixed(2)+'%. Using the title and note words gives '+v.both.toFixed(2)+'% across all 256 questions. The rate depends on the matching rule.');
}
$$('input[name="writer"]').forEach(x=>x.addEventListener('change',notes));
notes();
