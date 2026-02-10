// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.querySelector('.loading-screen').style.display = 'none';
        }, 500);
    }, 1500);
});

// Particle Background
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: "#00C853" },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#00C853",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                }
            }
        });
    }
});

// Animated Counter
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-count');
        const count = +counter.innerText;
        const inc = target / speed;
        
        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 20);
        } else {
            counter.innerText = target;
        }
    };
    
    // Start counting when in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateCount();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(counter);
});

// Product Showcase Interaction
const productCards = document.querySelectorAll('.product-card');
const productDetails = document.getElementById('product-details');

productCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove active class from all cards
        productCards.forEach(c => c.classList.remove('active'));
        // Add active class to clicked card
        card.classList.add('active');
        
        // Update product details based on data-product attribute
        const product = card.getAttribute('data-product');
        const detailsContent = productDetails.querySelector('.details-content');
        
        const products = {
            smart: {
                title: "Smart Grid Transformers",
                desc: "Revolutionary IoT-enabled transformers that communicate with central grid systems for optimal power distribution.",
                specs: [
                    "Real-time performance monitoring",
                    "Predictive maintenance alerts",
                    "30% more efficient than traditional models",
                    "10-year warranty included",
                    "Remote firmware updates",
                    "API integration capabilities"
                ]
            },
            industrial: {
                title: "Industrial Heavy-Duty Transformers",
                desc: "Built for the toughest industrial environments with capacities up to 500 MVA.",
                specs: [
                    "Up to 500 MVA capacity",
                    "Explosion-proof construction",
                    "Extreme temperature tolerance (-40°C to 60°C)",
                    "Corrosion-resistant coating",
                    "Vibration dampening system",
                    "Emergency shutdown protocols"
                ]
            },
            eco: {
                title: "Eco-Friendly Series",
                desc: "Sustainable transformers using biodegradable cooling fluids and recycled materials.",
                specs: [
                    "Biodegradable ester fluids",
                    "95% recyclable materials",
                    "Zero ozone depletion potential",
                    "50% lower carbon footprint",
                    "LEED certification ready",
                    "Energy Star rated"
                ]
            },
            compact: {
                title: "Compact Urban Transformers",
                desc: "Space-saving solutions designed for dense urban environments and renewable integration.",
                specs: [
                    "40% smaller footprint",
                    "Noise levels below 55 dB",
                    "Aesthetic enclosures available",
                    "Solar/Wind ready",
                    "Fast installation (under 24 hours)",
                    "Low-profile design"
                ]
            }
        };
        
        const selected = products[product];
        detailsContent.innerHTML = `
            <h3>${selected.title}</h3>
            <p>${selected.desc}</p>
            <ul class="specs">
                ${selected.specs.map(spec => `<li><i class="fas fa-check-circle"></i> ${spec}</li>`).join('')}
            </ul>
            <div class="detail-actions">
                <a href="#" class="btn btn-small">Download Brochure</a>
                <a href="#" class="btn btn-small btn-secondary">Request Quote</a>
            </div>
        `;
        
        // Animate details appearance
        productDetails.style.display = 'block';
        setTimeout(() => {
            productDetails.style.opacity = '1';
            productDetails.style.transform = 'translateY(0)';
        }, 10);
    });
});

// Live Dashboard Updates
function updateDashboard() {
    const activeTransformers = document.getElementById('active-transformers');
    const powerDistributed = document.getElementById('power-distributed');
    const currentUptime = document.getElementById('current-uptime');
    const co2Saved = document.getElementById('co2-saved');
    
    // Simulate live data updates
    setInterval(() => {
        const randomChange = Math.floor(Math.random() * 10) - 5;
        const current = parseInt(activeTransformers.textContent.replace(/,/g, ''));
        activeTransformers.textContent = (current + randomChange).toLocaleString();
        
        // Update uptime slightly
        const uptime = parseFloat(currentUptime.textContent);
        const uptimeChange = (Math.random() * 0.02) - 0.01;
        const newUptime = Math.min(99.99, Math.max(99.7, uptime + uptimeChange));
        currentUptime.textContent = newUptime.toFixed(2) + '%';
        
        // Update meter
        const meterBar = document.querySelector('.meter-bar');
        meterBar.style.width = newUptime + '%';
    }, 5000);
}

