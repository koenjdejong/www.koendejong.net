// create homepage typewriter effect
const typewriterElement = document.getElementById('typewriter');
if (typewriterElement && typeof Typewriter !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typewriterElement.textContent = '';
    const typewriter = new Typewriter(typewriterElement, {
        loop: true,
        cursor: '_',
        delay: 70
    });

    typewriter.typeString('Product builder')
        .pauseFor(2000)
        .deleteAll()
        .typeString('Tinkerer')
        .pauseFor(2000)
        .deleteAll()
        .typeString('Privacy engineer')
        .pauseFor(2000)
        .start();
}



// Add smooth scrolling to all links
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});



// Set current year for footer
const yearElement = document.getElementById('year');
if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}



// Enable theme switching in footer
const themeSwitch = document.querySelector('.theme-toggle__input');
const themeColorMeta = document.getElementById('theme-color-meta');
const currentTheme = document.documentElement.getAttribute('data-theme');
if (themeSwitch) {
    themeSwitch.checked = currentTheme === 'dark';
    themeSwitch.addEventListener('change', function(e) {
        const nextTheme = e.currentTarget.checked ? 'dark' : 'light';
        localStorage.setItem('theme', nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);
        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', nextTheme === 'dark' ? '#232327' : '#f8f8fa');
        }
    });
}
