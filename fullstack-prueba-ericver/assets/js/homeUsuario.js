// assets/js/homeUsuario.js

import { getSession, clearSession } from './auth.js';

// --- Helpers ---
const lsGet = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const lsSet = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const cartKey = (email) => `cart:${email}`;

// --- Chequeo de sesión ---
const session = getSession();
if (!session?.email) window.location.href = './login.html';

// --- Catálogo base (con las URLs correctas de las imágenes del HTML) ---
const PRODUCTS = {
 arcade: [
  { 
    id:'arc-01', 
    name:'Arcade Stick Pro', 
    category:'Arcade', 
    sku:'ARC-01', 
    desc:'Palanca estilo torneo para competencias profesionales', 
    price:49990, 
    img:'https://www.snk-corp.co.jp/us/neogeoarcadestickpro/img/main/body.png', 
    stock:true, 
    details:['Base antideslizante','Cable 2m','Compatibilidad PC/Consolas'] 
  },
  { 
    id:'arc-02', 
    name:'Pad Retro', 
    category:'Arcade', 
    sku:'ARC-02', 
    desc:'Control inalámbrico con diseño retro', 
    price:24990, 
    img:'https://media.falabella.com/falabellaCL/137087304_01/w=800,h=800,fit=pad', 
    stock:true, 
    details:['Bluetooth 5.0','Batería 20h','Vibración dual'] 
  },
  { 
    id:'arc-03', 
    name:'Mini Consola 8-bit', 
    category:'Arcade', 
    sku:'ARC-03', 
    desc:'Consola retro con 100 juegos clásicos incluidos', 
    price:39990, 
    img:'https://digitek.cl/cdn/shop/files/New-Wireless-Game-Console-Y3-Game-Console-Support-HD-TV-out-Built-in-818-Classic-Retro-Emx-041.webp?v=1722532507&width=1214', 
    stock:true, 
    details:['Salida HDMI','2 mandos incluidos','Modo CRT'] 
  },
  { 
    id:'arc-04', 
    name:'Kit Botones LED', 
    category:'Arcade', 
    sku:'ARC-04', 
    desc:'Kit de botones arcade con iluminación RGB', 
    price:12990, 
    img:'https://http2.mlstatic.com/D_NQ_NP_742986-MLC87024874440_072025-O.webp', 
    stock:true, 
    details:['8 botones + 1 stick','LED addressable','Incluye cables'] 
  },
  { 
    id:'arc-05', 
    name:'Raspi Retro Case', 
    category:'Arcade', 
    sku:'ARC-05', 
    desc:'Carcasa temática para Raspberry Pi', 
    price:15990, 
    img:'https://www.canakit.com/Media/700/2525.jpg', 
    stock:true, 
    details:['ABS de alta calidad','Disipador','Ventilador 30mm'] 
  },
  { 
    id:'arc-06', 
    name:'MicroSD 128GB', 
    category:'Arcade', 
    sku:'ARC-06', 
    desc:'Tarjeta MicroSD precargada con juegos', 
    price:19990, 
    img:'https://factorytech.cl/cdn/shop/files/MemoriaMicroSD128GB100MB_sKingston1.png?v=1732718070', 
    stock:true, 
    details:['Clase A2','Incluye sistema','Actualizaciones OTA'] 
  },
  { 
    id:'arc-07', 
    name:'Volante Arcade', 
    category:'Arcade', 
    sku:'ARC-07', 
    desc:'Volante profesional con pedales incluidos', 
    price:54990, 
    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWT7wH6_l0pTGjDth4LJr_e0DwrxgGMlO9UQ&s', 
    stock:false, 
    details:['Ajuste 900°','Levas metálicas','Fijación robusta'] 
  },
  { 
    id:'arc-08', 
    name:'Headset Retro', 
    category:'Arcade', 
    sku:'ARC-08', 
    desc:'Auriculares gaming con sonido envolvente', 
    price:21990, 
    img:'https://musicjungle.cl/wp-content/uploads/2022/02/Audifonos-inalambricos-GPO-Retro-BT.jpg', 
    stock:true, 
    details:['Drivers 50mm','Micrófono desmontable','Almohadillas memory foam'] 
  },
 ],
 manga: [
  { 
    id:'mng-01', 
    name:'Manga Vol. 1', 
    category:'Manga', 
    sku:'MNG-01', 
    desc:'Primer volumen de la serie - Edición especial', 
    price: 9990, 
    img:'https://images.cdn3.buscalibre.com/fit-in/360x360/70/03/700308491cf10dca4464648a1e28f262.jpg', 
    stock:true, 
    details:['Sobrecubierta','Páginas a color','Traducción oficial'] 
  },
  { 
    id:'mng-02', 
    name:'Manga Vol. 2', 
    category:'Manga', 
    sku:'MNG-02', 
    desc:'Segundo volumen con portada alternativa', 
    price:10990, 
    img:'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781421597683/splatoon-vol-2-9781421597683_hr.jpg', 
    stock:true, 
    details:['Edición limitada','Material premium','Marcador incluido'] 
  },
  { 
    id:'mng-03', 
    name:'Manga Vol. 3', 
    category:'Manga', 
    sku:'MNG-03', 
    desc:'Tercer volumen - La saga continúa', 
    price:10990, 
    img:'https://m.media-amazon.com/images/I/81LhIRZO7kL._UF1000,1000_QL80_.jpg', 
    stock:true, 
    details:['Extras del autor','Galería de arte','Notas de traducción'] 
  },
  { 
    id:'mng-04', 
    name:'Artbook Shonen', 
    category:'Manga', 
    sku:'MNG-04', 
    desc:'Libro de arte con ilustraciones a color', 
    price:17990, 
    img:'https://pictures.abebooks.com/isbn/9788484494003-es.jpg', 
    stock:true, 
    details:['200 páginas','Papel couché','Tapa dura'] 
  },
  { 
    id:'mng-05', 
    name:'Light Novel #1', 
    category:'Manga', 
    sku:'MNG-05', 
    desc:'Primera novela ligera - Edición de bolsillo', 
    price: 7990, 
    img:'https://image.cdn1.buscalibre.com/5b5a3fcc1dc861c0488b4567.RS500x500.jpg', 
    stock:true, 
    details:['Portadilla con firma','Glosario','Apéndices'] 
  },
  { 
    id:'mng-06', 
    name:'Box Set 1–5', 
    category:'Manga', 
    sku:'MNG-06', 
    desc:'Set completo en estuche rígido', 
    price:49990, 
    img:'https://images-cdn.ubuy.gt/661f94f85544ab763d7ead11-ouran-high-school-host-club-complete-box.jpg', 
    stock:true, 
    details:['Incluye pósters','Postales','Caja coleccionable'] 
  },
  { 
    id:'mng-07', 
    name:'Manga Deluxe', 
    category:'Manga', 
    sku:'MNG-07', 
    desc:'Edición deluxe con tapa dura', 
    price:18990, 
    img:'https://http2.mlstatic.com/D_NQ_NP_974003-MLM44999000162_022021-O-uzumaki-por-junji-ito-edicion-lujo-mes-sin-interes-manga.webp', 
    stock:false, 
    details:['Cinta de lectura','Cubiertas reforzadas','Impresión HQ'] 
  },
  { 
    id:'mng-08', 
    name:'Guía Oficial', 
    category:'Manga', 
    sku:'MNG-08', 
    desc:'Guía oficial con datos y arte conceptual', 
    price:12990, 
    img:'https://images-na.ssl-images-amazon.com/images/I/911wtztSpUL._AC_UL600_SR600,600_.jpg', 
    stock:true, 
    details:['Line up de personajes','Mapas','Entrevistas'] 
  },
 ]
};

