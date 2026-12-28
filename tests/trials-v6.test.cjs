const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const {JSDOM}=require(process.env.CODEX_NODE_MODULES?process.env.CODEX_NODE_MODULES+'/jsdom':'jsdom');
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
function boot(seed={}){seed={'oat5.selected':'day1',...seed};const dom=new JSDOM(fs.readFileSync(root+'/index.html','utf8'),{url:'https://example.test/trials/',runScripts:'outside-only',pretendToBeVisual:true});const w=dom.window;w.HTMLElement.prototype.scrollIntoView=()=>{};w.confirm=()=>true;w.scrollTo=()=>{};w.alert=msg=>{throw Error(msg)};Object.entries(seed).forEach(([k,v])=>w.localStorage.setItem(k,JSON.stringify(v)));w.eval(['legacy-data.js','data.js','v6.js','app.js'].map(p=>fs.readFileSync(root+'/'+p,'utf8')).join('\n'));return dom;}
test('four days and all cardio exactly 30 minutes',()=>{const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/data.js','utf8'),c);const days=vm.runInContext('DAYS',c);assert.equal(days.length,4);days.forEach(d=>assert.equal(d.exercises.find(e=>e.intervals).intervals.reduce((n,s)=>n+s.durationSec,0),1800));assert.equal(days[1].exercises[0].sets,3);assert.equal(days[0].exercises[2].sets,4);});
test('weighted cardio averages, missing results and best/worst drop-off',()=>{const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/v6.js','utf8'),c);const result=vm.runInContext(`V6.summary([{done:true,intervalType:'Hard',durationSec:60,distanceKm:'0.3'},{done:true,intervalType:'Hard',durationSec:60,distanceKm:'0.2'},{done:true,intervalType:'Chill',durationSec:120,distanceKm:'0.4'}],{machine:'Rower'})`,c);assert.equal(result.totalDistance,.9);assert.equal(result.averageHardSpeed,15);assert.equal(result.averageHardPace,120);assert.ok(Math.abs(result.dropOff-33.33333)<.001);assert.equal(vm.runInContext('V6.summary([],{machine:"Bike"}).dropOff',c),null);});
test('live interval → finish → calendar → edit retains metadata and arbitrary fields',()=>{const dom=boot(),w=dom.window,d=w.document;d.getElementById('start-session').click();d.getElementById('skip-readiness').click();const stored=()=>JSON.parse(w.localStorage.getItem('oat5.active'));assert.equal(stored().version,6);const row=d.querySelector('.interval-list .set-row');const input=row.querySelector('[data-key="distanceKm"]');input.value='.5';input.dispatchEvent(new w.Event('input',{bubbles:true}));row.querySelector('.set-done').click();const data=stored();const interval=data.sets.find(s=>s.intervalType==='Warm-up');assert.equal(interval.distanceKm,'.5');assert.equal(interval.durationSec,300);d.getElementById('finish-session').click();let history=JSON.parse(w.localStorage.getItem('oat5.history')),session=history[0];const cardio=session.details.find(e=>e.intervals);assert.equal(cardio.sets[0].durationSec,300);assert.equal(cardio.sets[0].distanceKm,'.5');d.querySelector('[data-view-session="'+session.id+'"]').click();assert.match(d.getElementById('calendar-sessions').textContent,/Hard average/);d.querySelector('[data-edit-session="'+session.id+'"]').click();d.getElementById('save-session-edit').click();history=JSON.parse(w.localStorage.getItem('oat5.history'));const edited=history.find(s=>s.id===session.id).details.find(e=>e.intervals);assert.equal(edited.machine,'Bike');assert.equal(edited.sets[0].durationSec,300);assert.equal(edited.sets[0].distanceKm,'.5');dom.window.close();});
test('legacy active session and history survive V6 boot',()=>{const old={id:'old-active',dayId:'day1',startedAt:Date.now(),sets:[{exerciseIndex:0,setIndex:0,weight:'11',repsDone:'10',done:true}]};const h={id:'past',dayId:'day2',finishedAt:Date.now(),durationSec:5400,details:[{name:'Nordic Hamstring',block:'GENOLL + CAMA',sets:[{done:true,repsDone:'6',customLegacy:'keep'}]}]};const dom=boot({'oat5.active':old,'oat5.history':[h],'oat5.oct3VideoImportedV1':true});const w=dom.window;assert.equal(JSON.parse(w.localStorage.getItem('oat5.active')).planSnapshot.exercises[0].name,'Leg Extension Unilateral');assert.equal(JSON.parse(w.localStorage.getItem('oat5.active')).sets[0].weight,'11');const d=w.document;d.querySelector('[data-edit-session="past"]').click();d.getElementById('save-session-edit').click();const preserved=JSON.parse(w.localStorage.getItem('oat5.history')).find(s=>s.id==='past');assert.equal(preserved.details[0].sets[0].customLegacy,'keep');dom.window.close();});
test('D3 reaction counters and plyo fields persist through history',()=>{const dom=boot(),w=dom.window,d=w.document;d.querySelector('[data-day="day3"]').click();d.getElementById('start-session').click();d.getElementById('skip-readiness').click();assert.ok(d.querySelector('[data-key="dropHeightCm"]'));assert.ok(d.querySelector('[data-key="jump1Cm"]'));const row=d.querySelector('[data-key="cuesLeft"]').closest('.set-row');[['cuesLeft','4'],['cuesRight','6'],['correctLeft','3'],['onTimeLeft','2']].forEach(([key,value])=>{const input=row.querySelector('[data-key="'+key+'"]');input.value=value;input.dispatchEvent(new w.Event('input',{bubbles:true}));});row.querySelector('.set-done').click();assert.match(d.querySelector('[data-summary-ex="5"]').textContent,/50.00%/);d.getElementById('finish-session').click();assert.equal(JSON.parse(w.localStorage.getItem('oat5.history'))[0].details[5].sets[0].onTimeLeft,'2');dom.window.close();});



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
  assert.deepEqual(fields('Hamstring Slide'),['repsDone']);
  assert.deepEqual(fields('Close Grip Pull Up'),['repsDone','weight','assistanceKg']);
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
    d.querySelector('[data-screen="plans"]').click();d.querySelector('[data-pick-routine="archive-m3-1"]').click();
    d.getElementById('start-session').click();d.getElementById('skip-readiness').click();
    const card=name=>[...d.querySelectorAll('#workout-content .exercise')].find(x=>x.querySelector('h3').textContent===name);
    assert.match(card('Iso Single Leg Calf raise Hold').querySelector('[data-key="seconds"]').parentElement.textContent,/\/ CAMA/);
    assert.equal(card('Iso Single Leg Calf raise Hold').querySelector('[data-key="repsDone"]'),null);
    assert.equal(card('Hamstring Slide').querySelector('[data-key="weight"]'),null);
    assert.equal(card('Single arm bench row').querySelector('[data-key="weight"]').parentElement.textContent,'KG PER MANUELLA');
  } finally {dom.window.close();}
});

test('routine catalogue filters by difficulty and starts without calendar scheduling',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/data.js','utf8'),c);const all=vm.runInContext('ROUTINE_CATALOG',c);
 assert.equal(all.filter(d=>!d.archive).length,31);assert.equal(new Set(all.map(d=>d.id)).size,all.length);
 const dom=boot({'oat5.selected':'routine-3-forge','oat5.scheduled':[]}),w=dom.window,d=w.document;
 assert.equal(d.querySelectorAll('[data-day]').length,5);d.querySelector('[data-week="week-athletic-spartan"]').click();d.querySelector('[data-day="athletic-spartan-3"]').click();d.getElementById('start-session').click();d.getElementById('skip-readiness').click();const active=JSON.parse(w.localStorage.getItem('oat5.active'));assert.equal(active.planSnapshot.id,'athletic-spartan-3');assert.equal(active.planSnapshot.exercises.filter(e=>e.block.includes('SUPERSET')||e.block.includes('CONTRAST')).length,12);assert.equal(JSON.parse(w.localStorage.getItem('oat5.scheduled')).length,0);assert.ok(d.querySelector('.next-in-round'));dom.window.close();
});

