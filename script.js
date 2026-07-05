const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const voiceAudio = document.getElementById('voiceAudio');
const backgroundSong = document.getElementById('backgroundSong');
const voiceSection = document.getElementById('voice');
const quickVoiceBtn = document.getElementById('quickVoiceBtn');
const loveBtn = document.getElementById('loveBtn');
const loveNote = document.getElementById('loveNote');
const noteCount = document.getElementById('noteCount');
const smileBtn = document.getElementById('smileBtn');
const toast = document.getElementById('toast');
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

const notes = [
  'Aap backup plan nahi, meri forever wali feeling hain.',
  'Aapki awaaz meri favourite sound hai, Muskan ji.',
  'Main aapse sirf pyaar nahi karta, main aapko seriously choose karta hoon.',
  'Aap naaraz hoti hain toh mera dil sach me heavy ho jata hai.',
  'Mujhe aapki smile wapas chahiye. vaise bhi aap lucknow me ho , vhaa to bola jaata hai ki muskurayiye aap lucknow me hai...',
  'Aap meri Muskan hain, naam se bhi aur dil se bhi.',
  'Main aapko samjhna chahta hoon, jeetna nahi.',
  'Aapse shaadi wali baat maine kabhi casual nahi boli.',
  'Aapki har baat mere liye important hai.',
  'Please ek chance de do, main better ban kar dikhaunga.'
];

let noteIndex = 0;
let openedNotes = 0;
let toastTimer;
let particles = [];

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

function playBackgroundSong() {
  if (!backgroundSong || !backgroundSong.paused || !voiceAudio.paused) return;

  backgroundSong.play().catch(() => {
    showToast('Song play karne ke liye screen par ek baar tap karo');
  });
}

document.addEventListener('click', (event) => {
  if (event.target.closest('#voiceAudio')) return;
  playBackgroundSong();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll('.reveal').forEach((element) => {
  revealObserver.observe(element);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function spawnHearts(x, y, count = 10) {
  const hearts = ['💕', '💗', '🤍', '💖', '✨'];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = `${x + (Math.random() - 0.5) * 130}px`;
    heart.style.top = `${y + (Math.random() - 0.5) * 30}px`;
    heart.style.fontSize = `${1 + Math.random() * 1.3}rem`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
}

quickVoiceBtn.addEventListener('click', () => {
  document.getElementById('voice').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    voiceAudio.play().catch(() => showToast('Voice play karne ke liye audio button tap karo'));
  }, 700);
});

voiceAudio.addEventListener('play', () => {
  backgroundSong.pause();
  voiceSection.classList.add('voice-playing');
  showToast('Aapki voice chal rahi hai');
});

voiceAudio.addEventListener('pause', () => {
  voiceSection.classList.remove('voice-playing');
});

voiceAudio.addEventListener('ended', () => {
  voiceSection.classList.remove('voice-playing');
  showToast('Ye voice note sach me special hai');
});

loveBtn.addEventListener('click', (event) => {
  loveNote.style.opacity = '0';
  setTimeout(() => {
    loveNote.textContent = notes[noteIndex % notes.length];
    loveNote.style.opacity = '1';
    noteIndex++;
    openedNotes++;
    noteCount.textContent = openedNotes;
  }, 180);

  const rect = event.currentTarget.getBoundingClientRect();
  spawnHearts(rect.left + rect.width / 2, rect.top, 8);
});

smileBtn.addEventListener('click', (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  spawnHearts(rect.left + rect.width / 2, rect.top, 18);
  showToast('Bas aisi hi ek smile chahiye, Muskan');
});

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: canvas.height + Math.random() * 80,
    size: Math.random() * 7 + 3,
    speed: Math.random() * 0.45 + 0.18,
    drift: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.28 + 0.08
  };
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;

    if (particle.y < -20) {
      Object.assign(particle, createParticle());
    }

    ctx.save();
    ctx.globalAlpha = particle.alpha;
    ctx.fillStyle = '#e75491';
    ctx.font = `${particle.size}px serif`;
    ctx.fillText('♥', particle.x, particle.y);
    ctx.restore();
  });

  requestAnimationFrame(drawParticles);
}

resizeCanvas();
particles = Array.from({ length: 46 }, createParticle);
drawParticles();
window.addEventListener('resize', resizeCanvas);
