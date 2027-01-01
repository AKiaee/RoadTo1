const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].map(match => match[2]).filter(source => source.trim());
assert.ok(scripts.length, 'Expected application JavaScript in index.html');
const source = scripts.join('\n');
new vm.Script(source, { filename: 'BrainOS inline JavaScript' });

const staticHtml = html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');
const ids = [...staticHtml.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
assert.deepEqual(duplicateIds, [], 'Static HTML must not contain duplicate IDs');
assert.ok(!html.includes('مرور فلش‌کارت‌ها'), 'The study planner should not suggest flashcards');
// Removed dashboard panels must stay absent from every page renderer.
assert.ok(!source.includes('${renderPrivateCoach()}'), 'Private coaching must not mount in the UI');
assert.ok(!source.includes('${renderPhoneShield()}'), 'Phone challenge must not mount in the UI');
assert.ok(!source.includes('${esc(dailyQuote())}'), 'Daily quote must not mount in the UI');
assert.ok(!source.includes('void loadPrivateCoach(user);'), 'Sign-in must not fetch retired coaching cards');
assert.match(source, /window\.supabase&&typeof window\.supabase\.createClient/, 'Supabase must be optional so local mode can start');
assert.match(source, /cloud\.auth\.verifyOtp\(\{email,token,type:'email'\}\)/, 'Signup confirmation must verify the email OTP');
assert.match(staticHtml, /id="authOtpPanel"/, 'Signup UI must contain a hidden OTP panel');
assert.match(staticHtml, /autocomplete="one-time-code"/, 'OTP input must support one-time-code autofill');

const elements = new Map();
function element(key = '') {
  if (elements.has(key)) return elements.get(key);
  const value = {
    value: '', textContent: '', innerHTML: '', hidden: false, disabled: false,
    checked: false, isConnected: true, style: {}, dataset: {},
    classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
    addEventListener() {}, removeEventListener() {}, focus() {}, click() {},
    append() {}, replaceChildren() {}, setAttribute() {}, getAttribute() { return null; },
    closest() { return null; }
  };
  elements.set(key, value);
  return value;
}
const memory = new Map();
const localStorage = {
  getItem(key) { return memory.has(key) ? memory.get(key) : null; },
  setItem(key, value) { memory.set(key, String(value)); },
  removeItem(key) { memory.delete(key); }
};
const document = {
  querySelector: element,
  querySelectorAll() { return []; },
  addEventListener() {},
  createElement(tag) { return element('created:' + tag + ':' + elements.size); },
  body: element('body'),
  documentElement: element('html'),
  baseURI: 'https://akiaee.github.io/RoadTo1/'
};
document.body.append = () => {};
document.documentElement.style.setProperty = () => {};
const window = {
  supabase: null, document, localStorage, location: { href: document.baseURI },
  addEventListener() {}, removeEventListener() {}, scrollTo() {},
  matchMedia() { return { matches: false }; }
};
const context = {
  window, document, localStorage, console: { log() {}, warn() {}, error() {} },
  setInterval() { return 1; }, clearInterval() {}, setTimeout() { return 1; }, clearTimeout() {},
  requestAnimationFrame() { return 1; }, cancelAnimationFrame() {},
  confirm() { return true; }, alert() {}, Date, Math, JSON, Intl, Number, String,
  Object, Array, Map, Set, Promise, RegExp, URL, structuredClone, Blob: class Blob {},
  navigator: { userAgent: 'Node test' }, performance: { now() { return 0; } }
};
window.setTimeout = context.setTimeout;
window.clearTimeout = context.clearTimeout;
window.setInterval = context.setInterval;
window.clearInterval = context.clearInterval;
vm.createContext(context);
new vm.Script(source, { filename: 'BrainOS runtime' }).runInContext(context, { timeout: 5000 });

assert.equal(vm.runInContext('validBackup(fresh())', context), true, 'Fresh state must pass backup validation');
vm.runInContext('timeH=10;timeM=59;stepTime("m",1)', context);
assert.equal(vm.runInContext('clockValue(timeH,timeM)', context), '11:00', 'Minute step must carry into the hour');
vm.runInContext('timeH=0;timeM=0;stepTime("m",-1)', context);
assert.equal(vm.runInContext('clockValue(timeH,timeM)', context), '23:59', 'Minute step must borrow across midnight');

vm.runInContext("selected=today();state.days[selected]={type:'free',tasks:[t('06:00','07:00','study','Block A',''),t('07:00','08:00','study','Block B',''),t('22:00','06:00','sleep','Sleep','')],done:{},logs:[],goals:['','',''],habits:{},target:420};", context);
const shift = vm.runInContext('calculateScheduleShift("day","07:00",30)', context);
assert.equal(shift.error, undefined, 'A shift at a task boundary should be valid');
assert.equal(shift.affected.length, 1, 'Only the suffix should move');
context.shift = shift;
const filled = vm.runInContext('fillScheduleGaps(shift.projected,shift.anchor)', context);
context.filled = filled;
assert.equal(vm.runInContext('scheduleGaps(filled,shift.anchor).length', context), 0, 'Applying a group shift must leave no unassigned gaps');
const inside = vm.runInContext('calculateScheduleShift("day","07:30",30)', context);
assert.match(inside.error, /داخل فعالیت/, 'A shift starting inside a task must be rejected clearly');
vm.runInContext("state.days[selected].tasks[1].start='06:30';state.days[selected].tasks[1].end='07:30'", context);
const overlap = vm.runInContext('calculateScheduleShift("day","07:30",30)', context);
assert.match(overlap.error, /هم‌پوشانی/, 'A group shift must reject a schedule that already overlaps');

vm.runInContext("state.days[selected].tasks[1].start='07:00';state.days[selected].tasks[1].end='08:00'", context);
vm.runInContext('setD("target",1200)', context);
assert.equal(vm.runInContext('day().target', context), 900, 'Daily target must be clamped to 900 minutes');
vm.runInContext('state.target=1200;sanitizeState(state)', context);
assert.equal(vm.runInContext('state.target', context), 900, 'Stored default target must be sanitized');

for (const [selector, value] of [
  ['#quickLogTitle', 'Unit test log'], ['#quickLogMinutes', '25'],
  ['#quickLogStart', '18:00'], ['#quickLogFocus', '7'],
  ['#quickLogEnergy', '6'], ['#quickLogOutput', 'test output']
]) element(selector).value = value;

let dismissed=0;const backdrop=element('test-backdrop'),child=element('test-child');
context.testBackdrop=backdrop;context.testDismiss=()=>{dismissed++};
vm.runInContext('bindSafeBackdrop(testBackdrop,testDismiss)',context);
// Backdrop dismissal is intentionally disabled: explicit close controls only.
assert.equal(backdrop.onpointerdown,null,'Backdrop pointer down must not dismiss');
assert.equal(backdrop.onpointerup,null,'Backdrop pointer up must not dismiss');
assert.equal(backdrop.onpointercancel,null,'Backdrop pointer cancel must not dismiss');
assert.equal(backdrop.onclick,null,'Backdrop click must not dismiss');
assert.equal(dismissed,0,'Backdrop does not dismiss the dialog');
// Private coaching must never render in local mode or across accounts.
vm.runInContext("coachingCards=[{group:'test',title:'Private test card',action:'<img src=x onerror=alert(1)>'}];coachingAccount='owner';cloudUser={id:'other'};cloudReady=true",context);
assert.equal(vm.runInContext('renderPrivateCoach()',context),'','Other accounts must not see cards');
vm.runInContext("cloudUser={id:'owner'}",context);
const privateHtml=vm.runInContext('renderPrivateCoach()',context);
assert.ok(privateHtml.includes('Private test card'),'Owner can see coaching cards');
assert.ok(!privateHtml.includes('<img src=x onerror=alert(1)>'),'Coaching content must be escaped');
vm.runInContext("cloudReady=false;cloudUser=null;coachingAccount=null;coachingCards=[]",context);
assert.equal(vm.runInContext('renderPrivateCoach()',context),'','Local mode must not show private coaching');
const plans=[
 ['07:00','23:00',360,60,{commitments:'09:00-10:01 | A\n10:07-10:45 | B',rest:15,longRest:30}],
 ['07:00','23:00',360,60,{commitments:'09:01-09:07 | A\n09:13-09:30 | B'}],
 ['09:00','01:00',480,75,{commitments:'12:00-16:00 | A',energy:'evening'}],
 ['08:00','00:00',300,60,{}]
];
for(const p of plans){context.planArgs=p;const result=vm.runInContext('buildAuto(...planArgs)',context);assert.equal(result.error,undefined,'Planner builds valid plan: '+p[0]+' '+p[1]);context.result=result;assert.equal(vm.runInContext('scheduleOverlapKeys(result.tasks).length',context),0,'Planner produces no overlaps');assert.equal(vm.runInContext('scheduleGaps(result.tasks).length',context),0,'Planner fills all awake gaps')}
vm.runInContext('page="focus";state.days[selected].done={};',context);
const taskIds=vm.runInContext('day().tasks.map(x=>x.id)',context);context.taskId=taskIds[0];
vm.runInContext('toggleTask(taskId,true)',context);assert.equal(vm.runInContext('day().done[taskId]',context),true,'Completion marks only requested task');
assert.equal(vm.runInContext('Object.keys(day().done).length',context),1,'No unrelated task marked');
vm.runInContext('toggleTask(taskId,false)',context);assert.equal(vm.runInContext('Object.keys(day().done).length',context),0,'Unchecking removes completion');

let resetCalls = 0;
context.save = () => true;
context.closeModal = () => {};
context.render = () => {};
context.askTimerReset = () => { resetCalls += 1; };
vm.runInContext('saveQuickLog(null,false)', context);
assert.equal(resetCalls, 0, 'Manual quick logging must not reset an unrelated running timer');
vm.runInContext('saveQuickLog(null,true)', context);
assert.equal(resetCalls, 1, 'A log created from a finished timer may ask to reset it');

context.render = () => {};
vm.runInContext('continueLocalMode()', context);
assert.equal(element('#authGate').hidden, true, 'Local mode must dismiss the cloud login gate');
assert.equal(element('#signOutBtn').hidden, true, 'Local mode must not show a cloud sign-out action');


assert.equal(vm.runInContext("friendlyAuthError({code:'invalid_credentials'}).includes('درست نیست')",context),true,'Authentication errors are localized');
vm.runInContext("useAccountStorage({id:'test-account-a'});state.target=321;localStorage.setItem(storageKey,JSON.stringify(state));localStorage.setItem(recoveryKey,'account-a-recovery')",context);
vm.runInContext("useAccountStorage({id:'test-account-b'})",context);
assert.equal(vm.runInContext('state.target',context),420,'New accounts begin with a fresh state');
assert.equal(vm.runInContext('localStorage.getItem(recoveryKey)',context),null,'Recovery snapshot is account-specific');
vm.runInContext("useAccountStorage({id:'test-account-a'})",context);
assert.equal(vm.runInContext('state.target',context),321,'Returning account retains its own local state');
assert.equal(vm.runInContext('localStorage.getItem(recoveryKey)',context),'account-a-recovery','Returning account retains its own recovery');
vm.runInContext('useAccountStorage(null)',context);
assert.equal(vm.runInContext("storageKey.endsWith('-guest')",context),true,'Guest mode is separate from signed-in accounts');
assert.doesNotMatch(source,/\balert\(/,'Native error alerts should be replaced with themed feedback');
console.log('BrainOS checks passed: syntax, static IDs, offline mode, time picker, target validation, logging, and group shifts.');

// 30-day curriculum coverage, schedule invariants and safe offline merges.
assert.equal(vm.runInContext('ROAD_ML.length',context),30);
assert.equal(vm.runInContext('ROAD_DEEP.length',context),30);
assert.equal(vm.runInContext("Array.from({length:30},(_,i)=>{const date=roadDateAt(i),p=roadBuild(date,roadDefaults(date));if(p.error)return date+': '+p.error;return p.tasks.reduce((n,t)=>n+duration(t),0)===1440&&p.tasks.filter(t=>t.cat==='study').reduce((n,t)=>n+duration(t),0)===p.target&&p.tasks.every((t,j)=>!j||p.tasks[j-1].end===t.start)&&roadExam(date).length===5?true:date}).filter(x=>x!==true).join(',')",context),'');
assert.equal(vm.runInContext("offlineMerge({a:1,b:1},{a:2,b:1},{a:1,b:3}).ok",context),true);
assert.equal(vm.runInContext("offlineMerge({a:1},{a:2},{a:3}).ok",context),false);

assert.equal(vm.runInContext('ROAD_CODE.length',context),30);
assert.equal(vm.runInContext("new Set(ROAD_CODE.map(c=>c[0])).size",context),30);
assert.equal(vm.runInContext("ROAD_CODE.every(c=>c.length===10)&&['clean','dirty','none'].every(k=>ROAD_CODE.some(c=>c[2]===k))",context),true);
assert.equal(vm.runInContext("Array.from({length:30},(_,i)=>{const d=roadDateAt(i),p=roadBuild(d,roadDefaults(d));return !p.error&&p.tasks.some(t=>t.title.startsWith('کارگاه کد | '))&&JSON.parse(codeNotebook(i)).nbformat===4&&codeScript(i).includes('def score(')}).every(Boolean)",context),true);

assert.equal(vm.runInContext('ROAD_DRILLS.length',context),10);

assert.equal(vm.runInContext('ROAD_TRANSFER.length',context),3);
assert.equal(vm.runInContext("ROAD_TRANSFER.every((c,j)=>JSON.parse(transferNotebook(j)).nbformat===4&&transferScript(j).includes('class TransferMLP')&&transferForDay(c.day,true).includes(c.title))",context),true);