test('only six selectable weeks, original athlete week and three populated physio plans',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/data.js','utf8'),c);
 const w=vm.runInContext('WEEKLY_PLANS',c),all=vm.runInContext('ROUTINE_CATALOG',c);
 assert.equal(w.length,8);assert.ok(w.every(p=>!p.archive));for(const id of ['week-athletic-titan','week-athletic-spartan']){const p=w.find(p=>p.id===id);assert.equal(p.days.length,5);assert.match(p.days[4].note,/Bàsquet/);}assert.ok(all.some(d=>d.id==='routine-3-forge'));
 assert.deepEqual(Array.from(w.find(p=>p.id==='week-athlete').days,s=>s.routineId),['day1','day2','day3','day4']);
 assert.equal(w.filter(p=>p.placeholder).length,0);assert.ok(w.filter(p=>p.id.startsWith('week-physio-')).every(p=>p.days.length===5&&p.days.every(s=>all.some(d=>d.id===s.routineId))));
 const dom=boot({'oat5.selected':'routine-3-forge','oat5.scheduled':[]}),doc=dom.window.document;
 doc.querySelector('[data-week="week-physio-2"]').click();assert.equal(doc.querySelectorAll('[data-day]').length,5);assert.equal(doc.getElementById('start-session').disabled,false);
 doc.querySelector('[data-week="week-athlete"]').click();assert.equal(doc.querySelectorAll('[data-day]').length,4);
 assert.equal(doc.getElementById('week-archive-select'),null);doc.querySelector('[data-week="week-athletic-titan"]').click();assert.equal(doc.querySelectorAll('[data-day]').length,5);doc.querySelector('[data-day="athletic-titan-5"]').click();assert.match(doc.getElementById('selected-title').textContent,/Activació abans de pista o cardio/);doc.getElementById('start-session').click();doc.getElementById('skip-readiness').click();assert.equal(JSON.parse(dom.window.localStorage.getItem('oat5.active')).planSnapshot.id,'athletic-titan-5');assert.deepEqual(JSON.parse(dom.window.localStorage.getItem('oat5.scheduled')),[]);dom.window.close();
});

