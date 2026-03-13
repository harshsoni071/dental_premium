// ===================================
// PEARLDENT PREMIUM – script.js
// ===================================

// ── DARK / LIGHT MODE ──
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('pd-theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

function updateThemeIcon(theme) {
  if (themeBtn) themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
}
themeBtn?.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('pd-theme', next);
  updateThemeIcon(next);
});

// ── STICKY NAVBAR ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 10);
});

// ── MOBILE NAV TOGGLE ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ── SCROLL REVEAL ──
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll(
  '.fs-card, .team-card, .mg-item, .blog-card, .blog-card-sm, .slx-card, .vp-card, .bcr-card, .testi-card, .appt-why li'
).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 5) * 0.08}s`;
  revealObs.observe(el);
});

// ── COUNTER ANIMATION (About page) ──
const countEls = document.querySelectorAll('.count[data-target]');
if (countEls.length) {
  const cObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countEls.forEach(el => {
          const target = +el.dataset.target;
          const dur = 1800;
          let start;
          const step = ts => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / dur, 1);
            const val = Math.floor(p * target);
            el.textContent = val.toLocaleString();
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target.toLocaleString() + (target >= 100 ? '+' : '');
          };
          requestAnimationFrame(step);
        });
        cObs.disconnect();
      }
    });
  }, { threshold: 0.4 });
  const countParent = countEls[0].closest('section') || document.body;
  cObs.observe(countParent);
}

// ── CHATBOT ──
const chatBtn = document.getElementById('chatbotBtn');
const chatWin = document.getElementById('chatbotWindow');
const chatClose = document.getElementById('chatbotClose');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');

chatBtn?.addEventListener('click', () => chatWin.classList.toggle('open'));
chatClose?.addEventListener('click', () => chatWin.classList.remove('open'));

const botReplies = {
  default: ["Thanks for reaching out! Our team will be happy to assist. Please call us on +91 99887 76655 or book online.", "I'll pass your query to our team. You can also book directly at our appointments page!", "Great question! For detailed information, please contact our clinic or book a free consultation."],
  appointment: ["You can book your appointment online at our Appointments page, or call us on +91 99887 76655. We're available Mon–Sat, 10AM–8PM!", "We'd love to see you! Click 'Book Now' in the menu to reserve your consultation."],
  price: ["Treatment costs vary based on your individual needs. A consultation starts from ₹500. For a detailed quote, book a free assessment with our specialists.", "We offer flexible 0% EMI plans up to 18 months. Contact us for a personalised quote!"],
  service: ["We offer a wide range of treatments including smile makeovers, clear aligners, implants, veneers, whitening, and more. Visit our Services page for the full list!", "Our signature treatments include Complete Smile Makeovers, Swiss Dental Implants, and Invisible Aligners. Check our Services page for details."],
  hours: ["Our studio is open Mon–Sat from 10AM to 8PM, and Sundays from 11AM to 4PM. We also offer 24/7 emergency dental care!", "We're open 6 days a week! Mon–Sat: 10AM–8PM, Sun: 11AM–4PM."]
};

function addMessage(text, type) {
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.textContent = text;
  chatMessages?.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('book') || m.includes('appointment')) return botReplies.appointment;
  if (m.includes('price') || m.includes('cost') || m.includes('fee') || m.includes('₹')) return botReplies.price;
  if (m.includes('service') || m.includes('treatment') || m.includes('implant') || m.includes('whitening') || m.includes('aligner') || m.includes('veneer')) return botReplies.service;
  if (m.includes('hour') || m.includes('open') || m.includes('time') || m.includes('when')) return botReplies.hours;
  return botReplies.default;
}

function sendMessage() {
  const msg = chatInput?.value.trim();
  if (!msg) return;
  addMessage(msg, 'user');
  chatInput.value = '';
  setTimeout(() => {
    const replies = getBotReply(msg);
    const reply = replies[Math.floor(Math.random() * replies.length)];
    addMessage(reply, 'bot');
  }, 600);
}

chatSend?.addEventListener('click', sendMessage);
chatInput?.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

// Quick reply buttons
document.querySelectorAll('.qr-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    addMessage(btn.textContent, 'user');
    btn.closest('.chat-quick-replies')?.remove();
    setTimeout(() => {
      const replies = getBotReply(btn.textContent);
      addMessage(replies[Math.floor(Math.random() * replies.length)], 'bot');
    }, 600);
  });
});

// ── MULTI-STEP APPOINTMENT FORM ──
let currentStep = 1;
window.nextStep = function(step) {
  document.getElementById(`step${currentStep}`)?.classList.remove('active');
  document.getElementById(`si${currentStep}`)?.classList.remove('active');
  document.getElementById(`si${currentStep}`)?.classList.add('done');
  currentStep = step;
  document.getElementById(`step${currentStep}`)?.classList.add('active');
  document.getElementById(`si${currentStep}`)?.classList.add('active');
};

const luxApptForm = document.getElementById('luxuryApptForm');
luxApptForm?.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('step3')?.classList.remove('active');
  document.getElementById('si3')?.classList.add('done');
  document.getElementById('lafSuccess')?.classList.add('show');
});

// ── CONTACT FORM ──
document.getElementById('contactLuxForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Message Sent ✓';
    document.getElementById('clSuccess')?.classList.add('show');
    e.target.reset();
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }, 3000);
  }, 1200);
});

// ── NEWSLETTER FORM ──
document.getElementById('nlForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const input = e.target.querySelector('input');
  btn.textContent = '✓ Subscribed!';
  btn.style.background = '#16a34a';
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'Subscribe';
    btn.style.background = '';
  }, 3000);
});

// ── BLOG FILTER BUTTONS ──
document.querySelectorAll('.bf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.bf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ── MIN DATE ──
document.querySelectorAll('input[type="date"]').forEach(d => {
  d.min = new Date().toISOString().split('T')[0];
});

// ── MARQUEE PAUSE ON HOVER ──
const marqueeTrack = document.querySelector('.marquee-track');
marqueeTrack?.addEventListener('mouseenter', () => marqueeTrack.style.animationPlayState = 'paused');
marqueeTrack?.addEventListener('mouseleave', () => marqueeTrack.style.animationPlayState = 'running');
