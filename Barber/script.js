// Gallery Filter Functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
    
    // Lightbox functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let currentImageIndex = 0;
    const images = Array.from(document.querySelectorAll('.gallery-item img'));
    
    // Open lightbox
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentImageIndex = index;
            const img = this.querySelector('img');
            const title = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            lightboxTitle.textContent = title;
            lightboxDescription.textContent = description;
            
            lightbox.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Animation
            lightbox.style.opacity = '0';
            setTimeout(() => {
                lightbox.style.transition = 'opacity 0.3s ease';
                lightbox.style.opacity = '1';
            }, 10);
        });
    });
    
    // Close lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    function closeLightbox() {
        lightbox.style.opacity = '0';
        setTimeout(() => {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }
    
    // Navigate lightbox
    lightboxPrev.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxImage();
    });
    
    lightboxNext.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
        updateLightboxImage();
    });
    
    function updateLightboxImage() {
        const currentItem = galleryItems[currentImageIndex];
        const img = currentItem.querySelector('img');
        const title = currentItem.querySelector('h3').textContent;
        const description = currentItem.querySelector('p').textContent;
        
        lightboxImage.style.opacity = '0';
        setTimeout(() => {
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            lightboxTitle.textContent = title;
            lightboxDescription.textContent = description;
            lightboxImage.style.opacity = '1';
        }, 150);
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightbox.style.display === 'block') {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                lightboxPrev.click();
            } else if (e.key === 'ArrowRight') {
                lightboxNext.click();
            }
        }
    });
    
    // Lazy loading animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        observer.observe(item);
    });
});


// Enhanced Mobile Navigation with X Animation
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        // Toggle hamburger animation
        hamburger.classList.toggle('active');
        
        // Toggle menu visibility
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            body.classList.add('menu-open');
        } else {
            body.classList.remove('menu-open');
        }
    });

    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Close menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            // Close mobile menu on desktop
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add active state to current section
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
});

  // Smooth Scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

    
        // Fade In Animation
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Form Handling
        document.getElementById('appointmentForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Simulate form submission
            console.log('Appointment Data:', data);
            
            // Show success message
            const successMessage = document.getElementById('successMessage');
            successMessage.style.display = 'block';
            
            // Reset form
            this.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);

            // In a real application, you would send this data to your backend
            // Example: 
            // fetch('/api/appointments', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(data)
            // });
        });

        // Set minimum date for appointment to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').setAttribute('min', today);

        // Gallery Item Interactions
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', function() {
                this.style.transform = 'scale(1.1) rotate(5deg)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 300);
            });
        });

        // Service Card Hover Effects
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-15px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Contact Form (if you want to add a separate contact form)
        function createContactForm() {
            // This function could be used to create a contact form modal
            // or handle contact form submissions
            console.log('Contact form functionality ready');
        }

        // Initialize all functions
        document.addEventListener('DOMContentLoaded', function() {
            createContactForm();
            
            // Add loading animation
            document.body.style.opacity = '0';
            window.addEventListener('load', () => {
                document.body.style.transition = 'opacity 0.5s ease-in-out';
                document.body.style.opacity = '1';
            });
        });

        // Performance optimization: Lazy loading for gallery items
        const lazyElements = document.querySelectorAll('.gallery-item, .service-card');
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        });

        lazyElements.forEach(el => {
            lazyObserver.observe(el);
        });




        // News section 
        // News data
const newsData = [
    {
        id: 1,
        title: "🎉 Großes Barberfest am 29. August - Jetzt sparen!",
        excerpt: "Feiern Sie mit uns unser großes Barberfest! Am 29. August erhalten Sie alle Haarschnitte zu reduzierten Preisen. Erleben Sie erstklassige Barbier-Kunst in luxuriöser Atmosphäre zu besonderen Konditionen.",
        date: "29. August 2024",
        badge: "Special Event",
        featured: true,
        readMoreLink: "#"
    },
    {
        id: 2,
        title: "Neue Premium Bartpflege-Produkte eingetroffen",
        excerpt: "Entdecken Sie unsere exklusive Auswahl an handverlesenen Bartölen und Pflegeprodukten von renommierten Herstellern. Perfekt für die tägliche Bartpflege des modernen Gentleman.",
        date: "15. August 2024",
        badge: "Neue Produkte",
        featured: false,
        readMoreLink: "#"
    },
    {
        id: 3,
        title: "Erweiterte Öffnungszeiten im August",
        excerpt: "Um unseren geschätzten Kunden noch besseren Service zu bieten, haben wir unsere Öffnungszeiten erweitert. Jetzt auch samstags bis 20:00 Uhr für Ihren perfekten Look.",
        date: "10. August 2024",
        badge: "Service Update",
        featured: false,
        readMoreLink: "#"
    },
    {
        id: 4,
        title: "Meisterklasse: Klassische Rasiertechniken",
        excerpt: "Lernen Sie die Kunst der traditionellen Rasur von unseren erfahrenen Barbieren. Private Sessions verfügbar für das ultimative Rasiererlebnis.",
        date: "5. August 2024",
        badge: "Workshop",
        featured: false,
        readMoreLink: "#"
    }
];

