/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash | 波点音乐后台公共脚本 */
'use strict';

// 后台鉴权拦截：未登录或非管理员一律跳转后台登录页
function wwm_adminCheck() {
  const wwm_u = wwm_getUser();
  if (!localStorage.getItem('wwm_token') || !wwm_u || wwm_u.role !== 'admin') {
    localStorage.removeItem('wwm_token');
    localStorage.removeItem('wwm_user');
    location.href = 'login.html';
    return false;
  }
  return true;
}

// 渲染后台顶部导航
function wwm_adminNav(wwm_active) {
  const wwm_items = [
    { key: 'dashboard', label: '仪表盘', href: 'dashboard.html' },
    { key: 'songs', label: '歌曲管理', href: 'songs.html' },
    { key: 'playlists', label: '歌单管理', href: 'playlists.html' },
    { key: 'users', label: '用户管理', href: 'users.html' }
  ];
  return `<div style="background:#1a1a2e;color:#fff;padding:0 20px;display:flex;align-items:center;height:56px;position:sticky;top:0;z-index:100;">
    <div style="font-weight:700;font-size:16px;margin-right:30px;">🎵 波点音乐后台</div>
    ${wwm_items.map(w => `<a href="${w.href}" style="padding:0 18px;height:56px;display:flex;align-items:center;color:${wwm_active===w.key?'#ff2d78':'#aaa'};${wwm_active===w.key?'border-bottom:2px solid #ff2d78;font-weight:600;':''}">${w.label}</a>`).join('')}
    <div style="margin-left:auto;"><a href="javascript:;" onclick="wwm_adminLogout()" style="color:#aaa;font-size:13px;">退出</a></div>
  </div>`;
}

function wwm_adminLogout() { localStorage.removeItem('wwm_token'); localStorage.removeItem('wwm_user'); location.href = 'login.html'; }

// 渲染统计卡片
function wwm_statCard(wwm_label, wwm_val, wwm_color) {
  return `<div style="background:#fff;border-radius:10px;padding:20px;flex:1;min-width:140px;border-left:4px solid ${wwm_color};">
    <div style="color:#888;font-size:13px;">${wwm_label}</div>
    <div style="font-size:28px;font-weight:700;color:${wwm_color};margin-top:8px;">${wwm_val}</div>
  </div>`;
}

// canvas 画柱状图
function wwm_drawBar(wwm_canvasId, wwm_data, wwm_labels) {
  const wwm_cv = document.getElementById(wwm_canvasId);
  if (!wwm_cv) return;
  const wwm_ctx = wwm_cv.getContext('2d');
  const w = wwm_cv.width, h = wwm_cv.height;
  wwm_ctx.clearRect(0, 0, w, h);
  const wwm_max = Math.max(...wwm_data, 1);
  const wwm_barW = (w - 40) / wwm_data.length - 10;
  let wwm_anim = 0;
  function wwm_frame() {
    wwm_ctx.clearRect(0, 0, w, h);
    wwm_data.forEach((wwm_v, wwm_i) => {
      const wwm_h = (wwm_v / wwm_max) * (h - 50) * Math.min(wwm_anim, 1);
      const wwm_x = 30 + wwm_i * (wwm_barW + 10);
      const wwm_y = h - 30 - wwm_h;
      const wwm_grad = wwm_ctx.createLinearGradient(0, wwm_y, 0, h - 30);
      wwm_grad.addColorStop(0, '#ff2d78');
      wwm_grad.addColorStop(1, '#ff6b9d');
      wwm_ctx.fillStyle = wwm_grad;
      wwm_ctx.fillRect(wwm_x, wwm_y, wwm_barW, wwm_h);
      wwm_ctx.fillStyle = '#666';
      wwm_ctx.font = '11px sans-serif';
      wwm_ctx.textAlign = 'center';
      wwm_ctx.fillText(wwm_labels[wwm_i], wwm_x + wwm_barW / 2, h - 12);
      wwm_ctx.fillStyle = '#333';
      wwm_ctx.fillText(wwm_formatCount(wwm_v), wwm_x + wwm_barW / 2, wwm_y - 5);
    });
    if (wwm_anim < 1) { wwm_anim += 0.05; requestAnimationFrame(wwm_frame); }
  }
  wwm_frame();
}

// canvas 画饼图
function wwm_drawPie(wwm_canvasId, wwm_data, wwm_labels) {
  const wwm_cv = document.getElementById(wwm_canvasId);
  if (!wwm_cv) return;
  const wwm_ctx = wwm_cv.getContext('2d');
  const w = wwm_cv.width, h = wwm_cv.height;
  wwm_ctx.clearRect(0, 0, w, h);
  const wwm_total = wwm_data.reduce((a, b) => a + b, 0) || 1;
  const wwm_colors = ['#ff2d78', '#667eea', '#f5576c', '#43e97b', '#fa709a', '#feca57'];
  let wwm_anim = 0;
  function wwm_frame() {
    wwm_ctx.clearRect(0, 0, w, h);
    let wwm_ang0 = -Math.PI / 2;
    wwm_data.forEach((wwm_v, wwm_i) => {
      const wwm_ang = (wwm_v / wwm_total) * Math.PI * 2 * Math.min(wwm_anim, 1);
      wwm_ctx.beginPath();
      wwm_ctx.moveTo(w / 2, h / 2);
      wwm_ctx.arc(w / 2, h / 2, Math.min(w, h) / 2 - 20, wwm_ang0, wwm_ang0 + wwm_ang);
      wwm_ctx.closePath();
      wwm_ctx.fillStyle = wwm_colors[wwm_i % wwm_colors.length];
      wwm_ctx.fill();
      wwm_ang0 += wwm_ang;
    });
    // 图例（每帧重绘，避免被 clearRect 清除）
    let wwm_ly = 14;
    wwm_labels.forEach((wwm_l, wwm_i) => {
      wwm_ctx.fillStyle = wwm_colors[wwm_i % wwm_colors.length];
      wwm_ctx.fillRect(w - 110, wwm_ly, 12, 12);
      wwm_ctx.fillStyle = '#333';
      wwm_ctx.font = '12px sans-serif';
      wwm_ctx.textAlign = 'left';
      wwm_ctx.fillText(`${wwm_l} (${wwm_data[wwm_i]})`, w - 92, wwm_ly + 10);
      wwm_ly += 20;
    });
    if (wwm_anim < 1) { wwm_anim += 0.05; requestAnimationFrame(wwm_frame); }
  }
  wwm_frame();
}
