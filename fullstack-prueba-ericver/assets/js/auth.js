// Clave fija para guardar la sesión en localStorage
const SESSION_KEY = 'session';           // ← nombre de la llave: "session"

// Guarda un objeto de sesión (ej: { email, role }) en localStorage
export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session)); // ← escribe en localStorage
}

// Lee la sesión desde localStorage y la convierte de texto a objeto
export function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } // ← lee de localStorage
  catch { return null; }                                        // 
}

// Borra la sesión (logout)
export function clearSession() {
  localStorage.removeItem(SESSION_KEY); // ← elimina la llave "session"
}
