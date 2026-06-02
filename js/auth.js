// User Authentication System for LakbayKain
// Handles user registration, login, and session management

const authKeys = {
  users: 'lakbaykain_users',
  currentUser: 'lakbaykain_current_user',
  sessionToken: 'lakbaykain_session'
};

// User class with validation
class User {
  constructor(email, password, firstName, lastName, contact) {
    this.id = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    this.email = email.toLowerCase().trim();
    this.password = this.hashPassword(password);
    this.firstName = firstName.trim();
    this.lastName = lastName.trim();
    this.contact = contact.trim();
    this.createdAt = new Date().toISOString();
    this.role = 'tourist'; // tourist, organizer, admin
  }

  // Simple hash function (in production, use proper bcrypt or similar)
  hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString(36);
  }
}

// Auth Manager
class AuthManager {
  constructor() {
    this.users = this.loadUsers();
    this.initializeSampleUsers();
  }

  loadUsers() {
    const data = localStorage.getItem(authKeys.users);
    return data ? JSON.parse(data) : [];
  }

  saveUsers() {
    localStorage.setItem(authKeys.users, JSON.stringify(this.users));
  }

  initializeSampleUsers() {
    // Create sample users if none exist
    if (this.users.length === 0) {
      const sampleUsers = [
        { email: 'marco@example.com', password: 'marco123', firstName: 'Marco', lastName: 'Lopez', contact: '+63 917 000 1001' },
        { email: 'alyssa@example.com', password: 'alyssa123', firstName: 'Alyssa', lastName: 'Navarro', contact: '+63 927 000 2002' },
        { email: 'tourist@demo.com', password: 'demo123', firstName: 'Demo', lastName: 'Tourist', contact: '+63 917 555 0000' }
      ];

      sampleUsers.forEach(userData => {
        const user = new User(userData.email, userData.password, userData.firstName, userData.lastName, userData.contact);
        this.users.push(user);
      });
      this.saveUsers();
    }
  }

  register(email, password, firstName, lastName, contact) {
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, message: 'Invalid email format.' };
    }

    // Check if user already exists
    const existingUser = this.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (existingUser) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    // Create new user
    const newUser = new User(email, password, firstName, lastName, contact);
    this.users.push(newUser);
    this.saveUsers();

    // Log activity
    if (typeof logActivity === 'function') {
      logActivity('User registration', `${firstName} ${lastName} (${email})`);
    }

    return { success: true, message: 'Account created successfully! Please login.' };
  }

  login(email, password) {
    const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    
    if (!user) {
      return { success: false, message: 'No account found with this email.' };
    }

    const passwordHash = new User(email, password, '', '', '').hashPassword(password);
    if (user.password !== passwordHash) {
      return { success: false, message: 'Incorrect password.' };
    }

    // Create session
    const session = {
      userId: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      loginTime: new Date().toISOString(),
      token: this.generateToken()
    };

    sessionStorage.setItem(authKeys.currentUser, JSON.stringify(session));
    sessionStorage.setItem(authKeys.sessionToken, session.token);

    // Log activity
    if (typeof logActivity === 'function') {
      logActivity('User login', `${user.firstName} ${user.lastName} (${user.email})`);
    }

    return { success: true, user: session };
  }

  logout() {
    const session = this.getCurrentSession();
    if (session) {
      if (typeof logActivity === 'function') {
        logActivity('User logout', `${session.firstName} ${session.lastName}`);
      }
    }
    sessionStorage.removeItem(authKeys.currentUser);
    sessionStorage.removeItem(authKeys.sessionToken);
    window.location.href = 'login.html';
  }

  getCurrentSession() {
    const data = sessionStorage.getItem(authKeys.currentUser);
    return data ? JSON.parse(data) : null;
  }

  isAuthenticated() {
    const session = this.getCurrentSession();
    const token = sessionStorage.getItem(authKeys.sessionToken);
    return !!(session && token && session.token === token);
  }

  requireAuth(redirectUrl = 'login.html') {
    if (!this.isAuthenticated()) {
      window.location.href = redirectUrl;
      return false;
    }
    return true;
  }

  getUserProfile() {
    const session = this.getCurrentSession();
    if (!session) return null;

    const user = this.users.find(u => u.id === session.userId);
    if (!user) return null;

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: `${user.firstName} ${user.lastName}`,
      contact: user.contact,
      role: user.role,
      createdAt: user.createdAt
    };
  }

  updateProfile(userId, updates) {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      return { success: false, message: 'User not found.' };
    }

    // Update allowed fields only
    const allowedFields = ['firstName', 'lastName', 'contact'];
    allowedFields.forEach(field => {
      if (updates[field] !== undefined) {
        this.users[userIndex][field] = updates[field];
      }
    });

    this.saveUsers();

    // Update session if current user
    const session = this.getCurrentSession();
    if (session && session.userId === userId) {
      session.firstName = this.users[userIndex].firstName;
      session.lastName = this.users[userIndex].lastName;
      sessionStorage.setItem(authKeys.currentUser, JSON.stringify(session));
    }

    return { success: true, message: 'Profile updated successfully.' };
  }

  changePassword(userId, oldPassword, newPassword) {
    const user = this.users.find(u => u.id === userId);
    if (!user) {
      return { success: false, message: 'User not found.' };
    }

    const oldHash = new User(user.email, oldPassword, '', '', '').hashPassword(oldPassword);
    if (user.password !== oldHash) {
      return { success: false, message: 'Current password is incorrect.' };
    }

    const newHash = new User(user.email, newPassword, '', '', '').hashPassword(newPassword);
    user.password = newHash;
    this.saveUsers();

    return { success: true, message: 'Password changed successfully.' };
  }

  generateToken() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

