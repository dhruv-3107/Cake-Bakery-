// ============================================
// 1. AOS (Animate On Scroll) Initialization
// ============================================
AOS.init({
    duration: 1000,      // Animation duration
    once: true,          // Only animate once
    offset: 100,         // Trigger animation 100px before element enters view
});

// ============================================
// 2. NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.style.padding = '8px 0';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.padding = '12px 0';
    }
});

// ============================================
// 3. BACK TO TOP ARROW
// ============================================
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// 4. CLOSE MOBILE MENU ON LINK CLICK
// ============================================
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const collapseMenu = document.getElementById('collapsibleNavbar');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const bsCollapse = bootstrap.Collapse.getInstance(collapseMenu);
        if (bsCollapse) {
            bsCollapse.hide();
        }
    });
});

// ============================================
// 5. DROPDOWN MENU HOVER (Desktop only)
// ============================================
const dropdownToggle = document.querySelector('.dropdown-toggle');
const dropdownMenu = document.querySelector('.dropdown-menu');

if (dropdownToggle && window.innerWidth > 992) {
    dropdownToggle.addEventListener('mouseenter', () => {
        dropdownMenu.classList.add('show');
    });
    
    dropdownToggle.addEventListener('mouseleave', () => {
        setTimeout(() => {
            if (!dropdownMenu.matches(':hover')) {
                dropdownMenu.classList.remove('show');
            }
        }, 200);
    });
    
    dropdownMenu.addEventListener('mouseleave', () => {
        dropdownMenu.classList.remove('show');
    });
}

// ============================================
// 6. SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});