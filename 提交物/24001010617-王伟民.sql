-- =============================================================
-- 波点音乐三级项目 · 数据库导出脚本
-- 姓名：王伟民 | 学号：24001010617
-- 时间：2026-12-14 | 大模型：DeepSeek-V4.1-Flash
-- 数据库：wwm_fullstack（MySQL 8，utf8mb4）
-- 说明：本文件在全新 MySQL 8 实例上可直接执行，重建本项目 5 张业务表及全部数据；
--       不包含数据库账号密码等凭据；历史练习遗留表（wwm_news / wwm_gallery /
--       wwm_kb_doc / wwm_kb_chunk）不属于本项目，已排除。
-- 执行方式：mysql -u root -p < 24001010617-王伟民.sql
-- =============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS wwm_fullstack
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE wwm_fullstack;

-- -------------------------------------------------------------
-- 歌曲表 wwm_songs（79 条：歌名/歌手/专辑/封面/时长/分类/播放量/歌词）
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `wwm_songs`;
CREATE TABLE `wwm_songs` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(200) NOT NULL,
  `artist` varchar(100) NOT NULL DEFAULT '',
  `album` varchar(200) NOT NULL DEFAULT '',
  `cover` varchar(500) NOT NULL DEFAULT '',
  `duration` varchar(20) NOT NULL DEFAULT '0',
  `category` varchar(50) NOT NULL DEFAULT '',
  `play_count` bigint NOT NULL DEFAULT '0',
  `lyrics` text,
  `create_time` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_title` (`title`),
  KEY `idx_artist` (`artist`)
) ENGINE=InnoDB AUTO_INCREMENT=80 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `wwm_songs` (`id`, `title`, `artist`, `album`, `cover`, `duration`, `category`, `play_count`, `lyrics`, `create_time`) VALUES
(1, '晴天', '周杰伦', '叶惠美', 'images/songcovers/wwm_album_966846.jpg', '269', '流行', 128000010, '故事的小黄花 从出生那年就飘着...', '2026-01-01 00:00:00'),
(2, '起风了', '买辣椒也用券', '起风了', 'images/songcovers/wwm_album_53218722.jpg', '311', '流行', 89000000, '这一路上走走停停 顺着少年漂流的痕迹...', '2026-01-02 00:00:00'),
(3, '海阔天空', 'Beyond', '乐与怒', 'images/songcovers/wwm_album_973001.jpg', '326', '摇滚', 210000002, '今天我 寒夜里看雪飘过...', '2026-01-03 00:00:00'),
(4, '稻香', '周杰伦', '魔杰座', 'images/songcovers/wwm_album_960399.jpg', '223', '流行', 156000001, '对这个世界如果你有太多的抱怨...', '2026-01-04 00:00:00'),
(5, '平凡之路', '朴树', '猎户星座', 'images/songcovers/wwm_album_2944963.jpg', '304', '民谣', 98000000, '徘徊着的 在路上的 你要走吗...', '2026-01-05 00:00:00'),
(6, '光年之外', '邓紫棋', '光年之外', 'images/songcovers/wwm_album_1952211.jpg', '235', '流行', 76000000, '感受停在我发端的指尖...', '2026-01-06 00:00:00'),
(7, '夜曲', '周杰伦', '十一月的萧邦', 'images/songcovers/wwm_album_958909.jpg', '227', '流行', 134000000, '一群嗜血的蚂蚁 被腐肉所吸引...', '2026-01-07 00:00:00'),
(8, '青花瓷', '周杰伦', '我很忙', 'images/songcovers/wwm_album_979856.jpg', '239', '流行', 189000000, '素胚勾勒出青花笔锋浓转淡...', '2026-01-08 00:00:00'),
(9, '十年', '陈奕迅', '黑白灰', 'images/songcovers/wwm_album_504194.jpg', '205', '流行', 145000000, '如果那两个字没有颤抖 我不会发现我难受...', '2026-01-09 00:00:00'),
(10, '后来', '刘若英', '我等你', 'images/songcovers/wwm_album_982088.jpg', '341', '流行', 112000000, '后来 我总算学会了如何去爱...', '2026-01-10 00:00:00'),
(11, '七里香', '周杰伦', '七里香', 'images/songcovers/wwm_album_971783.jpg', '299', '流行', 172000001, '窗外的麻雀 在电线杆上多嘴...', '2026-02-01 00:00:00'),
(12, '演员', '薛之谦', '绅士', 'images/songcovers/wwm_album_14456909.jpg', '261', '流行', 168000000, '简单点 说话的方式简单点...', '2026-02-02 00:00:00'),
(13, '成都', '赵雷', '无法长大', 'images/songcovers/wwm_album_1946722.jpg', '328', '民谣', 142000000, '让我掉下眼泪的 不止昨夜的酒...', '2026-02-03 00:00:00'),
(14, '泡沫', '邓紫棋', 'Xposed', 'images/songcovers/wwm_album_968370.jpg', '258', '流行', 121000000, '阳光下的泡沫 是彩色的...', '2026-02-04 00:00:00'),
(15, '突然好想你', '五月天', '后青春期的诗', 'images/songcovers/wwm_album_976965.jpg', '353', '摇滚', 133000000, '最怕空气突然安静 最怕朋友突然的关心...', '2026-02-05 00:00:00'),
(16, '消愁', '毛不易', '平凡的一天', 'images/songcovers/wwm_album_8690919.jpg', '251', '民谣', 118000000, '当你走进这欢乐场 背上所有的梦与想...', '2026-02-06 00:00:00'),
(17, '追光者', '岑宁儿', '追光者', 'images/songcovers/wwm_album_8102618.jpg', '235', '流行', 108000000, '如果说 你是海上的烟火...', '2026-02-07 00:00:00'),
(18, '董小姐', '宋冬野', '安和桥北', 'images/songcovers/wwm_album_979124.jpg', '262', '民谣', 96000000, '董小姐 你从没忘记你的微笑...', '2026-02-08 00:00:00'),
(19, '简单爱', '周杰伦', '范特西', 'images/songcovers/wwm_album_958706.jpg', '269', '流行', 88000000, NULL, '2025-06-18 10:00:00'),
(20, '告白气球', '周杰伦', '周杰伦的床边故事', 'images/songcovers/wwm_album_34720827.jpg', '215', '流行', 265000007, NULL, '2025-12-20 10:00:00'),
(21, '菊花台', '周杰伦', '依然范特西', 'images/songcovers/wwm_album_965291.jpg', '258', '流行', 102000000, NULL, '2023-07-07 10:00:00'),
(22, '搁浅', '周杰伦', '七里香', 'images/songcovers/wwm_album_971783.jpg', '239', '流行', 96000000, NULL, '2025-12-16 10:00:00'),
(23, '一路向北', '周杰伦', '十一月的萧邦', 'images/songcovers/wwm_album_958909.jpg', '279', '流行', 121000000, NULL, '2023-04-28 10:00:00'),
(24, '浮夸', '陈奕迅', 'U87', 'images/songcovers/wwm_album_6491.jpg', '285', '流行', 76000000, NULL, '2023-10-06 10:00:00'),
(25, '好久不见', '陈奕迅', '认了吧', 'images/songcovers/wwm_album_962514.jpg', '235', '流行', 93000000, NULL, '2024-08-12 10:00:00'),
(26, '爱情转移', '陈奕迅', '认了吧', 'images/songcovers/wwm_album_962514.jpg', '258', '流行', 88000000, NULL, '2023-07-07 10:00:00'),
(27, 'K歌之王', '陈奕迅', '黑白灰', 'images/songcovers/wwm_album_504194.jpg', '232', '流行', 71000000, NULL, '2024-05-09 10:00:00'),
(28, '富士山下', '陈奕迅', 'What\'s Going On...?', 'images/songcovers/wwm_album_50271157.jpg', '276', '流行', 84000000, NULL, '2023-01-25 10:00:00'),
(29, '倔强', '五月天', '神的孩子都在跳舞', 'images/songcovers/wwm_album_27779.jpg', '268', '摇滚', 97000000, NULL, '2024-05-17 10:00:00'),
(30, '温柔', '五月天', '时光机', 'images/songcovers/wwm_album_929526.jpg', '268', '摇滚', 83000000, NULL, '2024-05-17 10:00:00'),
(31, '恋爱ing', '五月天', '后青春期的诗', 'images/songcovers/wwm_album_976965.jpg', '215', '摇滚', 79000000, NULL, '2025-12-20 10:00:00'),
(32, '干杯', '五月天', '第二人生', 'images/songcovers/wwm_album_197193853.jpg', '325', '摇滚', 86000000, NULL, '2024-02-18 10:00:00'),
(33, '知足', '五月天', '知足', 'images/songcovers/wwm_album_38247.jpg', '265', '摇滚', 91000000, NULL, '2024-02-14 10:00:00'),
(34, '喜欢你', '邓紫棋', '新的心跳', 'images/songcovers/wwm_album_555825.jpg', '249', '流行', 105000000, NULL, '2023-10-26 10:00:00'),
(35, '倒数', '邓紫棋', '新的心跳', 'images/songcovers/wwm_album_555825.jpg', '236', '流行', 88000000, NULL, '2025-09-13 10:00:00'),
(36, '句号', '邓紫棋', '启示录', 'images/songcovers/wwm_album_59674777.jpg', '263', '流行', 79000000, NULL, '2025-12-12 10:00:00'),
(37, '多远都要在一起', '邓紫棋', '新的心跳', 'images/songcovers/wwm_album_555825.jpg', '255', '流行', 95000000, NULL, '2023-04-04 10:00:00'),
(38, '来自天堂的魔鬼', '邓紫棋', '新的心跳', 'images/songcovers/wwm_album_555825.jpg', '248', '流行', 87000000, NULL, '2025-09-25 10:00:00'),
(39, '丑八怪', '薛之谦', '绅士', 'images/songcovers/wwm_album_14456909.jpg', '253', '流行', 92000000, NULL, '2024-02-02 10:00:00'),
(40, '刚刚好', '薛之谦', '初学者', 'images/songcovers/wwm_album_1747549.jpg', '257', '流行', 88000000, NULL, '2025-06-06 10:00:00'),
(41, '认真的雪', '薛之谦', '你过得好吗', 'images/songcovers/wwm_album_981687.jpg', '276', '流行', 81000000, NULL, '2023-01-25 10:00:00'),
(42, '天外来物', '薛之谦', '天外来物', 'images/songcovers/wwm_album_40890018.jpg', '254', '流行', 76000000, NULL, '2025-03-03 10:00:00'),
(43, '你还要我怎样', '薛之谦', '绅士', 'images/songcovers/wwm_album_14456909.jpg', '276', '流行', 85000000, NULL, '2023-01-25 10:00:00'),
(44, '江南', '林俊杰', '第二天堂', 'images/songcovers/wwm_album_969588.jpg', '270', '流行', 98000000, NULL, '2023-07-19 10:00:00'),
(45, '修炼爱情', '林俊杰', '因你而在', 'images/songcovers/wwm_album_972188.jpg', '275', '流行', 89000000, NULL, '2025-12-24 10:00:00'),
(46, '曹操', '林俊杰', '曹操', 'images/songcovers/wwm_album_977396.jpg', '240', '流行', 87000000, NULL, '2023-01-17 10:00:00'),
(47, '她说', '林俊杰', '她说', 'images/songcovers/wwm_album_973251.jpg', '275', '流行', 82000000, NULL, '2025-12-24 10:00:00'),
(48, '不为谁而作的歌', '林俊杰', '和自己对话', 'images/songcovers/wwm_album_1645030.jpg', '265', '流行', 78000000, NULL, '2024-02-14 10:00:00'),
(49, '模特', '李荣浩', '模特', 'images/songcovers/wwm_album_968143.jpg', '272', '流行', 75000000, NULL, '2025-09-21 10:00:00'),
(50, '李白', '李荣浩', '模特', 'images/songcovers/wwm_album_968143.jpg', '266', '流行', 88000000, NULL, '2025-03-15 10:00:00'),
(51, '年少有为', '李荣浩', '耳朵', 'images/songcovers/wwm_album_11537556.jpg', '284', '流行', 96000000, NULL, '2025-09-05 10:00:00'),
(52, '麻雀', '李荣浩', '麻雀', 'images/songcovers/wwm_album_34731198.jpg', '258', '流行', 79000000, NULL, '2023-07-07 10:00:00'),
(53, '喜剧之王', '李荣浩', '模特', 'images/songcovers/wwm_album_968143.jpg', '280', '流行', 72000000, NULL, '2024-05-01 10:00:00'),
(54, '像我这样的人', '毛不易', '平凡的一天', 'images/songcovers/wwm_album_8690919.jpg', '228', '民谣', 93000000, NULL, '2023-01-05 10:00:00'),
(55, '平凡的一天', '毛不易', '平凡的一天', 'images/songcovers/wwm_album_8690919.jpg', '240', '民谣', 85000000, NULL, '2023-01-17 10:00:00'),
(56, '一荤一素', '毛不易', '平凡的一天', 'images/songcovers/wwm_album_8690919.jpg', '240', '民谣', 88000000, NULL, '2023-01-17 10:00:00'),
(57, '无问', '毛不易', '无问', 'images/songcovers/wwm_album_8176548.jpg', '255', '民谣', 76000000, NULL, '2023-04-04 10:00:00'),
(58, '借', '毛不易', '小王', 'images/songcovers/wwm_album_34631159.jpg', '223', '民谣', 71000000, NULL, '2024-08-28 10:00:00'),
(59, '南方姑娘', '赵雷', '赵小雷', 'images/songcovers/wwm_album_965599.jpg', '285', '民谣', 82000000, NULL, '2023-10-06 10:00:00'),
(60, '理想', '赵雷', '吉姆餐厅', 'images/songcovers/wwm_album_963934.jpg', '270', '民谣', 78000000, NULL, '2023-07-19 10:00:00'),
(61, '画', '赵雷', '赵小雷', 'images/songcovers/wwm_album_965599.jpg', '240', '民谣', 76000000, NULL, '2023-01-17 10:00:00'),
(62, '我记得', '赵雷', '署前街少年', 'images/songcovers/wwm_album_60018447.jpg', '300', '民谣', 89000000, NULL, '2023-01-21 10:00:00'),
(63, '三十岁的女人', '赵雷', '赵小雷', 'images/songcovers/wwm_album_965599.jpg', '280', '民谣', 70000000, NULL, '2024-05-01 10:00:00'),
(64, '安和桥', '宋冬野', '安和桥北', 'images/songcovers/wwm_album_979124.jpg', '250', '民谣', 87000000, NULL, '2024-11-27 10:00:00'),
(65, '斑马斑马', '宋冬野', '安和桥北', 'images/songcovers/wwm_album_979124.jpg', '250', '民谣', 92000000, NULL, '2024-11-27 10:00:00'),
(66, '莉莉安', '宋冬野', '安和桥北', 'images/songcovers/wwm_album_979124.jpg', '238', '民谣', 80000000, NULL, '2024-11-15 10:00:00'),
(67, '关忆北', '宋冬野', '安和桥北', 'images/songcovers/wwm_album_979124.jpg', '262', '民谣', 72000000, NULL, '2024-11-11 10:00:00'),
(68, '郭源潮', '宋冬野', '郭源潮', 'images/songcovers/wwm_album_1825040.jpg', '280', '民谣', 75000000, NULL, '2024-05-01 10:00:00'),
(69, '有何不可', '许嵩', '自定义', 'images/songcovers/wwm_album_16953.jpg', '255', '流行', 84000000, NULL, '2023-04-04 10:00:00'),
(70, '素颜', '许嵩', '寻雾启示', 'images/songcovers/wwm_album_960460.jpg', '250', '流行', 88000000, NULL, '2024-11-27 10:00:00'),
(71, '断桥残雪', '许嵩', '自定义', 'images/songcovers/wwm_album_16953.jpg', '245', '流行', 79000000, NULL, '2025-06-22 10:00:00'),
(72, '大鱼', '周深', '大鱼', 'images/songcovers/wwm_album_1637713.jpg', '305', '流行', 96000000, NULL, '2025-06-26 10:00:00'),
(73, '化身孤岛的鲸', '周深', '深的深', 'images/songcovers/wwm_album_5974946.jpg', '270', '流行', 82000000, NULL, '2023-07-19 10:00:00'),
(74, '光辉岁月', 'Beyond', '命运派对', 'images/songcovers/wwm_album_966780.jpg', '320', '摇滚', 99000000, NULL, '2025-09-13 10:00:00'),
(75, '真的爱你', 'Beyond', 'Beyond IV', 'images/songcovers/wwm_album_971451.jpg', '276', '摇滚', 104000000, NULL, '2023-01-25 10:00:00'),
(76, '遇见', '孙燕姿', 'Stefanie', 'images/songcovers/wwm_album_962506.jpg', '220', '流行', 90000000, NULL, '2024-05-25 10:00:00'),
(77, '天黑黑', '孙燕姿', '孙燕姿', 'images/songcovers/wwm_album_28562.jpg', '260', '流行', 86000000, NULL, '2025-09-09 10:00:00'),
(78, '红豆', '王菲', '唱游', 'images/songcovers/wwm_album_29725.jpg', '250', '流行', 87000000, NULL, '2024-11-27 10:00:00'),
(79, '匆匆那年', '王菲', '匆匆那年', 'images/songcovers/wwm_album_4139345.jpg', '245', '流行', 83000000, NULL, '2025-06-22 10:00:00');

-- 行数校验：79 条
SELECT COUNT(*) AS `wwm_songs_rows` FROM `wwm_songs`;

-- -------------------------------------------------------------
-- 歌单表 wwm_playlists（9 条：歌单名/简介/封面/曲目 id 串/播放量）
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `wwm_playlists`;
CREATE TABLE `wwm_playlists` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(200) NOT NULL,
  `description` varchar(500) NOT NULL DEFAULT '',
  `cover` varchar(500) NOT NULL DEFAULT '',
  `song_ids` varchar(500) NOT NULL DEFAULT '',
  `play_count` bigint NOT NULL DEFAULT '0',
  `create_time` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `wwm_playlists` (`id`, `name`, `description`, `cover`, `song_ids`, `play_count`, `create_time`) VALUES
(1, '华语流行热歌榜', '精选华语乐坛最受欢迎的流行歌曲', 'images/playlists/wwm_pl_1.jpg', '1,2,4,7,8', 5230000, '2026-01-01 00:00:00'),
(2, '经典摇滚典藏', 'Beyond 等摇滚经典，热血与情怀并存', 'images/playlists/wwm_pl_2.jpg', '3,15', 1890000, '2026-01-02 00:00:00'),
(3, '周杰伦精选', '从叶惠美到我很忙，周董金曲合集', 'images/playlists/wwm_pl_3.jpg', '1,4,7,8,11', 3450000, '2026-01-03 00:00:00'),
(4, '深夜治愈系', '一个人安静听歌的夜晚', 'images/playlists/wwm_pl_4.jpg', '5,6,10,16', 2100000, '2026-01-04 00:00:00'),
(5, '粤语经典', '港乐黄金年代的回忆', 'images/playlists/wwm_pl_5.jpg', '3,9', 1560000, '2026-01-05 00:00:00'),
(6, '青春回忆杀', '那些年我们一起听过的歌', 'images/playlists/wwm_pl_6.jpg', '1,2,9,10,17', 2780000, '2026-01-06 00:00:00'),
(7, '民谣故事集', '赵雷、朴树、宋冬野、毛不易，民谣里的中国故事', 'images/playlists/wwm_pl_7.jpg', '5,13,16,18', 1240000, '2026-02-01 00:00:00'),
(8, '华语女声精选', '邓紫棋、刘若英、岑宁儿，女声里的温柔与力量', 'images/playlists/wwm_pl_8.jpg', '6,10,14,17', 1680000, '2026-02-02 00:00:00'),
(9, '青春毕业季', '毕业那天单曲循环的青春歌单', 'images/playlists/wwm_pl_9.jpg', '1,2,9,10,17', 2050000, '2026-02-03 00:00:00');

-- 行数校验：9 条
SELECT COUNT(*) AS `wwm_playlists_rows` FROM `wwm_playlists`;

-- -------------------------------------------------------------
-- 用户表 wwm_users（8 条：账号/密码 md5/昵称/头像/角色）
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `wwm_users`;
CREATE TABLE `wwm_users` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(64) NOT NULL,
  `nickname` varchar(50) NOT NULL DEFAULT '',
  `avatar` varchar(500) NOT NULL DEFAULT '',
  `role` varchar(20) NOT NULL DEFAULT 'user',
  `create_time` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  KEY `idx_username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `wwm_users` (`id`, `username`, `password`, `nickname`, `avatar`, `role`, `create_time`) VALUES
