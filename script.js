const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formMessage = document.getElementById('formMessage');
const togglePassword = document.getElementById('togglePassword');

document.getElementById('year').textContent = new Date().getFullYear();

togglePassword.addEventListener('click', () => {
  const showing = password.type === 'text';
  password.type = showing ? 'password' : 'text';
  togglePassword.setAttribute('aria-label', showing ? 'Mostrar contraseña' : 'Ocultar contraseña');
});

document.getElementById('forgotLink').addEventListener('click', (event) => {
  event.preventDefault();
  formMessage.style.color = '#5146e5';
  formMessage.textContent = 'Configura la recuperación de contraseña desde tu sistema de autenticación.';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  emailError.textContent = '';
  passwordError.textContent = '';
  formMessage.textContent = '';
  formMessage.style.color = '#21845b';

  let valid = true;
  const emailValue = email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailValue)) {
    emailError.textContent = 'Ingresa un correo electrónico válido.';
    valid = false;
  }
  if (password.value.length < 6) {
    passwordError.textContent = 'La contraseña debe tener al menos 6 caracteres.';
    valid = false;
  }

  if (!valid) return;

  // DEMO: esta interfaz solo valida el formulario en el navegador.
  // Para autenticar usuarios de verdad, conecta este punto con un backend seguro.
  formMessage.style.color = '#21845b';
  formMessage.textContent = 'Formulario validado. Conecta un backend para iniciar sesión de forma segura.';
});
