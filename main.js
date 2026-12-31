// 1. ЭЛЕМЕНТЫ САЙТА
// =====================================

const openButton = document.querySelector('#startBtn');
const envelopeElement = document.querySelector('#envelope');
const introScene = document.querySelector('#intro');
const letterScene = document.querySelector('#letterScene');
const letterOutput = document.querySelector('#letterText');
const finalButton = document.querySelector('#finalButton');
const finalScene = document.querySelector('#finalScene');

const canvas = document.querySelector('#fireworksCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

// =====================================
// 2. ТЕКСТ ПИСЬМА
// =====================================

const message = `С Новым годом, моя любимая! ❤️

В эту волшебную ночь я хочу пожелать тебе самого прекрасного: счастья, здоровья, улыбок и исполнения всех твоих желаний.

Я очень рад, что ты есть в моей жизни. Ты стала человеком, который занимает особенное место в моём сердце.

Пусть в новом году у нас будет ещё больше счастливых моментов, тёплых встреч, искренних улыбок и красивых воспоминаний.

Я хочу идти с тобой вперёд, поддерживать тебя, радоваться вместе с тобой и создавать нашу маленькую историю счастья.

Пусть впереди нас ждёт ещё много прекрасного! ❤️`;

// =====================================
// 3. ОТКРЫТИЕ КОНВЕРТА
// =====================================

openButton.addEventListener('click', () => {
  envelopeElement.classList.add('opening');

  openButton.textContent = 'Открываем письмо... ✨';
  openButton.disabled = true;

  setTimeout(() => {
    introScene.classList.add('hidden');
    letterScene.classList.remove('hidden');

    let letterIndex = 0;

    const typingInterval = setInterval(() => {
      letterOutput.textContent += message[letterIndex];
      letterIndex++;

      if (letterIndex >= message.length) {
        clearInterval(typingInterval);
        finalButton.classList.remove('hidden');
      }
    }, 45);
  }, 1800);
});

// =====================================
// 4. НАСТРОЙКА CANVAS
// =====================================

let particles = [];
let rockets = [];

let fireworksStarted = false;
let animationFrame = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

if (canvas && ctx) {
  resizeCanvas();

  window.addEventListener('resize', resizeCanvas);
}

// =====================================
// 5. ЗАПУСК РАКЕТ
// =====================================

function createRocket() {
  const x = window.innerWidth * (0.15 + Math.random() * 0.7);

  rockets.push({
    x: x,
    y: window.innerHeight + 10,

    targetY: window.innerHeight * (0.08 + Math.random() * 0.12),

    speed: 7,

    trail: [],
  });
}

// =====================================
// 6. ВЗРЫВ САЛЮТА
// =====================================

function createExplosion(x, y) {
  const colors = [
    '#ffd700',
    '#fff4b0',
    '#ffffff',
    '#ffae42',
    '#ffcf40',
    '#ff8c42',
  ];

  for (let i = 0; i < 180; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 1.5;

    particles.push({
      x: x,
      y: y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      radius: Math.random() * 2 + 1,

      color: colors[Math.floor(Math.random() * colors.length)],

      alpha: 1,

      textSpark: false,
    });
  }
}

// =====================================
// 7. СОЗДАНИЕ НАДПИСЕЙ ИЗ ИСКР
// =====================================

function createSparkText() {
  const offscreen = document.createElement('canvas');
  const offCtx = offscreen.getContext('2d');

  const mobile = window.innerWidth < 600;

  const width = Math.min(window.innerWidth * 0.96, 750);
  const height = mobile ? 220 : 190;

  offscreen.width = Math.ceil(width);
  offscreen.height = height;
  offCtx.fillStyle = '#ffffff';
  offCtx.textAlign = 'center';
  offCtx.textBaseline = 'middle';

  // Большая надпись

  if (mobile) {
    offCtx.font = 'bold 29px Georgia';

    offCtx.fillText('С Новым годом,', width / 2, 35);

    offCtx.fillText('Жаным! ❤️', width / 2, 75);
  } else {
    offCtx.font = 'bold 48px Georgia';

    offCtx.fillText('С Новым годом, моя Жаным! ❤️', width / 2, 50);
  }

  // Маленькая надпись

  offCtx.font = mobile ? '12px Georgia' : '18px Georgia';

  if (mobile) {
    offCtx.fillText('Пусть впереди нас ждёт', width / 2, 125);

    offCtx.fillText(
      'ещё много счастливых моментов,',
      width / 2,
      150,
      width - 10,
    );

    offCtx.fillText('тёплых встреч и прекрасных', width / 2, 175);

    offCtx.fillText('воспоминаний!', width / 2, 200);
  } else {
    offCtx.fillText(
      'Пусть впереди нас ждёт ещё много счастливых моментов,',
      width / 2,
      115,
      width - 20,
    );

    offCtx.fillText(
      'тёплых встреч и прекрасных воспоминаний!',
      width / 2,
      150,
      width - 20,
    );
  }

  // Превращаем буквы в координаты частиц

  const pixels = offCtx.getImageData(0, 0, offscreen.width, height).data;

  const textParticles = [];

  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      const index = (y * offscreen.width + x) * 4;

      if (pixels[index + 3] > 128) {
        textParticles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,

          targetX: (window.innerWidth - width) / 2 + x,

          targetY: window.innerHeight * 0.25 + y,

          radius: Math.random() * 1.3 + 1,

          color: Math.random() > 0.5 ? '#ffd700' : '#fff4b0',

          alpha: 1,

          textSpark: true,
        });
      }
    }
  }

  particles.push(...textParticles);
}

