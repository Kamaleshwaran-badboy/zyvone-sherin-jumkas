/* ═══════════════════════════════════════════════════════════════
   Sherin Jumkas – Shared Auth & Navigation State
   Included in every page via <script src="auth.js"></script>
   ═══════════════════════════════════════════════════════════════ */

// ── USER STATE (persisted via localStorage) ──────────────────
function getUser() {
  try { const s = localStorage.getItem('sj_user'); return s ? JSON.parse(s) : null; } catch(e) { return null; }
}
function saveUser(u) {
  try { localStorage.setItem('sj_user', JSON.stringify(u)); } catch(e){}
}
function clearUser() {
  try { localStorage.removeItem('sj_user'); } catch(e){}
}

// ── SHARED CATEGORIES (synced via localStorage) ───────────────
function getCategories() {
  try {
    const s = localStorage.getItem('sj_categories');
    if (s) return JSON.parse(s);
  } catch(e){}
  return [
    {id:1,name:'Bridal',icon:'fa-crown'},
    {id:2,name:'Temple',icon:'fa-gopuram'},
    {id:3,name:'Oxidized',icon:'fa-leaf'},
    {id:4,name:'Kundan',icon:'fa-gem'},
    {id:5,name:'Silver',icon:'fa-medal'},
    {id:6,name:'Fusion',icon:'fa-wand-magic-sparkles'},
    {id:7,name:'Handmade',icon:'fa-hands'},
    {id:8,name:'Festive',icon:'fa-fire'},
    {id:9,name:'Pearl',icon:'fa-circle'},
    {id:10,name:'Gold Plated',icon:'fa-coins'},
    {id:11,name:'Meenakari',icon:'fa-palette'},
    {id:12,name:'Chandbali',icon:'fa-moon'},
    {id:13,name:'Antique',icon:'fa-scroll'},
    {id:14,name:'Tribal',icon:'fa-mountain'},
    {id:15,name:'Contemporary',icon:'fa-star'},
    {id:16,name:'Ear Cuff',icon:'fa-ring'},
    {id:17,name:'Drop Style',icon:'fa-water'},
    {id:18,name:'Stud Jumka',icon:'fa-circle-dot'},
    {id:19,name:'Cluster',icon:'fa-snowflake'},
    {id:20,name:'Terracotta',icon:'fa-mug-hot'},
  ];
}
function saveCategories(cats) {
  try { localStorage.setItem('sj_categories', JSON.stringify(cats)); } catch(e){}
}

