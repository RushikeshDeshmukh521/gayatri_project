document.addEventListener('DOMContentLoaded', () => {
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // Toggle Forms
    if (showRegister) {
        showRegister.addEventListener('click', () => {
            loginBox.classList.add('hidden');
            registerBox.classList.remove('hidden');
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', () => {
            registerBox.classList.add('hidden');
            loginBox.classList.remove('hidden');
        });
    }

    // Mock Login Logic
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            // Extract name from email for mock display
            const mockName = email.split('@')[0];

            // User check (Mock)
            alert('Login Successful! Redirecting to Home...');
            localStorage.setItem('user_token', 'mock-user-token');
            localStorage.setItem('user_role', 'user');
            localStorage.setItem('user_username', mockName);
            localStorage.setItem('user_email', email);
            window.location.href = 'index.html';
        });
    }

    // Mock Register Logic
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;

            // Save registered user temporarily to login immediately (Mock)
            localStorage.setItem('user_token', 'mock-user-token');
            localStorage.setItem('user_role', 'user');
            localStorage.setItem('user_username', name);
            localStorage.setItem('user_email', email);

            alert('Registration Successful! Logging in...');
            window.location.href = 'index.html';
        });
    }
});
