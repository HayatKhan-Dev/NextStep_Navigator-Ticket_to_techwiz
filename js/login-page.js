const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');
const toast = document.getElementById('toast');
const STORAGE_KEY = 'techwizz-users';
const CURRENT_USER_KEY = 'techwizz-current-user';
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showToast(message, type = 'success') {
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => { toast.className = 'toast'; }, 2600);
}

function getUsers() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn('Unable to read saved accounts:', error);
    return [];
  }
}

function saveUsers(users) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(users)); return true; }
  catch (error) { console.warn('Unable to save accounts:', error); return false; }
}

async function hashPassword(password) {
  if (!window.crypto?.subtle) return `legacy:${password}`;
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function validateField(input) {
  const value = input.value.trim();
  const fieldName = input.name || input.placeholder || 'This field';
  let errorMessage = '';
  if (!value) errorMessage = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required.`;
  else if (input.type === 'email' && !emailRegex.test(value)) errorMessage = 'Please enter a valid email address.';
  else if (input.type === 'password' && value.length < 6) errorMessage = 'Password must be at least 6 characters long.';
  else if (input.name === 'name' && value.length < 2) errorMessage = 'Name must be at least 2 characters long.';
  input.setCustomValidity(errorMessage);
  input.classList.toggle('is-invalid', Boolean(errorMessage));
  input.setAttribute('aria-invalid', String(Boolean(errorMessage)));
  return !errorMessage;
}

function validateForm(form) {
  const valid = [...form.querySelectorAll('input')].every(validateField);
  if (!valid) form.reportValidity();
  return valid;
}

function goBackToSite() { window.location.href = 'index.html'; }

async function handleSignUp(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateForm(form)) return;
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim().toLowerCase();
  const password = String(data.get('password') || '').trim();
  const users = getUsers();
  if (users.some(user => user.email === email)) {
    showToast('An account with this email already exists. Please sign in.', 'error');
    form.querySelector('input[name="email"]').focus();
    return;
  }
  users.push({ name, email, passwordHash: await hashPassword(password) });
  if (!saveUsers(users)) { showToast('Unable to save your account on this device.', 'error'); return; }
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name, email }));
  localStorage.setItem('nextstepProfile', JSON.stringify({ name, userType: '', detail: '' }));
  showToast('Account created successfully!', 'success');
  setTimeout(goBackToSite, 750);
}

async function handleSignIn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateForm(form)) return;
  const data = new FormData(form);
  const email = String(data.get('email') || '').trim().toLowerCase();
  const password = String(data.get('password') || '').trim();
  const hash = await hashPassword(password);
  const user = getUsers().find(item => item.email === email && (item.passwordHash === hash || item.password === password));
  if (!user) {
    showToast('Invalid email or password. Please try again.', 'error');
    form.querySelector('input[name="email"]').focus();
    return;
  }
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name: user.name, email: user.email }));
  const profile = JSON.parse(localStorage.getItem('nextstepProfile') || '{}');
  localStorage.setItem('nextstepProfile', JSON.stringify({ ...profile, name: user.name }));
  showToast(`Welcome back, ${user.name}!`, 'success');
  setTimeout(goBackToSite, 650);
}

function setupPasswordToggle() {
  document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', () => {
      const input = button.parentElement.querySelector('input');
      if (!input) return;
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      button.innerHTML = isPassword ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
      button.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });
  });
}

document.querySelectorAll('.social-icons a').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  showToast('Social sign-in is not configured yet. Please use email.', 'error');
}));

document.getElementById('forgotPassword')?.addEventListener('click', event => {
  event.preventDefault();
  showToast('Password reset requires a server/email service and is not configured yet.', 'error');
});

document.querySelectorAll('form').forEach(form => {
  form.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => validateField(input));
    input.addEventListener('blur', () => validateField(input));
  });
  if (form.id === 'signUpForm') form.addEventListener('submit', handleSignUp);
  if (form.id === 'signInForm') form.addEventListener('submit', handleSignIn);
});

setupPasswordToggle();
registerBtn?.addEventListener('click', () => container?.classList.add('active'));
loginBtn?.addEventListener('click', () => container?.classList.remove('active'));
if (window.location.hash === '#signup') container?.classList.add('active');