// Initialize auth manager
const auth = new AuthManager();

// Login form handler
if (document.getElementById('userLoginForm')) {
  document.getElementById('userLoginForm').addEventListener('submit', (event) => {
    event.preventDefault();
    
    const form = event.target;
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');

    const result = auth.login(email, password);
    
    if (result.success) {
      errorDiv.style.display = 'none';
      // Redirect to user dashboard
      window.location.href = 'user-dashboard.html';
    } else {
      errorDiv.textContent = result.message;
      errorDiv.style.display = 'block';
    }
  });
}

// Registration form handler
if (document.getElementById('userRegisterForm')) {
  document.getElementById('userRegisterForm').addEventListener('submit', (event) => {
    event.preventDefault();
    
    const form = event.target;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    // Check password match
    if (password !== confirmPassword) {
      document.getElementById('regConfirmPassword').setCustomValidity('Passwords do not match');
      form.classList.add('was-validated');
      return;
    } else {
      document.getElementById('regConfirmPassword').setCustomValidity('');
    }
    
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const email = document.getElementById('regEmail').value;
    const firstName = document.getElementById('regFirstName').value;
    const lastName = document.getElementById('regLastName').value;
    const contact = document.getElementById('regContact').value;
    
    const errorDiv = document.getElementById('registerError');
    const successDiv = document.getElementById('registerSuccess');

    const result = auth.register(email, password, firstName, lastName, contact);
    
    if (result.success) {
      errorDiv.style.display = 'none';
      successDiv.textContent = result.message;
      successDiv.style.display = 'block';
      form.reset();
      form.classList.remove('was-validated');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2000);
    } else {
      successDiv.style.display = 'none';
      errorDiv.textContent = result.message;
      errorDiv.style.display = 'block';
    }
  });

  // Real-time password match validation
  document.getElementById('regConfirmPassword').addEventListener('input', (e) => {
    const password = document.getElementById('regPassword').value;
    if (e.target.value !== password) {
      e.target.setCustomValidity('Passwords do not match');
    } else {
      e.target.setCustomValidity('');
    }
  });
}

// Export for global use
window.auth = auth;
window.authManager = auth;