// =====================================
// 8. АНИМАЦИЯ ФЕЙЕРВЕРКОВ
// =====================================

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  // РАКЕТЫ

  rockets.forEach((rocket, index) => {
    rocket.trail.push({
      x: rocket.x,
      y: rocket.y,
    });

    if (rocket.trail.length > 12) {
      rocket.trail.shift();
    }

    rocket.y -= rocket.speed;

    rocket.trail.forEach((point, i) => {
      ctx.globalAlpha = i / rocket.trail.length;
      ctx.fillStyle = '#ffd700';

      ctx.beginPath();

      ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);

      ctx.fill();
    });

    ctx.globalAlpha = 1;

    if (rocket.y <= rocket.targetY) {
      createExplosion(rocket.x, rocket.y);

      rockets.splice(index, 1);
    }
  });

  // ЧАСТИЦЫ САЛЮТА И НАДПИСЕЙ

  particles.forEach((particle) => {
    if (particle.textSpark) {
      // Искры собираются в буквы

      particle.x += (particle.targetX - particle.x) * 0.045;

      particle.y += (particle.targetY - particle.y) * 0.045;
    } else {
      // Обычные искры взрыва

      particle.x += particle.vx;
      particle.y += particle.vy;

      particle.vx *= 0.985;
      particle.vy *= 0.985;

      particle.vy += 0.008;

      particle.alpha -= 0.0007;
    }

    // Мерцание

    const flicker = 0.7 + Math.sin(Date.now() * 0.008 + particle.x) * 0.3;

    ctx.globalAlpha = Math.max(0, particle.alpha) * flicker;

    ctx.fillStyle = particle.color;

    ctx.shadowBlur = particle.textSpark ? 12 : 15;
    ctx.shadowColor = particle.color;

    ctx.beginPath();

    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);

    ctx.fill();
  });

  particles = particles.filter((particle) => {
    return particle.alpha > 0;
  });

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  animationFrame = requestAnimationFrame(animateFireworks);
}

// =====================================
// 9. ЗАПУСК ВСЕГО ШОУ
// =====================================

function startFireworks() {
  if (fireworksStarted) return;

  if (!canvas || !ctx) {
    console.error('Canvas не найден!');
    return;
  }

  fireworksStarted = true;

  resizeCanvas();

  animateFireworks();

  // Три больших салюта

  createRocket();

  setTimeout(() => {
    createRocket();
  }, 1000);

  setTimeout(() => {
    createRocket();
  }, 2000);

  // После первых взрывов появляются надписи

  setTimeout(() => {
    createSparkText();
  }, 3800);
}

// =====================================
// 10. ПЕРЕХОД В ФИНАЛ
// =====================================

finalButton.addEventListener('click', () => {
  letterScene.classList.add('hidden');

  finalScene.classList.remove('hidden');

  startFireworks();
});
