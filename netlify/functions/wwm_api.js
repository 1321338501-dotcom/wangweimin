/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-17 | 大模型：DeepSeek-V4.1-Flash
   功能：Netlify 函数入口——把 Express 应用包装成 Serverless 函数，承接 /api/* 全部请求 */
'use strict';

const serverless = require('serverless-http');
const wwm_app = require('../../backend/app');
const { wwm_ensureSchema } = require('../../backend/utils/wwm_schema');

const wwm_handler = serverless(wwm_app);
let wwm_schemaReady = false;

exports.handler = async function (wwm_event, wwm_context) {
  // Netlify 重写后若路径带函数前缀，还原为 /api/xxx，保证 Express 路由能匹配
  if (wwm_event.path && wwm_event.path.indexOf('/.netlify/functions/wwm_api') === 0) {
    wwm_event.path = '/api' + wwm_event.path.slice('/.netlify/functions/wwm_api'.length);
  }
  // 冷启动时执行一次建表/补种子数据（失败不阻塞请求）
  if (!wwm_schemaReady) {
    wwm_schemaReady = true;
    wwm_ensureSchema().catch(function (wwm_err) {
      console.error('[schema] 初始化失败：' + wwm_err.message);
    });
  }
  return wwm_handler(wwm_event, wwm_context);
};