test('all weekly routines and legacy library exercises have audited fields',()=>{
 const c=vm.createContext({});vm.runInContext(['data.js','legacy-data.js','v6.js'].map(f=>fs.readFileSync(root+'/'+f,'utf8')).join('\n'),c);
 const rows=JSON.parse(vm.runInContext('JSON.stringify([...ROUTINE_CATALOG,...LEGACY_DAYS,...MESO_DEC.days,...MONTH3.days].flatMap(d=>d.exercises).map(e=>[e,V6.fields(e)]))',c));
 for(const [e,f] of rows){assert.ok(f?.length,e.name);assert.equal(new Set(f.map(x=>x.key)).size,f.length,e.name);assert.ok(f.every(x=>x.key&&x.label&&x.step),e.name);}
 const field=name=>rows.find(([e])=>e.name===name)[1];
 const keys=name=>field(name).map(f=>f.key);
 assert.deepEqual(keys('Wall Sit'),['seconds']);
 assert.deepEqual(keys('Copenhagen Plank'),['seconds']);
 assert.deepEqual(keys('Pogos'),['repsDone']);
 assert.deepEqual(keys('Run / Walk'),['timeMin','distanceKm']);
 assert.deepEqual(keys('Close Grip Pull Up'),['repsDone','weight','assistanceKg']);
 assert.match(field('Weighted Dips')[0].label,/LLAST/);
 assert.match(field('Heavy Farmer Carry')[0].label,/PER MÀ/);
 assert.deepEqual(keys('Cable Row → Face Pull'),['weightRowKg','repsRow','weightFacePullKg','repsFacePull']);
 assert.ok(!keys('Treadmill V6 Intervals').includes('watts'));
 assert.ok(!keys('Bike V6 Intervals · 1 min fort / 1 min controlat · final moderat').includes('paceSec'));
});

