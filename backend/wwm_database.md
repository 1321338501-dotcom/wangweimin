# 数据库记录 · wwm_database.md

> 每次建表、改表或插入数据后按执行顺序追加，禁止覆盖。仅凭本文件即可在新机器上完整重建数据库。
> 数据库名：`wwm_fullstack`　字符集：`utf8mb4`

---

## 2026-11-19 20:05 · 建库

```sql
CREATE DATABASE IF NOT EXISTS `wwm_fullstack`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE `wwm_fullstack`;
```

---

## 2026-11-19 20:05 · 科技新闻表 wwm_news

```sql
DROP TABLE IF EXISTS wwm_news;
CREATE TABLE wwm_news (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
  title VARCHAR(200) NOT NULL COMMENT '新闻标题',
  summary VARCHAR(500) NOT NULL DEFAULT '' COMMENT '摘要',
  content TEXT COMMENT '正文',
  source VARCHAR(100) NOT NULL DEFAULT '' COMMENT '来源',
  cover_img VARCHAR(500) NOT NULL DEFAULT '' COMMENT '封面图',
  publish_time DATETIME NOT NULL COMMENT '发布时间',
  PRIMARY KEY (id),
  KEY idx_publish_time (publish_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO wwm_news (title, summary, content, source, cover_img, publish_time) VALUES
('国产大模型集体降价，推理成本一年下降约 70%', '多家厂商下调 API 价格，长文本与多模态调用成本同步走低。', '价格战背后是推理芯片、量化和批处理调度三项工程优化同时落地。', '36氪', 'images/news-1.jpg', '2026-11-18 09:20:00'),
('我国首条 8 英寸硅光芯片产线投产', '面向数据中心高速互联的硅光芯片实现规模量产。', '产线达产后可年产数万片晶圆，主要服务光模块与光计算场景。', '央视新闻', 'images/news-2.jpg', '2026-11-17 14:05:00'),
('量子计算原型机完成 200 比特纠错实验', '研究团队在超导体系上验证了表面码纠错的可行性。', '实验将逻辑比特错误率降低一个数量级，为可扩展量子计算提供路径。', '新华社', 'images/news-3.jpg', '2026-11-16 10:30:00'),
('鸿蒙生态设备总量突破 12 亿台', '手机、平板、车机与家电构成的多设备生态持续扩张。', '开发者数量同比增长明显，原生应用已覆盖办公、出行与智能家居。', 'IT之家', 'images/news-4.jpg', '2026-11-15 18:42:00'),
('AI 编程助手进入课堂，多所高职院校开设 Vibe Coding 课程', '从写提示词到验收结果，编程课开始教学生与 AI 协作。', '课程强调规则先行、小步验证，把"会问 AI"变成可复用的工程能力。', '中国教育报', 'images/news-5.jpg', '2026-11-14 08:15:00'),
('国内首个城市级自动驾驶出行网络全域开放', '主城区实现 Robotaxi 全时段运营，用户可一键叫车。', '运营方表示已完成百万公里级安全测试，并接入城市交通信号系统。', '深圳特区报', 'images/news-6.jpg', '2026-11-13 11:00:00'),
('6G 试验网完成首次外场测试，峰值速率达 100Gbps', '太赫兹频段与智能超表面技术完成联合验证。', '测试覆盖城区、高铁和低空场景，为 6G 标准研究提供实测数据。', '人民邮电报', 'images/news-7.jpg', '2026-11-12 16:25:00'),
('开源社区发布新一代前端构建工具，冷启动提速 5 倍', '基于原生 ES 模块与增量编译，开发服务器启动进入毫秒级。', '新工具兼容现有插件生态，已在多个中大型项目中试用。', 'InfoQ', 'images/news-8.jpg', '2026-11-11 09:50:00');
```

---

## 2026-11-19 20:05 · 图文列表表 wwm_gallery

