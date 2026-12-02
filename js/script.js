const header = document.querySelector('.header');
const menuBtn = document.querySelector('#menu-btn');
const navlist = document.querySelector('#navlist');
const navLinks = document.querySelectorAll('.navlist a');
const sections = document.querySelectorAll('main section[id]');


const THEME_STORAGE_KEY = 'portfolio-theme';
const themeBtn = document.querySelector('#theme-btn');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const root = document.documentElement;

function applyTheme(theme) {
    const dark = theme === 'dark';

    if (dark) root.dataset.theme = 'dark';
    else delete root.dataset.theme;

    themeBtn.setAttribute('aria-pressed', dark);
    themeBtn.setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
    themeColorMeta.content = dark ? '#000000' : '#ffffff';
}

themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch {}
    applyTheme(next);
});


document.addEventListener('languagechange', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
});

applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');


function setMenu(open) {
    navlist.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
    menuBtn.querySelector('i').className = open ? 'bx bx-x' : 'bx bx-menu';
}

document.addEventListener('languagechange', () => {
    setMenu(navlist.classList.contains('open'));
});

menuBtn.addEventListener('click', () => {
    setMenu(!navlist.classList.contains('open'));
});

navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));


function onScroll() {
    header.classList.toggle('sticky', window.scrollY > 20);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();


const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(section => observer.observe(section));
