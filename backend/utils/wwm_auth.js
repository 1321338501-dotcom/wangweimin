/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash */
'use strict';

const crypto = require('crypto');

// 简单 token：base64(用户名:角色:过期时间) + 签名
const wwm_SECRET = 'wwm_bodian_music_secret_2026';

function wwm_makeToken(wwm_username, wwm_role) {
  const wwm_exp = Date.now() + 7 * 24 * 3600 * 1000; // 7天
  const wwm_payload = Buffer.from(`${wwm_username}:${wwm_role || 'user'}:${wwm_exp}`).toString('base64');
  const wwm_sig = crypto.createHmac('sha256', wwm_SECRET).update(wwm_payload).digest('hex');
  return `${wwm_payload}.${wwm_sig}`;
}

function wwm_verifyToken(wwm_token) {
  if (!wwm_token) return null;
  const [wwm_payload, wwm_sig] = wwm_token.split('.');
  if (!wwm_payload || !wwm_sig) return null;
  const wwm_expected = crypto.createHmac('sha256', wwm_SECRET).update(wwm_payload).digest('hex');
  if (wwm_sig !== wwm_expected) return null;
  const wwm_decoded = Buffer.from(wwm_payload, 'base64').toString();
  const [wwm_username, wwm_role, wwm_exp] = wwm_decoded.split(':');
  if (Number(wwm_exp) < Date.now()) return null;
  return { wwm_username, wwm_role };
}

// 鉴权中间件：从 Authorization header 或 query 取 token
function wwm_auth(wwm_req, wwm_res, wwm_next) {
  const wwm_token = (wwm_req.headers.authorization || '').replace('Bearer ', '') || wwm_req.query.token;
  const wwm_user = wwm_verifyToken(wwm_token);
  if (!wwm_user) {
    return wwm_res.status(401).json({ code: 401, msg: '未登录或登录已过期', data: null });
  }
  wwm_req.wwm_user = wwm_user;
  wwm_next();
}

// 管理员专用鉴权：在普通登录态基础上校验角色
function wwm_adminAuth(wwm_req, wwm_res, wwm_next) {
  const wwm_token = (wwm_req.headers.authorization || '').replace('Bearer ', '') || wwm_req.query.token;
  const wwm_user = wwm_verifyToken(wwm_token);
  if (!wwm_user) {
    return wwm_res.status(401).json({ code: 401, msg: '未登录或登录已过期', data: null });
  }
  if (wwm_user.wwm_role !== 'admin') {
    return wwm_res.status(403).json({ code: 403, msg: '当前账号无管理员权限', data: null });
  }
  wwm_req.wwm_user = wwm_user;
  wwm_next();
}

module.exports = { wwm_makeToken, wwm_verifyToken, wwm_auth, wwm_adminAuth };