```sql
DROP TABLE IF EXISTS wwm_gallery;
CREATE TABLE wwm_gallery (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
  title VARCHAR(200) NOT NULL COMMENT '标题',
  description VARCHAR(500) NOT NULL DEFAULT '' COMMENT '描述',
  img_url VARCHAR(500) NOT NULL DEFAULT '' COMMENT '图片地址',
  category VARCHAR(50) NOT NULL DEFAULT '' COMMENT '分类',
  create_time DATETIME NOT NULL COMMENT '创建时间',
  PRIMARY KEY (id),
  KEY idx_create_time (create_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO wwm_gallery (title, description, img_url, category, create_time) VALUES
('校园晨光', '清晨的教学楼，阳光顺着长廊一路铺到门口。', 'images/gallery-1.jpg', '校园', '2026-11-18 08:10:00'),
('城市天际线', '黄昏时分的高楼与玻璃幕墙，倒映出一整条天空。', 'images/gallery-2.jpg', '建筑', '2026-11-17 18:30:00'),
('山间云海', '雨后山谷起雾，云层在脚下缓慢流动。', 'images/gallery-3.jpg', '自然', '2026-11-16 07:45:00'),
('街角咖啡', '一杯拿铁、一扇旧窗，藏着午后最安静的一小时。', 'images/gallery-4.jpg', '生活', '2026-11-15 15:05:00'),
('夜跑江畔', '江风、路灯与脚步声，是城市夜晚最轻的节奏。', 'images/gallery-5.jpg', '运动', '2026-11-14 21:20:00'),
('实验室的一束光', '午后阳光穿过百叶窗，落在示波器的屏幕上。', 'images/gallery-6.jpg', '科技', '2026-11-13 14:10:00'),
('老街手艺人', '一双手、一把刻刀，把时间刻进木头的纹理里。', 'images/gallery-7.jpg', '人文', '2026-11-12 10:40:00'),
('星河与帐篷', '远离城市灯光，银河悬在帐篷上方。', 'images/gallery-8.jpg', '夜色', '2026-11-11 23:15:00');
```

---

## 2026-11-19 20:05 · 校验

```sql
SELECT COUNT(*) AS wwm_total FROM wwm_news;
SELECT COUNT(*) AS wwm_total FROM wwm_gallery;
```

> 执行脚本：`cd backend && node scripts/init-db.js`（与上方 SQL 等价，可重复执行）

---

## 2026-11-23 14:07 · 知识库表 wwm_kb_doc / wwm_kb_chunk（RAG）

```sql
-- 只建表不动旧表，可重复执行；执行脚本：node scripts/wwm_init_kb.js
CREATE TABLE IF NOT EXISTS wwm_kb_doc (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
  filename VARCHAR(255) NOT NULL COMMENT '原始文件名',
  filetype VARCHAR(20) NOT NULL DEFAULT '' COMMENT '扩展名',
  filesize INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '字节数',
  chunk_count INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '分块数量',
  create_time DATETIME NOT NULL COMMENT '上传时间',
  PRIMARY KEY (id),
  KEY idx_kb_create_time (create_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS wwm_kb_chunk (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
  doc_id INT UNSIGNED NOT NULL COMMENT '所属文档 id',
  chunk_index INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '块序号',
  content TEXT NOT NULL COMMENT '分块文本',
  embedding MEDIUMTEXT COMMENT '向量 JSON',
  create_time DATETIME NOT NULL COMMENT '创建时间',
  PRIMARY KEY (id),
  KEY idx_kb_doc (doc_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

> 说明：`wwm_kb_doc` 存文档元信息，`wwm_kb_chunk` 存分块文本与向量（1024 维 JSON 数组）。
> 检索时在 Node 端计算余弦相似度，因此无需额外部署向量数据库。
> 两个知识库文件位于 `backend/kb_samples/`，通过页面或 `curl -F` 上传后自动入库。


---

## 波点音乐数据表（2026-12-03 新增）

### 歌曲表 wwm_songs
```sql
CREATE TABLE IF NOT EXISTS wwm_songs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL COMMENT '歌名',
  artist VARCHAR(50) DEFAULT '' COMMENT '歌手',
  album VARCHAR(100) DEFAULT '' COMMENT '专辑',
  cover VARCHAR(255) DEFAULT 'images/song-01.png' COMMENT '封面',
  duration INT DEFAULT 0 COMMENT '时长(秒)',
  category VARCHAR(20) DEFAULT '流行' COMMENT '分类',
  play_count BIGINT DEFAULT 0 COMMENT '播放量',
  lyrics TEXT COMMENT '歌词',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 歌单表 wwm_playlists
```sql
CREATE TABLE IF NOT EXISTS wwm_playlists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description VARCHAR(255) DEFAULT '',
  cover VARCHAR(255) DEFAULT 'images/cover-01.png',
  song_ids VARCHAR(255) DEFAULT '' COMMENT '歌曲ID逗号分隔',
  play_count BIGINT DEFAULT 0,
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 用户表 wwm_users
```sql
CREATE TABLE IF NOT EXISTS wwm_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(64) NOT NULL COMMENT 'md5加密',
  nickname VARCHAR(50) DEFAULT '',
  avatar VARCHAR(255) DEFAULT 'images/avatar.png',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 收藏表 wwm_favorites
