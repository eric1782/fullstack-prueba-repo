
import { setSession } from './auth.js'; //importa la funcion de set session desde auth

// Cuentas permitidas (mock) creamos datos falsos
const ACCOUNTS = [
  { email: 'di.carrillow@duocuc.cl', password: 'diego12345', role: 'admin' },
  { email: 'eri.saavedra@duocuc.cl', password: 'eric12345',  role: 'user'  },
];

// Helpers UI   validamos si es un correo duoc uc y si el campo es valido
function setInvalid(el, invalid){ el?.classList.toggle('is-invalid', !!invalid); }
function isDuocEmail(v){ return /^[^\s@]+@duocuc\.cl$/i.test(v || ''); } // 

// DOM esto es para obtener los elementos del formulario 
const form = document.getElementById('formLogin');
const linkRecuperar = document.getElementById('linkRecuperar');

// esto es para manejar el evento de envio del formulario (email y password)
form?.addEventListener('submit', (e)=>{ //form? es para verificar que el formulario exista
  e.preventDefault();
  const email = form.email.value.trim();
  const password = form.password.value.trim(); //.value es para obtener el valor del campo 

  // Validación básica para el formulario, para verificar que el correo sea de duocuc.cl y que la contraseña no esté vacía
  const emailOk = isDuocEmail(email);
  setInvalid(form.email, !emailOk);
  setInvalid(form.password, !password);
  if (!emailOk || !password) return;

  // Buscar cuenta fija por email, segun el mock de de arruba verifica si la cuenta existe y si la contraseña es correcta
  const found = ACCOUNTS.find(a => a.email.toLowerCase() === email.toLowerCase());
  if (!found || found.password !== password) {
    alert('Credenciales inválidas. Verifica tu correo y contraseña.');
    return;
  }

  // Guardar la sesión en local storage y redirigir POR EL ROL de la cuenta el cual esta definido en el mock
  setSession({ email: found.email, role: found.role });

  if (found.role === 'admin') {
    window.location.href = './homeAdmin.html';
  } else {
    window.location.href = './homeUsuario.html';
  }
});

// Recuperación (mock) sirve para manejar el evento de perdida de contraseña (solo es un mock no sirve)
linkRecuperar?.addEventListener('click', (e)=>{
  e.preventDefault();
  alert('Recuperación (mock): revisa tu correo @duocuc.cl o contacta al admin.');
});
