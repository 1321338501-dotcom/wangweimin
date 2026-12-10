/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-10 | 大模型：DeepSeek-V4.1-Flash
   功能：新增页面单元测试 —— 校验播放页/排行榜/乐库/电台/商城的结构规范与所依赖接口。
   说明：使用 Node 内置 node:test，无需额外依赖；接口用例需先启动后端（默认 http://localhost:8617）。 */
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const wwm_BASE = process.env.WWM_BASE_URL || 'http://localhost:8617';
const wwm_FRONT = path.join(__dirname, '..', '..', 'frontend');

// 读取页面源码
function wwm_read(wwm_name) {
  return fs.readFileSync(path.join(wwm_FRONT, wwm_name), 'utf8');
}

// 发起接口请求
async function wwm_api(wwm_url, wwm_options = {}) {
  const wwm_res = await fetch(wwm_BASE + '/api' + wwm_url, wwm_options);
  const wwm_json = await wwm_res.json();
  return { wwm_status: wwm_res.status, wwm_body: wwm_json };
}

// 新增页面清单：文件名 / 页面标志 / 关键接口或脚本特征
const wwm_PAGES = [
  { wwm_file: 'player.html',  wwm_mark: 'wwm-player__disc', wwm_need: ['/songs?size=50', '/favorites'] },
  { wwm_file: 'rank.html',    wwm_mark: 'wwm-rank-top',     wwm_need: ['sort=new', 'category='] },
  { wwm_file: 'library.html', wwm_mark: 'wwm-lib-grid',     wwm_need: ['category=', 'search.html?keyword='] },
  { wwm_file: 'radio.html',   wwm_mark: 'wwm-radio-item',   wwm_need: ['wwm_randomPick', '/favorites'] },
  { wwm_file: 'mall.html',    wwm_mark: 'wwm-good',         wwm_need: ['wwm_coin', 'localStorage'] }
];

test('新增页面：文件头信息与公共脚本规范', () => {
  wwm_PAGES.forEach(({ wwm_file }) => {
    const wwm_html = wwm_read(wwm_file);
    assert.match(wwm_html, /姓名：王伟民/, wwm_file + ' 缺少姓名注释');
    assert.match(wwm_html, /学号：24001010617/, wwm_file + ' 缺少学号注释');
    assert.match(wwm_html, /大模型：/, wwm_file + ' 缺少大模型注释');
    assert.match(wwm_html, /js\/wwm_common\.js/, wwm_file + ' 未引入公共脚本');
    assert.match(wwm_html, /wwm_renderTabbar/, wwm_file + ' 未渲染底部导航');
  });
});

test('新增页面：禁止外部 CDN 与关键结构', () => {
  wwm_PAGES.forEach(({ wwm_file, wwm_mark, wwm_need }) => {
    const wwm_html = wwm_read(wwm_file);
    assert.ok(!/<script[^>]+src="https?:/i.test(wwm_html), wwm_file + ' 引入了外部脚本');
    assert.ok(!/<link[^>]+href="https?:/i.test(wwm_html), wwm_file + ' 引入了外部样式');
    assert.ok(wwm_html.includes(wwm_mark), wwm_file + ' 缺少关键结构 class=' + wwm_mark);
    wwm_need.forEach(wwm_kw => {
      assert.ok(wwm_html.includes(wwm_kw), wwm_file + ' 缺少关键字：' + wwm_kw);
    });
  });
});

test('页面可访问：5 个新页面均返回 200', async () => {
  for (const { wwm_file } of wwm_PAGES) {
    const wwm_res = await fetch(wwm_BASE + '/' + wwm_file);
    assert.strictEqual(wwm_res.status, 200, wwm_file + ' 无法访问');
  }
});

test('播放页接口：歌曲列表与歌曲详情', async () => {
  const wwm_list = await wwm_api('/songs?size=50');
  assert.strictEqual(wwm_list.wwm_body.code, 0);
  assert.ok(wwm_list.wwm_body.data.list.length > 0, '播放列表为空');
  const wwm_song = wwm_list.wwm_body.data.list[0];
  ['id', 'title', 'artist', 'cover', 'duration'].forEach(wwm_k => {
    assert.ok(wwm_k in wwm_song, '歌曲缺少字段 ' + wwm_k);
  });
  const wwm_detail = await wwm_api('/songs/' + wwm_song.id);
  assert.strictEqual(wwm_detail.wwm_body.code, 0);
  assert.ok(wwm_detail.wwm_body.data.duration > 0, '歌曲时长异常');
});

test('排行榜接口：热歌按播放量倒序、新歌按发行时间倒序', async () => {
  const wwm_hot = await wwm_api('/songs?size=10');
  const wwm_hotList = wwm_hot.wwm_body.data.list;
  assert.ok(wwm_hotList.length >= 2);
  for (let wwm_i = 1; wwm_i < wwm_hotList.length; wwm_i++) {
    assert.ok(Number(wwm_hotList[wwm_i - 1].play_count) >= Number(wwm_hotList[wwm_i].play_count), '热歌榜未按播放量降序');
  }
  const wwm_new = await wwm_api('/songs?sort=new&size=10');
  const wwm_newList = wwm_new.wwm_body.data.list;
  for (let wwm_i = 1; wwm_i < wwm_newList.length; wwm_i++) {
    assert.ok(new Date(wwm_newList[wwm_i - 1].create_time) >= new Date(wwm_newList[wwm_i].create_time), '新歌榜未按时间降序');
  }
});

test('乐库接口：分类筛选只返回对应分类', async () => {
  const wwm_res = await wwm_api('/songs?category=' + encodeURIComponent('摇滚') + '&size=50');
  assert.strictEqual(wwm_res.wwm_body.code, 0);
  assert.ok(wwm_res.wwm_body.data.list.length > 0, '摇滚分类无数据');
  wwm_res.wwm_body.data.list.forEach(wwm_s => {
    assert.strictEqual(wwm_s.category, '摇滚', '分类筛选结果包含非摇滚歌曲');
  });
});

test('搜索接口：关键词命中歌手歌曲', async () => {
  const wwm_res = await wwm_api('/songs/search?keyword=' + encodeURIComponent('周杰伦'));
  assert.strictEqual(wwm_res.wwm_body.code, 0);
  assert.ok(wwm_res.wwm_body.data.total > 0, '周杰伦搜索无结果');
});

test('电台/播放页接口：未登录收藏返回 401', async () => {
  const wwm_res = await fetch(wwm_BASE + '/api/favorites', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ songId: 1 })
  });
  assert.strictEqual(wwm_res.status, 401, '未登录收藏未被拦截');
});