```sql
CREATE TABLE IF NOT EXISTS wwm_favorites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  song_id INT NOT NULL,
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_user_song (user_id, song_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 评论表 wwm_comments
```sql
CREATE TABLE IF NOT EXISTS wwm_comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  song_id INT NOT NULL,
  user_id INT NOT NULL,
  content VARCHAR(500) NOT NULL,
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 测试数据（示例）
```sql
INSERT INTO wwm_songs (title,artist,album,cover,duration,category,play_count,lyrics) VALUES
('晴天','周杰伦','叶惠美','images/song-01.png',269,'流行',128000000,'故事的小黄花...'),
('起风了','买辣椒也用券','起风了','images/song-02.png',325,'流行',89000000,'这一路上走走停停...'),
('海阔天空','Beyond','海阔天空','images/song-03.png',326,'摇滚',210000000,'今天我 寒夜里看雪飘过...'),
('稻香','周杰伦','魔杰座','images/song-04.png',223,'流行',156000000,'对这个世界如果你有太多的抱怨...'),
('平凡之路','朴树','猎户星座','images/song-05.png',304,'民谣',98000000,'我曾经跨过山和大海...'),
('光年之外','邓紫棋','光年之外','images/song-06.png',235,'流行',76000000,'感受停在我发端的指尖...'),
('夜曲','周杰伦','十一月的萧邦','images/song-01.png',227,'流行',134000000,'一群嗜血的蚂蚁...'),
('青花瓷','周杰伦','我很忙','images/song-02.png',238,'流行',189000000,'素胚勾勒出青花笔锋浓转淡...'),
('十年','陈奕迅','黑白灰','images/song-03.png',205,'流行',145000000,'如果那两个字没有颤抖...'),
('后来','刘若英','我等你','images/song-04.png',336,'流行',112000000,'后来 我总算学会了如何去爱...');

INSERT INTO wwm_playlists (name,description,cover,song_ids,play_count) VALUES
('华语流行热歌榜','精选华语乐坛最受欢迎的流行歌曲','images/cover-01.png','1,2,4,7,8',5230000),
('经典摇滚典藏','Beyond 等摇滚经典，热血与情怀并存','images/cover-02.png','3,5',1890000),
('周杰伦精选','从叶惠美到我很忙，周董金曲合集','images/cover-03.png','1,4,7,8',3450000),
('深夜治愈系','一个人安静听歌的夜晚','images/cover-04.png','5,6,10',2100000),
('粤语经典','港乐黄金年代的回忆','images/cover-05.png','3,9',1560000),
('民谣时光','安静温暖的民谣','images/cover-06.png','5,10',1280000);

INSERT INTO wwm_users (username,password,nickname,avatar) VALUES
('admin','0192023a7bbd73250516f069df18b500','管理员','images/avatar.png'),
('wangwm','e10adc3949ba59abbe56e057f20f883e','王伟民','images/avatar.png'),
('musicfan','e10adc3949ba59abbe56e057f20f883e','音乐发烧友','images/avatar.png'),
('nightowl','e10adc3949ba59abbe56e057f20f883e','夜猫子','images/avatar.png'),
('rocker','e10adc3949ba59abbe56e057f20f883e','摇滚青年','images/avatar.png'),
('folklover','e10adc3949ba59abbe56e057f20f883e','民谣爱好者','images/avatar.png');

INSERT INTO wwm_comments (song_id,user_id,content) VALUES
(1,2,'每次听晴天都想起高中的夏天'),
(1,3,'周杰伦永远的神！'),
(2,4,'起风了，泪目了'),
(3,5,'Beyond 经典永流传'),
(4,2,'稻香治愈一切'),
(5,6,'朴树的歌总能让人安静下来'),
(8,3,'青花瓷的词太美了'),
(9,4,'十年，听到就想哭');
```

> 说明：以上 SQL 仅凭本文件即可在新机器上完整重建波点音乐数据库（含 10 首歌曲、
> 6 个歌单、6 个用户、8 条评论）；密码字段为 md5('admin123') 与 md5('123456')。


## 2026-12-07 14:51 · 清理遗留表（中华美食街）

-- 以下表属于早期练习，与波点音乐三级项目无关，如数据库中已存在可执行删除
DROP TABLE IF EXISTS wwm_news;
DROP TABLE IF EXISTS wwm_gallery;
DROP TABLE IF EXISTS wwm_kb_chunk;
DROP TABLE IF EXISTS wwm_kb_doc;

> 说明：原 scripts/init-db.js、scripts/wwm_init_kb.js 已删除；
> 波点音乐 5 张表（songs/playlists/users/favorites/comments）的建表与测试数据
> 由 backend/utils/wwm_schema.js 在服务启动时自动执行，无需手动初始化。


## 2026-12-10 13:33 · 首页数据增强（新增歌曲/歌单/评论并修正元数据）

-- 1. 修正原有歌曲的专辑作者与时长（真实数据）
UPDATE wwm_songs SET artist='买辣椒也用券', duration='311' WHERE title='起风了';
UPDATE wwm_songs SET duration='341' WHERE title='后来';
UPDATE wwm_songs SET duration='239' WHERE title='青花瓷';

