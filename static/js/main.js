// DSA Competitive Arena — main.js

// ============================================================
//  Page Interactions
// ============================================================
document.addEventListener('DOMContentLoaded', function () {

    // ========================
    // Target Cursor
    // ========================
    if (typeof window.initTargetCursor === 'function') {
        window.initTargetCursor({
            targetSelector: 'a, button, input, label, select, textarea, [role="button"], .nav-link, .btn, .problem-card, .podium-card, .stat-card, .submission-card, .cursor-target',
            spinDuration: 2,
            hideDefaultCursor: true,
            hoverDuration: 0.2,
            parallaxOn: true
        });
    }

    // ========================
    // Auto-dismiss flash alerts after 5 seconds
    // ========================
    const alerts = document.querySelectorAll('.alert.alert-dismissible');
    alerts.forEach(function (alert) {
        setTimeout(function () {
            const bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
            bsAlert.close();
        }, 5000);
    });

    // ========================
    // Submit button loading state
    // ========================
    document.querySelectorAll('form').forEach(function (form) {
        form.addEventListener('submit', function () {
            const btn = form.querySelector('button[type="submit"]');
            if (btn && !btn.dataset.noLoading) {
                const originalHTML = btn.innerHTML;
                btn.disabled = true;
                btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Processing...';
                setTimeout(function () {
                    btn.disabled = false;
                    btn.innerHTML = originalHTML;
                }, 10000);
            }
        });
    });

    // ========================
    // File input label update
    // ========================
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(function (input) {
        input.addEventListener('change', function () {
            if (this.files && this.files.length > 0) {
                const fileName = this.files[0].name;
                const size = (this.files[0].size / 1024).toFixed(1);
                const hint = this.nextElementSibling;
                if (hint && hint.classList.contains('form-text')) {
                    hint.textContent = '\uD83D\uDCCE ' + fileName + ' (' + size + ' KB)';
                    hint.style.color = '#4ade80';
                }
            }
        });
    });

    // ========================
    // Navbar active link
    // ========================
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(function (link) {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

});
