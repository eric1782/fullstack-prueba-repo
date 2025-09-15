// assets/js/homeAdmin.js
import { getSession, clearSession } from './auth.js';

/* ------------------ helpers ------------------ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const lsGet = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const lsSet = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const fmtCLP = (n) => (Number(n)||0).toLocaleString('es-CL', { style:'currency', currency:'CLP' });

const KEY_PRODUCTS = 'admin:products';
const KEY_USERS    = 'admin:users';
const PLACEHOLDER_IMG = 'https://i.imgur.com/J06wML6.jpeg';

/* ------------------ acceso / sesión ------------------ */
const session = getSession();
if (!session?.email) {
  window.location.href = './login.html';
} else if (session.role !== 'admin') {
  // Usuario sin permisos: a la tienda
  window.location.href = './homeUsuario.html';
}

/* ------------------ seed inicial (si vacío) ------------------ */
function seedIfEmpty() {
  // Users
  if (!localStorage.getItem(KEY_USERS)) {
    const baseUsers = [
      { id: 'u-1', email: 'di.carrillow@duocuc.cl', role: 'admin', name: 'Diego Carrillo' },
      { id: 'u-2', email: 'eri.saavedra@duocuc.cl', role: 'user',  name: 'Eric Saavedra'  },
    ];
    lsSet(KEY_USERS, baseUsers);
  }
  // Products (8 Arcade + 8 Manga)
  if (!localStorage.getItem(KEY_PRODUCTS)) {
    const baseProducts = [
      // Arcade
      { id:'arc-01', name:'Arcade Stick Pro',  category:'Arcade', price:49990, img:PLACEHOLDER_IMG, desc:'Palanca estilo torneo',  stock:true },
      { id:'arc-02', name:'Pad Retro',         category:'Arcade', price:24990, img:PLACEHOLDER_IMG, desc:'Control inalámbrico',   stock:true },
      { id:'arc-03', name:'Mini Consola 8-bit',category:'Arcade', price:39990, img:PLACEHOLDER_IMG, desc:'100 juegos clásicos',   stock:true },
      { id:'arc-04', name:'Kit Botones LED',   category:'Arcade', price:12990, img:PLACEHOLDER_IMG, desc:'Iluminados RGB',        stock:true },
      { id:'arc-05', name:'Raspi Retro Case',  category:'Arcade', price:15990, img:PLACEHOLDER_IMG, desc:'Carcasa temática',      stock:true },
      { id:'arc-06', name:'MicroSD 128GB',     category:'Arcade', price:19990, img:PLACEHOLDER_IMG, desc:'Cargada y lista',       stock:true },
      { id:'arc-07', name:'Volante Arcade',    category:'Arcade', price:54990, img:PLACEHOLDER_IMG, desc:'Con pedales',           stock:false},
      { id:'arc-08', name:'Headset Retro',     category:'Arcade', price:21990, img:PLACEHOLDER_IMG, desc:'Sonido envolvente',     stock:true },
      // Manga
      { id:'mng-01', name:'Manga Vol. 1',      category:'Manga',  price: 9990, img:PLACEHOLDER_IMG, desc:'Edición especial',      stock:true },
      { id:'mng-02', name:'Manga Vol. 2',      category:'Manga',  price:10990, img:PLACEHOLDER_IMG, desc:'Portada alternativa',   stock:true },
      { id:'mng-03', name:'Manga Vol. 3',      category:'Manga',  price:10990, img:PLACEHOLDER_IMG, desc:'La saga continúa',      stock:true },
      { id:'mng-04', name:'Artbook Shonen',    category:'Manga',  price:17990, img:PLACEHOLDER_IMG, desc:'Ilustraciones a color', stock:true },
      { id:'mng-05', name:'Light Novel #1',    category:'Manga',  price: 7990, img:PLACEHOLDER_IMG, desc:'Edición de bolsillo',   stock:true },
      { id:'mng-06', name:'Box Set 1–5',       category:'Manga',  price:49990, img:PLACEHOLDER_IMG, desc:'Estuche rígido',        stock:true },
      { id:'mng-07', name:'Manga Deluxe',      category:'Manga',  price:18990, img:PLACEHOLDER_IMG, desc:'Tapa dura',             stock:false},
      { id:'mng-08', name:'Guía Oficial',      category:'Manga',  price:12990, img:PLACEHOLDER_IMG, desc:'Datos y arte',          stock:true },
    ];
    lsSet(KEY_PRODUCTS, baseProducts);
  }
}
seedIfEmpty();

/* ------------------ store ------------------ */
const getProducts = () => lsGet(KEY_PRODUCTS, []);
const setProducts = (arr) => lsSet(KEY_PRODUCTS, arr);

const getUsers = () => lsGet(KEY_USERS, []);
const setUsers = (arr) => lsSet(KEY_USERS, arr);

const genId = (prefix='itm') => `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random()*1e4).toString(36)}`;

/* ------------------ render productos ------------------ */
const tbodyProducts = $('#tbodyProducts');

function rowProductHTML(p) {
  return `
    <tr>
      <td><img src="${p.img || PLACEHOLDER_IMG}" alt="${p.name}" class="thumb"></td>
      <td>
        <div class="fw-semibold">${p.name}</div>
        <div class="small text-white-50">${p.desc || ''}</div>
      </td>
      <td><span class="badge badge-soft">${p.category}</span></td>
      <td>${fmtCLP(p.price)}</td>
      <td>
        <span class="badge ${p.stock ? 'bg-success' : 'bg-secondary'}">
          ${p.stock ? 'En stock' : 'Sin stock'}
        </span>
      </td>
      <td>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-light btn-edit-product" data-id="${p.id}">
            <i class="bi bi-pencil"></i> Editar
          </button>
          <button class="btn btn-sm btn-outline-danger btn-del-product" data-id="${p.id}">
            <i class="bi bi-trash"></i> Eliminar
          </button>
        </div>
      </td>
    </tr>
  `;
}