test('电台/播放页接口：登录后收藏与取消收藏闭环', async () => {
  const wwm_login = await wwm_api('/user/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'wangwm', password: '123456' })
  });
  assert.strictEqual(wwm_login.wwm_body.code, 0, '测试账号登录失败');
  const wwm_token = wwm_login.wwm_body.data.token;
  const wwm_headers = { 'Content-Type': 'application/json', Authorization: 'Bearer ' + wwm_token };

  // 选择最后一首歌，先查询是否已收藏，避免破坏原有数据
  const wwm_all = await wwm_api('/songs?size=50');
  const wwm_songId = wwm_all.wwm_body.data.list[wwm_all.wwm_body.data.list.length - 1].id;
  const wwm_before = await wwm_api('/favorites', { headers: wwm_headers });
  const wwm_has = wwm_before.wwm_body.data.list.some(wwm_s => wwm_s.id === wwm_songId);
  assert.strictEqual(wwm_has, false, '测试歌曲已被收藏，请更换测试数据');

  const wwm_add = await wwm_api('/favorites', { method: 'POST', headers: wwm_headers, body: JSON.stringify({ songId: wwm_songId }) });
  assert.strictEqual(wwm_add.wwm_body.code, 0, '收藏失败');

  const wwm_after = await wwm_api('/favorites', { headers: wwm_headers });
  assert.ok(wwm_after.wwm_body.data.list.some(wwm_s => wwm_s.id === wwm_songId), '收藏未生效');

  const wwm_del = await wwm_api('/favorites/' + wwm_songId, { method: 'DELETE', headers: wwm_headers });
  assert.strictEqual(wwm_del.wwm_body.code, 0, '取消收藏失败');

  const wwm_final = await wwm_api('/favorites', { headers: wwm_headers });
  assert.ok(!wwm_final.wwm_body.data.list.some(wwm_s => wwm_s.id === wwm_songId), '取消收藏未生效');
});

test('曲库资源：每首歌都有主题封面与本地音频', async () => {
  const wwm_all = [];
  for (const wwm_page of [1, 2]) {
    const wwm_res = await wwm_api('/songs?page=' + wwm_page + '&size=50');
    wwm_all.push(...wwm_res.wwm_body.data.list);
  }
  assert.ok(wwm_all.length > 0, '曲库为空');
  wwm_all.forEach(wwm_s => {
    assert.ok(fs.existsSync(path.join(wwm_FRONT, wwm_s.cover)), '缺少封面：' + wwm_s.title);
    assert.ok(fs.existsSync(path.join(wwm_FRONT, 'audio', 'wwm_song_' + wwm_s.id + '.wav')), '缺少音频：' + wwm_s.title);
  });
});

test('搜索覆盖：每位歌手的每首歌都能搜到', async () => {
  const wwm_all = [];
  for (const wwm_page of [1, 2]) {
    const wwm_res = await wwm_api('/songs?page=' + wwm_page + '&size=50');
    wwm_all.push(...wwm_res.wwm_body.data.list);
  }
  const wwm_artists = [...new Set(wwm_all.map(wwm_s => wwm_s.artist))];
  assert.ok(wwm_artists.length >= 15, '歌手数量不足');
  for (const wwm_artist of wwm_artists) {
    const wwm_expect = wwm_all.filter(wwm_s => wwm_s.artist === wwm_artist).length;
    const wwm_res = await wwm_api('/songs/search?keyword=' + encodeURIComponent(wwm_artist) + '&size=50');
    assert.ok(wwm_res.wwm_body.data.total >= wwm_expect, wwm_artist + ' 搜索结果少于其歌曲数');
  }
});

test('播放按钮：歌曲列表页面均已接入 wwm_playBtn', () => {
  ['index.html', 'list.html', 'search.html', 'library.html', 'rank.html', 'radio.html', 'detail.html'].forEach(wwm_file => {
    assert.ok(wwm_read(wwm_file).includes('wwm_playBtn'), wwm_file + ' 未接入播放按钮');
  });
});
