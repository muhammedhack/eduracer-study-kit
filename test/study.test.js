const {test} = require('node:test');
const assert = require('node:assert/strict');
const kit = require('../study.js');
const units = require('../lessons.js');
const course = (credits,points) => ({credits,points});
test('GPA weights each course by credit', () => {
  const result = kit.average([course(4,8),course(2,7)]);
  assert.equal(result.gpa.toFixed(2),'7.67');
  assert.equal(result.total,46);
});
test('CGPA weights courses across terms without intermediate rounding', () => {
  const result = kit.summary([[course(4,8),course(2,7)],[],[course(2,10)]]);
  assert.equal(result.overall.gpa,8.25);
  assert.equal(result.semesters.length,2);
});
test('zero points still contribute credits', () => {
  assert.equal(kit.average([course(2,0),course(2,10)]).gpa,5);
});
test('reject empty, negative, missing, nonfinite and out-of-scale grades',()=>{
  for(const rows of [[],[course(-1,9)],[course(0,9)],[course(2,'')],[course(2,11)],[course(Infinity,0)],[course(2,NaN)]])
    assert.throws(()=>kit.average(rows),RangeError);
});
test('every example has unique IDs and complete translations',()=>{
  assert.equal(new Set(units.map(u=>u.id)).size,units.length);
  for(const u of units) {
    for(const pair of [u.title,...u.paragraphs,...u.questions.flatMap(q=>[q.prompt,q.why,...q.options])]){
      assert.equal(pair.length,2);
      assert.match(pair[0],/[a-zA-Z]/); assert.match(pair[1],/[\u0D00-\u0D7F]/);
    }
    assert.equal(kit.grade(u.questions,u.questions.map(q=>q.key)).score,u.questions.length);
  }
});
test('incomplete or out-of-range answers are rejected',()=>{
  for(const a of [[],[null,1],[0,3],[0,-1],[0,0.5]]) assert.throws(()=>kit.grade(units[0].questions,a),RangeError);
});
test('retaking a quiz preserves the best result and the read flag',()=>{
  const u = units[0], original = {[u.id]:{read:true}};
  const first = kit.record(original,u,u.questions.map(q=>q.key));
  const next = kit.record(first,u,u.questions.map(q=>(q.key+1)%q.options.length));
  assert.equal(next[u.id].best,u.questions.length);
  assert.equal(next[u.id].read,true);
  assert.equal(original[u.id].best,undefined);
});
test('zero scores count as attempts, deleted units do not count',()=>{
  assert.deepEqual(kit.progress(units,{[units[0].id]:{read:true,best:0},gone:{read:true}}),
    {count:1,tried:1,percent:Math.round(100/units.length)});
  assert.equal(kit.progress([],{}).percent,0);
});
