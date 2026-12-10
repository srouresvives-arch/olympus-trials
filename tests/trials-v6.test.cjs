const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const {JSDOM}=require(process.env.CODEX_NODE_MODULES?process.env.CODEX_NODE_MODULES+'/jsdom':'jsdom');
test('mesocycle schedules 20 distinct days, starts its own workout and persists completion',()=>{
 const d0=boot(),w=d0.window,d=w.document;d.querySelector('[data-screen="plans"]').click();assert.match(d.getElementById('mesocycle-preview').textContent,/BÀSQUET/);d.getElementById('mesocycle-add').click();let planned=JSON.parse(w.localStorage.getItem('oat5.scheduled'));assert.equal(planned.length,20);assert.equal(planned[0].date,'2026-12-14');assert.equal(planned[4].date,'2026-12-18');d.getElementById('mesocycle-add').click();assert.equal(JSON.parse(w.localStorage.getItem('oat5.scheduled')).length,20);
 d.querySelector('[data-screen="calendar"]').click();assert.match(d.getElementById('calendar-sessions').textContent,/PLANIFICAT/);d.querySelector('[data-start-scheduled]').click();d.getElementById('skip-readiness').click();let active=JSON.parse(w.localStorage.getItem('oat5.active'));assert.equal(active.scheduledId,planned[0].id);assert.match(d.getElementById('workout-content').textContent,/Goblet squat/);d.querySelector('.set-done').click();d.getElementById('finish-session').click();let hist=JSON.parse(w.localStorage.getItem('oat5.history'));assert.equal(hist[0].scheduledId,planned[0].id);assert.equal(hist[0].planTitle,planned[0].plan.title);for(let i=0;i<12&&!d.querySelector('[data-date=\"2026-12-14\"]');i++)d.getElementById('calendar-next').click();d.querySelector('[data-date="2026-12-14"]').click();assert.match(d.getElementById('calendar-sessions').textContent,/COMPLETAT/);d0.window.close();
});
test('data screen exports complete JSON including session and detailed results',()=>{
  const session={id:'saved',dayId:'day1',finishedAt:Date.now(),details:[{name:'Custom',sets:[{weight:'25',custom:'keep'}]}]},dom=boot({'oat5.history':[session],'oat5.goals':[{id:'goal',target:25}],'oat5.customPlans':[{id:'plan',name:'Mine'}]}),w=dom.window,d=w.document;
  d.querySelector('[data-open-data]').click();assert.ok(d.getElementById('screen-data').classList.contains('active'));
  let payload;w.Blob=class{constructor(parts){payload=JSON.parse(parts[0]);}};w.URL.createObjectURL=()=> 'blob:backup';w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){assert.match(this.download,/\.json$/);};d.getElementById('export-data').click();assert.equal(payload.schemaVersion,1);assert.equal(payload.history[0].details[0].sets[0].custom,'keep');assert.equal(payload.goals[0].id,'goal');assert.equal(payload.plans[0].id,'plan');assert.ok(Array.isArray(payload.knee));assert.ok(Array.isArray(payload.weeklyReviews));assert.match(d.getElementById('import-status').textContent,/1 sessions/);dom.window.close();
});
test('library filters, replacements survive reload and recorded original sets survive finish/edit',()=>{
  let dom=boot(),w=dom.window,d=w.document;
  d.querySelector('[data-screen="library"]').click();assert.ok(d.querySelectorAll('.library-card').length>35);assert.ok(d.getElementById('screen-library').classList.contains('active'));
  const filter=d.getElementById('library-category');filter.value='Full body';filter.dispatchEvent(new w.Event('input'));assert.ok(d.querySelectorAll('.library-card').length>3);assert.ok([...d.querySelectorAll('.library-card small')].every(x=>x.textContent.startsWith('Full body')));
  d.querySelector('[data-screen="plan"]').click();d.getElementById('start-session').click();d.getElementById('skip-readiness').click();
  const row=d.querySelector('[data-ex="2"][data-set="0"]');row.querySelector('[data-key="weight"]').value='24';row.querySelector('[data-key="weight"]').dispatchEvent(new w.Event('input'));row.querySelector('.set-done').click();
  const before=JSON.parse(w.localStorage.getItem('oat5.active')),oldName=before.planSnapshot.exercises[2].name;
  d.querySelector('[data-replace="2"]').click();const search=d.getElementById('library-search');search.value='Lateral Lunge';search.dispatchEvent(new w.Event('input'));d.querySelector('.replace-choice').click();
  let a=JSON.parse(w.localStorage.getItem('oat5.active'));assert.match(a.planSnapshot.exercises[2].name,/Lateral Lunge/);assert.equal(a.planSnapshot.exercises[2].rest,before.planSnapshot.exercises[2].rest);assert.equal(a.replacedDetails[0].sets[0].weight,'24');assert.equal(a.replacedDetails[0].sets[0].done,true);assert.equal(a.replacements[0].from,oldName);
  dom.window.close();dom=boot({'oat5.active':a});w=dom.window;d=w.document;assert.match(d.getElementById('workout-content').textContent,/Lateral Lunge/);d.getElementById('finish-session').click();const h=JSON.parse(w.localStorage.getItem('oat5.history'))[0];assert.equal(h.details.find(ex=>ex.replaced).sets[0].weight,'24');assert.equal(h.completedSets,1);
  d.querySelector('[data-edit-session="'+h.id+'"]').click();d.getElementById('save-session-edit').click();assert.equal(JSON.parse(w.localStorage.getItem('oat5.history'))[0].replacements[0].from,oldName);dom.window.close();
});
test('cardio replacement keeps prescribed intervals and resets machine-specific logs',()=>{
  const dom=boot(),w=dom.window,d=w.document;d.getElementById('start-session').click();d.getElementById('skip-readiness').click();let a=JSON.parse(w.localStorage.getItem('oat5.active'));const index=a.planSnapshot.exercises.findIndex(ex=>ex.intervals),intervals=a.planSnapshot.exercises[index].intervals;
  d.querySelector('[data-replace="'+index+'"]').click();assert.ok([...d.querySelectorAll('.library-card small')].every(el=>el.textContent.startsWith('Cardio')));const search=d.getElementById('library-search');search.value='Rower';search.dispatchEvent(new w.Event('input'));d.querySelector('.replace-choice').click();a=JSON.parse(w.localStorage.getItem('oat5.active'));assert.equal(a.planSnapshot.exercises[index].machine,'Rower');assert.deepEqual(a.planSnapshot.exercises[index].intervals,intervals);assert.equal(a.sets.filter(s=>s.exerciseIndex===index).reduce((n,s)=>n+s.durationSec,0),1800);dom.window.close();
});
test('backup import merges without overwriting history and rejects malformed backup',async()=>{const seed={id:'existing',dayId:'day1',finishedAt:Date.now(),details:[]},dom=boot({'oat5.history':[seed]}),w=dom.window,input=w.document.getElementById('backup-file');const backup={history:[{...seed,details:[{name:'overwrite'}]},{id:'imported',dayId:'day2',finishedAt:1,details:[]}],knee:[],readiness:[],plans:[],goals:[],tests:[],weeklyReviews:[]};Object.defineProperty(input,'files',{configurable:true,value:[{text:async()=>JSON.stringify(backup)}]});input.dispatchEvent(new w.Event('change'));await new Promise(r=>setImmediate(r));let history=JSON.parse(w.localStorage.getItem('oat5.history'));assert.equal(history.length,2);assert.equal(history[0].details.length,0);assert.match(w.document.getElementById('import-status').textContent,/Còpia importada/);Object.defineProperty(input,'files',{configurable:true,value:[{text:async()=>'{"history":42}'}]});input.dispatchEvent(new w.Event('change'));await new Promise(r=>setImmediate(r));assert.equal(JSON.parse(w.localStorage.getItem('oat5.history')).length,2);assert.match(w.document.getElementById('import-status').textContent,/No s’ha importat/);dom.window.close();});
test('random cues run 10 times, persist direction counts, and can stop',()=>{const dom=boot(),w=dom.window,d=w.document;d.querySelector('[data-day="day3"]').click();d.getElementById('start-session').click();d.getElementById('skip-readiness').click();const callbacks=[];w.setTimeout=fn=>{callbacks.push(fn);return callbacks.length;};w.clearTimeout=()=>{};d.getElementById('reaction-start').click();for(let i=0;i<21;i++){const fn=callbacks.shift();assert.ok(fn);fn();}const a=JSON.parse(w.localStorage.getItem('oat5.active')),s=a.sets.find(s=>s.exerciseIndex===5&&s.setIndex===0);assert.equal(['Left','Right','Front','Back'].reduce((n,dir)=>n+s['cues'+dir],0),10);assert.equal(s.targetDistanceM,'1.0');assert.equal(s.arrivalWindowSec,'1.0');assert.equal(s.returnWindowSec,'2.0');assert.equal(s.done,false);assert.equal(d.getElementById('reaction-start').disabled,false);dom.window.close();});
function boot(seed={}){const dom=new JSDOM(fs.readFileSync(root+'/index.html','utf8'),{url:'https://example.test/trials/',runScripts:'outside-only',pretendToBeVisual:true});const w=dom.window;w.HTMLElement.prototype.scrollIntoView=()=>{};w.confirm=()=>true;w.scrollTo=()=>{};w.alert=msg=>{throw Error(msg)};Object.entries(seed).forEach(([k,v])=>w.localStorage.setItem(k,JSON.stringify(v)));w.eval(['legacy-data.js','data.js','v6.js','app.js'].map(p=>fs.readFileSync(root+'/'+p,'utf8')).join('\n'));return dom;}
test('four days and all cardio exactly 30 minutes',()=>{const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/data.js','utf8'),c);const days=vm.runInContext('DAYS',c);assert.equal(days.length,4);days.forEach(d=>assert.equal(d.exercises.find(e=>e.intervals).intervals.reduce((n,s)=>n+s.durationSec,0),1800));assert.equal(days[1].exercises[0].sets,3);assert.equal(days[0].exercises[2].sets,4);});
test('weighted cardio averages, missing results and best/worst drop-off',()=>{const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/v6.js','utf8'),c);const result=vm.runInContext(`V6.summary([{done:true,intervalType:'Hard',durationSec:60,distanceKm:'0.3'},{done:true,intervalType:'Hard',durationSec:60,distanceKm:'0.2'},{done:true,intervalType:'Chill',durationSec:120,distanceKm:'0.4'}],{machine:'Rower'})`,c);assert.equal(result.totalDistance,.9);assert.equal(result.averageHardSpeed,15);assert.equal(result.averageHardPace,120);assert.ok(Math.abs(result.dropOff-33.33333)<.001);assert.equal(vm.runInContext('V6.summary([],{machine:"Bike"}).dropOff',c),null);});
test('live interval → finish → calendar → edit retains metadata and arbitrary fields',()=>{const dom=boot(),w=dom.window,d=w.document;d.getElementById('start-session').click();d.getElementById('skip-readiness').click();const stored=()=>JSON.parse(w.localStorage.getItem('oat5.active'));assert.equal(stored().version,6);const row=d.querySelector('.interval-list .set-row');const input=row.querySelector('[data-key="distanceKm"]');input.value='.5';input.dispatchEvent(new w.Event('input',{bubbles:true}));row.querySelector('.set-done').click();const data=stored();const interval=data.sets.find(s=>s.intervalType==='Warm-up');assert.equal(interval.distanceKm,'.5');assert.equal(interval.durationSec,300);d.getElementById('finish-session').click();let history=JSON.parse(w.localStorage.getItem('oat5.history')),session=history[0];const cardio=session.details.find(e=>e.intervals);assert.equal(cardio.sets[0].durationSec,300);assert.equal(cardio.sets[0].distanceKm,'.5');d.querySelector('[data-view-session="'+session.id+'"]').click();assert.match(d.getElementById('calendar-sessions').textContent,/Hard average/);d.querySelector('[data-edit-session="'+session.id+'"]').click();d.getElementById('save-session-edit').click();history=JSON.parse(w.localStorage.getItem('oat5.history'));const edited=history.find(s=>s.id===session.id).details.find(e=>e.intervals);assert.equal(edited.machine,'Bike');assert.equal(edited.sets[0].durationSec,300);assert.equal(edited.sets[0].distanceKm,'.5');dom.window.close();});
test('legacy active session and history survive V6 boot',()=>{const old={id:'old-active',dayId:'day1',startedAt:Date.now(),sets:[{exerciseIndex:0,setIndex:0,weight:'11',repsDone:'10',done:true}]};const h={id:'past',dayId:'day2',finishedAt:Date.now(),durationSec:5400,details:[{name:'Nordic Hamstring',block:'GENOLL + CAMA',sets:[{done:true,repsDone:'6',customLegacy:'keep'}]}]};const dom=boot({'oat5.active':old,'oat5.history':[h],'oat5.oct3VideoImportedV1':true});const w=dom.window;assert.equal(JSON.parse(w.localStorage.getItem('oat5.active')).planSnapshot.exercises[0].name,'Leg Extension Unilateral');assert.equal(JSON.parse(w.localStorage.getItem('oat5.active')).sets[0].weight,'11');const d=w.document;d.querySelector('[data-edit-session="past"]').click();d.getElementById('save-session-edit').click();const preserved=JSON.parse(w.localStorage.getItem('oat5.history')).find(s=>s.id==='past');assert.equal(preserved.details[0].sets[0].customLegacy,'keep');dom.window.close();});
test('D3 reaction counters and plyo fields persist through history',()=>{const dom=boot(),w=dom.window,d=w.document;d.querySelector('[data-day="day3"]').click();d.getElementById('start-session').click();d.getElementById('skip-readiness').click();assert.ok(d.querySelector('[data-key="dropHeightCm"]'));assert.ok(d.querySelector('[data-key="jump1Cm"]'));const row=d.querySelector('[data-key="cuesLeft"]').closest('.set-row');[['cuesLeft','4'],['cuesRight','6'],['correctLeft','3'],['onTimeLeft','2']].forEach(([key,value])=>{const input=row.querySelector('[data-key="'+key+'"]');input.value=value;input.dispatchEvent(new w.Event('input',{bubbles:true}));});row.querySelector('.set-done').click();assert.match(d.querySelector('[data-summary-ex="5"]').textContent,/50.00%/);d.getElementById('finish-session').click();assert.equal(JSON.parse(w.localStorage.getItem('oat5.history'))[0].details[5].sets[0].onTimeLeft,'2');dom.window.close();});



test('month 3 preserves the three originals, adds two labelled sessions, and schedules five days',()=>{
  const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/data.js','utf8'),c);const m=vm.runInContext('MONTH3',c);
  assert.equal(m.days.length,5);assert.deepEqual(Array.from(m.days,d=>d.num),['DL','DT','DC','DJ','DV']);const originals=m.days.filter(d=>!d.proposed);assert.equal(originals.reduce((n,d)=>n+d.exercises.length,0),41);assert.deepEqual(Array.from(originals,d=>d.offset),[0,2,4]);
  assert.deepEqual(Array.from(originals,d=>Array.from(new Set(d.exercises.map(e=>e.block)),b=>d.exercises.find(e=>e.block===b).sets)),[[2,2,3,3,3],[2,3,3,3,3],[2,2,3,3,3]]);
  const dom=boot({'oat5.scheduled':[{id:'keep',date:'2026-12-01',plan:{title:'Keep'}}]}),w=dom.window,d=w.document;
  d.querySelector('[data-screen="plans"]').click();assert.match(d.getElementById('month3-preview').textContent,/Clapping Push Up/);assert.equal(d.querySelectorAll('#month3-preview article').length,5);assert.equal([...d.querySelectorAll('#month3-preview h4')].filter(e=>e.textContent.endsWith('PROPOSTA')).length,2);
  d.getElementById('month3-add').click();d.getElementById('month3-add').click();
  const scheduled=JSON.parse(w.localStorage.getItem('oat5.scheduled'));assert.equal(scheduled.length,6);assert.equal(scheduled[0].id,'keep');
  assert.deepEqual(scheduled.slice(1).map(s=>s.date),['2026-12-07','2026-12-08','2026-12-09','2026-12-10','2026-12-11']);
  d.querySelector('[data-screen="calendar"]').click();d.querySelector('[data-start-scheduled]').click();d.getElementById('skip-readiness').click();
  const active=JSON.parse(w.localStorage.getItem('oat5.active'));assert.equal(active.planSnapshot.source,'month3');assert.equal(active.sets.length,37);
  assert.match(d.getElementById('workout-content').textContent,/Approach jump/);assert.match(d.getElementById('workout-content').textContent,/UPPERBODY/);
  assert.match(d.getElementById('session-pace-label').textContent,/MES 3/);dom.window.close();
});

test('upgrading a previously scheduled Month 3 only adds Tuesday and Thursday',()=>{
  const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/data.js','utf8'),c);
  const days=JSON.parse(vm.runInContext('JSON.stringify(MONTH3.days)',c));
  const week='2026-12-07',seed=days.filter(d=>!d.proposed).map(d=>({
    id:'month3-'+week+'-'+d.offset,date:'2026-12-'+String(7+d.offset).padStart(2,'0'),week:1,plan:{...d,existing:true}
  }));
  const dom=boot({'oat5.scheduled':seed}),w=dom.window,d=w.document;
  d.querySelector('[data-screen="plans"]').click();
  d.getElementById('month3-add').click();
  const scheduled=JSON.parse(w.localStorage.getItem('oat5.scheduled'));
  assert.deepEqual(scheduled.slice(0,3),seed);
  assert.deepEqual(scheduled.slice(3).map(s=>[s.id,s.date,s.plan.proposed]),[
    ['month3-2026-12-07-1','2026-12-08',true],['month3-2026-12-07-3','2026-12-10',true]
  ]);
  assert.match(d.getElementById('month3-status').textContent,/Afegits 2 entrenaments/);
  d.getElementById('month3-add').click();
  assert.equal(JSON.parse(w.localStorage.getItem('oat5.scheduled')).length,5);
  d.querySelector('[data-screen="calendar"]').click();
  d.querySelector('[data-date="2026-12-08"]').click();
  d.querySelector('[data-start-scheduled]').click();
  d.getElementById('skip-readiness').click();
  assert.match(d.getElementById('session-pace-label').textContent,/proposta sense salts/);
  assert.match(d.getElementById('workout-content').textContent,/Hamstring Slide/);
  dom.window.close();
});

test('every active exercise has an explicit, unique and dimensionally valid field list',()=>{
  const c=vm.createContext({});
  vm.runInContext(['data.js','v6.js'].map(f=>fs.readFileSync(root+'/'+f,'utf8')).join('\n'),c);
  const rows=JSON.parse(vm.runInContext('JSON.stringify(DAYS.concat(MESO_DEC.days,MONTH3.days).flatMap(d=>d.exercises).map(e=>[e,V6.fields(e)]))',c));
  assert.equal(rows.length,154);
  for(const [ex,fields] of rows){
    assert.ok(fields?.length,ex.name);
    assert.equal(new Set(fields.map(f=>f.key)).size,fields.length,ex.name);
    if(/\d+\s*[–-]?\s*\d*\s+s\s*\/\s*(costat|cama)/i.test(ex.reps)){
      assert.match(fields.find(f=>f.key==='seconds').label,/\/( CAMA| COSTAT)/);
      assert.ok(!fields.some(f=>f.key==='repsDone'),ex.name);
    }
  }
  const fields=name=>rows.find(([ex])=>ex.name===name)[1].map(f=>f.key);
  assert.deepEqual(fields('Pogo Jumps'),['repsDone']);
  assert.deepEqual(fields('Clapping Push Up'),['repsDone']);
  assert.deepEqual(fields('Jump Rope'),['seconds']);
  assert.deepEqual(fields('Frontissa a una cama amb suport'),['repsDone']);
  assert.deepEqual(fields('Hamstring Slide'),['repsDone','rpe']);
  assert.deepEqual(fields('Close Grip Pull Up'),['repsDone','assistanceKg','rpe']);
  assert.ok(!fields('Heavy Farmer Carry').includes('repsDone'));
  assert.ok(fields('Lateral jump with rotation to 2 legs landing.').includes('distanceCm'));
  assert.ok(!fields('Lateral jump with rotation to 2 legs landing.').includes('heightCm'));
  assert.ok(!fields('Band Face Pull').includes('weight'));
  assert.ok(!fields('Box jump → stick').includes('heightCm'));
  assert.ok(fields('Rower V6 Intervals').includes('paceSec'));
});

test('the live Month 3 fields match the review, and prior values can still be edited',()=>{
  const past={id:'old-recorded',dayId:'day1',finishedAt:Date.now(),details:[{name:'Hamstring Slide',block:'D · STRENGTH 2',sets:[{weight:'4',repsDone:'7',done:true}]}]};
  const dom=boot({'oat5.history':[past]}),w=dom.window,d=w.document;
  try{
    d.querySelector('[data-edit-session="old-recorded"]').click();
    assert.equal(d.querySelector('#edit-session-details [data-key="weight"]').value,'4');
    assert.match(d.querySelector('#edit-session-details [data-key="weight"]').parentElement.textContent,/anterior/);
    d.getElementById('save-session-edit').click();
    assert.equal(JSON.parse(w.localStorage.getItem('oat5.history'))[0].details[0].sets[0].weight,'4');
    d.querySelector('[data-screen="plans"]').click();d.getElementById('month3-add').click();
    d.querySelector('[data-screen="calendar"]').click();d.querySelector('[data-date="2026-12-08"]').click();
    d.querySelector('[data-start-scheduled]').click();d.getElementById('skip-readiness').click();
    const card=name=>[...d.querySelectorAll('#workout-content .exercise')].find(x=>x.querySelector('h3').textContent===name);
    assert.match(card('Iso Single Leg Calf raise Hold').querySelector('[data-key="seconds"]').parentElement.textContent,/\/ CAMA/);
    assert.equal(card('Iso Single Leg Calf raise Hold').querySelector('[data-key="repsDone"]'),null);
    assert.equal(card('Hamstring Slide').querySelector('[data-key="weight"]'),null);
    assert.equal(card('Single arm bench row').querySelector('[data-key="weight"]').parentElement.textContent,'KG PER MANUELLA');
  } finally {dom.window.close();}
});
