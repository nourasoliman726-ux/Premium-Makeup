
const PRODS = [
  {
    id: 1,
    name: "Velvet Matte Lipstick",
    price: 24.99,
    cat: "lipstick",
    img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&q=80",
    badge: "Bestseller",
    rating: 4.8,
    reviews: 246,
    desc: "Our signature velvet matte formula delivers long-lasting, rich color with a comfortable, non-drying finish. Available in 18 stunning shades.",
    shades: ["#C0392B", "#8B1A1A", "#E74C3C", "#F1948A"],
  },
  {
    id: 2,
    name: "Midnight Glitter Liner",
    price: 19.99,
    cat: "eyeshadow",
    img: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=500&q=80",
    badge: "",
    rating: 4.3,
    reviews: 112,
    desc: "Precision glitter liner for dazzling accent lines and graphic eye looks.",
    shades: ["#212F3D", "#4A235A", "#1B4F72", "#B7950B"],
  },
  {
    id: 3,
    name: "Silk Skin Foundation",
    price: 42.99,
    cat: "foundation",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80",
    badge: "",
    rating: 4.9,
    reviews: 512,
    desc: "Medium-to-full coverage with a natural satin finish. Lightweight formula blends seamlessly for a second-skin effect. SPF 15 included.",
    shades: ["#F5DEB3", "#DEB887", "#D2691E", "#A0522D"],
  },
  {
    id: 4,
    name: "Luminous BB Cream",
    price: 34.99,
    cat: "foundation",
    img: "https://images.unsplash.com/photo-1557205465-f3762edea6d3?w=500&q=80",
    badge: "Popular",
    rating: 4.7,
    reviews: 178,
    desc: "5-in-1 BB cream that moisturizes, primes, conceals, corrects, and protects with SPF 30. Effortless everyday glow.",
    shades: ["#FAE5C9", "#E8C99A", "#D4A574"],
  },
  {
    id: 5,
    name: "Galaxy Eye Palette",
    price: 38.99,
    cat: "eyeshadow",
    img: "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=500&q=80",
    badge: "Hot",
    rating: 4.8,
    reviews: 301,
    desc: "12 highly-pigmented shades from matte to glitter for endless eye looks. Ultra-blendable formula inspired by the cosmos.",
    shades: ["#2C3E50", "#8E44AD", "#1A5276", "#E8DAEF"],
  },
  {
    id: 6,
    name: "Nude Shimmer Palette",
    price: 32.99,
    cat: "eyeshadow",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&q=80",
    badge: "",
    rating: 4.5,
    reviews: 95,
    desc: "A curated collection of warm nude and bronze shades. Perfect for everyday wear or a subtle evening look.",
    shades: ["#F5CBA7", "#D4A574", "#B8860B", "#8B6914"],
  },
  {
    id: 7,
    name: "Hydra Glow Serum",
    price: 56.99,
    cat: "skincare",
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80",
    badge: "Premium",
    rating: 4.9,
    reviews: 437,
    desc: "Advanced hydration serum with hyaluronic acid and vitamin C complex. Visibly reduces fine lines and gives enviable radiance.",
    shades: [],
  },
  {
    id: 8,
    name: "Rose Water Toner",
    price: 28.99,
    cat: "skincare",
    img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&q=80",
    badge: "",
    rating: 4.6,
    reviews: 112,
    desc: "Pure Bulgarian rose water mist that balances skin pH, tightens pores, and preps skin for the next step.",
    shades: [],
  },
   {
    id: 9,
    name: "Rose Gold Eye Palette",
    price: 41.99,
    cat: "eyeshadow",
    img: "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500&q=80",
    badge: "Bestseller",
    rating: 4.8,
    reviews: 356,
    desc: "9 rose gold and champagne shades with buttery smooth texture. Ultra pigmented.",
    shades: ["#E8ADAA", "#D4A574", "#B7950B", "#F5CBA7"],
  },
  {
    id: 10,
    name: "Matte Perfection Powder",
    price: 36.99,
    cat: "foundation",
    img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&q=80",
    badge: "New",
    rating: 4.7,
    reviews: 143,
    desc: "Ultra-fine setting powder that controls shine for up to 12 hours. Translucent formula works with any foundation.",
    shades: [],
  },
  {
    id: 11,
    name: "Smokey Eye Kit",
    price: 44.99,
    cat: "eyeshadow",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80",
    badge: "",
    rating: 4.6,
    reviews: 89,
    desc: "Everything you need for a perfect smokey eye. Includes primer, 6 shadow shades, black liner, and a mini mascara.",
    shades: ["#1C1C1C", "#4A4A4A", "#808080", "#C0C0C0"],
  },
   {
    id: 12,
    name: "Green Tea Essence",
    price: 33.99,
    cat: "skincare",
    img: "https://images.unsplash.com/photo-1617897903246-719242758050?w=500&q=80",
    badge: "",
    rating: 4.6,
    reviews: 201,
    desc: "Antioxidant-rich green tea essence that soothes redness and protects against pollution.",
    shades: [],
  },

  {
    id: 13,
    name: "Plum Berry Lip Tint",
    price: 16.99,
    cat: "lipstick",
    img: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500&q=80",
    badge: "",
    rating: 4.3,
    reviews: 42,
    desc: "Buildable water-based lip tint for a natural just-bitten flush. Lightweight and comfortable for all-day wear.",
    shades: ["#7D3C98", "#6C3483", "#A569BD"],
  },
  {
    id: 14,
    name: "Flawless Concealer",
    price: 26.99,
    cat: "foundation",
    img: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=500&q=80",
    badge: "",
    rating: 4.5,
    reviews: 231,
    desc: "Full-coverage concealer brightening under-eyes and covering blemishes. Crease-resistant formula lasts 24 hours.",
    shades: ["#F5E6D0", "#E8C99A", "#DBA87A", "#C4956A"],
  },
  {
    id: 15,
    name: "Sunset Blush Palette",
    price: 29.99,
    cat: "eyeshadow",
    img: "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500&q=80",
    badge: "Hot",
    rating: 4.7,
    reviews: 195,
    desc: "Warm coral, peach, and golden shades mimicking a stunning sunset. Use on eyes, cheeks, or lips.",
    shades: ["#FF7043", "#FFAB76", "#FDD835", "#E91E63"],
  },
  {
    id: 16,
    name: "Retinol Night Cream",
    price: 62.99,
    cat: "skincare",
    img: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&q=80",
    badge: "Premium",
    rating: 4.9,
    reviews: 614,
    desc: "Advanced anti-aging night cream with encapsulated retinol, peptides, and shea butter for visibly firmer skin.",
    shades: [],
  },
];