// ── SHARED PRODUCTS ────────────────────────────────────────────
function getProducts() {
  try {
    const s = localStorage.getItem('sj_products');
    if (s) return JSON.parse(s);
  } catch(e){}
  return [
    {id:1,name:'Royal Kundan Chandbali',seller:'Rajasthani Craft House',price:1899,original:3500,discount:46,rating:4.8,reviews:234,category:'Bridal',icon:'fa-crown',tag:'Bestseller',status:'active'},
    {id:2,name:'Temple Gold Jumka Set',seller:'Chennai Jewels',price:2499,original:4200,discount:40,rating:4.9,reviews:567,category:'Temple',icon:'fa-gopuram',tag:'Top Rated',status:'active'},
    {id:3,name:'Oxidized Silver Jumka',seller:'Tribal Arts Co.',price:499,original:899,discount:44,rating:4.7,reviews:892,category:'Oxidized',icon:'fa-leaf',tag:'Budget Pick',status:'active'},
    {id:4,name:'Meenakari Peacock Jumka',seller:'Jaipur Heritage',price:1299,original:2100,discount:38,rating:4.8,reviews:341,category:'Meenakari',icon:'fa-palette',tag:'Festival Special',status:'active'},
    {id:5,name:'Pearl Drop Jumka',seller:'Hyderabad Pearls',price:3499,original:5999,discount:42,rating:4.9,reviews:128,category:'Pearl',icon:'fa-circle',tag:'Luxury',status:'active'},
    {id:6,name:'Rose Gold Fusion Jumka',seller:'Contemporary Crafts',price:799,original:1400,discount:43,rating:4.6,reviews:459,category:'Fusion',icon:'fa-wand-magic-sparkles',tag:'Trendy',status:'active'},
    {id:7,name:'Antique Temple Earring',seller:'Heritage Crafts',price:1599,original:2800,discount:43,rating:4.7,reviews:213,category:'Antique',icon:'fa-scroll',tag:'Antique',status:'active'},
    {id:8,name:'Kundan Bridal Set',seller:'Sherin Exclusive',price:4999,original:8999,discount:44,rating:5.0,reviews:67,category:'Bridal',icon:'fa-gem',tag:'Bridal',status:'active'},
    {id:9,name:'Silver Filigree Jumka',seller:'Orissa Artisans',price:699,original:1200,discount:42,rating:4.5,reviews:310,category:'Silver',icon:'fa-medal',tag:'Handcrafted',status:'active'},
    {id:10,name:'Tribal Brass Jumka',seller:'Kutch Creations',price:349,original:600,discount:42,rating:4.4,reviews:521,category:'Tribal',icon:'fa-mountain',tag:'Ethnic',status:'active'},
    {id:11,name:'Festive Enamel Jumka',seller:'Jaipur Colours',price:899,original:1500,discount:40,rating:4.6,reviews:278,category:'Festive',icon:'fa-fire',tag:'Festive',status:'active'},
    {id:12,name:'Chandbali Gold Drop',seller:'Rajasthani Craft House',price:2199,original:3800,discount:42,rating:4.8,reviews:143,category:'Chandbali',icon:'fa-moon',tag:'Classic',status:'active'},
  ];
}
function saveProducts(products) {
  try { localStorage.setItem('sj_products', JSON.stringify(products)); } catch(e){}
}

// ── SITE SETTINGS (admin editable) ────────────────────────────
function getSiteSettings() {
  try {
    const s = localStorage.getItem('sj_settings');
    if (s) return JSON.parse(s);
  } catch(e){}
  return {
    siteName: 'Sherin Jumkas',
    tagline: 'Luxury Jewellery Marketplace',
    heroTitle: 'Where Every Jumka Tells a Story of Grace',
    heroSub: 'Discover 50,000+ handcrafted jumkas from 500+ artisan sellers. Powered by AI recommendations.',
    heroCta1: 'Explore Collections',
    heroCta2: 'Custom Design',
    stat1: '50K+', stat1Label: 'Products',
    stat2: '500+', stat2Label: 'Artisan Sellers',
    stat3: '2M+', stat3Label: 'Happy Customers',
    stat4: '4.9', stat4Label: 'Avg Rating',
    primaryColor: '#c9956b',
    goldColor: '#c9a84c',
    announcementBar: 'Free delivery on orders above ₹999 · COD available · 7-day easy returns',
    announcementActive: false,
    commission: 8,
    freeShippingMin: 999,
    aiStudioActive: true,
    sellerRegOpen: true,
    loyaltyActive: true,
    maintenanceMode: false,
    saleBannerActive: false,
    saleBannerText: ' Grand Summer Sale – Up to 40% Off!',
  };
}
function saveSiteSettings(s) {
  try { localStorage.setItem('sj_settings', JSON.stringify(s)); } catch(e){}
}

// ── LOYALTY TIERS ──────────────────────────────────────────────
function getLoyaltyTiers() {
  try { const s = localStorage.getItem('sj_loyalty'); if(s) return JSON.parse(s); } catch(e){}
  return [
    {icon:'fa-medal',tier:'Silver Member',range:'0–5,000 pts',desc:'1 point per ₹10. Free standard delivery, 10% birthday discount, early sale access.',pointMin:0,pointMax:5000},
    {icon:'fa-trophy',tier:'Gold Member',range:'5,001–15,000 pts',desc:'2× points, priority support, free express delivery, 15% birthday discount.',pointMin:5001,pointMax:15000},
    {icon:'fa-gem',tier:'Diamond Elite',range:'15,000+ pts',desc:'3× points, personal stylist, free custom design consult, 25% discount, VIP events.',pointMin:15001,pointMax:999999},
  ];
}
function saveLoyaltyTiers(t) { try { localStorage.setItem('sj_loyalty', JSON.stringify(t)); } catch(e){} }

