import Prism from 'prismjs';
import 'prismjs/components/prism-python';

const canvas = document.querySelector('.preview canvas');
const ctx = canvas.getContext('2d');
const source = document.querySelector('#source');
const language = document.querySelector('#language');
const padding = document.querySelector('#padding');
const download = document.querySelector('#download');
const feedback = document.querySelector('#feedback');
const empty = document.querySelector('.empty');
const swatches = [...document.querySelectorAll('.swatch')];
const backgrounds = [
  ['#eee8ff', '#baa4fa'], ['#ffe9c5', '#ffa87a'],
  ['#d8fae8', '#84d5bd'], ['#dfedff', '#8bb7ff'],
];
const colors = {
  keyword: '#e2abff', string: '#bfee9d', function: '#98d6ff', number: '#ffca84',
  boolean: '#ff9abb', comment: '#b3b1c2', tag: '#ff9abb', operator: '#ff9abb',
  'attr-name': '#93d9fa', property: '#93d9fa', selector: '#c0ef9e',
  'template-string': '#bfee9d', interpolation: '#ffd589',
};
let theme = 0;
const font = '18px Menlo, Consolas, monospace';

// Keep Prism tokens as text. Pasted HTML is never inserted into the document.
function linesFor(text) {
  const grammar = Prism.languages[language.value];
  const lines = [[]];
  function append(token, color = '#f8f5ff') {
    if (Array.isArray(token)) return token.forEach(part => append(part, color));
    if (typeof token !== 'string') return append(token.content, colors[token.type] || color);
    token.split('\n').forEach((part, i) => {
      if (i) lines.push([]);
      if (part) lines.at(-1).push({ text: part, color, width: ctx.measureText(part).width });
    });
  }
  append(grammar ? Prism.tokenize(text, grammar) : text);
  return lines;
}
function invalid(message) {
  feedback.textContent = message;
  canvas.hidden = true;
  empty.hidden = false;
  empty.textContent = message || 'Enter a snippet to preview it here.';
  download.disabled = true;
}
function render() {
  const text = source.value.replaceAll('\t', '  ').trimEnd();
  if (!text.trim()) return invalid('');
  if (text.length > 4500) return invalid('Choose a snippet of 4,500 characters or fewer.');
  if (text.split('\n').length > 48) return invalid('Choose a snippet of 48 lines or fewer.');
  ctx.font = font;
  const lines = linesFor(text);
  const pad = Number(padding.value);
  const width = Math.max(300, ...lines.map(line => Math.ceil(line.reduce((sum, t) => sum + t.width, 0)))) + 56;
  const height = 77 + 28 * lines.length;
  const w = width + 2 * pad, h = height + 2 * pad;
  if (w > 1900) return invalid('Break up the longest line to fit the image.');
  canvas.hidden = false;
  empty.hidden = true;
  feedback.textContent = '';
  download.disabled = false;
  canvas.width = w * 2;
  canvas.height = h * 2;
  ctx.scale(2, 2);
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, backgrounds[theme][0]);
  gradient.addColorStop(1, backgrounds[theme][1]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(pad, pad);
  ctx.fillStyle = '#292738';
  ctx.shadowColor = '#25133b45';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 15;
  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, 15);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ['#ff7064','#ffcb53','#69da83'].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(27 + i * 19, 25, 5.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.font = font;
  lines.forEach((line, i) => {
    let x = 28;
    for (const token of line) {
      ctx.fillStyle = token.color;
      ctx.fillText(token.text, x, 70 + i * 28);
      x += token.width;
    }
  });
  ctx.restore();
}

swatches.forEach((button, i) => {
  button.style.background = backgrounds[i][1];
  button.addEventListener('click', () => {
    theme = i;
    swatches.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    render();
  });
});
for (const field of [source, language, padding]) field.addEventListener('input', render);
document.querySelector('#example').addEventListener('click', () => {
  source.value = source.defaultValue;
  language.value = 'javascript';
  render();
});
download.addEventListener('click', () => {
  canvas.toBlob(blob => {
    if (!blob) { feedback.textContent = 'Could not export the image. Try a shorter snippet.'; return; }
    const anchor = document.createElement('a');
    anchor.href = URL.createObjectURL(blob);
    anchor.download = 'codesnap.png';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 10000);
  }, 'image/png');
});
render();
