/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-10 | 大模型：DeepSeek-V4.1-Flash
   功能：播放功能单元测试 —— 播放按钮生成、播放器逻辑（VM 隔离运行）、WAV 音频合法性、播放页结构。
   说明：公共脚本在 Node vm 中配合最小 DOM/Audio 桩运行，无需浏览器与额外依赖。 */
'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const wwm_FRONT = path.join(__dirname, '..', '..', 'frontend');
const wwm_COMMON = fs.readFileSync(path.join(wwm_FRONT, 'js', 'wwm_common.js'), 'utf8');

// 最小 DOM/Audio 桩：让公共脚本在 Node 中可执行,并记录状态
function wwm_createEnv() {
  const wwm_els = {};
  const wwm_makeEl = () => ({
    innerHTML: '', textContent: '', src: '', style: {}, dataset: {},
    classList: { wwm_list: [], add(c) { if (!this.wwm_list.includes(c)) this.wwm_list.push(c); },
      remove(c) { this.wwm_list = this.wwm_list.filter(x => x !== c); },
      contains(c) { return this.wwm_list.includes(c); } },
    addEventListener() {}
  });
  const wwm_document = {
    listeners: {},
    createElement: () => wwm_makeEl(),
    getElementById: (wwm_id) => {
      if (!wwm_els[wwm_id]) wwm_els[wwm_id] = wwm_makeEl();
      return wwm_els[wwm_id];
    },
    addEventListener(wwm_type, wwm_fn) { wwm_document.listeners[wwm_type] = wwm_fn; },
    body: { appendChild() {}, classList: { wwm_list: [], add(c) { this.wwm_list.push(c); },
      remove(c) { this.wwm_list = this.wwm_list.filter(x => x !== c); },
      contains(c) { return this.wwm_list.includes(c); } } }
  };
  // Audio 桩：记录 src、播放状态与事件监听
  class wwm_FakeAudio {
    constructor() {
      this.src = ''; this.paused = true; this.duration = 10; this.currentTime = 0;
      this.listeners = {}; this.volume = 1; this.loop = false; this.preload = '';
    }
    addEventListener(wwm_type, wwm_fn) { (this.listeners[wwm_type] = this.listeners[wwm_type] || []).push(wwm_fn); }
    play() { this.paused = false; (this.listeners.play || []).forEach(f => f()); return Promise.resolve(); }
    pause() { this.paused = true; (this.listeners.pause || []).forEach(f => f()); }
  }
  const wwm_context = {
    document: wwm_document,
    console: { log() {}, error() {} },
    localStorage: { wwm_store: {}, getItem(k) { return this.wwm_store[k] ?? null; },
      setItem(k, v) { this.wwm_store[k] = String(v); }, removeItem(k) { delete this.wwm_store[k]; } },
    fetch: async () => ({ json: async () => ({ code: 0, data: null }) }),
    Audio: wwm_FakeAudio,
    setTimeout, setInterval, clearInterval, URLSearchParams
  };
  vm.createContext(wwm_context);
  vm.runInContext(wwm_COMMON, wwm_context);
  return { wwm_context, wwm_els, wwm_document };
}

test('播放按钮：wwm_playBtn 生成完整 data 属性', () => {
  const { wwm_context } = wwm_createEnv();
  const wwm_html = wwm_context.wwm_playBtn({ id: 7, title: '青花瓷', artist: '周杰伦', cover: 'images/covers/wwm_cover_8.svg' });
  assert.match(wwm_html, /class="wwm-play-btn"/);
  assert.match(wwm_html, /data-wwm_id="7"/);
  assert.match(wwm_html, /data-wwm_title="青花瓷"/);
  assert.match(wwm_html, /data-wwm_artist="周杰伦"/);
  assert.match(wwm_html, /data-wwm_cover="images\/covers\/wwm_cover_8.svg"/);
});

test('播放逻辑：点击播放会设置音频地址与迷你播放条信息', () => {
  const { wwm_context, wwm_els, wwm_document } = wwm_createEnv();
  wwm_context.wwm_playSong({ id: 8, title: '青花瓷', artist: '周杰伦', cover: 'images/covers/wwm_cover_8.svg' });
  const wwm_audio = wwm_context.wwm_audio;
  assert.strictEqual(wwm_audio.src, 'audio/wwm_song_8.wav', '音频地址不正确');
  assert.strictEqual(wwm_audio.paused, false, '音频未开始播放');
  assert.strictEqual(wwm_els['wwm_mini_title'].textContent, '青花瓷');
  assert.strictEqual(wwm_els['wwm_mini_artist'].textContent, '周杰伦');
  assert.ok(wwm_els['wwm_mini'].classList.contains('show'), '迷你播放条未显示');
  assert.ok(wwm_document.body.classList.contains('wwm-has-mini'), '页面未预留播放条空间');
});

test('播放逻辑：重复点击同一首歌在播放与暂停间切换', () => {
  const { wwm_context } = wwm_createEnv();
  const wwm_song = { id: 9, title: '稻香', artist: '周杰伦', cover: 'images/covers/wwm_cover_9.svg' };
  wwm_context.wwm_playSong(wwm_song);
  assert.strictEqual(wwm_context.wwm_audio.paused, false);
  wwm_context.wwm_playSong(wwm_song);
  assert.strictEqual(wwm_context.wwm_audio.paused, true, '再次点击未暂停');
  wwm_context.wwm_playSong(wwm_song);
  assert.strictEqual(wwm_context.wwm_audio.paused, false, '第三次点击未恢复播放');
});