// ── SELLERS LIST ───────────────────────────────────────────────
function getSellers() {
  try { const s = localStorage.getItem('sj_sellers'); if(s) return JSON.parse(s); } catch(e){}
  return [
    {id:1,shop:'Rajasthani Craft House',owner:'Ravi Kumar',email:'ravi@rchouse.com',city:'Jaipur',phone:'+91 98400 11111',category:'Bridal',status:'active',revenue:124000,orders:142,rating:4.8,joined:'Oct 2025'},
    {id:2,shop:'Chennai Jewels',owner:'Sundar P',email:'sundar@cjewels.com',city:'Chennai',phone:'+91 98400 22222',category:'Temple',status:'pending',revenue:0,orders:0,rating:0,joined:'May 2026'},
    {id:3,shop:'Tribal Arts Co.',owner:'Anita D',email:'anita@tribal.com',city:'Pune',phone:'+91 98400 33333',category:'Oxidized',status:'active',revenue:48000,orders:89,rating:4.7,joined:'Nov 2025'},
    {id:4,shop:'Jaipur Heritage',owner:'Mohan S',email:'mohan@jaipur.com',city:'Jaipur',phone:'+91 98400 44444',category:'Meenakari',status:'active',revenue:89000,orders:231,rating:4.9,joined:'Sep 2025'},
  ];
}
function saveSellers(s) { try { localStorage.setItem('sj_sellers', JSON.stringify(s)); } catch(e){} }

// ── ORDERS ─────────────────────────────────────────────────────
function getOrders() {
  try { const s = localStorage.getItem('sj_orders'); if(s) return JSON.parse(s); } catch(e){}
  return [
    {id:'SJ-1001',customer:'Priya Sharma',product:'Royal Kundan Chandbali',seller:'Rajasthani Craft House',amount:1899,status:'Delivered',date:'28 May 2026'},
    {id:'SJ-1002',customer:'Meena Iyer',product:'Pearl Drop Jumka',seller:'Hyderabad Pearls',amount:3499,status:'Shipped',date:'27 May 2026'},
    {id:'SJ-1003',customer:'Sunita Patel',product:'Oxidized Silver Jumka',seller:'Tribal Arts Co.',amount:499,status:'Processing',date:'25 May 2026'},
    {id:'SJ-1004',customer:'Deepa Nair',product:'Temple Gold Jumka Set',seller:'Chennai Jewels',amount:2499,status:'Delivered',date:'22 May 2026'},
  ];
}
function saveOrders(o) { try { localStorage.setItem('sj_orders', JSON.stringify(o)); } catch(e){} }

// ── USERS LIST ─────────────────────────────────────────────────
function getUsers() {
  try { const s = localStorage.getItem('sj_users'); if(s) return JSON.parse(s); } catch(e){}
  return [
    {id:1,name:'Priya Sharma',email:'priya@example.com',role:'buyer',status:'active',orders:8,joined:'Jan 2026'},
    {id:2,name:'Anjali Reddy',email:'anjali@example.com',role:'buyer',status:'active',orders:3,joined:'Mar 2026'},
    {id:3,name:'Ravi Kumar',email:'ravi@rchouse.com',role:'seller',status:'active',orders:142,joined:'Oct 2025'},
    {id:4,name:'Meena Iyer',email:'meena@example.com',role:'buyer',status:'active',orders:5,joined:'Feb 2026'},
  ];
}
function saveUsers(u) { try { localStorage.setItem('sj_users', JSON.stringify(u)); } catch(e){} }

