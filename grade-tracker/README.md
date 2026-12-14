# Grade Tracker (Chrome extension)

Unofficial helper for the IITM BS (Management and Data Science) dashboard. On `ds.study.iitm.ac.in/student_dashboard/...` it adds a "Grade planner" panel that shows, for each course:

- GAA so far and quiz marks
- End-term eligibility, and what to do if you're not eligible
- Best possible score and grade, and the end-term marks needed for each grade
- A mock-test checkbox for the +2 bonus
- One-click Google Calendar reminders for upcoming deadlines

## Install

1. Download this folder.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the `grade-tracker` folder.
4. Open your IITM dashboard.

Formulas and dates come from the Sep 2026 MG grading doc and live in `grading.js`; update them each term. Test with `node test_grading.js`. Grade cutoffs use the standard IITM scale (S 90, A 80, B 70, C 60, D 50, E 40). It's an estimate; the portal's grade is final.
