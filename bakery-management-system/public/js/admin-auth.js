document.addEventListener('DOMContentLoaded', () => {
    const adminLoginForm = document.getElementById('admin-login-form');

    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('admin-email').value;
            const password = document.getElementById('admin-password').value;

            // Admin check (Mock)
            if (email === 'admin@bakery.com' && password === 'admin123') {
                localStorage.setItem('admin_token', 'mock-admin-token');
                localStorage.setItem('admin_role', 'admin');
                localStorage.setItem('admin_username', 'Admin');
                localStorage.setItem('admin_email', email);
                alert('Admin Login Successful! Redirecting...');
                window.location.href = 'admin.html';
            } else {
                alert('Invalid Admin Credentials!');
            }
        });
    }
});
