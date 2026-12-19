// State and event tests with a small DOM stub. Browser layout still needs a visual check.
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const assert = require('node:assert/strict');

function setup(storage = new Map(), disabled = false) {
  const elements = {}, get = id => elements[id] ??= { setAttribute() {}, focus() {} };
  const sandbox = {
    document: { getElementById:get, documentElement:{}, querySelectorAll:()=>[] },
    window: {scrollTo() {}}, confirm:()=>true,
    localStorage: {
      setItem(k,v) { if(disabled) throw new Error('Storage unavailable'); storage.set(k,v); },
      getItem(k) { if(disabled) throw new Error('Storage unavailable'); return storage.get(k); }
    }
  };
  vm.createContext(sandbox);
  for(const file of ['study.js','lessons.js','app.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),sandbox);
  }
  return get;
}

test('language, previous unit and completion survive reload and reset',()=>{
  const storage=new Map();
  let el=setup(storage);
  el('next').onclick();
  el('read').onclick();
  el('lang').onclick();
  el=setup(storage);
  assert.match(el('content').innerHTML,/പദവിയും ധർമവും/);
  assert.match(el('content').innerHTML,/50%/);
  el('clear').onclick();
  assert.match(el('content').innerHTML,/സാമൂഹിക കൂട്ടങ്ങൾ/);
  assert.match(el('content').innerHTML,/· 0%/);
});
test('quiz results, translated feedback and grade summary',()=>{
  const el=setup();
  const unit=require('../lessons.js')[0];
  unit.questions.forEach((q,i)=>el('quiz').onchange({target:{name:'q'+i,value:String(q.key)}}));
  el('lang').onclick();
  el('quiz').onsubmit({preventDefault(){}});
  assert.match(el('content').innerHTML,/ശരിയാണ്/);
  el('calc').onclick();
  assert.equal(el('overall').textContent,'7.67');
  el('blank').onclick();
  assert.equal(el('overall').textContent,'—');
});
test('blocked storage leaves study tools usable',()=>{
  const el=setup(new Map(),true);
  el('read').onclick();
  assert.match(el('info').textContent,/Storage unavailable/);
  assert.match(el('content').innerHTML,/50%/);
});
