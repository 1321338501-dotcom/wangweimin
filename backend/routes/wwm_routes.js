/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-11-19 | 大模型：DeepSeek-V4.1-Flash */
'use strict';

const express = require('express');
const wwm_router = express.Router();

const { wwm_health, wwm_dbTest } = require('../controllers/wwm_dbController');
const { wwm_newsList } = require('../controllers/wwm_newsController');
const { wwm_galleryList } = require('../controllers/wwm_galleryController');

wwm_router.get('/health', wwm_health);
wwm_router.post('/db-test', wwm_dbTest);
wwm_router.get('/news', wwm_newsList);
wwm_router.get('/gallery', wwm_galleryList);

module.exports = wwm_router;