const BADGE_COLORS = {Bestseller:'#B76E79',New:'#10b981',Hot:'#ef4444',Popular:'#DE6B8A',Premium:'#d97706'};


let slide = 0, slideTimer;
let curCat = 'all';
let cart = JSON.parse(localStorage.getItem('gb_cart')) || [];
let wish = JSON.parse(localStorage.getItem('gb_wish')) || [];
let promoOn = false;
let mdlId = null, mdlQtyV = 1;


window.addEventListener('load', () => {
  const bar = document.getElementById('loadBar');
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 16 + 5;
    if (p > 100) p = 100;
    bar.style.width = p + '%';
    if (p >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        const ldr = document.getElementById('loader');
        ldr.style.opacity = '0';
        setTimeout(() => { ldr.style.display = 'none'; showApp(); }, 700);
      }, 350);
    }
  }, 100);
});

function showApp() {
  if (sessionStorage.getItem('gb_in')) {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainApp').classList.remove('hidden');
    initApp();
  } else {
    document.getElementById('loginPage').classList.add('active');
  }
}

document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pwd = document.getElementById('loginPwd').value;
  if (!email || !pwd) return;
  const txt = document.getElementById('loginBtnTxt');
  txt.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right:6px;"></i>Signing in...';
  e.target.querySelector('button').disabled = true;
  setTimeout(() => {
    sessionStorage.setItem('gb_in', '1');
    const lp = document.getElementById('loginPage');
    lp.style.transition = 'opacity .5s ease'; lp.style.opacity = '0';
    setTimeout(() => {
      lp.style.display = 'none';
      const app = document.getElementById('mainApp');
      app.classList.remove('hidden'); app.style.opacity = '0'; app.style.transition = 'opacity .5s ease';
      setTimeout(() => { app.style.opacity = '1'; initApp(); toast('Welcome to GlowBeauty! ✨', 'ok'); }, 50);
    }, 500);
  }, 1200);
});

