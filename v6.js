/* Trials V6: pure tracking helpers, shared by live sessions and history. */
const V6 = (() => {
  const field = (key,label,unit='',step='1',max) => ({key,label,unit,step,max});

  // Field lists reviewed against the prescription and equipment, not inferred from the exercise category.
  const metrics = {"reps":["repsDone","REPS",""],"breaths":["repsDone","RESPIRACIONS",""],"contacts":["repsDone","CONTACTES",""],"pairs":["repsDone","PARELLES DE SALTS",""],"pulls":["repsDone","TIRADES",""],"load":["weight","CÀRREGA (kg)","kg","0.5"],"db":["weight","KG PER MANUELLA","kg","0.5"],"cable":["weight","KG SI POLITJA","kg","0.5"],"assist":["assistanceKg","ASSISTÈNCIA MÀQUINA (kg)","kg","0.5"],"time":["seconds","TEMPS (s)","s","0.5"],"timeMin":["timeMin","TEMPS (min)","min","0.5"],"distanceKm":["distanceKm","DISTÀNCIA (km)","km","0.01"],"route":["distanceM","DISTÀNCIA (m)","m","0.5"],"routeSide":["distanceM","METRES / COSTAT","m","0.5"],"height":["heightCm","ALÇADA SALT (cm, si mesures)","cm","0.5"],"box":["boxHeightCm","ALÇADA CAIXA (cm)","cm","0.5"],"distance":["distanceCm","DISTÀNCIA SALT (cm, si mesures)","cm","0.5"],"drop":["dropHeightCm","ALÇADA CAIGUDA (cm)","cm","0.5"],"jump1":["jump1Cm","SALT 1 (cm, si mesures)","cm","0.5"],"jump2":["jump2Cm","SALT 2 (cm, si mesures)","cm","0.5"],"effort":["rpe","ESFORÇ /10","","0.5",10],"quality":["quality","QUALITAT /5","","1",5],"watts":["watts","POTÈNCIA (W)","W"],"rpm":["cadence","CADÈNCIA (rpm)","rpm"],"weightRow":["weightRowKg","REM (kg)","kg","0.5"],"weightFace":["weightFacePullKg","FACE PULL (kg)","kg","0.5"],"repsRow":["repsRow","REPS REM",""],"repsFace":["repsFacePull","REPS FACE PULL",""]};
  Object.assign(metrics,{ballast:["weight","LLAST AFEGIT (kg, opcional)","kg","0.5"],optionalLoad:["weight","CÀRREGA OPCIONAL (kg)","kg","0.5"],complexLoad:["weight","KG BARRA TOTAL / KG PER MANUELLA","kg","0.5"],complexReps:["repsDone","SEQÜÈNCIES COMPLETES",""],deadliftReps:["repsDone","REPS DEADLIFT",""],bandLoad:["weight","KG SI POLITJA (no banda)","kg","0.5"]});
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
  "hamstring slide": "reps effort",
  "nordic hamstring": "reps effort",
  "hamstring curl fitball": "reps effort",
  "single-leg calf raise": "reps side effort",
  "explosive lateral lunge": "reps side effort",
  "band face pull": "reps effort",
  "crocodile breathing": "breaths",
  "squat iso push": "time",
  "wall sit": "time effort",
  "jump rope": "time",
  "iso single leg calf raise hold": "time side",
  "box pigeon stretch": "time side",
  "side plank": "time side",
  "pogo jumps": "contacts",
  "pogos reactius": "contacts",
  "back squat": "load reps effort",
  "seated soleus calf raise": "load reps effort",
  "deadlift → hang clean → front squat → push press": "complexLoad complexReps effort",
  "weighted dips": "ballast reps effort",
  "ez-bar curl → overhead press": "load complexReps effort",
  "goblet squat": "load reps effort",
  "cable row": "load reps effort",
  "lat pulldown": "load reps effort",
  "seated cable row": "load reps effort",
  "seated soleus raise": "load reps effort",
  "barbell hip thrust": "load reps effort",
  "weighted sissy squat": "load reps effort",
  "man maker": "db complexReps effort",
  "db hammer curl → arnold press": "db complexReps effort",
  "db renegade row → push-up": "db complexReps effort",
  "db hammer curl → push press": "db complexReps effort",
  "db bench press": "db reps effort",
  "db hammer curl": "db reps effort",
  "db shoulder press": "db reps effort",
  "press de pit amb manuelles": "db reps effort",
  "db pull over": "db reps effort",
  "db push press": "db reps effort",
  "landmine squat → rotational press": "load reps side effort",
  "landmine clean → rotational press": "load reps side effort",
  "landmine thruster → rotation": "load reps side effort",
  "leg extension unilateral": "load reps side effort",
  "side plank + row": "bandLoad reps side effort",
  "barbell step ups": "load reps side effort",
  "kb curtsy lunge": "load reps side effort",
  "deadbug con peso isométrico": "load reps side effort",
  "medicine ball russian twist": "load reps side effort",
  "medicine ball rainbow slam split stance": "load reps side effort",
  "bulgarian split squat": "db reps side effort",
  "single-arm db snatch → overhead reverse lunge": "db reps side effort",
  "single-leg rdl → reverse lunge → knee drive": "db reps side effort",
  "lateral lunge carregat": "db reps side effort",
  "heavy step-up → knee drive": "db reps side effort",
  "single db clean → reverse lunge → push press": "db reps side effort",
  "half-kneeling db shoulder press": "db reps side effort",
  "staggered rdl 1db contralateral": "db reps side effort",
  "db drop split squat": "db reps side effort",
  "single arm bench row": "db reps side effort",
  "single arm db bench press": "db reps side effort",
  "alternating db hammer curl": "db reps side effort",
  "step-up → knee drive": "optionalLoad reps side effort",
  "pallof press": "cable reps side effort",
  "pallof press estàtic": "cable reps side effort",
  "press pallof con desplazamiento lateral": "cable reps side effort",
  "close grip pull up": "reps ballast assist effort",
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
  "heavy farmer carry": "db route effort",
  "heavy front-rack carry": "db route effort",
  "farmer carry": "db route effort",
  "suitcase carry pesat": "load routeSide effort",
  "reverse sled drag": "load route effort",
  "heavy sled push": "load route effort",
  "heavy sled push/drag continuous": "load route timeMin effort",
  "heavy cable/sled rope pull": "load pulls effort",
  "plate ground-to-overhead → overhead hold": "load reps time effort",
  "trap bar deadlift → farmer carry": "load deadliftReps route effort",
  "cable row → face pull": "weightRow repsRow weightFace repsFace effort",
  "bike steady": "timeMin distanceKm watts rpm effort",
  "bàsquet": "timeMin effort",
  "step-down lent": "reps side quality",
  "tibialis raise": "reps effort",
  "weighted pull-up": "ballast reps effort",
  "db incline bench": "db reps effort",
  "chest-supported row": "load reps effort",
  "half-kneeling landmine press": "load reps side effort",
  "bike z2": "timeMin distanceKm watts rpm effort",
  "copenhagen plank": "time side",
  "lateral step-down": "reps side quality",
  "single-leg rdl": "load reps side effort",
  "standing calf raise unilateral": "optionalLoad reps side effort",
  "med-ball slam": "load reps effort",
  "chin-up": "reps ballast assist effort",
  "landmine rotational press": "load reps side effort",
  "suitcase carry": "load routeSide effort",
  "bike / rower intervals": "timeMin distanceKm effort",
  "pogos": "contacts",
  "snap-down": "reps quality",
  "countermovement jump": "reps height quality",
  "lateral bound + stick": "reps side distance quality",
  "med-ball chest throw": "load reps effort",
  "explosive push-up": "reps quality",
  "pull-up": "reps ballast assist effort",
  "run / walk": "timeMin distanceKm effort",
  "step-up + knee drive": "optionalLoad reps side effort",
  "acceleration → brake": "reps route quality",
  "lateral shuffle → stick": "reps side route quality",
  "trap-bar deadlift": "load reps effort",
  "dips": "reps ballast assist effort",
  "pull-ups": "reps ballast assist effort",
  "airbike / bike intervals": "timeMin distanceKm effort"
};
  function auditedFields(ex) {
    const codes = audited[String(ex.name||'').trim().toLowerCase()];
    if (!codes || typeof codes!=='string') return null;
    const tokens=codes.split(' ');
    const side=tokens.includes('side'), foot=tokens.includes('foot'), direction=tokens.includes('direction');
    return tokens.filter(key=>!['side','foot','direction'].includes(key)).map(key=>{
      const [k,base,unit,step,max]=metrics[key];
      const perLimb= /\/\s*cama/i.test(ex.reps||'') || /single.leg|step.up|step.down|split squat|leg extension|staggered rdl|curtsy lunge|frontissa a una cama/i.test(ex.name||'') ? ' / CAMA' : ' / COSTAT';
      let label=base;
      if(k==='repsDone')label+=direction?' / DIRECCIÓ I CAMA':foot?' / PEU':side?perLimb:'';
      if(k==='seconds' && (side || /\/\s*(cama|costat)/i.test(ex.reps||'')))label+=perLimb;
      if(k==='seconds' && ex.name==='Plate Ground-to-Overhead → Overhead Hold')label='TEMPS SOSTINGUT FINAL (s)';
      if(k==='weight' && /farmer carry|front-rack carry/i.test(ex.name||'') && key==='db')label='KG PER MÀ';
      if(k==='weight' && /suitcase carry/i.test(ex.name||''))label='KG A LA MÀ';
      return field(k,label,unit,step,max);
    });
  }
  function fields(ex) {
    if (ex.intervals) return [field('distanceKm','DISTÀNCIA (km)','km','0.001'),field('speedKmh','VELOCITAT MITJANA (km/h)','km/h','0.1'),...(['Rower','Treadmill'].includes(ex.machine)?[field('paceSec',ex.machine==='Rower'?'RITME (s/500 m)':'RITME (s/km)',ex.machine==='Rower'?'s/500m':'s/km')]:[]),...(ex.machine==='Treadmill'?[]:[field('watts','POTÈNCIA (W)','W')]),field('cadence',ex.machine==='Rower'?'PALEJADES/min':ex.machine==='Treadmill'?'PASSOS/min':'CADÈNCIA (rpm)',ex.machine==='Rower'||ex.machine==='Treadmill'?'spm':'rpm'),field('rpe','ESFORÇ /10','','0.5',10)];
    if (ex.reaction) return ['Left','Right','Front','Back'].flatMap(d=>[field('cues'+d,d+' cues'),field('correct'+d,d+' correct'),field('onTime'+d,d+' on time')]);
    const reviewed=auditedFields(ex); if(reviewed) return reviewed;
    if (ex.track) return ex.track.map(([k,l,u])=>field(k,l,u,'0.5')).concat([field('repsDone','REPS'),field('rpe','RPE','','0.5',10),field('pain','KNEE PAIN','','1',10),field('quality','QUALITY /5','','1',5)]);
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
  return {fields,speed,summary,reactionSummary,summaryHTML};
})();
