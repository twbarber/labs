const preview = document.querySelector('.preview');
const label = preview.querySelector('span');
const art = document.querySelector('.art');
const openRain = document.querySelector('.open');
const versions = ['Theme colors', 'Green trails', 'Mirrored glyphs', 'Soft glow', 'Fixed size', 'Smooth motion'];
let current = versions.length - 1;

function changeVersion(step) {
  current = (current + step + versions.length) % versions.length;
  const number = current + 1;
  art.src = 'digital-rain/previews/' + number + '.webp';
  art.alt = 'Digital rain in the ' + versions[current] + ' iteration';
  label.querySelector('b').textContent = String(number).padStart(2, '0');
  label.lastChild.textContent = ' ' + versions[current];
  openRain.hash = 'right=' + number;
}

const [previous, next] = preview.querySelectorAll('button');
previous.onclick = () => changeVersion(-1);
next.onclick = () => changeVersion(1);
preview.hidden = false;

const copy = document.querySelector('#copy');
const statusMessage = document.querySelector('output');
let timer;
copy.hidden = false;
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(openRain.href);
    statusMessage.textContent = 'Link copied';
    clearTimeout(timer);
    timer = setTimeout(() => { statusMessage.textContent = ''; }, 2400);
  } catch {
    window.prompt('Copy experiment link', openRain.href);
  }
};
