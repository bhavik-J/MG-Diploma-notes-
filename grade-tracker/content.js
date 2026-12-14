// Runs on the IITM student dashboard. Reads each course card's text and adds a "Grade planner" panel.
const MOCK_KEY = 'iitmGradePlanner.mock.';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fmt = n => (Math.round(n * 10) / 10).toString();
const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time

function storeGet(k) { try { return localStorage.getItem(k) === '1'; } catch { return false; } }
function storeSet(k, v) { try { localStorage.setItem(k, v ? '1' : '0'); } catch { /* private mode */ } }

// A course card = the largest element holding exactly one "Allowed to take End Term" (so it includes the title).
const oneCourse = el => !!el && ((el.innerText || '').match(/Allowed to take End Term/gi) || []).length === 1;
function findCards() {
  return [...document.querySelectorAll('div, section, article, li')]
    .filter(el => oneCourse(el) && !oneCourse(el.parentElement));
}

function parseCard(el) {
  const t = el.innerText;
  const weeks = {};
  for (const m of t.matchAll(/Week\s*(\d+)\s*Assignment\s*-\s*([\d.]+)/gi)) weeks[+m[1]] = +m[2];
  const quiz = n => { const m = t.match(new RegExp(`Quiz\\s*${n}\\s*-\\s*([\\d.]+)`, 'i')); return m ? +m[1] : null; };
  const allowed = (t.match(/Allowed to take End Term Exam\?\s*(Yes|No)/i) || [])[1] || null;
  return { title: t.trim().split('\n')[0], course: findCourse(t), weeks, q1: quiz(1), q2: quiz(2), allowed };
}

function calLink({ date, title, details = '' }) {
  const d = date.replace(/-/g, '');
  const next = new Date(date + 'T00:00:00Z'); next.setUTCDate(next.getUTCDate() + 1);
  const n = next.toISOString().slice(0, 10).replace(/-/g, '');
  const q = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${d}/${n}`, details });
  return `https://calendar.google.com/calendar/render?${q}`;
}

function courseHtml(c) {
  const graded = Object.keys(c.weeks).filter(w => w <= 10).length;
  const head = `<h3>${esc(c.course ? c.course.name : c.title)}</h3>`;
  const scores = `<p>GAA so far: <b>${graded ? fmt(gaa(c.weeks, 0) * 10 / graded) : '-'}</b> (${graded} of 10 weeks graded)
    · Quiz 1: <b>${c.q1 ?? 'absent'}</b> · Quiz 2: <b>${c.q2 ?? 'absent'}</b></p>`;

  let elig;
  if (c.allowed && c.allowed.toLowerCase() === 'yes') elig = '<p class="ok">✔ Eligible for the end term (portal says Yes)</p>';
  else {
    const h = eligibilityHelp(c.weeks, c.q1, c.q2, today());
    elig = `<p class="bad">✘ Not eligible for the end term${c.allowed ? ' (portal says No)' : ''}</p>`
      + (h.tips.length ? `<ul>${h.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`
        : '<p>By the grading rules you look eligible. The portal may not have updated yet; ask IITM support.</p>');
  }
  if (!c.course) return head + scores + elig + '<p class="muted">This course\'s formula isn\'t in the grading doc, so no grade estimate.</p>';

  const key = MOCK_KEY + c.course.name;
  const mock = storeGet(key);
  const g = gaa(c.weeks, 100); // ungraded weeks assumed 100 for the best case
  const best = finalT(c.course, g, c.q1, c.q2, 100, mock);
  const rows = GRADES.map(([grade, cut]) => {
    const f = minEndTerm(c.course, g, c.q1, c.q2, mock, cut);
    return `<td><b>${grade}</b> (${cut})<br>${f === null ? 'not possible' : f === 0 ? 'any score' : f + '+'}</td>`;
  }).join('');
  return head + scores + elig + `
    <label><input type="checkbox" data-mock="${esc(key)}" ${mock ? 'checked' : ''}>
      I did the mock tests before Quiz 1 and Quiz 2 and averaged 40 or more (+2 bonus if you pass)</label>
    <p>Best possible: <b>${fmt(best)} → ${gradeOf(best)}</b> <span class="muted">(100 in the end term${graded < 10 ? ', and 100 in the weeks not graded yet' : ''})</span></p>
    <p>End term marks you need for each grade:</p><table><tr>${rows}</tr></table>`;
}

function render() {
  const cards = findCards();
  if (!cards.length) return;
  let panel = document.getElementById('iitm-grade-planner');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'iitm-grade-planner';
    document.body.appendChild(panel);
    panel.addEventListener('change', e => {
      if (e.target.dataset.mock) { storeSet(e.target.dataset.mock, e.target.checked); render(); }
    });
    panel.addEventListener('click', e => { if (e.target.id === 'igp-toggle') panel.classList.toggle('closed'); });
  }
  const events = TERM.events.filter(e => e.date >= today());
  panel.innerHTML = `
    <button id="igp-toggle">Grade planner</button>
    <div class="body">
      ${events.length ? `<p><b>Add reminders to Google Calendar:</b></p><ul>${events.map(e =>
        `<li><a href="${esc(calLink(e))}" target="_blank" rel="noopener">${esc(e.title)} (${e.date})</a></li>`).join('')}</ul>` : ''}
      ${cards.map(el => `<section>${courseHtml(parseCard(el))}</section>`).join('')}
      <p class="muted">Formulas from the Sep 2026 grading doc. Grades use the standard IITM cutoffs (S 90, A 80, B 70, C 60, D 50, E 40). This is an estimate; the portal's final grade is what counts.</p>
    </div>`;
}

const style = document.createElement('style');
style.textContent = `
#iitm-grade-planner{position:fixed;top:80px;right:16px;width:min(460px,calc(100vw - 32px));max-height:calc(100vh - 100px);overflow:auto;
  z-index:99999;background:#fff;color:#222;border:1px solid #ccc;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.2);font:13px/1.45 system-ui,sans-serif}
#iitm-grade-planner.closed{width:auto;overflow:visible}#iitm-grade-planner.closed .body{display:none}
#igp-toggle{display:block;width:100%;padding:8px 12px;border:0;border-radius:10px 10px 0 0;background:#7a1f1f;color:#fff;font-weight:600;cursor:pointer;text-align:left}
#iitm-grade-planner .body{padding:4px 14px 12px}#iitm-grade-planner section{border-top:1px solid #eee;padding:6px 0}
#iitm-grade-planner h3{margin:6px 0 2px;font-size:15px}#iitm-grade-planner p{margin:4px 0}
#iitm-grade-planner table{border-collapse:collapse;width:100%}#iitm-grade-planner td{border:1px solid #ddd;padding:3px;text-align:center;font-size:12px}
#iitm-grade-planner .ok{color:#1d6b2a}#iitm-grade-planner .bad{color:#a11}#iitm-grade-planner .muted{color:#777;font-size:12px}
#iitm-grade-planner ul{margin:2px 0 4px 18px;padding:0}#iitm-grade-planner a{color:#7a1f1f}`;
document.head.appendChild(style);

// The dashboard loads its cards after the page, so retry until they show up, and after route changes.
setInterval(() => { if (!document.getElementById('iitm-grade-planner')) render(); }, 1500);
