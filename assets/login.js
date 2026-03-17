document.addEventListener('DOMContentLoaded', function () {
    // Check if already logged in
    if (localStorage.getItem('bjn_admin_logged_in') === 'true') {
        window.location.href = 'dashboard.html';
        return;
    }

    const form = document.getElementById('loginForm');
    const errorMsg = document.getElementById('loginError');

    // Simple admin credentials (for simulation)
    const ADMIN_USERNAME = 'admin';
    const ADMIN_PASSWORD = 'admin123';

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // Hide previous error
        errorMsg.classList.remove('show');

        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            // Set login state
            localStorage.setItem('bjn_admin_logged_in', 'true');
            localStorage.setItem('bjn_admin_login_time', Date.now().toString());

            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // Show error
            errorMsg.classList.add('show');

            // Shake animation
            const card = document.querySelector('.login-card');
            card.style.animation = 'shake 0.4s ease';
            setTimeout(() => {
                card.style.animation = '';
            }, 400);
        }
    });
});

// Add shake animation via JS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-8px); }
        40% { transform: translateX(8px); }
        60% { transform: translateX(-6px); }
        80% { transform: translateX(6px); }
    }
`;
document.head.appendChild(style);