test('播放逻辑：切换到新歌时更新音频地址', () => {
  const { wwm_context } = wwm_createEnv();
  wwm_context.wwm_playSong({ id: 1, title: '晴天', artist: '周杰伦', cover: 'images/covers/wwm_cover_1.svg' });
  assert.strictEqual(wwm_context.wwm_audio.src, 'audio/wwm_song_1.wav');
  wwm_context.wwm_playSong({ id: 2, title: '起风了', artist: '买辣椒也用券', cover: 'images/covers/wwm_cover_2.svg' });
  assert.strictEqual(wwm_context.wwm_audio.src, 'audio/wwm_song_2.wav');
  assert.strictEqual(wwm_context.wwm_playingId, 2);
});

test('播放量格式化：万 / 亿 / 原值', () => {
  const { wwm_context } = wwm_createEnv();
  assert.strictEqual(wwm_context.wwm_formatCount(999), 999);
  assert.strictEqual(wwm_context.wwm_formatCount(2100000), '210.0万');
  assert.strictEqual(wwm_context.wwm_formatCount(210000000), '2.1亿');
});

test('音频文件：WAV 头合法（PCM / 8kHz / 单声道 / 16bit）', () => {
  const wwm_file = path.join(wwm_FRONT, 'audio', 'wwm_song_1.wav');
  const wwm_buf = fs.readFileSync(wwm_file);
  assert.strictEqual(wwm_buf.toString('ascii', 0, 4), 'RIFF');
  assert.strictEqual(wwm_buf.toString('ascii', 8, 12), 'WAVE');
  assert.strictEqual(wwm_buf.toString('ascii', 12, 16), 'fmt ');
  assert.strictEqual(wwm_buf.readUInt16LE(20), 1, '不是 PCM 格式');
  assert.strictEqual(wwm_buf.readUInt16LE(22), 1, '应为单声道');
  assert.strictEqual(wwm_buf.readUInt32LE(24), 8000, '采样率应为 8000');
  assert.strictEqual(wwm_buf.readUInt16LE(34), 16, '位深应为 16');
  assert.strictEqual(wwm_buf.toString('ascii', 36, 40), 'data');
});

test('音频文件：时长约 10 秒且不是静音', () => {
  const wwm_buf = fs.readFileSync(path.join(wwm_FRONT, 'audio', 'wwm_song_1.wav'));
  const wwm_dataSize = wwm_buf.readUInt32LE(40);
  const wwm_seconds = wwm_dataSize / 2 / 8000;
  assert.ok(Math.abs(wwm_seconds - 10) < 0.2, '音频时长异常：' + wwm_seconds);
  let wwm_peak = 0;
  for (let wwm_i = 44; wwm_i < wwm_buf.length; wwm_i += 2) {
    wwm_peak = Math.max(wwm_peak, Math.abs(wwm_buf.readInt16LE(wwm_i)));
  }
  assert.ok(wwm_peak > 3000, '音频振幅过低，可能是静音');
});

test('音频与歌曲：编号一一对应且文件可读', () => {
  const wwm_files = fs.readdirSync(path.join(wwm_FRONT, 'audio')).filter(wwm_f => wwm_f.endsWith('.wav'));
  assert.ok(wwm_files.length >= 79, '音频数量不足');
  // 抽查头尾与中段，确认每条音频都对应歌曲编号
  [1, 20, 40, 60, 79].forEach(wwm_id => {
    const wwm_file = path.join(wwm_FRONT, 'audio', 'wwm_song_' + wwm_id + '.wav');
    assert.ok(fs.existsSync(wwm_file), '缺少音频 wwm_song_' + wwm_id);
    assert.ok(fs.statSync(wwm_file).size > 100000, '音频 wwm_song_' + wwm_id + ' 体积异常');
  });
});

test('播放页：使用真实音频并绑定进度与切歌事件', () => {
  const wwm_html = fs.readFileSync(path.join(wwm_FRONT, 'player.html'), 'utf8');
  assert.match(wwm_html, /new Audio\(\)/);
  assert.match(wwm_html, /preload = 'metadata'/);
  assert.match(wwm_html, /audio\/wwm_song_/);
  assert.match(wwm_html, /'timeupdate'/);
  assert.match(wwm_html, /'loadedmetadata'/);
  assert.match(wwm_html, /wwm_nextSong/);
  assert.match(wwm_html, /wwm-player__disc/);
});

test('列表播放入口：公共脚本完成事件委托且样式存在', () => {
  const wwm_css = fs.readFileSync(path.join(wwm_FRONT, 'css', 'wwm_style.css'), 'utf8');
  assert.match(wwm_COMMON, /closest\('\.wwm-play-btn'\)/);
  assert.match(wwm_COMMON, /wwm_playSong/);
  assert.match(wwm_css, /\.wwm-play-btn/);
  assert.match(wwm_css, /\.wwm-mini\b/);
  assert.match(wwm_css, /\.wwm-mini__progress/);
});