// ── SHARED NAVBAR HTML BUILDER ─────────────────────────────────
// Call buildNavbar('activePage') in each page's <script>
function buildNavbar(activePage) {
  const u = getUser();
  const loggedIn = !!u;
  const isSeller = u?.role === 'seller';
  const isAdmin = u?.role === 'admin';
  const settings = getSiteSettings();

  // Apply theme colors from admin
  if (settings.primaryColor) {
    document.documentElement.style.setProperty('--rg', settings.primaryColor);
  }
  if (settings.goldColor) {
    document.documentElement.style.setProperty('--gold', settings.goldColor);
  }

  // Announcement bar
  const announceEl = document.getElementById('announce-bar');
  if (announceEl) {
    announceEl.style.display = settings.announcementActive ? 'block' : 'none';
    const txt = announceEl.querySelector('#announce-text');
    if (txt) txt.textContent = settings.announcementBar;
  }

  // Login btn
  const loginBtn = document.getElementById('nav-login-btn');
  if (loginBtn) loginBtn.style.display = loggedIn ? 'none' : '';

  // Account wrap
  const accWrap = document.getElementById('nav-account-wrap');
  if (accWrap) accWrap.style.display = loggedIn ? 'flex' : 'none';

  // Sell link in desktop nav
  const sellLink = document.getElementById('nav-sell-link');
  if (sellLink) sellLink.style.display = (isSeller || isAdmin) ? '' : 'none';

  // Admin link – only visible when logged in as admin
  const adminLink = document.getElementById('nav-admin-link');
  if (adminLink) adminLink.style.display = isAdmin ? '' : 'none';

  // Active nav link
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.remove('active');
    if (l.dataset.page === activePage) l.classList.add('active');
  });

  if (loggedIn) {
    // Avatar initials
    ['nav-avatar','acct-avatar-lg','mobile-avatar'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = u.initials || u.name.slice(0,2).toUpperCase();
    });
    const acctName = document.getElementById('acct-name');
    if (acctName) acctName.textContent = u.name;
    const mName = document.getElementById('mobile-user-name');
    if (mName) mName.textContent = u.name;

    // Role badge
    ['acct-role-badge','mobile-role-badge'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = isAdmin ? 'Admin' : isSeller ? 'Seller' : 'Buyer';
        el.className = 'acct-role-badge' + (isSeller || isAdmin ? ' seller' : '');
      }
    });

    // Account menu sections
    const buyerItems = document.getElementById('acct-buyer-items');
    const sellerItems = document.getElementById('acct-seller-items');
    const adminItem = document.getElementById('acct-admin-item');
    if (buyerItems) buyerItems.style.display = (isSeller || isAdmin) ? 'none' : 'block';
    if (sellerItems) sellerItems.style.display = isSeller ? 'block' : 'none';
    if (adminItem) adminItem.style.display = isAdmin ? 'flex' : 'none';
  }

  // Mobile menu
  const mobileAuthSection = document.getElementById('mobile-auth-section');
  const mobileUserSection = document.getElementById('mobile-user-section');
  if (mobileAuthSection) mobileAuthSection.style.display = loggedIn ? 'none' : 'block';
  if (mobileUserSection) mobileUserSection.style.display = loggedIn ? 'block' : 'none';

  // Mobile sell link
  const mobileSell = document.getElementById('mobile-sell-link');
  if (mobileSell) mobileSell.style.display = (isSeller || isAdmin) ? 'flex' : 'none';

  // Mobile admin link
  // Mobile admin link – only visible when logged in as admin
  const mobileAdmin = document.getElementById('mobile-admin-link');
  if (mobileAdmin) mobileAdmin.style.display = isAdmin ? 'flex' : 'none';

  // Mobile seller sub-links
  ['mobile-seller-dashboard','mobile-my-listings','mobile-earnings'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = isSeller ? 'flex' : 'none';
  });

  // Mobile switch button
  const mSwitch = document.getElementById('mobile-switch-btn');
  if (mSwitch) {
    if (isSeller) {
      mSwitch.innerHTML = '<i class="fa-solid fa-bag-shopping" style="color:var(--rg)"></i>Switch to Buyer';
      mSwitch.onclick = () => switchToBuyer();
    } else {
      mSwitch.innerHTML = '<i class="fa-solid fa-store" style="color:var(--gold)"></i>Switch to Seller';
      mSwitch.onclick = () => switchToSeller();
    }
    mSwitch.style.display = loggedIn && !isAdmin ? '' : 'none';
  }
}

