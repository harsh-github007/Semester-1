/* Valuation makeup midterm: one page, weeks 1–6 in order. */
const DONE_KEY = 'fsb-midterm-weeks';
let doneWeeks = Store.object(DONE_KEY);
const esc = escapeHTML;
const setOf = id => MAKEUP.sets.find(s => s.id === id);

function weekHTML(w) {
 const s = setOf(w.set), mins = s.problems.reduce((a, p) => a + p.min, 0);
 const sketches = s.lessons.map(n => `<a class="btn" href="${lessonLink(n)}">▶ ${esc(RAW[n].title)}</a>`).join('');
 const video = MAKEUP.videos[w.set][0];
 return `<section class="mt-week" id="week-${w.n}">
  <p class="mt-day">${esc(w.day)} · Week ${w.n} of 6</p>
  <h2>Week ${w.n}: ${esc(w.title)}</h2>
  <p class="mt-big">${esc(w.big)}</p>
  <h3><span class="mt-step">1</span> Watch (about 20 min)</h3>
  <div class="actions">${sketches}<a class="btn" href="${video[1]}" target="_blank" rel="noopener">${esc(video[0])}</a></div>
  <h3><span class="mt-step">2</span> Formulas</h3>
  <ul class="mt-formulas">${s.formulas.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
  <h3><span class="mt-step">3</span> Worked exam numericals</h3>
  ${w.examples.map(e => `<div class="sheet mt-example"><h4>${esc(e.title)}</h4><p>${esc(e.q)}</p><ol>${e.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="mt-answer">${esc(e.answer)}</p></div>`).join('')}
  <h3><span class="mt-step">4</span> Practice: Set ${s.id} (${s.problems.length} problems, ${mins} min)</h3>
  <p class="small">Try each one before you open the hint. Timers and self-marking are on the <a href="valuation-makeup.html#set-${s.id}">practice page</a>.</p>
  ${s.problems.map(p => `<details class="mt-problem"><summary><b>${esc(p.id)}</b> ${esc(p.title)} <span class="small">· ${p.min} min</span></summary><p>${esc(p.q)}</p><details><summary>Hint</summary><p>${esc(p.hint)}</p></details><details><summary>Worked solution</summary><ol>${p.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="mt-answer">${esc(p.answer)}</p></details></details>`).join('')}
  <label class="mt-done"><input type="checkbox" data-week="${w.n}"${doneWeeks[w.n] ? ' checked' : ''}> I finished Week ${w.n}</label>
 </section>`;
}

function progress() {
 const n = MIDTERM.weeks.filter(w => doneWeeks[w.n]).length;
 document.getElementById('mt-progress').textContent = `${n} of 6 weeks done`;
 document.getElementById('mt-bar').value = n;
 document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('mt-navdone', !!doneWeeks[a.dataset.nav]));
}

document.getElementById('mt-nav').innerHTML = MIDTERM.weeks.map(w => `<a class="btn" data-nav="${w.n}" href="#week-${w.n}">W${w.n} ${esc(w.title.split(/,| and /)[0])}</a>`).join('') + '<a class="btn" href="#theory">Theory</a><a class="btn primary" href="valuation-makeup.html#mock-M1">Mocks</a>';
document.getElementById('mt-weeks').innerHTML = MIDTERM.weeks.map(weekHTML).join('');
document.getElementById('mt-theory').innerHTML = MIDTERM.theory.map(([q, a]) => `<div class="mt-qa"><h4>${esc(q)}</h4><p>${esc(a)}</p></div>`).join('');
document.querySelectorAll('[data-week]').forEach(el => el.addEventListener('change', () => {
 doneWeeks = Store.object(DONE_KEY); doneWeeks[el.dataset.week] = el.checked; Store.write(DONE_KEY, doneWeeks); progress();
}));
progress();
