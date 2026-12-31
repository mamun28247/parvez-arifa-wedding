document.documentElement.classList.add('js');
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold: 0.05});
document.querySelectorAll('.sheet,.originals').forEach(el => io.observe(el));

document.getElementById('open').onclick = () => {
  document.getElementById('cover').classList.add('gone');
  document.body.classList.remove('locked');
};

// সুরটি ব্রাউজারেই তৈরি হয়। নিজের গান দিতে চাইলে সাইটের মূল ফোল্ডারে music.mp3 রাখুন।
const btn = document.getElementById('music');
let on = false, ctx, timer, step = 0, song;
const notes = [261.6, 329.6, 392, 440, 523.3, 440, 392, 329.6, 293.7, 349.2, 440, 523.3, 587.3, 523.3, 440, 349.2];

function pluck() {
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'triangle';
  o.frequency.value = notes[step++ % notes.length];
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + 1.5);
}
function synth() {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  clearInterval(timer);
  timer = setInterval(pluck, 480);
}
btn.onclick = () => {
  on = !on;
  btn.textContent = on ? '♪ মিউজিক চালু' : '♪ মিউজিক বন্ধ';
  btn.setAttribute('aria-pressed', on);
  if (!on) { clearInterval(timer); if (song) song.pause(); return; }
  song = song || Object.assign(new Audio('/music.mp3'), {loop: true});
  song.play().catch(() => { if (on) synth(); });
};
