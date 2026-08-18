/**
 * ALEXANDRIA BURGER DIADEMA — MOTION & INTERACTION SYSTEM
 * Reference-Led Motion Grammar, Sticky Dynamics, Scroll Observers & Web Audio
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Hero Combo Variations
  const combos = [
    {
      headline: ['MAIOR', 'QUE A SUA FOME.', 'O PRIMEIRO', 'DO BRASIL'],
      colLeft: 'Mini smash burgers artesanais à vontade com blend especial e queijo derretido.',
      colRight: 'Rodízio completo com lanches doces exclusivos, porções e espaço kids em Diadema.'
    },
    {
      headline: ['SABOR', 'MARCANTE E ÚNICO.', 'EXPERIÊNCIA', 'SEM IGUAL'],
      colLeft: 'Smash burger especial com guacamole fresca artesanal, jalapeños e nachos crocantes.',
      colRight: 'Peça quantas rodadas quiser durante a noite toda sem limite na sua mesa.'
    },
    {
      headline: ['TRIPLO', 'SABOR E BLEND.', 'QUEIJO DERRETIDO', 'À VONTADE'],
      colLeft: 'Três smash patties grelhados na hora com cheddar cremoso e bacon crocante.',
      colRight: 'Acompanhado de coxinhas da asa crocantes e molhos artesanais inclusos.'
    }
  ];

  let currentIndex = 0;
  let isSoundEnabled = true;

  // DOM Elements
  const header = document.querySelector('.the-header');
  const heroHeadline = document.getElementById('heroHeadline');
  const colLeftText = document.getElementById('colLeftText');
  const colRightText = document.getElementById('colRightText');
  const sliderHandle = document.getElementById('sliderHandle');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const soundToggle = document.getElementById('soundToggle');
  const heroBurgerImg = document.getElementById('heroBurgerImg');
  const heroStage = document.getElementById('heroStage');
  const starburstBadge = document.querySelector('.starburst-badge');

  // Web Audio Context for procedural click synthesis
  let audioCtx = null;
  function playPop(freq = 440, type = 'sine') {
    if (!isSoundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioCtx = new AudioContext();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.6, audioCtx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch (e) {}
  }

  // Sound Toggle Interaction
  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      isSoundEnabled = !isSoundEnabled;
      const soundState = soundToggle.querySelector('.sound-state');
      const soundIcon = soundToggle.querySelector('.sound-icon');
      if (isSoundEnabled) {
        soundState.textContent = 'on';
        soundIcon.textContent = '🔊';
        playPop(520);
      } else {
        soundState.textContent = 'off';
        soundIcon.textContent = '🔇';
      }
    });
  }

  // Sticky Header Scroll Transition
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  }, { passive: true });

  // Hero Slider State Machine
  function goToSlide(index, isUserInteraction = false) {
    if (index < 0) index = combos.length - 1;
    if (index >= combos.length) index = 0;
    currentIndex = index;

    const combo = combos[currentIndex];

    // Tactile Micro-Jump Animation on Burger
    if (heroBurgerImg && isUserInteraction) {
      heroBurgerImg.style.transform = 'scale(0.94) translateY(-10px) rotate(-4deg)';
      setTimeout(() => {
        heroBurgerImg.style.transform = 'scale(1) translateY(0) rotate(-2deg)';
      }, 160);
    }

    // Update Staggered Headline Lines
    if (heroHeadline) {
      const lines = heroHeadline.querySelectorAll('.line');
      lines.forEach((line, i) => {
        if (isUserInteraction) {
          line.style.opacity = '0';
          line.style.transform = 'translateY(8px)';
          setTimeout(() => {
            line.textContent = combo.headline[i] || '';
            line.style.opacity = '1';
            line.style.transform = 'translateY(0)';
          }, 80 + i * 40);
        } else {
          line.textContent = combo.headline[i] || '';
          line.style.opacity = '1';
        }
      });
    }

    // Update Dual Columns
    if (colLeftText && colRightText) {
      if (isUserInteraction) {
        colLeftText.style.opacity = '0';
        colRightText.style.opacity = '0';
        setTimeout(() => {
          colLeftText.textContent = combo.colLeft;
          colRightText.textContent = combo.colRight;
          colLeftText.style.opacity = '1';
          colRightText.style.opacity = '1';
        }, 100);
      } else {
        colLeftText.textContent = combo.colLeft;
        colRightText.textContent = combo.colRight;
        colLeftText.style.opacity = '1';
        colRightText.style.opacity = '1';
      }
    }

    // Update Slider Handle Position (0%, 38%, 75%)
    if (sliderHandle) {
      const handlePositions = ['0%', '38%', '75%'];
      sliderHandle.style.left = handlePositions[currentIndex] || '0%';
    }

    if (isUserInteraction) {
      playPop(380 + currentIndex * 75);
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1, true));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1, true));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1, true);
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1, true);
  });

  // 3D Parallax Tilt on Hero Stage Mouse Movement
  if (heroStage && heroBurgerImg) {
    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = -(y / rect.height) * 14;
      const rotateY = (x / rect.width) * 14;

      heroBurgerImg.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(-2deg)`;
    });

    heroStage.addEventListener('mouseleave', () => {
      heroBurgerImg.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) rotateZ(-2deg)';
    });
  }

  // Interactive Pop-Art Starburst Sticker Click
  if (starburstBadge) {
    starburstBadge.addEventListener('click', () => {
      playPop(660);
      starburstBadge.style.transform = 'rotate(15deg) scale(1.18)';
      setTimeout(() => {
        starburstBadge.style.transform = 'rotate(-8deg) scale(1)';
      }, 250);
    });
  }

  // 2. Interactive Step Tracker Bar (Scene 2)
  const stepPills = document.querySelectorAll('.step-pill');
  const stepCards = document.querySelectorAll('.step-card');

  stepPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const stepIndex = parseInt(pill.getAttribute('data-step'), 10);
      playPop(480 + stepIndex * 60);

      stepPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      stepCards.forEach((card, i) => {
        if (i === stepIndex) {
          card.classList.add('active');
          card.style.transform = 'translate(-4px, -4px) scale(1.02)';
          setTimeout(() => {
            card.style.transform = '';
          }, 300);
        } else {
          card.classList.remove('active');
        }
      });
    });
  });

  // Sound cues on all action buttons and cards
  document.querySelectorAll('.banner-btn, .dial-action-btn, .showcase-card, .proof-item').forEach(el => {
    el.addEventListener('mouseenter', () => playPop(580));
  });

  // Init
  goToSlide(0, false);
});
