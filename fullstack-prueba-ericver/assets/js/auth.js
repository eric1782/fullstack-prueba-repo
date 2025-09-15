// assets/js/auth.js
const LS = { SESSION: 'session' };

export function setSession(user){
  localStorage.setItem(LS.SESSION, JSON.stringify(user));
}

export function getSession(){
  try { return JSON.parse(localStorage.getItem(LS.SESSION)); }
  catch { return null; }
}

export function clearSession(){
  localStorage.removeItem(LS.SESSION);
}
