// Rules from "MG Sep 2026 Grading Policy Doc - Student version".
// shortcut: hardcoded for the Sep 2026 term; copy the new dates and formulas in each term.
const TERM = {
  quiz2: '2026-12-05',
  week7Deadline: '2026-11-25',
  events: [ // only future ones become calendar links
    { date: '2026-12-23', title: 'IITM: Week 11 & 12 assignments due' },
    { date: '2027-01-03', title: 'IITM: OPPE (if your course has one)' },
    { date: '2027-01-10', title: 'IITM: End term exam', details: 'Morning 9am-12pm or afternoon 2pm-5pm, as on your hall ticket. Carry the printed hall ticket and ID.' },
  ],
};

// Standard IITM BS grade scale (not in the grading doc).
const GRADES = [['S', 90], ['A', 80], ['B', 70], ['C', 60], ['D', 50], ['E', 40]];

const foundation = (g, q1, q2, f) => Math.max(0.6 * f + 0.3 * Math.max(q1, q2), 0.45 * f + 0.25 * q1 + 0.3 * q2);
const diploma = (g, q1, q2, f) => 0.05 * g + Math.max(0.6 * f + 0.25 * Math.max(q1, q2), 0.4 * f + 0.25 * q1 + 0.3 * q2);

const COURSES = [
  ['Mathematics for Data Science 1', /mathematics for data science (1|i)\b/i, foundation],
  ['English 1', /english (1|i)\b/i, foundation],
  ['Computational Thinking', /computational thinking/i, foundation],
  ['Statistics for Data Science 1', /statistics for data science (1|i)\b/i, foundation],
  ['Principles of Economics', /principles of economics/i, foundation],
  ['Financial Accounting', /financial accounting/i, foundation],
  ['Business Statistics', /business statistics/i, foundation],
  ['Management Thought and Practice', /management thought/i, foundation],
  ['Python for Data Analytics', /python for data analytics/i, diploma],
  ['Corporate Finance', /corporate finance/i, diploma],
  ['Operations Management', /operations management/i, diploma],
  ['Organisational Behavior', /organi[sz]ational behaviou?r/i, (g, q1, q2, f) => 0.1 * g + 0.2 * q1 + 0.2 * q2 + 0.5 * f],
  ['Marketing Management', /marketing management/i,
    (g, q1, q2, f) => 0.05 * g + Math.max(0.65 * f + 0.15 * q1 + 0.15 * q2, 0.45 * f + 0.25 * q1 + 0.25 * q2)],
].map(([name, re, formula]) => ({ name, re, formula }));

const findCourse = text => COURSES.find(c => c.re.test(text)) || null;

// GAA = average of weeks 1-10; weeks not graded yet count as `fill`.
function gaa(weeks, fill) {
  let s = 0;
  for (let w = 1; w <= 10; w++) s += weeks[w] ?? fill;
  return s / 10;
}

// Mock bonus: +2 if mock average >= 40, only when the course is passed (T >= 40 without bonus).
function finalT(course, g, q1, q2, f, mock) {
  let t = course.formula(g, q1 ?? 0, q2 ?? 0, f);
  if (mock && t >= 40) t += 2;
  return Math.min(100, t);
}

// Lowest whole end-term score that reaches `target`, or null if even 100 can't.
function minEndTerm(course, g, q1, q2, mock, target) {
  for (let f = 0; f <= 100; f++) if (finalT(course, g, q1, q2, f, mock) >= target) return f;
  return null;
}

const gradeOf = t => (GRADES.find(([, cut]) => t >= cut) || ['U'])[0];

// Why a student isn't eligible and what they can still do. today: 'YYYY-MM-DD'.
function eligibilityHelp(weeks, q1, q2, today) {
  const first7 = [1, 2, 3, 4, 5, 6, 7].map(w => weeks[w] ?? 0).sort((a, b) => b - a);
  const best5 = first7.slice(0, 5).reduce((a, b) => a + b, 0) / 5;
  const tips = [];
  if (best5 < 40) {
    tips.push(today > TERM.week7Deadline
      ? `Best 5 of weeks 1-7 average ${best5.toFixed(1)}, below 40. Weeks 1-7 are closed, so this can't be fixed this term. Ask IITM support about repeating the course.`
      : `Best 5 of weeks 1-7 average ${best5.toFixed(1)}; it must reach 40. Submit the open weeks before the week 7 deadline (${TERM.week7Deadline}).`);
  }
  if (q1 == null && q2 == null) {
    tips.push(today > TERM.quiz2
      ? 'You attended neither quiz. Both are over, so this can\'t be fixed this term.'
      : `Attend Quiz 2 on ${TERM.quiz2} at your centre. Attending one quiz is required.`);
  }
  return { best5, tips };
}

if (typeof module !== 'undefined') {
  module.exports = { TERM, GRADES, COURSES, findCourse, gaa, finalT, minEndTerm, gradeOf, eligibilityHelp };
}
