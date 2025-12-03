// Auth Middleware - Check if user is logged in
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn || isLoggedIn !== 'true') {
        // Redirect ke login jika belum login
        alert('Anda harus login terlebih dahulu!');
        window.location.href = '../login/index.html';
        return false;
    }
    
    return true;
}

// Get user data from localStorage
function getUserData() {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');
    window.location.href = '../login/index.html';
}

// Check if already logged in (untuk halaman login)
function checkAlreadyLoggedIn() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    // Cek apakah sedang di halaman login
    const isLoginPage = window.location.pathname.includes('/login/');
    
    if (isLoggedIn === 'true' && isLoginPage) {
        // Redirect ke dashboard jika sudah login
        window.location.replace('../dashboard/dashboard.html');
    }
}