test('RPE is absent from all exercise fields and screens; historical values survive editing',()=>{
 const c=vm.createContext({});vm.runInContext(['data.js','legacy-data.js','v6.js'].map(f=>fs.readFileSync(root+'/'+f,'utf8')).join('\n'),c);
 const rows=JSON.parse(vm.runInContext('JSON.stringify([...ROUTINE_CATALOG,...LEGACY_DAYS,...MESO_DEC.days,...MONTH3.days].flatMap(d=>d.exercises).map(e=>[e.name,V6.fields(e)]))',c));
 for(const [name,fields] of rows){assert.ok(fields?.length,name);assert.ok(!fields.some(f=>f.key==='rpe'),name);}
 const past={id:'rpe-history',dayId:'day1',finishedAt:Date.now(),completedSets:1,avgRpe:7,details:[{name:'Back Squat',reps:'8',sets:[{weight:'60',repsDone:'8',rpe:'7',done:true}]}]};
 const dom=boot({'oat5.history':[past]}),w=dom.window,d=w.document;
 try{
 assert.equal(d.getElementById('metric-sets').textContent,'1');assert.equal(d.querySelector('#edit-rpe'),null);
 d.querySelector('[data-edit-session="rpe-history"]').click();assert.equal(d.querySelector('#edit-session-details [data-key="rpe"]'),null);
 d.getElementById('save-session-edit').click();const saved=JSON.parse(w.localStorage.getItem('oat5.history'))[0];assert.equal(saved.details[0].sets[0].rpe,'7');assert.equal(saved.avgRpe,7);
 d.querySelector('[data-screen="plan"]').click();d.getElementById('start-session').click();d.getElementById('skip-readiness').click();assert.equal(d.querySelector('#workout-content [data-key="rpe"]'),null);
 }finally{dom.window.close();}
});

test('physio Month 1 preserves dated source rounds, warm-up allocation and unresolved doses',()=>{
 const c=vm.createContext({});vm.runInContext(['data.js','v6.js'].map(f=>fs.readFileSync(root+'/'+f,'utf8')).join('\n'),c);
 const rows=JSON.parse(vm.runInContext('JSON.stringify(PHYSIO_MONTH1)',c));
 assert.deepEqual(rows.map(p=>p.exercises.length),[20,17,18,14,19]);
 for(let i=0;i<5;i++){const d=rows[i],pre=d.exercises.filter(e=>e.block==='RESPIRACIÓ'||e.block==='FOOT CORE');assert.equal(pre.length,i%2===0?3:6);assert.ok(pre.every(e=>e.sets===(i%2===0?2:3)));assert.ok(d.exercises.every(e=>e.physioDosePending&&e.reps.includes('pendent')));}
 assert.equal(rows[1].exercises.find(e=>e.name==='Cable Seated Row').sets,4);
 assert.equal(rows[4].exercises.find(e=>e.name==='Reverse Nordic Band Assisted').sets,3);
 const dom=boot({'oat5.selected':'routine-3-forge'}),w=dom.window,d=w.document;
 try{d.querySelector('[data-week="week-physio-1"]').click();assert.equal(d.querySelectorAll('[data-day]').length,5);d.querySelector('[data-day="physio-m1-1"]').click();d.getElementById('start-session').click();d.getElementById('skip-readiness').click();assert.equal(JSON.parse(w.localStorage.getItem('oat5.active')).planSnapshot.id,'physio-m1-1');assert.match(d.getElementById('workout-content').textContent,/Cocodrile Breathing Prone/);}finally{dom.window.close();}
});