// Testimonials Carousel
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

document.querySelector('.carousel-btn.next').addEventListener('click', () => {
    showSlide(currentSlide + 1);
});

document.querySelector('.carousel-btn.prev').addEventListener('click', () => {
    showSlide(currentSlide - 1);
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

// Auto-rotate testimonials
setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.className = 'fas fa-sun';
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
    } else {
        themeIcon.className = 'fas fa-moon';
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
    }
});

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = 'block';
        backToTopBtn.style.opacity = '1';
    } else {
        backToTopBtn.style.opacity = '0';
        setTimeout(() => {
            if (window.pageYOffset <= 300) {
                backToTopBtn.style.display = 'none';
            }
        }, 300);
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mainNav.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !mainNav.contains(e.target)) {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('active');
    }
});

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
    showSlide(0);
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe all elements that should animate
    document.querySelectorAll('.feature-card, .product-card, .dashboard-card, .testimonial-content').forEach(el => {
        observer.observe(el);
    });
});

// Real-time clock for dashboard
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: true, 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    });
    
    const clockElement = document.getElementById('live-clock');
    if (clockElement) {
        clockElement.textContent = timeString;
    }
}

setInterval(updateClock, 1000);
updateClock();
// document.addEventListener('DOMContentLoaded', function() {
//     const menuToggle = document.getElementById('menu-toggle');
//     const navMenu = document.querySelector('.nav-menu'); // Adjust selector based on your menu class/ID
    
//     // Toggle menu when hamburger is clicked
//     menuToggle.addEventListener('click', function() {
//         // Toggle active class on menu toggle (for animation)
//         this.classList.toggle('active');
        
//         // Toggle menu visibility
//         if (navMenu) {
//             navMenu.classList.toggle('show');
//         }
        
//         // Optional: Toggle body overflow to prevent scrolling when menu is open
//         document.body.classList.toggle('menu-open');
//     });
    
//     // Close menu when clicking outside (optional)
//     document.addEventListener('click', function(event) {
//         if (!menuToggle.contains(event.target) && 
//             navMenu && 
//             !navMenu.contains(event.target) && 
//             navMenu.classList.contains('show')) {
//             menuToggle.classList.remove('active');
//             navMenu.classList.remove('show');
//             document.body.classList.remove('menu-open');
//         }
//     });
    
//     // Close menu when pressing Escape key (optional)
//     document.addEventListener('keydown', function(event) {
//         if (event.key === 'Escape' && 
//             navMenu && 
//             navMenu.classList.contains('show')) {
//             menuToggle.classList.remove('active');
//             navMenu.classList.remove('show');
//             document.body.classList.remove('menu-open');
//         }
//     });
    
//     // Close menu when clicking on a menu link (optional)
//     if (navMenu) {
//         const menuLinks = navMenu.querySelectorAll('a');
//         menuLinks.forEach(link => {
//             link.addEventListener('click', function() {
//                 menuToggle.classList.remove('active');
//                 navMenu.classList.remove('show');
//                 document.body.classList.remove('menu-open');
//             });
//         });
//     }
// });<script>
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('nav'); // This targets your <nav> element
    
    if (menuToggle && nav) {
        // Toggle menu when hamburger is clicked
        menuToggle.addEventListener('click', function() {
            // Toggle active class on hamburger for animation
            this.classList.toggle('active');
            
            // Toggle show class on navigation menu
            nav.classList.toggle('show');
            
            // Prevent body scroll when menu is open (optional)
            if (nav.classList.contains('show')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking outside (optional)
        document.addEventListener('click', function(event) {
            if (nav.classList.contains('show') && 
                !nav.contains(event.target) && 
                !menuToggle.contains(event.target)) {
                menuToggle.classList.remove('active');
                nav.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a nav link (optional)
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                nav.classList.remove('show');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu with Escape key (optional)
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && nav.classList.contains('show')) {
                menuToggle.classList.remove('active');
                nav.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    }
});