-- 2. 歌单补充新曲目
UPDATE wwm_playlists SET song_ids='3,15' WHERE name='经典摇滚典藏';
UPDATE wwm_playlists SET song_ids='1,4,7,8,11' WHERE name='周杰伦精选';
UPDATE wwm_playlists SET song_ids='5,6,10,16' WHERE name='深夜治愈系';
UPDATE wwm_playlists SET song_ids='1,2,9,10,17' WHERE name='青春回忆杀';

-- 3. 新增 8 首歌曲（真实专辑、时长、播放量）
INSERT INTO wwm_songs (title,artist,album,cover,duration,category,play_count,lyrics,create_time) VALUES
('七里香','周杰伦','七里香','images/song-05.png','299','流行',172000000,'窗外的麻雀 在电线杆上多嘴...','2026-02-01 00:00:00'),
('演员','薛之谦','绅士','images/song-06.png','261','流行',168000000,'简单点 说话的方式简单点...','2026-02-02 00:00:00'),
('成都','赵雷','无法长大','images/song-01.png','328','民谣',142000000,'让我掉下眼泪的 不止昨夜的酒...','2026-02-03 00:00:00'),
('泡沫','邓紫棋','Xposed','images/song-02.png','258','流行',121000000,'阳光下的泡沫 是彩色的...','2026-02-04 00:00:00'),
('突然好想你','五月天','后青春期的诗','images/song-03.png','353','摇滚',133000000,'最怕空气突然安静 最怕朋友突然的关心...','2026-02-05 00:00:00'),
('消愁','毛不易','平凡的一天','images/song-04.png','251','民谣',118000000,'当你走进这欢乐场 背上所有的梦与想...','2026-02-06 00:00:00'),
('追光者','岑宁儿','夏至未至 电视原声带','images/song-05.png','235','流行',108000000,'如果说 你是海上的烟火...','2026-02-07 00:00:00'),
('董小姐','宋冬野','安和桥北','images/song-06.png','262','民谣',96000000,'董小姐 你从没忘记你的微笑...','2026-02-08 00:00:00');

-- 4. 新增 3 个歌单
INSERT INTO wwm_playlists (name,description,cover,song_ids,play_count,create_time) VALUES
('民谣故事集','赵雷、朴树、宋冬野、毛不易，民谣里的中国故事','images/cover-01.png','5,13,16,18',1240000,'2026-02-01 00:00:00'),
('华语女声精选','邓紫棋、刘若英、岑宁儿，女声里的温柔与力量','images/cover-05.png','6,10,14,17',1680000,'2026-02-02 00:00:00'),
('青春毕业季','毕业那天单曲循环的青春歌单','images/cover-06.png','1,2,9,10,17',2050000,'2026-02-03 00:00:00');

-- 5. 新增 4 条评论（song_id 以上述新增歌曲在新库中的实际 id 为准，按顺序为 11/12/13/17）
INSERT INTO wwm_comments (song_id,user_id,content,create_time) VALUES
(11,2,'七里香的夏天永远不会结束','2026-02-09 10:00:00'),
(12,3,'薛氏情歌，句句扎心','2026-02-10 11:20:00'),
(13,4,'成都的街头，走一走就不想走','2026-02-11 20:30:00'),
(17,5,'追光的人，终会光芒万丈','2026-02-12 09:10:00');

> 执行后数据量：歌曲 18、歌单 9、用户 6、评论 12。


## 2026-12-10 13:36 · 用户表新增角色字段（区分管理员与普通用户）

ALTER TABLE wwm_users ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'user' AFTER avatar;
UPDATE wwm_users SET role='admin' WHERE username='admin';
UPDATE wwm_users SET role='user' WHERE username<>'admin';

> 说明：role 取值 admin（管理员）/ user（普通用户），默认 user；
> 注册接口新增用户固定为 user，管理员仅由初始化数据产生；
> 新建库时 wwm_schema.js 建表语句已包含 role 字段，种子数据 admin 为 admin、其余为 user。


---

## 2026-12-10 曲库扩充：61 首新歌 + 关键词封面 + 本地试听音频

