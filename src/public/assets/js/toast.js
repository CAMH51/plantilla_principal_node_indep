import * as bootstrap from 'https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.1/dist/js/bootstrap.bundle.min.js';

export function showToast(title, message, type = 'success') {
    const html = `
      <div class="toast theme-${type} text-bg-${type}" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="d-flex justify-content-between">
          <div class="toast-body">
            <strong>${title}</strong><br>${message}
          </div>
          <button type="button" class="btn-close me-3 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>`;

    const $toast = $(html).appendTo('#toastContainer');
    const ToastClass = bootstrap.Toast || bootstrap.default?.Toast || window.bootstrap?.Toast;

    if (ToastClass) {
        const toast = new ToastClass($toast[0], { delay: 4000, autohide: true });
        toast.show();
        $toast[0].addEventListener('hidden.bs.toast', () => $toast.remove());
    } else {
        $toast.addClass('show');
        $toast.find('[data-bs-dismiss="toast"]').on('click', () => $toast.remove());
        setTimeout(() => $toast.remove(), 4000);
    }
}