test('physio Month 2 preserves source ordering, shared preparation and partial Tuesday',()=>{
 const c=vm.createContext({});vm.runInContext(['data.js','v6.js'].map(f=>fs.readFileSync(root+'/'+f,'utf8')).join('\n'),c);
 const rows=JSON.parse(vm.runInContext('JSON.stringify(PHYSIO_MONTH2)',c));
 assert.deepEqual(rows.map(p=>p.exercises.length),[19,14,19,14,19]);
 for(let i=0;i<5;i++){const d=rows[i],pre=d.exercises.filter(e=>e.block==='RESPIRACIÓ'||e.block==='FOOT CORE');assert.equal(pre.length,i%2===0?3:6);assert.ok(pre.every(e=>e.sets===(i%2===0?2:3)));assert.ok(d.exercises.every(e=>e.physioDosePending));}
 assert.deepEqual(rows[1].exercises.filter(e=>e.roundsPending).map(e=>e.code),['A4','A5']);
 assert.equal(rows[1].exercises.find(e=>e.name==='Cable Seated Row').sets,4);
 assert.equal(rows[0].exercises.find(e=>e.name==='Iso Split Squat w/ Barbell (yielding)').sets,2);
 assert.equal(rows[4].exercises.find(e=>e.name==='Band resisted broad jump').sets,3);
 const dom=boot({'oat5.selected':'routine-3-forge'}),w=dom.window,d=w.document;
 try{d.querySelector('[data-week="week-physio-2"]').click();assert.equal(d.querySelectorAll('[data-day]').length,5);d.querySelector('[data-day="physio-m2-1"]').click();d.getElementById('start-session').click();d.getElementById('skip-readiness').click();assert.equal(JSON.parse(w.localStorage.getItem('oat5.active')).planSnapshot.id,'physio-m2-1');assert.match(d.getElementById('workout-content').textContent,/Paused Front Squat/);assert.equal(d.querySelector('[data-key="rpe"]'),null);}finally{dom.window.close();}
});

test('eight primary weekly plans and twenty distinct athletic sessions with audited doses',()=>{
 const c=vm.createContext({});vm.runInContext(['data.js','v6.js'].map(f=>fs.readFileSync(root+'/'+f,'utf8')).join('\n'),c);
 const x=JSON.parse(vm.runInContext('JSON.stringify({weeks:WEEKLY_PLANS,plans:ATHLETIC_WEEKS,fields:ATHLETIC_WEEKS.flatMap(w=>w.days.flatMap(d=>d.exercises.map(e=>[e,V6.fields(e)])))})',c));
 assert.equal(x.weeks.filter(w=>!w.archive).length,8);
 assert.equal(x.weeks.length,8);assert.ok(!x.weeks.some(w=>w.id.startsWith('week-level-')||w.id==='week-recovery'||w.id==='week-archive-base'));
 assert.equal(x.plans.flatMap(w=>w.days).length,20);
 assert.ok(x.plans.every(w=>w.days.length===5));
 for(const [e,f] of x.fields){assert.ok(e.reps&&e.loadAdvice&&f.length,e.name);assert.ok(!f.some(m=>m.key==='rpe'),e.name);}
 assert.equal(x.fields.find(([e])=>e.name==='Landmine RDL to Row')[1][0].label,'DISCOS AFEGITS (kg)');
});

