/* Trials V6: pure tracking helpers, shared by live sessions and history. */
const V6 = (() => {
  const field = (key,label,unit='',step='1',max) => ({key,label,unit,step,max});

  // Field lists reviewed against the prescription and equipment, not inferred from the exercise category.
  const metrics = {"reps":["repsDone","REPS",""],"breaths":["repsDone","RESPIRACIONS",""],"contacts":["repsDone","CONTACTES",""],"pairs":["repsDone","PARELLES DE SALTS",""],"pulls":["repsDone","TIRADES",""],"load":["weight","CÀRREGA (kg)","kg","0.5"],"db":["weight","KG PER MANUELLA","kg","0.5"],"cable":["weight","KG SI POLITJA","kg","0.5"],"assist":["assistanceKg","ASSISTÈNCIA MÀQUINA (kg)","kg","0.5"],"time":["seconds","TEMPS (s)","s","0.5"],"timeMin":["timeMin","TEMPS (min)","min","0.5"],"distanceKm":["distanceKm","DISTÀNCIA (km)","km","0.01"],"route":["distanceM","DISTÀNCIA (m)","m","0.5"],"routeSide":["distanceM","METRES / COSTAT","m","0.5"],"height":["heightCm","ALÇADA SALT (cm, si mesures)","cm","0.5"],"box":["boxHeightCm","ALÇADA CAIXA (cm)","cm","0.5"],"distance":["distanceCm","DISTÀNCIA SALT (cm, si mesures)","cm","0.5"],"drop":["dropHeightCm","ALÇADA CAIGUDA (cm)","cm","0.5"],"jump1":["jump1Cm","SALT 1 (cm, si mesures)","cm","0.5"],"jump2":["jump2Cm","SALT 2 (cm, si mesures)","cm","0.5"],"quality":["quality","QUALITAT /5","","1",5],"watts":["watts","POTÈNCIA (W)","W"],"rpm":["cadence","CADÈNCIA (rpm)","rpm"],"weightRow":["weightRowKg","REM (kg)","kg","0.5"],"weightFace":["weightFacePullKg","FACE PULL (kg)","kg","0.5"],"repsRow":["repsRow","REPS REM",""],"repsFace":["repsFacePull","REPS FACE PULL",""]};
  Object.assign(metrics,{ballast:["weight","LLAST AFEGIT (kg, opcional)","kg","0.5"],optionalLoad:["weight","CÀRREGA OPCIONAL (kg)","kg","0.5"],complexLoad:["weight","KG BARRA TOTAL / KG PER MANUELLA","kg","0.5"],complexReps:["repsDone","SEQÜÈNCIES COMPLETES",""],deadliftReps:["repsDone","REPS DEADLIFT",""],bandLoad:["weight","KG SI POLITJA (no banda)","kg","0.5"]});
  metrics.landmine=["weight","DISCOS AFEGITS (kg)","kg","0.5"]; metrics.steps=["repsDone","PASSOS",""]; 
  const audited = {
  "banded ankle mobility": "reps side",
  "hip internal rotation top 3": "reps side",
  "hamstring leg lowering stretch": "reps side",
  "single leg hinge with t spine rotation against wall": "reps side",
  "dead bug": "reps side",
  "side plank hip abduction (on knee)": "reps side",
  "high plank shoulder tap": "reps side",
  "frontissa a una cama amb suport": "reps side",
  "cossack squat": "reps side",
  "90/90 hip mobility": "reps side",
  "ankle mobility knee to wall": "reps side",
  "lateral step and stick": "reps side",
  "foot tripod and toe control": "reps foot",
  "single-leg balance reach": "reps direction",
  "shoulder mobility wall": "reps",
  "ab wheel": "reps",
  "glute bridge with feet on the wall": "reps",
  "cat cow": "reps",
  "clapping push up": "reps",
  "incline push-up": "reps",
  "hamstring slide": "reps",
  "nordic hamstring": "reps",
  "hamstring curl fitball": "reps",
  "single-leg calf raise": "reps side",
  "explosive lateral lunge": "reps side",
  "band face pull": "reps",
  "crocodile breathing": "breaths",
  "squat iso push": "time",
  "wall sit": "time",
  "jump rope": "time",
  "iso single leg calf raise hold": "time side",
  "box pigeon stretch": "time side",
  "side plank": "time side",
  "pogo jumps": "contacts",
  "pogos reactius": "contacts",
  "back squat": "load reps",
  "seated soleus calf raise": "load reps",
  "deadlift → hang clean → front squat → push press": "complexLoad complexReps",
  "weighted dips": "ballast reps",
  "ez-bar curl → overhead press": "load complexReps",
  "goblet squat": "load reps",
  "cable row": "load reps",
  "lat pulldown": "load reps",
  "seated cable row": "load reps",
  "seated soleus raise": "load reps",
  "barbell hip thrust": "load reps",
  "weighted sissy squat": "load reps",
  "man maker": "db complexReps",
  "db hammer curl → arnold press": "db complexReps",
  "db renegade row → push-up": "db complexReps",
  "db hammer curl → push press": "db complexReps",
  "db bench press": "db reps",
  "db hammer curl": "db reps",
  "db shoulder press": "db reps",
  "press de pit amb manuelles": "db reps",
  "db pull over": "db reps",
  "db push press": "db reps",
  "landmine squat → rotational press": "load reps side",
  "landmine clean → rotational press": "load reps side",
  "landmine thruster → rotation": "load reps side",
  "leg extension unilateral": "load reps side",
  "side plank + row": "bandLoad reps side",
  "barbell step ups": "load reps side",
  "kb curtsy lunge": "load reps side",
  "deadbug con peso isométrico": "load reps side",
  "medicine ball russian twist": "load reps side",
  "medicine ball rainbow slam split stance": "load reps side",
  "bulgarian split squat": "db reps side",
  "single-arm db snatch → overhead reverse lunge": "db reps side",
  "single-leg rdl → reverse lunge → knee drive": "db reps side",
  "lateral lunge carregat": "db reps side",
  "heavy step-up → knee drive": "db reps side",
  "single db clean → reverse lunge → push press": "db reps side",
  "half-kneeling db shoulder press": "db reps side",
  "staggered rdl 1db contralateral": "db reps side",
  "db drop split squat": "db reps side",
  "single arm bench row": "db reps side",
  "single arm db bench press": "db reps side",
  "alternating db hammer curl": "db reps side",
  "step-up → knee drive": "optionalLoad reps side",
  "pallof press": "cable reps side",
  "pallof press estàtic": "cable reps side",
  "press pallof con desplazamiento lateral": "cable reps side",
  "close grip pull up": "reps ballast assist",
  "cmj → stick": "reps height quality",
  "approach jump": "reps height quality",
  "skater hop → vertical jump → stick": "reps side height quality",
  "step up jump": "reps side height quality",
  "single leg plate jump": "reps side height quality",
  "box jump → stick": "reps box quality",
  "broad jump → stick": "reps distance quality",
  "lateral bound → rebound opposite side": "reps side distance quality",
  "single-leg hop → stick": "reps side distance quality",
  "lateral jump with rotation to 2 legs landing.": "reps side distance quality",
  "drop landing → lateral bound": "reps side drop distance quality",
  "depth drop → vertical jump": "reps drop height quality",
  "broad jump → immediate second broad jump": "pairs jump1 jump2 quality",
  "acceleration → hard brake": "reps route quality",
  "lateral shuffle → brake → re-acceleration": "reps side route quality",
  "heavy farmer carry": "db route",
  "heavy front-rack carry": "db route",
  "farmer carry": "db route",
  "suitcase carry pesat": "load routeSide",
  "reverse sled drag": "load route",
  "heavy sled push": "load route",
  "heavy sled push/drag continuous": "load route timeMin",
  "heavy cable/sled rope pull": "load pulls",
  "plate ground-to-overhead → overhead hold": "load reps time",
  "trap bar deadlift → farmer carry": "load deadliftReps route",
  "cable row → face pull": "weightRow repsRow weightFace repsFace",
  "bike steady": "timeMin distanceKm watts rpm",
  "bàsquet": "timeMin",
  "step-down lent": "reps side quality",
  "tibialis raise": "reps",
  "weighted pull-up": "ballast reps",
  "db incline bench": "db reps",
  "chest-supported row": "load reps",
  "half-kneeling landmine press": "load reps side",
  "bike z2": "timeMin distanceKm watts rpm",
  "copenhagen plank": "time side",
  "lateral step-down": "reps side quality",
  "single-leg rdl": "load reps side",
  "standing calf raise unilateral": "optionalLoad reps side",
  "med-ball slam": "load reps",
  "chin-up": "reps ballast assist",
  "landmine rotational press": "load reps side",
  "suitcase carry": "load routeSide",
  "bike / rower intervals": "timeMin distanceKm",
  "pogos": "contacts",
  "snap-down": "reps quality",
  "countermovement jump": "reps height quality",
  "lateral bound + stick": "reps side distance quality",
  "med-ball chest throw": "load reps",
  "explosive push-up": "reps quality",
  "pull-up": "reps ballast assist",
  "run / walk": "timeMin distanceKm",
  "step-up + knee drive": "optionalLoad reps side",
  "acceleration → brake": "reps route quality",
  "lateral shuffle → stick": "reps side route quality",
  "trap-bar deadlift": "load reps",
  "dips": "reps ballast assist",
  "pull-ups": "reps ballast assist",
  "airbike / bike intervals": "timeMin distanceKm",
  "cocodrile breathing prone": "breaths",
  "side lying breathing (2 sides)": "breaths side",
  "child's pose + 360 breathing": "breaths",
  "dorsiflexion ankle mobility": "reps side",
  "90-90": "reps side",
  "rotaciones oh con ktb": "load reps side",
  "glute med wall activation": "time side",
  "split squat iso hold db": "db time side",
  "forearm plank": "time",
  "fitball wall db squat": "db reps",
  "box jump": "reps box quality",
  "drop jump": "reps drop height quality",
  "front foot elevated split squat": "optionalLoad reps side",
  "hamstring plank": "time",
  "isometric leg extensión fb": "time",
  "single arm cable pull down": "load reps side",
  "medicine ball slam": "load reps",
  "band pull apart": "reps",
  "flat feet combo 3 - foot core": "time foot",
  "halux valgus - foot core": "time foot",
  "y-balance exercise": "reps direction",
  "low pogo jump bipodal": "contacts",
  "switch pogo hops extensive": "contacts",
  "spider man step": "reps side",
  "trx low back stretch": "time",
  "calf foam roll": "time side",
  "quad foam roll": "time side",
  "t spine foam roll": "time",
  "lat pulldown machine": "load reps",
  "medicine ball rainbow slam": "load reps side",
  "medicine ball v up": "load reps",
  "cable seated row": "load reps",
  "kb push up to renegade row": "load complexReps",
  "lunge with twist stretch": "reps side",
  "posterior pelvic tilt": "reps",
  "bodyweight single leg deadlift": "reps side",
  "weighted step up": "load reps side",
  "sl hip thrust": "reps side",
  "reverse lunge": "optionalLoad reps side",
  "side plank clamshell": "reps side",
  "single leg balance - move weight side to side": "optionalLoad reps side",
  "single leg calf raise": "reps side",
  "ring row": "reps",
  "weighted push up": "load reps",
  "laying chest med ball pass": "load reps",
  "plancha abdominal en fitball": "time",
  "half kneeling db shoulder press": "db reps side",
  "med ball overhead press throw (countermovement)": "load reps",
  "bear crawl band pull through": "reps side",
  "w raise": "optionalLoad reps",
  "pigeon stretch": "time side",
  "ladder coordination drills (escaleta)": "time",
  "press pallof": "cable reps side",
  "ice skater": "reps side",
  "db lateral lunge": "db reps side",
  "repeated lateral jumps": "contacts",
  "medicine ball rotational row": "load reps side",
  "broad jump": "reps distance quality",
  "adductor side plank": "time side",
  "reverse nordic band assisted": "reps",
  "box push up": "reps",
  "90-90 to lunge": "reps side",
  "band rotation stretch": "reps side",
  "iso split squat w/ barbell (yielding)": "load time side",
  "medicine ball forearm plank": "time",
  "paused front squat": "load reps",
  "db seated box jump": "db reps box quality",
  "hurdle hops": "contacts quality",
  "dead bug banded": "reps side",
  "db walking lunge": "db reps side",
  "hamstring curl with fitball": "reps",
  "leg extension ul": "load reps side",
  "band assisted pull up": "reps",
  "single arm medball slam": "load reps side",
  "band reverse fly": "reps",
  "posterior pelvic tilt half keeling": "reps side",
  "sl glute bridge en pared 1p": "reps side",
  "db single leg deadlift contralateral": "db reps side",
  "cable facepull": "load reps",
  "bulgarian split squat with rotation": "optionalLoad reps side",
  "first step acceleration banded 3 point stance": "reps side quality",
  "db bulgarian split squat": "db reps side",
  "side plank clamshell with band row": "reps side",
  "kb halo": "load reps side",
  "banded nordic curl": "reps",
  "superman cuadrupedia cruzado": "reps side",
  "renegade row": "db reps side",
  "double pigeon stretch": "time side",
  "plate reactive jumps": "contacts quality",
  "db russian twist": "db reps side",
  "monster walk con miniband": "steps side",
  "db lateral step up": "db reps side",
  "lunge jumps": "reps side quality",
  "medicine ball rotational row split satance": "load reps side",
  "band resisted broad jump": "reps distance quality",
  "copenhagen plank high knee": "time side",
  "bicep curl to shoulder press": "db complexReps",
  "bench dip": "reps",
  "landmine rdl to row": "landmine complexReps",
  "gorilla rows": "db reps side",
  "landmine split stance chop": "landmine reps side",
  "landmine trunk rotations": "landmine reps side",
  "landmine reverse lunge to press": "landmine complexReps side",
  "landmine alternating clean & press": "landmine complexReps side",
  "landmine thrusters": "landmine complexReps",
  "decline db sit-up → shoulder press": "db complexReps",
  "landmine overhead sit-up": "landmine reps",
  "kb swing to goblet squat": "load complexReps",
  "kb lunge switch (step-back)": "load reps side",
  "plank kb pull through": "load reps side",
  "explosive push-up (incline)": "reps quality",
  "rower steady": "timeMin distanceKm watts",
  "airbike steady": "timeMin distanceKm watts rpm",
  "bear plank walks": "steps side",
  "bodyweight squat to calf raise": "reps",
  "bird dog": "reps side",
  "banded good morning": "reps",
  "scapular pull-up": "reps",
  "scapular push-up": "reps",
  "band external rotation": "reps side",
  "band chest press": "reps",
  "lateral lunge with reach": "reps side",
  "reverse lunge with thoracic rotation": "reps side",
  "band row": "reps",
  "bodyweight squat with overhead reach": "reps",
  "kb halo (warm-up)": "load reps side",
  "ankle and hip mobility flow": "complexReps side",
  "bodyweight step-up to balance": "reps side",
  "quadruped thoracic rotation": "reps side",
  "band split stance chop": "reps side",
  "single-leg calf raise (warm-up)": "reps side",
  "prone y-t raise": "complexReps",
  "glute bridge march": "reps side"
};
  function auditedFields(ex) {
    const codes = ex.metricCode || audited[String(ex.name||'').trim().toLowerCase()];
    if (!codes || typeof codes!=='string') return null;
    const tokens=codes.split(' ');
    const side=tokens.includes('side'), foot=tokens.includes('foot'), direction=tokens.includes('direction');
    return tokens.filter(key=>!['side','foot','direction'].includes(key)).map(key=>{
      const [k,base,unit,step,max]=metrics[key];
      const perLimb= /\/\s*cama/i.test(ex.reps||'') || /single.leg|step.up|step.down|split squat|leg extension|staggered rdl|curtsy lunge|frontissa a una cama/i.test(ex.name||'') ? ' / CAMA' : ' / COSTAT';
      let label=base;
      if(k==='repsDone')label+=direction?' / DIRECCIÓ I CAMA':foot?' / PEU':/\/\s*direcció/i.test(ex.reps||'')?' / DIRECCIÓ':side?perLimb:'';
      if(k==='seconds' && (side || foot || /\/\s*(cama|costat|peu)/i.test(ex.reps||'')))label+=foot?' / PEU':perLimb;
      if(k==='seconds' && ex.name==='Plate Ground-to-Overhead → Overhead Hold')label='TEMPS SOSTINGUT FINAL (s)';
      if(k==='weight' && /farmer carry|front-rack carry/i.test(ex.name||'') && key==='db')label='KG PER MÀ';
      if(k==='weight' && /suitcase carry/i.test(ex.name||''))label='KG A LA MÀ';
      return field(k,label,unit,step,max);
    });
  }
  function fields(ex) {
    if (ex.intervals) return [field('distanceKm','DISTÀNCIA (km)','km','0.001'),field('speedKmh','VELOCITAT MITJANA (km/h)','km/h','0.1'),...(['Rower','Treadmill'].includes(ex.machine)?[field('paceSec',ex.machine==='Rower'?'RITME (s/500 m)':'RITME (s/km)',ex.machine==='Rower'?'s/500m':'s/km')]:[]),...(ex.machine==='Treadmill'?[]:[field('watts','POTÈNCIA (W)','W')]),field('cadence',ex.machine==='Rower'?'PALEJADES/min':ex.machine==='Treadmill'?'PASSOS/min':'CADÈNCIA (rpm)',ex.machine==='Rower'||ex.machine==='Treadmill'?'spm':'rpm')];
    if (ex.reaction) return ['Left','Right','Front','Back'].flatMap(d=>[field('cues'+d,d+' cues'),field('correct'+d,d+' correct'),field('onTime'+d,d+' on time')]);
    const reviewed=auditedFields(ex); if(reviewed) return reviewed;
    if (ex.track) return ex.track.filter(([k])=>k!=='rpe').map(([k,l,u])=>field(k,l,u,'0.5')).concat([field('repsDone','REPS'),field('pain','KNEE PAIN','','1',10),field('quality','QUALITY /5','','1',5)]);
    return null;
  }
  function speed(s,ex) {
    const n=k=>s[k]!==''&&s[k]!=null&&Number.isFinite(Number(s[k]))&&Number(s[k])>0?Number(s[k]):null;
    if(n('distanceKm')&&n('durationSec')) return n('distanceKm')*3600/n('durationSec');
    if(n('speedKmh')) return n('speedKmh');
    if(n('paceSec')) return (ex.machine==='Rower'?1800:3600)/n('paceSec');
    return null;
  }
  function summary(sets,ex) {
    const logged=sets.filter(s=>s.done), sum=a=>a.reduce((n,s)=>n+(s.distanceKm!==''&&s.distanceKm!=null?Number(s.distanceKm)||0:(speed(s,ex)||0)*(Number(s.durationSec)||0)/3600),0);
    const hard=logged.filter(s=>s.intervalType==='Hard'), chill=logged.filter(s=>['Chill','Recovery'].includes(s.intervalType));
    const avg=a=>{const v=a.map(s=>({v:speed(s,ex),t:Number(s.durationSec)||0})).filter(s=>s.v&&s.t);const t=v.reduce((n,s)=>n+s.t,0);return t?v.reduce((n,s)=>n+s.v*s.t,0)/t:null;};
    const values=hard.map(s=>speed(s,ex)).filter(v=>v!=null), best=values.length?Math.max(...values):null,worst=values.length?Math.min(...values):null;
    const hs=avg(hard),cs=avg(chill),pace=v=>v?(ex.machine==='Rower'?1800:3600)/v:null;
    return {totalDistance:sum(logged),hardDistance:sum(hard),chillDistance:sum(chill),averageHardSpeed:hs,averageChillSpeed:cs,averageHardPace:pace(hs),averageChillPace:pace(cs),bestHardInterval:best,worstHardInterval:worst,dropOff:best==null?null:100*(best-worst)/best,loggedIntervals:logged.length};
  }
  function reactionSummary(sets) {
    const dirs=['Left','Right','Front','Back'];
    return dirs.map(d=>{const total=k=>sets.filter(s=>s.done).reduce((n,s)=>n+(Number(s[k+d])||0),0);const cues=total('cues'),correct=total('correct'),onTime=total('onTime');return {direction:d,cues,correct,onTime,lateMissed:Math.max(0,cues-onTime),success:cues?100*onTime/cues:null};});
  }
  function summaryHTML(sets,ex) {
    const f=(v,u='')=>v==null?'—':v.toFixed(2)+u;
    if(ex.reaction) return '<div class="v6-summary">'+reactionSummary(sets).map(r=>r.direction+': '+r.cues+' cues · '+r.correct+' correct · '+r.onTime+' in time · '+r.lateMissed+' late/missed · '+f(r.success,'%')).join('<br>')+'</div>';
    if(!ex.intervals) return '';
    const s=summary(sets,ex),pu=ex.machine==='Rower'?' s/500m':' s/km';
    return '<div class="v6-summary">Logged '+s.loggedIntervals+'/'+sets.length+' intervals · Total '+f(s.totalDistance,' km')+' · Hard '+f(s.hardDistance,' km')+' · Chill/recovery '+f(s.chillDistance,' km')+'<br>Hard average '+f(s.averageHardSpeed,' km/h')+' / '+f(s.averageHardPace,pu)+' · Chill average '+f(s.averageChillSpeed,' km/h')+' / '+f(s.averageChillPace,pu)+'<br>Best hard '+f(s.bestHardInterval,' km/h')+' · Worst hard '+f(s.worstHardInterval,' km/h')+' · Drop-off (best→worst) '+f(s.dropOff,'%')+'</div>';
  }

  // Historical records are computed from actual completed sets, never from target prescriptions.
  function recordName(name) {
    return String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-‐‑–—]/g,' ').replace(/\s+/g,' ').trim();
  }
  function recordNumber(v) { if(v==null||String(v).trim()===''||typeof v==='boolean')return null; const n=Number(v);return Number.isFinite(n)&&n>=0?n:null; }
  function exerciseRecords(ex,groups,fieldList=fields(ex)||[]) {
    const names=new Set([recordName(ex.name)]);
    const candidates=(groups||[]).filter(g=>names.has(recordName(g.name))&&(!ex.intervals||g.machine===ex.machine||(!g.machine&&(g.sets||[]).some(s=>s.machine===ex.machine))));
    const rows=candidates.flatMap(g=>(g.sets||[]).filter(s=>s.done===true).map(s=>({...s,today:!!g.today})));
    const val=(r,k)=>recordNumber(r[k]);
    const fmt=n=>Number(n.toFixed(2)).toString();
    const available=new Set(fieldList.map(f=>f.key)),has=k=>available.has(k);
    const title=k=>{const l=(fieldList.find(f=>f.key===k)||{}).label||'';return /CONTACTES/i.test(l)?'contactes':/SEQÜÈNCIES/i.test(l)?'seqüències':/RESPIRACIONS/i.test(l)?'respiracions':/PASSOS/i.test(l)?'passos':/TIRADES/i.test(l)?'tirades':/PARELLES/i.test(l)?'parelles':'reps';};
    const suffix=k=>{const l=(fieldList.find(f=>f.key===k)||{}).label||'';return /DIRECCIÓ I CAMA/i.test(l)?'/direcció i cama':/DIRECCIÓ/i.test(l)?'/direcció':/CAMA/i.test(l)&&/\//.test(l)?'/cama':/COSTAT/i.test(l)&&/\//.test(l)?'/costat':/PEU/i.test(l)&&/\//.test(l)?'/peu':'';};
    const kgUnit=k=>{const l=(fieldList.find(f=>f.key===k)||{}).label||'';return /DISCOS/i.test(l)?'kg discos':/PER MANUELLA/i.test(l)?'kg/manuella':/PER MÀ|A LA MÀ/i.test(l)?'kg/mà':/LLAST/i.test(l)?'kg llast':'kg';};
    const display=(r,k)=>{const n=val(r,k);if(n===null)return '';let u=k==='weight'||k.startsWith('weight')?kgUnit(k):k==='assistanceKg'?'kg assist.':k==='seconds'?'s'+suffix(k):k==='timeMin'?'min':k==='durationSec'?'s':k==='distanceKm'?'km':k==='distanceM'?'m':/Cm$/.test(k)?'cm':k==='speedKmh'?'km/h':k==='watts'?'W':k==='paceSec'?(ex.machine==='Rower'?'s/500 m':'s/km'):k.startsWith('reps')?title(k)+suffix(k):k==='quality'?'/5':'';return fmt(n)+(u?' '+u:'');};
    const result=[];
    function best(label,key,context=[],options={}) {
      const source=options.rows||rows, low=!!options.low, valid=source.filter(r=>{const n=val(r,key);return n!==null&&(options.allowZero?n>=0:n>0)&&(!options.require||options.require(r));});
      if(!valid.length)return;
      const tie=context[0];valid.sort((a,b)=>(low?val(a,key)-val(b,key):val(b,key)-val(a,key))||(tie?(val(b,tie)??-1)-(val(a,tie)??-1):0)||Number(a.today)-Number(b.today));
      const r=valid[0];const parts=[display(r,key),...context.map(k=>display(r,k)).filter(Boolean)];
      if(options.extra)parts.push(...options.extra(r));
      result.push({label,value:parts.join(' · '),today:!!r.today});
    }
    function pair(w,r,prefix='') {
      if(has(w))best(prefix+'Més pes',w,has(r)?[r]:[],{allowZero:false});
      if(has(r))best(prefix+'Més '+title(r),r,has(w)?[w]:[]);
    }
    if(ex.reaction){
      const rr=rows.map(r=>{const dirs=['Left','Right','Front','Back'];const sum=k=>dirs.reduce((n,d)=>n+(val(r,k+d)||0),0);return {...r,cues:sum('cues'),correct:sum('correct'),onTime:sum('onTime')};}).filter(r=>r.cues>0&&r.correct<=r.cues&&r.onTime<=r.correct);
      for(const [key,label] of [['onTime','Més encerts a temps'],['correct','Més encerts']]){
        const r=rr.slice().sort((a,b)=>b[key]/b.cues-a[key]/a.cues||b[key]-a[key]||Number(a.today)-Number(b.today))[0];if(r)result.push({label,value:r[key]+'/'+r.cues+(val(r,'targetDistanceM')!==null?' · '+fmt(val(r,'targetDistanceM'))+' m':''),today:r.today});
      }return result;
    }
    if(ex.intervals){
      const hard=rows.filter(r=>r.intervalType==='Hard').map(r=>({...r,speedKmh:speed(r,ex)}));
      best('Tram fort més ràpid','speedKmh',['distanceKm','durationSec'],{rows:hard});
      best('Més distància · tram fort','distanceKm',['durationSec'],{rows:hard});
      const totals=candidates.flatMap(g=>{
        const ss=(g.sets||[]).filter(s=>s.done===true),expected=Array.isArray(g.intervals)?g.intervals.length:ex.intervals.length;
        if(!expected||ss.length!==expected||ss.some(s=>val(s,'distanceKm')===null||!(val(s,'durationSec')>0)))return [];
        return [{distanceKm:ss.reduce((n,s)=>n+val(s,'distanceKm'),0),timeMin:ss.reduce((n,s)=>n+val(s,'durationSec'),0)/60,today:!!g.today}];
      });
      best('Més km · sessió completa','distanceKm',['timeMin'],{rows:totals});
      if(!result.length){best('Més distància · interval','distanceKm',['durationSec']);}
      return result;
    }
    if(has('weightRowKg')||has('weightFacePullKg')){pair('weightRowKg','repsRow','Rem · ');pair('weightFacePullKg','repsFacePull','Face pull · ');return result;}
    const rep=has('repsDone'),weight=has('weight'),assist=has('assistanceKg');
    const distance=['distanceKm','distanceM','distanceCm'].find(has),time=['timeMin','seconds'].find(has);
    const context=[...(rep?['repsDone']:[]),...(distance?[distance]:[]),...(time?[time]:[])];
    if(weight)best('Més pes','weight',context);
    if(rep)best('Més '+title('repsDone'),'repsDone',[...(weight?['weight']:[]),...(assist?['assistanceKg']:[]),...(has('heightCm')?['heightCm']:[]),...(distance?[distance]:[]),...(time?[time]:[])],{extra:r=>weight&&val(r,'weight')===null&&!assist?['kg no anotats']:[]});
    if(assist)best('Menys assistència','assistanceKg',rep?['repsDone']:[],{allowZero:true,low:true,require:r=>val(r,'repsDone')>0});
    if(distance)best('Més distància',distance,[...(time?[time]:[]),...(weight?['weight']:[]),...(rep&&!time?['repsDone']:[])]);
    if(time)best('Més temps',time,[...(distance?[distance]:[]),...(weight?['weight']:[]),...(rep&&!weight&&!distance?['repsDone']:[])]);
    if(distance==='distanceKm'&&time){
      const speeds=rows.filter(r=>val(r,distance)>0&&val(r,time)>0).map(r=>({...r,speedKmh:val(r,distance)*3600/(val(r,time)*(time==='timeMin'?60:1))}));
      best('Millor velocitat mitjana','speedKmh',[distance,time],{rows:speeds});
    }else if(has('speedKmh'))best('Millor velocitat mitjana','speedKmh',distance?[distance]:[]);
    if(has('heightCm'))best('Més alçada','heightCm',[...(rep?['repsDone']:[]),...(has('dropHeightCm')?['dropHeightCm']:[])],{extra:r=>has('dropHeightCm')&&val(r,'dropHeightCm')!==null?['caiguda registrada']:[]});
    for(const [k,l] of [['jump1Cm','Més distància · salt 1'],['jump2Cm','Més distància · salt 2']])if(has(k))best(l,k,rep?['repsDone']:[]);
    if(has('watts'))best('Més potència registrada','watts',[...(distance?[distance]:[]),...(time?[time]:[])]);
    if(has('paceSec')&&distance!=='distanceKm')best('Millor ritme','paceSec',[],{low:true});
    if(!result.length&&has('quality'))best('Millor qualitat','quality',[],{});
    // Box/drop heights are equipment settings, not performance records; no pain/cadence targets.
    return result;
  }

  return {fields,speed,summary,reactionSummary,summaryHTML,recordName,exerciseRecords};
})();
