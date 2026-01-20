document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorDiv = document.getElementById('login-error');
    
    if (!username || !password) {
        showError('Please enter both username and password.');
        return;
    }
    
    // Retrieve registered users from localStorage
    const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    
    // Find user by name (username) and check password
    const user = users.find(u => u.name === username && u.password === password);
    
    if (user) {
        // Successful login: Store current user and check membership
        localStorage.setItem('currentUser', JSON.stringify(user));
        alert('Login successful! Welcome, ' + user.name + '.');
        
        // NEW: Check membership expiry
        const now = new Date();
        if (user.membershipExpiry && new Date(user.membershipExpiry) < now) {
            alert('Your membership has expired. Please renew in your dashboard.');
            window.location.href = 'dashboard.html';  // Redirect to dashboard for renewal
        } else {
            window.location.href = 'dashboard.html';  // Normal redirect
        }
    } else {
        showError('Invalid username or password.');
    }
});

function showError(message) {
    const errorDiv = document.getElementById('login-error');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}