const PRODUCT_INDEX = [...PRODUCTS.arcade, ...PRODUCTS.manga]
 .reduce((acc, p) => (acc[p.id] = p, acc), {});

// --- Badge del carrito ---
const badgeCart = document.getElementById('badgeCart');
function updateCartBadge(){
 const cart = lsGet(cartKey(session.email), []);
 const qty = cart.reduce((n, it) => n + (Number(it.qty)||0), 0);
 if (badgeCart) badgeCart.textContent = qty;
}
updateCartBadge();

// --- Logout ---
document.getElementById('btnLogout')?.addEventListener('click', () => {
 clearSession();
 window.location.href = './'; // index.html
});

// --- Evitar navegación de href="#" en "Ver producto" ---
document.addEventListener('click', (e) => {
 const a = e.target.closest('a.btn-ver-producto');
 if (!a) return;
 e.preventDefault();
});

// --- Modal & carrito ---
const modalEl   = document.getElementById('modalProducto');
const modalTitulo = document.getElementById('modalProductoTitulo');
const modalImg   = document.getElementById('modalProductoImg');
const modalDesc  = document.getElementById('modalProductoDesc');
const modalPrecio = document.getElementById('modalProductoPrecio');
const modalQty   = document.getElementById('modalProductoQty');
const modalCategoria= document.getElementById('modalProductoCategoria');
const modalSKU   = document.getElementById('modalProductoSKU');
const modalStock  = document.getElementById('modalProductoStock');
const modalDetalles = document.getElementById('modalProductoDetalles');
const btnAgregar  = document.getElementById('btnAgregarCarrito');

let currentProduct = null;

modalEl?.addEventListener('show.bs.modal', (ev) => {
 const triggerBtn = ev.relatedTarget;
 const id = triggerBtn?.dataset?.id;
 const p = PRODUCT_INDEX[id];
 if (!p) return;

 currentProduct = p;

 modalTitulo.textContent = p.name;
 modalDesc.textContent  = p.desc;
 modalImg.src       = p.img;
 modalImg.alt       = p.name; // Agregar alt para accesibilidad
 modalPrecio.textContent = p.price.toLocaleString('es-CL', { style:'currency', currency:'CLP' });
 modalCategoria.textContent= p.category;
 modalSKU.textContent   = p.sku;
 modalStock.textContent  = p.stock ? 'En stock' : 'Sin stock';
 modalStock.classList.toggle('bg-success', !!p.stock);
 modalStock.classList.toggle('bg-secondary', !p.stock);
 modalQty.value = 1;
 modalDetalles.innerHTML = (p.details || []).map(li => `<li>${li}</li>`).join('');

 // Debug: verificar que la imagen se está asignando correctamente
 console.log('Producto seleccionado:', p.name);
 console.log('URL de imagen:', p.img);
});

btnAgregar?.addEventListener('click', () => {
 if (!session?.email) { window.location.href = './login.html'; return; }
 if (!currentProduct) { alert('Selecciona un producto nuevamente.'); return; }

 const qty = Math.max(1, Number(modalQty.value || 1));
 const key = cartKey(session.email);
 const cart = lsGet(key, []);
 const idx = cart.findIndex(i => i.productId === currentProduct.id);

 if (idx >= 0) cart[idx].qty += qty;
 else cart.push({
  productId: currentProduct.id,
  name: currentProduct.name,
  price: currentProduct.price,
  img: currentProduct.img,
  qty
 });

 lsSet(key, cart);
 updateCartBadge();

 alert('Producto agregado al carrito');
 const bsModal = bootstrap.Modal.getInstance(modalEl);
 bsModal?.hide();
});