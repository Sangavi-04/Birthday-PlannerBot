// Initialize test data for easier testing
document.addEventListener('DOMContentLoaded', function() {
  // Check if we already have test data
  const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
  
  // If no users exist, create test users
  if (existingUsers.length === 0) {
    const testUsers = [
      {
        id: 1,
        fullname: 'Test User',
        email: 'user@test.com',
        phone: '1234567890',
        password: 'password123',
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        fullname: 'Admin User',
        email: 'admin@test.com',
        phone: '0987654321',
        password: 'admin123',
        createdAt: new Date().toISOString()
      }
    ];
    
    localStorage.setItem('registeredUsers', JSON.stringify(testUsers));
    console.log('Test data initialized');
  }
  
  // Add quick login buttons to login page for testing
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    // Check if quick login buttons already exist
    const existingQuickLogin = document.getElementById('quick-login-container');
    if (!existingQuickLogin) {
      const quickLoginContainer = document.createElement('div');
      quickLoginContainer.id = 'quick-login-container';
      quickLoginContainer.style.marginTop = '20px';
      quickLoginContainer.style.padding = '15px';
      quickLoginContainer.style.border = '1px dashed #ccc';
      quickLoginContainer.style.borderRadius = '8px';
      quickLoginContainer.innerHTML = `
        <h4 style="margin-top: 0; color: #666;">Quick Login (Testing Only)</h4>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button id="test-user-login" class="btn secondary" style="font-size: 12px; padding: 8px 12px;">Login as Test User</button>
          <button id="test-admin-login" class="btn secondary" style="font-size: 12px; padding: 8px 12px;">Login as Admin</button>
        </div>
      `;
      
      loginForm.parentNode.insertBefore(quickLoginContainer, loginForm.nextSibling);
      
      // Add event listeners for quick login buttons
      document.getElementById('test-user-login')?.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('email').value = 'user@test.com';
        document.getElementById('password').value = 'password123';
      });
      
      document.getElementById('test-admin-login')?.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('email').value = 'admin@test.com';
        document.getElementById('password').value = 'admin123';
      });
    }
  }
});