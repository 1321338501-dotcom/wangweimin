/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-11-19 | 大模型：DeepSeek-V4.1-Flash */

(function () {
  'use strict';

  /* ===== canvas 背景粒子动画 ===== */
  var wwm_canvas = document.getElementById('wwm_canvas');
  var wwm_ctx = wwm_canvas.getContext('2d');
  var wwm_dots = [];
  var wwm_w = 0;
  var wwm_h = 0;

  function wwm_resize() {
    var wwm_dpr = window.devicePixelRatio || 1;
    wwm_w = window.innerWidth;
    wwm_h = window.innerHeight;
    wwm_canvas.width = wwm_w * wwm_dpr;
    wwm_canvas.height = wwm_h * wwm_dpr;
    wwm_canvas.style.width = wwm_w + 'px';
    wwm_canvas.style.height = wwm_h + 'px';
    wwm_ctx.setTransform(wwm_dpr, 0, 0, wwm_dpr, 0, 0);
  }

  function wwm_initDots() {
    var wwm_count = Math.min(90, Math.round(wwm_w * wwm_h / 16000));
    wwm_dots = [];
    for (var wwm_i = 0; wwm_i < wwm_count; wwm_i++) {
      wwm_dots.push({
        wwm_x: Math.random() * wwm_w,
        wwm_y: Math.random() * wwm_h,
        wwm_vx: (Math.random() - 0.5) * 0.45,
        wwm_vy: (Math.random() - 0.5) * 0.45,
        wwm_r: Math.random() * 1.6 + 1
      });
    }
  }

  function wwm_draw() {
    wwm_ctx.clearRect(0, 0, wwm_w, wwm_h);

    for (var wwm_i = 0; wwm_i < wwm_dots.length; wwm_i++) {
      var wwm_d = wwm_dots[wwm_i];
      wwm_d.wwm_x += wwm_d.wwm_vx;
      wwm_d.wwm_y += wwm_d.wwm_vy;

      if (wwm_d.wwm_x < 0 || wwm_d.wwm_x > wwm_w) { wwm_d.wwm_vx *= -1; }
      if (wwm_d.wwm_y < 0 || wwm_d.wwm_y > wwm_h) { wwm_d.wwm_vy *= -1; }

      wwm_ctx.beginPath();
      wwm_ctx.arc(wwm_d.wwm_x, wwm_d.wwm_y, wwm_d.wwm_r, 0, Math.PI * 2);
      wwm_ctx.fillStyle = 'rgba(20, 85, 217, 0.55)';
      wwm_ctx.fill();

      for (var wwm_j = wwm_i + 1; wwm_j < wwm_dots.length; wwm_j++) {
        var wwm_o = wwm_dots[wwm_j];
        var wwm_dx = wwm_d.wwm_x - wwm_o.wwm_x;
        var wwm_dy = wwm_d.wwm_y - wwm_o.wwm_y;
        var wwm_dist = Math.sqrt(wwm_dx * wwm_dx + wwm_dy * wwm_dy);
        if (wwm_dist < 120) {
          wwm_ctx.beginPath();
          wwm_ctx.moveTo(wwm_d.wwm_x, wwm_d.wwm_y);
          wwm_ctx.lineTo(wwm_o.wwm_x, wwm_o.wwm_y);
          wwm_ctx.strokeStyle = 'rgba(16, 37, 74, ' + (0.16 * (1 - wwm_dist / 120)) + ')';
          wwm_ctx.lineWidth = 1;
          wwm_ctx.stroke();
        }
      }
    }

    window.requestAnimationFrame(wwm_draw);
  }

  wwm_resize();
  wwm_initDots();
  wwm_draw();

  window.addEventListener('resize', function () {
    wwm_resize();
    wwm_initDots();
  });

  /* ===== 服务状态检测 ===== */
  var wwm_healthBox = document.getElementById('wwmHealth');
  var wwm_healthLink = document.getElementById('wwmHealthLink');
  var wwm_apiBase = location.origin === 'null' || location.protocol === 'file:' ? 'http://localhost:8617' : location.origin;
  wwm_healthLink.href = wwm_apiBase + '/api/health';
  wwm_healthLink.textContent = wwm_apiBase + '/api/health';

  wwm_fetchJSON(wwm_apiBase + '/api/health').then(function (wwm_res) {
    if (wwm_res.code !== 0) { throw new Error(wwm_res.msg); }
    var wwm_d = wwm_res.data;
    wwm_healthBox.className = 'wwm_result wwm_result--ok';
    wwm_healthBox.textContent =
      '服务正常 · 端口 ' + wwm_d.wwm_port +
      ' · Node ' + wwm_d.wwm_node +
      ' · 数据库 ' + wwm_d.wwm_database +
      ' · ' + wwm_d.wwm_name + ' ' + wwm_d.wwm_student_id;
  }).catch(function (wwm_err) {
    console.error('[health] ' + wwm_err.message);
    wwm_healthBox.className = 'wwm_result wwm_result--err';
    wwm_healthBox.textContent = '服务未启动或接口异常：' + wwm_err.message + '（请双击根目录 start.bat）';
  });
})();