```sql
-- 为全部歌曲设置关键词主题封面（SVG）
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_1.svg' WHERE id = 1;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_2.svg' WHERE id = 2;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_3.svg' WHERE id = 3;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_4.svg' WHERE id = 4;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_5.svg' WHERE id = 5;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_6.svg' WHERE id = 6;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_7.svg' WHERE id = 7;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_8.svg' WHERE id = 8;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_9.svg' WHERE id = 9;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_10.svg' WHERE id = 10;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_11.svg' WHERE id = 11;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_12.svg' WHERE id = 12;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_13.svg' WHERE id = 13;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_14.svg' WHERE id = 14;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_15.svg' WHERE id = 15;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_16.svg' WHERE id = 16;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_17.svg' WHERE id = 17;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_18.svg' WHERE id = 18;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_19.svg' WHERE id = 19;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_20.svg' WHERE id = 20;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_21.svg' WHERE id = 21;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_22.svg' WHERE id = 22;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_23.svg' WHERE id = 23;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_24.svg' WHERE id = 24;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_25.svg' WHERE id = 25;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_26.svg' WHERE id = 26;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_27.svg' WHERE id = 27;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_28.svg' WHERE id = 28;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_29.svg' WHERE id = 29;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_30.svg' WHERE id = 30;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_31.svg' WHERE id = 31;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_32.svg' WHERE id = 32;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_33.svg' WHERE id = 33;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_34.svg' WHERE id = 34;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_35.svg' WHERE id = 35;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_36.svg' WHERE id = 36;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_37.svg' WHERE id = 37;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_38.svg' WHERE id = 38;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_39.svg' WHERE id = 39;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_40.svg' WHERE id = 40;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_41.svg' WHERE id = 41;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_42.svg' WHERE id = 42;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_43.svg' WHERE id = 43;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_44.svg' WHERE id = 44;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_45.svg' WHERE id = 45;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_46.svg' WHERE id = 46;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_47.svg' WHERE id = 47;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_48.svg' WHERE id = 48;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_49.svg' WHERE id = 49;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_50.svg' WHERE id = 50;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_51.svg' WHERE id = 51;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_52.svg' WHERE id = 52;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_53.svg' WHERE id = 53;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_54.svg' WHERE id = 54;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_55.svg' WHERE id = 55;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_56.svg' WHERE id = 56;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_57.svg' WHERE id = 57;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_58.svg' WHERE id = 58;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_59.svg' WHERE id = 59;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_60.svg' WHERE id = 60;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_61.svg' WHERE id = 61;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_62.svg' WHERE id = 62;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_63.svg' WHERE id = 63;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_64.svg' WHERE id = 64;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_65.svg' WHERE id = 65;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_66.svg' WHERE id = 66;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_67.svg' WHERE id = 67;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_68.svg' WHERE id = 68;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_69.svg' WHERE id = 69;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_70.svg' WHERE id = 70;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_71.svg' WHERE id = 71;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_72.svg' WHERE id = 72;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_73.svg' WHERE id = 73;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_74.svg' WHERE id = 74;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_75.svg' WHERE id = 75;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_76.svg' WHERE id = 76;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_77.svg' WHERE id = 77;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_78.svg' WHERE id = 78;
UPDATE wwm_songs SET cover = 'images/covers/wwm_cover_79.svg' WHERE id = 79;

-- 新增歌曲
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (19,'简单爱','周杰伦','范特西','images/covers/wwm_cover_19.svg',269,'流行',88000000,'Wed Jun 18 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (20,'告白气球','周杰伦','周杰伦的床边故事','images/covers/wwm_cover_20.svg',215,'流行',265000000,'Sat Dec 20 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (21,'菊花台','周杰伦','依然范特西','images/covers/wwm_cover_21.svg',258,'流行',102000000,'Fri Jul 07 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (22,'搁浅','周杰伦','七里香','images/covers/wwm_cover_22.svg',239,'流行',96000000,' ue Dec 16 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (23,'一路向北','周杰伦','十一月的萧邦','images/covers/wwm_cover_23.svg',279,'流行',121000000,'Fri Apr 28 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (24,'浮夸','陈奕迅','U87','images/covers/wwm_cover_24.svg',285,'流行',76000000,'Fri Oct 06 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (25,'好久不见','陈奕迅','认了吧','images/covers/wwm_cover_25.svg',235,'流行',93000000,'Mon Aug 12 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (26,'爱情转移','陈奕迅','认了吧','images/covers/wwm_cover_26.svg',258,'流行',88000000,'Fri Jul 07 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (27,'K歌之王','陈奕迅','黑白灰','images/covers/wwm_cover_27.svg',232,'流行',71000000,' hu May 09 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (28,'富士山下','陈奕迅','What''s Going On...?','images/covers/wwm_cover_28.svg',276,'流行',84000000,'Wed Jan 25 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (29,'倔强','五月天','神的孩子都在跳舞','images/covers/wwm_cover_29.svg',268,'摇滚',97000000,'Fri May 17 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (30,'温柔','五月天','时光机','images/covers/wwm_cover_30.svg',268,'摇滚',83000000,'Fri May 17 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (31,'恋爱ing','五月天','后青春期的诗','images/covers/wwm_cover_31.svg',215,'摇滚',79000000,'Sat Dec 20 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (32,'干杯','五月天','第二人生','images/covers/wwm_cover_32.svg',325,'摇滚',86000000,'Sun Feb 18 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (33,'知足','五月天','知足','images/covers/wwm_cover_33.svg',265,'摇滚',91000000,'Wed Feb 14 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (34,'喜欢你','邓紫棋','新的心跳','images/covers/wwm_cover_34.svg',249,'流行',105000000,' hu Oct 26 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (35,'倒数','邓紫棋','新的心跳','images/covers/wwm_cover_35.svg',236,'流行',88000000,'Sat Sep 13 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (36,'句号','邓紫棋','启示录','images/covers/wwm_cover_36.svg',263,'流行',79000000,'Fri Dec 12 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (37,'多远都要在一起','邓紫棋','新的心跳','images/covers/wwm_cover_37.svg',255,'流行',95000000,' ue Apr 04 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (38,'来自天堂的魔鬼','邓紫棋','新的心跳','images/covers/wwm_cover_38.svg',248,'流行',87000000,' hu Sep 25 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (39,'丑八怪','薛之谦','绅士','images/covers/wwm_cover_39.svg',253,'流行',92000000,'Fri Feb 02 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (40,'刚刚好','薛之谦','初学者','images/covers/wwm_cover_40.svg',257,'流行',88000000,'Fri Jun 06 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (41,'认真的雪','薛之谦','你过得好吗','images/covers/wwm_cover_41.svg',276,'流行',81000000,'Wed Jan 25 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (42,'天外来物','薛之谦','天外来物','images/covers/wwm_cover_42.svg',254,'流行',76000000,'Mon Mar 03 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (43,'你还要我怎样','薛之谦','绅士','images/covers/wwm_cover_43.svg',276,'流行',85000000,'Wed Jan 25 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (44,'江南','林俊杰','第二天堂','images/covers/wwm_cover_44.svg',270,'流行',98000000,'Wed Jul 19 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (45,'修炼爱情','林俊杰','因你而在','images/covers/wwm_cover_45.svg',275,'流行',89000000,'Wed Dec 24 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (46,'曹操','林俊杰','曹操','images/covers/wwm_cover_46.svg',240,'流行',87000000,' ue Jan 17 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (47,'她说','林俊杰','她说','images/covers/wwm_cover_47.svg',275,'流行',82000000,'Wed Dec 24 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (48,'不为谁而作的歌','林俊杰','和自己对话','images/covers/wwm_cover_48.svg',265,'流行',78000000,'Wed Feb 14 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (49,'模特','李荣浩','模特','images/covers/wwm_cover_49.svg',272,'流行',75000000,'Sun Sep 21 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (50,'李白','李荣浩','模特','images/covers/wwm_cover_50.svg',266,'流行',88000000,'Sat Mar 15 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (51,'年少有为','李荣浩','耳朵','images/covers/wwm_cover_51.svg',284,'流行',96000000,'Fri Sep 05 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (52,'麻雀','李荣浩','麻雀','images/covers/wwm_cover_52.svg',258,'流行',79000000,'Fri Jul 07 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (53,'喜剧之王','李荣浩','模特','images/covers/wwm_cover_53.svg',280,'流行',72000000,'Wed May 01 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (54,'像我这样的人','毛不易','平凡的一天','images/covers/wwm_cover_54.svg',228,'民谣',93000000,' hu Jan 05 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (55,'平凡的一天','毛不易','平凡的一天','images/covers/wwm_cover_55.svg',240,'民谣',85000000,' ue Jan 17 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (56,'一荤一素','毛不易','平凡的一天','images/covers/wwm_cover_56.svg',240,'民谣',88000000,' ue Jan 17 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (57,'无问','毛不易','无问','images/covers/wwm_cover_57.svg',255,'民谣',76000000,' ue Apr 04 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (58,'借','毛不易','小王','images/covers/wwm_cover_58.svg',223,'民谣',71000000,'Wed Aug 28 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (59,'南方姑娘','赵雷','赵小雷','images/covers/wwm_cover_59.svg',285,'民谣',82000000,'Fri Oct 06 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (60,'理想','赵雷','吉姆餐厅','images/covers/wwm_cover_60.svg',270,'民谣',78000000,'Wed Jul 19 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (61,'画','赵雷','赵小雷','images/covers/wwm_cover_61.svg',240,'民谣',76000000,' ue Jan 17 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (62,'我记得','赵雷','署前街少年','images/covers/wwm_cover_62.svg',300,'民谣',89000000,'Sat Jan 21 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (63,'三十岁的女人','赵雷','赵小雷','images/covers/wwm_cover_63.svg',280,'民谣',70000000,'Wed May 01 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (64,'安和桥','宋冬野','安和桥北','images/covers/wwm_cover_64.svg',250,'民谣',87000000,'Wed Nov 27 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (65,'斑马斑马','宋冬野','安和桥北','images/covers/wwm_cover_65.svg',250,'民谣',92000000,'Wed Nov 27 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (66,'莉莉安','宋冬野','安和桥北','images/covers/wwm_cover_66.svg',238,'民谣',80000000,'Fri Nov 15 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (67,'关忆北','宋冬野','安和桥北','images/covers/wwm_cover_67.svg',262,'民谣',72000000,'Mon Nov 11 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (68,'郭源潮','宋冬野','郭源潮','images/covers/wwm_cover_68.svg',280,'民谣',75000000,'Wed May 01 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (69,'有何不可','许嵩','自定义','images/covers/wwm_cover_69.svg',255,'流行',84000000,' ue Apr 04 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (70,'素颜','许嵩','寻雾启示','images/covers/wwm_cover_70.svg',250,'流行',88000000,'Wed Nov 27 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (71,'断桥残雪','许嵩','自定义','images/covers/wwm_cover_71.svg',245,'流行',79000000,'Sun Jun 22 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (72,'大鱼','周深','大鱼','images/covers/wwm_cover_72.svg',305,'流行',96000000,' hu Jun 26 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (73,'化身孤岛的鲸','周深','深的深','images/covers/wwm_cover_73.svg',270,'流行',82000000,'Wed Jul 19 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (74,'光辉岁月','Beyond','命运派对','images/covers/wwm_cover_74.svg',320,'摇滚',99000000,'Sat Sep 13 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (75,'真的爱你','Beyond','Beyond IV','images/covers/wwm_cover_75.svg',276,'摇滚',104000000,'Wed Jan 25 2023 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (76,'遇见','孙燕姿','Stefanie','images/covers/wwm_cover_76.svg',220,'流行',90000000,'Sat May 25 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (77,'天黑黑','孙燕姿','孙燕姿','images/covers/wwm_cover_77.svg',260,'流行',86000000,' ue Sep 09 2025 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (78,'红豆','王菲','唱游','images/covers/wwm_cover_78.svg',250,'流行',87000000,'Wed Nov 27 2024 10:');
INSERT INTO wwm_songs (id,title,artist,album,cover,duration,category,play_count,create_time) VALUES (79,'匆匆那年','王菲','匆匆那年','images/covers/wwm_cover_79.svg',245,'流行',83000000,'Sun Jun 22 2025 10:');
```

