document.addEventListener('DOMContentLoaded', function () {
    initScrollAnimations();
    initHeaderScroll();
    initMobileMenu();
    initSmoothScroll();
    initFaqAccordion();
    renderServices();
});

// --- Default Services Data ---
const DEFAULT_SERVICES = [
    {
        id: 'ktp',
        icon: '🪪',
        title: 'Cetak KTP',
        description: 'Layanan pencetakan KTP Elektronik (e-KTP) baru maupun penggantian karena rusak atau hilang. Proses cepat dan sesuai prosedur Disdukcapil.',
        waMessage: 'Halo, saya ingin memesan jasa Cetak KTP. Mohon informasi lebih lanjut.',
        isDefault: true
    },
    {
        id: 'siak',
        icon: '🖥️',
        title: 'Cek SIAK',
        description: 'Pengecekan data kependudukan melalui Sistem Informasi Administrasi Kependudukan (SIAK) untuk memastikan data Anda valid dan terkini.',
        waMessage: 'Halo, saya ingin memesan jasa Cek SIAK. Mohon informasi lebih lanjut.',
        isDefault: true
    },
    {
        id: 'bi-checking',
        icon: '🏦',
        title: 'BI Checking',
        description: 'Layanan pengecekan riwayat kredit melalui Sistem Layanan Informasi Keuangan (SLIK) OJK. Penting untuk pengajuan kredit dan pinjaman.',
        waMessage: 'Halo, saya ingin memesan jasa BI Checking. Mohon informasi lebih lanjut.',
        isDefault: true
    },
    {
        id: 'nib',
        icon: '📄',
        title: 'Pembuatan NIB',
        description: 'Pengurusan Nomor Induk Berusaha (NIB) melalui sistem OSS untuk kebutuhan legalitas usaha Anda. Termasuk konsultasi jenis KBLI.',
        waMessage: 'Halo, saya ingin memesan jasa Pembuatan NIB. Mohon informasi lebih lanjut.',
        isDefault: true
    },
    {
        id: 'npwp',
        icon: '🧾',
        title: 'Pembuatan NPWP',
        description: 'Layanan pembuatan Nomor Pokok Wajib Pajak (NPWP) untuk pribadi maupun badan usaha. Proses mudah tanpa perlu antri di kantor pajak.',
        waMessage: 'Halo, saya ingin memesan jasa Pembuatan NPWP. Mohon informasi lebih lanjut.',
        isDefault: true
    }
];

const WA_NUMBER = '6282199701160';

// --- Render Services ---
function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    // Get custom services from localStorage
    const customServices = JSON.parse(localStorage.getItem('bjn_custom_services') || '[]');
    const allServices = [...DEFAULT_SERVICES, ...customServices];

    grid.innerHTML = '';

    allServices.forEach((service, index) => {
        const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(service.waMessage || 'Halo, saya ingin memesan jasa ' + service.title)}`;

        const card = document.createElement('div');
        card.className = 'service-card';
        card.style.transitionDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="service-card-icon">${service.icon}</div>
            <h3 class="service-card-title">${escapeHtml(service.title)}</h3>
            <p class="service-card-desc">${escapeHtml(service.description)}</p>
            <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">
                💬 Pesan via WhatsApp
            </a>
        `;

        grid.appendChild(card);
    });

    // Re-observe service cards for animation
    observeServiceCards();
}

// --- Scroll Animations with Intersection Observer ---
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

function observeServiceCards() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card').forEach(card => {
        observer.observe(card);
    });
}

// --- Header Scroll Effect ---
function initHeaderScroll() {
    const header = document.getElementById('siteHeader');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });
}

// --- Mobile Menu ---
function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('mainNav');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        nav.classList.toggle('open');
    });

    // Close menu when clicking a link
    nav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            btn.classList.remove('active');
            nav.classList.remove('open');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !btn.contains(e.target) && nav.classList.contains('open')) {
            btn.classList.remove('active');
            nav.classList.remove('open');
        }
    });
}

// --- Smooth Scroll for Anchor Links ---
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.getElementById('siteHeader')?.offsetHeight || 76;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Update active nav
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// --- FAQ Accordion ---
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                    other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle current item
            item.classList.toggle('active', !isActive);
            question.setAttribute('aria-expanded', !isActive ? 'true' : 'false');
        });
    });
}

// --- Utility: Escape HTML ---
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}