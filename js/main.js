/* ========================  EVENT BINDING  ======================== */

// Nav items (category filters)
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        currentCat = item.dataset.cat;
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        renderList();
        scrollToList();
    });
});

// Drawer nav links
document.getElementById('drawerWork')?.addEventListener('click', (e) => { e.preventDefault(); closeDrawer(); scrollToList(); });
document.getElementById('drawerBrandDesign')?.addEventListener('click', closeDrawer);
document.getElementById('drawerAboutMe')?.addEventListener('click', closeDrawer);
document.getElementById('drawerContact')?.addEventListener('click', closeDrawer);

// Sidebar elements
document.querySelector('.sidebar-logo')?.addEventListener('click', resetFilter);
document.querySelector('.sidebar-icon.mail-icon')?.addEventListener('click', () => scrollToSection('contact'));
document.querySelector('.sidebar-icon.scroll-top')?.addEventListener('click', scrollToTop);

// Top bar
document.getElementById('navToggle')?.addEventListener('click', toggleMobileNav);
document.getElementById('navWork')?.addEventListener('click', scrollToList);
document.getElementById('navBrandDesign')?.addEventListener('click', () => { window.location.href = 'brand.html'; });
document.getElementById('navAboutMe')?.addEventListener('click', () => { window.location.href = 'about.html'; });
document.getElementById('navContact')?.addEventListener('click', () => { window.location.href = 'contact.html'; });

// Language toggle
document.querySelectorAll('.lang-option').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

// Drawer overlay
document.querySelector('.drawer-overlay')?.addEventListener('click', toggleDrawer);

/* ========================  INIT  ======================== */
setLang(lang);