function togglePwd() {
  const i = document.getElementById('loginPwd');
  const ic = document.getElementById('eyeIc');
  i.type = i.type === 'password' ? 'text' : 'password';
  ic.className = i.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
}

function doLogout() {
  sessionStorage.removeItem('gb_in');
  const app = document.getElementById('mainApp');
  app.style.transition = 'opacity .4s ease'; app.style.opacity = '0';
  setTimeout(() => {
    app.classList.add('hidden'); app.style.opacity = '1';
    const lp = document.getElementById('loginPage');
    lp.style.display = 'block'; lp.style.opacity = '0'; lp.style.transition = 'opacity .4s ease';
    document.getElementById('loginForm').reset();
    document.getElementById('loginBtnTxt').textContent = 'Sign In';
    setTimeout(() => { lp.style.opacity = '1'; }, 50);
  }, 400);
}

function initApp() {
  initNavResponsive();
  updateBadges();
  renderFeatured();
  filterProds();
  startSlider();
  initScrollReveal();
  initNavScroll();
  updateFilterBtns();
  initRipple();
}

function initNavResponsive() {
  const dn = document.getElementById('desktopNav');
  const mn = document.getElementById('mobileNav');
  function check() {
    if (window.innerWidth >= 768) {
      dn.style.display = 'flex';
      mn.style.display = 'none';
    } else {
      dn.style.display = 'none';
      mn.style.display = 'flex';
    }
  }
  check();
  window.addEventListener('resize', check);

  function grids() {
    const cols = window.innerWidth >= 1024 ? 'repeat(4,1fr)' : window.innerWidth >= 640 ? 'repeat(3,1fr)' : 'repeat(2,1fr)';
    const fp = document.getElementById('featProds');
    const pg = document.getElementById('prodsGrid');
    const wg = document.getElementById('wishGrid');
    if(fp) fp.style.gridTemplateColumns = cols;
    if(pg) pg.style.gridTemplateColumns = cols;
    if(wg) wg.style.gridTemplateColumns = cols;

    const fb = document.getElementById('featBar');
    if(fb) fb.style.gridTemplateColumns = window.innerWidth >= 640 ? 'repeat(4,1fr)' : 'repeat(2,1fr)';


    const fg = document.getElementById('footerGrid');
    if(fg) fg.style.gridTemplateColumns = window.innerWidth >= 640 ? 'repeat(4,1fr)' : '1fr 1fr';

    const sg = document.getElementById('statsGrid');
    if(sg) sg.style.gridTemplateColumns = window.innerWidth >= 640 ? 'repeat(4,1fr)' : 'repeat(2,1fr)';

    const cg = document.getElementById('catGrid');
    if(cg) cg.style.gridTemplateColumns = window.innerWidth >= 640 ? 'repeat(4,1fr)' : 'repeat(2,1fr)';

    const mg = document.getElementById('modalGrid');
    if(mg) mg.style.gridTemplateColumns = window.innerWidth >= 560 ? '1fr 1fr' : '1fr';
    const mic = document.getElementById('modalImgCol');
    if(mic) mic.style.display = window.innerWidth >= 560 ? 'block' : 'none';
  }
  grids();
  window.addEventListener('resize', grids);
}

