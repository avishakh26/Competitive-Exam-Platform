// DSA Competitive Arena — main.js

// ============================================================
//  Ghost Cursor
// ============================================================
(function () {
    var dot = document.getElementById('cursor-dot');
    var ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    // Current real mouse position
    var mx = window.innerWidth / 2;
    var my = window.innerHeight / 2;

    // Lerp-smoothed ring position
    var rx = mx;
    var ry = my;

    // Lerp speed (0 = no movement, 1 = instant snap)
    var LERP = 0.12;

    // Interactive selectors that trigger the hover state
    var INTERACTIVE = 'a, button, input, label, select, textarea, ' +
        '[role="button"], .nav-link, .btn, .problem-card, ' +
        '.podium-card, .stat-card, .submission-card';

    // ---- Mouse move ----
    document.addEventListener('mousemove', function (e) {
        mx = e.clientX;
        my = e.clientY;
    });

    // ---- Click burst ----
    document.addEventListener('mousedown', function (e) {
        dot.classList.add('clicking');
        ring.classList.add('clicking');

        // Spawn ripple
        var ripple = document.createElement('div');
        ripple.className = 'cursor-ripple';
        ripple.style.width = '36px';
        ripple.style.height = '36px';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        setTimeout(function () { ripple.remove(); }, 520);
    });

    document.addEventListener('mouseup', function () {
        dot.classList.remove('clicking');
        ring.classList.remove('clicking');
    });

    // ---- Hover expand ----
    document.addEventListener('mouseover', function (e) {
        if (e.target.closest(INTERACTIVE)) {
            dot.classList.add('hovering');
            ring.classList.add('hovering');
        }
    });

    document.addEventListener('mouseout', function (e) {
        if (e.target.closest(INTERACTIVE)) {
            dot.classList.remove('hovering');
            ring.classList.remove('hovering');
        }
    });

    // ---- Hide when cursor leaves window ----
    document.addEventListener('mouseleave', function () {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
        dot.style.opacity = '1';
        ring.style.opacity = '1';
    });

    // ---- Animation loop ----
    function tick() {
        // Dot: snap directly to mouse
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';

        // Ring: lerp toward mouse
        rx += (mx - rx) * LERP;
        ry += (my - ry) * LERP;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';

        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
})();


// ============================================================
//  Page Interactions
// ============================================================
document.addEventListener('DOMContentLoaded', function () {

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
