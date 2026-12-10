const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {JSDOM}=require(process.env.CODEX_NODE_MODULES?process.env.CODEX_NODE_MODULES+'/jsdom':'jsdom');
const root=path.resolve(__dirname,'..');
function boot(dir,seed){const d=new JSDOM(fs.readFileSync(dir+'/index.html','utf8'),{url:'https://srouresvives-arch.github.io/olympus-trials/official/',runScripts:'outside-only',pretendToBeVisual:true});const w=d.window;w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};Object.entries(seed).forEach(([k,v])=>w.localStorage.setItem(k,JSON.stringify(v)));const scripts=['legacy-data.js','data.js','v6.js','app.js'].filter(f=>fs.existsSync(dir+'/'+f));w.eval(scripts.map(f=>fs.readFileSync(dir+'/'+f,'utf8')).join('\n'));return d;}
test('migrated official retains its own history and never imports or changes Trials storage',()=>{const record={id:'official-existing',dayId:'day1',finishedAt:Date.now(),durationSec:3600,details:[]},trial={id:'trial-existing',dayId:'day2',finishedAt:Date.now(),details:[]};const d=boot(root+'/official',{'oa3.history':[record],'oat5.history':[trial]});assert.deepEqual(JSON.parse(d.window.localStorage.getItem('oa3.history')),[record]);assert.deepEqual(JSON.parse(d.window.localStorage.getItem('oat5.history')),[trial]);assert.equal(d.window.localStorage.getItem('oa5.trialsPromotedV60'),null);d.window.close();});
test('authorized promotion prepares official files with official keys and leaves Trials source untouched',()=>{const target=fs.mkdtempSync(path.join(os.tmpdir(),'olympus-promotion-')),before=fs.readFileSync(root+'/app.js','utf8');require(root+'/scripts/promote-trials.cjs').promote(root,target);assert.equal(fs.readFileSync(root+'/app.js','utf8'),before);const app=fs.readFileSync(target+'/app.js','utf8');assert.ok(app.includes('"oa3.history"'));assert.ok(app.includes('"oa4.customPlans"'));assert.ok(app.includes('"oa5.readiness"'));assert.ok(!app.includes('"oat5.'));const d=boot(target,{'oa3.history':[],'oa3.knee':[],'oat5.history':[{id:'keep'}]});assert.deepEqual(JSON.parse(d.window.localStorage.getItem('oat5.history')),[{id:'keep'}]);assert.equal(d.window.document.querySelector('[href="../"]').textContent,'TRIALS ↗');d.window.close();});
test('deployment always sources official from main and Trials from trials',()=>{const text=fs.readFileSync(root+'/.github/workflows/deploy-pages.yml','utf8');assert.match(text,/ref: main\s+path: release-src/);assert.match(text,/ref: trials\s+path: trials-src/);assert.match(text,/cp -a release-src\/official\/\. site\/official\//);assert.ok(!text.includes('file-too-big'));});

test('Official schedules Month 3, completes a proposed day, and leaves Trials and old records untouched',()=>{
  const existing={id:'old-official',dayId:'day1',finishedAt:Date.now(),details:[]};
  const plan={id:'custom-official',name:'Legacy plan',content:'Legacy exercise'};
  const trialSchedule=[{id:'trial-only',date:'2026-12-08'}];
  const d=boot(root+'/official',{'oa3.history':[existing],'oa4.customPlans':[plan],'oat5.scheduled':trialSchedule});
  try{
    const w=d.window,doc=w.document,click=id=>doc.getElementById(id).click();
    w.confirm=()=>true;
    doc.querySelector('[data-screen="plans"]').click();
    assert.equal(doc.querySelectorAll('#month3-preview article').length,5);
    assert.match(doc.getElementById('custom-plan-list').textContent,/Legacy plan/);
    click('month3-add');click('month3-add');
    assert.match(doc.getElementById('month3-status').textContent,/ja estan afegides/);
    const scheduled=JSON.parse(w.localStorage.getItem('oa5.scheduled'));
    assert.deepEqual(scheduled.map(s=>s.date),['2026-12-07','2026-12-08','2026-12-09','2026-12-10','2026-12-11']);
    assert.deepEqual(scheduled.filter(s=>s.plan.proposed).map(s=>s.plan.num),['DT','DJ']);
    doc.querySelector('[data-screen="calendar"]').click();
    doc.querySelector('[data-date="2026-12-08"]').click();
    doc.querySelector('[data-start-scheduled]').click();click('skip-readiness');
    assert.match(doc.getElementById('workout-content').textContent,/Hamstring Slide/);
    doc.querySelector('.set-done').click();click('finish-session');
    const history=JSON.parse(w.localStorage.getItem('oa3.history'));
    assert.equal(history[0].scheduledId,scheduled[1].id);assert.equal(history[0].completedSets,1);
    assert.deepEqual(history[1],existing);
    assert.deepEqual(JSON.parse(w.localStorage.getItem('oat5.scheduled')),trialSchedule);
    assert.deepEqual(JSON.parse(w.localStorage.getItem('oa4.customPlans')),[plan]);
  } finally {d.window.close();}
});

test('Official restores a new scheduled active workout from backup without touching Trials',async()=>{
  const make=()=>boot(root+'/official',{}),src=make(),dst=make();
  try{
    const w=src.window,doc=w.document;
    doc.querySelector('[data-screen="plans"]').click();doc.getElementById('month3-add').click();
    doc.querySelector('[data-screen="calendar"]').click();doc.querySelector('[data-date="2026-12-10"]').click();
    doc.querySelector('[data-start-scheduled]').click();doc.getElementById('skip-readiness').click();
    const active=JSON.parse(w.localStorage.getItem('oa3.active'));
    const scheduled=JSON.parse(w.localStorage.getItem('oa5.scheduled'));
    const x=dst.window,xd=x.document,input=xd.getElementById('backup-file');
    const importBackup=async obj=>{
      Object.defineProperty(input,'files',{configurable:true,value:[{text:async()=>JSON.stringify(obj)}]});
      input.dispatchEvent(new x.Event('change'));await new Promise(r=>setImmediate(r));
    };
    const history=[{id:'new-backup',dayId:'day1',finishedAt:Date.now(),details:[]}];
    await importBackup({history,knee:[],scheduled:[{id:'broken',date:'2026-12-07'}]});
    assert.match(xd.getElementById('import-status').textContent,/No s’ha importat/);
    assert.equal(x.localStorage.getItem('oa3.history'),null);
    await importBackup({history,knee:[],scheduled,active});
    assert.match(xd.getElementById('import-status').textContent,/Còpia importada/);
    assert.equal(JSON.parse(x.localStorage.getItem('oa3.active')).scheduledId,scheduled[3].id);
    assert.match(xd.getElementById('workout-content').textContent,/Frontissa a una cama amb suport/);
    assert.deepEqual(JSON.parse(x.localStorage.getItem('oa5.scheduled')),scheduled);
    assert.equal(x.localStorage.getItem('oat5.scheduled'),null);
  } finally {src.window.close();dst.window.close();}
});
