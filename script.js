// ========================================
//   Login Page — Interactive Logic
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailGroup = document.getElementById('email-group');
    const passwordGroup = document.getElementById('password-group');
    const togglePassword = document.getElementById('toggle-password');
    const btnLogin = document.getElementById('btn-login');
    const loginCard = document.getElementById('login-card');

    // ---- Password visibility toggle ----
    togglePassword.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';

        const eyeOpen = togglePassword.querySelector('.eye-open');
        const eyeClosed = togglePassword.querySelector('.eye-closed');

        eyeOpen.style.display = isPassword ? 'none' : 'block';
        eyeClosed.style.display = isPassword ? 'block' : 'none';
    });

    // ---- Validation helpers ----
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validateField(input, group, validator) {
        const value = input.value.trim();
        const isValid = validator(value);
        group.classList.toggle('error', !isValid);
        return isValid;
    }

    // ---- Real-time validation (clear errors on input) ----
    emailInput.addEventListener('input', () => {
        if (emailGroup.classList.contains('error')) {
            if (isValidEmail(emailInput.value.trim())) {
                emailGroup.classList.remove('error');
            }
        }
    });

    passwordInput.addEventListener('input', () => {
        if (passwordGroup.classList.contains('error')) {
            if (passwordInput.value.length >= 6) {
                passwordGroup.classList.remove('error');
            }
        }
    });

    // ---- Form submission ----
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailValid = validateField(emailInput, emailGroup, isValidEmail);
        const passwordValid = validateField(passwordInput, passwordGroup, (v) => v.length >= 6);

        if (!emailValid || !passwordValid) {
            // Shake the card
            loginCard.classList.add('shake');
            setTimeout(() => loginCard.classList.remove('shake'), 500);
            return;
        }

        // Simulate loading
        btnLogin.classList.add('loading');
        btnLogin.disabled = true;

        setTimeout(() => {
            btnLogin.classList.remove('loading');
            btnLogin.disabled = false;

            // Show success state
            loginCard.classList.add('success');
            const btnText = btnLogin.querySelector('.btn-text');
            btnText.textContent = 'Welcome! ✓';

            // Reset after a moment
            setTimeout(() => {
                loginCard.classList.remove('success');
                btnText.textContent = 'Sign In';
                form.reset();
            }, 2500);
        }, 1800);
    });

    // ---- Subtle parallax on card (desktop only) ----
    if (window.matchMedia('(min-width: 768px)').matches) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            const xPercent = (clientX / innerWidth - 0.5) * 2;
            const yPercent = (clientY / innerHeight - 0.5) * 2;

            loginCard.style.transform = `
                perspective(1000px)
                rotateY(${xPercent * 1.5}deg)
                rotateX(${-yPercent * 1.5}deg)
            `;
        });

        document.addEventListener('mouseleave', () => {
            loginCard.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
        });
    }
});
