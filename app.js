(function () {
  "use strict";

  // Keep the workout at a stable scale while scrolling and editing sets.
  for(const event of ['gesturestart','gesturechange']){
    document.addEventListener(event,e=>e.preventDefault(),{passive:false});
  }
  document.addEventListener('touchmove',e=>{
    if(e.touches.length>1 && e.cancelable)e.preventDefault();
  },{passive:false});

  const KEY = {
    selected: "oat5.selected",
    active: "oat5.active",
    history: "oat5.history",
    knee: "oat5.knee",
    plans: "oat5.customPlans",
    readiness: "oat5.readiness",
    goals: "oat5.goals",
    tests: "oat5.tests",
    blockWeek: "oat5.blockWeek",
    weeklyReviews: "oat5.weeklyReviews",
    scheduled: "oat5.scheduled",
    importedOfficial: "oat5.importedOfficial",
    oct3VideoImported: "oat5.oct3VideoImportedV1"
  };
  const $ = function (id) { return document.getElementById(id); };
  const E = {
    dayGrid: $("day-grid"), selectedNum: $("selected-num"), selectedTitle: $("selected-title"), selectedSubtitle: $("selected-subtitle"),
    start: $("start-session"), viewSelected: $("view-selected-plan"), basePlanDetail: $("base-plan-detail"),
    workoutNum: $("workout-num"), workoutTitle: $("workout-title"), elapsed: $("elapsed-time"), progress: $("progress-fill"),
    workoutContent: $("workout-content"), finishCard: $("finish-card"), finish: $("finish-session"), cancelSession: $("cancel-session"),
    restDock: $("rest-dock"), restTime: $("rest-time"), restPause: $("rest-pause"), restClose: $("rest-close"),
    calPrev: $("calendar-prev"), calNext: $("calendar-next"), calTitle: $("calendar-title"), calGrid: $("calendar-grid"),
    calDayTitle: $("calendar-day-title"), calDayCount: $("calendar-day-count"), calSessions: $("calendar-sessions"),
    sessionEditor: $("session-editor"), editorSessionTitle: $("editor-session-title"), editorClose: $("editor-close"),
    editDate: $("edit-date"), editDuration: $("edit-duration"), editSets: $("edit-sets"),
    editSessionDetails: $("edit-session-details"), editNewExerciseName: $("edit-new-exercise-name"),
    editNewExerciseBlock: $("edit-new-exercise-block"), editNewExerciseSets: $("edit-new-exercise-sets"), editAddExercise: $("edit-add-exercise"),
    deleteSession: $("delete-session"), saveSessionEdit: $("save-session-edit"),
    newPlan: $("new-plan"), customPlanList: $("custom-plan-list"), planEditor: $("plan-editor"), planEditorKicker: $("plan-editor-kicker"),
    planEditorTitle: $("plan-editor-title"), planEditorClose: $("plan-editor-close"), planName: $("plan-name"), planFocus: $("plan-focus"),
    planContent: $("plan-content"), planNotes: $("plan-notes"), savePlan: $("save-plan"), deletePlan: $("delete-plan"),
    pain: $("pain"), stiff: $("stiff"), confidence: $("confidence"), painLabel: $("pain-label"), stiffLabel: $("stiff-label"),
    confidenceLabel: $("confidence-label"), kneeNote: $("knee-note"), saveKnee: $("save-knee"),
    metricSessions: $("metric-sessions"), metricMinutes: $("metric-minutes"), metricSets: $("metric-sets"), metricPain: $("metric-pain"),
    statExercise: $("stat-exercise"), statMetric: $("stat-metric"), statSummary: $("stat-summary"), statChart: $("stat-chart"), statEmpty: $("stat-empty"),
    athleteScorecard: $("athlete-scorecard"), blockWeekPill: $("block-week-pill"), blockWeekLabel: $("block-week-label"), blockWeekNote: $("block-week-note"),
    blockWeekPrev: $("block-week-prev"), blockWeekNext: $("block-week-next"),
    readinessCard: $("readiness-card"), readinessClose: $("readiness-close"), readyEnergy: $("ready-energy"), readySleep: $("ready-sleep"),
    readyPain: $("ready-pain"), readyStiff: $("ready-stiff"), readyConfidence: $("ready-confidence"),
    readyEnergyLabel: $("ready-energy-label"), readySleepLabel: $("ready-sleep-label"), readyPainLabel: $("ready-pain-label"),
    readyStiffLabel: $("ready-stiff-label"), readyConfidenceLabel: $("ready-confidence-label"), skipReadiness: $("skip-readiness"), confirmReadiness: $("confirm-readiness"),
    weeklySummary: $("weekly-summary"), prFeed: $("pr-feed"),
    newGoal: $("new-goal"), goalList: $("goal-list"), goalEditor: $("goal-editor"), goalExercise: $("goal-exercise"), goalMetric: $("goal-metric"),
    goalTarget: $("goal-target"), goalDirection: $("goal-direction"), goalCancel: $("goal-cancel"), goalSave: $("goal-save"),
    testType: $("test-type"), testValue: $("test-value"), saveTest: $("save-test"), testSummary: $("test-summary"),
    sessionPaceLabel: $("session-pace-label"),
    tempoDock: $("tempo-dock"), tempoPhase: $("tempo-phase"), tempoCount: $("tempo-count"), tempoStart: $("tempo-start"), tempoStop: $("tempo-stop"),
    weeklyReviewWeek: $("weekly-review-week"), weeklyKneePain: $("weekly-knee-pain"), weeklyKneeStiff: $("weekly-knee-stiff"),
    weeklyConfidence: $("weekly-confidence"), weeklyFatigue: $("weekly-fatigue"), weeklyNotes: $("weekly-notes"),
    saveWeeklyReview: $("save-weekly-review"), copyWeeklySummary: $("copy-weekly-summary"), weeklyReviewHistory: $("weekly-review-history"),
    exportData: $("export-data"), history: $("history")
  };

  var memoryStore = {};
  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      return Object.prototype.hasOwnProperty.call(memoryStore, key) ? JSON.parse(memoryStore[key]) : fallback;
    }
  }
  function write(key, value) {
    var encoded = JSON.stringify(value);
    try { localStorage.setItem(key, encoded); }
    catch (err) { memoryStore[key] = encoded; }
  }
  function remove(key) {
    try { localStorage.removeItem(key); }
    catch (err) { delete memoryStore[key]; }
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function getDay(id) {
    if(active && active.dayId===id && active.planSnapshot) return active.planSnapshot; return ROUTINE_CATALOG.find(d=>d.id===id) || DAYS[0]; }
  function formatTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  }
  function uid() {
    return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "oa-" + Date.now() + "-" + Math.random().toString(36).slice(2);
  }
  function dateKey(ts) {
    var d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function parseDateInput(value) {
    var parts = String(value).split("-").map(Number);
    if (parts.length !== 3 || parts.some(function (x) { return !Number.isFinite(x); })) return Date.now();
    return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0).getTime();
  }
  function formatDayLong(key) {
    return new Date(parseDateInput(key)).toLocaleDateString("ca-ES", { weekday: "long", day: "numeric", month: "long" });
  }

  function trackingFor(ex) {
    var custom=V6.fields(ex); if(custom) return custom;
    var n = ex.name.toLowerCase();
    if (n.indexOf("countermovement jump") >= 0) return [
      { key: "heightCm", label: "CM", unit: "cm", step: "0.5" },
      { key: "repsDone", label: "REPS", unit: "reps", step: "1" }
    ];
    if (n.indexOf("lateral bound") >= 0) return [
      { key: "distanceCm", label: "CM", unit: "cm", step: "1" },
      { key: "repsDone", label: "REPS", unit: "reps", step: "1" }
    ];
    if (n.indexOf("run / walk") >= 0 || n.indexOf("bike") >= 0 || n.indexOf("rower") >= 0 || n.indexOf("airbike") >= 0) return [
      { key: "distanceKm", label: "KM", unit: "km", step: "0.01" },
      { key: "timeMin", label: "MIN", unit: "min", step: "0.5" }
    ];
    if (n.indexOf("carry") >= 0 || n.indexOf("sled") >= 0) return [
      { key: "weight", label: "KG", unit: "kg", step: "0.5" },
      { key: "distanceM", label: "M", unit: "m", step: "1" }
    ];
    if (n.indexOf("copenhagen plank") >= 0) return [
      { key: "seconds", label: "SEC", unit: "s", step: "1" }
    ];
    if (n.indexOf("acceleration") >= 0 || n.indexOf("shuffle") >= 0) return [
      { key: "distanceM", label: "M", unit: "m", step: "0.5" },
      { key: "repsDone", label: "REPS", unit: "reps", step: "1" }
    ];
    if (n.indexOf("pogos") >= 0) return [
      { key: "repsDone", label: "CONTACTES", unit: "contactes", step: "1" }
    ];
    if (n.indexOf("snap-down") >= 0 || n.indexOf("explosive push-up") >= 0) return [
      { key: "repsDone", label: "REPS", unit: "reps", step: "1" }
    ];
    return [
      { key: "weight", label: "KG", unit: "kg", step: "0.5" },
      { key: "repsDone", label: "REPS", unit: "reps", step: "1" }
    ];
  }

  function findExerciseByName(name) {
    var libraryMatch = exerciseLibrary().find(function(ex) { return ex.name === name; });
    if (libraryMatch) return libraryMatch;
    for (var d = 0; d < DAYS.length; d++) {
      for (var i = 0; i < DAYS[d].exercises.length; i++) {
        if (DAYS[d].exercises[i].name === name) return DAYS[d].exercises[i];
      }
    }
    return null;
  }

  function metricOptionsFor(ex) {
    var fields = trackingFor(ex).map(function (f) {
      return { key: f.key, label: f.label, unit: f.unit };
    });
    if(ex.intervals) fields=fields.concat([
      {key:'totalDistance',label:'TOTAL DISTANCE',unit:'km'},{key:'hardDistance',label:'HARD DISTANCE',unit:'km'},{key:'chillDistance',label:'CHILL DISTANCE',unit:'km'},
      {key:'averageHardSpeed',label:'AVG HARD SPEED',unit:'km/h'},{key:'averageChillSpeed',label:'AVG CHILL SPEED',unit:'km/h'},
      {key:'averageHardPace',label:'AVG HARD PACE',unit:ex.machine==='Rower'?'s/500m':'s/km'},{key:'averageChillPace',label:'AVG CHILL PACE',unit:ex.machine==='Rower'?'s/500m':'s/km'},
      {key:'bestHardInterval',label:'BEST HARD SPEED',unit:'km/h'},{key:'worstHardInterval',label:'WORST HARD SPEED',unit:'km/h'},{key:'dropOff',label:'DROP-OFF',unit:'%'}]);
    var hasWeight = fields.some(function (f) { return f.key === "weight"; });
    var hasReps = fields.some(function (f) { return f.key === "repsDone"; });
    if (hasWeight && hasReps && !fields.some(f=>f.key==="assistanceKg") && !/weighted (pull-up|dips)/i.test(ex.name||"")) fields.push({ key: "volume", label: "CÀRREGA REGISTRADA × REPS", unit: "kg·rep" });
    return fields;
  }

  function numberOrNull(v) {
    if (v === "" || v == null) return null;
    var n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function metricValue(metricKey, sets) {
    var done = sets.filter(function (set) { return set.done; });
    if(done.some(s=>s.intervalType) && ["totalDistance","hardDistance","chillDistance","averageHardSpeed","averageChillSpeed","averageHardPace","averageChillPace","bestHardInterval","worstHardInterval","dropOff"].includes(metricKey)) return V6.summary(sets,{machine:(done.find(s=>s.machine)||{}).machine})[metricKey];
    if (!done.length) return null;
    if (metricKey === "volume") {
      var volume = done.reduce(function (sum, set) {
        var kg = numberOrNull(set.weight);
        var reps = numberOrNull(set.repsDone);
        return sum + ((kg != null && reps != null) ? kg * reps : 0);
      }, 0);
      return volume > 0 ? volume : null;
    }
    var vals = done.map(function (set) { return numberOrNull(set[metricKey]); }).filter(function (v) { return v != null; });
    if (!vals.length) return null;
    if (["weight","weightRowKg","weightFacePullKg","heightCm","distanceCm","seconds","jump1Cm","jump2Cm","boxHeightCm","dropHeightCm"].includes(metricKey)) return Math.max.apply(null, vals);
    if (["speedKmh","paceSec","watts","cadence","quality","pain","assistanceKg"].includes(metricKey)) return vals.reduce((n,v)=>n+v,0)/vals.length;
    if (metricKey === "rpe") return vals.reduce(function (a,b) { return a+b; }, 0) / vals.length;
    return vals.reduce(function (a,b) { return a+b; }, 0);
  }

  function formatMetricValue(value, unit) {
    if (value == null || !Number.isFinite(value)) return "—";
    var decimals = Math.abs(value - Math.round(value)) < 0.001 ? 0 : (Math.abs(value) < 10 ? 2 : 1);
    return value.toFixed(decimals) + (unit ? " " + unit : "");
  }

  function uniqueExerciseNames() {
    var seen = {};
    var names = [];
    ROUTINE_CATALOG.concat(MESO_DEC.days,MONTH3.days,typeof LEGACY_DAYS==="undefined"?[]:LEGACY_DAYS).forEach(function (d) {
      d.exercises.forEach(function (ex) {
        if (!seen[ex.name]) { seen[ex.name] = true; names.push(ex.name); }
      });
    });
    read(KEY.history, []).forEach(function(session){
      (session.details||[]).forEach(function(detail){
        if(detail.name && !seen[detail.name]) { seen[detail.name]=true; names.push(detail.name); }
      });
    });
    return names;
  }


  const ATHLETE_TESTS = [
    { key:"cmj", label:"CMJ", unit:"cm", direction:"high" },
    { key:"broad", label:"Broad jump", unit:"cm", direction:"high" },
    { key:"slhopL", label:"Single-leg hop L", unit:"cm", direction:"high" },
    { key:"slhopR", label:"Single-leg hop R", unit:"cm", direction:"high" },
    { key:"sprint10", label:"Sprint 10 m", unit:"s", direction:"low" },
    { key:"sprint20", label:"Sprint 20 m", unit:"s", direction:"low" },
    { key:"505", label:"5-0-5 COD", unit:"s", direction:"low" }
  ];

  function bestExerciseMetric(history, exerciseName, metricKey, since, until) {
    var vals = [];
    history.forEach(function (session) {
      if (since && session.finishedAt < since) return;
      if (until && session.finishedAt >= until) return;
      if (!session.details) return;
      var detail = session.details.find(function (d) { return d.name === exerciseName; });
      if (!detail) return;
      var value = metricValue(metricKey, detail.sets || []);
      if (value != null) vals.push(value);
    });
    return vals.length ? Math.max.apply(null, vals) : null;
  }

  function pctDelta(nowValue, prevValue) {
    if (nowValue == null || prevValue == null || prevValue === 0) return null;
    return ((nowValue - prevValue) / Math.abs(prevValue)) * 100;
  }

  function renderHomeIntelligence() {
    var history = read(KEY.history, []);
    var knee = read(KEY.knee, []);
    var nowTs = Date.now(), d28 = 28*86400000, d56 = 56*86400000;
    var force = bestExerciseMetric(history, "Trap-Bar Deadlift", "weight", nowTs-d28, nowTs);
    var forcePrev = bestExerciseMetric(history, "Trap-Bar Deadlift", "weight", nowTs-d56, nowTs-d28);
    var spring = bestExerciseMetric(history, "Countermovement Jump", "heightCm", nowTs-d28, nowTs);
    var springPrev = bestExerciseMetric(history, "Countermovement Jump", "heightCm", nowTs-d56, nowTs-d28);
    var engine = bestExerciseMetric(history, "Run / Walk", "distanceKm", nowTs-d28, nowTs);
    var enginePrev = bestExerciseMetric(history, "Run / Walk", "distanceKm", nowTs-d56, nowTs-d28);
    var latestKnee = knee.length ? knee[0] : null;
    function tile(label, value, delta, sub) {
      return '<div class="score-tile"><small>'+label+'</small><strong>'+value+'</strong><span>' +
        (delta == null ? sub : ((delta>=0?"+":"")+delta.toFixed(1)+"% vs 4 setm.")) + '</span></div>';
    }
    E.athleteScorecard.innerHTML =
      tile("FORÇA", force==null?"—":formatMetricValue(force,"kg"), pctDelta(force,forcePrev), "Trap bar") +
      tile("SPRING", spring==null?"—":formatMetricValue(spring,"cm"), pctDelta(spring,springPrev), "CMJ") +
      tile("ENGINE", engine==null?"—":formatMetricValue(engine,"km"), pctDelta(engine,enginePrev), "Run / Walk") +
      tile("KNEE", latestKnee ? latestKnee.pain+"/10" : "—", null, latestKnee ? "confiança "+latestKnee.confidence+"/5" : "sense check-in");
    renderBlockWeek();
  }

  function renderBlockWeek() {
    var week = Math.max(1, Math.min(8, Number(read(KEY.blockWeek,1)) || 1));
    E.blockWeekPill.textContent = "BLOC 1 · SETMANA "+week+"/8";
    E.blockWeekLabel.textContent = "SETMANA "+week+" / 8";
    var note = week===4 ? "DELOAD: baixa volum ~20–30% i mantén qualitat." :
      week===8 ? "RETEST: compara força, spring, motor i genoll." :
      week<=2 ? "Construeix base i qualitat." :
      week<=6 ? "Progressa una variable cada vegada." : "Consolida abans del següent bloc.";
    E.blockWeekNote.textContent = note;
  }

  function changeBlockWeek(delta) {
    var week = Math.max(1, Math.min(8, Number(read(KEY.blockWeek,1)) + delta));
    write(KEY.blockWeek, week); renderBlockWeek();
  }

  function openReadiness() {
    if (active) { show("workout"); return; }
    if(E.start.disabled&&!pendingScheduled)return;
    E.readinessCard.hidden = false;
    E.readinessCard.scrollIntoView({behavior:"instant",block:"start"});
  }
  function closeReadiness() { E.readinessCard.hidden = true; pendingScheduled=null; }
  function readinessPayload() {
    return { at:Date.now(), dayId:selectedId, energy:Number(E.readyEnergy.value), sleep:Number(E.readySleep.value),
      pain:Number(E.readyPain.value), stiffness:Number(E.readyStiff.value), confidence:Number(E.readyConfidence.value) };
  }

  function detectPRs(session, previousHistory) {
    var prs=[];
    if (!session.details) return prs;
    session.details.forEach(function(detail){
      var ex=findExerciseByName(detail.name); if(!ex) return;
      metricOptionsFor(ex).filter(function(m){return !["rpe","pain","quality","assistanceKg","boxHeightCm","dropHeightCm","paceSec","averageHardPace","averageChillPace","dropOff"].includes(m.key);}).forEach(function(metric){
        var current=metricValue(metric.key,detail.sets||[]); if(current==null) return;
        var previous=[];
        previousHistory.forEach(function(old){
          if(!old.details) return;
          var od=old.details.find(function(d){return d.name===detail.name;}); if(!od) return;
          var v=metricValue(metric.key,od.sets||[]); if(v!=null) previous.push(v);
        });
        if(previous.length && current>Math.max.apply(null,previous)){
          prs.push({exercise:detail.name,metric:metric.label,value:current,unit:metric.unit});
        }
      });
    });
    return prs;
  }

  function aggregateWindow(history, start, end) {
    var out={sessions:0,minutes:0,sets:0,volume:0,km:0};
    history.forEach(function(s){
      if(s.finishedAt<start||s.finishedAt>=end) return;
      out.sessions++; out.minutes+=(s.durationSec||0)/60; out.sets+=s.completedSets||0;
      (s.details||[]).forEach(function(d){
        out.volume += metricValue("volume",d.sets||[]) || 0;
        out.km += metricValue("distanceKm",d.sets||[]) || 0;
      });
    }); return out;
  }

  function renderWeekly(history) {
    var end=Date.now(), cur=aggregateWindow(history,end-7*86400000,end), prev=aggregateWindow(history,end-14*86400000,end-7*86400000);
    function item(label,key,unit){
      var c=cur[key],p=prev[key],delta=p?((c-p)/Math.abs(p))*100:null;
      return '<div class="weekly-item"><small>'+label+'</small><strong>'+ (key==="minutes"||key==="sets"||key==="sessions"?Math.round(c):c.toFixed(key==="km"?1:0)) +(unit||"")+'</strong><span>'+(delta==null?"sense comparativa":((delta>=0?"+":"")+delta.toFixed(0)+"% vs setmana anterior"))+'</span></div>';
    }
    E.weeklySummary.innerHTML=item("SESSIONS","sessions","")+item("MINUTS","minutes","")+item("SÈRIES","sets","")+item("KM","km"," km");
  }

  function renderPRs(history) {
    var rows=[];
    history.slice(0,20).forEach(function(s){(s.prs||[]).forEach(function(pr){rows.push({pr:pr,at:s.finishedAt});});});
    E.prFeed.innerHTML=rows.length?rows.slice(0,8).map(function(x){
      return '<div class="pr-row"><div><b>'+esc(x.pr.exercise)+'</b><small>'+new Date(x.at).toLocaleDateString("ca-ES",{day:"2-digit",month:"short"})+' · '+esc(x.pr.metric)+' '+formatMetricValue(x.pr.value,x.pr.unit)+'</small></div><span class="pr-badge">NEW PR</span></div>';
    }).join(""):'<div class="empty">Encara no hi ha PRs. El primer registre crea baseline; el següent ja pot batre rècord.</div>';
  }

  function currentGoalValue(goal, history) {
    var ex=findExerciseByName(goal.exercise); if(!ex) return null;
    var vals=[];
    history.forEach(function(s){if(!s.details)return;var d=s.details.find(function(x){return x.name===goal.exercise;});if(!d)return;var v=metricValue(goal.metric,d.sets||[]);if(v!=null)vals.push(v);});
    if(!vals.length)return null;
    return goal.direction==="low"?Math.min.apply(null,vals):Math.max.apply(null,vals);
  }
  function populateGoalMetrics() {
    var ex=findExerciseByName(E.goalExercise.value); if(!ex)return;
    E.goalMetric.innerHTML=metricOptionsFor(ex).filter(function(m){return m.key!=="rpe";}).map(function(m){return '<option value="'+m.key+'" data-unit="'+esc(m.unit)+'">'+esc(m.label)+(m.unit?" ("+esc(m.unit)+")":"")+'</option>';}).join("");
  }
  function renderGoals(history) {
    var goals=read(KEY.goals,[]).filter(g=>g.metric!=="rpe");
    E.goalList.innerHTML=goals.length?goals.map(function(g){
      var current=currentGoalValue(g,history), reached=current!=null&&(g.direction==="low"?current<=g.target:current>=g.target);
      var pct=current==null?0:(g.direction==="low"?(g.target/current)*100:(current/g.target)*100); pct=Math.max(0,Math.min(100,pct));
      var ex=findExerciseByName(g.exercise), metric=ex?metricOptionsFor(ex).find(function(m){return m.key===g.metric;}):null, unit=metric?metric.unit:"";
      return '<div class="goal-row"><div class="goal-top"><b>'+esc(g.exercise)+' · '+esc(metric?metric.label:g.metric)+'</b><strong>'+formatMetricValue(g.target,unit)+'</strong></div><div class="goal-progress"><i style="width:'+pct.toFixed(0)+'%"></i></div><small>'+(current==null?"sense dades":"actual "+formatMetricValue(current,unit))+(reached?" · OBJECTIU ASSOLIT":"")+'</small><button data-delete-goal="'+esc(g.id)+'">ESBORRAR</button></div>';
    }).join(""):'<div class="empty">Afegeix objectius mesurables per veure el progrés cap al target.</div>';
    Array.from(E.goalList.querySelectorAll("[data-delete-goal]")).forEach(function(btn){btn.addEventListener("click",function(){
      write(KEY.goals,read(KEY.goals,[]).filter(function(g){return g.id!==btn.getAttribute("data-delete-goal");}));renderGoals(history);
    });});
  }

  function renderTests() {
    var tests=read(KEY.tests,[]);
    E.testType.innerHTML=ATHLETE_TESTS.map(function(t){return '<option value="'+t.key+'">'+t.label+' ('+t.unit+')</option>';}).join("");
    var grouped={};tests.forEach(function(x){(grouped[x.type]||(grouped[x.type]=[])).push(x);});
    var rows=ATHLETE_TESTS.map(function(cfg){
      var arr=grouped[cfg.key]||[]; if(!arr.length)return "";
      var vals=arr.map(function(x){return x.value;}); var best=cfg.direction==="low"?Math.min.apply(null,vals):Math.max.apply(null,vals);
      var latest=arr.slice().sort(function(a,b){return b.at-a.at;})[0];
      return '<div class="test-row"><b>'+cfg.label+'</b><span>últim '+formatMetricValue(latest.value,cfg.unit)+'</span><strong>best '+formatMetricValue(best,cfg.unit)+'</strong></div>';
    }).filter(Boolean);
    E.testSummary.innerHTML=rows.length?rows.join(""):'<div class="empty">Sense tests encara. Guarda un baseline i repeteix-lo cada bloc.</div>';
  }


  function tempoFor(ex) {
    var n=ex.name.toLowerCase();
    if (n.indexOf("bike")>=0 || n.indexOf("rower")>=0 || n.indexOf("run / walk")>=0 || n.indexOf("carry")>=0 ||
        n.indexOf("sled")>=0 || n.indexOf("jump")>=0 || n.indexOf("pogos")>=0 || n.indexOf("bound")>=0 ||
        n.indexOf("throw")>=0 || n.indexOf("slam")>=0 || n.indexOf("acceleration")>=0 || n.indexOf("shuffle")>=0) return null;
    if (n.indexOf("plank")>=0) return null;
    return { down: n.indexOf("step-down")>=0 || n.indexOf("leg extension")>=0 || n.indexOf("nordic")>=0 || n.indexOf("rdl")>=0 ? 3 : 2, up:1 };
  }

  var tempoState={running:false,phase:"down",remaining:3,down:3,up:1,timer:null,audio:null};

  function tempoBeep(strong) {
    try {
      var AC=window.AudioContext||window.webkitAudioContext;
      if(!AC) return;
      if(!tempoState.audio) tempoState.audio=new AC();
      var ctx=tempoState.audio;
      if(ctx.state==="suspended") ctx.resume();
      var osc=ctx.createOscillator(), gain=ctx.createGain();
      osc.frequency.value=strong?760:520;
      gain.gain.setValueAtTime(.035,ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.06);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime+.065);
    } catch(e){}
  }

  function paintTempo() {
    E.tempoPhase.textContent=tempoState.phase==="down"?"BAIXA":"PUJA";
    E.tempoCount.textContent=String(tempoState.remaining);
    E.tempoStart.textContent=tempoState.running?"PAUSA":"START";
    E.tempoDock.classList.add("visible");
  }

  function tempoTick() {
    if(!tempoState.running) return;
    tempoState.remaining-=1;
    if(tempoState.remaining<=0){
      tempoState.phase=tempoState.phase==="down"?"up":"down";
      tempoState.remaining=tempoState.phase==="down"?tempoState.down:tempoState.up;
      tempoBeep(true);
      try{if(navigator.vibrate)navigator.vibrate(30);}catch(e){}
    } else tempoBeep(false);
    paintTempo();
  }

  function openTempo(down,up) {
    clearInterval(tempoState.timer);
    tempoState.down=down; tempoState.up=up; tempoState.phase="down"; tempoState.remaining=down; tempoState.running=true;
    paintTempo(); tempoBeep(true);
    tempoState.timer=setInterval(tempoTick,1000);
  }
  function toggleTempo() {
    tempoState.running=!tempoState.running;
    if(tempoState.running && !tempoState.timer) tempoState.timer=setInterval(tempoTick,1000);
    paintTempo();
  }
  function closeTempo() {
    tempoState.running=false; clearInterval(tempoState.timer); tempoState.timer=null; E.tempoDock.classList.remove("visible");
  }

  function mondayStart(ts) {
    var d=new Date(ts||Date.now()); d.setHours(0,0,0,0);
    var day=(d.getDay()+6)%7; d.setDate(d.getDate()-day); return d.getTime();
  }
  function weeklyWindow() {
    var start=mondayStart(Date.now()); return {start:start,end:start+7*86400000};
  }
  function weekLabel(start) {
    var a=new Date(start), b=new Date(start+6*86400000);
    return a.toLocaleDateString("ca-ES",{day:"2-digit",month:"short"})+" – "+b.toLocaleDateString("ca-ES",{day:"2-digit",month:"short"});
  }

  function renderWeeklyReview() {
    var w=weeklyWindow(), reviews=read(KEY.weeklyReviews,[]);
    E.weeklyReviewWeek.textContent=weekLabel(w.start);
    var current=reviews.find(function(r){return r.weekStart===w.start;});
    if(current){
      E.weeklyKneePain.value=current.kneePain; E.weeklyKneeStiff.value=current.kneeStiff;
      E.weeklyConfidence.value=current.confidence; E.weeklyFatigue.value=current.fatigue; E.weeklyNotes.value=current.notes||"";
    }
    E.weeklyReviewHistory.innerHTML=reviews.length?reviews.slice(0,6).map(function(r){
      return '<div class="weekly-review-row"><b>'+esc(weekLabel(r.weekStart))+'</b><span>dolor '+r.kneePain+'/10 · confiança '+r.confidence+'/5 · fatiga '+r.fatigue+'/5</span></div>';
    }).join(""):'';
  }

  function saveWeeklyReviewData() {
    var w=weeklyWindow(), reviews=read(KEY.weeklyReviews,[]);
    var item={weekStart:w.start,savedAt:Date.now(),kneePain:Number(E.weeklyKneePain.value||0),kneeStiff:Number(E.weeklyKneeStiff.value||0),
      confidence:Number(E.weeklyConfidence.value||0),fatigue:Number(E.weeklyFatigue.value||0),notes:E.weeklyNotes.value.trim()};
    var idx=reviews.findIndex(function(r){return r.weekStart===w.start;});
    if(idx>=0) reviews[idx]=item; else reviews.unshift(item);
    reviews.sort(function(a,b){return b.weekStart-a.weekStart;}); write(KEY.weeklyReviews,reviews.slice(0,52));
    renderWeeklyReview();
    E.saveWeeklyReview.textContent="GUARDAT ✓";
    setTimeout(function(){E.saveWeeklyReview.textContent="GUARDAR SETMANA";},1200);
  }

  function setDetailsText(detail) {
    var fields=editorTrackingFor(detail);
    var done=(detail.sets||[]).filter(function(set){return set.done;});
    if(!done.length) return "";
    var rows=done.map(function(set,idx){
      var vals=fields.map(function(field){
        var v=numberOrNull(set[field.key]); return v==null?null:field.label+" "+v+(field.unit?" "+field.unit:"");
      }).filter(Boolean);
      return "S"+(idx+1)+": "+(vals.length?vals.join(", "):"fet");
    });
    return detail.name+" — "+rows.join(" | ");
  }

  function buildWeeklySummaryText() {
    var w=weeklyWindow(), history=read(KEY.history,[]).filter(function(x){return x.finishedAt>=w.start&&x.finishedAt<w.end;});
    var reviews=read(KEY.weeklyReviews,[]), review=reviews.find(function(r){return r.weekStart===w.start;});
    var knees=read(KEY.knee,[]).filter(function(x){return x.at>=w.start&&x.at<w.end;});
    var lines=["OLYMPUS ATHLETE — WEEKLY REVIEW",weekLabel(w.start),"","SESSIONS: "+history.length];
    var mins=Math.round(history.reduce(function(a,x){return a+(x.durationSec||0);},0)/60);
    lines.push("TOTAL MIN: "+mins);
    history.slice().reverse().forEach(function(session){
      var day=getDay(session.dayId);
      lines.push("","["+new Date(session.finishedAt).toLocaleDateString("ca-ES",{weekday:"short",day:"2-digit",month:"2-digit"})+"] "+day.title+
        " — "+Math.round((session.durationSec||0)/60)+" min"+(session.recovered?" — SESSIÓ RECUPERADA (sense detall de sèries)":" — "+(session.completedSets||0)+" sèries"));
      if(session.readiness) lines.push("Readiness: energia "+session.readiness.energy+"/5, son "+session.readiness.sleep+"/5, dolor "+session.readiness.pain+"/10, rigidesa "+session.readiness.stiffness+"/3, confiança "+session.readiness.confidence+"/5");
      (session.details||[]).forEach(function(d){var t=setDetailsText(d);if(t)lines.push("• "+t);});
      (session.prs||[]).forEach(function(pr){lines.push("PR: "+pr.exercise+" — "+pr.metric+" "+formatMetricValue(pr.value,pr.unit));});
    });
    if(knees.length){
      lines.push("","CHECK-INS GENOLL:");
      knees.slice().reverse().forEach(function(k){lines.push("• dolor "+k.pain+"/10, rigidesa "+k.stiffness+"/3, confiança "+k.confidence+"/5"+(k.note?" — "+k.note:""));});
    }
    if(review){
      lines.push("","FEEDBACK SETMANAL:");
      lines.push("Dolor: "+review.kneePain+"/10 | Rigidesa/inflor: "+review.kneeStiff+"/3 | Confiança: "+review.confidence+"/5 | Fatiga: "+review.fatigue+"/5");
      if(review.notes) lines.push("Notes: "+review.notes);
    }
    lines.push("","Analitza la progressió de càrrega/rendiment, la resposta del genoll i si convé ajustar volum, intensitat o exercicis la setmana següent. No assumeixis que dolor o sorolls impliquen una lesió concreta.");
    return lines.join("\n");
  }

  function copyWeeklySummaryText() {
    var text=buildWeeklySummaryText();
    function ok(){E.copyWeeklySummary.textContent="COPIAT ✓";setTimeout(function(){E.copyWeeklySummary.textContent="COPIAR RESUM PER CHATGPT";},1500);}
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok).catch(function(){fallbackCopy(text);});
    else fallbackCopy(text);
    function fallbackCopy(value){
      var ta=document.createElement("textarea");ta.value=value;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
      try{document.execCommand("copy");ok();}catch(e){} document.body.removeChild(ta);
    }
  }

  function exportBackup() {
    var payload = {
      exportedAt: new Date().toISOString(),
      version: "olympus-trials-v6",
      app: "Olympus Athlete Trials", schemaVersion: 1,
      active: read(KEY.active,null),
      selected: read(KEY.selected,"day1"),
      history: read(KEY.history, []),
      knee: read(KEY.knee, []),
      readiness: read(KEY.readiness, []),
      plans: read(KEY.plans, []),
      goals: read(KEY.goals, []),
      tests: read(KEY.tests, []),
      weeklyReviews: read(KEY.weeklyReviews, []),
      scheduled: read(KEY.scheduled, []),
      blockWeek: read(KEY.blockWeek, 1)
    };
    var blob = new Blob([JSON.stringify(payload,null,2)], {type:"application/json"});
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "olympus-athlete-backup-" + dateKey(Date.now()) + ".json";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(url);},500);
    E.exportData.textContent="EXPORTAT ✓";
    $('import-status').textContent='JSON preparat amb '+payload.history.length+' sessions i totes les dades. Desa’l a Fitxers o Drive i importa’l a l’altre dispositiu.';
    setTimeout(function(){E.exportData.textContent="DESCARREGAR TOT EN JSON";},1500);
  }



  var selectedId = read(KEY.selected, "athletic-titan-1");
  if(!WEEKLY_PLANS.some(w=>w.days.some(d=>d.routineId===selectedId))){selectedId='athletic-titan-1';write(KEY.selected,selectedId);}
  var selectedWeek=(WEEKLY_PLANS.find(w=>w.days.some(d=>d.routineId===selectedId))||WEEKLY_PLANS[0]).id;
  function selectWeek(id,routineId,preview=false){const w=WEEKLY_PLANS.find(p=>p.id===id);if(!w)return;mode='FULL';selectedWeek=id;pendingScheduled=null;basePlanOpen=preview;E.readinessCard.hidden=true;selectedId=routineId&&w.days.some(d=>d.routineId===routineId)?routineId:(w.days.find(d=>d.routineId)||{}).routineId||'';if(selectedId)write(KEY.selected,selectedId);renderPlan();}
  var pendingScheduled = null;
  var active = read(KEY.active, null);
  var elapsedTick = null;
  var restTick = null;
  var basePlanOpen = false;

  var now = new Date();
  var calendarYear = now.getFullYear();
  var calendarMonth = now.getMonth();
  var selectedCalendarDate = dateKey(now.getTime());
  var editingSessionId = null;
  var editingSessionDraft = null;
  var expandedSessionId = null;

  var expandedPlanId = null;
  var editingPlanId = null;
  if(active && !active.planSnapshot) { active.planSnapshot=JSON.parse(JSON.stringify(LEGACY_DAYS.find(d=>d.id===active.dayId)||ROUTINE_CATALOG.find(d=>d.id===active.dayId)||LEGACY_DAYS[0])); write(KEY.active,active); }
  var selectedStatExercise = uniqueExerciseNames()[0] || "";
  var selectedStatMetric = "";

  const modes={
    FULL:'Sessió completa',
    LIGHT:'2 rondes de força, càrrega lleugera i cardio suau',
    'LOW IMPACT':'Sense salts ni llançaments. Cardio en bici',
    EXPRESS:'Primers blocs de força i 2 rondes. Mantens el cardio',
    'PRE-GAME':'Només activació abans de pista o cardio'
  };
  let mode='FULL';
  function sessionPlan(){
    if(pendingScheduled)return pendingScheduled.plan;
    const d=getDay(selectedId);
    if(active || d.source!=='athletic-new'||d.num==='5')return d;
    const plan=JSON.parse(JSON.stringify(d));
    plan.mode=mode;
    if(mode==='PRE-GAME'){
      const friday=getDay(d.id.slice(0,-1)+'5');
      plan.exercises=JSON.parse(JSON.stringify(friday.exercises));
      plan.title=friday.title; delete plan.core;
    }
    if(mode==='EXPRESS'){
      const keep=plan.exercises.some(e=>e.block==='CARDIO')?'AB':'ABC';
      plan.exercises=plan.exercises.filter(e=>e.block==='CARDIO'||keep.includes(e.code[0]));
    }
    plan.exercises=plan.exercises.map(e=>{
      if(mode==='LOW IMPACT'&&['box','stepjump','bound','pogo','throw','slam','air','rower'].includes(e.key))return e.alternative;
      if(['LIGHT','EXPRESS'].includes(mode))e.sets=Math.min(e.sets,2);
      if(mode==='LIGHT'&&!e.block.includes('ACTIVATION')){
        e.loadAdvice=e.block==='CARDIO'?'30 min a ritme fàcil.':'Redueix el pes i acaba amb marge. Prioritza el control.';
        e.cue=e.steps[0]+' '+e.loadAdvice;
      }
      return e;
    });
    if(mode!=='FULL')plan.subtitle=mode+' · '+modes[mode];
    return plan;
  }
  function showModes(day){
    const panel=$('session-modes');
    panel.hidden=!!active||!!pendingScheduled||day.source!=='athletic-new'||day.num==='5';
    if(panel.hidden){panel.innerHTML='';return;}
    panel.innerHTML=Object.keys(modes).map(m=>'<button class="secondary week-choice '+(mode===m?'selected-level':'')+'" data-mode="'+m+'" aria-pressed="'+(mode===m)+'">'+m+'</button>').join('');
    panel.querySelectorAll('button').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;renderPlan();});
  }
  function renderPlan() {


    const week=WEEKLY_PLANS.find(w=>w.id===selectedWeek)||WEEKLY_PLANS[0];
    const choices=week.days.map(s=>({slot:s,day:ROUTINE_CATALOG.find(d=>d.id===s.routineId)}));
    $('routine-levels').innerHTML=WEEKLY_PLANS.filter(w=>!w.archive).map(w=>'<button class="secondary week-choice '+(week.id===w.id?'selected-level':'')+'" data-week="'+esc(w.id)+'" '+(w.id.startsWith('week-level-')?'data-level="'+w.level+'" ':'')+'aria-pressed="'+(week.id===w.id)+'">'+esc((w.level?w.level+'/5 · ':'')+w.title)+(w.placeholder?' · PENDENT':'')+'</button>').join('');
    $('routine-levels').querySelectorAll('[data-week]').forEach(b=>b.onclick=()=>{selectWeek(b.dataset.week);$('choose-week').open=false;});
    $('weekly-summary-note').textContent=week.description;
    $('current-week').textContent=week.title;
    E.start.textContent=active?'REPREN SESSIÓ':'INICIAR SESSIÓ';
    E.dayGrid.innerHTML=choices.map(({slot,day},i)=>{
      const short=['Dl','Dt','Dc','Dj','Dv'][i]||String(i+1);
      if(!day)return '<button class="day-card" disabled>'+short+'</button>';
      const full=slot.label+' · '+day.title;
      return '<button class="day-card" aria-pressed="'+(day.id===selectedId)+'" aria-label="'+esc(full)+'" title="'+esc(full)+'" data-day="'+esc(day.id)+'">'+short+'</button>';
    }).join('');
    E.dayGrid.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>selectWeek(week.id,b.dataset.day));
    E.start.disabled=!pendingScheduled&&!choices.some(x=>x.day&&x.day.id===selectedId);E.viewSelected.disabled=E.start.disabled;

    var d = sessionPlan();
    showModes(d);
    E.selectedNum.textContent = E.start.disabled?"CAP RUTINA":(pendingScheduled?"PLANIFICAT":week.title+" · "+(choices.find(x=>x.day&&x.day.id===selectedId)?.slot.label||d.num));
    E.selectedTitle.textContent = E.start.disabled?"Escull una rutina":d.title;
    E.selectedSubtitle.textContent = E.start.disabled?"Aquest pla encara no té rutines disponibles.":d.subtitle;
    E.viewSelected.textContent = basePlanOpen ? "TANCAR PLA" : "VEURE PLA";
    renderBasePlanDetail();
    renderHomeIntelligence();
  }


  const ORIGINAL_PREP={
    day1:'2 rondes suaus: Ankle and Hip Mobility Flow (5/cama), Glute Bridge with feet on the wall (8), Scapular Push-Up (8). Abans dels salts practica 2–3 aterratges de baixa amplitud; fes aproximacions progressives abans de la força.',
    day2:'2 rondes suaus: Banded Good Morning (8), Bird Dog (6/costat), Band Row (10). Abans dels salts, 2–3 recepcions laterals fàcils; practica la frontissa i els complexes amb càrrega lleugera.',
    day3:'2 rondes suaus: Ankle and Hip Mobility Flow (5/cama), Single-leg Calf Raise (warm-up) (6/cama), Scapular Push-Up (8). Progressa amb pogos baixos i aterratges de poca amplitud abans de saltar; només impacte validat pel fisio.',
    day4:'2 rondes suaus: Lateral Lunge with Reach (5/costat), Bodyweight Step-Up to Balance (5/cama), Banded Good Morning (8). Progressa de passos controlats a frenades submàximes si el fisio ho ha validat; aproximacions abans del pes mort i dels complexes.'
  };
  function preparationHTML(day){
    if(day.core&&day.num==='5')return '<p class="cue">4 respiracions lentes i 2 rondes suaus. Mateix volum als dos costats. Fes bàsquet o cardio abans del core.</p>';
    if(day.source==='athletic-new'&&day.exercises.length<=3)return '<p class="cue">2 rondes suaus. Acaba aquí el registre de gimnàs i continua amb l’escalfament de pista o cardio. Mateixa dosi als dos costats.</p>';
    if(day.id?.startsWith('athletic-ares-'))return '<p class="cue">'+(['1','3'].includes(day.num)?'Fes 4 respiracions lentes. ':'')+'Comença pel costat que et limita i iguala pes i repeticions. Un sol registre. Fes 1–3 sèries d’aproximació abans de la força. Atura’t si hi ha dolor o inestabilitat.</p>';
    if(day.source==='athletic-new')return '<p class="cue">'+esc(day.mode||'FULL')+' · '+esc(modes[day.mode]||'')+' · Comença pel costat que et limita i iguala pes i repeticions. Un sol registre. '+(['1','3'].includes(day.num)?'Fes 4 respiracions lentes abans de començar. ':'')+'Salts només si el fisio els ha autoritzat. Si cal, tria LOW IMPACT.</p>'+ '<p class="cue">Abans del primer exercici pesat de cada patró, fes 1–3 sèries d’aproximació progressives sense fatigar-te. Abans de salts o llançaments, 2–3 repeticions tècniques suaus. Descansa prou per conservar la velocitat; no persegueixis rècords durant l’activació.</p>';
    return ORIGINAL_PREP[day.id]?'<div class="plan-block"><div class="plan-block-title">PREPARACIÓ PRÈVIA · suggerida</div><p class="cue">'+esc(ORIGINAL_PREP[day.id])+'</p></div>':'';
  }

  function coreHTML(day,live=false){
    if(!day.core)return '';
    return '<section class="plan-block mat-core"><div class="plan-block-title">FULL CORE · 15 MIN</div>'+
      '<p>'+(day.num==='5'?'Després de pista o cardio. ':'')+'3 rondes · 10 exercicis · 25 s de feina + 5 s de canvi. Només cal una estoreta.</p>'+
      (live?'<div id="mat-status"></div><button id="mat-toggle"></button>':'')+
      '<details><summary>Veure els 10 exercicis</summary><ol>'+day.core.map(([name,cue])=>'<li><b>'+esc(name)+'</b> · '+esc(cue)+'</li>').join('')+'</ol></details>'+
      '<p class="cue">Alterna els costats per igual. Si perds la postura, pausa o escurça la palanca. Atura’t si hi ha dolor. Si encara arrossegues fatiga, redueix les rondes.</p></section>';
  }
  function coreMs(){
    return Math.max(0,Math.min(900000,(active.coreBank||0)+(active.coreStart?Date.now()-active.coreStart:0)));
  }
  function paintCore(){
    const btn=$('mat-toggle');
    if(!btn||!active?.planSnapshot?.core)return;
    const t=Math.floor(coreMs()/1000),i=Math.floor(t/30),phase=t%30,rest=phase>=25;
    const list=active.planSnapshot.core, next=list[(i+1)%10];
    const phaseId=String(i*2+Number(rest));
    if(active.coreStart&&btn.dataset.phase!==phaseId)tempoBeep(!rest);
    btn.dataset.phase=phaseId;
    btn.disabled=t===900;
    btn.textContent=t===900?'COMPLETAT':active.coreStart?'PAUSA':t?'REPRÈN':'INICIA EL CORE';
    $('mat-status').innerHTML=t===900?'<h3>15:00 · Core completat</h3>':
      '<p>Ronda '+(1+Math.floor(i/10))+'/3 · '+(1+i%10)+'/10 · Queden '+formatTime(900-t)+'</p>'+
      '<strong>'+formatTime((rest?30:25)-phase)+'</strong><h3>'+esc(rest?(i===29?'Recupera':'Canvi · '+next[0]):list[i%10][0])+'</h3>'+
      '<p>'+esc(rest?(i===29?'Respira.':next[1]):list[i%10][1])+'</p><small>'+(i===29?'Últim interval':'Després · '+esc(next[0]))+'</small>';
  }
  function toggleCore(){
    if(active.coreStart){active.coreBank=coreMs();active.coreStart=null;}
    else {active.coreStart=Date.now(); delete $("mat-toggle").dataset.phase;}
    write(KEY.active,active);
    paintCore();
  }
  function renderBasePlanDetail() {
    E.basePlanDetail.hidden = !basePlanOpen || E.viewSelected.disabled;
    if (!basePlanOpen || E.viewSelected.disabled) return;
    var day = sessionPlan();
    var blocks = day.mesocycle ? Array.from(new Set(day.exercises.map(ex=>ex.block))) : ["GENOLL + CAMA", "MOTOR", "COS SENCER"];
    E.basePlanDetail.innerHTML = '<h3>' + esc(day.title) + '</h3>' + preparationHTML(day) + blocks.map(function (block) {
      var items = day.exercises.filter(function (ex) { return ex.block === block; });
      if (!items.length) return "";
      return '<div class="plan-block"><div class="plan-block-title">' + block + '</div>' +
        '<p>'+((day.source==='olympus-new'||day.source==='athletic-new')?(block==='CARDIO'?'Completa els 30 minuts de cardio.':block.includes('ACTIVATION')?'2 rondes suaus, sense fatiga.':items.length===2?'Alterna els dos exercicis. Respecta les pauses i repeteix la parella.':'Fes els tres exercicis de cada ronda, respecta les pauses i repeteix.'):day.source==='physio-month2'&&items.some(e=>e.roundsPending)?'Rondes provisionals: A1–A3 i rondes originals no visibles.':/^physio-month[12]$/.test(day.source)?'Rondes originals. Dosi i descans del fisio pendents de confirmar.':day.source==='month3'?'Completa les rondes en ordre; dosis orientatives.':day.mesocycle?'Segueix les rondes i el ritme del bloc.':'30 MIN · '+(block==='MOTOR'?'Intervals sense aturar la màquina':'NO REST BETWEEN EXERCISES en circuits; descans només al final de ronda. Plyo: qualitat i reset.'))+'</p>' + items.map(function (ex) {
          return '<div class="plan-exercise"><span>' + esc((ex.code||'')+' '+ex.name) + '</span><span>' + esc(ex.intervals ? "30 min · " + ex.sets + " intervals" : ex.sets + " × " + ex.reps) + '</span></div>'+(ex.loadAdvice?'<p class="cue">'+esc(ex.loadAdvice)+'</p>':'');
        }).join("") + '</div>';
    }).join("")+coreHTML(day);
  }

  function newSession(readiness) {
    if (active) { show("workout"); return; }
    if(E.start.disabled&&!pendingScheduled)return;
    var d = sessionPlan();
    if (readiness) {
      var readinessItems=read(KEY.readiness,[]); readinessItems.unshift(readiness); write(KEY.readiness,readinessItems.slice(0,100));
    }
    active = {
      planSnapshot: JSON.parse(JSON.stringify(d)), scheduledId:pendingScheduled && pendingScheduled.id, version:6, id: uid(), dayId: d.id, startedAt: Date.now(), readiness: readiness || null, restEnd: 0, restPaused: false, restRemaining: 0,
      sets: d.exercises.reduce(function (all, ex, exerciseIndex) {
        if(ex.optional) return all;
        for (var i = 0; i < ex.sets; i++) all.push({ exerciseIndex: exerciseIndex, setIndex: i, ...(ex.intervals?{...ex.intervals[i],machine:ex.machine}:{}), weight: "", repsDone: "", heightCm: "", distanceCm: "", distanceM: "", distanceKm: "", timeMin: "", seconds: "", done: false });
        return all;
      }, [])
    };
    pendingScheduled=null;closeReadiness();
    write(KEY.active, active);
    renderWorkout(); startElapsed(); show("workout");
  }

  function cancelActiveSession() {
    if (!active) return;
    if (E.cancelSession.dataset.confirm !== "1") {
      E.cancelSession.dataset.confirm = "1";
      E.cancelSession.textContent = "TOCA DE NOU PER DESCARTAR";
      setTimeout(function () {
        if (E.cancelSession && E.cancelSession.dataset.confirm === "1") {
          E.cancelSession.dataset.confirm = "0";
          E.cancelSession.textContent = "CANCEL·LAR I DESCARTAR";
        }
      }, 3500);
      return;
    }
    E.cancelSession.dataset.confirm = "0";
    E.cancelSession.textContent = "CANCEL·LAR I DESCARTAR";
    stopReaction();
    active = null;
    remove(KEY.active);
    clearInterval(elapsedTick);
    clearInterval(restTick);
    renderWorkout();
    show("plan");
  }

  function startElapsed() {
    clearInterval(elapsedTick);
    if (!active) return;
    function paint() {
      var sec = Math.max(0, (Date.now() - active.startedAt) / 1000);
      var min = sec / 60;
      E.elapsed.textContent = formatTime(sec);
      if(active.planSnapshot?.core)paintCore();
      if (E.sessionPaceLabel) {
        if (active.planSnapshot && active.planSnapshot.mesocycle) E.sessionPaceLabel.textContent = active.planSnapshot.source==="month3" ? (active.planSnapshot.proposed ? "MES 3 · proposta sense salts" : "MES 3 · rondes originals · dosi orientativa") : "Segueix els blocs i adapta segons les sensacions.";
        else if (min < 30) E.sessionPaceLabel.textContent = "CAMES / PLYO · 0–30 min";
        else if (min < 60) E.sessionPaceLabel.textContent = "CARDIO · 30–60 min";
        else if (min < 90) E.sessionPaceLabel.textContent = "FULL BODY · 60–90 min";
        else E.sessionPaceLabel.textContent = "OVER 90' · acaba el bloc actual i retalla accessoris";
      }
    }
    paint();
    elapsedTick = setInterval(paint, 1000);
  }


  function exerciseCategory(ex) {
    if(ex.category)return ex.category;
    var n=ex.name.toLowerCase();
    if(ex.intervals || ex.block==='MOTOR')return 'Cardio';
    if(ex.reaction || /cmj|jump|hop|bound|pogo|landing|acceleration|shuffle|snap-down|brake|med.ball.*throw/.test(n))return 'Plyo i agilitat';
    if(/carry|plank|pallof/.test(n) && !/deadlift/.test(n))return 'Core i carries';
    if(ex.block==='GENOLL + CAMA' || (!/→/.test(n) && /squat|lunge|deadlift|step.up|leg extension|hamstring|soleus|calf|tibialis|sled/.test(n)))return 'Cames';
    if(/→/.test(n) && !/squat|lunge|clean|snatch|deadlift|thruster|ground.to.overhead/.test(n))return 'Tren superior · complexes';
    if(/→|man maker|devil press|thruster|ground.to.overhead/.test(n))return 'Full body';
    if(/row|pull|chin.up|curl|face pull/.test(n))return 'Tren superior · tracció';
    if(/press|dip|push|bench/.test(n))return 'Tren superior · empenta';
    return 'Full body';
  }
  function exercisePattern(ex) {
    var n=ex.name.toLowerCase(),cat=exerciseCategory(ex);
    if(cat==='Cardio')return 'Cardio';
    if(cat==='Plyo i agilitat')return /lateral|skater|shuffle/.test(n)?'Lateral':/brake|acceleration/.test(n)?'Frenada':ex.reaction?'Reacció':'Salt vertical / horitzontal';
    if(cat==='Cames')return /rdl|hamstring|nordic|deadlift/.test(n)?'Cadena posterior':/soleus|calf/.test(n)?'Turmell':/\blateral\b/.test(n)?'Lateral':'Squat / lunge';
    if(cat==='Full body')return /clean|snatch/.test(n)?'Clean / snatch + press':'Complex força-resistència';
    return cat;
  }
  function exerciseLibrary() {
    var entries=new Map();
    ROUTINE_CATALOG.concat(typeof LEGACY_DAYS==='undefined'?[]:LEGACY_DAYS,MESO_DEC.days,MONTH3.days).forEach(function(day){day.exercises.forEach(function(ex){
      var key=ex.name.toLowerCase().replace(/[^a-z0-9]/g,'');
      if(!entries.has(key))entries.set(key,{...ex,category:exerciseCategory(ex),pattern:exercisePattern(ex)});
    });});
    return Array.from(entries.values()).sort(function(a,b){return a.name.localeCompare(b.name);});
  }
  var replacementIndex=null;
  function openLibrary(index) {
    replacementIndex=index==null?null:index;
    $('library-search').value='';$('library-category').value='';$('library-equipment').value='';
    show('library');renderLibrary();
  }
  function replacementExercise(original,candidate) {
    var next=JSON.parse(JSON.stringify(candidate));
    next.optional=false;next.block=original.block;next.group=original.group;next.format=original.format;next.code=original.code;
    next.roundRest=original.roundRest;next.rest=original.rest;
    if(original.intervals){next.intervals=JSON.parse(JSON.stringify(original.intervals));next.sets=original.sets;next.reps=original.reps;}
    else if(!candidate.reaction && exerciseCategory(candidate)!=='Plyo i agilitat')next.sets=original.sets;
    if(original.key)next.sets=original.sets;
    return next;
  }
  function replaceExercise(index,candidate) {
    if(!active || reactionRunning)return;
    var day=getDay(active.dayId),original=day.exercises[index];
    if(!original || Boolean(original.intervals)!==Boolean(candidate.intervals))return;
    var oldSets=active.sets.filter(function(s){return s.exerciseIndex===index;});
    var recorded=oldSets.filter(function(s){return s.done || Object.keys(s).some(function(k){return !['exerciseIndex','setIndex','done','intervalType','round','durationSec','machine'].includes(k) && s[k]!=='' && s[k]!=null;});});
    if(recorded.length){active.replacedDetails=active.replacedDetails||[];active.replacedDetails.push({...JSON.parse(JSON.stringify(original)),sets:JSON.parse(JSON.stringify(recorded)),replaced:true});}
    var next=replacementExercise(original,candidate);day.exercises[index]=next;
    active.replacements=active.replacements||[];active.replacements.push({from:original.name,to:next.name,at:Date.now(),exerciseIndex:index});
    active.sets=active.sets.filter(function(s){return s.exerciseIndex!==index;});
    for(var i=0;i<next.sets;i++)active.sets.push({exerciseIndex:index,setIndex:i,...(next.intervals?{...next.intervals[i],machine:next.machine}:{}),done:false});
    write(KEY.active,active);replacementIndex=null;show('workout');
  }
  function renderLibrary() {
    var all=exerciseLibrary(),original=active && replacementIndex!=null?getDay(active.dayId).exercises[replacementIndex]:null;
    var category=$('library-category'),equipment=$('library-equipment');
    if(category.options.length===1)Array.from(new Set(all.map(ex=>ex.category))).sort().forEach(c=>category.add(new Option(c,c)));
    if(equipment.options.length===1)Array.from(new Set(all.map(ex=>ex.equipment||'Material segons exercici'))).sort().forEach(c=>equipment.add(new Option(c,c)));
    $('library-context').textContent=original?'Substituir '+original.name+' · només en aquesta sessió. Es conserven les sèries registrades. El circuit manté els descansos; revisa la dosi del substitut.':'Exercicis dels quatre dies i dels plans anteriors. Consulta tècnica, material i alternatives.';
    $('library-back').hidden=!original;
    var query=$('library-search').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    var list=all.filter(function(ex){return (!original || (Boolean(original.intervals)===Boolean(ex.intervals) && ex.name!==original.name)) && (!category.value || ex.category===category.value) && (!equipment.value || (ex.equipment||'Material segons exercici')===equipment.value) && (ex.name+' '+ex.category+' '+ex.pattern+' '+(ex.equipment||'')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(query);});
    if(original)list.sort(function(a,b){return Number(b.pattern===exercisePattern(original))-Number(a.pattern===exercisePattern(original));});
    $('library-count').textContent=list.length+' exercicis';
    $('library-results').innerHTML=list.map(function(ex){
      var guide=ex.steps?'<details><summary>Com fer-lo</summary><p>'+esc(ex.setup)+'</p><ol>'+ex.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><p>'+esc(ex.tempo)+'</p><p><b>Evita:</b> '+esc(ex.errors)+'</p><p><b>Què notar:</b> '+esc(ex.feel)+'</p><p><b>Progressió:</b> '+esc(ex.progression)+'</p></details>':'<p>'+esc(ex.cue||'Consulta la tècnica abans de començar.')+'</p>';
      var dose=original?replacementExercise(original,ex):ex;
      return '<article class="exercise library-card"><small>'+esc(ex.category+' · '+ex.pattern)+'</small><h3>'+esc(ex.name)+'</h3><p>'+esc(ex.equipment||'Material segons exercici')+'</p><div class="dose">'+esc(dose.intervals?'30 min · '+dose.sets+' intervals':dose.sets+' × '+dose.reps)+'</div>'+(original&&ex.pattern===exercisePattern(original)?'<p class="library-match">Patró similar</p>':'')+guide+(!/→/.test(ex.name)&&!ex.reaction?'<a class="video-link" target="_blank" rel="noreferrer" href="https://www.youtube.com/results?search_query='+encodeURIComponent(ex.name+' exercise technique')+'">CERCA DEMO TÈCNICA ↗</a>':'<p class="cue">Segueix la seqüència descrita; demo exacta pendent.</p>')+(original?'<button class="replace-choice" data-library-name="'+esc(ex.name)+'">SUBSTITUIR PER AQUEST</button>':'')+'</article>';
    }).join('') || '<p class="empty">Cap exercici amb aquests filtres.</p>';
    $('library-results').querySelectorAll('.replace-choice').forEach(btn=>btn.onclick=()=>replaceExercise(replacementIndex,all.find(ex=>ex.name===btn.dataset.libraryName)));
  }
  function exerciseGuide(ex) {
    if(!ex.group || !ex.steps)return '<p class="cue">'+(ex.format==='circuit'?'NO REST BETWEEN EXERCISES · ':'')+'Descans al final de ronda: '+esc(ex.roundRest || ex.rest || 0)+' s.</p>';
    return '<div class="v6-guide"><b>'+esc(ex.code+' · '+ex.group+' · '+ex.format)+'</b><p>'+ (ex.format==='circuit'?'NO REST BETWEEN EXERCISES · ':'')+'Descans al final de ronda: '+(ex.block==='COS SENCER'&&active.dayId==='day2'?'60–90':ex.roundRest)+' s. '+(ex.group==='Leg circuit'&&ex.sets===4?'3 rondes amb accessoris + 4a sèrie del principal.':'')+'</p><details><summary>Setup, execució i progressió</summary><p><b>Equip:</b> '+esc(ex.equipment)+'</p><p>'+esc(ex.setup)+'</p><ol>'+ex.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><p><b>Tempo/intenció:</b> '+esc(ex.tempo)+'</p><p><b>Errors:</b> '+esc(ex.errors)+'</p><p><b>Què notar:</b> '+esc(ex.feel)+'</p><p><b>Progressió:</b> '+esc(ex.progression)+'</p></details>'+(ex.optional?'<button class="v6-option" data-option="'+esc(ex.name)+'">'+(ex.name.includes('Snatch')?'USAR VARIANT EN LLOC DEL LANDMINE':'AFEGIR FINISHER SI SOBRA TEMPS')+'</button>':'')+'</div>';
  }
  var reactionTimer=null, reactionRunning=false;
  function stopReaction() {clearTimeout(reactionTimer);reactionRunning=false;}
  function reactionControls(index) {
    return '<div class="reaction-grid" data-reaction-ex="'+index+'"><label>Target distance <select id="reaction-distance"><option>1.0</option><option>1.5</option><option>2.0</option></select> m</label><label>Arribar <input id="reaction-arrival" type="number" min="0.2" max="5" step="0.1" value="1.0"> s</label><label>Tornar <input id="reaction-return" type="number" min="0.2" max="5" step="0.1" value="2.0"> s</label><label>Set <select id="reaction-set"><option value="0">1</option><option value="1">2</option><option value="2">3</option></select></label><button id="reaction-start">START 10 CUES</button><button id="reaction-stop">STOP</button><strong id="reaction-cue" aria-live="assertive">CENTRE</strong><p>Direcció i arribada: introdueix resultats manuals després del set. On time ≤ correct ≤ cues; 10 cues per set. No es mesura temps de reacció automàtic.</p></div>';
  }
  function bindReaction() {
    E.workoutContent.querySelectorAll('.v6-option').forEach(btn=>btn.onclick=()=>{
      if(reactionRunning)return;
      const day=getDay(active.dayId),name=btn.dataset.option,idx=day.exercises.findIndex(e=>e.name===name),opt=day.exercises[idx];
      if(name.includes('Snatch')) {const target=day.exercises.findIndex(e=>e.name==='Landmine Squat → Rotational Press');if(target<0)return;replaceExercise(target,opt);return;}
      else {opt.optional=false;for(let i=0;i<3;i++)active.sets.push({exerciseIndex:idx,setIndex:i,done:false});}
      write(KEY.active,active);renderWorkout();
    });
    const grid=E.workoutContent.querySelector('[data-reaction-ex]');if(!grid)return;
    const index=Number(grid.dataset.reactionEx),cfg=active.reactionConfig||{distance:'1.0',arrival:'1.0',back:'2.0',set:'0'};
    [['distance','reaction-distance'],['arrival','reaction-arrival'],['back','reaction-return'],['set','reaction-set']].forEach(([key,id])=>{$(id).value=cfg[key];$(id).onchange=()=>{cfg[key]=$(id).value;active.reactionConfig=cfg;write(KEY.active,active);};});
    $('reaction-stop').onclick=()=>{stopReaction();$('reaction-cue').textContent='ATURAT · set parcial';$('reaction-start').disabled=false;};
    $('reaction-start').onclick=()=>{
      const log=active.sets.find(s=>s.exerciseIndex===index&&s.setIndex===Number(cfg.set));
      if(!log||!(Number(cfg.arrival)>=0.2&&Number(cfg.arrival)<=5&&Number(cfg.back)>=0.2&&Number(cfg.back)<=5))return;
      if(['Left','Right','Front','Back'].some(d=>Number(log['cues'+d])>0)&&!window.confirm('Reiniciar cues i resultats d’aquest set?'))return;
      stopReaction();reactionRunning=true;log.done=false;['Left','Right','Front','Back'].forEach(d=>{log['cues'+d]=0;log['correct'+d]='';log['onTime'+d]='';});
      Object.assign(log,{targetDistanceM:cfg.distance,arrivalWindowSec:cfg.arrival,returnWindowSec:cfg.back});let count=0;
      $('reaction-start').disabled=true;
      function cue(){if(!active||!reactionRunning)return;const d=['Left','Right','Front','Back'][Math.floor(Math.random()*4)];log['cues'+d]++;count++;write(KEY.active,active);$('reaction-cue').textContent=d+' · '+count+'/10';
        if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(d);u.lang='en-GB';speechSynthesis.speak(u);}
        reactionTimer=setTimeout(()=>{if(!reactionRunning)return;$('reaction-cue').textContent='CENTRE';reactionTimer=setTimeout(()=>{if(count<10)cue();else{stopReaction();renderWorkout();}},Number(cfg.back)*1000);},Number(cfg.arrival)*1000);
      }
      reactionTimer=setTimeout(cue,2000);
    };
  }


  function workoutRecordIndex() {
    const index=new Map();
    const add=(d,today=false)=>{if(!d||!d.name||!Array.isArray(d.sets))return;const key=V6.recordName(d.name);if(!index.has(key))index.set(key,[]);index.get(key).push({...d,today});};
    read(KEY.history,[]).forEach(s=>(s.details||[]).forEach(d=>add(d)));
    if(active)(active.replacedDetails||[]).forEach(d=>add(d,true));
    return index;
  }
  function workoutRecordsHTML(ex,index,day,fields) {
    const key=V6.recordName(ex.name),groups=[...(index.get(key)||[])];
    if(active)day.exercises.forEach((d,i)=>{if(V6.recordName(d.name)===key)groups.push({...d,today:true,sets:active.sets.filter(s=>s.exerciseIndex===i)});});
    const records=V6.exerciseRecords(ex,groups,fields);
    return records.length?'<div class="exercise-records"><div class="record-heading">RÈCORDS PERSONALS <span>Sèries completades</span></div><div class="record-grid">'+records.map(r=>'<div class="record-item"><small>'+esc(r.label)+(r.today?' <span class="record-today">AVUI</span>':'')+'</small><strong>'+esc(r.value)+'</strong></div>').join('')+'</div></div>':'<div class="exercise-records record-empty">Encara no hi ha rècords registrats.</div>';
  }
  function renderWorkout() {
    stopReaction();
    if (!active) {
      E.workoutNum.textContent = "";
      E.workoutTitle.textContent = "Cap sessió activa";
      E.elapsed.textContent = "00:00";
      E.progress.style.width = "0%";
      E.workoutContent.innerHTML = '<div class="empty">Torna a PLA i selecciona una rutina.</div>';
      E.finishCard.hidden = true;
      renderRest();
      return;
    }

    var day = getDay(active.dayId);
    E.workoutNum.textContent = "DAY " + day.num;
    E.workoutTitle.textContent = day.title;
    E.sessionPaceLabel.textContent=/^physio-month[12]$/.test(day.source)?'MES '+day.source.slice(-1)+' · dosis pendents':day.source==='month3'?(day.proposed?'MES 3 · proposta sense salts':'MES 3 · rondes originals · dosi orientativa'):day.mesocycle?'Segueix els blocs i adapta segons les sensacions.':'Genoll 0–30 · Força 30–65 · Cardio 65–90';
    E.finishCard.hidden = false;
    const recordIndex=workoutRecordIndex();

    var blocks = day.mesocycle ? Array.from(new Set(day.exercises.map(ex=>ex.block))) : ["GENOLL + CAMA", "MOTOR", "COS SENCER"];
    E.workoutContent.innerHTML = preparationHTML(day) + blocks.map(function (block) {
      var body = day.exercises
        .map(function (ex, exIndex) { return { ex: ex, exIndex: exIndex }; })
        .filter(function (x) { return x.ex.block === block; })
        .map(function (x) {
          var logs = active.sets.filter(function (s) { return s.exerciseIndex === x.exIndex; });
          var q = encodeURIComponent(x.ex.name + " exercise technique");
          var fields = trackingFor(x.ex);
          var rows = logs.map(function (s) {
            var inputs = fields.map(function (field) {
              var value = s[field.key] == null ? "" : s[field.key];
              var maxAttr = field.max ? ' max="' + field.max + '"' : '';
              return '<label>' + field.label + '<input class="metric-input" data-key="' + field.key + '" type="number" inputmode="decimal" min="0"' + maxAttr + ' step="' + field.step + '" value="' + esc(value) + '"></label>';
            }).join("");
            return '<div class="set-row metric-row ' + (s.done ? 'done' : '') + '" style="--metric-count:' + fields.length + '" data-ex="' + x.exIndex + '" data-set="' + s.setIndex + '">' +
              '<span class="set-index">' + (s.intervalType?esc(s.intervalType+' '+(s.round||'')+' · '+formatTime(s.durationSec)):'S'+(s.setIndex+1)) + '</span>' + inputs +
              '<button class="set-done">' + (s.done ? '✓' : 'FET') + '</button></div>';
          }).join("");
          var tempo=tempoFor(x.ex);
          return '<article class="exercise"><h3>' + esc(x.ex.name) + '</h3>' + (day.source==='athletic-new'&&x.ex.alternative?'<button class="replace-exercise" data-quick="'+x.exIndex+'">Canvia per '+esc(x.ex.alternative.name)+' · '+esc(x.ex.alternative.equipment)+' · '+esc(x.ex.alternative.reps)+'</button>':'') +
            (!x.ex.optional&&!/^physio-month/.test(day.source)&&day.source!=='month3'&&!(day.source==='athletic-new'&&(day.mode==='LOW IMPACT'||day.exercises.length<=3||x.ex.block==='CARDIO'))?'<button class="replace-exercise" data-replace="'+x.exIndex+'">SUBSTITUIR EXERCICI</button>':'') +
            '<div class="record-slot" data-record-ex="'+x.exIndex+'">'+workoutRecordsHTML(x.ex,recordIndex,day,fields)+'</div>' +
            '<div class="dose">' + esc(x.ex.intervals ? "30 min · " + x.ex.sets + " intervals" : x.ex.sets + " × " + x.ex.reps + (x.ex.rest ? " · descans " + x.ex.rest + "s" : "")) + '</div>' +
            '<p class="cue">' + esc(x.ex.cue) + '</p>' + exerciseGuide(x.ex) + (x.ex.reaction?reactionControls(x.exIndex):'') +
            (tempo?'<button class="tempo-btn" data-tempo-down="'+tempo.down+'" data-tempo-up="'+tempo.up+'">TEMPO '+tempo.down+'↓ · '+tempo.up+'↑</button>':'') +
            '<div class="set-list '+(x.ex.intervals?'interval-list':'')+'">' + rows + '</div><div class="summary-slot" data-summary-ex="'+x.exIndex+'">'+V6.summaryHTML(logs,x.ex)+'</div>' +
            (x.ex.name.indexOf('→')>=0 || x.ex.reaction ? '<p class="cue">Demo exacta pendent: segueix la seqüència descrita; no es mostra un vídeo d’un altre moviment.</p>' : '<a class="video-link" target="_blank" rel="noreferrer" href="https://www.youtube.com/results?search_query='+q+'">CERCA DEMO TÈCNICA ↗</a>')+'</article>';
        }).join("");
      return body ? '<section class="block"><div class="block-title">' + esc(block) + '</div>' + ((/^physio-month[12]$/.test(day.source)||(day.source==='olympus-new'||day.source==='athletic-new')&&/SUPERSET|CONTRAST|ACTIVATION/.test(block))?'<p class="cue">'+(block.includes('ACTIVATION')?'2 rondes suaus: prepara el moviment, no acumulis fatiga.':'Fes una sèrie de cada exercici en ordre, després repeteix la ronda. Respecta les pauses.')+'</p>':'') + body + '</section>' : "";
    }).join("");

    Array.from(E.workoutContent.querySelectorAll(".tempo-btn")).forEach(function(btn){
      btn.addEventListener("click",function(){openTempo(Number(btn.getAttribute("data-tempo-down")),Number(btn.getAttribute("data-tempo-up")));});
    });
    Array.from(E.workoutContent.querySelectorAll(".set-row")).forEach(function (row) {
      var exIndex = Number(row.getAttribute("data-ex"));
      var setIndex = Number(row.getAttribute("data-set"));
      var log = active.sets.find(function (s) { return s.exerciseIndex === exIndex && s.setIndex === setIndex; });
      Array.from(row.querySelectorAll(".metric-input")).forEach(function (input) {
        input.addEventListener("input", function (ev) {
          log[input.getAttribute("data-key")] = ev.target.value;
          write(KEY.active, active);
          var slot=E.workoutContent.querySelector('[data-summary-ex="'+exIndex+'"]'); if(slot)slot.innerHTML=V6.summaryHTML(active.sets.filter(s=>s.exerciseIndex===exIndex),day.exercises[exIndex]);
          if(log.done){const key=V6.recordName(day.exercises[exIndex].name);day.exercises.forEach((ex,i)=>{if(V6.recordName(ex.name)!==key)return;const el=E.workoutContent.querySelector('[data-record-ex="'+i+'"]');if(el)el.innerHTML=workoutRecordsHTML(ex,recordIndex,day,trackingFor(ex));});}
        });
      });
      row.querySelector(".set-done").addEventListener("click", function () {
        if(reactionRunning)return;
        var exercise=day.exercises[exIndex];
        if(exercise.reaction && !log.done) {
          var dirs=['Left','Right','Front','Back'];
          if(dirs.some(d=>Number(log['onTime'+d]||0)>Number(log['correct'+d]||0)||Number(log['correct'+d]||0)>Number(log['cues'+d]||0))||dirs.reduce((n,d)=>n+Number(log['cues'+d]||0),0)!==10){window.alert('Registra 10 cues. Per direcció: on time ≤ correct ≤ cues.');return;}
        }
        log.done = !log.done;
        if (log.done) startRest(day.exercises[exIndex].rest);
        write(KEY.active, active);
        renderWorkout();
      });
    });

    E.workoutContent.querySelectorAll('[data-quick]').forEach(btn=>btn.onclick=()=>{
      const i=Number(btn.dataset.quick),ex=day.exercises[i];
      const {alternative,...original}=ex;
      replaceExercise(i,{...alternative,alternative:original});
      E.workoutContent.querySelectorAll('article.exercise')[i]?.scrollIntoView({block:'center'});
    });
    E.workoutContent.querySelectorAll('[data-replace]').forEach(btn=>btn.onclick=()=>openLibrary(Number(btn.dataset.replace)));
    if(day.core){
      E.workoutContent.insertAdjacentHTML('beforeend',coreHTML(day,true));
      $('mat-toggle').onclick=toggleCore;
      paintCore();
    }
    bindReaction();
    if((day.source==='olympus-new'||day.source==='athletic-new')||/^physio-month[12]$/.test(day.source)){for(const block of [...new Set(day.exercises.map(e=>e.block))]){const indices=day.exercises.map((e,i)=>e.block===block?i:-1).filter(i=>i>=0);const next=active.sets.filter(s=>!s.done&&indices.includes(s.exerciseIndex)).sort((a,b)=>a.setIndex-b.setIndex||a.exerciseIndex-b.exerciseIndex)[0];if(next){const el=E.workoutContent.querySelector('[data-ex="'+next.exerciseIndex+'"][data-set="'+next.setIndex+'"]');if(el){el.classList.add('next-in-round');el.querySelector('.set-index').textContent+=' · SEGÜENT';}break;}}}
    var done = active.sets.filter(function (s) { return s.done; }).length;
    E.progress.style.width = Math.round(done / active.sets.length * 100) + "%";
    renderRest();
  }

  function finishSession() {
    if (!active) return;
    stopReaction();
    var rpes = active.sets.map(function (s) { return Number(s.rpe); }).filter(function (n) { return Number.isFinite(n) && n > 0; });
    var history = read(KEY.history, []);
    var session = {
      version:active.version||5, mode:active.planSnapshot?.mode, planTitle:getDay(active.dayId).title, scheduledId:active.scheduledId, id: active.id, dayId: active.dayId, startedAt: active.startedAt, finishedAt: Date.now(), readiness: active.readiness || null,
      durationSec: Math.max(0, Math.floor((Date.now() - active.startedAt) / 1000)),
      completedSets: active.sets.filter(function (s) { return s.done; }).length,
      avgRpe: rpes.length ? rpes.reduce(function (a, b) { return a + b; }, 0) / rpes.length : 0,
      details: getDay(active.dayId).exercises.map(function (ex, exerciseIndex) {
        return { name: ex.name, block: ex.block, reps:ex.reps, intervals:ex.intervals, machine:ex.machine, reaction:ex.reaction, track:ex.track, metricCode:ex.metricCode, equipment:ex.equipment, sets: active.sets.filter(function (set) { return set.exerciseIndex === exerciseIndex; }).map(function (set) {
          return {...set};
        })};
      })
    };
    if(active.planSnapshot?.core)session.coreSec=Math.floor(coreMs()/1000);
    session.details=session.details.concat(active.replacedDetails||[]);
    session.replacements=active.replacements||[];
    session.completedSets=session.details.reduce((n,ex)=>n+ex.sets.filter(s=>s.done).length,0);
    var allRpes=session.details.flatMap(ex=>ex.sets).map(s=>Number(s.rpe)).filter(n=>Number.isFinite(n)&&n>0);
    session.avgRpe=allRpes.length?allRpes.reduce((a,b)=>a+b,0)/allRpes.length:0;
    session.prs = detectPRs(session, history);
    history.unshift(session); write(KEY.history, history);
    active = null; remove(KEY.active); clearInterval(elapsedTick); clearInterval(restTick);
    renderWorkout(); renderProgress(); renderHomeIntelligence();
    selectedCalendarDate = dateKey(Date.now()); calendarYear = new Date().getFullYear(); calendarMonth = new Date().getMonth();
    renderCalendar(); show("calendar");
  }

  function startRest(seconds) {
    if (!active || !seconds) return;
    active.restEnd = Date.now() + seconds * 1000;
    active.restPaused = false;
    active.restRemaining = seconds;
    write(KEY.active, active);
    scheduleRest();
    renderRest();
  }
  function scheduleRest() {
    clearInterval(restTick);
    if (!active) return;
    restTick = setInterval(function () {
      if (!active || active.restPaused) return;
      if (active.restEnd && Date.now() >= active.restEnd) {
        active.restEnd = 0;
        active.restRemaining = 0;
        write(KEY.active, active);
        clearInterval(restTick);
      }
      renderRest();
    }, 250);
  }
  function restSeconds() {
    if (!active) return 0;
    if (active.restPaused) return Math.max(0, active.restRemaining || 0);
    if (!active.restEnd) return 0;
    return Math.max(0, Math.ceil((active.restEnd - Date.now()) / 1000));
  }
  function renderRest() {
    var seconds = restSeconds();
    E.restDock.classList.toggle("visible", seconds > 0);
    E.restTime.textContent = formatTime(seconds);
    E.restPause.textContent = active && active.restPaused ? "START" : "PAUSA";
  }
  function toggleRestPause() {
    if (!active || restSeconds() <= 0) return;
    if (active.restPaused) {
      active.restPaused = false;
      active.restEnd = Date.now() + active.restRemaining * 1000;
    } else {
      active.restRemaining = restSeconds();
      active.restPaused = true;
      active.restEnd = 0;
    }
    write(KEY.active, active);
    scheduleRest();
    renderRest();
  }
  function closeRest() {
    if (!active) return;
    active.restEnd = 0;
    active.restRemaining = 0;
    active.restPaused = false;
    write(KEY.active, active);
    clearInterval(restTick);
    renderRest();
  }

  function renderCalendar() {
    var history = read(KEY.history, []);
    var monthDate = new Date(calendarYear, calendarMonth, 1);
    E.calTitle.textContent = monthDate.toLocaleDateString("ca-ES", { month: "long", year: "numeric" });

    var firstDay = (monthDate.getDay() + 6) % 7;
    var daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    var prevDays = new Date(calendarYear, calendarMonth, 0).getDate();
    var cells = [];

    for (var i = 0; i < 42; i++) {
      var dayNum, cellMonth, cellYear, muted = false;
      if (i < firstDay) {
        dayNum = prevDays - firstDay + i + 1;
        cellMonth = calendarMonth - 1;
        cellYear = calendarYear;
        muted = true;
      } else if (i >= firstDay + daysInMonth) {
        dayNum = i - firstDay - daysInMonth + 1;
        cellMonth = calendarMonth + 1;
        cellYear = calendarYear;
        muted = true;
      } else {
        dayNum = i - firstDay + 1;
        cellMonth = calendarMonth;
        cellYear = calendarYear;
      }
      var d = new Date(cellYear, cellMonth, dayNum, 12, 0, 0, 0);
      var key = dateKey(d.getTime());
      var count = history.filter(function (s) { return dateKey(s.finishedAt) === key; }).length;
      var cls = "calendar-cell" + (muted ? " muted" : "") + (key === dateKey(Date.now()) ? " today" : "") + (key === selectedCalendarDate ? " selected" : "");
      var planned=read(KEY.scheduled,[]).some(s=>s.date===key&&!history.some(h=>h.scheduledId===s.id));
      cells.push('<button class="' + cls + '" data-date="' + key + '"><span>' + d.getDate() + '</span>' + (count ? '<span class="count">' + count + '</span>' : '')+(planned?'<span aria-label="Planificat">•</span>':'') + '</button>');
    }

    E.calGrid.innerHTML = cells.join("");
    Array.from(E.calGrid.querySelectorAll("[data-date]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedCalendarDate = btn.getAttribute("data-date");
        var d = new Date(parseDateInput(selectedCalendarDate));
        calendarYear = d.getFullYear();
        calendarMonth = d.getMonth();
        editingSessionId = null;
        expandedSessionId = null;
        E.sessionEditor.hidden = true;
        renderCalendar();
      });
    });
    renderCalendarDay();
  }

  function sessionDetailHTML(session) {
    if (!session.details || !session.details.length) {
      return '<div class="session-detail-empty">No hi ha detall per exercici guardat en aquesta sessió.</div>';
    }
    var fieldMeta = [
      ["weight","KG","kg"],["repsDone","REPS",""],["heightCm","ALTURA","cm"],
      ["distanceCm","DIST","cm"],["distanceM","DIST","m"],["distanceKm","DIST","km"],
      ["timeMin","TEMPS","min"],["seconds","TEMPS","s"]
    ];
    var groups = session.details.map(function(detail){
      var visibleSets=(detail.sets||[]).map(function(set,idx){
        var current=editorTrackingFor(detail).map(f=>[f.key,f.label,f.unit]);
        var legacy=fieldMeta.concat([["pain","DOLOR GENOLL (anterior)",""],["quality","QUALITAT (anterior)",""],["paceSec","RITME (anterior)",detail.machine==="Rower"?"s/500m":"s/km"]]);
        var metaFields=current.concat([["durationSec","TEMPS PRESCRIT","s"],["targetDistanceM","DISTÀNCIA OBJECTIU","m"]],legacy.filter(f=>!current.some(x=>x[0]===f[0])));
        var vals=metaFields.map(function(meta){
          var raw=set[meta[0]];
          if(raw===""||raw==null) return null;
          return '<span><small>'+meta[1]+'</small><b>'+esc(raw)+(meta[2]?' '+meta[2]:'')+'</b></span>';
        }).filter(Boolean);
        if(!vals.length && !set.done) return "";
        return '<div class="saved-set '+(set.done?'done':'')+'"><em>'+esc(set.intervalType?set.intervalType+' '+(set.round||''):'S'+(idx+1))+'</em>'+vals.join("")+'<i>'+(set.done?'FET':'NO MARCAT')+'</i></div>';
      }).filter(Boolean).join("");
      if(!visibleSets) return "";
      return '<section class="saved-exercise"><div class="saved-exercise-head"><b>'+esc(detail.name)+'</b><span>'+esc(detail.block||"")+'</span></div>'+visibleSets+V6.summaryHTML(detail.sets||[],detail)+'</section>';
    }).filter(Boolean).join("");

    var readiness = session.readiness ? '<div class="saved-readiness"><b>READINESS</b><span>energia '+session.readiness.energy+'/5</span><span>son '+session.readiness.sleep+'/5</span><span>dolor '+session.readiness.pain+'/10</span><span>rigidesa '+session.readiness.stiffness+'/3</span><span>confiança '+session.readiness.confidence+'/5</span></div>' : '';
    var prs = (session.prs||[]).length ? '<div class="saved-prs">'+session.prs.map(function(pr){return '<span>PR · '+esc(pr.exercise)+' · '+esc(pr.metric)+' '+formatMetricValue(pr.value,pr.unit)+'</span>';}).join("")+'</div>' : '';
    return readiness + groups + prs || '<div class="session-detail-empty">No hi ha valors introduïts per exercici en aquesta sessió.</div>';
  }

  function renderCalendarDay() {
    var history = read(KEY.history, []);
    var sessions = history.filter(function (s) { return dateKey(s.finishedAt) === selectedCalendarDate; });
    E.calDayTitle.textContent = formatDayLong(selectedCalendarDate);
    E.calDayCount.textContent = sessions.length ? sessions.length + (sessions.length === 1 ? " entreno" : " entrenos") : "cap entreno";
    E.calSessions.innerHTML = sessions.length ? sessions.map(function (s) {
      var day = getDay(s.dayId);
      var meta = s.recovered
        ? Math.round((s.durationSec || 0) / 60) + ' min · SESSIÓ RECUPERADA'
        : Math.round((s.durationSec || 0) / 60) + ' min · ' + Number(s.completedSets || 0) + ' sets'+(s.coreSec?' · Core '+formatTime(s.coreSec):'');
      var open = expandedSessionId === s.id;
      return '<article class="calendar-session-card"><div class="calendar-session"><div><h3>' + esc(s.planTitle||day.title) + '</h3><p>' + meta + '</p></div>' +
        '<div class="calendar-session-actions"><button data-view-session="' + esc(s.id) + '">' + (open ? 'TANCAR' : 'DADES') + '</button><button data-edit-session="' + esc(s.id) + '">EDITA</button></div></div>' +
        (open ? '<div class="saved-session-detail">' + sessionDetailHTML(s) + '</div>' : '') + '</article>';
    }).join("") : '<div class="empty">No hi ha cap entreno guardat aquest dia.</div>';

    var scheduled=read(KEY.scheduled,[]).filter(s=>s.date===selectedCalendarDate);
    var plannedHTML=scheduled.map(s=>{var done=history.some(h=>h.scheduledId===s.id);return '<article class="calendar-session-card"><h3>'+esc(s.plan.title)+'</h3><p>SETMANA '+s.week+' · '+esc(s.plan.subtitle)+' · '+(done?'COMPLETAT':'PLANIFICAT')+'</p><details><summary>Veure entrenament</summary>'+s.plan.exercises.map(e=>'<p>'+esc(e.name)+' · '+esc(e.sets+' × '+e.reps)+'</p>').join('')+'</details>'+(done?'':'<button class="primary" data-start-scheduled="'+esc(s.id)+'">INICIAR ENTRENO</button>')+'</article>';}).join('');
    if(plannedHTML)E.calSessions.innerHTML=plannedHTML+(sessions.length?E.calSessions.innerHTML:'');
    E.calSessions.querySelectorAll('[data-start-scheduled]').forEach(btn=>btn.onclick=()=>{var item=scheduled.find(s=>s.id===btn.dataset.startScheduled);if(!item)return;if(active){show('workout');return;}pendingScheduled=item;selectedId=item.plan.id;const week=WEEKLY_PLANS.find(w=>w.days.some(d=>d.routineId===selectedId));if(week)selectedWeek=week.id;renderPlan();show('plan');openReadiness();});
    Array.from(E.calSessions.querySelectorAll("[data-view-session]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id=btn.getAttribute("data-view-session");
        expandedSessionId = expandedSessionId===id ? null : id;
        renderCalendarDay();
      });
    });
    Array.from(E.calSessions.querySelectorAll("[data-edit-session]")).forEach(function (btn) {
      btn.addEventListener("click", function () { openSessionEditor(btn.getAttribute("data-edit-session")); });
    });
  }

  function blankSavedSet() {
    return { done:false, weight:"", repsDone:"", heightCm:"", distanceCm:"", distanceM:"", distanceKm:"", timeMin:"", seconds:"" };
  }

  function sessionDetailsDraft(session) {
    if (Array.isArray(session.details) && session.details.length) {
      return JSON.parse(JSON.stringify(session.details));
    }
    var day=getDay(session.dayId);
    return day.exercises.map(function(ex){
      var sets=[];
      for(var i=0;i<ex.sets;i++) sets.push(blankSavedSet());
      return {name:ex.name,block:ex.block,reps:ex.reps,intervals:ex.intervals,machine:ex.machine,reaction:ex.reaction,track:ex.track,metricCode:ex.metricCode,equipment:ex.equipment,sets:sets};
    });
  }

  function editorTrackingFor(detail) {
    var ex=(detail.intervals || detail.reaction || detail.track || detail.reps ? detail : findExerciseByName(detail.name)) || {name:detail.name};
    var fields=trackingFor(ex);
    // Keep old measurements editable only when a value actually exists.
    var prior=[["weight","KG (anterior)","kg","0.5"],["repsDone","REPS (anteriors)","","1"],["seconds","SEGONS (anteriors)","s","0.5"],["timeMin","MINUTS (anteriors)","min","0.5"],["pain","DOLOR GENOLL (anterior)","","1",10],["quality","QUALITAT (anterior)","","1",5],["paceSec","RITME (anterior)",detail.machine==="Rower"?"s/500m":"s/km","1"],["heightCm","ALÇADA (anterior)","cm","0.5"],["distanceCm","DISTÀNCIA (anterior)","cm","0.5"],["distanceM","METRES (anteriors)","m","0.5"],["distanceKm","KM (anteriors)","km","0.01"],["assistanceKg","ASSISTÈNCIA (anterior)","kg","0.5"],["speedKmh","VELOCITAT (anterior)","km/h","0.1"],["watts","POTÈNCIA (anterior)","W","1"],["cadence","CADÈNCIA (anterior)","","1"],["boxHeightCm","CAIXA (anterior)","cm","0.5"],["dropHeightCm","CAIGUDA (anterior)","cm","0.5"],["jump1Cm","SALT 1 (anterior)","cm","0.5"],["jump2Cm","SALT 2 (anterior)","cm","0.5"],["weightRowKg","REM (anterior)","kg","0.5"],["weightFacePullKg","FACE PULL (anterior)","kg","0.5"],["repsRow","REPS REM (anteriors)","","1"],["repsFacePull","REPS FACE PULL (anteriors)","","1"]];
    return fields.concat(prior.filter(([key])=>!fields.some(f=>f.key===key) && (detail.sets||[]).some(set=>set[key]!==""&&set[key]!=null)).map(([key,label,unit,step,max])=>({key,label,unit,step,max})));
  }

  function renderSessionPhysicalEditor() {
    if (!editingSessionDraft) {
      E.editSessionDetails.innerHTML="";
      return;
    }
    E.editSessionDetails.innerHTML = editingSessionDraft.map(function(detail,di){
      var fields=editorTrackingFor(detail);
      var setRows=(detail.sets||[]).map(function(set,si){
        var inputs=fields.map(function(field){
          var value=set[field.key]==null?"":set[field.key];
          var maxAttr=field.max?' max="'+field.max+'"':'';
          return '<label>'+esc(field.label)+'<input class="edit-detail-input" data-detail="'+di+'" data-set="'+si+'" data-key="'+field.key+'" type="number" inputmode="decimal" min="0"'+maxAttr+' step="'+field.step+'" value="'+esc(value)+'"></label>';
        }).join("");
        return '<div class="edit-saved-set" style="--edit-field-count:'+fields.length+'">'+
          '<span class="set-index">S'+(si+1)+'</span>'+inputs+
          '<label class="edit-done-label"><input class="edit-detail-done" data-detail="'+di+'" data-set="'+si+'" type="checkbox" '+(set.done?'checked':'')+'><span>FET</span></label>'+
          '<button type="button" class="edit-remove-set" data-detail="'+di+'" data-set="'+si+'" aria-label="Eliminar sèrie">×</button>'+
        '</div>';
      }).join("");
      return '<article class="edit-exercise-card" data-detail="'+di+'" data-edit-name="'+esc(detail.name)+'" data-edit-block="'+esc(detail.block||"")+'">'+
        '<div class="edit-exercise-head"><div><small>'+esc(detail.block||"")+'</small><h5>'+esc(detail.name)+'</h5></div><button type="button" data-remove-edit-exercise="'+di+'">TREURE</button></div>'+
        '<div class="edit-set-list">'+setRows+'</div>'+
        '<button type="button" class="edit-add-set" data-add-edit-set="'+di+'">+ SÈRIE</button>'+
      '</article>';
    }).join("");

    Array.from(E.editSessionDetails.querySelectorAll(".edit-detail-input")).forEach(function(input){
      input.addEventListener("input",function(){
        var di=Number(input.getAttribute("data-detail")), si=Number(input.getAttribute("data-set")), key=input.getAttribute("data-key");
        editingSessionDraft[di].sets[si][key]=input.value;
      });
    });
    Array.from(E.editSessionDetails.querySelectorAll(".edit-detail-done")).forEach(function(input){
      input.addEventListener("change",function(){
        var di=Number(input.getAttribute("data-detail")), si=Number(input.getAttribute("data-set"));
        editingSessionDraft[di].sets[si].done=!!input.checked;
      });
    });
    Array.from(E.editSessionDetails.querySelectorAll("[data-add-edit-set]")).forEach(function(btn){
      btn.addEventListener("click",function(){
        var di=Number(btn.getAttribute("data-add-edit-set"));
        editingSessionDraft[di].sets.push(blankSavedSet());
        renderSessionPhysicalEditor();
      });
    });
    Array.from(E.editSessionDetails.querySelectorAll(".edit-remove-set")).forEach(function(btn){
      btn.addEventListener("click",function(){
        var di=Number(btn.getAttribute("data-detail")), si=Number(btn.getAttribute("data-set"));
        editingSessionDraft[di].sets.splice(si,1);
        renderSessionPhysicalEditor();
      });
    });
    Array.from(E.editSessionDetails.querySelectorAll("[data-remove-edit-exercise]")).forEach(function(btn){
      btn.addEventListener("click",function(){
        editingSessionDraft.splice(Number(btn.getAttribute("data-remove-edit-exercise")),1);
        renderSessionPhysicalEditor();
      });
    });
  }

  function addExerciseToSessionEditor() {
    if (!editingSessionDraft) return;
    var name=E.editNewExerciseName.value.trim();
    if(!name){E.editNewExerciseName.focus();return;}
    var count=Math.max(1,Math.min(20,Number(E.editNewExerciseSets.value)||1));
    var sets=[]; for(var i=0;i<count;i++) sets.push(blankSavedSet());
    editingSessionDraft.push({name:name,block:E.editNewExerciseBlock.value,sets:sets});
    E.editNewExerciseName.value="";
    E.editNewExerciseSets.value="3";
    renderSessionPhysicalEditor();
    var cards=E.editSessionDetails.querySelectorAll(".edit-exercise-card");
    if(cards.length) cards[cards.length-1].scrollIntoView({behavior:"smooth",block:"center"});
  }

  function openSessionEditor(id) {
    var history = read(KEY.history, []);
    var session = history.find(function (s) { return s.id === id; });
    if (!session) return;
    editingSessionId = id;
    editingSessionDraft = sessionDetailsDraft(session);
    E.deleteSession.dataset.confirm = "0";
    E.deleteSession.textContent = "ESBORRAR";
    E.editorSessionTitle.textContent = getDay(session.dayId).title;
    E.editDate.value = dateKey(session.finishedAt);
    E.editDuration.value = Math.round((session.durationSec || 0) / 60);
    E.editSets.value = Number(session.completedSets || 0);
    renderSessionPhysicalEditor();
    E.sessionEditor.hidden = false;
    E.sessionEditor.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closeSessionEditor() {
    editingSessionId = null;
    editingSessionDraft = null;
    E.sessionEditor.hidden = true;
  }

  function collectSessionEditorDetails() {
    return Array.from(E.editSessionDetails.querySelectorAll(".edit-exercise-card")).map(function(card){
      var detail={...(editingSessionDraft[Number(card.getAttribute("data-detail"))]||{}),name:card.getAttribute("data-edit-name")||"Exercici",block:card.getAttribute("data-edit-block")||"",sets:[]};
      Array.from(card.querySelectorAll(".edit-saved-set")).forEach(function(row){
        var set={...((editingSessionDraft[Number(card.getAttribute("data-detail"))]||{}).sets||[])[Number(row.querySelector(".edit-detail-done").getAttribute("data-set"))]};
        Array.from(row.querySelectorAll(".edit-detail-input")).forEach(function(input){
          set[input.getAttribute("data-key")]=input.value;
        });
        var done=row.querySelector(".edit-detail-done");
        set.done=!!(done&&done.checked);
        detail.sets.push(set);
      });
      return detail;
    });
  }

  function saveSessionEdit() {
    if (!editingSessionId) return;
    var history = read(KEY.history, []);
    var session = history.find(function (s) { return s.id === editingSessionId; });
    if (!session) return;

    var newDate = parseDateInput(E.editDate.value);
    var oldFinished=session.finishedAt||newDate;
    var oldStarted=session.startedAt||oldFinished;
    var oldDuration=Math.max(0,oldFinished-oldStarted);
    session.finishedAt = newDate;
    session.startedAt = newDate - oldDuration;
    session.durationSec = Math.max(0, Math.min(600, Number(E.editDuration.value) || 0)) * 60;

    var collectedDetails = collectSessionEditorDetails();
    session.details = collectedDetails.length ? collectedDetails : (editingSessionDraft ? JSON.parse(JSON.stringify(editingSessionDraft)) : []);

    var allSets=[];
    (session.details||[]).forEach(function(detail){(detail.sets||[]).forEach(function(set){allSets.push(set);});});
    var completed=allSets.filter(function(set){return set.done;}).length;
    var rpes=allSets.map(function(set){return numberOrNull(set.rpe);}).filter(function(v){return v!=null&&v>0;});

    session.completedSets = allSets.length ? completed : Math.max(0, Math.min(200, Math.round(Number(E.editSets.value) || 0)));
    // Preserve old effort values in stored sessions; never request new ones.
    if (rpes.length) session.avgRpe=rpes.reduce(function(a,b){return a+b;},0)/rpes.length;

    var hasPhysicalData=allSets.some(function(set){
      return set.done || ["weight","repsDone","rpe","heightCm","distanceCm","distanceM","distanceKm","timeMin","seconds"].some(function(key){return set[key]!==""&&set[key]!=null;});
    });
    if(hasPhysicalData){
      session.recovered=false;
      session.manualEntry=true;
      session.recoveryNote="Sessió reconstruïda/editada manualment a partir de les dades guardades per l'usuari.";
    }
    session.manualEditedAt=Date.now();

    write(KEY.history, history);
    selectedCalendarDate = dateKey(newDate);
    expandedSessionId = session.id;
    closeSessionEditor();
    renderCalendar();
    renderProgress();
    renderHomeIntelligence();
  }

  function deleteSession() {
    if (!editingSessionId) return;
    if (E.deleteSession.dataset.confirm !== "1") {
      E.deleteSession.dataset.confirm = "1";
      E.deleteSession.textContent = "TOCA DE NOU PER ESBORRAR";
      setTimeout(function () {
        if (E.deleteSession && E.deleteSession.dataset.confirm === "1") {
          E.deleteSession.dataset.confirm = "0";
          E.deleteSession.textContent = "ESBORRAR";
        }
      }, 3500);
      return;
    }
    E.deleteSession.dataset.confirm = "0";
    E.deleteSession.textContent = "ESBORRAR";
    var history = read(KEY.history, []).filter(function (s) { return s.id !== editingSessionId; });
    write(KEY.history, history);
    closeSessionEditor();
    renderCalendar();
    renderProgress();
  }

  function renderCustomPlans() {
    var plans = read(KEY.plans, []).slice().sort((a,b)=>(a.difficulty||6)-(b.difficulty||6)||String(a.name).localeCompare(String(b.name)));
    if (!plans.length) {
      E.customPlanList.innerHTML = '<div class="empty">Encara no tens plans propis. Prem + PLA per guardar-ne un.</div>';
      return;
    }
    E.customPlanList.innerHTML = plans.map(function (p) {
      var expanded = expandedPlanId === p.id;
      return '<article class="custom-plan-card"><small>'+esc(p.difficulty?p.difficulty+'/5':'PENDENT DE CLASSIFICAR')+'</small><h3>' + esc(p.name) + '</h3>' +
        '<p class="focus">' + esc(p.focus || "Sense focus definit") + '</p>' +
        '<div class="custom-plan-actions"><button data-view-plan="' + esc(p.id) + '">' + (expanded ? "TANCAR" : "VEURE") + '</button><button data-edit-plan="' + esc(p.id) + '">EDITAR</button></div>' +
        (expanded ? '<div class="custom-plan-body"><pre>' + esc(p.content || "Sense contingut.") + '</pre>' +
          (p.notes ? '<div class="custom-plan-notes"><b>Notes</b><br>' + esc(p.notes).replace(/\n/g, "<br>") + '</div>' : '') + '</div>' : '') +
        '</article>';
    }).join("");

    Array.from(E.customPlanList.querySelectorAll("[data-view-plan]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-view-plan");
        expandedPlanId = expandedPlanId === id ? null : id;
        renderCustomPlans();
      });
    });
    Array.from(E.customPlanList.querySelectorAll("[data-edit-plan]")).forEach(function (btn) {
      btn.addEventListener("click", function () { openPlanEditor(btn.getAttribute("data-edit-plan")); });
    });
  }

  function openPlanEditor(id) {
    var plans = read(KEY.plans, []);
    var plan = id ? plans.find(function (p) { return p.id === id; }) : null;
    editingPlanId = plan ? plan.id : null;
    E.deletePlan.dataset.confirm = "0";
    E.deletePlan.textContent = "ESBORRAR";
    E.planEditorKicker.textContent = plan ? "EDITAR PLA" : "NOU PLA";
    E.planEditorTitle.textContent = plan ? plan.name : "Crear pla";
    E.planName.value = plan ? plan.name : "";
    E.planFocus.value = plan ? plan.focus : "";
    $("plan-difficulty").value=plan&&plan.difficulty?String(plan.difficulty):"";
    E.planContent.value = plan ? plan.content : "";
    E.planNotes.value = plan ? plan.notes : "";
    E.deletePlan.hidden = !plan;
    E.planEditor.hidden = false;
    E.planEditor.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closePlanEditor() {
    editingPlanId = null;
    E.planEditor.hidden = true;
  }

  function savePlan() {
    var name = E.planName.value.trim();
    if (!name) {
      E.planName.focus();
      E.planName.setCustomValidity("Posa un nom al pla.");
      E.planName.reportValidity();
      E.planName.setCustomValidity("");
      return;
    }
    var plans = read(KEY.plans, []);
    if (editingPlanId) {
      var existing = plans.find(function (p) { return p.id === editingPlanId; });
      if (existing) {
        existing.name = name;
        existing.difficulty=Number($("plan-difficulty").value)||null;
        existing.focus = E.planFocus.value.trim();
        existing.content = E.planContent.value.trim();
        existing.notes = E.planNotes.value.trim();
        existing.updatedAt = Date.now();
      }
    } else {
      var newPlan = {
        id: uid(),
        name: name,
        difficulty:Number($("plan-difficulty").value)||null,
        focus: E.planFocus.value.trim(),
        content: E.planContent.value.trim(),
        notes: E.planNotes.value.trim(),
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      plans.unshift(newPlan);
      expandedPlanId = newPlan.id;
    }
    write(KEY.plans, plans.slice(0, 50));
    closePlanEditor();
    renderCustomPlans();
  }

  function deletePlan() {
    if (!editingPlanId) return;
    if (E.deletePlan.dataset.confirm !== "1") {
      E.deletePlan.dataset.confirm = "1";
      E.deletePlan.textContent = "TOCA DE NOU PER ESBORRAR";
      setTimeout(function () {
        if (E.deletePlan && E.deletePlan.dataset.confirm === "1") {
          E.deletePlan.dataset.confirm = "0";
          E.deletePlan.textContent = "ESBORRAR";
        }
      }, 3500);
      return;
    }
    E.deletePlan.dataset.confirm = "0";
    E.deletePlan.textContent = "ESBORRAR";
    var plans = read(KEY.plans, []).filter(function (p) { return p.id !== editingPlanId; });
    write(KEY.plans, plans);
    if (expandedPlanId === editingPlanId) expandedPlanId = null;
    closePlanEditor();
    renderCustomPlans();
  }

  function renderPerformanceStats(history) {
    var names = uniqueExerciseNames();
    if (!selectedStatExercise || names.indexOf(selectedStatExercise) < 0) selectedStatExercise = names[0] || "";
    E.statExercise.innerHTML = names.map(function (name) {
      return '<option value="' + esc(name) + '"' + (name === selectedStatExercise ? ' selected' : '') + '>' + esc(name) + '</option>';
    }).join("");

    var ex = findExerciseByName(selectedStatExercise) || (selectedStatExercise ? {name:selectedStatExercise} : null);
    if (!ex) {
      E.statMetric.innerHTML = "";
      E.statSummary.innerHTML = "";
      E.statChart.innerHTML = "";
      E.statEmpty.hidden = false;
      return;
    }

    var options = metricOptionsFor(ex);
    if (!selectedStatMetric || !options.some(function (m) { return m.key === selectedStatMetric; })) selectedStatMetric = options[0].key;
    E.statMetric.innerHTML = options.map(function (m) {
      return '<option value="' + m.key + '"' + (m.key === selectedStatMetric ? ' selected' : '') + '>' + esc(m.label) + '</option>';
    }).join("");

    var metric = options.find(function (m) { return m.key === selectedStatMetric; }) || options[0];
    var points = history.slice().reverse().map(function (session) {
      if (!session.details) return null;
      var detail = session.details.find(function (d) { return d.name === selectedStatExercise; });
      if (!detail) return null;
      var value = metricValue(metric.key, detail.sets || []);
      if (value == null) return null;
      return { ts: session.finishedAt, label: new Date(session.finishedAt).toLocaleDateString("ca-ES", { day: "2-digit", month: "short" }), value: value };
    }).filter(Boolean);

    if (!points.length) {
      E.statSummary.innerHTML = "";
      E.statChart.innerHTML = "";
      E.statEmpty.hidden = false;
      return;
    }

    E.statEmpty.hidden = true;
    var first = points[0].value;
    var latest = points[points.length - 1].value;
    var best = Math.max.apply(null, points.map(function (p) { return p.value; }));
    var delta = first ? ((latest - first) / Math.abs(first)) * 100 : 0;

    E.statSummary.innerHTML =
      '<div><small>PRIMER</small><strong>' + formatMetricValue(first, metric.unit) + '</strong></div>' +
      '<div><small>ÚLTIM</small><strong>' + formatMetricValue(latest, metric.unit) + '</strong></div>' +
      '<div><small>MILLOR</small><strong>' + formatMetricValue(best, metric.unit) + '</strong></div>' +
      '<div><small>CANVI</small><strong>' + (first ? (delta >= 0 ? "+" : "") + delta.toFixed(1) + "%" : "—") + '</strong></div>';

    var W = 360, H = 190, L = 34, R = 12, T = 16, B = 34;
    var maxV = Math.max.apply(null, points.map(function (p) { return p.value; }));
    var minV = Math.min.apply(null, points.map(function (p) { return p.value; }));
    var yMin = Math.min(0, minV);
    var span = Math.max(1, maxV - yMin);
    var xStep = points.length > 1 ? (W - L - R) / (points.length - 1) : 0;
    function px(i) { return points.length > 1 ? L + i * xStep : (W + L - R) / 2; }
    function py(v) { return T + (H - T - B) * (1 - (v - yMin) / span); }
    var path = points.map(function (p, i) { return (i ? "L" : "M") + px(i).toFixed(1) + " " + py(p.value).toFixed(1); }).join(" ");
    var circles = points.map(function (p, i) {
      return '<circle cx="' + px(i).toFixed(1) + '" cy="' + py(p.value).toFixed(1) + '" r="4"></circle>';
    }).join("");
    var labels = points.map(function (p, i) {
      if (points.length > 6 && i !== 0 && i !== points.length - 1 && i % Math.ceil(points.length / 5) !== 0) return "";
      return '<text x="' + px(i).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">' + esc(p.label) + '</text>';
    }).join("");
    var yLabels = '<text x="28" y="' + (T + 5) + '" text-anchor="end">' + formatMetricValue(maxV, metric.unit) + '</text>' +
      '<text x="28" y="' + (H - B + 4) + '" text-anchor="end">' + formatMetricValue(yMin, metric.unit) + '</text>';

    E.statChart.innerHTML =
      '<div class="chart-title"><b>' + esc(selectedStatExercise) + '</b><span>' + esc(metric.label) + '</span></div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Evolució de ' + esc(metric.label) + '">' +
      '<line class="chart-gridline" x1="' + L + '" x2="' + (W-R) + '" y1="' + T + '" y2="' + T + '"></line>' +
      '<line class="chart-gridline" x1="' + L + '" x2="' + (W-R) + '" y1="' + (H-B) + '" y2="' + (H-B) + '"></line>' +
      '<path class="chart-line" d="' + path + '"></path><g class="chart-points">' + circles + '</g><g class="chart-labels">' + labels + yLabels + '</g></svg>';
  }

  function renderProgress() {
    var history = read(KEY.history, []);
    var knee = read(KEY.knee, []);
    E.metricSessions.textContent = String(history.length);
    E.metricMinutes.textContent = String(Math.round(history.reduce(function (a, x) { return a + (x.durationSec || 0); }, 0) / 60));
    E.metricSets.textContent = String(history.reduce((sum,x)=>sum+(Number(x.completedSets)||0),0));
    E.metricPain.textContent = String(knee.length ? knee[0].pain : 0) + "/10";
    renderPerformanceStats(history);
    renderWeekly(history);
    renderPRs(history);
    renderGoals(history);
    renderTests();
    renderWeeklyReview();
    E.history.innerHTML = history.length ? history.slice(0, 12).map(function (x) {
      var date = new Date(x.finishedAt).toLocaleDateString("ca-ES", { day: "2-digit", month: "short" });
      return '<div class="history-row"><span>' + date + '</span><b>' + esc(x.planTitle||getDay(x.dayId).title) + (x.recovered ? ' · RECUP.' : '') + '</b><span>' + Math.round((x.durationSec || 0) / 60) + ' min</span></div>';
    }).join("") : '<div class="empty">Encara no hi ha sessions guardades.</div>';
  }

  function saveKnee() {
    var items = read(KEY.knee, []);
    items.unshift({
      at: Date.now(),
      pain: Number(E.pain.value),
      stiffness: Number(E.stiff.value),
      confidence: Number(E.confidence.value),
      note: E.kneeNote.value
    });
    write(KEY.knee, items.slice(0, 50));
    renderProgress();
    E.saveKnee.textContent = "GUARDAT ✓";
    setTimeout(function () { E.saveKnee.textContent = "GUARDAR CHECK-IN"; }, 1200);
  }

  function show(name) {
    if(name!=="workout") stopReaction();
    ["plan", "workout", "calendar", "plans", "progress", "library", "data"].forEach(function (screen) {
      $("screen-" + screen).classList.toggle("active", screen === name);
    });
    E.newGoal.addEventListener("click",function(){
    E.goalEditor.hidden=false;
    E.goalExercise.innerHTML=uniqueExerciseNames().map(function(name){return '<option value="'+esc(name)+'">'+esc(name)+'</option>';}).join("");
    populateGoalMetrics();
  });
  E.goalExercise.addEventListener("change",populateGoalMetrics);
  E.goalCancel.addEventListener("click",function(){E.goalEditor.hidden=true;});
  E.goalSave.addEventListener("click",function(){
    var target=Number(E.goalTarget.value); if(!Number.isFinite(target)||target<=0)return;
    var goals=read(KEY.goals,[]); goals.unshift({id:uid(),exercise:E.goalExercise.value,metric:E.goalMetric.value,target:target,direction:E.goalDirection.value,createdAt:Date.now()});
    write(KEY.goals,goals.slice(0,30)); E.goalTarget.value=""; E.goalEditor.hidden=true; renderGoals(read(KEY.history,[]));
  });
  E.saveTest.addEventListener("click",function(){
    var value=Number(E.testValue.value); if(!Number.isFinite(value)||value<=0)return;
    var tests=read(KEY.tests,[]); tests.unshift({id:uid(),type:E.testType.value,value:value,at:Date.now()}); write(KEY.tests,tests.slice(0,100)); E.testValue.value=""; renderTests();
  });

  Array.from(document.querySelectorAll(".nav [data-screen]")).forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-screen") === name);
    });
    if (name === "plan") renderPlan();
    if (name === "workout") renderWorkout();
    if (name === "calendar") renderCalendar();
    if (name === "plans") renderCustomPlans();
    if (name === "progress") renderProgress();
    if (name === "library") renderLibrary();
    window.scrollTo(0, 0);
  }

  E.start.addEventListener("click", openReadiness);
  E.readinessClose.addEventListener("click", closeReadiness);
  E.skipReadiness.addEventListener("click", function(){ newSession(null); });
  E.confirmReadiness.addEventListener("click", function(){ newSession(readinessPayload()); });
  [E.readyEnergy,E.readySleep,E.readyPain,E.readyStiff,E.readyConfidence].forEach(function(input){
    input.addEventListener("input",function(){
      E.readyEnergyLabel.textContent=E.readyEnergy.value+"/5"; E.readySleepLabel.textContent=E.readySleep.value+"/5";
      E.readyPainLabel.textContent=E.readyPain.value+"/10"; E.readyStiffLabel.textContent=E.readyStiff.value+"/3"; E.readyConfidenceLabel.textContent=E.readyConfidence.value+"/5";
    });
  });
  E.blockWeekPrev.addEventListener("click",function(){changeBlockWeek(-1);});
  E.blockWeekNext.addEventListener("click",function(){changeBlockWeek(1);});
  E.viewSelected.addEventListener("click", function () { basePlanOpen = !basePlanOpen; renderPlan(); if(basePlanOpen) $("base-plan-detail").scrollIntoView({block:"nearest"}); });
  E.finish.addEventListener("click", finishSession);
  E.cancelSession.addEventListener("click", cancelActiveSession);
  E.restPause.addEventListener("click", toggleRestPause);
  E.restClose.addEventListener("click", closeRest);
  Array.from(document.querySelectorAll("[data-rest]")).forEach(function (btn) {
    btn.addEventListener("click", function () { startRest(Number(btn.getAttribute("data-rest"))); });
  });

  E.calPrev.addEventListener("click", function () {
    calendarMonth -= 1;
    if (calendarMonth < 0) { calendarMonth = 11; calendarYear -= 1; }
    renderCalendar();
  });
  E.calNext.addEventListener("click", function () {
    calendarMonth += 1;
    if (calendarMonth > 11) { calendarMonth = 0; calendarYear += 1; }
    renderCalendar();
  });
  E.editorClose.addEventListener("click", closeSessionEditor);
  E.editAddExercise.addEventListener("click", addExerciseToSessionEditor);
  E.saveSessionEdit.addEventListener("click", saveSessionEdit);
  E.deleteSession.addEventListener("click", deleteSession);

  E.newPlan.addEventListener("click", function () { openPlanEditor(null); });


  $('routine-catalog-list').innerHTML=WEEKLY_PLANS.map(w=>'<section class="today-card weekly-plan-card"><h3>'+esc((w.level?w.level+'/5 · ':'')+w.title)+'</h3><p>'+esc(w.description)+'</p><details><summary>Veure setmana · '+w.days.length+' sessions</summary>'+w.days.map(slot=>{const d=ROUTINE_CATALOG.find(x=>x.id===slot.routineId);return '<article class="weekly-plan-day"><h4>'+esc(slot.label+' · '+(d?d.title:'Pendent'))+'</h4>'+(d?'<p>'+esc(d.subtitle)+'</p>'+(slot.note?'<p>'+esc(slot.note)+'</p>':'')+'<details><summary>Veure exercicis</summary>'+[...new Set(d.exercises.map(e=>e.block))].map(b=>'<p><b>'+esc(b)+'</b></p>'+d.exercises.filter(e=>e.block===b).map(e=>'<p>'+esc(e.name+' · '+e.sets+' × '+e.reps)+'</p>').join('')).join('')+'</details><button class="secondary" data-pick-routine="'+esc(d.id)+'" data-pick-week="'+esc(w.id)+'">SELECCIONAR SESSIÓ</button>':'<p>Encara no introduïda.</p>')+'</article>';}).join('')+'</details><button class="primary" data-open-week="'+esc(w.id)+'">OBRIR SETMANA</button></section>').join('');
  $('routine-catalog-list').querySelectorAll('[data-pick-routine]').forEach(b=>b.onclick=()=>{selectWeek(b.dataset.pickWeek,b.dataset.pickRoutine,true);show('plan');});
  $('routine-catalog-list').querySelectorAll('[data-open-week]').forEach(b=>b.onclick=()=>{selectWeek(b.dataset.openWeek);show('plan');});
  E.planEditorClose.addEventListener("click", closePlanEditor);
  E.savePlan.addEventListener("click", savePlan);
  E.deletePlan.addEventListener("click", deletePlan);

  Array.from(document.querySelectorAll(".nav [data-screen]")).forEach(function (btn) {
    btn.addEventListener("click", function () { show(btn.getAttribute("data-screen")); });
  });

  E.pain.addEventListener("input", function () { E.painLabel.textContent = E.pain.value + "/10"; });
  E.stiff.addEventListener("input", function () { E.stiffLabel.textContent = E.stiff.value + "/3"; });
  E.confidence.addEventListener("input", function () { E.confidenceLabel.textContent = E.confidence.value + "/5"; });
  E.statExercise.addEventListener("change", function () {
    selectedStatExercise = E.statExercise.value;
    selectedStatMetric = "";
    renderProgress();
  });
  E.statMetric.addEventListener("change", function () {
    selectedStatMetric = E.statMetric.value;
    renderProgress();
  });
  E.tempoStart.addEventListener("click",toggleTempo);
  E.tempoStop.addEventListener("click",closeTempo);
  E.exportData.addEventListener("click",exportBackup);
  document.getElementById('import-data').addEventListener('click',()=>document.getElementById('backup-file').click());
  document.getElementById('backup-file').addEventListener('change',async function(){
    const status=document.getElementById('import-status'),file=this.files[0];if(!file)return;
    try {
      const backup=JSON.parse(await file.text());
      if(!backup || !Array.isArray(backup.history) || !Array.isArray(backup.knee))throw Error('No és una còpia de seguretat d’Olympus.');
      const names=['history','knee','readiness','plans','goals','tests','weeklyReviews','scheduled'];
      const staged={};
      names.forEach(name=>{
        if(backup[name]!=null&&!Array.isArray(backup[name]))throw Error('Camp invàlid: '+name);
        const incoming=backup[name]||[];
        if(incoming.some(x=>!x||typeof x!=='object'||Array.isArray(x)))throw Error('Registre invàlid: '+name);
        const current=read(KEY[name],[]),seen=new Set();
        const identity=x=>x.id || (name==='weeklyReviews'?String(x.weekStart):name==='plans'?x.name:JSON.stringify([x.at,x.dayId,x.startedAt,x.finishedAt,x.type,x.exercise,x.value]));
        const merged=[];current.concat(incoming).forEach(x=>{const key=identity(x);if(!seen.has(key)){seen.add(key);merged.push(x);}});staged[KEY[name]]=merged;
      });
      if(backup.active && !read(KEY.active,null)) {
        if(!Array.isArray(backup.active.sets)||!(ROUTINE_CATALOG.some(d=>d.id===backup.active.dayId)||(backup.active.planSnapshot&&backup.active.planSnapshot.id===backup.active.dayId&&Array.isArray(backup.active.planSnapshot.exercises))))throw Error('Sessió activa invàlida.');
        staged[KEY.active]=backup.active;
      }
      if(!localStorage.getItem(KEY.blockWeek)&&backup.blockWeek!=null)staged[KEY.blockWeek]=Math.max(1,Math.min(12,Number(backup.blockWeek)||1));
      const originals={};Object.keys(staged).forEach(k=>originals[k]=localStorage.getItem(k));
      try{Object.entries(staged).forEach(([key,value])=>localStorage.setItem(key,JSON.stringify(value)));}
      catch(e){Object.entries(originals).forEach(([key,value])=>value==null?localStorage.removeItem(key):localStorage.setItem(key,value));throw Error('No hi ha prou espai; cap dada s’ha reemplaçat.');}
      if(staged[KEY.active]){active=read(KEY.active,null);if(!active.planSnapshot)active.planSnapshot=JSON.parse(JSON.stringify(LEGACY_DAYS.find(d=>d.id===active.dayId)||getDay(active.dayId)));write(KEY.active,active);startElapsed();scheduleRest();renderWorkout();}
      status.textContent='Còpia importada. '+read(KEY.history,[]).length+' sessions guardades. Les dades existents es conserven; les coincidències mantenen la versió d’aquest dispositiu.';
      renderCalendar();renderProgress();renderCustomPlans();renderHomeIntelligence();
    }catch(e){status.textContent='No s’ha importat: '+e.message;}
    this.value='';
  });
  E.saveWeeklyReview.addEventListener("click",saveWeeklyReviewData);
  E.copyWeeklySummary.addEventListener("click",copyWeeklySummaryText);
  E.saveKnee.addEventListener("click", saveKnee);

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      renderRest();
      renderWorkout();
      renderCalendar();
    }
  });
  window.addEventListener("focus", function () { renderRest(); });

  document.querySelectorAll('[data-open-data]').forEach(btn=>btn.onclick=()=>show('data'));
  $('data-back').onclick=()=>show('progress');
  ['library-search','library-category','library-equipment'].forEach(id=>$(id).addEventListener('input',renderLibrary));
  $('library-back').onclick=()=>{replacementIndex=null;show('workout');};
  document.querySelector('[data-screen="library"]').addEventListener('click',()=>openLibrary(null));
  renderPlan();
  renderHomeIntelligence();
  renderWorkout();
  renderCalendar();
  renderCustomPlans();
  renderProgress();

  if (active) {
    startElapsed();
    scheduleRest();
  }
})();



