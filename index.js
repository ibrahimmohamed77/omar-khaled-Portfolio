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
const workTrack = document.getElementById('workTrack');

if (workTrack) {
  // انتظر شوية بعد تحميل الصفحة، ثم حركه لمكانه الطبيعي
  setTimeout(() => {
    workTrack.style.transition = 'transform 1.2s cubic-bezier(0.25, 0.1, 0.25, 1)';
    workTrack.style.transform = 'translateX(0)';

    // بعد ما يوصل مكانه، شغّل اللوب العادي
    setTimeout(() => {
      workTrack.style.transition = '';
      workTrack.classList.add('entered');
    }, 1200);
  }, 300);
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