function openMenu() {
  document.getElementById('mobileMenu').classList.add('open');
  document.getElementById('menuOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('menuOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

function initNavScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

function goto(pg) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pg + 'Page').classList.add('active');
  document.querySelectorAll('[data-nav]').forEach(l => l.classList.remove('is-active'));
  document.querySelectorAll(`[data-nav="${pg}"]`).forEach(l => l.classList.add('is-active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (pg === 'cart') renderCart();
  if (pg === 'wishlist') renderWish();
  if (pg === 'products') filterProds();
  if (pg === 'home') startSlider();
  setTimeout(initScrollReveal, 150);
  return false;
}


function startSlider() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
}
function showSlide(i) {
  document.querySelectorAll('.hero-slide').forEach((s, idx) => {
    s.className = 'hero-slide ' + (idx === i ? 'active' : 'inactive');
  });
  document.querySelectorAll('.slider-dot').forEach((d, idx) => {
    d.className = 'slider-dot' + (idx === i ? ' active' : '');
  });
  slide = i;
}
function nextSlide() { showSlide((slide + 1) % 3); }
function prevSlide() { showSlide((slide - 1 + 3) % 3); }
function gotoSlide(i) { showSlide(i); startSlider(); }

function starsHTML(r) {
  let s = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(r)) s += '<i class="fas fa-star" style="color:#f59e0b;font-size:10px;"></i>';
    else if (i === Math.ceil(r) && r % 1 >= 0.5) s += '<i class="fas fa-star-half-alt" style="color:#f59e0b;font-size:10px;"></i>';
    else s += '<i class="far fa-star" style="color:#e5e7eb;font-size:10px;"></i>';
  }
  return s;
}

function card(p, delay = 0) {
  const wished = wish.includes(p.id);
  return `
  <div class="prod-card sr from-up" style="transition-delay:${delay}s;" onclick="openModal(${p.id})">
    <div style="position:relative;aspect-ratio:1;overflow:hidden;background:var(--pink);">
      <img src="${p.img}" alt="${p.name}" class="prod-img" style="width:100%;height:100%;object-fit:cover;" loading="lazy" onerror="this.src='https://placehold.co/400x400/FDE8EF/B76E79?text=Product'">
      ${p.badge?`<span style="position:absolute;top:10px;left:10px;padding:4px 10px;border-radius:999px;color:white;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;background:${BADGE_COLORS[p.badge]||'#B76E79'};box-shadow:0 2px 6px rgba(0,0,0,.15);">${p.badge}</span>`:''}
      <button class="wish-btn ${wished?'active':''}" onclick="event.stopPropagation();toggleWish(${p.id},this)">
        <i class="${wished?'fas':'far'} fa-heart"></i>
      </button>
      <div class="card-ov">
        <button onclick="event.stopPropagation();addToCart(${p.id})" style="padding:9px 20px;border-radius:999px;background:rgba(255,255,255,.95);color:var(--rg);font-size:12px;font-weight:600;border:none;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.15);transition:transform .2s;" onmouseover="this.style.transform='scale(1.06)'" onmouseout="this.style.transform='scale(1)'">
          <i class="fas fa-shopping-bag" style="margin-right:6px;"></i>Add to Cart
        </button>
      </div>
    </div>
    <div style="padding:14px 14px 16px;">
      <div style="display:flex;align-items:center;gap:3px;margin-bottom:5px;">${starsHTML(p.rating)}<span style="font-size:10px;color:#bbb;margin-left:4px;">(${p.reviews})</span></div>
      <h3 style="font-size:13px;font-weight:500;color:#2d1f1f;line-height:1.35;margin-bottom:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${p.name}</h3>
      <p style="font-size:11px;color:#c4b0ae;text-transform:capitalize;margin-bottom:10px;">${p.cat}</p>
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span class="price-tag font-display" style="font-size:1.2rem;font-weight:600;color:var(--rg);">$${p.price.toFixed(2)}</span>
        <button onclick="event.stopPropagation();addToCart(${p.id})" class="grad-btn" style="width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;border:none;cursor:pointer;font-size:13px;box-shadow:0 4px 12px rgba(183,110,121,.35);">
          <i class="fas fa-plus"></i>
        </button>
      </div>
    </div>
  </div>`;
}

