const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

window.addEventListener('DOMContentLoaded', () => {
  const els = [
    '.hero-eyebrow', '.hero-title',
    '.hero-desc', '.hero-btns', '.hero-visual'
  ];
  els.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 50);
  });
});
// WHY SECTION - Advanced Cards Animation
const cards = document.querySelectorAll('.feature-card');

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-delay') * 120;
      setTimeout(() => {
        entry.target.style.transition = `opacity 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}ms, transform 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}ms, border-color 0.4s, box-shadow 0.4s`;
        entry.target.classList.add('visible');
      }, 50);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

cards.forEach(card => {
  // Mouse move 3D effect
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 12;
    const rotateY = (centerX - x) / 12;

    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

    // تحريك الـ glow مع الماوس
    const glow = card.querySelector('.card-glow');
    if (glow) {
      glow.style.left = `${x - 80}px`;
      glow.style.top = `${y - 80}px`;
      glow.style.opacity = '1';
    }
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    const glow = card.querySelector('.card-glow');
    if (glow) glow.style.opacity = '0';
  });

  cardObserver.observe(card);
});

// ABOUT animation
const aboutContent = document.querySelector('.about-content');
if (aboutContent) {
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        aboutObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  aboutObserver.observe(aboutContent);
}
// SKILLS - progress bars + cards animation
const skillCards = document.querySelectorAll('.skill-card');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-skill') * 120;
      setTimeout(() => {
        entry.target.classList.add('visible');
        // شغّل الـ progress bar
        
      }, delay);
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

skillCards.forEach(card => skillObserver.observe(card));



// SKILL CARDS - 3D tilt + glow + icon rotation
const skillCardsList = document.querySelectorAll('.skill-card');