test('personal records use completed sets and keep paired values from the same set',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync(root+'/v6.js','utf8'),c);
 const rec=(name,sets,extra={})=>JSON.parse(vm.runInContext('JSON.stringify(V6.exerciseRecords('+JSON.stringify({name,...extra})+','+JSON.stringify([{name,sets,machine:extra.machine,intervals:extra.intervals}])+'))',c));
 let r=rec('DB Bench Press',[{done:true,weight:'22.5',repsDone:'6'},{done:true,weight:'15',repsDone:'12'},{done:false,weight:'100',repsDone:'50'}]);
 assert.deepEqual(r.map(x=>x.value),['22.5 kg/manuella · 6 reps','12 reps · 15 kg/manuella']);
 r=rec('Bike steady',[{done:true,distanceKm:8,timeMin:20},{done:true,distanceKm:9,timeMin:30},{done:true,distanceKm:5,timeMin:10}],{metricCode:'timeMin distanceKm watts rpm'});
 assert.equal(r.find(x=>x.label==='Més distància').value,'9 km · 30 min');assert.equal(r.find(x=>x.label==='Millor velocitat mitjana').value,'30 km/h · 5 km · 10 min');
 assert.equal(rec('Wall Sit',[{done:true,seconds:30},{done:true,seconds:45}])[0].value,'45 s');
 assert.equal(rec('Pogo Jumps',[{done:true,repsDone:12}])[0].value,'12 contactes');
 assert.equal(rec('Landmine RDL to Row',[{done:true,weight:10,repsDone:8}])[0].value,'10 kg discos · 8 seqüències');
 r=rec('Heavy Farmer Carry',[{done:true,weight:20,distanceM:30},{done:true,weight:15,distanceM:50}]);assert.equal(r[0].value,'20 kg/mà · 30 m');assert.equal(r[1].value,'50 m · 15 kg/mà');
 assert.equal(rec('DB Bench Press',[{done:true,weight:'',repsDone:''},{done:false,weight:100}]).length,0);
 r=rec('Close Grip Pull Up',[{done:true,repsDone:6,assistanceKg:15},{done:true,repsDone:3,assistanceKg:5}]);assert.equal(r.find(x=>x.label==='Menys assistència').value,'5 kg assist. · 3 reps');
 r=rec('Bike intervals',[{done:true,intervalType:'Hard',durationSec:60,distanceKm:.4},{done:true,intervalType:'Chill',durationSec:120,distanceKm:.5}],{machine:'Bike',intervals:[{},{}]});assert.equal(r.find(x=>x.label==='Tram fort més ràpid').value,'24 km/h · 0.4 km · 60 s');assert.equal(r.find(x=>x.label==='Més km · sessió completa').value,'0.9 km · 3 min');
});
test('workout records render historic pairs, update on completion and persist through reload',()=>{
 const history=[{id:'records-test',dayId:'old',finishedAt:1,details:[{name:'DB bench press',sets:[{done:true,weight:22.5,repsDone:6},{done:true,weight:15,repsDone:12},{done:false,weight:99,repsDone:99}]}]}];
 let dom=boot({'oat5.selected':'routine-3-forge','oat5.history':history}),w=dom.window,d=w.document;
 assert.equal(d.querySelectorAll('[data-week]').length,8);assert.equal(d.getElementById('week-archive-select'),null);assert.equal(d.querySelector('.install-note'),null);assert.equal(JSON.parse(w.localStorage.getItem('oat5.selected')),'athletic-titan-1');
 d.getElementById('start-session').click();d.getElementById('skip-readiness').click();
 let a=JSON.parse(w.localStorage.getItem('oat5.active')),i=a.planSnapshot.exercises.findIndex(e=>e.name==='DB Bench Press'),slot=()=>d.querySelector('[data-record-ex="'+i+'"]').textContent;
 assert.match(slot(),/22.5 kg\/manuella · 6 reps/);assert.match(slot(),/12 reps · 15 kg\/manuella/);assert.doesNotMatch(slot(),/99/);
 let row=d.querySelector('[data-ex="'+i+'"][data-set="0"]');for(const [k,v] of [['weight','25'],['repsDone','8']]){const input=row.querySelector('[data-key="'+k+'"]');input.value=v;input.dispatchEvent(new w.Event('input'));}
 assert.doesNotMatch(slot(),/25 kg/);row.querySelector('.set-done').click();assert.match(slot(),/25 kg\/manuella · 8 reps/);assert.match(slot(),/AVUI/);
 a=JSON.parse(w.localStorage.getItem('oat5.active'));dom.window.close();dom=boot({'oat5.active':a,'oat5.history':history});w=dom.window;d=w.document;assert.match(slot(),/25 kg\/manuella · 8 reps/);
 d.querySelector('[data-ex="'+i+'"][data-set="0"] .set-done').click();assert.match(slot(),/22.5 kg\/manuella · 6 reps/);assert.doesNotMatch(slot(),/25 kg/);assert.deepEqual(JSON.parse(w.localStorage.getItem('oat5.history')),history);dom.window.close();
});

