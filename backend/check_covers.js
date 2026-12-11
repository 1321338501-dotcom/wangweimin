// 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-11 | 大模型：DeepSeek-V4.1-Flash
// 检查歌曲封面：是否全部为真实JPG，且文件确实存在
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, user: process.env.DB_USER,
    password: process.env.DB_PASSWORD, database: process.env.DB_NAME
  });
  const [rows] = await conn.query('SELECT id, title, cover FROM wwm_songs ORDER BY id');
  const wwm_front = path.join(__dirname, '..', 'frontend');
  const wwm_missing = rows.filter(r => !fs.existsSync(path.join(wwm_front, r.cover)));
  const wwm_svg = rows.filter(r => !r.cover.endsWith('.jpg'));
  console.log('歌曲总数:', rows.length);
  console.log('非 JPG 封面:', wwm_svg.length);
  console.log('文件缺失:', wwm_missing.length);
  if (wwm_missing.length) console.log('缺失明细:', JSON.stringify(wwm_missing, null, 2));
  await conn.end();
})();
