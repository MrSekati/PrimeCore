/* =============================
   PRIMECORE DIGITAL – MAIN JS
   Premium Micro‑Interactions
   ============================= */

// =============================
// SCROLL REVEAL ANIMATION
// =============================
const fadeElements = document.querySelectorAll('.fade-up');

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;

  fadeElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('show');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// =============================
// NAVBAR SHADOW ON SCROLL
// =============================
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.style.boxShadow = '0 15px 40px rgba(0,0,0,0.55)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// =============================
// PREMIUM COUNTER ANIMATION
// =============================
const counters = document.querySelectorAll('.stat-box h3');
let counterStarted = false;

const startCounters = () => {
  if (counterStarted) return;

  counters.forEach(counter => {
    const targetText = counter.innerText;
    const target = parseInt(targetText);

    if (isNaN(target)) return; // skip non-numeric

    let count = 0;
    const increment = target / 60;

    const updateCounter = () => {
      count += increment;
      if (count < target) {
        counter.innerText = Math.ceil(count) + '+';
        requestAnimationFrame(updateCounter);
      } else {
        counter.innerText = target + '+';
      }
    };

    updateCounter();
  });

  counterStarted = true;
};

window.addEventListener('scroll', () => {
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;

  const sectionTop = statsSection.getBoundingClientRect().top;
  const trigger = window.innerHeight * 0.8;

  if (sectionTop < trigger) {
    startCounters();
  }
});

// =============================
// BUTTON HOVER RIPPLE EFFECT
// =============================
const buttons = document.querySelectorAll('.cta-btn');

buttons.forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    btn.style.setProperty('--x', `${x}px`);
    btn.style.setProperty('--y', `${y}px`);
  });
});

// =============================
// CONSOLE BRANDING (FUN)
// =============================
console.log('%cPrimeCore Digital','color:#00c6ff;font-size:18px;font-weight:bold;');
console.log('%cPremium IT & Web Solutions','color:#9fa4ad;font-size:12px;');

// =============================
// OPTIONAL: MAGNETIC CARDS
// =============================
const magneticCards = document.querySelectorAll('.magnetic');

magneticCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12; // tilt effect
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;

    card.style.transform = `translateY(-6px) scale(1.03) rotateX(${ -y }deg) rotateY(${ x }deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1) rotateX(0) rotateY(0)';
  });
});
// =============================
// CONTACT FORM AJAX SUBMISSION
// =============================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if(contactForm){
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const formData = new FormData(contactForm);

    fetch('contact-smtp.php', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      if(data.success){
        formMessage.style.color = '#00c6ff';
        formMessage.textContent = data.message;
        contactForm.reset();
      } else {
        formMessage.style.color = '#ff4c4c';
        formMessage.textContent = data.message;
      }
    })
    .catch(error => {
      formMessage.style.color = '#ff4c4c';
      formMessage.textContent = 'Oops! Something went wrong.';
    });
  });
}
// =============================
// MOBILE NAV TOGGLE
// =============================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('show');

  // Animate hamburger into X
  navToggle.classList.toggle('open');
});

// Optional: Hamburger X animation
navToggle.addEventListener('click', () => {
  const spans = navToggle.querySelectorAll('span');
  if(navToggle.classList.contains('open')){
    spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(6px,-6px)';
  } else {
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  }
});
