// Run: node extension/test_grading.js  (numbers from the 14 Dec 2026 dashboard screenshot)
const assert = require('assert');
const G = require('./grading.js');

const py = G.findCourse('Python for data analytics NEW COURSE');
const weeks = { 1: 87, 2: 97, 3: 97, 4: 100, 5: 100, 6: 100, 7: 100, 8: 100, 9: 98 };
const g = G.gaa(weeks, 100);
assert.strictEqual(g, 97.9);
// 0.05*97.9 + max(60 + 0.25*78, 40 + 15.5 + 23.4) = 4.895 + 79.5
assert.strictEqual(+G.finalT(py, g, 62, 78, 100, false).toFixed(3), 84.395);
assert.strictEqual(+G.finalT(py, g, 62, 78, 100, true).toFixed(3), 86.395);
assert.strictEqual(G.gradeOf(84.395), 'A');
assert.strictEqual(G.minEndTerm(py, g, 62, 78, false, 90), null); // S out of reach
assert.strictEqual(G.minEndTerm(py, g, 62, 78, false, 70), 66);   // 4.895 + 0.4F + 38.9 >= 70

const ob = G.findCourse('Organisational Behavior');
assert.strictEqual(ob.name, 'Organisational Behavior');
assert.strictEqual(G.findCourse('Business Statistics').name, 'Business Statistics');
assert.strictEqual(G.findCourse('Statistics for Data Science I').name, 'Statistics for Data Science 1');
assert.strictEqual(G.findCourse('Some new course'), null);

// Bonus only when passed without it
const mm = G.findCourse('Marketing Management');
assert.ok(G.finalT(mm, 0, 0, 0, 0, true) === 0);

// Eligibility help
assert.deepStrictEqual(G.eligibilityHelp(weeks, 62, 78, '2026-12-14').tips, []);
const bad = G.eligibilityHelp({ 1: 20, 2: 30 }, null, null, '2026-12-14');
assert.strictEqual(bad.tips.length, 2);
assert.match(bad.tips[0], /closed/);
assert.match(G.eligibilityHelp({}, null, null, '2026-11-01').tips[1], /Attend Quiz 2/);
console.log('all grading checks passed');