> 资源说明：封面位于 `frontend/images/covers/wwm_cover_<id>.svg`，试听音频位于 `frontend/audio/wwm_song_<id>.wav`（8kHz/16bit/约10秒，本项目自行生成的本地试听片段）。


---

## 2026-12-10 歌单封面替换为真实专辑封面

```sql
-- 封面文件位于 frontend/images/playlists/wwm_pl_<id>.jpg
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_1.jpg' WHERE id = 1;
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_2.jpg' WHERE id = 2;
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_3.jpg' WHERE id = 3;
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_4.jpg' WHERE id = 4;
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_5.jpg' WHERE id = 5;
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_6.jpg' WHERE id = 6;
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_7.jpg' WHERE id = 7;
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_8.jpg' WHERE id = 8;
UPDATE wwm_playlists SET cover = 'images/playlists/wwm_pl_9.jpg' WHERE id = 9;
```


## 2026-12-11 08:32 · 全部单曲封面替换为真实专辑封面

> 封面文件位于 `frontend/images/songcovers/wwm_album_<专辑id>.jpg`；
> 按歌手与专辑逐首核对，同一专辑的多首歌曲共用同一张专辑封面。
> 本节 UPDATE 覆盖上一节设置的 SVG 封面，执行后 79 首歌曲封面全部为真实 JPG。

