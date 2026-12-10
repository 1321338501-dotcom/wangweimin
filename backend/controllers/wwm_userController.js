/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash */
'use strict';

const { wwm_pool } = require('../db');
const { wwm_makeToken } = require('../utils/wwm_auth');
const { wwm_md5 } = require('../utils/wwm_schema');

// 注册
async function wwm_register(wwm_req, wwm_res) {
  try {
    const { username, password, nickname } = wwm_req.body;
    if (!username || !password) return wwm_res.status(400).json({ code: 400, msg: '用户名和密码不能为空', data: null });
    if (username.length < 3 || password.length < 6) return wwm_res.status(400).json({ code: 400, msg: '用户名至少3位，密码至少6位', data: null });
    const [wwm_exist] = await wwm_pool.query('SELECT id FROM wwm_users WHERE username = ?', [username]);
    if (wwm_exist.length) return wwm_res.status(400).json({ code: 400, msg: '用户名已存在', data: null });
    await wwm_pool.query(
      'INSERT INTO wwm_users (username, password, nickname, avatar, create_time) VALUES (?, ?, ?, ?, NOW())',
      [username, wwm_md5(password), nickname || username, 'images/song-01.png']
    );
    wwm_res.json({ code: 0, msg: '注册成功', data: null });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '注册失败：' + wwm_err.message, data: null });
  }
}

// 前台用户登录（管理员账号禁止从前台入口登录）
async function wwm_login(wwm_req, wwm_res) {
  try {
    const { username, password } = wwm_req.body;
    if (!username || !password) return wwm_res.status(400).json({ code: 400, msg: '用户名和密码不能为空', data: null });
    const [wwm_rows] = await wwm_pool.query('SELECT id,username,nickname,avatar,role FROM wwm_users WHERE username = ? AND password = ?', [username, wwm_md5(password)]);
    if (wwm_rows.length === 0) return wwm_res.status(401).json({ code: 401, msg: '用户名或密码错误', data: null });
    if (wwm_rows[0].role === 'admin') return wwm_res.status(403).json({ code: 403, msg: '管理员账号请从后台登录入口登录', data: null });
    const wwm_token = wwm_makeToken(username, wwm_rows[0].role);
    wwm_res.json({ code: 0, msg: '登录成功', data: { token: wwm_token, user: wwm_rows[0] } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '登录失败：' + wwm_err.message, data: null });
  }
}

// 后台管理员登录（仅 role=admin 可登录）
async function wwm_adminLogin(wwm_req, wwm_res) {
  try {
    const { username, password } = wwm_req.body;
    if (!username || !password) return wwm_res.status(400).json({ code: 400, msg: '用户名和密码不能为空', data: null });
    const [wwm_rows] = await wwm_pool.query('SELECT id,username,nickname,avatar,role FROM wwm_users WHERE username = ? AND password = ?', [username, wwm_md5(password)]);
    if (wwm_rows.length === 0) return wwm_res.status(401).json({ code: 401, msg: '用户名或密码错误', data: null });
    if (wwm_rows[0].role !== 'admin') return wwm_res.status(403).json({ code: 403, msg: '该账号不是管理员，无法进入后台', data: null });
    const wwm_token = wwm_makeToken(username, 'admin');
    wwm_res.json({ code: 0, msg: '登录成功', data: { token: wwm_token, user: wwm_rows[0] } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '登录失败：' + wwm_err.message, data: null });
  }
}

// 个人信息
async function wwm_profile(wwm_req, wwm_res) {
  try {
    const wwm_username = wwm_req.wwm_user.wwm_username;
    const [wwm_rows] = await wwm_pool.query('SELECT id,username,nickname,avatar,role,create_time FROM wwm_users WHERE username = ?', [wwm_username]);
    if (wwm_rows.length === 0) return wwm_res.status(404).json({ code: 404, msg: '用户不存在', data: null });
    const [wwm_fav] = await wwm_pool.query('SELECT COUNT(*) AS wwm_total FROM wwm_favorites WHERE user_id = ?', [wwm_rows[0].id]);
    wwm_res.json({ code: 0, msg: 'ok', data: { ...wwm_rows[0], favorite_count: wwm_fav[0].wwm_total } });
  } catch (wwm_err) {
    wwm_res.status(500).json({ code: 500, msg: '获取个人信息失败：' + wwm_err.message, data: null });
  }
}

module.exports = { wwm_register, wwm_login, wwm_adminLogin, wwm_profile };