test('Athletic weeks have exact day-specific structure and activation doses',()=>{
 const c=vm.createContext({});vm.runInContext(['data.js','v6.js'].map(f=>fs.readFileSync(root+'/'+f,'utf8')).join('\n'),c);
 const weeks=JSON.parse(vm.runInContext('JSON.stringify(ATHLETIC_WEEKS)',c));
 for(const w of weeks)for(let i=0;i<5;i++){
  const d=w.days[i],blocks=[...new Set(d.exercises.map(e=>e.block))],long=i%2===0;
  assert.equal(blocks.filter(b=>b.includes('ACTIVATION')).length,1);assert.match(blocks[0],/ACTIVATION/);assert.equal(blocks.filter(b=>/SUPERSET|CONTRAST/.test(b)).length,i===4?0:["achilles","ares"].includes(w.slug)?3:long?4:2);
  for(const b of blocks.filter(b=>b!=='CARDIO')){const es=d.exercises.filter(e=>e.block===b);assert.equal(es.length,w.slug==="ares"?2:3);assert.ok(es.every(e=>e.sets===(b.includes('ACTIVATION')?2:3)));if(b.includes('ACTIVATION'))assert.ok(es.every(e=>e.loadAdvice.includes('sense fatiga')));}
  const cardio=d.exercises.filter(e=>e.block==='CARDIO');assert.equal(cardio.length,long?0:1);if(!long){assert.equal(cardio[0].reps,'30 min');assert.equal(cardio[0].sets,1);}
 }
 const dom=boot({'oat5.selected':'athletic-titan-2'}),w=dom.window,d=w.document;
 try{d.getElementById('start-session').click();d.getElementById('skip-readiness').click();assert.match(d.getElementById('workout-content').textContent,/Banded Good Morning/);assert.match(d.getElementById('workout-content').textContent,/30 min/);assert.equal(d.querySelectorAll('.block').length,4);const a=JSON.parse(w.localStorage.getItem('oat5.active'));assert.equal(a.sets.length,25);assert.ok(a.planSnapshot.exercises.every(e=>!e.metricCode.includes('rpe')));}finally{dom.window.close();}
});
test('original Athlete preparation is guidance only, no new recorded sets',()=>{
 const dom=boot({'oat5.selected':'day1'}),w=dom.window,d=w.document;
 try{d.getElementById('start-session').click();d.getElementById('skip-readiness').click();assert.match(d.getElementById('workout-content').textContent,/PREPARACIÓ PRÈVIA/);const a=JSON.parse(w.localStorage.getItem('oat5.active'));assert.ok(!a.planSnapshot.exercises.some(e=>e.block.includes('ACTIVATION')));}finally{dom.window.close();}
});