(1, 'admin', '0192023a7bbd73250516f069df18b500', '管理员', 'images/song-01.png', 'admin', '2026-01-01 00:00:00'),
(2, 'wangwm', 'e10adc3949ba59abbe56e057f20f883e', '王伟民', 'images/song-02.png', 'user', '2026-01-02 00:00:00'),
(3, 'musicfan', '6c858e187e8e7672243237224f337e7b', '音乐发烧友', 'images/song-03.png', 'user', '2026-01-03 00:00:00'),
(4, 'nightowl', 'f1925233efe69e8f06c70c71c6aaf301', '夜猫子', 'images/song-04.png', 'user', '2026-01-04 00:00:00'),
(5, 'rocker', '8b02dd10d623770d6a60224e4c5da3e0', '摇滚青年', 'images/song-05.png', 'user', '2026-01-05 00:00:00'),
(6, 'folklover', 'c3d206ce03ef85c38abfceba6853ccac', '民谣爱好者', 'images/song-06.png', 'user', '2026-01-06 00:00:00'),
(8, 'jazzcat', 'dca65f2c6cff7e12ec83ada3162ebff8', '爵士小调', 'images/song-03.png', 'user', '2026-02-13 00:00:00'),
(9, 'citypop', '96aa80f105dc423db8572f26e0caf995', '城市流行客', 'images/song-06.png', 'user', '2026-02-14 00:00:00');

