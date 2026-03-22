/* ========================================
   XO BY ANIJA — JavaScript
   ======================================== */

// ---- PRODUCT DATA ----
const products = [
    {
        id: 1, category: 'necklace', badge: 'best',
        image: 'images/necklace.jpg',
        name: 'Royal AD Necklace Set',
        desc: 'Exquisite American Diamond necklace with matching earrings. Perfect for bridal & festive occasions.',
        details: [
            { label: 'Material', value: 'Gold-Plated Brass, American Diamonds' },
            { label: 'Finish', value: 'Premium Gold Plating' },
            { label: 'Set Includes', value: 'Necklace + Earrings' },
            { label: 'Occasion', value: 'Bridal, Festive, Wedding' },
        ]
    },
    {
        id: 2, category: 'earrings', badge: 'new',
        image: 'images/earrings.jpg',
        name: 'Gold Jhumka Statement Earrings',
        desc: 'Traditional South Indian gold jhumka earrings with intricate filigree work and stone accents.',
        details: [
            { label: 'Material', value: 'Gold-Plated Alloy' },
            { label: 'Style', value: 'Jhumka / Drop Earring' },
            { label: 'Stone', value: 'Colored Glass Stones' },
            { label: 'Occasion', value: 'Traditional, Festive, Daily' },
        ]
    },
    {
        id: 3, category: 'combo', badge: 'best',
        image: 'images/combo.jpg',
        name: 'Emerald Elegance Combo Set',
        desc: 'Stunning emerald green stone combo set — necklace, earrings, and bracelet in luxurious gold-finish.',
        details: [
            { label: 'Material', value: 'Gold-Plated Alloy, Glass Stones' },
            { label: 'Set Includes', value: 'Necklace + Earrings + Bracelet' },
            { label: 'Stone Color', value: 'Emerald Green' },
            { label: 'Occasion', value: 'Bridal, Parties, Festive' },
        ]
    },
    {
        id: 4, category: 'bangles', badge: 'trending',
        image: 'images/bangles.jpg',
        name: 'Ornate Gold Bangle Set',
        desc: 'Intricately crafted gold-finish bangles with traditional design patterns, ideal for weddings and celebrations.',
        details: [
            { label: 'Material', value: 'Gold-Plated Brass' },
            { label: 'Finish', value: 'Antique & High-Gloss Gold' },
            { label: 'Set Includes', value: '4 Bangles' },
            { label: 'Occasion', value: 'Wedding, Festive, Traditional' },
        ]
    },
    {
        id: 5, category: 'necklace', badge: 'new',
        image: 'images/necklace.jpg',
        name: 'Antique Collar Necklace',
        desc: 'Vintage-inspired antique gold collar necklace with layered stone pendants. A statement piece.',
        details: [
            { label: 'Material', value: 'Gold-Plated Alloy' },
            { label: 'Finish', value: 'Antique Gold Oxidised' },
            { label: 'Set Includes', value: 'Necklace Only' },
            { label: 'Style', value: 'Choker / Collar' },
        ]
    },
    {
        id: 6, category: 'earrings', badge: 'trending',
        image: 'images/earrings.jpg',
        name: 'Ruby Red Drop Earrings',
        desc: 'Elegant long drop earrings featuring deep ruby-red stones in a cascading gold-plated design.',
        details: [
            { label: 'Material', value: 'Gold-Plated Alloy' },
            { label: 'Style', value: 'Long Drop / Chandelier' },
            { label: 'Stone', value: 'Ruby Red Glass Stones' },
            { label: 'Occasion', value: 'Evening, Festive, Party' },
        ]
    },
    {
        id: 7, category: 'combo', badge: 'new',
        image: 'images/combo.jpg',
        name: 'Royal Bridal Grand Set',
        desc: 'Premium full bridal jewellery set — the ultimate statement for your special day.',
        details: [
            { label: 'Material', value: 'American Diamond, Gold-Plated' },
            { label: 'Set Includes', value: 'Necklace + 2 Earring + Maang Tikka' },
            { label: 'Finish', value: 'Polished Gold' },
            { label: 'Occasion', value: 'Bridal, Reception, Wedding' },
        ]
    },
    {
        id: 8, category: 'bangles', badge: 'best',
        image: 'images/bangles.jpg',
        name: 'Stone-Stud Bangle Set',
        desc: 'Glamorous bangles adorned with colorful stone studs — bold, beautiful and unmistakable.',
        details: [
            { label: 'Material', value: 'Gold-Plated Alloy, Glass Stones' },
            { label: 'Finish', value: 'Polished Gold' },
            { label: 'Set Includes', value: '6 Bangles' },
            { label: 'Occasion', value: 'Daily, Festive, Party' },
        ]
    },
];

