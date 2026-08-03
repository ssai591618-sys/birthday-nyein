/**
 * Birthday Surprise for Nyein
 * Pure JavaScript — no frameworks
 */

(function () {
  'use strict';

  /* ========== CONFIG ========== */
  const CONFIG = {
    // Set Nyein's birthday: month (0-11), day
    birthdayMonth: 7, // August (0 = January)
    birthdayDay: 10,
    photoCount: 10,
    photoCaptions: [
      'Our first memory together',
      'A beautiful moment',
      'Smiles and sunshine',
      'Adventures with you',
      'My favorite person',
      'Together forever',
      'Sweet memories',
      'You make me happy',
      'Love always',
      'My heart belongs to you'
    ]
  };

  /* ========== DOM REFS ========== */
  const bgMusic = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const musicLabel = document.getElementById('musicLabel');
  const openSurpriseBtn = document.getElementById('openSurprise');
  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const floatingHearts = document.getElementById('floatingHearts');

  let currentPhotoIndex = 0;
  let isMusicPlaying = false;

  /* ========== HERO ENTRANCE ========== */
  function initHeroAnimation() {
    const elements = document.querySelectorAll('.animate-in');
    elements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ========== SCROLL REVEAL ========== */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const timeline = document.querySelector('.timeline');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });

    if (timeline) {
      const timelineObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.1 }
      );
      timelineObserver.observe(timeline);
    }
  }

  /* ========== OPEN SURPRISE BUTTON ========== */
  function initOpenSurprise() {
    if (!openSurpriseBtn) return;

    openSurpriseBtn.addEventListener('click', function () {
      const target = document.getElementById('loveMessage');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ========== PHOTO GALLERY ========== */
  function buildGallery() {
    if (!galleryGrid) return;

    for (let i = 1; i <= CONFIG.photoCount; i++) {
      const item = document.createElement('div');
      item.className = 'gallery__item reveal';
      item.dataset.index = i - 1;

      const img = document.createElement('img');
      img.src = 'photo' + i + '.jpg';
      img.alt = 'Memory ' + i;
      img.loading = 'lazy';

      img.onerror = function () {
        const placeholder = document.createElement('div');
        placeholder.className = 'gallery__placeholder';
        placeholder.textContent = 'Photo ' + i;
        item.replaceChild(placeholder, img);
      };

      const overlay = document.createElement('div');
      overlay.className = 'gallery__overlay';

      const caption = document.createElement('span');
      caption.className = 'gallery__caption';
      caption.textContent = CONFIG.photoCaptions[i - 1] || 'Memory ' + i;

      overlay.appendChild(caption);
      item.appendChild(img);
      item.appendChild(overlay);

      item.addEventListener('click', function () {
        openLightbox(parseInt(item.dataset.index, 10));
      });

      galleryGrid.appendChild(item);
    }

    initScrollReveal();
  }

  /* ========== LIGHTBOX ========== */
  function openLightbox(index) {
    currentPhotoIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightboxImage() {
    const photoNum = currentPhotoIndex + 1;
    lightboxImg.src = 'photo' + photoNum + '.jpg';
    lightboxImg.alt = 'Memory ' + photoNum;
    lightboxCaption.textContent =
      CONFIG.photoCaptions[currentPhotoIndex] || 'Memory ' + photoNum;

    lightboxImg.onerror = function () {
      lightboxImg.src =
        'data:image/svg+xml,' +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">' +
            '<rect fill="%23fce7ec" width="400" height="500"/>' +
            '<text x="200" y="250" text-anchor="middle" fill="%23d9567d" font-family="serif" font-size="24">Photo ' +
            photoNum +
            '</text></svg>'
        );
    };
  }

  function navigateLightbox(direction) {
    currentPhotoIndex =
      (currentPhotoIndex + direction + CONFIG.photoCount) % CONFIG.photoCount;
    updateLightboxImage();
  }

  function initLightbox() {
    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener('click', function () {
      navigateLightbox(-1);
    });

    lightboxNext.addEventListener('click', function () {
      navigateLightbox(1);
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    });
  }

  /* ========== COUNTDOWN ========== */
  function getNextBirthday() {
    const now = new Date();
    const year = now.getFullYear();
    let birthday = new Date(year, CONFIG.birthdayMonth, CONFIG.birthdayDay);

    if (now > birthday) {
      birthday = new Date(year + 1, CONFIG.birthdayMonth, CONFIG.birthdayDay);
    }

    return birthday;
  }

  function isBirthdayToday() {
    const now = new Date();
    return (
      now.getMonth() === CONFIG.birthdayMonth &&
      now.getDate() === CONFIG.birthdayDay
    );
  }

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    const cdDays = document.getElementById('cdDays');
    const cdHours = document.getElementById('cdHours');
    const cdMinutes = document.getElementById('cdMinutes');
    const cdSeconds = document.getElementById('cdSeconds');
    const countdownMessage = document.getElementById('countdownMessage');

    if (isBirthdayToday()) {
      cdDays.textContent = '🎂';
      cdHours.textContent = '🎉';
      cdMinutes.textContent = '❤️';
      cdSeconds.textContent = '🎁';
      if (countdownMessage) {
        countdownMessage.textContent =
          'Happy Birthday, Nyein! Today is your special day! 🎂❤️';
      }
      return;
    }

    const now = new Date();
    const target = getNextBirthday();
    const diff = target - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMinutes.textContent = pad(minutes);
    cdSeconds.textContent = pad(seconds);

    if (countdownMessage) {
      countdownMessage.textContent =
        days === 0
          ? 'Her birthday is today! 🎉'
          : days + ' days until Nyein\'s next birthday';
    }
  }

  /* ========== MUSIC PLAYER ========== */
  function toggleMusic() {
    if (isMusicPlaying) {
      bgMusic.pause();
      playIcon.classList.remove('hidden');
      pauseIcon.classList.add('hidden');
      musicBtn.classList.remove('is-playing');
      musicLabel.textContent = 'Play Music';
      isMusicPlaying = false;
    } else {
      bgMusic.play().then(function () {
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
        musicBtn.classList.add('is-playing');
        musicLabel.textContent = 'Pause Music';
        isMusicPlaying = true;
      }).catch(function () {
        musicLabel.textContent = 'Add music.mp3';
      });
    }
  }

  function initMusic() {
    musicBtn.addEventListener('click', toggleMusic);
  }

  /* ========== FLOATING HEARTS ========== */
  function createFloatingHeart() {
    if (!floatingHearts) return;

    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = ['❤️', '💕', '💖', '💗', '✨'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    heart.style.animationDuration = (6 + Math.random() * 6) + 's';

    floatingHearts.appendChild(heart);

    heart.addEventListener('animationend', function () {
      heart.remove();
    });
  }

  function initFloatingHearts() {
    const finale = document.getElementById('finale');
    if (!finale) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setInterval(createFloatingHeart, 800);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(finale);
  }

  /* ========== INIT ========== */
  function init() {
    initHeroAnimation();
    initScrollReveal();
    initOpenSurprise();
    buildGallery();
    initLightbox();
    initMusic();
    initFloatingHearts();
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
