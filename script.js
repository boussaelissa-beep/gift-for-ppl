/**
 * Romantic 4-Page Interactive Gift Website for Adel
 * Pure Vanilla JavaScript — No external frameworks
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. DOM ELEMENT REFERENCES
     ======================================================================== */
  const screens = {
    1: document.getElementById('page-1'),
    2: document.getElementById('page-2'),
    3: document.getElementById('page-3'),
    4: document.getElementById('page-4')
  };

  const btnToPage2 = document.getElementById('btn-to-page-2');
  const btnToPage3 = document.getElementById('btn-to-page-3');
  const btnToPage4 = document.getElementById('btn-to-page-4');
  const btnReplay = document.getElementById('btn-replay');

  const bgMusic = document.getElementById('bg-music');
  const ambientContainer = document.getElementById('ambient-particles');
  const finalLayer = document.getElementById('final-celebration-layer');

  let currentPage = 1;
  let audioStarted = false;
  let celebrationInterval = null;

  // Palette colors for floating hearts & stars
  const paletteColors = ['#F28DB2', '#83C9ED', '#FFE27A', '#FFA66B'];

  /* ========================================================================
     2. AUTOMATIC CONTINUOUS MUSIC (iOS Safari & Mobile Autoplay Safe)
     ======================================================================== */
  bgMusic.volume = 0.5;

  function startBackgroundMusic() {
    // Never restart if already playing
    if (audioStarted && !bgMusic.paused) return;

    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          audioStarted = true;
        })
        .catch(() => {
          // Will automatically retry on next user touch/click if browser blocked initial attempt
          audioStarted = false;
        });
    }
  }

  // Attempt immediate playback for browsers that allow autoplay,
  // and bind to the earliest user interaction (touchstart / pointerdown / click) for iOS Safari
  startBackgroundMusic();

  const unlockEvents = ['touchstart', 'pointerdown', 'click'];
  function handleFirstInteraction() {
    startBackgroundMusic();
    if (audioStarted) {
      unlockEvents.forEach((evt) =>
        document.removeEventListener(evt, handleFirstInteraction)
      );
    }
  }
  unlockEvents.forEach((evt) =>
    document.addEventListener(evt, handleFirstInteraction, { passive: true })
  );

  /* ========================================================================
     3. SMOOTH 4-PAGE SPA NAVIGATION (No Page Reloads, Music Persists)
     ======================================================================== */
  function navigateToPage(targetPageNumber) {
    if (targetPageNumber === currentPage || !screens[targetPageNumber]) return;

    // Ensure background music starts on the welcome heart tap and keeps playing across all pages
    startBackgroundMusic();

    // Fade out current screen
    screens[currentPage].classList.remove('active');

    // Fade in target screen
    screens[targetPageNumber].classList.add('active');
    currentPage = targetPageNumber;

    // Reset letter scroll position to top when opening Page 3
    if (targetPageNumber === 3) {
      const letterBody = document.querySelector('#page-3 .letter-body');
      if (letterBody) {
        letterBody.scrollTop = 0;
      }
    }

    // Trigger extra magical hearts & glowing stars on Page 4
    if (targetPageNumber === 4) {
      startFinalCelebration();
    } else {
      stopFinalCelebration();
    }
  }

  // Navigation Button Listeners
  btnToPage2.addEventListener('click', () => navigateToPage(2));
  btnToPage3.addEventListener('click', () => navigateToPage(3));
  btnToPage4.addEventListener('click', () => navigateToPage(4));
  btnReplay.addEventListener('click', () => navigateToPage(1));

  /* ========================================================================
     4. AMBIENT COLORFUL FLOATING HEARTS & SPARKLING STARS (Across All Pages)
     ======================================================================== */
  function createAmbientParticles() {
    const heartSymbols = ['♡', '♥', '❤'];
    const starSymbols = ['✦', '✧', '⋆', '✿'];

    // Create 16 colorful floating hearts
    for (let i = 0; i < 16; i++) {
      const heart = document.createElement('span');
      heart.className = 'ambient-heart';
      heart.textContent = heartSymbols[i % heartSymbols.length];

      const leftPos = Math.random() * 100;
      const size = 13 + Math.random() * 14;
      const duration = 9 + Math.random() * 10;
      const delay = Math.random() * 10;
      const color = paletteColors[i % paletteColors.length];

      heart.style.left = `${leftPos}%`;
      heart.style.fontSize = `${size}px`;
      heart.style.color = color;
      heart.style.animationDuration = `${duration}s`;
      heart.style.animationDelay = `${delay}s`;

      ambientContainer.appendChild(heart);
    }

    // Create 20 tiny twinkling stars & blossoms
    for (let i = 0; i < 20; i++) {
      const star = document.createElement('span');
      star.className = 'ambient-star';
      star.textContent = starSymbols[i % starSymbols.length];

      const color = i % 2 === 0 ? '#FFFFFF' : paletteColors[i % paletteColors.length];

      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.fontSize = `${11 + Math.random() * 12}px`;
      star.style.color = color;
      star.style.animationDuration = `${2 + Math.random() * 3}s`;
      star.style.animationDelay = `${Math.random() * 4}s`;

      ambientContainer.appendChild(star);
    }
  }

  /* ========================================================================
     5. PAGE FOUR EXTRA DREAMY CELEBRATION PARTICLES
     ======================================================================== */
  function spawnFinalHeart() {
    if (!finalLayer) return;

    const el = document.createElement('span');
    el.className = 'ambient-heart';
    const items = ['♡', '♥', '✦', '✧'];
    el.textContent = items[Math.floor(Math.random() * items.length)];

    const randomColor = paletteColors[Math.floor(Math.random() * paletteColors.length)];

    el.style.left = `${8 + Math.random() * 84}%`;
    el.style.fontSize = `${17 + Math.random() * 18}px`;
    el.style.color = randomColor;
    el.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.95)';
    el.style.animationDuration = `${5 + Math.random() * 4}s`;

    finalLayer.appendChild(el);

    setTimeout(() => {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    }, 9000);
  }

  function startFinalCelebration() {
    for (let i = 0; i < 10; i++) {
      setTimeout(spawnFinalHeart, i * 160);
    }
    if (!celebrationInterval) {
      celebrationInterval = setInterval(spawnFinalHeart, 600);
    }
  }

  function stopFinalCelebration() {
    if (celebrationInterval) {
      clearInterval(celebrationInterval);
      celebrationInterval = null;
    }
    if (finalLayer) {
      finalLayer.innerHTML = '';
    }
  }

  // Initialize background ambiance on load
  createAmbientParticles();
});