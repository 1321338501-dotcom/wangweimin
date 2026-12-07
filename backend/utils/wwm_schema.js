/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash */
'use strict';

// 启动自检：表不存在就建，空表补测试数据
const { wwm_pool } = require('../db');
const crypto = require('crypto');

// 密码 md5 加密
function wwm_md5(wwm_s) {
  return crypto.createHash('md5').update(wwm_s).digest('hex');
}

const wwm_songsSeed = [
  ['晴天','周杰伦','叶惠美','images/song-01.png','269','流行',128000000,'故事的小黄花 从出生那年就飘着...','2026-01-01 00:00:00'],
  ['起风了','买辣椒也用券起风了','起风了','images/song-02.png','325','流行',89000000,'这一路上走走停停 顺着少年漂流的痕迹...','2026-01-02 00:00:00'],
  ['海阔天空','Beyond','海阔天空','images/song-03.png','326','摇滚',210000000,'今天我 寒夜里看雪飘过...','2026-01-03 00:00:00'],
  ['稻香','周杰伦','魔杰座','images/song-04.png','223','流行',156000000,'对这个世界如果你有太多的抱怨...','2026-01-04 00:00:00'],
  ['平凡之路','朴树','猎户星座','images/song-05.png','304','民谣',98000000,'徘徊着的 在路上的 你要走吗...','2026-01-05 00:00:00'],
  ['光年之外','邓紫棋','光年之外','images/song-06.png','235','流行',76000000,'感受停在我发端的指尖...','2026-01-06 00:00:00'],
  ['夜曲','周杰伦','十一月的萧邦','images/song-01.png','227','流行',134000000,'一群嗜血的蚂蚁 被腐肉所吸引...','2026-01-07 00:00:00'],
  ['青花瓷','周杰伦','我很忙','images/song-02.png','238','流行',189000000,'素胚勾勒出青花笔锋浓转淡...','2026-01-08 00:00:00'],
  ['十年','陈奕迅','黑白灰','images/song-03.png','205','流行',145000000,'如果那两个字没有颤抖 我不会发现我难受...','2026-01-09 00:00:00'],
  ['后来','刘若英','我等你','images/song-04.png','336','流行',112000000,'后来 我总算学会了如何去爱...','2026-01-10 00:00:00']
];

const wwm_playlistsSeed = [
  ['华语流行热歌榜','精选华语乐坛最受欢迎的流行歌曲','images/cover-01.png','1,2,4,7,8',5230000,'2026-01-01 00:00:00'],
  ['经典摇滚典藏','Beyond 等摇滚经典，热血与情怀并存','images/cover-02.png','3,5',1890000,'2026-01-02 00:00:00'],
  ['周杰伦精选','从叶惠美到我很忙，周董金曲合集','images/cover-03.png','1,4,7,8',3450000,'2026-01-03 00:00:00'],
  ['深夜治愈系','一个人安静听歌的夜晚','images/cover-04.png','5,6,10',2100000,'2026-01-04 00:00:00'],
  ['粤语经典','港乐黄金年代的回忆','images/cover-05.png','3,9',1560000,'2026-01-05 00:00:00'],
  ['青春回忆杀','那些年我们一起听过的歌','images/cover-06.png','1,2,9,10',2780000,'2026-01-06 00:00:00']
];

const wwm_usersSeed = [
  ['admin', wwm_md5('admin123'), '管理员', 'images/song-01.png', '2026-01-01 00:00:00'],
  ['wangwm', wwm_md5('123456'), '王伟民', 'images/song-02.png', '2026-01-02 00:00:00'],
  ['musicfan', wwm_md5('music123'), '音乐发烧友', 'images/song-03.png', '2026-01-03 00:00:00'],
  ['nightowl', wwm_md5('night123'), '夜猫子', 'images/song-04.png', '2026-01-04 00:00:00'],
  ['rocker', wwm_md5('rock123'), '摇滚青年', 'images/song-05.png', '2026-01-05 00:00:00'],
  ['folklover', wwm_md5('folk123'), '民谣爱好者', 'images/song-06.png', '2026-01-06 00:00:00']
];

const wwm_commentsSeed = [
  [1, 2, '每次听晴天都想起高中的夏天', '2026-01-05 10:30:00'],
  [1, 3, '周杰伦永远的神！', '2026-01-06 14:20:00'],
  [2, 4, '起风了，泪目了', '2026-01-07 09:15:00'],
  [3, 5, 'Beyond 经典永流传', '2026-01-08 16:40:00'],
  [4, 2, '稻香治愈一切', '2026-01-09 11:00:00'],
  [5, 6, '朴树的歌总能让人安静下来', '2026-01-10 22:30:00'],
  [8, 3, '青花瓷的词太美了', '2026-01-11 08:50:00'],
  [9, 4, '十年，听到就想哭', '2026-01-12 19:10:00']
];