function renderFeatured() {
  const el = document.getElementById('featProds');
  if (!el) return;
  el.innerHTML = PRODS.slice(0, 8).map((p, i) => card(p, i * .07)).join('');
  setTimeout(initScrollReveal, 100);
}

function filterProds() {
  const q = (document.getElementById('searchIn')?.value || '').toLowerCase();
  const pr = document.getElementById('priceF')?.value || 'all';
  const srt = document.getElementById('sortF')?.value || '';
  const clrBtn = document.getElementById('srClearBtn');
  if (clrBtn) clrBtn.style.display = q ? 'block' : 'none';

  let res = PRODS.filter(p => {
    const mc = curCat === 'all' || p.cat === curCat;
    const ms = p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q);
    let mp = true;
    if (pr === '0-25') mp = p.price < 25;
    else if (pr === '25-50') mp = p.price >= 25 && p.price <= 50;
    else if (pr === '50+') mp = p.price > 50;
    return mc && ms && mp;
  });

  if (srt === 'price-asc') res.sort((a,b) => a.price - b.price);
  else if (srt === 'price-desc') res.sort((a,b) => b.price - a.price);
  else if (srt === 'rating') res.sort((a,b) => b.rating - a.rating);
  else if (srt === 'name') res.sort((a,b) => a.name.localeCompare(b.name));

  const grid = document.getElementById('prodsGrid');
  const noR = document.getElementById('noRes');
  const cnt = document.getElementById('prodCount');
  if (!grid) return;

  if (!res.length) {
    grid.innerHTML = ''; noR.style.display = 'block';
    if (cnt) cnt.textContent = 'No products found';
  } else {
    noR.style.display = 'none';
    grid.innerHTML = res.map((p, i) => card(p, i * .04)).join('');
    if (cnt) cnt.textContent = `Showing ${res.length} product${res.length !== 1 ? 's' : ''}`;
    setTimeout(initScrollReveal, 100);
  }
}

function setCat(c) {
  curCat = c; updateFilterBtns(); filterProds();
}
function updateFilterBtns() {
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.cat === curCat);
  });
}
function filterCat(c) { curCat = c; goto('products'); updateFilterBtns(); filterProds(); }
function clearSearch() {
  document.getElementById('searchIn').value = '';
  filterProds();
}
function resetFilters() {
  curCat = 'all'; updateFilterBtns();
  document.getElementById('searchIn').value = '';
  document.getElementById('priceF').value = 'all';
  document.getElementById('sortF').value = '';
  filterProds();
}

function toggleWish(id, btn) {
  const on = wish.includes(id);
  if (on) {
    wish = wish.filter(x => x !== id);
    btn.classList.remove('active');
    btn.querySelector('i').className = 'far fa-heart';
    toast('Removed from wishlist', 'info');
  } else {
    wish.push(id);
    btn.classList.add('active');
    btn.querySelector('i').className = 'fas fa-heart';
    btn.style.animation = 'heartPop .4s ease-out';
    setTimeout(() => btn.style.animation = '', 400);
    toast('Added to wishlist! ♡', 'ok');
  }
  localStorage.setItem('gb_wish', JSON.stringify(wish));
  updateBadges();
}

function renderWish() {
  const grid = document.getElementById('wishGrid');
  const empty = document.getElementById('emptyWish');
  if (!grid) return;
  if (!wish.length) {
    grid.innerHTML = ''; empty.style.display = 'block'; return;
  }
  empty.style.display = 'none';
  const items = PRODS.filter(p => wish.includes(p.id));
  grid.innerHTML = items.map((p, i) => card(p, i * .07)).join('');
  setTimeout(initScrollReveal, 100);
}

