// assets/js/home.js
// Importamos utilidades de auth.js para NO duplicar lógica
import { getSession } from './auth.js';

// Helpers locales para localStorage
function lsGet(key, fb){ try { return JSON.parse(localStorage.getItem(key)) ?? fb; } catch { return fb; } }
function lsSet(key, val){ localStorage.setItem(key, JSON.stringify(val)); }

// Referencias al DOM del modal (asegúrate que el modal exista en index.html)
const modalEl = document.getElementById('modalProducto');
const modalTitulo = document.getElementById('modalProductoTitulo');
const modalImg = document.getElementById('modalProductoImg');
const modalDesc = document.getElementById('modalProductoDesc');
const modalPrecio = document.getElementById('modalProductoPrecio');
const modalQty = document.getElementById('modalProductoQty');
const btnAgregar = document.getElementById('btnAgregarCarrito');

let currentProduct = null;

// Abrir el modal con los datos de la card (usa los data-* del botón)
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-ver-producto');
  if (!btn) return;

  currentProduct = {
    id: btn.dataset.id,
    name: btn.dataset.name,
    desc: btn.dataset.desc,
    price: Number(btn.dataset.price || 0),
    img: btn.dataset.img
  };

  modalTitulo.textContent = currentProduct.name;
  modalDesc.textContent = currentProduct.desc;
  modalImg.src = currentProduct.img;
  modalPrecio.textContent = currentProduct.price.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' });
  modalQty.value = 1;
});

// Agregar al carrito (si no hay sesión -> redirige a login.html)
btnAgregar?.addEventListener('click', () => {
  const s = getSession();
  if (!s) {
    window.location.href = 'login.html';
    return;
  }

  const qty = Math.max(1, Number(modalQty.value || 1));
  const cartKey = `cart:${s.email}`;
  const cart = lsGet(cartKey, []);
  const idx = cart.findIndex(i => i.productId === currentProduct.id);

  if (idx >= 0) cart[idx].qty += qty;
  else cart.push({ productId: currentProduct.id, name: currentProduct.name, price: currentProduct.price, img: currentProduct.img, qty });

  lsSet(cartKey, cart);
  alert('Producto agregado al carrito');

  // Cerrar el modal
  const bsModal = bootstrap.Modal.getInstance(modalEl);
  bsModal?.hide();
});