// ── AUTH ACTIONS ───────────────────────────────────────────────
function loginAs(name, role, shop) {
  const u = { name, role, shop: shop || '', initials: name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) };
  saveUser(u);
  // Only add to users list if not already present (by name OR email)
  const users = getUsers();
  const alreadyExists = users.find(x => x.name.toLowerCase() === name.toLowerCase());
  if (!alreadyExists) {
    users.push({id: Date.now(), name, email: '', role, shop: shop||'', status:'active', orders:0, joined: new Date().toLocaleDateString('en-IN',{month:'short',year:'numeric'})});
    saveUsers(users);
  }
  // Immediately refresh nav with new role
  setTimeout(() => buildNavbar(window._activePage || 'home'), 0);
  return u;
}

function logoutUser() {
  clearUser();
  showToast('Signed out. See you again!');
  setTimeout(() => buildNavbar(window._activePage || 'home'), 100);
  // Reload to reflect state
  setTimeout(() => location.reload(), 500);
}

function switchToSeller() {
  const u = getUser();
  if (!u) return;
  u.role = 'seller';
  saveUser(u);
  showToast('Switched to Seller account');
  setTimeout(() => buildNavbar(window._activePage || 'home'), 100);
}

function switchToBuyer() {
  const u = getUser();
  if (!u) return;
  u.role = 'buyer';
  saveUser(u);
  showToast('Switched to Buyer view');
  setTimeout(() => buildNavbar(window._activePage || 'home'), 100);
}

// ── SHARED MOBILE MENU ─────────────────────────────────────────
function toggleMobileMenu() {
  const m = document.getElementById('mobile-menu');
  const b = document.getElementById('mobile-menu-backdrop');
  if (!m) return;
  const open = m.classList.toggle('open');
  if (b) b.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function toggleAccountMenu() {
  const menu = document.getElementById('account-menu');
  if (menu) menu.classList.toggle('open');
}

// Close account menu on outside click
document.addEventListener('click', e => {
  const wrap = document.getElementById('nav-account-wrap');
  const menu = document.getElementById('account-menu');
  if (wrap && menu && !wrap.contains(e.target)) menu.classList.remove('open');
});

// ── SHARED TOAST ───────────────────────────────────────────────
let _toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

// ── SHARED NAVBAR SCROLL ───────────────────────────────────────
window.addEventListener('scroll', () => {
  const nb = document.getElementById('navbar');
  if (nb) nb.classList.toggle('scrolled', window.scrollY > 60);
  const pb = document.getElementById('progress-bar');
  if (pb) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    pb.style.width = h > 0 ? (window.scrollY / h * 100) + '%' : '0';
  }
});

// ── SHARED REVEAL ANIMATION ────────────────────────────────────
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
document.addEventListener('DOMContentLoaded', initReveal);


// ── ADMIN ACCOUNTS (stored hashed in localStorage) ────────────
// Passwords are stored as SHA-256 hashes (best available in browser without backend)
async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

function getAdminAccounts() {
  try { const s = localStorage.getItem('sj_admins'); if(s) return JSON.parse(s); } catch(e){}
  return null; // not seeded yet
}