skillCardsList.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 12;
    const rotateY = (centerX - x) / 12;

    // 3D tilt
    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

    // glow يتبع الماوس
    const glow = card.querySelector('.skill-card-glow');
    if (glow) {
      glow.style.left = `${x - 80}px`;
      glow.style.top = `${y - 80}px`;
      glow.style.opacity = '1';
    }

    // icon translateZ
    const icon = card.querySelector('.skill-card-icon');
    if (icon) icon.style.transform = `translateZ(20px) rotate(8deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    const glow = card.querySelector('.skill-card-glow');
    if (glow) glow.style.opacity = '0';
    const icon = card.querySelector('.skill-card-icon');
    if (icon) icon.style.transform = '';
  });
});


// HERO PHOTO - 3D tilt effect
const photoFrame = document.querySelector('.photo-frame');

if (photoFrame) {
  photoFrame.addEventListener('mousemove', (e) => {
    const rect = photoFrame.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;

    photoFrame.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  photoFrame.addEventListener('mouseleave', () => {
    photoFrame.style.transform = '';
  });
}

// CONTACT animations
const contactHeading = document.querySelector('.contact-heading');
const contactCards = document.querySelectorAll('.contact-card');

const contactObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      contactObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

if (contactHeading) contactObserver.observe(contactHeading);

contactCards.forEach((card, i) => {
  setTimeout(() => contactObserver.observe(card), i * 100);

  // glow يتبع الماوس
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const glow = card.querySelector('.contact-card-glow');
    if (glow) {
      glow.style.left = `${x - 80}px`;
      glow.style.top = `${y - 80}px`;
      glow.style.opacity = '1';
    }
  });

  card.addEventListener('mouseleave', () => {
    const glow = card.querySelector('.contact-card-glow');
    if (glow) glow.style.opacity = '0';
  });
});

// WORK TICKER - يدخل من اليمين الأول، وبعدين يكمل اللوب
// const workTrack = document.getElementById('workTrack');

// if (workTrack) {
//   // انتظر شوية بعد تحميل الصفحة، ثم حركه لمكانه الطبيعي
//   setTimeout(() => {
//     workTrack.style.transition = 'transform 1.2s cubic-bezier(0.25, 0.1, 0.25, 1)';
//     workTrack.style.transform = 'translateX(0)';

//     // بعد ما يوصل مكانه، شغّل اللوب العادي
//     setTimeout(() => {
//       workTrack.style.transition = '';
//       workTrack.classList.add('entered');
//     }, 1200);
//   }, 300);
// } 

// WORK TICKER - حركة أوتوماتيك + تحكم بالسحب (Drag)
const workWrapper = document.querySelector('.work-ticker-wrapper');
const workTrackEl = document.getElementById('workTrack');

if (workWrapper && workTrackEl) {

  let posX = 0;
  const speed = 1.5;
  let isDragging = false;
  let startX = 0;
  let dragStartPos = 0;
  let isPaused = false;

  const halfWidth = () => workTrackEl.scrollWidth / 2;

  function autoScroll() {
    if (!isDragging && !isPaused) {
      posX -= speed;
      if (Math.abs(posX) >= halfWidth()) {
        posX = 0;
      }
      workTrackEl.style.transform = `translateX(${posX}px)`;
    }
    requestAnimationFrame(autoScroll);
  }
  requestAnimationFrame(autoScroll);

  workWrapper.addEventListener('mouseenter', () => { isPaused = true; });
  workWrapper.addEventListener('mouseleave', () => { isPaused = false; });

  workWrapper.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX;
    dragStartPos = posX;
    workWrapper.style.cursor = 'grabbing';
  });
  window.addEventListener('mouseup', () => {
    isDragging = false;
    workWrapper.style.cursor = 'grab';
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.pageX - startX;
    posX = dragStartPos + dx;
    if (posX > 0) posX = 0;
    if (posX < -halfWidth()) posX = -halfWidth();
    workTrackEl.style.transform = `translateX(${posX}px)`;
  });

  workWrapper.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].pageX;
    dragStartPos = posX;
  });
  workWrapper.addEventListener('touchend', () => {
    isDragging = false;
  });
  workWrapper.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const dx = e.touches[0].pageX - startX;
    posX = dragStartPos + dx;
    if (posX > 0) posX = 0;
    if (posX < -halfWidth()) posX = -halfWidth();
    workTrackEl.style.transform = `translateX(${posX}px)`;
  });
}

// REVIEWS - cards animation
const reviewCards = document.querySelectorAll('.review-card');

const reviewObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-delay') * 150;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      reviewObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

reviewCards.forEach(card => reviewObserver.observe(card));


// SHOWREEL - يشغل الفيديو جوا الصفحة عند الضغط على Play
const showreelBtn = document.getElementById('showreelPlayBtn');
const showreelVideo = document.getElementById('showreelVideo');

if (showreelBtn && showreelVideo) {
  showreelBtn.addEventListener('click', () => {
    showreelVideo.src = showreelVideo.getAttribute('data-src');
    showreelVideo.style.display = 'block';

    document.querySelector('.showreel-img').style.display = 'none';
    document.querySelector('.showreel-overlay').style.display = 'none';
    document.querySelector('.showreel-caption').style.display = 'none';
    showreelBtn.style.display = 'none';
  });
}

// WORK CARDS - تشغيل الفيديو جوا كل كارد عند الضغط على Play
document.querySelectorAll('.work-media .play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const videoUrl = btn.getAttribute('data-video');
    const media = btn.closest('.work-media');
    const iframe = media.querySelector('.work-video-embed');
    const img = media.querySelector('.work-img');
    const overlay = media.querySelector('.work-media-overlay');
    const badge = media.querySelector('.ai-badge');

    if (iframe && videoUrl) {
      iframe.src = videoUrl;
      iframe.style.display = 'block';
      if (img) img.style.display = 'none';
      if (overlay) overlay.style.display = 'none';
      if (badge) badge.style.display = 'none';
      btn.style.display = 'none';
    }
  });
});