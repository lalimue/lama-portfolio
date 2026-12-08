// Mobile navigation menu (shared by every page)
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

if (menuToggle && navMenu) {
    const BARS_ICON = '<i class="fa-solid fa-bars"></i>';
    const CLOSE_ICON = '<i class="fa-solid fa-xmark"></i>';

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('menu-open');
        menuToggle.innerHTML = navMenu.classList.contains('menu-open') ? CLOSE_ICON : BARS_ICON;
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('menu-open');
            menuToggle.innerHTML = BARS_ICON;
        });
    });
}

// Home page only: greeting when pressing "Let's Connect"
if (document.body.dataset.page === 'home') {
    const connectBtn = document.querySelector('.connect-btn');
    if (connectBtn) {
        connectBtn.addEventListener('click', () => {
            alert("Thank you for reaching out! Let's build something great.");
        });
    }
}