function addToCart(id) {
  const p = PRODS.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(i => i.id === id);
  if (ex) ex.qty++;
  else cart.push({ id:p.id, name:p.name, price:p.price, cat:p.cat, img:p.img, qty:1 });
  saveCart(); updateBadges();
  toast(`${p.name} added to cart!`, 'ok');
  ['cartBadge','cartBadgeMob'].forEach(bid => {
    const el = document.getElementById(bid)
    if (el) { el.style.animation = 'scaleBounce .4s ease-out'; setTimeout(() => el.style.animation = '', 400); }
  });
}

function saveCart() { localStorage.setItem('gb_cart', JSON.stringify(cart)); }

function rmFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateBadges(); renderCart();
  toast('Item removed', 'info')
}

function changeQty(id, d) {
  const it = cart.find(i => i.id === id);
  if (!it) return;
  it.qty += d;
  if (it.qty <= 0) { rmFromCart(id); return; }
  saveCart(); updateBadges(); renderCart();
}

function updateBadges() {
  const cc = cart.reduce((s, i) => s + i.qty, 0);
  const wc = wish.length;
  ['cartBadge','cartBadgeMob'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = cc; el.style.display = cc ? 'flex' : 'none';
  });
  ['wishBadge','wishBadgeMob'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = wc; el.style.display = wc ? 'flex' : 'none';
  });
}

function renderCart() {
  const items = document.getElementById('cartItems');
  const empty = document.getElementById('emptyCart');
  const summ  = document.getElementById('cartSummary');
  if (!items) return;

  if (!cart.length) {
    items.innerHTML = ''; empty.style.display = 'block'; summ.style.display = 'none'; return;
  }
  empty.style.display = 'none'; summ.style.display = 'block';

  items.innerHTML = cart.map((it, i) => `
  <div class="glass" style="border-radius:18px;padding:16px;display:flex;align-items:center;gap:14px;cursor:pointer;transition:box-shadow .3s;box-shadow:0 4px 16px rgba(183,110,121,.07);animation:fadeInUp .4s var(--ease) ${i*.07}s both;" onclick="openModal(${it.id})">
    <div style="width:80px;height:80px;border-radius:14px;overflow:hidden;flex-shrink:0;background:var(--pink);">
      <img src="${it.img}" alt="${it.name}" style="width:100%;height:100%;object-fit:cover;">
    </div>
    <div style="flex:1;min-width:0;">
      <h4 style="font-size:13.5px;font-weight:500;color:#2d1f1f;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${it.name}</h4>
      <p style="font-size:11px;color:#c4b0ae;text-transform:capitalize;margin-top:2px;">${it.cat}</p>
      <p class="font-display" style="font-size:1.1rem;font-weight:600;color:var(--rg);margin-top:4px;">$${it.price.toFixed(2)}</p>
    </div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:10px;" onclick="event.stopPropagation()">
      <div style="display:flex;align-items:center;gap:8px;">
        <button class="qty-btn" onclick="changeQty(${it.id},-1)"><i class="fas fa-minus" style="font-size:10px;"></i></button>
        <span style="font-size:14px;font-weight:600;min-width:20px;text-align:center;">${it.qty}</span>
        <button class="qty-btn" onclick="changeQty(${it.id},1)"><i class="fas fa-plus" style="font-size:10px;"></i></button>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
        <span style="font-size:13px;font-weight:600;color:#2d1f1f;">$${(it.price*it.qty).toFixed(2)}</span>
        <button onclick="rmFromCart(${it.id})" style="background:none;border:none;cursor:pointer;color:#f87171;font-size:11px;transition:color .2s;" onmouseover="this.style.color='#ef4444'" onmouseout="this.style.color='#f87171'">
          <i class="fas fa-trash-alt" style="margin-right:3px;font-size:10px;"></i>Remove
        </button>
      </div>
    </div>
  </div>`).join('');

  calcSummary();
}

