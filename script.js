// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobileMenu');
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        }
    });
});

// Header scroll effect
let lastScroll = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Gallery tabs
// ===== GALLERY TABS =====
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(targetTab + '-tab').classList.add('active');
    });
});

// ===== CARROSSEL DE FOTOS =====
const photoTrack = document.getElementById('photoTrack');
const photoDots = document.getElementById('photoDots');
const photoRows = photoTrack ? photoTrack.querySelectorAll('.carousel-row') : [];
let currentSlide = 0;

function buildDots() {
    photoDots.innerHTML = '';
    photoRows.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        photoDots.appendChild(dot);
    });
}

function goToSlide(index) {
    currentSlide = index;
    photoTrack.style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.carousel-dot').forEach((d, i) => {
        d.classList.toggle('active', i === index);
    });
}

if (photoTrack && photoRows.length > 0) {
    buildDots();
    document.getElementById('photoPrev').addEventListener('click', () => {
        goToSlide(currentSlide > 0 ? currentSlide - 1 : photoRows.length - 1);
    });
    document.getElementById('photoNext').addEventListener('click', () => {
        goToSlide(currentSlide < photoRows.length - 1 ? currentSlide + 1 : 0);
    });
}

// ===== MODAL DE FOTOS =====
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.querySelector('.modal-close');

document.querySelectorAll('.photo-card').forEach(card => {
    card.addEventListener('click', () => {
        const imageSrc = card.dataset.image;
        const title = card.querySelector('h4').textContent;
        const description = card.querySelector('p').textContent;
        modalImage.src = imageSrc;
        modalCaption.innerHTML = `<h3>${title}</h3><p>${description}</p>`;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ===== MODAL DE VÍDEOS =====
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const videoCaption = document.getElementById('videoCaption');
const videoModalClose = document.getElementById('videoModalClose');

document.querySelectorAll('.video-card-new').forEach(card => {
    card.addEventListener('click', () => {
        const videoSrc = card.querySelector('video').src;
        const title = card.dataset.title;
        const desc = card.dataset.desc;
        modalVideo.src = videoSrc;
        videoCaption.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        modalVideo.play();
    });
});

videoModalClose.addEventListener('click', () => {
    videoModal.classList.remove('active');
    modalVideo.pause();
    modalVideo.src = '';
    document.body.style.overflow = 'auto';
});

videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.classList.remove('active');
        modalVideo.pause();
        modalVideo.src = '';
        document.body.style.overflow = 'auto';
    }
});

// Contact form
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Hide form and show success message
    contactForm.style.display = 'none';
    formSuccess.classList.remove('hidden');
    
    // Reset after 3 seconds
    setTimeout(() => {
        formSuccess.classList.add('hidden');
        contactForm.style.display = 'flex';
        contactForm.reset();
    }, 3000);
});

// Intersection Observer for animations (optional enhancement)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in effect
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    }
});

// Escape key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

console.log('Academia Viana Taekwondo - Website loaded successfully!');