// DOM Elements
let newsGrid;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    newsGrid = document.getElementById('newsGrid');
    renderNews();
    animateOnScroll();
});

// Render news items
function renderNews() {
    if (!newsGrid) return;
    
    newsGrid.innerHTML = '';
    
    newsData.forEach((news, index) => {
        const newsItem = createNewsItem(news, index);
        newsGrid.appendChild(newsItem);
    });
}

// Create individual news item
function createNewsItem(news, index) {
    const article = document.createElement('article');
    article.className = `news-item ${news.featured ? 'featured' : ''}`;
    article.style.animationDelay = `${index * 0.1}s`;
    
    const badgeClass = getBadgeClass(news.badge);
    
    article.innerHTML = `
        <div class="news-content">
            <span class="news-badge ${badgeClass}">${news.badge}</span>
            <div class="news-date">${news.date}</div>
            <h3 class="news-title">${news.title}</h3>
            <p class="news-excerpt">${news.excerpt}</p>
            <a href="${news.readMoreLink}" class="read-more">Mehr erfahren</a>
        </div>
    `;
    
    // Add click event for the entire card
    article.addEventListener('click', function(e) {
        if (!e.target.classList.contains('read-more')) {
            window.location.href = news.readMoreLink;
        }
    });
    
    // Add hover effect
    article.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
    
    return article;
}

// Get badge class based on badge type
function getBadgeClass(badgeType) {
    const badgeClasses = {
        'Special Event': 'badge-event',
        'Neue Produkte': 'badge-product',
        'Service Update': 'badge-service',
        'Workshop': 'badge-workshop'
    };
    
    return badgeClasses[badgeType] || 'badge-default';
}

// Animate elements on scroll
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all news items
    document.querySelectorAll('.news-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Add dynamic effects
function addDynamicEffects() {
    // Add floating particles effect
    createFloatingParticles();
    
    // Add smooth scrolling for read more links
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('read-more')) {
            e.preventDefault();
            // Add your routing logic here
            console.log('Navigate to:', e.target.href);
        }
    });
}

// Create floating particles for background effect
function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles-container';
    particleContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: hidden;
    `;
    
    const newsSection = document.querySelector('.news-section');
    if (newsSection) {
        newsSection.appendChild(particleContainer);
        
        // Create particles
        for (let i = 0; i < 6; i++) {
            setTimeout(() => createParticle(particleContainer), i * 1000);
        }
    }
}

// Create individual particle
function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(212, 175, 55, 0.6);
        border-radius: 50%;
        pointer-events: none;
        animation: float ${5 + Math.random() * 5}s linear infinite;
    `;
    
    // Random starting position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = '110%';
    
    // Add floating animation
    const style = document.createElement('style');
    const animationName = `float-${Math.random().toString(36).substr(2, 9)}`;
    
    style.textContent = `
        @keyframes ${animationName} {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${(Math.random() - 0.5) * 200}px);
                opacity: 0;
            }
        }
    `;
    
    document.head.appendChild(style);
    particle.style.animation = `${animationName} ${5 + Math.random() * 5}s linear infinite`;
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
        document.head.removeChild(style);
    }, 10000);
}

// Initialize dynamic effects after DOM load
document.addEventListener('DOMContentLoaded', addDynamicEffects);

// Utility functions
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('de-DE', options);
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
}

// Export functions for potential external use
window.BarberNews = {
    renderNews,
    newsData,
    addNews: function(newNewsItem) {
        newsData.unshift(newNewsItem);
        renderNews();
    },
    removeNews: function(newsId) {
        const index = newsData.findIndex(news => news.id === newsId);
        if (index > -1) {
            newsData.splice(index, 1);
            renderNews();
        }
    }
};
