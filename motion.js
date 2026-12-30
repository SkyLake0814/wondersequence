// The only script: a pause control for the background motion, remembered for this tab.
const button = document.getElementById('motion');
const set = (paused) => {
  document.documentElement.classList.toggle('paused', paused);
  button.setAttribute('aria-pressed', String(paused));
  button.textContent = paused ? 'Play motion' : 'Pause motion';
  try { sessionStorage.setItem('paused', paused ? '1' : ''); } catch {}
};
button.hidden = false;
let start = false;
try { start = sessionStorage.getItem('paused') === '1'; } catch {}
set(start);
button.addEventListener('click', () => set(!document.documentElement.classList.contains('paused')));