test('athletic modes, Friday and reversible alternatives use isolated session snapshots',()=>{
 for(const [id,mode,count] of [['titan-1','LIGHT',15],['spartan-2','EXPRESS',7],['spartan-3','LOW IMPACT',15],['titan-4','PRE-GAME',3],['titan-5',null,3],['spartan-5',null,3]]){
  const dom=boot({'oat5.selected':'athletic-'+id}),w=dom.window,d=w.document;
  try{
   if(mode)d.querySelector('[data-mode="'+mode+'"]').click();
   else assert.ok(d.getElementById('session-modes').hidden);
   d.getElementById('view-selected-plan').click();
   assert.equal(d.querySelectorAll('.plan-exercise').length,count);
   d.getElementById('start-session').click();d.getElementById('skip-readiness').click();
   const read=()=>JSON.parse(w.localStorage.getItem('oat5.active')).planSnapshot.exercises;
   const ex=read();assert.equal(ex.length,count);
   if(mode==='LOW IMPACT')assert.ok(ex.every(e=>e.intent!=='jump'));
   if(mode==='LIGHT')assert.ok(ex.every(e=>e.sets<=2));
   if(count===3)assert.ok(ex.every(e=>e.block.includes('ACTIVATION')));
   const btn=d.querySelector('[data-quick]'),i=Number(btn.dataset.quick);
   btn.click();assert.equal(read()[i].name,ex[i].alternative.name);
   d.querySelector('[data-quick="'+i+'"]').click();assert.equal(read()[i].name,ex[i].name);
  }finally{w.close();}
 }
});

test('ACHILLES preserves mat intervals on pause and reload, finishes after 15 min',()=>{
 let dom=boot({'oat5.selected':'athletic-achilles-1'}),w=dom.window,d=w.document;
 d.getElementById('start-session').click();d.getElementById('skip-readiness').click();
 let now=Date.now();w.Date.now=()=>now;
 d.querySelector('#mat-toggle').click();now+=25000;d.querySelector('#mat-toggle').click();
 assert.match(d.querySelector('#mat-status').textContent,/Canvi · Crunch/);
 const saved=JSON.parse(w.localStorage.getItem('oat5.active'));dom.window.close();
 dom=boot({'oat5.active':saved});w=dom.window;d=w.document;
 try{
   now+=120000;w.Date.now=()=>now;d.querySelector('#mat-toggle').click();
   assert.match(d.querySelector('#mat-status').textContent,/14:35/);
   now+=875000;d.querySelector('#mat-toggle').click();
   assert.match(d.querySelector('#mat-status').textContent,/Core completat/);
   d.getElementById('finish-session').click();
   assert.equal(JSON.parse(w.localStorage.getItem('oat5.history'))[0].coreSec,900);
 }finally{dom.window.close();}
});
test('ARES has independent pairs, five mat circuits and Friday court activation only',()=>{
 const weeks=JSON.parse(vm.runInNewContext(fs.readFileSync(root+'/data.js','utf8')+';JSON.stringify(ATHLETIC_WEEKS)'));
 const ares=weeks.find(w=>w.slug==='ares'),prior=weeks.find(w=>w.slug==='achilles');
 const names=w=>w.days.flatMap(d=>d.exercises.filter(e=>e.block!=='CARDIO').map(e=>e.name));
 assert.equal(new Set(names(ares)).size,34);
 assert.ok(names(ares).every(n=>!names(prior).includes(n)));
 assert.equal(new Set(ares.days.map(d=>JSON.stringify(d.core))).size,5);
 for(const d of ares.days){
   assert.equal(new Set(d.core.map(([n])=>n)).size,10);
   assert.ok(d.core.every(([n,c])=>n&&c));
   assert.ok(d.exercises.every(e=>e.block==='CARDIO'||e.format.startsWith('superset')));
 }
 const dom=boot(),doc=dom.window.document;
 try{
   doc.querySelector('[data-week="week-athletic-ares"]').click();
   doc.querySelector('[data-day="athletic-ares-5"]').click();
   doc.getElementById('start-session').click();doc.getElementById('skip-readiness').click();
   assert.equal(JSON.parse(dom.window.localStorage.getItem('oat5.active')).sets.length,4);
   assert.match(doc.getElementById('mat-status').textContent,/Heel taps/);
 }finally{dom.window.close();}
});
