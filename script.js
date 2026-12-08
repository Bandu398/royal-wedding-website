
/* =================================
   WEDDING WEBSITE SETTINGS
================================= */

// इथे लग्नाची खरी तारीख आणि वेळ टाक
const WEDDING_DATE = '2027-02-14T10:00:00';

// इथे WhatsApp नंबर टाक
const WHATSAPP_NUMBER = '91XXXXXXXXXX';

const RSVP_TEXT =
  'नमस्कार! आम्ही आपल्या शुभविवाह सोहळ्याला उपस्थित राहणार आहोत.';


/* =================================
   PAGE NAVIGATION
================================= */

const coverScreen = document.getElementById('coverScreen');
const inviteScreen = document.getElementById('inviteScreen');

document.getElementById('openInvite').addEventListener('click', () => {
  coverScreen.classList.add('hidden');
  inviteScreen.classList.remove('hidden');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  setTimeout(startReveal, 100);
});

document.getElementById('backCover').addEventListener('click', () => {
  inviteScreen.classList.add('hidden');
  coverScreen.classList.remove('hidden');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});


/* =================================
   COUNTDOWN
================================= */

function updateCountdown() {

  const target = new Date(WEDDING_DATE).getTime();
  const now = Date.now();

  let difference = target - now;

  if (difference < 0) difference = 0;

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =================================
   WHATSAPP RSVP
================================= */

const rsvpLink = document.getElementById('rsvpLink');

rsvpLink.href =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(RSVP_TEXT)}`;

rsvpLink.target = '_blank';
rsvpLink.rel = 'noopener';


/* =================================
   BACKGROUND MUSIC
================================= */

const audio = document.getElementById('weddingAudio');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');

let musicPlaying = false;

musicToggle.addEventListener('click', async () => {

  if (!musicPlaying) {

    try {
      await audio.play();
      musicPlaying = true;
      musicLabel.textContent = 'संगीत बंद करा';
    } catch (error) {
      musicLabel.textContent = 'पुन्हा प्रयत्न करा';
    }

  } else {

    audio.pause();
    musicPlaying = false;
    musicLabel.textContent = 'संगीत सुरू करा';

  }
});


/* =================================
   SCROLL REVEAL
================================= */

let observer;

function startReveal() {

  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  if (observer) observer.disconnect();

  observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  elements.forEach(el => observer.observe(el));
}

startReveal();


/* =================================
   FALLING GOLD PETALS
================================= */

const petalField = document.getElementById('petalField');

const petalCount = window.innerWidth < 600 ? 10 : 18;

for (let i = 0; i < petalCount; i++) {

  const petal = document.createElement('div');

  petal.className = 'petal';

  petal.style.left = Math.random() * 100 + '%';
  petal.style.animationDuration = (7 + Math.random() * 9) + 's';
  petal.style.animationDelay = (-Math.random() * 12) + 's';
  petal.style.opacity = 0.3 + Math.random() * 0.6;

  petalField.appendChild(petal);
}


/* =================================
   GOLD PARTICLE CANVAS
================================= */

const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');

let particles = [];

function resizeCanvas() {

  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;

  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}

resizeCanvas();

const particleCount = window.innerWidth < 600 ? 18 : 42;

for (let i = 0; i < particleCount; i++) {

  particles.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() * 2 + 0.5,
    speed: Math.random() * 0.4 + 0.1,
    alpha: Math.random()
  });

}

function animateParticles() {

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach(p => {

    p.y -= p.speed;

    if (p.y < 0) {
      p.y = window.innerHeight;
      p.x = Math.random() * window.innerWidth;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(240,219,168,${p.alpha})`;
    ctx.fill();

  });

  requestAnimationFrame(animateParticles);
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  animateParticles();
}

window.addEventListener('resize', resizeCanvas);


/* =================================
   IMAGE FALLBACK
================================= */

function addImageFallback(img) {

  img.addEventListener('error', function () {

    if (img.dataset.fallbackTried) return;

    img.dataset.fallbackTried = 'true';

    const original = img.getAttribute('src');

    const extensions = ['jpg', 'jpeg', 'png', 'webp'];

    const currentExtension = original.split('.').pop().toLowerCase();

    const nextExtension = extensions.find(ext => ext !== currentExtension);

    if (nextExtension) {
      img.src = original.replace(/\.[^/.]+$/, '.' + nextExtension);
    }

  });

}

document.querySelectorAll('img').forEach(addImageFallback);
