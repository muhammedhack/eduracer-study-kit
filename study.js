/* MIT | EduRacer Study Kit. No network, DOM or storage dependencies. */
(function (root) {
  'use strict';
  function valid(value, max) {
    return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= max;
  }
  function average(rows) {
    if (!Array.isArray(rows) || !rows.length) throw new RangeError('Add a course.');
    let credits = 0;
    let total = 0;
    for (const row of rows) {
      if (!row || !valid(row.credits, 1000) || row.credits === 0 || !valid(row.points, 10)) {
        throw new RangeError('Check the credits and grade points.');
      }
      credits += row.credits;
      total += row.credits * row.points;
    }
    return { credits, total, gpa: total / credits };
  }
  function summary(terms) {
    const semesters = terms.filter(rows => rows.length).map(average);
    const overall = average(terms.flat());
    return { semesters, overall };
  }
  function grade(questions, answers) {
    if (!questions.length || questions.length !== answers.length ||
        questions.some((q, i) => ![answers[i], q.key].every(n =>
          Number.isInteger(n) && n >= 0 && n < q.options.length))) {
      throw new RangeError('Select one option for every question.');
    }
    const correct = questions.map((q, i) => answers[i] === q.key);
    return {correct, score: correct.filter(Boolean).length, count: questions.length};
  }
  function progress(units, records) {
    const count = units.filter(u => records[u.id]?.read === true).length;
    const tried = units.filter(u => Number.isInteger(records[u.id]?.best)).length;
    return {count, tried, percent: units.length ? Math.round(count * 100 / units.length) : 0};
  }
  function record(state, unit, answers) {
    const result = grade(unit.questions, answers);
    const old = state[unit.id] || {};
    return {...state, [unit.id]: {...old, best: Math.max(result.score, old.best ?? 0)}};
  }
  const api = {average, summary, grade, progress, record};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.StudyKit = api;
})(globalThis);
