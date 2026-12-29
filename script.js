(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isSmallDevice = window.matchMedia('(max-width: 700px)').matches;
  const isLowPower = isSmallDevice || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

  // Ano do rodapé: mantém 2027 como ano inicial e avança automaticamente.
  const yearLabel = $('currentYear');
  if (yearLabel) {
    yearLabel.textContent = String(
      Math.max(2027, new Date().getFullYear())
    );
  }

  // Menu: funciona por toque, mouse e teclado.
  const menu = $('sideNav');
  const scrim = $('navScrim');
  const toggle = $('menuToggle');
  const closeMenuButton = $('closeMenu');

  function setMenu(open) {
    if (!menu || !scrim || !toggle) return;

    menu.classList.toggle('open', open);
    scrim.classList.toggle('show', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-open', open);

    if (open && closeMenuButton) closeMenuButton.focus();
    if (!open && toggle) toggle.focus({ preventScroll: true });
  }

  toggle?.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  closeMenuButton?.addEventListener('click', () => setMenu(false));
  scrim?.addEventListener('click', () => setMenu(false));

  menu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  // Contagem regressiva.
  // Atualiza uma vez por segundo e encerra ao chegar a zero.
  const target = new Date(2027, 0, 1, 0, 0, 0).getTime();
  const countMessage = $('countMessage');
  const countIds = ['days', 'hours', 'minutes', 'seconds'];

  function updateCountdown() {
    const diff = target - Date.now();

    if (diff <= 0) {
      countIds.forEach((id) => {
        if ($(id)) $(id).textContent = '00';
      });

      if (countMessage) {
        countMessage.textContent = 'Feliz 2027! Que Deus abençoe este novo ano.';
      }

      clearInterval(countdownTimer);
      return;
    }

    const values = [
      Math.floor(diff / 86400000),
      Math.floor((diff % 86400000) / 3600000),
      Math.floor((diff % 3600000) / 60000),
      Math.floor((diff % 60000) / 1000)
    ];

    countIds.forEach((id, index) => {
      const element = $(id);

      if (element) {
        element.textContent = String(values[index]).padStart(
          index === 0 ? 3 : 2,
          '0'
        );
      }
    });
  }

  let countdownTimer = null;

  updateCountdown();

  if (Date.now() < target) {
    countdownTimer = setInterval(updateCountdown, 1000);
  }

  // Versículos.
  const verses = [
    ['O Senhor te abençoe e te guarde.', 'Números 6:24'],
    ['O Senhor é o meu pastor; nada me faltará.', 'Salmos 23:1'],
    ['Tudo posso naquele que me fortalece.', 'Filipenses 4:13'],
    ['Entrega o teu caminho ao Senhor; confia nele.', 'Salmos 37:5'],
    ['Deus é o nosso refúgio e fortaleza.', 'Salmos 46:1'],
    ['O choro pode durar uma noite, mas a alegria vem pela manhã.', 'Salmos 30:5'],
    ['Seja forte e corajoso. Não tenha medo.', 'Josué 1:9'],
    ['As misericórdias do Senhor se renovam a cada manhã.', 'Lamentações 3:22–23'],
    ['O amor jamais acaba.', '1 Coríntios 13:8'],
    ['Em paz me deito e logo adormeço.', 'Salmos 4:8']
  ];

  let lastVerse = 0;

  $('newVerse')?.addEventListener('click', () => {
    let next;

    do {
      next = Math.floor(Math.random() * verses.length);
    } while (next === lastVerse);

    lastVerse = next;

    const text = $('verseText');
    const reference = $('verseReference');

    if (text) {
      if (!prefersReducedMotion.matches && typeof text.animate === 'function') {
        text.animate(
          [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(6px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          { duration: 300 }
        );
      }

      text.textContent = verses[next][0];
    }

    if (reference) {
      reference.textContent = verses[next][1];
    }
  });

  // Música: só carrega e toca após ação do visitante.
  const music = $('bgMusic');
  const musicButton = $('musicBtn');

  musicButton?.addEventListener('click', async () => {
    if (!music) return;

    if (music.paused) {
      try {
        music.volume = 0.35;
        await music.play();

        musicButton.innerHTML = '♫ <span>Música: on</span>';
        musicButton.setAttribute('aria-pressed', 'true');
      } catch {
        musicButton.innerHTML = '♫ <span>Áudio indisponível</span>';
      }
    } else {
      music.pause();

      musicButton.innerHTML = '♫ <span>Música: off</span>';
      musicButton.setAttribute('aria-pressed', 'false');
    }
  });

  // Controle dos sons.
  let soundEnabled = true;

  $('soundBtn')?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;

    $('soundBtn').innerHTML = soundEnabled
      ? '◖ <span>Sons: on</span>'
      : '◖ <span>Sons: off</span>';

    $('soundBtn').setAttribute('aria-pressed', String(soundEnabled));
  });

  // Botão Amém.
  $('amenBtn')?.addEventListener('click', () => {
    const feedback = $('amenFeedback');
    const button = $('amenBtn');

    if (feedback) {
      feedback.textContent = 'Amém! Que assim seja. 🙏';
    }

    if (button) {
      button.textContent = 'Amém recebido ♥';
    }
  });

  // Compartilhamento.
  $('shareBtn')?.addEventListener('click', async () => {
    const shareData = {
      title: 'Feliz 2027',
      text: 'Que 2027 seja marcado pela presença de Jesus. Que Deus abençoe sua casa, sua família e seus projetos.',
      url: location.href
    };

    const button = $('shareBtn');

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(
          `${shareData.text} ${shareData.url}`
        );

        button.textContent = '✓ Mensagem copiada';
      } else {
        button.textContent = `${shareData.text} ${shareData.url}`;
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        button.textContent = 'Não foi possível compartilhar';
      }
    }
  });

  // Cidade em camadas:
  // menos prédios e janelas em dispositivos modestos.
  const cityLayers = [
    {
      id: 'cityFar',
      count: isLowPower ? 12 : 22,
      min: 54,
      max: 120,
      height: 30,
      cols: 4
    },
    {
      id: 'cityMid',
      count: isLowPower ? 10 : 19,
      min: 65,
      max: 145,
      height: 43,
      cols: 5
    },
    {
      id: 'cityNear',
      count: isLowPower ? 9 : 16,
      min: 75,
      max: 170,
      height: 56,
      cols: 5
    }
  ];

  cityLayers.forEach((layer, layerIndex) => {
    const host = $(layer.id);

    if (!host) return;

    const fragment = document.createDocumentFragment();

    for (let n = 0; n < layer.count; n++) {
      const building = document.createElement('div');

      const isHouse = layerIndex === 2 && n % 6 === 2;
      const isTower = !isHouse && n % 5 === 0;

      building.className = `city-building${isHouse ? ' house' : isTower ? ' tower' : ' roof'}`;

      const width = Math.round(
        layer.min + Math.random() * (layer.max - layer.min)
      );

      const height = Math.round(
        layer.height + Math.random() * (layer.height * 1.2)
      );

      const cols = isHouse
        ? 2
        : Math.max(3, Math.round(width / (isLowPower ? 27 : 19)));

      building.style.setProperty('--building-width', `${width}px`);
      building.style.setProperty('--building-height', `${height}vh`);
      building.style.setProperty('--depth', `${-layerIndex * 45}px`);
      building.style.setProperty('--cols', cols);

      const windows = document.createElement('div');
      windows.className = 'windows';

      const rows = Math.max(
        2,
        Math.floor(height * (innerHeight / 100) / (isLowPower ? 38 : 25))
      );

      for (let w = 0; w < cols * rows; w++) {
        const light = document.createElement('i');

        light.style.setProperty(
          '--lit',
          Math.random() > 0.38
            ? (Math.random() * 0.5 + 0.25).toFixed(2)
            : '.04'
        );

        if (!isLowPower && !prefersReducedMotion.matches) {
          light.style.setProperty(
            '--delay',
            `${(-Math.random() * 6).toFixed(2)}s`
          );

          light.style.setProperty(
            '--twinkle',
            `${(5 + Math.random() * 5).toFixed(1)}s`
          );
        }

        windows.appendChild(light);
      }

      building.appendChild(windows);

      if (isTower) {
        const antenna = document.createElement('span');
        antenna.className = 'antenna';
        building.appendChild(antenna);
      }

      fragment.appendChild(building);
    }

    const secondSet = fragment.cloneNode(true);

    host.appendChild(fragment);
    host.appendChild(secondSet);
  });

  // Céu estrelado:
  // pausa quando a aba não está visível.
  // Em aparelhos leves atualiza menos.
  const sky = $('skyCanvas');
  const skyContext = sky?.getContext('2d', { alpha: true });

  let stars = [];
  let skyWidth = 0;
  let skyHeight = 0;
  let skyFrame = 0;
  let lastSkyDraw = 0;

  const skyInterval = isLowPower ? 100 : 50;

  function resizeSky() {
    if (!sky || !skyContext) return;

    const ratio = Math.min(
      window.devicePixelRatio || 1,
      isLowPower ? 1 : 1.5
    );

    skyWidth = window.innerWidth;
    skyHeight = window.innerHeight;

    sky.width = Math.round(skyWidth * ratio);
    sky.height = Math.round(skyHeight * ratio);

    sky.style.width = `${skyWidth}px`;
    sky.style.height = `${skyHeight}px`;

    skyContext.setTransform(ratio, 0, 0, ratio, 0, 0);

    const amount = Math.min(
      isLowPower ? 45 : 95,
      Math.floor(
        skyWidth * skyHeight / (isLowPower ? 18000 : 11000)
      )
    );

    stars = Array.from({ length: amount }, () => ({
      x: Math.random() * skyWidth,
      y: Math.random() * skyHeight,
      r: Math.random() * 1.2 + 0.25,
      a: Math.random() * 0.55 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.012 + 0.003
    }));
  }

  function drawSky(time) {
    skyFrame = 0;

    if (!skyContext || document.hidden || prefersReducedMotion.matches) {
      return;
    }

    if (time - lastSkyDraw < skyInterval) {
      skyFrame = requestAnimationFrame(drawSky);
      return;
    }

    lastSkyDraw = time;

    skyContext.clearRect(0, 0, skyWidth, skyHeight);

    for (const star of stars) {
      skyContext.globalAlpha =
        star.a * (0.72 + Math.sin(time * star.speed + star.phase) * 0.28);

      skyContext.fillStyle = '#fff2d2';
      skyContext.beginPath();
      skyContext.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      skyContext.fill();
    }

    skyContext.globalAlpha = 1;
    skyFrame = requestAnimationFrame(drawSky);
  }

  function startSky() {
    if (
      !skyFrame &&
      !document.hidden &&
      !prefersReducedMotion.matches
    ) {
      skyFrame = requestAnimationFrame(drawSky);
    }
  }

  function stopSky() {
    if (skyFrame) {
      cancelAnimationFrame(skyFrame);
    }

    skyFrame = 0;
  }

  resizeSky();
  startSky();

  window.addEventListener('resize', resizeSky, { passive: true });

  // Fogos:
  // nenhum disparo automático.
  // O Canvas só anima enquanto há partículas.
  const fireworksCanvas = $('fireworksCanvas');
  const fireworksContext = fireworksCanvas?.getContext('2d', { alpha: true });

  let fw = 0;
  let fh = 0;
  let ratio = 1;
  let fireworks = [];
  let fireworksFrame = 0;

  function resizeFireworks() {
    if (!fireworksCanvas || !fireworksContext) return;

    ratio = Math.min(
      window.devicePixelRatio || 1,
      isLowPower ? 1 : 1.5
    );

    fw = window.innerWidth;
    fh = window.innerHeight;

    fireworksCanvas.width = Math.round(fw * ratio);
    fireworksCanvas.height = Math.round(fh * ratio);

    fireworksCanvas.style.width = `${fw}px`;
    fireworksCanvas.style.height = `${fh}px`;

    fireworksContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function burst(x, y) {
    if (!fireworksContext) return;

    const hue = Math.floor(Math.random() * 360);

    const particleCount = prefersReducedMotion.matches
      ? 14
      : isLowPower
        ? 30
        : 65;

    const particles = Array.from({ length: particleCount }, () => {
      const angle = Math.random() * Math.PI * 2;

      const speed =
        Math.random() * (isLowPower ? 3.5 : 5) + 1;

      return {
        x,
        y,
        previousX: x,
        previousY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: Math.random() * 0.014 + 0.012,
        size: Math.random() * 2 + 0.8
      };
    });

    fireworks.push({ particles, hue });

    if (!fireworksFrame) {
      fireworksFrame = requestAnimationFrame(animateFireworks);
    }
  }

  function animateFireworks() {
    fireworksFrame = 0;

    if (!fireworksContext || document.hidden) {
      fireworks = [];
      return;
    }

    fireworksContext.clearRect(0, 0, fw, fh);

    for (let index = fireworks.length - 1; index >= 0; index--) {
      const firework = fireworks[index];
      const ctx = fireworksContext;

      for (const particle of firework.particles) {
        particle.previousX = particle.x;
        particle.previousY = particle.y;

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.035;
        particle.vx *= 0.99;
        particle.life -= particle.decay;

        const alpha = Math.max(0, particle.life);

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = `hsl(${firework.hue} 100% 72%)`;
        ctx.lineWidth = particle.size * 0.7;

        ctx.beginPath();
        ctx.moveTo(particle.previousX, particle.previousY);
        ctx.lineTo(particle.x, particle.y);
        ctx.stroke();
      }

      firework.particles = firework.particles.filter(
        (particle) => particle.life > 0
      );

      if (!firework.particles.length) {
        fireworks.splice(index, 1);
      }
    }

    fireworksContext.globalAlpha = 1;

    if (fireworks.length) {
      fireworksFrame = requestAnimationFrame(animateFireworks);
    } else {
      fireworksContext.clearRect(0, 0, fw, fh);
    }
  }

  resizeFireworks();

  window.addEventListener('resize', resizeFireworks, { passive: true });

  $('fireworkBtn')?.addEventListener('click', () => {
    burst(fw * 0.22, fh * 0.27);
    burst(fw * 0.50, fh * 0.18);
    burst(fw * 0.78, fh * 0.25);

    if (!prefersReducedMotion.matches && !isLowPower) {
      window.setTimeout(() => burst(fw * 0.36, fh * 0.16), 260);
      window.setTimeout(() => burst(fw * 0.64, fh * 0.13), 520);
    }

    if (soundEnabled) {
      const audio = $('fireSound');

      if (audio) {
        audio.currentTime = 0;
        audio.volume = 0.25;
        audio.play().catch(() => {});
      }
    }
  });

  // Economiza bateria ao trocar de aba ou minimizar o navegador.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopSky();

      if (fireworksFrame) {
        cancelAnimationFrame(fireworksFrame);
      }

      fireworksFrame = 0;
      fireworks = [];

      fireworksContext?.clearRect(0, 0, fw, fh);
    } else {
      startSky();
    }
  });

  prefersReducedMotion.addEventListener?.('change', () => {
    if (prefersReducedMotion.matches) {
      stopSky();
    } else {
      startSky();
    }
  });

  // Cache offline básico:
  // somente quando publicado em HTTPS ou localhost.
  if (
    'serviceWorker' in navigator &&
    (
      location.protocol === 'https:' ||
      location.hostname === 'localhost'
    )
  ) {
    window.addEventListener(
      'load',
      () => {
        navigator.serviceWorker
          .register('./service-worker.js')
          .catch(() => {});
      },
      { once: true }
    );
  }

})();