function calcSummary() {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = promoOn ? sub * .3 : 0;
  const ship = (sub - disc) > 50 ? 0 : 5.99;
  const tax  = (sub - disc) * .08;
  const tot  = sub - disc + ship + tax;

  document.getElementById('sumSub').textContent  = `$${sub.toFixed(2)}`;
  document.getElementById('sumShip').textContent  = ship === 0 ? 'Free' : `$${ship.toFixed(2)}`;
  document.getElementById('sumShip').style.color  = ship === 0 ? '#16a34a' : 'var(--text2)';
  document.getElementById('sumTax').textContent   = `$${tax.toFixed(2)}`;
  document.getElementById('sumTotal').textContent  = `$${tot.toFixed(2)}`;
  const dr = document.getElementById('discRow');
  if (promoOn) {
    dr.style.display = 'flex';
    document.getElementById('discAmt').textContent = `-$${disc.toFixed(2)}`;
  } else {
    dr.style.display = 'none';
  }
}

function applyPromo() {
  const code = (document.getElementById('promoIn').value || '').trim().toUpperCase();
  if (code === 'GLOW30') {
    promoOn = true;
    document.getElementById('promoInput').style.display = 'none';
    document.getElementById('promoSuccess').style.display = 'flex';
    calcSummary(); toast('30% discount applied! 🎉', 'ok');
  } else {
    toast('Invalid promo code', 'err');
  }
}

function removePromo() {
  promoOn = false;
  document.getElementById('promoIn').value = '';
  document.getElementById('promoInput').style.display = 'flex';
  document.getElementById('promoSuccess').style.display = 'none';
  calcSummary();
}

function clearCart() {
  if (!confirm('Clear your entire cart?')) return;
  cart = []; promoOn = false;
  saveCart(); updateBadges(); renderCart();
  toast('Cart cleared', 'info');
}

function doCheckout() {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = promoOn ? sub * .3 : 0;
  const total = ((sub - disc) * 1.08).toFixed(2);
  toast(`Order placed! Total: $${total} 🎉`, 'ok');
  cart = []; promoOn = false; saveCart(); updateBadges();
  setTimeout(renderCart, 600);
}

function openModal(id) {
  const p = PRODS.find(x => x.id === id);
  if (!p) return;
  mdlId = id; mdlQtyV = 1;
  document.getElementById('modalImg').src = p.img;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalCat').textContent = p.cat;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalPrice').textContent = `$${p.price.toFixed(2)}`;
  document.getElementById('mdlQtyVal').textContent = '1';
 
  const mb = document.getElementById('modalBadge');
  if (p.badge) { mb.textContent = p.badge; mb.style.background = BADGE_COLORS[p.badge] || '#B76E79'; mb.style.display = 'block'; }

  document.getElementById('modalStars').innerHTML = `${starsHTML(p.rating)}<span style="font-size:12px;color:#bbb;margin-left:6px;">${p.rating} · ${p.reviews} reviews</span>`;

  const sh = document.getElementById('modalShades');
  if (p.shades.length) {
    sh.innerHTML = `<p style="font-size:11px;color:#bbb;text-transform:uppercase;letter-spacing:.12em;margin-bottom:8px;">Shades</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      ${p.shades.map(c=>`<button onclick="this.parentElement.querySelectorAll('button').forEach(b=>b.style.outline='none');this.style.outline='3px solid var(--rg)';this.style.outlineOffset='2px'" style="width:28px;height:28px;border-radius:50%;background:${c};border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,.18);cursor:pointer;transition:transform .2s;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'"></button>`).join('')}
    </div>`;
  } else sh.innerHTML = '';

  const wb = document.getElementById('modalWishBtn');
  const isW = wish.includes(id);
  wb.classList.toggle('active', isW);
  wb.querySelector('i').className = isW ? 'fas fa-heart' : 'far fa-heart';

  document.getElementById('prodModal').classList.add('open');
  document.body.classList.add('modal-lock');
}