-- 行数校验：8 条
SELECT COUNT(*) AS `wwm_users_rows` FROM `wwm_users`;

-- -------------------------------------------------------------
-- 收藏表 wwm_favorites（8 条：用户 id + 歌曲 id 组合唯一）
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `wwm_favorites`;
CREATE TABLE `wwm_favorites` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int unsigned NOT NULL,
  `song_id` int unsigned NOT NULL,
  `create_time` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_song` (`user_id`,`song_id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `wwm_favorites` (`id`, `user_id`, `song_id`, `create_time`) VALUES
(1, 2, 2, '2026-12-03 14:55:59'),
(10, 2, 4, '2026-12-11 09:01:23'),
(12, 3, 1, '2026-02-13 09:20:00'),
(13, 3, 72, '2026-02-13 09:26:00'),
(14, 4, 7, '2026-02-13 23:40:00'),
(15, 5, 3, '2026-02-14 20:15:00'),
(16, 6, 13, '2026-02-14 21:05:00'),
(17, 8, 78, '2026-02-15 10:30:00');

-- 行数校验：8 条
SELECT COUNT(*) AS `wwm_favorites_rows` FROM `wwm_favorites`;

-- -------------------------------------------------------------
-- 评论表 wwm_comments（12 条：歌曲 id + 用户 id + 评论内容）
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `wwm_comments`;
CREATE TABLE `wwm_comments` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `song_id` int unsigned NOT NULL,
  `user_id` int unsigned NOT NULL,
  `content` varchar(500) NOT NULL,
  `create_time` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_song` (`song_id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `wwm_comments` (`id`, `song_id`, `user_id`, `content`, `create_time`) VALUES
