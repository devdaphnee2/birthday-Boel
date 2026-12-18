document.addEventListener('DOMContentLoaded', () => {
  // 1. Agrandissement des cartes photo (Lightbox)
  const polaroids = document.querySelectorAll('.polaroid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeLightbox = document.getElementById('close-lightbox');

  if (polaroids.length > 0 && lightbox && lightboxImg && lightboxCaption && closeLightbox) {
    polaroids.forEach((card) => {
      card.addEventListener('click', () => {
        const innerImg = card.querySelector('img');
        const imgSrc = card.dataset.img || (innerImg ? innerImg.src : '');
        const captionText = card.dataset.caption || (innerImg ? innerImg.alt : '');

        lightboxImg.src = imgSrc;
        lightboxImg.alt = captionText;
        lightboxCaption.textContent = captionText;
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    function fermerLightbox() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    closeLightbox.addEventListener('click', fermerLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) fermerLightbox();
    });
  }

  // 2. Cartes à retourner + compteur
  const flipCards = document.querySelectorAll('.flip-card');
  const cardsCounter = document.getElementById('cards-counter');

  if (flipCards.length > 0) {
    flipCards.forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('flipped');
        card.dataset.seen = 'true';

        if (cardsCounter) {
          const seenCount = document.querySelectorAll('.flip-card[data-seen="true"]').length;
          cardsCounter.textContent = `Découvertes : ${seenCount} / ${flipCards.length}`;
        }
      });
    });
  }

  // 3. Mini-quiz romantique
  const loveQuiz = document.getElementById('love-quiz');
  const quizResult = document.getElementById('quiz-result');
  const quizReset = document.getElementById('quiz-reset');

  function reinitialiserQuiz() {
    if (!loveQuiz) return;
    loveQuiz.reset();
    loveQuiz.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.checked = false;
    });
    if (quizResult) quizResult.textContent = '';
  }

  reinitialiserQuiz();
  window.addEventListener('pageshow', reinitialiserQuiz);

  if (quizReset) quizReset.addEventListener('click', reinitialiserQuiz);

  if (loveQuiz && quizResult) {
    loveQuiz.addEventListener('submit', (e) => {
      e.preventDefault();
      const questions = loveQuiz.querySelectorAll('.quiz-question');
      let score = 0;
      let answeredCount = 0;

      questions.forEach((question, index) => {
        const expected = question.dataset.answer;
        const selected = question.querySelector(`input[name="q${index + 1}"]:checked`);
        if (selected) {
          answeredCount += 1;
          if (selected.value === expected) score += 1;
        }
      });

      if (answeredCount < questions.length) {
        quizResult.innerHTML = `<span style="color: var(--rose-accent);">Réponds à toutes les questions pour voir ton score ❤️</span>`;
        return;
      }

      if (score === questions.length) {
        quizResult.textContent = `Score parfait (${score}/${questions.length}) ! Tu connais déjà notre début d'histoire sur le bout des doigts. Joyeux anniversaire M. Boel Meli ✨`;
      } else if (score >= 2) {
        quizResult.textContent = `Bien joué (${score}/${questions.length}) ! En deux semaines, on a déjà de sacrés repères malgré la distance jusqu'au Ghana. Joyeux anniversaire M. Boel Meli ❤️`;
      } else {
        quizResult.textContent = `Résultat : ${score}/${questions.length} — pas grave, tu as tout le temps pour rattraper ça ! Joyeux anniversaire M. Boel Meli ❤️`;
      }
    });
  }

  // 4. Bouton "Faire un vœu" avec confettis
  const confettiBtn = document.getElementById('confetti-btn');
  const wishConfirmation = document.getElementById('wish-confirmation');

  if (confettiBtn && wishConfirmation) {
    confettiBtn.addEventListener('click', () => {
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 110,
          spread: 70,
          origin: { y: 0.72 },
          colors: ['#7c3aed', '#ec4899', '#ddd6fe', '#ffffff']
        });
      }
      wishConfirmation.textContent = 'Joyeux anniversaire M. Boel Meli ❤️ Ton vœu est envoyé vers le Ghana !';
    });
  }

  // 5. Cadeau surprise : vue blanche + gâteau + mélodie "Happy Birthday"
  const giftFab = document.getElementById('gift-fab');
  const giftPage = document.getElementById('gift-page');
  const closeGiftBtn = document.getElementById('close-gift-btn');
  const replaySongBtn = document.getElementById('replay-song-btn');

  let audioCtx = null;

  function playHappyBirthday() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const notes = [
        [261.63, 0.35], [261.63, 0.35], [293.66, 0.7], [261.63, 0.7], [349.23, 0.7], [329.63, 1.2],
        [261.63, 0.35], [261.63, 0.35], [293.66, 0.7], [261.63, 0.7], [392.00, 0.7], [349.23, 1.2],
        [261.63, 0.35], [261.63, 0.35], [523.25, 0.7], [440.00, 0.7], [349.23, 0.7], [329.63, 0.7], [293.66, 1.2],
        [466.16, 0.35], [466.16, 0.35], [440.00, 0.7], [349.23, 0.7], [392.00, 0.7], [349.23, 1.4]
      ];

      let currentTime = audioCtx.currentTime + 0.05;
      const tempo = 0.42;

      notes.forEach(([freq, beats]) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, currentTime);

        const duration = beats * tempo;
        gain.gain.setValueAtTime(0.001, currentTime);
        gain.gain.exponentialRampToValueAtTime(0.14, currentTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, currentTime + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(currentTime);
        osc.stop(currentTime + duration + 0.02);
        currentTime += duration;
      });
    } catch (err) {
      // Ignore si bloqué par le navigateur
    }
  }

  function launchGiftConfetti() {
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#7c3aed', '#ec4899', '#c084fc', '#fde047']
      });
    }
  }

  if (giftFab && giftPage) {
    giftFab.addEventListener('click', () => {
      giftPage.classList.add('active');
      giftPage.setAttribute('aria-hidden', 'false');
      launchGiftConfetti();
      playHappyBirthday();
    });
  }

  if (closeGiftBtn && giftPage) {
    closeGiftBtn.addEventListener('click', () => {
      giftPage.classList.remove('active');
      giftPage.setAttribute('aria-hidden', 'true');
    });
  }

  if (replaySongBtn) {
    replaySongBtn.addEventListener('click', () => {
      launchGiftConfetti();
      playHappyBirthday();
    });
  }

  // 6. Hero Slider plein écran (défilement toutes les 2 secondes + flèches < >)
  const heroSlider = document.getElementById('hero-slider');
  if (heroSlider) {
    const heroSlides = heroSlider.querySelectorAll('.hero-slide');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    let heroIndex = 0;
    let heroTimer = null;

    function showHeroSlide(index) {
      heroIndex = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === heroIndex);
      });
    }

    function startHeroTimer() {
      if (heroTimer) clearInterval(heroTimer);
      heroTimer = setInterval(() => {
        showHeroSlide(heroIndex + 1);
      }, 2000);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showHeroSlide(heroIndex - 1);
        startHeroTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showHeroSlide(heroIndex + 1);
        startHeroTimer();
      });
    }

    showHeroSlide(0);
    startHeroTimer();
  }
});