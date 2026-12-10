/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash */
'use strict';

const { wwm_pool } = require('../db');

// 歌曲列表（分页）
async function wwm_songList(wwm_req, wwm_res) {
  try {
    const wwm_page = Math.max(1, Number(wwm_req.query.page) || 1);
    const wwm_size = Math.min(50, Math.max(1, Number(wwm_req.query.size) || 10));
    const wwm_cat = wwm_req.query.category || '';
    let wwm_sql = 'SELECT id,title,artist,album,cover,duration,category,play_count,create_time FROM wwm_songs';
    const wwm_params = [];
    if (wwm_cat) { wwm_sql += ' WHERE category = ?'; wwm_params.push(wwm_cat); }
    // sort=new 按发行时间倒序（新歌速递），默认按播放量倒序
    wwm_sql += (wwm_req.query.sort === 'new')
      ? ' ORDER BY create_time DESC, id DESC LIMIT ? OFFSET ?'
      : ' ORDER BY play_count DESC LIMIT ? OFFSET ?';
    wwm_params.push(wwm_size, (wwm_page - 1) * wwm_size);
    const [wwm_list] = await wwm_pool.query(wwm_sql, wwm_params);
    const [wwm_count] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_songs' + (wwm_cat ? ' WHERE category = ?' : ''), wwm_cat ? [wwm_cat] : []);
    wwm_res.json({ code: 0, msg: 'ok', data: { total: wwm_count[0].wwm_total, page: wwm_page, size: wwm_size, list: wwm_list } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '歌曲列表读取失败：' + wwm_err.message, data: null });
  }
}

// 歌曲详情
async function wwm_songDetail(wwm_req, wwm_res) {
  try {
    const wwm_id = Number(wwm_req.params.id);
    const [wwm_rows] = await wwm_pool.query('SELECT * FROM wwm_songs WHERE id = ?', [wwm_id]);
    if (wwm_rows.length === 0) return wwm_res.status(404).json({ code: 404, msg: '歌曲不存在', data: null });
    await wwm_pool.query('UPDATE wwm_songs SET play_count = play_count + 1 WHERE id = ?', [wwm_id]);
    wwm_res.json({ code: 0, msg: 'ok', data: wwm_rows[0] });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '歌曲详情读取失败：' + wwm_err.message, data: null });
  }
}

// 搜索
async function wwm_songSearch(wwm_req, wwm_res) {
  try {
    const wwm_kw = (wwm_req.query.keyword || wwm_req.query.kw || '').trim();
    if (!wwm_kw) return wwm_res.json({ code: 0, msg: 'ok', data: { total: 0, list: [] } });
    const wwm_page = Math.max(1, Number(wwm_req.query.page) || 1);
    const wwm_size = Math.min(50, Math.max(1, Number(wwm_req.query.size) || 10));
    const wwm_like = `%${wwm_kw}%`;
    const [wwm_list] = await wwm_pool.query(
      'SELECT id,title,artist,album,cover,duration,category,play_count FROM wwm_songs WHERE title LIKE ? OR artist LIKE ? OR album LIKE ? ORDER BY play_count DESC LIMIT ? OFFSET ?',
      [wwm_like, wwm_like, wwm_like, wwm_size, (wwm_page - 1) * wwm_size]
    );
    const [wwm_count] = await wwm_pool.query(
      'SELECT COUNT(*) AS wwm_total FROM wwm_songs WHERE title LIKE ? OR artist LIKE ? OR album LIKE ?',
      [wwm_like, wwm_like, wwm_like]
    );
    wwm_res.json({ code: 0, msg: 'ok', data: { total: wwm_count[0].wwm_total, list: wwm_list } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '搜索失败：' + wwm_err.message, data: null });
  }
}

// 歌单列表
async function wwm_playlistList(wwm_req, wwm_res) {
  try {
    const [wwm_list] = await wwm_pool.query('SELECT id,name,description,cover,song_ids,play_count,create_time FROM wwm_playlists ORDER BY play_count DESC');
    wwm_res.json({ code: 0, msg: 'ok', data: { total: wwm_list.length, list: wwm_list } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '歌单列表读取失败：' + wwm_err.message, data: null });
  }
}

