
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx=0,my=0,fx=0,fy=0;
document.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; });
(function animCursor(){
  cursor.style.left=mx+'px'; cursor.style.top=my+'px';
  fx+=(mx-fx)*0.12; fy+=(my-fy)*0.12;
  follower.style.left=fx+'px'; follower.style.top=fy+'px';
  requestAnimationFrame(animCursor);
})();
document.querySelectorAll('a,button,.project-card,.skill-pill,.stat-box').forEach(el=>{
  el.addEventListener('mouseenter',()=>follower.style.transform='translate(-50%,-50%) scale(1.7)');
  el.addEventListener('mouseleave',()=>follower.style.transform='translate(-50%,-50%) scale(1)');
});

// ── HAMBURGER ────────────────────────────────────────────────
const hamburger=document.getElementById('hamburger');
const navLinks=document.getElementById('navLinks');
hamburger.addEventListener('click',()=>{ hamburger.classList.toggle('open'); navLinks.classList.toggle('open'); });
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ hamburger.classList.remove('open'); navLinks.classList.remove('open'); }));

// ── SCROLL REVEAL ────────────────────────────────────────────
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); }),{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// ── NAV SHRINK ───────────────────────────────────────────────
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').style.padding=window.scrollY>60?'0.8rem 4rem':'1.4rem 4rem';
});

// ── STAGGER DELAYS ───────────────────────────────────────────
document.querySelectorAll('.project-card.reveal').forEach((c,i)=>c.style.transitionDelay=(i*0.1)+'s');
document.querySelectorAll('.skill-group.reveal').forEach((g,i)=>g.style.transitionDelay=(i*0.07)+'s');


// ── CONTACT FORM → PHP + MYSQL ───────────────────────────────
// Sends form data to contact.php via fetch (no page reload)
// PHP validates & saves the message into MySQL database

const contactForm  = document.getElementById('contactForm');
const submitBtn    = document.getElementById('submitBtn');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault(); // stop normal page reload / redirect

    // Read values
    const name    = document.getElementById('cf-name').value.trim();
    const email   = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    // ── Client-side validation ──────────────────────────────
    if (!name || !email || !message) {
      showFeedback('error', '// Please fill in all fields.');
      return;
    }
    if (!isValidEmail(email)) {
      showFeedback('error', '// Please enter a valid email address.');
      return;
    }
    if (message.length < 10) {
      showFeedback('error', '// Message must be at least 10 characters.');
      return;
    }

    // ── Loading state ───────────────────────────────────────
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled    = true;
    hideFeedback();

    try {
      // Build FormData and POST to contact.php
      const formData = new FormData();
      formData.append('name',    name);
      formData.append('email',   email);
      formData.append('message', message);

      const response = await fetch('contact.php', {
        method: 'POST',
        body: formData
      });

      const result = await response.json(); // PHP returns JSON

      if (result.success) {
        showFeedback('success', '// ' + result.message);
        contactForm.reset();
        submitBtn.textContent = 'Sent ✓';
        submitBtn.style.background = '#6fcf97';
        submitBtn.style.color = '#0a0a0a';

        // Reset button after 4s
        setTimeout(() => {
          submitBtn.textContent      = 'Send Message';
          submitBtn.style.background = '';
          submitBtn.style.color      = '';
          submitBtn.disabled         = false;
        }, 4000);

      } else {
        showFeedback('error', '// ' + result.message);
        resetButton();
      }

    } catch (err) {
      showFeedback('error', '// Connection error. Make sure XAMPP Apache & MySQL are running.');
      resetButton();
    }
  });
}

// Helper: show feedback box
function showFeedback(type, msg) {
  formFeedback.className   = 'form-feedback ' + type;
  formFeedback.textContent = msg;
}

// Helper: hide feedback box
function hideFeedback() {
  formFeedback.className    = 'form-feedback';
  formFeedback.style.display = 'none';
}

// Helper: reset submit button
function resetButton() {
  submitBtn.textContent = 'Send Message';
  submitBtn.disabled    = false;
}

// Helper: basic email regex check
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