function closeModal() {
  document.getElementById('prodModal').classList.remove('open');
  document.body.classList.remove('modal-lock');
  mdlId = null;
}
function modalBg(e) { if (e.target === document.getElementById('prodModal')) closeModal(); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function mdlQty(d) {
  mdlQtyV = Math.max(1, mdlQtyV + d);
  document.getElementById('mdlQtyVal').textContent = mdlQtyV;
}

function addFromModal() {
  if (!mdlId) return;
  for (let i = 0; i < mdlQtyV; i++) addToCart(mdlId);
  closeModal();
}

function toggleModalWish() {
  if (!mdlId) return;
  const wb = document.getElementById('modalWishBtn');
  toggleWishById(mdlId, wb);
}

function toggleWishById(id, btn) {
  const on = wish.includes(id);
  if (on) {
    wish = wish.filter(x => x !== id);
    btn.classList.remove('active');
    btn.querySelector('i').className = 'far fa-heart';
    toast('Removed from wishlist', 'info');
  } else {
    wish.push(id);
    btn.classList.add('active');
    btn.querySelector('i').className = 'fas fa-heart';
    btn.style.animation = 'heartPop .4s ease-out';
    setTimeout(() => btn.style.animation = '', 400);
    toast('Added to wishlist! ♡', 'ok');
  }
  localStorage.setItem('gb_wish', JSON.stringify(wish));
  updateBadges();
}


function toast(msg, type = 'ok') {
  const box = document.getElementById('toastBox');
  const t = document.createElement('div');
  const ic  = { ok:'fa-check-circle', err:'fa-exclamation-circle', info:'fa-info-circle' }[type];
  const col = { ok:'#16a34a', err:'#ef4444', info:'#3b82f6' }[type];
  t.className = 'toast glass';
  t.style.cssText = `display:flex;align-items:center;gap:12px;padding:13px 16px;border-radius:16px;max-width:340px;box-shadow:0 8px 28px rgba(0,0,0,.12);border:1px solid ${col}20;pointer-events:auto;`;
  t.innerHTML = `<i class="fas ${ic}" style="color:${col};font-size:16px;flex-shrink:0;"></i><p style="font-size:13px;font-weight:500;color:var(--text);flex:1;">${msg}</p><button onclick="this.closest('.toast').remove()" style="background:none;border:none;cursor:pointer;color:#bbb;font-size:12px;flex-shrink:0;"><i class="fas fa-times"></i></button>`;
  box.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 3500);
}


function subscribe() {
  const el = document.getElementById('nlEmail');
  if (!el.value || !el.value.includes('@')) { toast('Please enter a valid email', 'err'); return; }
  el.value = '';
  toast('Subscribed! Welcome to GlowBeauty 🎉', 'ok');
}

const srObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('visible'); srObs.unobserve(en.target); }
  });
}, { threshold: .1, rootMargin: '0px 0px -40px 0px' });

function initScrollReveal() {
  document.querySelectorAll('.sr:not(.visible)').forEach(el => srObs.observe(el));
}

const cntObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      const el = en.target;
      const target = +el.dataset.count;
      let cur = 0;
      const step = Math.ceil(target / 50);
      const iv = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(iv); }
        el.textContent = cur.toLocaleString() + (el.dataset.suffix || '');
      }, 35);
      cntObs.unobserve(el);
    }
  });
}, { threshold: .4 });

function initCounters() {
  document.querySelectorAll('.stat-num').forEach(el => cntObs.observe(el));
}


function initRipple() {
  document.querySelectorAll('.ripple-host').forEach(el => {
    el.addEventListener('click', function(e) {
      const r = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      r.className = 'ripple-el';
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;`;
      this.appendChild(r);
      setTimeout(() => r.remove(), 700);
    });
  });
}

function responsiveFooter() {
  const fg = document.getElementById('footerGrid');
  if (!fg) return;
  if (window.innerWidth >= 640) {
    fg.style.gridTemplateColumns = 'repeat(4,1fr)';
    const fc = fg.querySelector('[style*="grid-column"]');
    if (fc) fc.style.gridColumn = 'auto';
  } else {
    fg.style.gridTemplateColumns = '1fr 1fr';
    const fc = fg.querySelector('[style*="grid-column"]');
    if (fc) fc.style.gridColumn = '1/-1';
  }
}
window.addEventListener('resize', responsiveFooter);


setTimeout(initCounters, 400);
