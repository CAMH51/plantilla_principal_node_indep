const sidebar = document.getElementById('sidebar');
const mainWrapper = document.getElementById('mainWrapper');
const toggleBtn = document.getElementById('toggleSidebar');
const overlay = document.getElementById('sidebarOverlay');

// Toggle sidebar
toggleBtn.addEventListener('click', () => {
    if (window.innerWidth < 992) {
        sidebar.classList.toggle('mobile-open');
        overlay.classList.toggle('show');
    } else {
        sidebar.classList.toggle('collapsed');
        mainWrapper.classList.toggle('expanded');
    }
});

// Cerrar overlay en móvil
overlay.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('show');
});

// Submenús desplegables
document.querySelectorAll('.menu-toggle').forEach(toggle => {
    toggle.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const submenu = document.getElementById(targetId);
        const isOpen = submenu.classList.contains('open');

        // Cerrar otros submenús (opcional - quitar para permitir varios abiertos)
        document.querySelectorAll('.submenu.open').forEach(sm => {
            if (sm.id !== targetId) {
                sm.classList.remove('open');
                sm.previousElementSibling?.classList?.remove('open');
            }
        });
        document.querySelectorAll('.menu-toggle.open').forEach(t => {
            if (t !== this) t.classList.remove('open');
        });

        if (isOpen) {
            submenu.classList.remove('open');
            this.classList.remove('open');
        } else {
            submenu.classList.add('open');
            this.classList.add('open');
        }
    });
});

// Ajustar al redimensionar
window.addEventListener('resize', () => {
    if (window.innerWidth >= 992) {
        sidebar.classList.remove('mobile-open');
        overlay.classList.remove('show');
    }
});

// Evitar mostrar vistas protegidas desde bfcache al usar el botón Atrás tras cerrar sesión
window.addEventListener('pageshow', (event) => {
    const nav = performance.getEntriesByType('navigation')[0];
    if (event.persisted || nav?.type === 'back_forward') {
        document.body.style.visibility = 'hidden';
        window.location.reload();
    }
});

// Soporte global para <dialog> con atributos data-bs-toggle="dialog" y data-bs-dismiss="dialog"
// cuando Bootstrap no provee el componente nativo bootstrap.Dialog (Bootstrap 5.x)
document.addEventListener('click', (event) => {
    if (window.bootstrap?.Dialog) return;

    const trigger = event.target.closest('[data-bs-toggle="dialog"]');
    if (trigger) {
        const selector = trigger.getAttribute('data-bs-target') || trigger.getAttribute('href');
        const dialogEl = selector ? document.querySelector(selector) : null;
        if (dialogEl && dialogEl.tagName === 'DIALOG' && !dialogEl.open && typeof dialogEl.showModal === 'function') {
            event.preventDefault();
            dialogEl.showModal();
        }
        return;
    }

    const dismissBtn = event.target.closest('[data-bs-dismiss="dialog"]');
    if (dismissBtn) {
        const selector = dismissBtn.getAttribute('data-bs-target');
        const dialogEl = selector ? document.querySelector(selector) : dismissBtn.closest('dialog');
        if (dialogEl && dialogEl.tagName === 'DIALOG' && dialogEl.open && typeof dialogEl.close === 'function') {
            event.preventDefault();
            dialogEl.close();
        }
        return;
    }

    if (event.target instanceof HTMLDialogElement && event.target.classList.contains('dialog') && event.target.open) {
        const rect = event.target.getBoundingClientRect();
        const clickedOutside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
        if (clickedOutside) {
            event.target.close();
        }
    }
});