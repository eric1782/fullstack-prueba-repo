// /proyecto-sitio/assets/js/login.js
import { setSession } from './auth.js';

// Cuentas permitidas (mock)
const ACCOUNTS = [
  { email: 'di.carrillow@duocuc.cl', password: 'diego12345', role: 'admin' },
  { email: 'eri.saavedra@duocuc.cl', password: 'eric12345',  role: 'user'  },
];

// Helpers UI
function setInvalid(el, invalid){ el?.classList.toggle('is-invalid', !!invalid); }
function isDuocEmail(v){ return /^[^\s@]+@duocuc\.cl$/i.test(v || ''); }

const form = document.getElementById('formLogin');
const linkRecuperar = document.getElementById('linkRecuperar');

form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  const roleSel = form.role?.value || 'user'; // no se usa para validar; solo por si quieres forzar algo

  // Validación básica
  const emailOk = isDuocEmail(email);
  setInvalid(form.email, !emailOk);
  setInvalid(form.password, !password);
  if (!emailOk || !password) return;

  // Buscar en las cuentas fijas
  const found = ACCOUNTS.find(a => a.email.toLowerCase() === email.toLowerCase());
  if (!found || found.password !== password) {
    alert('Credenciales inválidas. Verifica tu correo y contraseña.');
    return;
  }

  // Guardar sesión mínima y redirigir a la tienda (home de usuario)
  setSession({ email: found.email, role: found.role });
  window.location.href = './homeUsuario.html'; // cambia a './tienda.html' si tu tienda se llama así
});

// Recuperar (mock)
linkRecuperar?.addEventListener('click', (e)=>{
  e.preventDefault();
  alert('Recuperación (mock): revisa tu correo @duocuc.cl o contacta al admin.');
});
