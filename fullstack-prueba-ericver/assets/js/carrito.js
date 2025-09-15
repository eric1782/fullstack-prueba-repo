// assets/js/carrito.js
import { getSession, clearSession } from './auth.js';

// Helpers
const lsGet = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const lsSet = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const cartKey = (email) => `cart:${email}`;
const fmtCLP = (n) => (Number(n)||0).toLocaleString('es-CL', { style:'currency', currency:'CLP' });

// Chequear sesión
const session = getSession();
if (!session?.email) window.location.href = './login.html';

// Mapa simple id -> descripción (igual a homeUsuario.js)
const DESC_INDEX = {
  'arc-01': 'Palanca estilo torneo',
  'arc-02': 'Control inalámbrico',
  'arc-03': '100 juegos clásicos',
  'arc-04': 'Iluminados RGB',
  'arc-05': 'Carcasa temática',
  'arc-06': 'Cargada y lista',
  'arc-07': 'Con pedales',
  'arc-08': 'Sonido envolvente',
  'mng-01': 'Edición especial',
  'mng-02': 'Portada alternativa',
  'mng-03': 'La saga continúa',
  'mng-04': 'Ilustraciones a color',
  'mng-05': 'Edición de bolsillo',
  'mng-06': 'Estuche rígido',
  'mng-07': 'Tapa dura',
  'mng-08': 'Datos y arte',
};

// DOM
const listEl = document.getElementById('cartItems');
const totalEl = document.getElementById('cartTotal');
const btnLogout = document.getElementById('btnLogout');
const btnConfirmar = document.getElementById('btnConfirmar');
const btnVaciar = document.getElementById('btnVaciar');

// Render
function getCart(){ return lsGet(cartKey(session.email), []); }
function setCart(items){ lsSet(cartKey(session.email), items); }

function renderCart() {
  const items = getCart();
  if (!items.length) {
    listEl.innerHTML = `
      <div class="card cart-card text-white">
        <div class="card-body text-center">
          <p class="mb-0">Tu carrito está vacío.</p>
        </div>
      </div>`;
    totalEl.textContent = fmtCLP(0);
    return;
  }

  let html = '';
  let total = 0;

  for (const it of items) {
    const subtotal = (Number(it.price) || 0) * (Number(it.qty) || 0);
    total += subtotal;

    html += `
      <div class="card cart-card text-white">
        <div class="card-body">
          <div class="row g-3 align-items-center">
            <div class="col-auto">
              <img src="${it.img}" alt="${it.name}" class="thumb rounded">
            </div>
            <div class="col">
              <h5 class="mb-1">${it.name}</h5>
              <small class="text-white-50 d-block mb-1">${DESC_INDEX[it.productId] ?? ''}</small>
              <small class="text-white-50">Cantidad: ${it.qty}</small>
            </div>
            <div class="col-auto text-end">
              <div class="fw-bold">${fmtCLP(subtotal)}</div>
              <small class="text-white-50 d-block mb-2">(${fmtCLP(it.price)} c/u)</small>
              <button class="btn btn-outline-light btn-sm btn-remove-item" data-id="${it.productId}">
                <i class="bi bi-trash"></i> Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  listEl.innerHTML = html;
  totalEl.textContent = fmtCLP(total);
}

// Acciones
btnLogout?.addEventListener('click', () => {
  clearSession();
  window.location.href = './'; // Home público
});

btnConfirmar?.addEventListener('click', () => {
  alert('Pedido confirmado (mock). Tus datos de despacho no se envían en esta demo.');
});

btnVaciar?.addEventListener('click', () => {
  if (!confirm('¿Vaciar todo el carrito?')) return;
  setCart([]);
  renderCart();
});

// Eliminar ítem (delegación)
listEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-remove-item');
  if (!btn) return;
  const id = btn.dataset.id;
  const items = getCart().filter(it => it.productId !== id);
  setCart(items);
  renderCart();
});

// Inicial
renderCart();
