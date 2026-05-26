/* =====================
   心动520 - 交互逻辑
   ===================== */

// ----- Product Data (10 Hot Items) -----
const products = [
  { id: 1, name: '永生花玻璃罩玫瑰礼盒', emoji: '🌹', color: '#FF6B8A', desc: '可保存3-5年 · 浪漫光影', price: 288, original: 399, badge: '🔥 爆款TOP1', badgeType: 'hot' },
  { id: 2, name: '24K金箔玫瑰礼盒', emoji: '🌹', color: '#D4A84B', desc: '真金打造 · 轻奢质感', price: 199, original: 299, badge: '💎 轻奢臻品', badgeType: 'gold' },
  { id: 3, name: '情侣对戒 (银/金)', emoji: '💍', color: '#C9A96E', desc: '刻字定制 · 520限定款', price: 520, original: 699, badge: '💝 520限定', badgeType: 'hot' },
  { id: 4, name: '定制名字项链', emoji: '✨', color: '#E83E5D', desc: '专属刻字 · 独家设计', price: 168, original: 258, badge: '🎯 独家', badgeType: 'new' },
  { id: 5, name: '迪奥口红+香水礼盒', emoji: '💄', color: '#C41E3A', desc: '热门色号 · 大牌品质', price: 699, original: 999, badge: '🏆 大牌', badgeType: 'hot' },
  { id: 6, name: '黄金转运珠手链', emoji: '🧧', color: '#D4A84B', desc: '足金打造 · 好运相伴', price: 888, original: 1280, badge: '💎 保值必入', badgeType: 'gold' },
  { id: 7, name: 'GODIVA巧克力礼盒', emoji: '🍫', color: '#2D1B2E', desc: '比利时经典 · 丝滑甜蜜', price: 268, original: 368, badge: '🍬 甜蜜', badgeType: 'new' },
  { id: 8, name: '情侣手表套装', emoji: '⌚', color: '#FF6B8A', desc: '双表设计 · 分秒陪伴', price: 399, original: 598, badge: '⭐ 推荐', badgeType: 'hot' },
  { id: 9, name: '香薰蜡烛礼盒', emoji: '🕯️', color: '#FFB3C1', desc: '木质调香 · 氛围满分', price: 158, original: 228, badge: '🎀 氛围', badgeType: 'new' },
  { id: 10, name: '定制照片书', emoji: '🖼️', color: '#E83E5D', desc: '专属回忆 · 走心之选', price: 99, original: 168, badge: '💌 走心', badgeType: 'hot' }
];

// ----- Guide Data -----
const guideData = {
  her: [
    { icon: '💄', title: '口红礼盒', price: '¥299起' },
    { icon: '💎', title: '锁骨链', price: '¥168起' },
    { icon: '🌹', title: '永生花', price: '¥288起' },
    { icon: '🧴', title: '护肤品', price: '¥399起' }
  ],
  him: [
    { icon: '⌚', title: '机械手表', price: '¥599起' },
    { icon: '🎧', title: '蓝牙耳机', price: '¥299起' },
    { icon: '👞', title: '休闲鞋', price: '¥399起' },
    { icon: '🧥', title: '男士外套', price: '¥499起' }
  ],
  friend: [
    { icon: '🧸', title: '毛绒公仔', price: '¥128起' },
    { icon: '🕯️', title: '香薰礼盒', price: '¥158起' },
    { icon: '📷', title: '拍立得', price: '¥399起' },
    { icon: '🍵', title: '保温杯', price: '¥88起' }
  ],
  self: [
    { icon: '💍', title: '金手链', price: '¥888起' },
    { icon: '👗', title: '连衣裙', price: '¥299起' },
    { icon: '📚', title: '好书礼盒', price: '¥128起' },
    { icon: '🧘', title: '瑜伽垫', price: '¥99起' }
  ]
};

