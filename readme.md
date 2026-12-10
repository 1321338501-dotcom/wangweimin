# 波点音乐 · 高级网页设计 I 三级项目

- 姓名：王伟民
- 学号：24001010617
- 班级：计算机 24006
- 课程：高级网页设计 I
- 技术栈：原生 HTML / CSS / JavaScript + Node.js + Express + MySQL（无任何第三方库/框架/CDN）

## 后端环境（路径 A）

本项目后端选择**路径 A：Node.js + Express + MySQL**，符合实验指导书要求：

- 运行时：Node.js（`backend/app.js`，端口 8617）
- Web 框架：Express 4.21（`express`、`cors`）
- 数据库：MySQL 8.0（`mysql2` 连接池，库名 `wwm_fullstack`，凭据在 `backend/.env`）
- 接口前缀 `/api/`，统一返回 `{ code, msg, data }`
- 未使用 Supabase 等 BAAS 服务，所有数据均存储于本地 MySQL

> 说明：路径 A 与路径 B（Supabase 等 BAAS）二选一即可，本项目采用路径 A。


## 项目简介

波点音乐是一个移动端音乐播放 Web 应用，提供歌曲浏览、歌单、搜索、收藏、评论、登录注册以及后台管理功能，并集成 AI 封面识别、听歌识曲、AI 音乐推荐等扩展能力。

## 目录结构

```
fullstack-project/
├─ AGENTS.md                 项目规则（AI 必读）
├─ readme.md                 项目说明
├─ wangweimin_prompt.md      提示词记录
├─ frontend/                 前端静态资源
│  ├─ index.html             首页（轮播 + 推荐歌单 + 热门歌曲）
│  ├─ list.html              列表页（歌单/歌曲 tab 切换 + 分页）
│  ├─ detail.html            详情页（歌曲/歌单详情 + 歌词 + 评论）
│  ├─ login.html             登录页
│  ├─ register.html          注册页
│  ├─ profile.html           个人中心（收藏列表）
│  ├─ search.html            搜索页（搜索历史本地存储）
│  ├─ player.html            播放页（黑胶旋转 + 进度条 + 收藏）
│  ├─ rank.html              排行榜（热歌 / 新歌 / 摇滚三榜）
│  ├─ library.html           乐库（分类筛选 + 热门歌手）
│  ├─ radio.html             私人电台（随机推荐 + 换一批）
│  ├─ mall.html              金币商城（签到 + 商品兑换）
│  ├─ about.html             关于页（项目介绍 + AI 功能入口）
│  ├─ vision.html            AI 封面识别
│  ├─ asr.html               AI 听歌识曲
│  ├─ chat.html              AI 音乐推荐助手
│  ├─ admin/                 后台管理
│  │  ├─ login.html          后台登录
│  │  ├─ dashboard.html      仪表盘（统计 + canvas 图表）
│  │  ├─ songs.html          歌曲管理（CRUD + 搜索 + 分页）
│  │  ├─ playlists.html      歌单管理（CRUD + 搜索 + 分页）
│  │  └─ users.html          用户管理（列表 + 删除）
│  ├─ css/wwm_style.css      统一样式
│  ├─ js/wwm_common.js       公共脚本（含全局播放器）
│  ├─ audio/                 本地试听音频（wwm_song_<id>.wav）
│  └─ images/                封面素材（covers/ 为主题封面）
└─ backend/                  后端（端口 8617）
   ├─ app.js                 服务入口
   ├─ db.js                  MySQL 连接池
   ├─ routes/wwm_routes.js   路由
   ├─ controllers/           控制器
   ├─ utils/wwm_schema.js    建表 + 种子数据
   ├─ utils/wwm_auth.js      token 鉴权
   ├─ wwm_interface.md       接口文档
   └─ wwm_database.md        数据库文档
```

## 运行步骤

1. 配置数据库：编辑 `backend/.env`，填入 `DB_USER`、`DB_PASSWORD`、`DB_HOST`、`DB_NAME`
2. 安装依赖：`cd backend && npm install`
3. 启动服务：`node app.js`（首次启动自动建表并插入测试数据）
4. 访问前台：`http://localhost:8617/index.html`
5. 访问后台：`http://localhost:8617/admin/login.html`

## 测试账号

- 前台用户：`wangwm` / `123456`
- 后台管理员：`admin` / `admin123`

## 曲库与本地资源

- 曲库：**79 首歌曲、19 位歌手**，每位歌手的全部歌曲都能通过搜索命中
- 封面：按歌名关键词生成的主题封面 `frontend/images/covers/wwm_cover_<id>.svg`
- 音频：每首歌配套本地试听片段 `frontend/audio/wwm_song_<id>.wav`（约 10 秒，程序合成，无外部版权资源）
- 播放：歌曲列表每行带播放按钮，底部迷你播放条支持播放/暂停/关闭；播放页支持完整控制

## 单元测试

使用 Node 内置 `node:test`，无需额外依赖。前置条件：后端已启动（`node app.js`）。

```bash
cd backend
npm test
```

覆盖范围：
- 5 个新增页面（播放 / 榜单 / 乐库 / 电台 / 商城）的文件头注释、公共脚本引入、无外部 CDN、关键结构
- 5 个新页面 HTTP 可访问性（200）
- 页面依赖接口：歌曲列表与详情、热歌/新歌排序、分类筛选、关键词搜索
- 收藏鉴权（未登录 401）与登录后收藏/取消收藏闭环
- 播放功能：播放按钮生成、播放/暂停切换、切歌地址、迷你播放条、WAV 音频合法性（PCM/8kHz/16bit/时长/非静音）、播放页结构
- 曲库资源：每首歌的封面与音频文件齐全，每位歌手的歌曲均可被搜索命中

测试文件：`backend/tests/wwm_pages.test.js`（页面与接口）、`backend/tests/wwm_player.test.js`（播放逻辑与音频）

## 功能清单

### 前台（16 页）
首页、列表、详情、登录、注册、个人中心、搜索、关于，以及播放页、排行榜、乐库、私人电台、金币商城、AI 封面识别、AI 听歌识曲、AI 音乐推荐

### 后端接口（20+）
歌曲列表/详情/搜索、歌单列表/详情、评论列表/发表、收藏增/查/删、用户注册/登录/个人信息、后台统计、歌曲/歌单/用户 CRUD

### 后台管理（3 实体 CRUD）
歌曲、歌单、用户，均支持搜索与分页

### JS 效果（6+）
轮播图自动播放、tab 选项卡切换、搜索过滤、滚动监听（返回顶部）、localStorage 搜索历史、表单校验

### 动画（3+）
CSS transition（卡片悬停上浮）、CSS animation（轮播指示点呼吸）、canvas 粒子背景动画、canvas 图表绘制动画

### AI 扩展
封面识别（/api/vision）、听歌识曲（/api/asr）、AI 音乐推荐（/api/chat）
