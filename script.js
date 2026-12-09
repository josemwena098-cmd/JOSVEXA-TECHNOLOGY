// ========== PRELOADER ANIMATION ==========
let progress = 0;
const progressBar = document.getElementById('progressBar');
const percentageText = document.getElementById('percentageText');
const preloader = document.getElementById('preloader');

const interval = setInterval(() => {
    // Ongeza asilimia kwa mwendo wa random ili ionekane kama inapakia kitu kweli
    progress += Math.floor(Math.random() * 8) + 2; 
    
    if (progress > 100) progress = 100;
    
    progressBar.style.width = progress + '%';
    percentageText.innerText = progress + '%';

    if (progress === 100) {
        clearInterval(interval);
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 600); // Subiri nusu sekunde baada ya kufika 100%
    }
}, 100);

// ========== MOBILE MENU (HAMBURGER) ==========
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('open');
    navLinks.classList.toggle('active');
});

// Kazi ya kufunga menu ukibonyeza link
function closeMenu() {
    menuBtn.classList.remove('open');
    navLinks.classList.remove('active');
}

// ========== SCROLL REVEAL ANIMATIONS ==========
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target); 
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '10px 20px';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        nav.style.padding = '15px 20px';
        nav.style.boxShadow = 'none';
    }
});

// ========== CONTACT FORM SUBMIT BUTTON EFFECT ==========
const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Inazuia page kuruka juu
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Inatuma...';
        submitBtn.style.background = '#94a3c4';
        
        setTimeout(() => {
            submitBtn.innerText = '✅ Ujumbe Umetumwa!';
            submitBtn.style.background = '#10b981'; // Green
            submitBtn.style.color = '#fff';
            
            setTimeout(() => {
                submitBtn.innerText = originalText;
                submitBtn.style.background = '';
                submitBtn.style.color = '';
            }, 3000);
        }, 1500);
    });
}