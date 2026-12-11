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

/* ===== 全局播放器（所有页面共用） ===== */
var wwm_audio = null;          // 音频对象
var wwm_playingId = 0;         // 正在播放的歌曲 id
var wwm_miniReady = false;     // 迷你播放器是否已注入

// 初始化音频与迷你播放条
function wwm_initPlayerBar() {
  if (wwm_miniReady) return;
  wwm_miniReady = true;
  wwm_audio = new Audio();
  wwm_audio.loop = true;
  wwm_audio.volume = 0.75;

  var wwm_bar = document.createElement('div');
  wwm_bar.className = 'wwm-mini';
  wwm_bar.id = 'wwm_mini';
  wwm_bar.innerHTML =
    '<img class="wwm-mini__cover" id="wwm_mini_cover" src="images/songcovers/wwm_album_966846.jpg" alt="封面">' +
    '<div class="wwm-mini__info">' +
      '<div class="wwm-mini__title" id="wwm_mini_title">未在播放</div>' +
      '<div class="wwm-mini__artist" id="wwm_mini_artist">点击歌曲播放按钮开始</div>' +
    '</div>' +
    '<button class="wwm-mini__btn" id="wwm_mini_toggle">⏸</button>' +
    '<button class="wwm-mini__close" id="wwm_mini_close">×</button>' +
    '<div class="wwm-mini__bar"><div class="wwm-mini__progress" id="wwm_mini_progress"></div></div>';
  document.body.appendChild(wwm_bar);

  document.getElementById('wwm_mini_toggle').addEventListener('click', function () {
    if (wwm_audio.paused) { wwm_audio.play(); this.textContent = '⏸'; }
    else { wwm_audio.pause(); this.textContent = '▶'; }
  });
  document.getElementById('wwm_mini_close').addEventListener('click', function () {
    wwm_audio.pause(); wwm_audio.currentTime = 0; wwm_playingId = 0;
    document.body.classList.remove('wwm-has-mini');
    document.getElementById('wwm_mini').classList.remove('show');
  });

  // 播放进度刷新
  wwm_audio.addEventListener('timeupdate', function () {
    var wwm_pct = wwm_audio.duration ? (wwm_audio.currentTime / wwm_audio.duration * 100) : 0;
    var wwm_el = document.getElementById('wwm_mini_progress');
    if (wwm_el) wwm_el.style.width = wwm_pct + '%';
  });
  wwm_audio.addEventListener('play', function () {
    var wwm_btn = document.getElementById('wwm_mini_toggle');
    if (wwm_btn) wwm_btn.textContent = '⏸';
  });
  wwm_audio.addEventListener('pause', function () {
    var wwm_btn = document.getElementById('wwm_mini_toggle');
    if (wwm_btn) wwm_btn.textContent = '▶';
  });
}

// 播放指定歌曲（song 至少包含 id/title/artist/cover）
function wwm_playSong(wwm_song) {
  wwm_initPlayerBar();
  var wwm_bar = document.getElementById('wwm_mini');
  // 重复点击同一首歌：播放/暂停切换
  if (wwm_playingId === wwm_song.id && wwm_audio.src) {
    if (wwm_audio.paused) wwm_audio.play(); else wwm_audio.pause();
    return;
  }
  wwm_playingId = wwm_song.id;
  wwm_audio.src = 'audio/wwm_song_' + wwm_song.id + '.wav';
  wwm_audio.play().catch(function (wwm_err) { console.error('[播放失败]', wwm_err); });
  document.getElementById('wwm_mini_cover').src = wwm_song.cover || 'images/songcovers/wwm_album_966846.jpg';
  document.getElementById('wwm_mini_title').textContent = wwm_song.title || '未知歌曲';
  document.getElementById('wwm_mini_artist').textContent = wwm_song.artist || '';
  wwm_bar.classList.add('show');
  document.body.classList.add('wwm-has-mini');
  console.log('[播放]', wwm_song.title, '→ audio/wwm_song_' + wwm_song.id + '.wav');
}

// 生成播放按钮 HTML（供各页面模板调用）
function wwm_playBtn(wwm_song) {
  return '<button class="wwm-play-btn" ' +
    'data-wwm_id="' + wwm_song.id + '" ' +
    'data-wwm_title="' + (wwm_song.title || '') + '" ' +
    'data-wwm_artist="' + (wwm_song.artist || '') + '" ' +
    'data-wwm_cover="' + (wwm_song.cover || '') + '" ' +
    'title="播放">▶</button>';
}

// 事件委托：所有 .wwm-play-btn 点击即播放，不触发外层链接跳转
document.addEventListener('click', function (wwm_e) {
  var wwm_btn = wwm_e.target.closest('.wwm-play-btn');
  if (!wwm_btn) return;
  wwm_e.preventDefault();
  wwm_e.stopPropagation();
  wwm_playSong({
    id: Number(wwm_btn.dataset.wwm_id),
    title: wwm_btn.dataset.wwm_title,
    artist: wwm_btn.dataset.wwm_artist,
    cover: wwm_btn.dataset.wwm_cover
  });
});
