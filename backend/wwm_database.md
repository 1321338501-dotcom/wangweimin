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
