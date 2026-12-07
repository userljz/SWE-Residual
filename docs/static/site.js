// The chart reads the published table so every score has one editable source.
const plot = document.querySelector('#plot-rows');
for (const row of document.querySelectorAll('#deepswe tbody tr')) {
  const [name, clean, residual] = Array.from(row.cells, cell => cell.textContent);
  const entry = document.createElement('div');
  entry.className = 'plot-row';
  entry.innerHTML = '<span class="agent"></span><span class="scale"><span class="span-line"></span></span>';
  entry.querySelector('.agent').textContent = name;
  const scores = 'Clean ' + clean + '%, residual ' + residual + '%';
  entry.title = scores;
  entry.querySelector('.scale').setAttribute('role', 'img');
  entry.querySelector('.scale').setAttribute('aria-label', scores);
  entry.style.setProperty('--lo', residual + '%');
  entry.style.setProperty('--hi', clean + '%');
  plot.append(entry);
}
const axis = document.createElement('div');
axis.className = 'axis';
axis.setAttribute('aria-hidden', 'true');
for (const tick of [0, 25, 50, 75, 100]) {
  const label = document.createElement('span');
  label.style.left = tick + '%';
  label.textContent = tick;
  axis.append(label);
}
plot.append(axis);

for (const controls of document.querySelectorAll('.switch')) {
  const buttons = controls.querySelectorAll('button');
  function showPanel(selected) {
    for (const button of buttons) {
      const active = button === selected;
      button.setAttribute('aria-pressed', String(active));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    }
  }
  for (const button of buttons) {
    button.addEventListener('click', () => showPanel(button));
  }
  showPanel(buttons[0]);
  controls.hidden = false;
}

const copy = document.querySelector('#copy');
copy.hidden = false;
copy.addEventListener('click', async () => {
  const bib = document.querySelector('#bibtex');
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(bib.textContent);
    status.textContent = 'Copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(bib);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Use your copy command.';
  }
});