(1, 1, 2, '每次听晴天都想起高中的夏天', '2026-01-05 10:30:00'),
(2, 1, 3, '周杰伦永远的神！', '2026-01-06 14:20:00'),
(3, 2, 4, '起风了，泪目了', '2026-01-07 09:15:00'),
(4, 3, 5, 'Beyond 经典永流传', '2026-01-08 16:40:00'),
(5, 4, 2, '稻香治愈一切', '2026-01-09 11:00:00'),
(6, 5, 6, '朴树的歌总能让人安静下来', '2026-01-10 22:30:00'),
(7, 8, 3, '青花瓷的词太美了', '2026-01-11 08:50:00'),
(8, 9, 4, '十年，听到就想哭', '2026-01-12 19:10:00'),
(10, 11, 2, '七里香的夏天永远不会结束', '2026-02-09 10:00:00'),
(11, 12, 3, '薛氏情歌，句句扎心', '2026-02-10 11:20:00'),
(12, 13, 4, '成都的街头，走一走就不想走', '2026-02-11 20:30:00'),
(13, 17, 5, '追光的人，终会光芒万丈', '2026-02-12 09:10:00');

-- 行数校验：12 条
SELECT COUNT(*) AS `wwm_comments_rows` FROM `wwm_comments`;

SET FOREIGN_KEY_CHECKS = 1;

-- 导出完成。数据快照时间：2026-12-14
