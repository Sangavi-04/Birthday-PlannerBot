// Logout functionality
function logout() {
  // Clear user session data
  localStorage.removeItem('userEmail');
  localStorage.removeItem('isLoggedIn');
  
  // Redirect to login page
  window.location.href = 'login.html';
}

// Add logout button functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Look for logout buttons/links
  const logoutElements = document.querySelectorAll('[data-logout]');
  
  logoutElements.forEach(element => {
    element.addEventListener('click', function(e) {
      e.preventDefault();
      logout();
    });
  });
  
  // Show user email in header if logged in
  const userEmail = localStorage.getItem('userEmail');
  const userDisplayElements = document.querySelectorAll('[data-user-email]');
  
  if (userEmail && userDisplayElements.length > 0) {
    userDisplayElements.forEach(element => {
      element.textContent = userEmail;
    });
  }
  
  // Handle home page specific logout button
  const logoutBtn = document.getElementById('logout-btn');
  const userNameSpan = document.getElementById('user-name');
  
  if (logoutBtn && userNameSpan) {
    if (userEmail) {
      // User is logged in
      userNameSpan.textContent = userEmail;
      logoutBtn.style.display = 'inline-block';
      logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        logout();
      });
    } else {
      // User is not logged in
      userNameSpan.textContent = '';
      logoutBtn.style.display = 'none';
    }
  }
});