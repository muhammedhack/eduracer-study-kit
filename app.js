'use strict';
const $ = id => document.getElementById(id);
const key = 'eduracer.study-kit.v1';
let data = {}, lang = 0, active = 0, saved = true, calculator = false;
const responses = {}, reviewed = new Set();
let courses = [{semester:1,credits:4,points:8},{semester:1,credits:2,points:7}];
try {
  const state = JSON.parse(localStorage.getItem(key));
  if (state && typeof state.records === 'object' && state.records) {
    data = state.records;
    lang = state.lang === 1 ? 1 : 0;
    active = Math.max(0, studyUnits.findIndex(u => u.id === state.unit));
  }
} catch { saved = false; }
const t = (en,ml) => lang ? ml : en;
const txt = pair => pair[lang].replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function persist() {
  try {
    localStorage.setItem(key,JSON.stringify({records:data,lang,unit:studyUnits[active].id}));
    saved = true;
  } catch { saved = false; }
}
function render() {
  document.documentElement.lang = t('en','ml');
  $('lang').textContent = t('മലയാളം','English');
  $('lang').lang = t('ml','en');
  $('study').textContent = t('Study & quiz','പഠനവും ക്വിസും');
  $('calc').textContent = t('GPA calculator','ഗ്രേഡ് കണക്കാക്കാം');
  $('study').setAttribute('aria-pressed', !calculator);
  $('calc').setAttribute('aria-pressed', calculator);
  $('clear').textContent = t('Reset study progress','പഠനപുരോഗതി മായ്ക്കുക');
  $('clear').hidden = calculator;
  $('info').textContent = calculator ? t('Grade entries stay in this tab until reload.','പേജ് വീണ്ടും തുറക്കുമ്പോൾ ഗ്രേഡുകൾ മായും.') :
    saved ? t('Study progress stays in this browser.','പഠനപുരോഗതി ഈ ബ്രൗസറിൽ മാത്രം സൂക്ഷിക്കുന്നു.') : t('Storage unavailable. Progress lasts until reload.','പേജ് വീണ്ടും തുറക്കുമ്പോൾ പഠനപുരോഗതി മായും.');
  if (calculator) return renderGrades();
  const u = studyUnits[active], read = !!data[u.id]?.read;
  const p = StudyKit.progress(studyUnits,data);
  const answers = responses[u.id] ??= Array(u.questions.length).fill(null);
  const graded = reviewed.has(u.id) ? StudyKit.grade(u.questions,answers) : null;
  const best = data[u.id]?.best;
  $('content').innerHTML =
    '<article><div class="eyebrow">'+t('Sociology · Unit ','സമൂഹശാസ്ത്രം · യൂണിറ്റ് ')+(active+1)+'</div><h1>'+txt(u.title)+'</h1>'+
    u.paragraphs.map(pair=>'<p>'+txt(pair)+'</p>').join('')+
    '<button id="read" aria-pressed="'+read+'" class="'+(read?'selected':'')+'">'+(read?t('✓ Read · Undo','✓ വായിച്ചു · മാറ്റുക'):t('Mark as read','വായിച്ചു കഴിഞ്ഞു'))+'</button>'+
    '<hr><div class="row"><h2>'+t('Quick quiz','ചെറു ക്വിസ്')+'</h2><small>'+(best==null?'':t('Best score ','മികച്ച സ്കോർ ')+best+'/'+u.questions.length)+'</small></div>'+
    '<form id="quiz">'+u.questions.map((q,i)=>'<fieldset><legend>'+(i+1)+'. '+txt(q.prompt)+'</legend>'+
      q.options.map((opt,j)=>'<label><input type="radio" required name="q'+i+'" value="'+j+'" '+(answers[i]===j?'checked':'')+(graded?' disabled':'')+'>'+txt(opt)+'</label>').join('')+
      (graded?'<p class="feedback '+(graded.correct[i]?'':'error')+'">'+(graded.correct[i]?t('Correct. ','ശരിയാണ്. '):t('Answer — ','ഉത്തരം — ')+txt(q.options[q.key])+'. ')+txt(q.why)+'</p>':'')+'</fieldset>').join('')+
    '<div id="score" role="status" tabindex="-1">'+(graded?t('Score ','സ്കോർ ')+graded.score+' / '+graded.count:'')+'</div>'+
    '<div class="actions"><button class="primary" type="submit">'+(graded?t('Try again','വീണ്ടും ശ്രമിക്കുക'):t('Check answers','ഉത്തരങ്ങൾ പരിശോധിക്കുക'))+'</button>'+
    '<button id="next" type="button">'+(active+1===studyUnits.length?t('First unit','ആദ്യ യൂണിറ്റ്'):t('Next unit','അടുത്ത യൂണിറ്റ്'))+' →</button></div></form></article>'+
    '<aside><div class="card dark"><h2>'+t('Your progress','പഠനപുരോഗതി')+' · '+p.percent+'%</h2><progress aria-label="'+t('Reading progress','വായന')+'" max="100" value="'+p.percent+'"></progress><small>'+p.count+'/'+studyUnits.length+t(' read · ',' വായിച്ചു · ')+p.tried+'/'+studyUnits.length+t(' quizzes tried',' ക്വിസുകൾ ചെയ്തു')+'</small></div>'+
    '<div class="card"><h2>'+t('Units','യൂണിറ്റുകൾ')+'</h2>'+studyUnits.map((v,i)=>'<button class="unit" aria-pressed="'+(i===active)+'">'+(data[v.id]?.read?'✓ ':i+1+'. ')+txt(v.title)+'</button>').join('')+'</div></aside>';
  function selectUnit(i) { active=i; persist(); render(); window.scrollTo(0,0); }
  document.querySelectorAll('.unit').forEach((button,i)=>button.onclick=()=>selectUnit(i));
  $('next').onclick=()=>selectUnit((active+1)%studyUnits.length);
  $('read').onclick=()=>{data[u.id]={...data[u.id],read:!read};persist();render();$('read').focus();};
  $('quiz').onchange=e=>{answers[Number(e.target.name.slice(1))]=Number(e.target.value);};
  $('quiz').onsubmit=e=>{
    e.preventDefault();
    if (graded) {reviewed.delete(u.id); answers.fill(null);}
    else {data=StudyKit.record(data,u,answers);reviewed.add(u.id);persist();}
    render();
    if(graded) $('quiz').querySelector('input').focus();
    else $('score').focus();
  };
}
function renderGrades() {
  const sem=t('Semester','സെമസ്റ്റർ'), cr=t('Credits','ക്രെഡിറ്റ്'), gp=t('Points','ഗ്രേഡ് പോയിന്റ്');
  $('content').innerHTML='<article><div class="eyebrow">'+t('Grade planner','ഗ്രേഡ് കണക്കുകൂട്ടൽ')+'</div><h1>SGPA & CGPA</h1><p>'+
    t('Replace the sample rows with one entry per course. Use grade points from 0 to 10, not marks out of 100.','മാതൃകയ്ക്ക് പകരം ഓരോ വിഷയത്തിന്റെയും സെമസ്റ്റർ, ക്രെഡിറ്റ്, 0 മുതൽ 10 വരെയുള്ള ഗ്രേഡ് പോയിന്റ് എന്നിവ നൽകുക.')+'</p>'+
    '<div class="marks"><small>'+sem+'</small><small>'+cr+'</small><small>'+gp+'</small></div>'+
    courses.map((r,i)=>'<div class="marks"><select aria-label="'+sem+' '+(i+1)+'">'+Array.from({length:12},(_,k)=>'<option '+(r.semester===k+1?'selected':'')+'>'+(k+1)+'</option>').join('')+'</select>'+
    '<input type="number" inputmode="decimal" min="0.01" step="any" max="1000" aria-label="'+cr+' '+(i+1)+'" value="'+r.credits+'">'+
    '<input type="number" inputmode="decimal" min="0" max="10" step="any" aria-label="'+gp+' '+(i+1)+'" value="'+r.points+'">'+
    '<button aria-label="'+t('Remove course','വിഷയം നീക്കുക')+' '+(i+1)+'">×</button></div>').join('')+
    '<div class="actions"><button class="primary" id="add">+ '+t('Add course','വിഷയം ചേർക്കുക')+'</button><button id="blank">'+t('Clear rows','വരികൾ മായ്ക്കുക')+'</button></div><output id="terms"></output></article>'+
    '<aside><div class="card dark"><small>'+t('Estimated CGPA','ഏകദേശ CGPA')+'</small><output id="overall"></output></div><div class="card"><h2>'+t('How it works','കണക്കാക്കുന്ന വിധം')+'</h2><small>'+
    t('Sum of credits × points for each course, divided by total credits. Check your university rules for repeats, exemptions and rounding.','ഓരോ വിഷയത്തിന്റെയും ക്രെഡിറ്റും ഗ്രേഡ് പോയിന്റും ഗുണിച്ച് ലഭിക്കുന്ന തുകകളുടെ ആകെത്തുക മൊത്തം ക്രെഡിറ്റ് കൊണ്ട് ഹരിക്കുക. സർവകലാശാലയുടെ പ്രത്യേക നിയമങ്ങൾ പരിശോധിക്കുക.')+'</small></div></aside>';
  function update() {
    try {
      const groups=Array.from({length:12},(_,i)=>courses.filter(r=>r.semester===i+1)).filter(g=>g.length);
      const res=StudyKit.summary(groups);
      $('overall').textContent=res.overall.gpa.toFixed(2);
      $('terms').innerHTML=res.semesters.map((s,i)=>sem+' '+groups[i][0].semester+' · SGPA '+s.gpa.toFixed(2)+' · '+s.credits+' '+cr).join('<br>');
    } catch {
      $('overall').textContent='—';
      $('terms').textContent=t('Enter positive credits and 0–10 points for each course.','ഓരോ വിഷയത്തിനും പൂജ്യത്തിൽ കൂടുതൽ ക്രെഡിറ്റും 0 മുതൽ 10 വരെ പോയിന്റും നൽകുക.');
    }
  }
  document.querySelectorAll('article .marks select').forEach((s,i)=>{
    s.onchange=()=>{courses[i].semester=Number(s.value);update();};
    const row=s.parentElement;
    row.querySelectorAll('input').forEach((field,j)=>field.oninput=()=>{
      courses[i][j?'points':'credits']=field.value===''?'':field.valueAsNumber;
      update();
    });
    row.querySelector('button').onclick=()=>{courses.splice(i,1);renderGrades();};
  });
  $('add').onclick=()=>{courses.push({semester:courses.at(-1)?.semester||1,credits:'',points:''});renderGrades();document.querySelectorAll('.marks select')[courses.length-1].focus();};
  $('blank').onclick=()=>{courses=[{semester:1,credits:'',points:''}];renderGrades();};
  update();
}
$('study').onclick=()=>{calculator=false;render();};
$('calc').onclick=()=>{calculator=true;render();};
$('lang').onclick=()=>{lang=1-lang;persist();render();};
$('clear').onclick=()=>{
  if(!confirm(t('Clear read marks and quiz scores on this browser?','ഈ ബ്രൗസറിലെ വായനാ അടയാളങ്ങളും ക്വിസ് ഫലങ്ങളും മായ്ക്കണോ?')))return;
  data={}; reviewed.clear(); for (const id in responses) delete responses[id];
  active=0;persist();render();
};
render();