function renderProducts() {
  const items = getProducts();
  tbodyProducts.innerHTML = items.map(rowProductHTML).join('') || `
    <tr><td colspan="6" class="text-center text-white-50 py-4">No hay productos</td></tr>
  `;
}

/* ------------------ render usuarios ------------------ */
const tbodyUsers = $('#tbodyUsers');

function rowUserHTML(u) {
  return `
    <tr>
      <td>${u.email}</td>
      <td><span class="badge ${u.role==='admin'?'bg-warning text-dark':'bg-info text-dark'}">${u.role}</span></td>
      <td>${u.name || '-'}</td>
      <td>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-light btn-edit-user" data-id="${u.id}">
            <i class="bi bi-pencil"></i> Editar
          </button>
          <button class="btn btn-sm btn-outline-danger btn-del-user" data-id="${u.id}">
            <i class="bi bi-trash"></i> Eliminar
          </button>
        </div>
      </td>
    </tr>
  `;
}

function renderUsers() {
  const users = getUsers();
  tbodyUsers.innerHTML = users.map(rowUserHTML).join('') || `
    <tr><td colspan="4" class="text-center text-white-50 py-4">No hay usuarios</td></tr>
  `;
}

/* ------------------ acciones productos ------------------ */
const modalProductEl = $('#modalProduct');
const modalProduct   = modalProductEl ? new bootstrap.Modal(modalProductEl) : null;
const formProduct    = $('#formProduct');
const modalProductTitle = $('#modalProductTitle');

$('#btnNewProduct')?.addEventListener('click', () => {
  formProduct.reset();
  formProduct.id.value = ''; // crear
  formProduct.stock.checked = true;
  modalProductTitle.textContent = 'Nuevo producto';
  modalProduct?.show();
});

tbodyProducts.addEventListener('click', (e) => {
  const btnEdit = e.target.closest('.btn-edit-product');
  const btnDel  = e.target.closest('.btn-del-product');
  if (btnEdit) {
    const id = btnEdit.dataset.id;
    const p = getProducts().find(x => x.id === id);
    if (!p) return;
    // cargar en form
    formProduct.id.value = p.id;
    formProduct.name.value = p.name;
    formProduct.category.value = p.category;
    formProduct.price.value = p.price;
    formProduct.img.value = p.img || '';
    formProduct.desc.value = p.desc || '';
    formProduct.stock.checked = !!p.stock;

    modalProductTitle.textContent = 'Editar producto';
    modalProduct?.show();
  }
  if (btnDel) {
    const id = btnDel.dataset.id;
    if (!confirm('¿Eliminar este producto?')) return;
    const items = getProducts().filter(x => x.id !== id);
    setProducts(items);
    renderProducts();
  }
});

formProduct?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(formProduct);
  const id = data.get('id');
  const obj = {
    id: id || genId('prd'),
    name: (data.get('name')||'').toString().trim(),
    category: (data.get('category')||'Arcade').toString(),
    price: Number(data.get('price')||0),
    img: (data.get('img')||'').toString().trim() || PLACEHOLDER_IMG,
    desc: (data.get('desc')||'').toString().trim(),
    stock: data.get('stock') ? true : false,
  };

  const items = getProducts();
  const idx = items.findIndex(x => x.id === obj.id);
  if (idx >= 0) items[idx] = obj; else items.push(obj);
  setProducts(items);
  renderProducts();
  modalProduct?.hide();
});

/* ------------------ acciones usuarios ------------------ */
const modalUserEl = $('#modalUser');
const modalUser   = modalUserEl ? new bootstrap.Modal(modalUserEl) : null;
const formUser    = $('#formUser');
const modalUserTitle = $('#modalUserTitle');

$('#btnNewUser')?.addEventListener('click', () => {
  formUser.reset();
  formUser.id.value = '';
  modalUserTitle.textContent = 'Nuevo usuario';
  modalUser?.show();
});

tbodyUsers.addEventListener('click', (e) => {
  const btnEdit = e.target.closest('.btn-edit-user');
  const btnDel  = e.target.closest('.btn-del-user');
  if (btnEdit) {
    const id = btnEdit.dataset.id;
    const u = getUsers().find(x => x.id === id);
    if (!u) return;
    // cargar en form
    formUser.id.value = u.id;
    formUser.email.value = u.email;
    formUser.role.value = u.role;
    formUser.name.value = u.name || '';
    modalUserTitle.textContent = 'Editar usuario';
    modalUser?.show();
  }
  if (btnDel) {
    const id = btnDel.dataset.id;
    if (!confirm('¿Eliminar este usuario?')) return;
    const items = getUsers().filter(x => x.id !== id);
    setUsers(items);
    renderUsers();
  }
});

formUser?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(formUser);
  const id = data.get('id');
  const obj = {
    id: id || genId('usr'),
    email: (data.get('email')||'').toString().trim(),
    role: (data.get('role')||'user').toString(),
    name: (data.get('name')||'').toString().trim(),
  };

  const items = getUsers();
  const idx = items.findIndex(x => x.id === obj.id);
  if (idx >= 0) items[idx] = obj; else items.push(obj);
  setUsers(items);
  renderUsers();
  modalUser?.hide();
});

/* ------------------ logout ------------------ */
$('#btnLogout')?.addEventListener('click', () => {
  clearSession();
  window.location.href = 'homePrincipal.html';
});

/* ------------------ init ------------------ */
renderProducts();
renderUsers();
