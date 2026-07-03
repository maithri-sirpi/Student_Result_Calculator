// Student Result Calculator logic
// Keep required functions and scope examples (scope demos are logged only)

// Global scope example
var schoolName = 'Sunrise Academy'; // global (var) - retained for requirement

// Welcome function with default parameter (kept as required, not used in UI)
function welcomeStudent(name = 'Student'){
  console.log(`Welcome, ${name}`);
  return `Welcome, ${name}`;
}

// Function Declaration: calculates total and average using a for loop
function calculateAverage(marks){
  let total = 0;
  let count = 0;
  // use a for loop with continue and break as required
  for(let i = 0; i < marks.length; i++){
    const m = Number(marks[i]);
    // skip marks equal to 0
    if(m === 0){
      continue; // requirement: continue
    }
    // stop if invalid mark >100
    if(m > 100){
      return { total, average: count ? (total / count) : 0, count, stopped:true, invalidMark:m };
    }
    total += m;
    count++;
  }
  const average = count ? (total / count) : 0;
  return { total, average, count, stopped:false };
}

// Function Expression: getGrade using switch
const getGrade = function(avg){
  switch(true){
    case (avg >= 90): return 'A+';
    case (avg >= 80): return 'A';
    case (avg >= 70): return 'B';
    case (avg >= 60): return 'C';
    case (avg >= 50): return 'D';
    default: return 'F';
  }
};

// Arrow Function: checkResult
const checkResult = (avg) => (avg >= 40 ? 'PASS' : 'FAIL');

// Function-scope and block-scope examples (logged only)
function scopeExamples(){
  function functionScopeDemo(){
    var teacher = 'Mrs. Alvarez'; // function-scoped (var)
    if(true){
      let semester = 'Summer'; // block-scoped
      const year = 2026; // block-scoped
      console.log('Function scope example:', teacher);
      console.log('Block scope example:', semester, year);
    }
  }
  functionScopeDemo();
}
scopeExamples();

// ---- UI wiring ----
const createBtn = document.getElementById('createFields');
const calcBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const fieldsArea = document.getElementById('fieldsArea');
const calcMessage = document.getElementById('calcMessage');
const resultCard = document.getElementById('resultCard');

// Validation elements
const errName = document.getElementById('errName');
const errRoll = document.getElementById('errRoll');
const errNum = document.getElementById('errNum');

// Output elements
const outName = document.getElementById('outName');
const outRoll = document.getElementById('outRoll');
const outTotal = document.getElementById('outTotal');
const outAvg = document.getElementById('outAvg');
const outGrade = document.getElementById('outGrade');
const outResult = document.getElementById('outResult');
const gradeBadge = document.getElementById('gradeBadge');
const finalBadge = document.getElementById('finalBadge');

// helper: clear validation
function clearValidation(){ errName.textContent=''; errRoll.textContent=''; errNum.textContent=''; calcMessage.textContent=''; }

// Create dynamic subject fields
createBtn.addEventListener('click', ()=>{
  clearValidation();
  fieldsArea.innerHTML = '';
  const n = Number(document.getElementById('numSubjects').value);
  if(!n || n < 1 || n > 10){ errNum.textContent = 'Number of subjects must be between 1 and 10.'; return; }

  // smoothly add fields
  const fragment = document.createDocumentFragment();
  for(let i=1;i<=n;i++){
    const row = document.createElement('div');
    row.className = 'subject-row';
    const label = document.createElement('label'); label.textContent = `Subject ${i}`;
    const input = document.createElement('input');
    input.type = 'number'; input.min = '0'; input.max = '100'; input.value = '0'; input.dataset.index = i-1;
    row.appendChild(label); row.appendChild(input);
    fragment.appendChild(row);
  }
  fieldsArea.appendChild(fragment);
});

// Reset
resetBtn.addEventListener('click', ()=>{
  document.getElementById('studentName').value='';
  document.getElementById('roll').value='';
  document.getElementById('numSubjects').value='5';
  fieldsArea.innerHTML='';
  clearValidation();
  hideResult();
});

// Calculate
calcBtn.addEventListener('click', ()=>{
  clearValidation();
  hideResult();

  const name = document.getElementById('studentName').value.trim();
  const roll = document.getElementById('roll').value.trim();
  const n = Number(document.getElementById('numSubjects').value);
  let valid=true;
  if(!name){ errName.textContent = 'Student name is required.'; valid=false; }
  if(!roll){ errRoll.textContent = 'Roll number is required.'; valid=false; }
  if(!n || n < 1 || n > 10){ errNum.textContent = 'Number of subjects must be between 1 and 10.'; valid=false; }
  const inputs = fieldsArea.querySelectorAll('input');
  if(inputs.length === 0){ calcMessage.textContent = 'Please create subject fields first.'; valid=false; }
  if(!valid) return;

  // collect marks
  const marks = Array.from(inputs).map(i=> i.value === '' ? 0 : Number(i.value));

  // show progress bar briefly
  showProgress();

  // perform calculation (same assignment logic preserved)
  const res = calculateAverage(marks); // uses for/continue/break
  if(res.stopped){
    // validation message displayed inline
    calcMessage.textContent = `Processing stopped: a mark greater than 100 was found (${res.invalidMark}). Results up to that point are shown.`;
  } else if(res.count === 0){
    calcMessage.textContent = 'No valid marks provided (all marks are 0).';
  } else {
    calcMessage.textContent = `Processed ${res.count} subject(s).`;
  }

  const avg = Number(res.average.toFixed(2));
  const grade = getGrade(avg);
  const final = checkResult(avg);// PASS/FAIL

  // display
  outName.textContent = name;
  outRoll.textContent = roll;
  outTotal.textContent = res.total;
  outAvg.textContent = avg;
  setGradeBadge(grade);
  setFinalBadge(final);

  // show result card with animation
  showResult();
});

function showResult(){ resultCard.classList.add('show'); resultCard.setAttribute('aria-hidden','false'); }
function hideResult(){ resultCard.classList.remove('show'); resultCard.setAttribute('aria-hidden','true'); gradeBadge.textContent='-'; finalBadge.textContent='-'; outName.textContent='-'; outRoll.textContent='-'; outTotal.textContent='-'; outAvg.textContent='-'; }

function setGradeBadge(grade){ gradeBadge.textContent = grade; gradeBadge.className = 'badge'; switch(grade){ case 'A+': gradeBadge.classList.add('grade-Aplus'); break; case 'A': gradeBadge.classList.add('grade-A'); break; case 'B': gradeBadge.classList.add('grade-B'); break; case 'C': gradeBadge.classList.add('grade-C'); break; case 'D': gradeBadge.classList.add('grade-D'); break; default: gradeBadge.classList.add('grade-F'); break; }}

function setFinalBadge(final){ finalBadge.textContent = final; finalBadge.className = 'badge'; if(final === 'PASS'){ finalBadge.classList.add('pass'); } else { finalBadge.classList.add('fail'); }}

// simple progress indicator (optional): fades message then hides after short delay
function showProgress(){ calcMessage.textContent = 'Calculating...'; setTimeout(()=>{ /* nothing more complex needed */ }, 300); }

// Initialize default state: create fields with default value
document.addEventListener('DOMContentLoaded', ()=>{ document.getElementById('createFields').click(); });

