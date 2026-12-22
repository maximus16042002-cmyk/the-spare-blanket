// Goal section: 100 squares, each one stands for 5 warm things (500 in total)
const GOAL = 500, PER_SQUARE = 5;
const colours = ['#a8232f', '#edb02b', '#d5e0e9', '#1c2f57', '#c9566b', '#7fa6c4'];
const quilt = document.getElementById('quilt');
const homes = document.getElementById('homes');
const items = document.getElementById('items');

for (let i = 0; i < GOAL / PER_SQUARE; i++) {
  const sq = document.createElement('i');
  // step through the colours differently on each row so the same ones don't line up
  sq.style.setProperty('--c', colours[(i * 5 + Math.floor(i / 10) * 2) % colours.length]);
  quilt.append(sq);
}

function update() {
  const h = +homes.value, n = +items.value, total = h * n;
  document.getElementById('homes-out').textContent = h;
  document.getElementById('items-out').textContent = n;
  [...quilt.children].forEach((sq, i) => {
    const on = (i + 1) * PER_SQUARE <= total;
    sq.classList.toggle('on', on);
    sq.classList.toggle('check', on && i % 7 === 3);
  });
  const gap = GOAL - total;
  let end = `That is ${gap} short of the goal.`;
  if (gap === 0) end = 'That is the whole quilt.';
  if (gap < 0) end = `That finishes the quilt with ${-gap} to spare.`;
  document.getElementById('quilt-result').textContent = `${h} homes giving ${n} each makes ${total}. ${end}`;
}
homes.addEventListener('input', update);
items.addEventListener('input', update);
document.getElementById('quilt-form').addEventListener('submit', e => e.preventDefault());
update();

// Sharing
const page = location.href.split('#')[0];
const message = `Most homes have a blanket nobody uses. This winter, pass it on through Project Sewa. ${page}`;
document.getElementById('wa').href = 'https://wa.me/?text=' + encodeURIComponent(message);
document.getElementById('copy').addEventListener('click', async () => {
  const note = document.getElementById('copied');
  try {
    await navigator.clipboard.writeText(page);
    note.textContent = 'Link copied. Paste it in your group.';
  } catch {
    note.textContent = 'Copy this link: ' + page;
  }
});
