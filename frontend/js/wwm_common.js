/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash | 波点音乐公共脚本 */
'use strict';

const wwm_API = '/api';

// API 请求封装
async function wwm_request(wwm_url, wwm_options = {}) {
  const wwm_headers = { 'Content-Type': 'application/json', ...(wwm_options.headers || {}) };
  const wwm_token = localStorage.getItem('wwm_token');
  if (wwm_token) wwm_headers['Authorization'] = 'Bearer ' + wwm_token;
  try {
    const wwm_res = await fetch(wwm_API + wwm_url, { ...wwm_options, headers: wwm_headers });
    const wwm_data = await wwm_res.json();
    if (wwm_data.code === 401) { localStorage.removeItem('wwm_token'); localStorage.removeItem('wwm_user'); }
    return wwm_data;
  } catch (wwm_err) {
    console.error('[请求失败]', wwm_err);
    return { code: -1, msg: '网络错误', data: null };
  }
}

// 登录态
function wwm_isLogin() { return !!localStorage.getItem('wwm_token'); }
function wwm_getUser() { try { return JSON.parse(localStorage.getItem('wwm_user') || 'null'); } catch { return null; } }
function wwm_setLogin(wwm_token, wwm_user) {
  localStorage.setItem('wwm_token', wwm_token);
  localStorage.setItem('wwm_user', JSON.stringify(wwm_user));
}
function wwm_logout() { localStorage.removeItem('wwm_token'); localStorage.removeItem('wwm_user'); }

// 渲染顶部导航
function wwm_renderNav(wwm_title, wwm_showBack = false) {
  const wwm_nav = document.querySelector('.wwm-navbar');
  if (!wwm_nav) return;
  wwm_nav.innerHTML = `
    ${wwm_showBack ? '<a href="javascript:history.back()" class="wwm-navbar__back">‹</a>' : ''}
    <div class="wwm-navbar__title">${wwm_title}</div>
    <a href="search.html" class="wwm-navbar__back">🔍</a>`;
}

// 渲染底部 tabbar
function wwm_renderTabbar(wwm_active = '') {
  const wwm_tb = document.querySelector('.wwm-tabbar');
  if (!wwm_tb) return;
  const wwm_items = [
    { key: 'home', label: '首页', href: 'index.html', icon: '🏠' },
    { key: 'list', label: '歌单', href: 'list.html', icon: '📋' },
    { key: 'search', label: '搜索', href: 'search.html', icon: '🔍' },
    { key: 'profile', label: '我的', href: 'profile.html', icon: '👤' }
  ];
  wwm_tb.innerHTML = wwm_items.map(wwm_it => `
    <a href="${wwm_it.href}" class="wwm-tabbar__item ${wwm_active === wwm_it.key ? 'active' : ''}">
      <span class="wwm-tabbar__icon">${wwm_it.icon}</span>
      <span>${wwm_it.label}</span>
    </a>`).join('');
}

// 轮播图
function wwm_initBanner() {
  const wwm_banner = document.querySelector('.wwm-banner');
  if (!wwm_banner) return;
  const wwm_slides = wwm_banner.querySelectorAll('.wwm-banner__slide');
  const wwm_dots = wwm_banner.querySelectorAll('.wwm-banner__dot');
  let wwm_idx = 0;
  setInterval(() => {
    wwm_slides[wwm_idx].classList.remove('active');
    wwm_dots[wwm_idx].classList.remove('active');
    wwm_idx = (wwm_idx + 1) % wwm_slides.length;
    wwm_slides[wwm_idx].classList.add('active');
    wwm_dots[wwm_idx].classList.add('active');
  }, 3000);
  wwm_dots.forEach((wwm_dot, wwm_i) => {
    wwm_dot.addEventListener('click', () => {
      wwm_slides[wwm_idx].classList.remove('active');
      wwm_dots[wwm_idx].classList.remove('active');
      wwm_idx = wwm_i;
      wwm_slides[wwm_idx].classList.add('active');
      wwm_dots[wwm_idx].classList.add('active');
    });
  });
}

// 返回顶部
function wwm_initTop() {
  const wwm_top = document.querySelector('.wwm-top');
  if (!wwm_top) return;
  window.addEventListener('scroll', () => {
    wwm_top.classList.toggle('show', window.scrollY > 300);
  });
  wwm_top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// canvas 粒子背景
function wwm_initCanvas() {
  const wwm_cv = document.querySelector('.wwm-canvas');
  if (!wwm_cv) return;
  const wwm_ctx = wwm_cv.getContext('2d');
  let wwm_particles = [];
  function wwm_resize() { wwm_cv.width = innerWidth; wwm_cv.height = innerHeight; }
  wwm_resize();
  window.addEventListener('resize', wwm_resize);
  for (let i = 0; i < 40; i++) {
    wwm_particles.push({ x: Math.random() * wwm_cv.width, y: Math.random() * wwm_cv.height,
      r: Math.random() * 2 + 1, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 });
  }
  function wwm_draw() {
    wwm_ctx.clearRect(0, 0, wwm_cv.width, wwm_cv.height);
    wwm_ctx.fillStyle = '#ff2d78';
    wwm_particles.forEach(wwm_p => {
      wwm_p.x += wwm_p.vx; wwm_p.y += wwm_p.vy;
      if (wwm_p.x < 0 || wwm_p.x > wwm_cv.width) wwm_p.vx *= -1;
      if (wwm_p.y < 0 || wwm_p.y > wwm_cv.height) wwm_p.vy *= -1;
      wwm_ctx.beginPath();
      wwm_ctx.arc(wwm_p.x, wwm_p.y, wwm_p.r, 0, Math.PI * 2);
      wwm_ctx.fill();
    });
    requestAnimationFrame(wwm_draw);
  }
  wwm_draw();
}

// 格式化播放量
function wwm_formatCount(wwm_n) {
  if (wwm_n >= 100000000) return (wwm_n / 100000000).toFixed(1) + '亿';
  if (wwm_n >= 10000) return (wwm_n / 10000).toFixed(1) + '万';
  return wwm_n;
}