async function seedAdminAccounts() {
  if (getAdminAccounts()) return; // already seeded
  const accounts = [
    { id:'sa1', name:'Super Administrator', username:'ZyvOne', role:'SUPER_ADMIN', status:'active', created:'Jun 2026', lastLogin:null },
    { id:'a1', name:'Kamaleshwaran P', username:'Kamaleshwaran P', role:'ADMIN', status:'active', created:'Jun 2026', lastLogin:null },
    { id:'a2', name:'Nirupathunga M', username:'Nirupathunga M', role:'ADMIN', status:'active', created:'Jun 2026', lastLogin:null },
    { id:'a3', name:'Krishnakanth J', username:'Krishnakanth J', role:'ADMIN', status:'active', created:'Jun 2026', lastLogin:null },
    { id:'a4', name:'Sibi', username:'Sibi', role:'ADMIN', status:'active', created:'Jun 2026', lastLogin:null },
  ];
  const passwords = ['2026', 'RCB2026', 'Nirupa15', 'KK29', 'GF1'];
  for (let i=0; i<accounts.length; i++) {
    accounts[i].passwordHash = await sha256(passwords[i]);
  }
  try { localStorage.setItem('sj_admins', JSON.stringify(accounts)); } catch(e){}
}

async function verifyAdminLogin(username, password) {
  await seedAdminAccounts();
  const admins = getAdminAccounts() || [];
  const admin = admins.find(a => a.username === username && a.status === 'active');
  if (!admin) return null;
  const hash = await sha256(password);
  if (hash !== admin.passwordHash) return null;
  // Update last login
  admin.lastLogin = new Date().toLocaleString('en-IN');
  try { localStorage.setItem('sj_admins', JSON.stringify(admins)); } catch(e){}
  return admin;
}

// ── AUDIT LOG ─────────────────────────────────────────────────
function getAuditLogs() {
  try { const s = localStorage.getItem('sj_audit'); if(s) return JSON.parse(s); } catch(e){}
  return [
    {id:1,adminId:'a1',adminName:'Kamaleshwaran P',action:'Login',module:'Auth',prev:'',next:'',timestamp:'28 May 2026, 09:14',ip:'192.168.1.10',device:'Chrome / Windows'},
    {id:2,adminId:'sa1',adminName:'Super Administrator',action:'User Status Update',module:'Users',prev:'active',next:'suspended',timestamp:'27 May 2026, 14:32',ip:'192.168.1.1',device:'Firefox / macOS'},
    {id:3,adminId:'a2',adminName:'Nirupathunga M',action:'Seller Approved',module:'Sellers',prev:'pending',next:'active',timestamp:'26 May 2026, 11:05',ip:'192.168.1.22',device:'Chrome / Ubuntu'},
    {id:4,adminId:'a1',adminName:'Kamaleshwaran P',action:'Product Deleted',module:'Products',prev:'Temple Gold Jumka Set',next:'',timestamp:'25 May 2026, 16:48',ip:'192.168.1.10',device:'Chrome / Windows'},
    {id:5,adminId:'sa1',adminName:'Super Administrator',action:'Settings Changed',module:'Settings',prev:'Commission: 7%',next:'Commission: 8%',timestamp:'24 May 2026, 10:20',ip:'192.168.1.1',device:'Safari / iPhone'},
  ];
}
function saveAuditLogs(logs) { try { localStorage.setItem('sj_audit', JSON.stringify(logs)); } catch(e){} }
function addAuditLog(adminName, action, module, prev, next) {
  const logs = getAuditLogs();
  logs.unshift({
    id: Date.now(), adminId: 'manual', adminName,
    action, module, prev: prev||'', next: next||'',
    timestamp: new Date().toLocaleString('en-IN'),
    ip: '—', device: navigator.userAgent.includes('Mobile') ? 'Mobile Browser' : 'Desktop Browser'
  });
  saveAuditLogs(logs.slice(0, 500)); // keep last 500
}

// Seed admin accounts on load
if (typeof crypto !== 'undefined' && crypto.subtle) {
  seedAdminAccounts();
}