// ----- Render Products -----
function renderProducts() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = products.map(p => `
    <div class="product__card reveal">
      <div class="product__image">
        <div class="product__image-inner" style="background: linear-gradient(135deg, ${p.color}22, ${p.color}44);">
          <span style="font-size:64px;margin-bottom:8px;">${p.emoji}</span>
          <span style="font-size:13px;color:${p.color};font-weight:600;">${p.name}</span>
        </div>
        ${p.badge ? `<span class="product__badge product__badge--${p.badgeType}">${p.badge}</span>` : ''}
      </div>
      <div class="product__info">
        <h3 class="product__name">${p.name}</h3>
        <p class="product__desc">${p.desc}</p>
        <div class="product__footer">
          <div class="product__price">
            <span class="product__price-current">¥${p.price}</span>
            ${p.original ? `<span class="product__price-old">¥${p.original}</span>` : ''}
          </div>
          <button class="product__like" onclick="toggleLike(this)"><i class="far fa-heart"></i></button>
        </div>
        <button class="btn btn--primary btn--sm" onclick="addToCart(this)">
          <i class="fas fa-shopping-bag"></i> 加入购物车
        </button>
      </div>
    </div>
  `).join('');
}

// ----- Render Guide -----
function renderGuide() {
  Object.keys(guideData).forEach(key => {
    const panelMap = { her: 'guideHer', him: 'guideHim', friend: 'guideFriend', self: 'guideSelf' };
    const grid = document.querySelector(`#${panelMap[key]} .guide__grid`);
    if (!grid) return;
    grid.innerHTML = guideData[key].map(g => `
      <div class="guide__card reveal">
        <div class="guide__card-icon">${g.icon}</div>
        <h3 class="guide__card-title">${g.title}</h3>
        <span class="guide__card-price">${g.price}</span>
        <p class="guide__card-desc">520精选 · 品质之选</p>
      </div>
    `).join('');
  });
}

// ----- Like Toggle -----
function toggleLike(btn) {
  btn.classList.toggle('liked');
  const icon = btn.querySelector('i');
  if (btn.classList.contains('liked')) {
    icon.className = 'fas fa-heart';
  } else {
    icon.className = 'far fa-heart';
  }
}

// ----- Add to Cart -----
let cartCount = 0;
function addToCart(btn) {
  cartCount++;
  const badge = document.getElementById('cartBadge');
  badge.textContent = cartCount;
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');

  // Button feedback
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> 已加入';
  btn.style.pointerEvents = 'none';
  btn.style.opacity = '0.7';
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.pointerEvents = 'all';
    btn.style.opacity = '1';
  }, 1200);
}

// ----- Countdown Timer -----
function initCountdown() {
  const target = new Date();
  target.setMonth(4); // May (0-indexed)
  target.setDate(20);
  target.setHours(23, 59, 59, 0);

  // If May 20 has passed, set to next year
  if (new Date() > target) {
    target.setFullYear(target.getFullYear() + 1);
  }

  function update() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) {
      document.getElementById('cdDays').textContent = '00';
      document.getElementById('cdHours').textContent = '00';
      document.getElementById('cdMinutes').textContent = '00';
      document.getElementById('cdSeconds').textContent = '00';
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cdMinutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cdSeconds').textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// ----- Floating Hearts -----
function createParticles() {
  const container = document.getElementById('heroParticles');
  const symbols = ['❤', '💕', '💗', '✨', '🌸', '💝', '💖'];
  const count = 15;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'hero__particle';
    el.textContent = symbols[i % symbols.length];
    el.style.left = Math.random() * 100 + '%';
    el.style.fontSize = (14 + Math.random() * 18) + 'px';
    el.style.animationDuration = (6 + Math.random() * 8) + 's';
    el.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(el);
  }
}

// ----- Scroll Reveal -----
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ----- Navbar Scroll -----
function initNavScroll() {
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scroll = window.scrollY;
    nav.classList.toggle('nav--scrolled', scroll > 50);
    lastScroll = scroll;
  });
}

// ----- Mobile Menu -----
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    toggle.innerHTML = menu.classList.contains('open')
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

// ----- Back to Top -----
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ----- Gift Guide Tabs -----
function initGuideTabs() {
  const tabs = document.querySelectorAll('.guide__tab');
  const panels = {
    her: document.getElementById('guideHer'),
    him: document.getElementById('guideHim'),
    friend: document.getElementById('guideFriend'),
    self: document.getElementById('guideSelf')
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      Object.values(panels).forEach(p => p.classList.remove('active'));
      const target = panels[tab.dataset.tab];
      if (target) target.classList.add('active');
    });
  });
}

// ----- Active Nav Link -----
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });
}

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderGuide();
  initCountdown();
  createParticles();
  initNavScroll();
  initMobileMenu();
  initBackToTop();
  initGuideTabs();
  initActiveNav();
  initScrollReveal();

  // Re-run reveal after rendering dynamic content
  setTimeout(initScrollReveal, 100);
});