async function wwm_ensureSchema() {
  // 歌曲表
  await wwm_pool.query(
    'CREATE TABLE IF NOT EXISTS wwm_songs (' +
    'id INT UNSIGNED NOT NULL AUTO_INCREMENT, title VARCHAR(200) NOT NULL,' +
    'artist VARCHAR(100) NOT NULL DEFAULT "", album VARCHAR(200) NOT NULL DEFAULT "",' +
    'cover VARCHAR(500) NOT NULL DEFAULT "", duration VARCHAR(20) NOT NULL DEFAULT "0",' +
    'category VARCHAR(50) NOT NULL DEFAULT "", play_count BIGINT NOT NULL DEFAULT 0,' +
    'lyrics TEXT, create_time DATETIME NOT NULL, PRIMARY KEY (id), KEY idx_title (title), KEY idx_artist (artist)' +
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4'
  );
  // 歌单表
  await wwm_pool.query(
    'CREATE TABLE IF NOT EXISTS wwm_playlists (' +
    'id INT UNSIGNED NOT NULL AUTO_INCREMENT, name VARCHAR(200) NOT NULL,' +
    'description VARCHAR(500) NOT NULL DEFAULT "", cover VARCHAR(500) NOT NULL DEFAULT "",' +
    'song_ids VARCHAR(500) NOT NULL DEFAULT "", play_count BIGINT NOT NULL DEFAULT 0,' +
    'create_time DATETIME NOT NULL, PRIMARY KEY (id), KEY idx_name (name)' +
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4'
  );
  // 用户表
  await wwm_pool.query(
    'CREATE TABLE IF NOT EXISTS wwm_users (' +
    'id INT UNSIGNED NOT NULL AUTO_INCREMENT, username VARCHAR(50) NOT NULL UNIQUE,' +
    'password VARCHAR(64) NOT NULL, nickname VARCHAR(50) NOT NULL DEFAULT "",' +
    'avatar VARCHAR(500) NOT NULL DEFAULT "", create_time DATETIME NOT NULL,' +
    'PRIMARY KEY (id), KEY idx_username (username)' +
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4'
  );
  // 收藏表
  await wwm_pool.query(
    'CREATE TABLE IF NOT EXISTS wwm_favorites (' +
    'id INT UNSIGNED NOT NULL AUTO_INCREMENT, user_id INT UNSIGNED NOT NULL,' +
    'song_id INT UNSIGNED NOT NULL, create_time DATETIME NOT NULL,' +
    'PRIMARY KEY (id), UNIQUE KEY uk_user_song (user_id, song_id)' +
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4'
  );
  // 评论表
  await wwm_pool.query(
    'CREATE TABLE IF NOT EXISTS wwm_comments (' +
    'id INT UNSIGNED NOT NULL AUTO_INCREMENT, song_id INT UNSIGNED NOT NULL,' +
    'user_id INT UNSIGNED NOT NULL, content VARCHAR(500) NOT NULL,' +
    'create_time DATETIME NOT NULL, PRIMARY KEY (id), KEY idx_song (song_id)' +
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4'
  );

  // 补测试数据
  const [wwm_s] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_songs');
  if (wwm_s[0].wwm_total === 0) {
    await wwm_pool.query(
      'INSERT INTO wwm_songs (title, artist, album, cover, duration, category, play_count, lyrics, create_time) VALUES ?',
      [wwm_songsSeed]
    );
  }
  const [wwm_p] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_playlists');
  if (wwm_p[0].wwm_total === 0) {
    await wwm_pool.query(
      'INSERT INTO wwm_playlists (name, description, cover, song_ids, play_count, create_time) VALUES ?',
      [wwm_playlistsSeed]
    );
  }
  const [wwm_u] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_users');
  if (wwm_u[0].wwm_total === 0) {
    await wwm_pool.query(
      'INSERT INTO wwm_users (username, password, nickname, avatar, create_time) VALUES ?',
      [wwm_usersSeed]
    );
  }
  const [wwm_c] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_comments');
  if (wwm_c[0].wwm_total === 0) {
    await wwm_pool.query(
      'INSERT INTO wwm_comments (song_id, user_id, content, create_time) VALUES ?',
      [wwm_commentsSeed]
    );
  }

  const [wwm_s2] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_songs');
  const [wwm_p2] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_playlists');
  const [wwm_u2] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_users');
  console.log('[schema] 音乐表就绪：songs ' + wwm_s2[0].wwm_total + '，playlists ' + wwm_p2[0].wwm_total + '，users ' + wwm_u2[0].wwm_total);
}

module.exports = { wwm_ensureSchema, wwm_md5 };
