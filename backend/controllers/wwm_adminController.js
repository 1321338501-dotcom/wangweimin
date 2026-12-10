/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash */
'use strict';

const { wwm_pool } = require('../db');

// 仪表盘统计
async function wwm_stat(wwm_req, wwm_res) {
  try {
    const [wwm_s] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_songs');
    const [wwm_p] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_playlists');
    const [wwm_u] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_users');
    const [wwm_c] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_comments');
    const [wwm_top] = await wwm_pool.query('SELECT title, play_count FROM wwm_songs ORDER BY play_count DESC LIMIT 5');
    const [wwm_cat] = await wwm_pool.query('SELECT category, COUNT(*) AS wwm_count FROM wwm_songs GROUP BY category ORDER BY wwm_count DESC');
    wwm_res.json({
      code: 0, msg: 'ok',
      data: {
        song_count: wwm_s[0].wwm_total, playlist_count: wwm_p[0].wwm_total,
        user_count: wwm_u[0].wwm_total, comment_count: wwm_c[0].wwm_total,
        top_songs: wwm_top,
        category_count: wwm_cat.map(c => ({ category: c.category, count: c.wwm_count }))
      }
    });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '统计失败：' + wwm_err.message, data: null });
  }
}

// ===== 歌曲 CRUD =====
async function wwm_adminSongList(wwm_req, wwm_res) {
  try {
    const wwm_page = Math.max(1, Number(wwm_req.query.page) || 1);
    const wwm_size = Math.min(50, Math.max(1, Number(wwm_req.query.size) || 10));
    const wwm_kw = (wwm_req.query.keyword || wwm_req.query.kw || '').trim();
    let wwm_sql = 'SELECT * FROM wwm_songs';
    const wwm_params = [];
    if (wwm_kw) { wwm_sql += ' WHERE title LIKE ? OR artist LIKE ?'; wwm_params.push(`%${wwm_kw}%`, `%${wwm_kw}%`); }
    wwm_sql += ' ORDER BY id DESC LIMIT ? OFFSET ?';
    wwm_params.push(wwm_size, (wwm_page - 1) * wwm_size);
    const [wwm_list] = await wwm_pool.query(wwm_sql, wwm_params);
    const [wwm_count] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_songs' + (wwm_kw ? ' WHERE title LIKE ? OR artist LIKE ?' : ''), wwm_kw ? [`%${wwm_kw}%`, `%${wwm_kw}%`] : []);
    wwm_res.json({ code: 0, msg: 'ok', data: { total: wwm_count[0].wwm_total, list: wwm_list } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

async function wwm_adminSongAdd(wwm_req, wwm_res) {
  try {
    const { title, artist, album, cover, duration, category, lyrics } = wwm_req.body;
    if (!title) return wwm_res.status(400).json({ code: 400, msg: '歌曲名不能为空', data: null });
    const [wwm_r] = await wwm_pool.query(
      'INSERT INTO wwm_songs (title,artist,album,cover,duration,category,play_count,lyrics,create_time) VALUES (?,?,?,?,?,?,0,?,NOW())',
      [title, artist || '', album || '', cover || 'images/song-01.png', duration || '0', category || '流行', lyrics || '']
    );
    wwm_res.json({ code: 0, msg: '添加成功', data: { id: wwm_r.insertId } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

async function wwm_adminSongEdit(wwm_req, wwm_res) {
  try {
    const wwm_id = Number(wwm_req.params.id);
    const { title, artist, album, cover, duration, category, lyrics } = wwm_req.body;
    await wwm_pool.query(
      'UPDATE wwm_songs SET title=?,artist=?,album=?,cover=?,duration=?,category=?,lyrics=? WHERE id=?',
      [title, artist || '', album || '', cover || 'images/song-01.png', duration || '0', category || '流行', lyrics || '', wwm_id]
    );
    wwm_res.json({ code: 0, msg: '修改成功', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

async function wwm_adminSongDel(wwm_req, wwm_res) {
  try {
    const wwm_id = Number(wwm_req.params.id);
    await wwm_pool.query('DELETE FROM wwm_songs WHERE id = ?', [wwm_id]);
    wwm_res.json({ code: 0, msg: '删除成功', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

// ===== 歌单 CRUD =====
async function wwm_adminPlaylistList(wwm_req, wwm_res) {
  try {
    const wwm_page = Math.max(1, Number(wwm_req.query.page) || 1);
    const wwm_size = Math.min(50, Math.max(1, Number(wwm_req.query.size) || 10));
    const wwm_kw = (wwm_req.query.keyword || wwm_req.query.kw || '').trim();
    let wwm_sql = 'SELECT * FROM wwm_playlists';
    const wwm_params = [];
    if (wwm_kw) { wwm_sql += ' WHERE name LIKE ?'; wwm_params.push(`%${wwm_kw}%`); }
    wwm_sql += ' ORDER BY id DESC LIMIT ? OFFSET ?';
    wwm_params.push(wwm_size, (wwm_page - 1) * wwm_size);
    const [wwm_list] = await wwm_pool.query(wwm_sql, wwm_params);
    const [wwm_count] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_playlists' + (wwm_kw ? ' WHERE name LIKE ?' : ''), wwm_kw ? [`%${wwm_kw}%`] : []);
    wwm_res.json({ code: 0, msg: 'ok', data: { total: wwm_count[0].wwm_total, list: wwm_list } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

async function wwm_adminPlaylistAdd(wwm_req, wwm_res) {
  try {
    const { name, description, cover, song_ids } = wwm_req.body;
    if (!name) return wwm_res.status(400).json({ code: 400, msg: '歌单名不能为空', data: null });
    const [wwm_r] = await wwm_pool.query(
      'INSERT INTO wwm_playlists (name,description,cover,song_ids,play_count,create_time) VALUES (?,?,?,?,0,NOW())',
      [name, description || '', cover || 'images/cover-01.png', song_ids || '']
    );
    wwm_res.json({ code: 0, msg: '添加成功', data: { id: wwm_r.insertId } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

async function wwm_adminPlaylistEdit(wwm_req, wwm_res) {
  try {
    const wwm_id = Number(wwm_req.params.id);
    const { name, description, cover, song_ids } = wwm_req.body;
    await wwm_pool.query('UPDATE wwm_playlists SET name=?,description=?,cover=?,song_ids=? WHERE id=?',
      [name, description || '', cover || 'images/cover-01.png', song_ids || '', wwm_id]);
    wwm_res.json({ code: 0, msg: '修改成功', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

async function wwm_adminPlaylistDel(wwm_req, wwm_res) {
  try {
    const wwm_id = Number(wwm_req.params.id);
    await wwm_pool.query('DELETE FROM wwm_playlists WHERE id = ?', [wwm_id]);
    wwm_res.json({ code: 0, msg: '删除成功', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

// ===== 用户 CRUD =====
async function wwm_adminUserList(wwm_req, wwm_res) {
  try {
    const wwm_kw = (wwm_req.query.keyword || wwm_req.query.kw || '').trim();
    let wwm_sql = 'SELECT id,username,nickname,avatar,role,create_time FROM wwm_users';
    const wwm_params = [];
    if (wwm_kw) { wwm_sql += ' WHERE username LIKE ? OR nickname LIKE ?'; wwm_params.push(`%${wwm_kw}%`, `%${wwm_kw}%`); }
    wwm_sql += ' ORDER BY id DESC';
    const [wwm_list] = await wwm_pool.query(wwm_sql, wwm_params);
    wwm_res.json({ code: 0, msg: 'ok', data: { total: wwm_list.length, list: wwm_list } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

async function wwm_adminUserDel(wwm_req, wwm_res) {
  try {
    const wwm_id = Number(wwm_req.params.id);
    await wwm_pool.query('DELETE FROM wwm_users WHERE id = ?', [wwm_id]);
    wwm_res.json({ code: 0, msg: '删除成功', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: wwm_err.message, data: null });
  }
}

module.exports = {
  wwm_stat,
  wwm_adminSongList, wwm_adminSongAdd, wwm_adminSongEdit, wwm_adminSongDel,
  wwm_adminPlaylistList, wwm_adminPlaylistAdd, wwm_adminPlaylistEdit, wwm_adminPlaylistDel,
  wwm_adminUserList, wwm_adminUserDel
};