const badgeLabels = { new: 'New', best: 'Best Seller', trending: 'Trending' };
const badgeClasses = { new: 'badge-new', best: 'badge-best', trending: 'badge-trending' };

// ---- RENDER PRODUCTS ----
function renderProducts(filter = 'all') {
    const grid = document.getElementById('products-grid');
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    grid.innerHTML = filtered.map((p, i) => `
        <div class="product-card" onclick="openModal(${p.id})" style="animation-delay: ${i * 0.08}s">
            <div class="product-img-wrap">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                <span class="product-badge ${badgeClasses[p.badge]}">${badgeLabels[p.badge]}</span>
                <button class="product-quick-view" onclick="event.stopPropagation(); openModal(${p.id})">Quick View</button>
            </div>
            <div class="product-info">
                <p class="product-category">${p.category}</p>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc-short">${p.desc.slice(0, 75)}...</p>
                <div class="product-footer">
                    <span class="product-price">Price on Request</span>
                    <a href="https://wa.me/918438660453?text=Hi! I'm interested in: ${encodeURIComponent(p.name)}" 
                       class="product-wa-btn" target="_blank" onclick="event.stopPropagation()">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Enquire
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// ---- PRODUCT MODAL ----
function openModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    
    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <div class="modal-inner">
            <div class="modal-img">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="modal-details">
                <p class="modal-category">${p.category}</p>
                <h2 class="modal-name">${p.name}</h2>
                <p class="modal-description">${p.desc}</p>
                <ul class="modal-details-list">
                    ${p.details.map(d => `
                        <li><span>${d.label}:</span><span>${d.value}</span></li>
                    `).join('')}
                </ul>
                <p class="modal-price">Price: DM for Best Rates</p>
                <a href="https://wa.me/918438660453?text=Hi! I'm interested in: ${encodeURIComponent(p.name)}" 
                   class="modal-wa-btn" target="_blank">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Chat for Price on WhatsApp
                </a>
            </div>
        </div>
    `;
    
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ---- FILTER TABS ----
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.filter);
    });
});

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, { passive: true });

// ---- HERO PARALLAX ----
const heroBg = document.getElementById('hero-bg');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (heroBg && scrollY < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
    }
}, { passive: true });

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
    });
});

// ---- SCROLL REVEAL ----
const revealElements = document.querySelectorAll(
    '.section-header, .collection-card, .wholesale-card, .testimonial-card, .pillar, .contact-item, .about-grid > *'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
    revealObserver.observe(el);
});

// ---- TESTIMONIALS DOTS ----
const track = document.getElementById('testimonials-track');
const dotsContainer = document.getElementById('testimonial-dots');
const cards = track.querySelectorAll('.testimonial-card');

cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
    dot.addEventListener('click', () => {
        cards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    });
    dotsContainer.appendChild(dot);
});

// Update dots on scroll
track.addEventListener('scroll', () => {
    const cardWidth = cards[0].offsetWidth + 24; // gap
    const activeIndex = Math.round(track.scrollLeft / cardWidth);
    document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === activeIndex);
    });
}, { passive: true });

// ---- AUTO-SCROLL TESTIMONIALS ----
let testimonialsInterval = setInterval(() => {
    if (track.matches(':hover')) return;
    const cardWidth = cards[0].offsetWidth + 24;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (track.scrollLeft >= maxScroll - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
        track.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
}, 4000);

// ---- CONTACT FORM ----
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const message = document.getElementById('message').value;
    const type = document.getElementById('enquiry-type').value;
    
    const waMsg = `Hi XO By Anija! 👋\nMy name is ${name}.\nEnquiry Type: ${type || 'General'}\n${message ? 'Message: ' + message : ''}`;
    window.open(`https://wa.me/918438660453?text=${encodeURIComponent(waMsg)}`, '_blank');
});

// ---- SMOOTH ANCHOR SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const y = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    });
});

// ---- WHATSAPP FLOAT PULSE ----
const waFloat = document.getElementById('whatsapp-float');
setTimeout(() => {
    waFloat.style.animation = 'waPulse 2s ease-in-out infinite';
}, 3000);

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
@keyframes waPulse {
    0%, 100% { box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4); }
    50% { box-shadow: 0 4px 30px rgba(37, 211, 102, 0.8), 0 0 0 12px rgba(37, 211, 102, 0.1); }
}
`;
document.head.appendChild(style);

// ---- INIT ----
renderProducts();

// Add gold shimmer cursor effect on hero
const hero = document.querySelector('.hero');
hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty('--mx', `${x}%`);
    hero.style.setProperty('--my', `${y}%`);
});
