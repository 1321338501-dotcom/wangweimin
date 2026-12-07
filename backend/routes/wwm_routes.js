/* 姓名：王伟民 | 学号：24001010617 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash */
'use strict';

const express = require('express');
const wwm_router = express.Router();
const { wwm_auth } = require('../utils/wwm_auth');

const { wwm_health, wwm_dbTest } = require('../controllers/wwm_dbController');
const { wwm_chat, wwm_chatConfig } = require('../controllers/wwm_chatController');
const { wwm_kbUpload, wwm_kbList, wwm_kbDelete, wwm_kbAsk } = require('../controllers/wwm_kbController');
const { wwm_vision } = require('../controllers/wwm_visionController');
const { wwm_asr } = require('../controllers/wwm_asrController');
const { wwm_upload } = require('../utils/wwm_upload');

const {
  wwm_songList, wwm_songDetail, wwm_songSearch,
  wwm_playlistList, wwm_playlistDetail,
  wwm_favoriteAdd, wwm_favoriteList, wwm_favoriteDel,
  wwm_commentAdd, wwm_commentList
} = require('../controllers/wwm_musicController');

const { wwm_register, wwm_login, wwm_profile } = require('../controllers/wwm_userController');

const {
  wwm_stat,
  wwm_adminSongList, wwm_adminSongAdd, wwm_adminSongEdit, wwm_adminSongDel,
  wwm_adminPlaylistList, wwm_adminPlaylistAdd, wwm_adminPlaylistEdit, wwm_adminPlaylistDel,
  wwm_adminUserList, wwm_adminUserDel
} = require('../controllers/wwm_adminController');

// 基础
wwm_router.get('/health', wwm_health);
wwm_router.post('/db-test', wwm_dbTest);

// ===== 音乐接口（列表/详情/搜索）=====
wwm_router.get('/songs', wwm_songList);
wwm_router.get('/songs/search', wwm_songSearch);
wwm_router.get('/songs/:id', wwm_songDetail);
wwm_router.get('/playlists', wwm_playlistList);
wwm_router.get('/playlists/:id', wwm_playlistDetail);

// 评论（列表公开，发表需登录）
wwm_router.get('/songs/:id/comments', wwm_commentList);
wwm_router.post('/songs/:id/comments', wwm_auth, wwm_commentAdd);

// 收藏（需登录）
wwm_router.post('/favorites', wwm_auth, wwm_favoriteAdd);
wwm_router.get('/favorites', wwm_auth, wwm_favoriteList);
wwm_router.delete('/favorites/:songId', wwm_auth, wwm_favoriteDel);

// ===== 用户接口 =====
wwm_router.post('/user/register', wwm_register);
wwm_router.post('/user/login', wwm_login);
wwm_router.get('/user/profile', wwm_auth, wwm_profile);

// ===== 后台管理（需登录）=====
wwm_router.get('/admin/stat', wwm_auth, wwm_stat);
wwm_router.get('/admin/songs', wwm_auth, wwm_adminSongList);
wwm_router.post('/admin/songs', wwm_auth, wwm_adminSongAdd);
wwm_router.put('/admin/songs/:id', wwm_auth, wwm_adminSongEdit);
wwm_router.delete('/admin/songs/:id', wwm_auth, wwm_adminSongDel);
wwm_router.get('/admin/playlists', wwm_auth, wwm_adminPlaylistList);
wwm_router.post('/admin/playlists', wwm_auth, wwm_adminPlaylistAdd);
wwm_router.put('/admin/playlists/:id', wwm_auth, wwm_adminPlaylistEdit);
wwm_router.delete('/admin/playlists/:id', wwm_auth, wwm_adminPlaylistDel);
wwm_router.get('/admin/users', wwm_auth, wwm_adminUserList);
wwm_router.delete('/admin/users/:id', wwm_auth, wwm_adminUserDel);

// ===== AI 能力（扩展功能）=====
wwm_router.get('/chat/config', wwm_chatConfig);
wwm_router.post('/chat', wwm_chat);
wwm_router.post('/kb/upload', wwm_upload.single('file'), wwm_kbUpload);
wwm_router.get('/kb/docs', wwm_kbList);
wwm_router.delete('/kb/docs/:id', wwm_kbDelete);
wwm_router.post('/kb/ask', wwm_kbAsk);
wwm_router.post('/vision', wwm_upload.single('image'), wwm_vision);
wwm_router.post('/asr', wwm_upload.single('audio'), wwm_asr);

module.exports = wwm_router;