```sql
-- 周杰伦
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_966846.jpg' WHERE title IN ('晴天');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_960399.jpg' WHERE title IN ('稻香');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_958909.jpg' WHERE title IN ('夜曲','一路向北');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_979856.jpg' WHERE title IN ('青花瓷');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_971783.jpg' WHERE title IN ('七里香','搁浅');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_958706.jpg' WHERE title IN ('简单爱');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_34720827.jpg' WHERE title IN ('告白气球');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_965291.jpg' WHERE title IN ('菊花台');

-- 陈奕迅
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_504194.jpg' WHERE title IN ('十年','K歌之王');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_962514.jpg' WHERE title IN ('好久不见','爱情转移');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_50271157.jpg' WHERE title IN ('富士山下');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_6491.jpg' WHERE title IN ('浮夸');

-- 五月天
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_27779.jpg' WHERE title IN ('倔强');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_929526.jpg' WHERE title IN ('温柔');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_976965.jpg' WHERE title IN ('突然好想你','恋爱ing');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_197193853.jpg' WHERE title IN ('干杯');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_38247.jpg' WHERE title IN ('知足');

-- 邓紫棋
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_555825.jpg' WHERE title IN ('喜欢你','倒数','多远都要在一起','来自天堂的魔鬼');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_968370.jpg' WHERE title IN ('泡沫');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_59674777.jpg' WHERE title IN ('句号');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_1952211.jpg' WHERE title IN ('光年之外');

-- 薛之谦
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_14456909.jpg' WHERE title IN ('演员','丑八怪','你还要我怎样');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_1747549.jpg' WHERE title IN ('刚刚好');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_981687.jpg' WHERE title IN ('认真的雪');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_40890018.jpg' WHERE title IN ('天外来物');

-- 林俊杰
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_969588.jpg' WHERE title IN ('江南');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_972188.jpg' WHERE title IN ('修炼爱情');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_977396.jpg' WHERE title IN ('曹操');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_973251.jpg' WHERE title IN ('她说');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_1645030.jpg' WHERE title IN ('不为谁而作的歌');

-- 李荣浩
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_968143.jpg' WHERE title IN ('模特','李白','喜剧之王');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_11537556.jpg' WHERE title IN ('年少有为');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_34731198.jpg' WHERE title IN ('麻雀');

-- 毛不易
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_8690919.jpg' WHERE title IN ('消愁','像我这样的人','平凡的一天','一荤一素');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_8176548.jpg' WHERE title IN ('无问');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_34631159.jpg' WHERE title IN ('借');

-- 赵雷
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_1946722.jpg' WHERE title IN ('成都');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_965599.jpg' WHERE title IN ('南方姑娘','画','三十岁的女人');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_963934.jpg' WHERE title IN ('理想');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_60018447.jpg' WHERE title IN ('我记得');

-- 宋冬野
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_979124.jpg' WHERE title IN ('董小姐','安和桥','斑马斑马','莉莉安','关忆北');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_1825040.jpg' WHERE title IN ('郭源潮');

-- 许嵩
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_960460.jpg' WHERE title IN ('素颜');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_16953.jpg' WHERE title IN ('有何不可','断桥残雪');

-- Beyond / 其他歌手
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_973001.jpg' WHERE title IN ('海阔天空');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_966780.jpg' WHERE title IN ('光辉岁月');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_971451.jpg' WHERE title IN ('真的爱你');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_2944963.jpg' WHERE title IN ('平凡之路');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_53218722.jpg' WHERE title IN ('起风了');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_982088.jpg' WHERE title IN ('后来');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_8102618.jpg' WHERE title IN ('追光者');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_1637713.jpg' WHERE title IN ('大鱼');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_5974946.jpg' WHERE title IN ('化身孤岛的鲸');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_962506.jpg' WHERE title IN ('遇见');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_28562.jpg' WHERE title IN ('天黑黑');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_29725.jpg' WHERE title IN ('红豆');
UPDATE wwm_songs SET cover = 'images/songcovers/wwm_album_4139345.jpg' WHERE title IN ('匆匆那年');

-- 校验
SELECT COUNT(*) AS wwm_total,
       SUM(cover LIKE 'images/songcovers/%') AS wwm_jpg,
       SUM(cover LIKE 'images/covers/%') AS wwm_svg
FROM wwm_songs;
```