// 歌单详情
async function wwm_playlistDetail(wwm_req, wwm_res) {
  try {
    const wwm_id = Number(wwm_req.params.id);
    const [wwm_rows] = await wwm_pool.query('SELECT * FROM wwm_playlists WHERE id = ?', [wwm_id]);
    if (wwm_rows.length === 0) return wwm_res.status(404).json({ code: 404, msg: '歌单不存在', data: null });
    const wwm_pl = wwm_rows[0];
    const wwm_ids = wwm_pl.song_ids.split(',').map(Number).filter(Boolean);
    let wwm_songs = [];
    if (wwm_ids.length) {
      const [wwm_s] = await wwm_pool.query(`SELECT id,title,artist,album,cover,duration,play_count FROM wwm_songs WHERE id IN (${wwm_ids.map(() => '?').join(',')})`, wwm_ids);
      wwm_songs = wwm_s;
    }
    wwm_res.json({ code: 0, msg: 'ok', data: { ...wwm_pl, songs: wwm_songs } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '歌单详情读取失败：' + wwm_err.message, data: null });
  }
}

// 收藏歌曲
async function wwm_favoriteAdd(wwm_req, wwm_res) {
  try {
    const wwm_username = wwm_req.wwm_user.wwm_username;
    const wwm_songId = Number(wwm_req.body.songId);
    const [wwm_u] = await wwm_pool.query('SELECT id FROM wwm_users WHERE username = ?', [wwm_username]);
    if (wwm_u.length === 0) return wwm_res.status(404).json({ code: 404, msg: '用户不存在', data: null });
    await wwm_pool.query('INSERT IGNORE INTO wwm_favorites (user_id, song_id, create_time) VALUES (?, ?, NOW())', [wwm_u[0].id, wwm_songId]);
    wwm_res.json({ code: 0, msg: '收藏成功', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '收藏失败：' + wwm_err.message, data: null });
  }
}

// 收藏列表
async function wwm_favoriteList(wwm_req, wwm_res) {
  try {
    const wwm_username = wwm_req.wwm_user.wwm_username;
    const [wwm_u] = await wwm_pool.query('SELECT id FROM wwm_users WHERE username = ?', [wwm_username]);
    const [wwm_list] = await wwm_pool.query(
      'SELECT s.id,s.title,s.artist,s.album,s.cover,s.duration,s.play_count FROM wwm_favorites f JOIN wwm_songs s ON f.song_id = s.id WHERE f.user_id = ? ORDER BY f.create_time DESC',
      [wwm_u[0].id]
    );
    wwm_res.json({ code: 0, msg: 'ok', data: { total: wwm_list.length, list: wwm_list } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '收藏列表读取失败：' + wwm_err.message, data: null });
  }
}

// 取消收藏
async function wwm_favoriteDel(wwm_req, wwm_res) {
  try {
    const wwm_username = wwm_req.wwm_user.wwm_username;
    const wwm_songId = Number(wwm_req.params.songId);
    const [wwm_u] = await wwm_pool.query('SELECT id FROM wwm_users WHERE username = ?', [wwm_username]);
    await wwm_pool.query('DELETE FROM wwm_favorites WHERE user_id = ? AND song_id = ?', [wwm_u[0].id, wwm_songId]);
    wwm_res.json({ code: 0, msg: '已取消收藏', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '取消收藏失败：' + wwm_err.message, data: null });
  }
}

// 发表评论
async function wwm_commentAdd(wwm_req, wwm_res) {
  try {
    const wwm_username = wwm_req.wwm_user.wwm_username;
    const wwm_songId = Number(wwm_req.params.id);
    const wwm_content = (wwm_req.body.content || '').trim();
    if (!wwm_content) return wwm_res.status(400).json({ code: 400, msg: '评论内容不能为空', data: null });
    const [wwm_u] = await wwm_pool.query('SELECT id,nickname FROM wwm_users WHERE username = ?', [wwm_username]);
    await wwm_pool.query('INSERT INTO wwm_comments (song_id, user_id, content, create_time) VALUES (?, ?, ?, NOW())', [wwm_songId, wwm_u[0].id, wwm_content]);
    wwm_res.json({ code: 0, msg: '评论成功', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '评论失败：' + wwm_err.message, data: null });
  }
}

// 评论列表
async function wwm_commentList(wwm_req, wwm_res) {
  try {
    const wwm_songId = Number(wwm_req.params.id);
    const [wwm_list] = await wwm_pool.query(
      'SELECT c.id,c.content,c.create_time,u.nickname,u.avatar FROM wwm_comments c JOIN wwm_users u ON c.user_id = u.id WHERE c.song_id = ? ORDER BY c.create_time DESC',
      [wwm_songId]
    );
    wwm_res.json({ code: 0, msg: 'ok', data: { total: wwm_list.length, list: wwm_list } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '评论列表读取失败：' + wwm_err.message, data: null });
  }
}

module.exports = {
  wwm_songList, wwm_songDetail, wwm_songSearch,
  wwm_playlistList, wwm_playlistDetail,
  wwm_favoriteAdd, wwm_favoriteList, wwm_favoriteDel,
  wwm_commentAdd, wwm_commentList
};