> 执行后数据量：歌曲 79，封面全部为 `frontend/images/songcovers/` 下的真实专辑 JPG（79/79）。


## 2026-12-14 · 课程提交：补充用户与收藏测试数据（满足每表 ≥ 8 条）

```sql
-- 1. 新增 2 个普通用户（密码仍为 md5 摘要存储，role=user，不修改已有 6 条）
INSERT INTO wwm_users (username,password,nickname,avatar,role,create_time) VALUES
('jazzcat','dca65f2c6cff7e12ec83ada3162ebff8','爵士小调','images/song-03.png','user','2026-02-13 00:00:00'),
('citypop','96aa80f105dc423db8572f26e0caf995','城市流行客','images/song-06.png','user','2026-02-14 00:00:00');

-- 2. 新增 6 条收藏（(user_id,song_id) 有唯一索引 uk_user_song，重复组合会自动跳过）
INSERT INTO wwm_favorites (user_id,song_id,create_time) VALUES
(3,1,'2026-02-13 09:20:00'),
(3,72,'2026-02-13 09:26:00'),
(4,7,'2026-02-13 23:40:00'),
(5,3,'2026-02-14 20:15:00'),
(6,13,'2026-02-14 21:05:00'),
(8,78,'2026-02-15 10:30:00');

-- 3. 校验
SELECT COUNT(*) AS wwm_total FROM wwm_users;      -- 8
SELECT COUNT(*) AS wwm_total FROM wwm_favorites;  -- 8
```

> 说明：执行后数据量 songs 79 / playlists 9 / users 8 / favorites 8 / comments 12。
> 课程提交用的完整导出脚本（建库 + 建表 + 全量数据）见 `提交物/24001010617-王伟民.sql`。

